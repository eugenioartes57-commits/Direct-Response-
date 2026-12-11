(function () {
  "use strict";
  if (!document.body.classList.contains("sales-page")) return;
  var record = window.BelleFunnel ? window.BelleFunnel.getRecord() : {};
  if (window.BelleFunnel) {
    window.BelleFunnel.updateRecord({ sales_visited: true, sales_visited_at: new Date().toISOString() });
    window.BelleFunnel.track("ViewContent", { content_name: "Curso Online de Manicure e Pedicure", content_type: "product", value: 6550, currency: "AOA", lead_class: record.lead_class || "" });
  }

  Array.prototype.forEach.call(document.querySelectorAll("a.checkout-link"), function (link) {
    var destination = link.href;
    if (window.BelleFunnel) {
      try { destination = window.BelleFunnel.withFunnelParams(destination); } catch (error) { destination = link.href; }
      link.href = destination;
    }
    link.addEventListener("click", function () {
      if (window.BelleFunnel) {
        try { link.href = window.BelleFunnel.withFunnelParams(link.href); } catch (error) { /* Keep the checkout link if attribution is unavailable. */ }
      }
    });
  });
}());
