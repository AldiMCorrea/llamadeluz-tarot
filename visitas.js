// Contador de visitas (GoatCounter, sin cookies). Cuenta la página y qué botón se tocó.
// Nunca se envían nombres, preguntas, mensajes ni los datos del regalo.
// Para no contar tus propias visitas: abrí llamadeluz.com/#toggle-goatcounter una vez en cada dispositivo.
(() => {
  const regalo = /regalo/.test(location.pathname);
  window.goatcounter = { path: regalo ? "/regalo" : "/", title: regalo ? "Regalo abierto" : "Página principal" };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = "https://llamadeluz.goatcounter.com/count";
  document.head.append(s);

  const contar = (path, title) => window.goatcounter.count?.({ path, title, event: true });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("a, button");
    if (!b) return;
    if (b.id === "enviar") {
      const tipo = !pedido ? "lectura" : pedido.evento ? "evento" : pedido.astral ? "carta-astral" : pedido.regalo ? "regalo" : "lectura";
      contar("whatsapp-pedido-" + tipo, "WhatsApp: pedido de " + tipo);
    } else if (b.id === "pago-comprobante") contar("whatsapp-comprobante", "WhatsApp: mandar comprobante");
    else if (b.id === "rg-coordinar") contar("whatsapp-regalo-recibido", "WhatsApp: coordinar regalo recibido");
    else if (/wa\.me/.test(b.href)) contar("whatsapp-consulta", "WhatsApp: consulta");
    else if (/instagram\.com|ig\.me/.test(b.href)) contar("instagram", "Instagram");
    else if (/tiktok\.com/.test(b.href)) contar("tiktok", "TikTok");
  }, true);
})();
