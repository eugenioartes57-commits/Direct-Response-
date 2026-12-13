(function () {
  "use strict";
  if (!document.body.classList.contains("sales-page")) return;
  if (window.BelleFunnel) {
    window.BelleFunnel.updateRecord({ sales_visited: true, sales_visited_at: new Date().toISOString() });
    window.BelleFunnel.track("ViewContent", { content_name: "Curso Online de Manicure e Pedicure", content_type: "product", value: 2999, currency: "AOA" });
  }

  var guide = document.getElementById("payment-guide-dialog");
  var video = document.getElementById("payment-guide-video");
  var playButton = document.getElementById("payment-guide-play");
  var closeButton = document.getElementById("payment-guide-close");
  var skipLink = document.getElementById("payment-guide-skip");
  var continueLink = document.getElementById("payment-guide-continue");
  var status = document.getElementById("payment-guide-status");
  var productIntro = document.getElementById("payment-guide-product-intro");
  var productOutro = document.getElementById("payment-guide-product-outro");
  var stickyCta = document.querySelector(".mobile-sticky-cta");

  if (stickyCta) {
    var stickyUpdatePending = false;
    function updateStickyCta() {
      if (stickyUpdatePending) return;
      stickyUpdatePending = true;
      window.requestAnimationFrame(function () {
        stickyCta.classList.toggle("is-visible", window.scrollY > Math.max(240, window.innerHeight * 0.45));
        stickyUpdatePending = false;
      });
    }
    updateStickyCta();
    window.addEventListener("scroll", updateStickyCta, { passive: true });
    window.addEventListener("resize", updateStickyCta, { passive: true });
  }

  function preserveAttribution(href) {
    if (!window.BelleFunnel) return href;
    try { return window.BelleFunnel.withFunnelParams(href); } catch (error) { return href; }
  }

  function closeGuide() {
    if (guide && guide.open) guide.close();
  }

  function resetGuide() {
    if (!video) return;
    video.pause();
    try { video.currentTime = 0; } catch (error) { /* Metadata may not be loaded yet. */ }
    video.hidden = true;
    if (productIntro) productIntro.hidden = false;
    if (productOutro) productOutro.hidden = true;
    if (continueLink) continueLink.hidden = true;
    if (playButton) playButton.textContent = "ASSISTIR AO VÍDEO";
    if (status) status.textContent = "O vídeo é opcional. Use os controlos para assistir ou avance para o checkout.";
  }

  function playGuide() {
    if (productIntro) productIntro.hidden = true;
    if (productOutro) productOutro.hidden = true;
    video.hidden = false;
    if (video.ended) video.currentTime = 0;
    if (continueLink) continueLink.hidden = true;
    video.play().catch(function () {
      if (status) status.textContent = "Não foi possível iniciar o vídeo. Pode tentar novamente ou avançar para o checkout.";
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll("a.checkout-link"), function (link) {
    link.href = preserveAttribution(link.href);
    link.addEventListener("click", function (event) {
      if (!guide || !video || typeof guide.showModal !== "function") return;
      event.preventDefault();
      var destination = preserveAttribution(link.href);
      skipLink.href = destination;
      continueLink.href = destination;
      resetGuide();
      guide.showModal();
    });
  });

  [skipLink, continueLink].forEach(function (link) {
    if (!link) return;
    link.href = preserveAttribution(link.href);
    link.addEventListener("click", function () {
      link.href = preserveAttribution(link.href);
      window.setTimeout(closeGuide, 150);
    });
  });

  if (playButton && video) {
    playButton.addEventListener("click", function () {
      if (productIntro && !productIntro.hidden) {
        playGuide();
      } else if (productOutro && !productOutro.hidden) {
        playGuide();
      } else if (video.paused) {
        playGuide();
      } else {
        video.pause();
      }
    });
    video.addEventListener("play", function () {
      playButton.textContent = "PAUSAR VÍDEO";
      if (status) status.textContent = "A reproduzir o guia de pagamento. Pode avançar para o checkout quando quiser.";
    });
    video.addEventListener("pause", function () {
      if (!video.ended) playButton.textContent = video.currentTime > 0 ? "CONTINUAR VÍDEO" : "ASSISTIR AO VÍDEO";
    });
    video.addEventListener("ended", function () {
      video.hidden = true;
      if (productOutro) productOutro.hidden = false;
      playButton.textContent = "REVER VÍDEO";
      continueLink.hidden = false;
      if (status) status.textContent = "Vídeo concluído. Pode continuar para o checkout ou rever o vídeo.";
    });
    video.addEventListener("error", function () {
      if (status) status.textContent = "O vídeo não carregou. Pode tentar novamente ou ir directamente para o checkout.";
    });
  }

  if (closeButton) closeButton.addEventListener("click", closeGuide);
  if (guide) {
    guide.addEventListener("click", function (event) {
      if (event.target === guide) closeGuide();
    });
    guide.addEventListener("close", resetGuide);
  }
}());
