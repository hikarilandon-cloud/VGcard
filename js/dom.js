(function () {
  window.VNP = window.VNP || {};

  window.VNP.dom = {
    inputCardName: document.getElementById('input-card-name'),
    inputNation: document.getElementById('input-nation'),
    inputCardType: document.getElementById('input-card-type'),
    inputImageLayout: document.getElementById('input-image-layout'),
    inputIsSp: document.getElementById('input-is-sp'),
    inputSubtext: document.getElementById('input-subtext'),
    inputCardImage: document.getElementById('input-card-image'),
    inputBgImage: document.getElementById('input-bg-image'),
    inputCardScale: document.getElementById('input-card-scale'),
    scaleValue: document.getElementById('scale-value'),
    inputPreviewFontSize: document.getElementById('input-preview-font-size'),
    previewFontSizeValue: document.getElementById('preview-font-size-value'),
    inputTitleScale: document.getElementById('input-title-scale'),
    titleScaleValue: document.getElementById('title-scale-value'),
    inputEffect: document.getElementById('input-effect'),
    cardSubtextDisplay: document.getElementById('card-subtext-display'),
    cardFlavorDisplay: document.getElementById('card-flavor-display'),
    cardEffectsDisplay: document.getElementById('card-effects-display'),
    cardArtFrame: document.getElementById('card-art-frame'),
    cardArtCanvas: document.getElementById('card-art-canvas'),
    cardSheetPreview: document.getElementById('card-sheet-preview'),
    sheetNationIcon: document.getElementById('sheet-nation-icon'),
    exportButton: document.getElementById('export-png'),
    cardNameTextNodes: document.querySelectorAll('.card-name-text')
  };
})();
