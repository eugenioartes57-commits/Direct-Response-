(function () {
  "use strict";

  var intro = document.getElementById("quiz-intro");
  var flow = document.getElementById("quiz-flow");
  var result = document.getElementById("quiz-result");
  var startButton = document.getElementById("quiz-start");
  var backButton = document.getElementById("quiz-back");
  var nextButton = document.getElementById("quiz-next");
  var questionScreen = document.getElementById("question-screen");
  var progressText = document.getElementById("progress-text");
  var progressPercent = document.getElementById("progress-percent");
  var progressBar = document.getElementById("progress-bar");
  var selectionHint = document.getElementById("selection-hint");
  var resultTitle = document.getElementById("result-title");
  var resultCopy = document.getElementById("result-copy");
  var resultLink = document.getElementById("result-link");

  var questions = [
    {
      text: "O que mais gostaria de conquistar ao aprender manicure e pedicure?",
      answers: [
        "Ter uma profissão e ganhar o meu próprio dinheiro.",
        "Começar a atender clientes por conta própria.",
        "Ter uma renda extra além do que já faço.",
        "Aprender por gosto e cuidar melhor das minhas unhas."
      ]
    },
    {
      text: "Qual é a sua experiência atual com manicure e pedicure?",
      answers: [
        "Sou iniciante e quero aprender do zero.",
        "Sei algumas coisas, mas quero aprender corretamente.",
        "Já faço unhas, mas quero melhorar as minhas técnicas.",
        "Já trabalho na área e quero aperfeiçoar-me."
      ]
    },
    {
      text: "Quanto tempo conseguiria dedicar à aprendizagem?",
      answers: [
        "1 a 2 horas por dia.",
        "Algumas horas durante a semana.",
        "Apenas aos fins de semana.",
        "Tenho pouco tempo disponível neste momento."
      ]
    },
    {
      text: "Quando gostaria de começar a aprender?",
      answers: [
        "O mais rápido possível.",
        "Ainda este mês.",
        "Nos próximos 2 a 3 meses.",
        "Estou apenas a pesquisar possibilidades."
      ]
    },
    {
      text: "Se encontrar um curso online que ensina manicure e pedicure do básico ao avançado, qual seria a sua atitude?",
      answers: [
        "Quero conhecer o curso e começar a aprender.",
        "Quero ver o conteúdo e as condições de inscrição.",
        "Tenho interesse, mas preciso de avaliar o investimento.",
        "Ainda não estou preparada para fazer um curso."
      ]
    }
  ];

  var choices = ["A", "B", "C", "D"];
  var points = { A: 3, B: 3, C: 2, D: 1 };
  var resultContent = {
    hot: {
      title: "Está mais perto de começar do que imagina!",
      copy: "As suas respostas mostram um forte interesse em aprender manicure e pedicure. O próximo passo é conhecer uma formação que pode ajudá-la a desenvolver essa habilidade."
    },
    warm: {
      title: "Pode estar a descobrir uma nova oportunidade!",
      copy: "Já existe interesse em desenvolver uma habilidade na área da beleza. Conheça o curso e descubra como pode começar a aprender ao seu próprio ritmo."
    },
    cold: {
      title: "Este pode ser o momento de explorar novas possibilidades!",
      copy: "Aprender uma nova habilidade pode abrir possibilidades interessantes. Descubra como funciona o curso de manicure e pedicure."
    }
  };

  var currentQuestion = 0;
  var answers = questions.map(function () { return null; });
  var lastTrackedAnswers = {};

  function track(name, details) {
    if (window.BelleFunnel) window.BelleFunnel.track(name, details);
  }

  function persistProgress() {
    if (!window.BelleFunnel) return;
    window.BelleFunnel.updateRecord({
      quiz_answers: answers.map(function (choice, index) {
        return choice ? {
          question_number: index + 1,
          choice: choice,
          answer: questions[index].answers[choices.indexOf(choice)],
          points: points[choice]
        } : null;
      }),
      quiz_progress: currentQuestion + 1
    });
  }

  function renderQuestion() {
    var question = questions[currentQuestion];
    var selected = answers[currentQuestion];
    progressText.textContent = "Pergunta " + (currentQuestion + 1) + " de " + questions.length;
    progressPercent.textContent = Math.round(((currentQuestion + 1) / questions.length) * 100) + "%";
    progressBar.style.width = ((currentQuestion + 1) / questions.length) * 100 + "%";
    progressBar.parentElement.setAttribute("aria-valuenow", String(currentQuestion + 1));
    backButton.disabled = currentQuestion === 0;
    nextButton.textContent = currentQuestion === questions.length - 1 ? "VER O MEU RESULTADO" : "AVANÇAR";
    selectionHint.textContent = "Escolha uma opção para continuar.";
    selectionHint.classList.remove("error");

    questionScreen.replaceChildren();
    var heading = document.createElement("h2");
    heading.id = "question-heading";
    heading.textContent = question.text;
    questionScreen.appendChild(heading);

    var list = document.createElement("div");
    list.className = "answer-list";
    list.setAttribute("role", "radiogroup");
    list.setAttribute("aria-labelledby", heading.id);

    question.answers.forEach(function (answer, index) {
      var choice = choices[index];
      var option = document.createElement("button");
      option.type = "button";
      option.className = "answer-option";
      option.setAttribute("role", "radio");
      option.setAttribute("aria-checked", String(selected === choice));
      option.setAttribute("aria-pressed", String(selected === choice));
      option.dataset.choice = choice;

      var letter = document.createElement("span");
      letter.className = "answer-letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = choice;
      var text = document.createElement("span");
      text.textContent = answer;
      option.append(letter, text);

      option.addEventListener("click", function () {
        answers[currentQuestion] = choice;
        Array.prototype.forEach.call(list.querySelectorAll(".answer-option"), function (item) {
          var isSelected = item.dataset.choice === choice;
          item.setAttribute("aria-checked", String(isSelected));
          item.setAttribute("aria-pressed", String(isSelected));
        });
        selectionHint.textContent = "Opção " + choice + " seleccionada.";
        selectionHint.classList.remove("error");
        persistProgress();
      });

      list.appendChild(option);
    });

    questionScreen.appendChild(list);
    questionScreen.setAttribute("aria-live", "polite");
  }

  function classify(score) {
    if (score >= 12) return "hot";
    if (score >= 8) return "warm";
    return "cold";
  }

  function completeQuiz() {
    var score = answers.reduce(function (total, choice) { return total + points[choice]; }, 0);
    var leadClass = classify(score);
    var content = resultContent[leadClass];
    var completedAt = new Date().toISOString();

    resultTitle.textContent = content.title;
    resultCopy.textContent = content.copy;
    if (window.BelleFunnel) {
      window.BelleFunnel.updateRecord({
        quiz_answers: answers.map(function (choice, index) {
          return {
            question_number: index + 1,
            choice: choice,
            answer: questions[index].answers[choices.indexOf(choice)],
            points: points[choice]
          };
        }),
        quiz_score: score,
        lead_class: leadClass,
        quiz_completed_at: completedAt
      });
      resultLink.href = window.BelleFunnel.withFunnelParams(resultLink.href);
    }

    track("QuizComplete", { score: score, lead_class: leadClass });
    track("LeadQualified", { score: score, lead_class: leadClass });
    flow.hidden = true;
    result.hidden = false;
    result.focus();
  }

  startButton.addEventListener("click", function () {
    answers = questions.map(function () { return null; });
    lastTrackedAnswers = {};
    currentQuestion = 0;
    if (window.BelleFunnel) {
      window.BelleFunnel.updateRecord({
        quiz_started_at: new Date().toISOString(),
        quiz_answers: answers.map(function () { return null; }),
        quiz_progress: 1,
        quiz_score: null,
        lead_class: null,
        quiz_completed_at: null
      });
    }
    track("QuizStart", { question_count: questions.length });
    intro.hidden = true;
    flow.hidden = false;
    renderQuestion();
    questionScreen.querySelector(".answer-option").focus();
  });

  backButton.addEventListener("click", function () {
    if (currentQuestion === 0) return;
    currentQuestion -= 1;
    persistProgress();
    renderQuestion();
    questionScreen.querySelector('[data-choice="' + answers[currentQuestion] + '"]')?.focus();
  });

  nextButton.addEventListener("click", function () {
    var answer = answers[currentQuestion];
    if (!answer) {
      selectionHint.textContent = "Seleccione uma das quatro opções para avançar.";
      selectionHint.classList.add("error");
      questionScreen.querySelector(".answer-option").focus();
      return;
    }

    if (lastTrackedAnswers[currentQuestion] !== answer) {
      track("QuizQuestionAnswered", {
        question_number: currentQuestion + 1,
        answer: answer,
        points: points[answer]
      });
      lastTrackedAnswers[currentQuestion] = answer;
    }

    if (currentQuestion === questions.length - 1) {
      completeQuiz();
      return;
    }

    currentQuestion += 1;
    persistProgress();
    renderQuestion();
    questionScreen.querySelector(".answer-option").focus();
  });

  resultLink.addEventListener("click", function () {
    if (window.BelleFunnel) resultLink.href = window.BelleFunnel.withFunnelParams(resultLink.href);
  });
}());
