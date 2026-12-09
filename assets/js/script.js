/* Aviso de página de fãs: aparece depois que a abertura termina */
(function () {
  function avisar() {
    alert(" Olá, seja bem-vindo ao site de fãs do LYKN! Aqui você encontrará informações sobre o grupo, seus integrantes, suas músicas e muito mais. Aproveite sua visita!");
  }

  var abertura = document.getElementById("abertura");
  if (!abertura) { avisar(); return; } /* sem abertura: avisa na hora */

  /* espera a abertura sair da página para mostrar o aviso */
  new MutationObserver(function (mudancas, observador) {
    if (!abertura.isConnected) {
      observador.disconnect();
      avisar();
    }
  }).observe(abertura.parentNode, { childList: true });
})();
