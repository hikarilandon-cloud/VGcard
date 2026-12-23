(function () {
  const VNP = window.VNP || (window.VNP = {});
  const dom = VNP.dom;
  if (!dom) return;

  dom.cardSheetPreview.style.setProperty('--preview-font-size', dom.inputPreviewFontSize.value + "px");
  dom.previewFontSizeValue.textContent = dom.inputPreviewFontSize.value + "px";
  dom.cardSheetPreview.style.setProperty('--title-scale', dom.inputTitleScale.value);
  dom.titleScaleValue.textContent = Math.round(parseFloat(dom.inputTitleScale.value) * 100) + "%";

  if (VNP.imageControls && typeof VNP.imageControls.init === 'function') {
    VNP.imageControls.init();
  }

  if (VNP.imageControls && typeof VNP.imageControls.loadImage === 'function') {
    VNP.imageControls.loadImage('../www.vg-iyako.me/none_.png');
  }

  dom.inputCardScale.addEventListener('input', function (e) {
    if (VNP.imageControls && typeof VNP.imageControls.applyScale === 'function') {
      VNP.imageControls.applyScale(parseFloat(e.target.value));
    }
  });

  dom.inputPreviewFontSize.addEventListener('input', function (e) {
    const fontSize = e.target.value;
    dom.previewFontSizeValue.textContent = fontSize + "px";
    dom.cardSheetPreview.style.setProperty('--preview-font-size', fontSize + "px");
  });

  dom.inputTitleScale.addEventListener('input', function (e) {
    const titleScale = parseFloat(e.target.value);
    dom.titleScaleValue.textContent = Math.round(titleScale * 100) + "%";
    dom.cardSheetPreview.style.setProperty('--title-scale', titleScale);
  });

  dom.exportButton.addEventListener('click', async function () {
    const originalLabel = dom.exportButton.textContent;
    dom.exportButton.disabled = true;
    dom.exportButton.textContent = 'Dang xuat...';

    try {
      const exportScale = 3;
      const width = dom.cardSheetPreview.offsetWidth;
      const height = dom.cardSheetPreview.offsetHeight;
      const canvas = await html2canvas(dom.cardSheetPreview, {
        backgroundColor: null,
        scale: exportScale,
        width: width,
        height: height,
        useCORS: true
      });

      const link = document.createElement('a');
      link.download = "vanguard-card-" + Date.now() + ".png";
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error(error);
      alert('Khong the xuat PNG. Hay thu lai.');
    } finally {
      dom.exportButton.disabled = false;
      dom.exportButton.textContent = originalLabel;
    }
  });

  function updateCardName(value) {
    const text = value || "Quiet Scientist";
    dom.cardNameTextNodes.forEach(function (node) {
      node.textContent = text;
    });
  }

  updateCardName(dom.inputCardName.value);
  dom.inputCardName.addEventListener('input', function (e) {
    updateCardName(e.target.value);
  });

  function updateSubtextAndFlavor(value) {
    const raw = value || "";
    const parts = raw.split("//");
    const subtext = (parts[0] || "").trim();
    const flavor = parts.slice(1).join("//").trim();
    dom.cardSubtextDisplay.textContent = subtext;

    if (flavor) {
      dom.cardFlavorDisplay.textContent = flavor;
      dom.cardFlavorDisplay.style.display = 'block';
    } else {
      dom.cardFlavorDisplay.textContent = '';
      dom.cardFlavorDisplay.style.display = 'none';
    }
  }

  updateSubtextAndFlavor(dom.inputSubtext.value);
  dom.inputSubtext.addEventListener('input', function (e) {
    updateSubtextAndFlavor(e.target.value);
  });

  function updateImageLayout() {
    if (dom.inputImageLayout.value === 'horizontal') {
      dom.cardArtFrame.classList.add('image-layout-horizontal');
    } else {
      dom.cardArtFrame.classList.remove('image-layout-horizontal');
    }

    if (VNP.imageControls && typeof VNP.imageControls.resizeCanvas === 'function') {
      VNP.imageControls.resizeCanvas();
    }
  }

  dom.inputImageLayout.addEventListener('change', updateImageLayout);
  updateImageLayout();

  function updateEffects() {
    if (VNP.effects && typeof VNP.effects.updateEffects === 'function') {
      VNP.effects.updateEffects();
    }
  }

  dom.inputEffect.addEventListener('input', updateEffects);
  dom.inputCardType.addEventListener('change', updateEffects);
  dom.inputIsSp.addEventListener('change', updateEffects);

  dom.inputNation.addEventListener('change', function (e) {
    if (typeof VNP.updateNationTheme === 'function') {
      VNP.updateNationTheme(e.target.value);
    }
    updateEffects();
  });

  dom.inputCardImage.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (event) {
        if (VNP.imageControls && typeof VNP.imageControls.loadImage === 'function') {
          VNP.imageControls.loadImage(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  });

  if (dom.inputBgImage) {
    dom.inputBgImage.addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
          dom.cardSheetPreview.style.backgroundImage = `url('${event.target.result}')`;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Bind Keyword Manager UI Events
  const toggleBtn = document.getElementById('toggle-keyword-mgr');
  const kwContent = document.getElementById('keyword-mgr-content');
  const kwPanel = document.getElementById('kw-manager-panel');

  if (toggleBtn && kwContent && kwPanel) {
    toggleBtn.addEventListener('click', function () {
      const isVisible = kwContent.style.display !== 'none';
      if (isVisible) {
        kwContent.style.display = 'none';
        kwPanel.classList.remove('active');
      } else {
        kwContent.style.display = 'flex';
        kwPanel.classList.add('active');
        if (VNP.effects && typeof VNP.effects.renderCustomKeywordsList === 'function') {
          VNP.effects.renderCustomKeywordsList();
        }
      }
    });
  }

  const kwAddBtn = document.getElementById('kw-add-btn');
  if (kwAddBtn) {
    kwAddBtn.addEventListener('click', function () {
      const nameInput = document.getElementById('kw-input-name');
      const fileInput = document.getElementById('kw-input-image');
      const classSelect = document.getElementById('kw-input-class');
      const suffixCheck = document.getElementById('kw-input-suffix');

      if (!nameInput || !fileInput || !classSelect || !suffixCheck) return;

      const name = nameInput.value.trim();
      const cssClass = classSelect.value;
      const useSuffix = suffixCheck.checked;
      const file = fileInput.files[0];

      if (!name) {
        alert('Vui lòng nhập tên Keyword.');
        return;
      }

      if (!file) {
        alert('Vui lòng chọn ảnh icon cho Keyword.');
        return;
      }

      const reader = new FileReader();
      reader.onload = function (e) {
        const base64Img = e.target.result;
        if (VNP.effects && typeof VNP.effects.addCustomKeyword === 'function') {
          VNP.effects.addCustomKeyword(name, base64Img, cssClass, useSuffix);
          // Clear inputs after success
          nameInput.value = '';
          fileInput.value = '';
          suffixCheck.checked = false;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  const kwExportBtn = document.getElementById('kw-export-btn');
  if (kwExportBtn) {
    kwExportBtn.addEventListener('click', function () {
      if (VNP.effects && typeof VNP.effects.exportKeywordsJSON === 'function') {
        VNP.effects.exportKeywordsJSON();
      }
    });
  }

  if (typeof VNP.updateNationTheme === 'function') {
    VNP.updateNationTheme(dom.inputNation.value);
  }

  dom.inputEffect.value = "[AUTO](VC): Khi đơn vị này intercepts, nếu vanguard đối thủ có grade 3 hoặc lớn hơn, đơn vị này nhận [Power]+5000 đến cuối trận đấu. Nếu bạn không có rear-guard hàng sau, nhận [Shield]+15000 thay vị +5000.";
  updateEffects();
})();
