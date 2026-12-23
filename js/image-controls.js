(function () {
  const VNP = window.VNP || (window.VNP = {});

  let dom;
  let canvas;
  let imageObj = null;
  let baseScale = 1;
  let userScale = 1;
  let minScale = 0.5;
  let maxScale = 3.0;

  function clamp(value) {
    return Math.min(maxScale, Math.max(minScale, value));
  }

  function getFrameSize() {
    return {
      width: dom.cardArtFrame.clientWidth,
      height: dom.cardArtFrame.clientHeight
    };
  }

  function updateSlider() {
    dom.inputCardScale.value = userScale.toFixed(2);
    dom.scaleValue.textContent = Math.round(userScale * 100) + "%";
  }

  function computeBaseScale() {
    if (!imageObj) return;
    const scaleX = canvas.getWidth() / imageObj.width;
    const scaleY = canvas.getHeight() / imageObj.height;
    baseScale = Math.min(scaleX, scaleY);
  }

  function centerImage() {
    if (!imageObj) return;
    imageObj.set({
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      originX: 'center',
      originY: 'center'
    });
  }

  function updateImageScale() {
    if (!imageObj) return;
    imageObj.scale(baseScale * userScale);
    canvas.requestRenderAll();
  }

  function applyScale(nextScale) {
    userScale = clamp(nextScale);
    updateSlider();
    updateImageScale();
  }

  function initCanvas() {
    const size = getFrameSize();
    canvas = new fabric.Canvas(dom.cardArtCanvas, {
      selection: false,
      preserveObjectStacking: true,
      enableRetinaScaling: true
    });
    canvas.setWidth(size.width);
    canvas.setHeight(size.height);
    canvas.setBackgroundColor('transparent', canvas.renderAll.bind(canvas));
    canvas.defaultCursor = 'grab';
    if (canvas.contextContainer) {
      canvas.contextContainer.imageSmoothingEnabled = true;
      canvas.contextContainer.imageSmoothingQuality = 'high';
    }
    canvas.on('mouse:down', function (e) {
      if (e.target === imageObj) {
        canvas.setCursor('grabbing');
      } else {
        canvas.setCursor('default');
      }
    });
    canvas.on('mouse:up', function () {
      canvas.setCursor('default');
    });
  }

  function loadImage(source) {
    if (!canvas) return;
    fabric.Image.fromURL(source, function (img) {
      imageObj = img;
      imageObj.set({
        originX: 'center',
        originY: 'center',
        left: canvas.getWidth() / 2,
        top: canvas.getHeight() / 2,
        selectable: true,
        evented: true,
        hoverCursor: 'grab',
        hasControls: false,
        hasBorders: false,
        lockRotation: true,
        lockScalingX: true,
        lockScalingY: true,
        objectCaching: false
      });

      canvas.clear();
      canvas.add(imageObj);
      canvas.requestRenderAll();
      computeBaseScale();
      userScale = 1.0;
      updateSlider();
      updateImageScale();
    }, { crossOrigin: 'anonymous' });
  }

  function resizeCanvas() {
    if (!canvas || !dom) return;
    const size = getFrameSize();
    canvas.setWidth(size.width);
    canvas.setHeight(size.height);
    if (canvas.contextContainer) {
      canvas.contextContainer.imageSmoothingEnabled = true;
      canvas.contextContainer.imageSmoothingQuality = 'high';
    }
    if (imageObj) {
      computeBaseScale();
      centerImage();
      updateImageScale();
    }
    canvas.requestRenderAll();
  }

  function resetImageTransform() {
    userScale = 1.0;
    updateSlider();
    if (imageObj) {
      centerImage();
      updateImageScale();
    }
  }

  function init() {
    dom = VNP.dom;
    if (!dom || !dom.cardArtCanvas || !window.fabric) return;

    minScale = parseFloat(dom.inputCardScale.min || "0.5");
    maxScale = parseFloat(dom.inputCardScale.max || "3.0");
    userScale = parseFloat(dom.inputCardScale.value || "1.0");
    fabric.devicePixelRatio = Math.max(window.devicePixelRatio || 1, 2);

    initCanvas();
    applyScale(userScale);

    dom.cardArtFrame.addEventListener('wheel', function (e) {
      e.preventDefault();
      const direction = e.deltaY < 0 ? 1 : -1;
      const step = 0.05;
      applyScale(userScale + direction * step);
    }, { passive: false });
  }

  VNP.imageControls = {
    init: init,
    applyScale: applyScale,
    resetImageTransform: resetImageTransform,
    loadImage: loadImage,
    resizeCanvas: resizeCanvas
  };
})();
