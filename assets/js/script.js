/* Aviso de página de fãs: aparece depois que a abertura termina */
(function () {
  function avisar() {
    alert("Esta é uma página de fãs dedicada ao LYKN, criada por fãs e sem vínculo oficial com o grupo ou sua empresa.");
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
