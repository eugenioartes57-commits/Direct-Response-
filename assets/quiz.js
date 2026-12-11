(function () {
  "use strict";
  var questions = [
    { text: "O que mais gostaria de conquistar ao aprender manicure e pedicure?", options: ["Ter uma profissão e ganhar o meu próprio dinheiro.", "Começar a atender clientes por conta própria.", "Ter uma renda extra além do que já faço.", "Aprender por gosto e cuidar melhor das minhas unhas."] },
    { text: "Qual é a sua experiência atual com manicure e pedicure?", options: ["Sou iniciante e quero aprender do zero.", "Sei algumas coisas, mas quero aprender corretamente.", "Já faço unhas, mas quero melhorar as minhas técnicas.", "Já trabalho na área e quero aperfeiçoar-me."] },
    { text: "Quanto tempo conseguiria dedicar à aprendizagem?", options: ["1 a 2 horas por dia.", "Algumas horas durante a semana.", "Apenas aos fins de semana.", "Tenho pouco tempo disponível neste momento."] },
    { text: "Quando gostaria de começar a aprender?", options: ["O mais rápido possível.", "Ainda este mês.", "Nos próximos 2 a 3 meses.", "Estou apenas a pesquisar possibilidades."] },
    { text: "Se encontrar um curso online que ensina manicure e pedicure do básico ao avançado, qual seria a sua atitude?", options: ["Quero conhecer o curso e começar a aprender.", "Quero ver o conteúdo e as condições de inscrição.", "Tenho interesse, mas preciso de avaliar o investimento.", "Ainda não estou preparada para fazer um curso."] }
  ];
  var letters = ["A", "B", "C", "D"];
  var points = { A: 3, B: 3, C: 2, D: 1 };
  var resultCopy = {
    hot: { title: "Está mais perto de começar do que imagina!", text: "As suas respostas mostram um forte interesse em aprender manicure e pedicure. O próximo passo é conhecer uma formação que pode ajudá-la a desenvolver essa habilidade." },
    warm: { title: "Pode estar a descobrir uma nova oportunidade!", text: "Já existe interesse em desenvolver uma habilidade na área da beleza. Conheça o curso e descubra como pode começar a aprender ao seu próprio ritmo." },
    cold: { title: "Este pode ser o momento de explorar novas possibilidades!", text: "Aprender uma nova habilidade pode abrir possibilidades interessantes. Descubra como funciona o curso de manicure e pedicure." }
  };
  var intro = document.getElementById("quiz-intro");
  var flow = document.getElementById("quiz-flow");
  var result = document.getElementById("quiz-result");
  var questionScreen = document.getElementById("question-screen");
  var startButton = document.getElementById("start-quiz");
  var nextButton = document.getElementById("next-button");
  var backButton = document.getElementById("back-button");
  var stepLabel = document.getElementById("step-label");
  var percentLabel = document.getElementById("progress-percent");
  var progressBar = document.getElementById("progress-bar");
  var progressTrack = document.querySelector(".progress-track");
  var selectionHint = document.getElementById("selection-hint");
  var current = 0;
  var answers = [];
  var hasStarted = false;

  function scoreAnswers(values) {
    return values.reduce(function (sum, letter) { return sum + (points[letter] || 0); }, 0);
  }
  function classify(score) {
    if (score >= 12 && score <= 15) return "hot";
    if (score >= 8 && score <= 11) return "warm";
    return "cold";
  }
  function announceQuestion() {
    var question = questions[current];
    var selected = answers[current];
    stepLabel.textContent = "Pergunta " + (current + 1) + " de " + questions.length;
    var percent = Math.round(((current + 1) / questions.length) * 100);
    percentLabel.textContent = percent + "%";
    progressBar.style.width = percent + "%";
    progressTrack.setAttribute("aria-valuenow", String(current + 1));
    backButton.hidden = current === 0;
    nextButton.textContent = current === questions.length - 1 ? "Ver o meu resultado →" : "Continuar →";
    nextButton.disabled = !selected;
    selectionHint.textContent = selected ? "Resposta selecionada." : "Selecione uma resposta para continuar.";
    selectionHint.classList.remove("error");

    var title = document.createElement("h2");
    title.id = "question-title";
    title.textContent = question.text;
    questionScreen.replaceChildren(title);
    var list = document.createElement("div");
    list.className = "answer-list";
    list.setAttribute("role", "radiogroup");
    list.setAttribute("aria-labelledby", title.id);
    question.options.forEach(function (option, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "answer-option";
      button.setAttribute("role", "radio");
      button.setAttribute("aria-checked", selected === letters[index] ? "true" : "false");
      button.setAttribute("data-answer", letters[index]);
      button.innerHTML = "<span class=\"answer-letter\" aria-hidden=\"true\">" + letters[index] + "</span><span></span>";
      button.querySelector("span:last-child").textContent = option;
      button.addEventListener("click", function () {
        answers[current] = letters[index];
        nextButton.disabled = false;
        Array.prototype.forEach.call(list.querySelectorAll(".answer-option"), function (item) {
          item.setAttribute("aria-checked", item === button ? "true" : "false");
        });
        selectionHint.textContent = "Resposta selecionada.";
        selectionHint.classList.remove("error");
        if (window.BelleFunnel) window.BelleFunnel.updateRecord({ answers: answers.slice() });
      });
      list.appendChild(button);
    });
    questionScreen.appendChild(list);
  }
  function getSalesUrl() {
    var base = new URL("/vendas/", window.location.href);
    var record = window.BelleFunnel ? window.BelleFunnel.getRecord() : {};
    if (!record.sales_visited) base.searchParams.delete("sales_visit");
    return window.BelleFunnel ? window.BelleFunnel.withFunnelParams(base.toString()) : base.toString();
  }
  function showResult() {
    var score = scoreAnswers(answers);
    var leadClass = classify(score);
    var copy = resultCopy[leadClass];
    var record = window.BelleFunnel ? window.BelleFunnel.getRecord() : {};
    if (window.BelleFunnel) {
      window.BelleFunnel.updateRecord({
        answers: answers.slice(), score: score, lead_class: leadClass,
        quiz_completed_at: new Date().toISOString(), sales_visited: false
      });
      window.BelleFunnel.track("QuizComplete", { lead_class: leadClass, answer_count: answers.length });
      window.BelleFunnel.track("LeadQualified", { lead_class: leadClass, ad_creative: record.creative || "não identificado" });
    }
    flow.hidden = true;
    result.replaceChildren();
    var icon = document.createElement("span");
    icon.className = "result-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "✦";
    var title = document.createElement("h2");
    title.textContent = copy.title;
    var text = document.createElement("p");
    text.textContent = copy.text;
    var button = document.createElement("a");
    button.className = "button button-primary result-next";
    button.href = getSalesUrl();
    button.textContent = "QUERO CONHECER O CURSO";
    button.addEventListener("click", function () {
      if (window.BelleFunnel) window.BelleFunnel.updateRecord({ sales_visit: false });
    });
    var privacy = document.createElement("p");
    privacy.className = "quiz-privacy";
    privacy.textContent = "A sua pontuação não é apresentada. Não precisa de fornecer telefone ou e-mail.";
    result.append(icon, title, text, button, privacy);
    result.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  startButton.addEventListener("click", function () {
    if (!hasStarted) {
      var record = window.BelleFunnel ? window.BelleFunnel.getRecord() : {};
      answers = Array.isArray(record.answers) && record.answers.length < questions.length ? record.answers.slice() : [];
      hasStarted = true;
      if (window.BelleFunnel) window.BelleFunnel.track("QuizStart", { ad_creative: record.creative || "não identificado" });
    }
    intro.hidden = true;
    flow.hidden = false;
    announceQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  nextButton.addEventListener("click", function () {
    if (!answers[current]) {
      selectionHint.textContent = "Escolha uma das quatro respostas para continuar.";
      selectionHint.classList.add("error");
      return;
    }
    if (window.BelleFunnel) window.BelleFunnel.track("QuizQuestionAnswered", { question_number: current + 1, answer: answers[current] });
    if (current === questions.length - 1) { showResult(); return; }
    current += 1;
    announceQuestion();
    questionScreen.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  backButton.addEventListener("click", function () {
    if (current === 0) return;
    current -= 1;
    announceQuestion();
    questionScreen.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });

  window.BelleQuiz = { scoreAnswers: scoreAnswers, classify: classify, questions: questions };
}());
