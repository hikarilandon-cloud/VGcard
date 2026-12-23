(function () {
  const VNP = window.VNP || (window.VNP = {});

  // Local fallback mapping in case keywords.json fails to load (e.g. file:// protocol CORS block)
  let keywordsData = {
    "AUTO": { "img": "AUTO", "alt": "AUTO", "class": "image-wrapper Iskill", "useSuffix": true },
    "ACT": { "img": "ACT", "alt": "ACT", "class": "image-wrapper Iskill", "useSuffix": true },
    "CONT": { "img": "CONT", "alt": "CONT", "class": "image-wrapper Iskill", "useSuffix": true },
    "Stand": { "img": "Stand Icon", "alt": "Stand", "class": "image-wrapper skill", "useSuffix": true },
    "Rest": { "img": "Rest Icon", "alt": "Rest", "class": "image-wrapper skill", "useSuffix": true },
    "1/Turn": { "img": "1 per turn", "alt": "1/Turn", "class": "image-wrapper Iskill", "useSuffix": true },
    "1/Fight": { "img": "1 per fight", "alt": "1/Fight", "class": "image-wrapper Iskill", "useSuffix": true },
    "Critical Trigger": { "img": "Trigger Crit mini icon", "alt": "Crit", "class": "image-wrapper skill", "useSuffix": false },
    "Draw Trigger": { "img": "Trigger Draw mini icon", "alt": "Draw", "class": "image-wrapper skill", "useSuffix": false },
    "Heal Trigger": { "img": "Trigger Heal mini icon", "alt": "Heal", "class": "image-wrapper skill", "useSuffix": false },
    "Front Trigger": { "img": "Trigger Front mini icon-29", "alt": "Front", "class": "image-wrapper skill", "useSuffix": false },
    "Over Trigger": { "img": "Trigger Over mini icon", "alt": "Over", "class": "image-wrapper skill", "useSuffix": false },
    "Regalis Piece": { "img": "Regalis Piece Icon", "alt": "Regalis", "class": "image-wrapper mskill", "useSuffix": false },
    "Revoldress": { "img": "RevolDress Icon", "alt": "Revoldress", "class": "image-wrapper revol", "useSuffix": false },
    "Unique Skill": { "img": "US", "alt": "US", "class": "image-wrapper revol", "useSuffix": false },
    "Ace Unit": { "img": "AceU", "alt": "AceU", "class": "image-wrapper revol", "useSuffix": false },
    "Overdress": { "img": "o-Dress icon EN", "alt": "Overdress", "class": "image-wrapper sskill", "useSuffix": false },
    "Divine Skill": { "img": "Divine", "alt": "Divine", "class": "image-wrapper divine", "useSuffix": false },
    "Mate Unit": { "img": "MateUnit", "alt": "Mate", "class": "image-wrapper mskill", "useSuffix": false },
    "Ultimate Stride": { "img": "ultimatestride", "alt": "Ultimate Stride", "class": "image-wrapper mskill", "useSuffix": false },
    "[Stride]": { "img": "Stride EN", "alt": "Stride", "class": "image-wrapper strideSkill", "useSuffix": false },
    "G Guard": { "img": "gguard", "alt": "G Guard", "class": "image-wrapper mskill", "useSuffix": false },
    "Xodress": { "img": "xodress", "alt": "Xodress", "class": "image-wrapper xoskill", "useSuffix": false },
    "Glitter": { "img": "glitter", "alt": "Glitter", "class": "image-wrapper mskill", "useSuffix": false },
    "Unisondress": { "img": "Unison", "alt": "Unison", "class": "image-wrapper bskill", "useSuffix": false },
    "Dressboost": { "img": "dressboost", "alt": "Dressboost", "class": "image-wrapper sskill", "useSuffix": false },
    "VC": { "img": "VC", "alt": "VC", "class": "image-wrapper circle", "useSuffix": true },
    "RC": { "img": "RC", "alt": "RC", "class": "image-wrapper circle", "useSuffix": true },
    "GC": { "img": "GC", "alt": "GC", "class": "image-wrapper circle", "useSuffix": true },
    "COST": { "img": "COST", "alt": "COST", "class": "image-wrapper cost", "useSuffix": true }
  };

  // Helper to load both baseline keywords.json and custom keywords from localStorage
  function loadKeywords() {
    fetch('js/keywords.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP error ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        keywordsData = data;
        mergeCustomKeywords();
        updateEffects();
        renderCustomKeywordsList();
      })
      .catch(function (error) {
        console.warn('Could not load keywords.json dynamically. Using local fallback. Details:', error);
        mergeCustomKeywords();
        updateEffects();
        renderCustomKeywordsList();
      });
  }

  // Merge custom keywords from localStorage
  function mergeCustomKeywords() {
    try {
      const stored = localStorage.getItem('VNP_custom_keywords');
      if (stored) {
        const customKeywords = JSON.parse(stored);
        Object.assign(keywordsData, customKeywords);
      }
    } catch (e) {
      console.error('Error merging custom keywords:', e);
    }
  }

  // Add a custom keyword
  function addCustomKeyword(name, base64Img, cssClass, useSuffix) {
    if (!name) return alert('Vui lòng nhập tên Keyword.');
    if (!base64Img) return alert('Vui lòng chọn hoặc kéo thả một hình ảnh.');

    let customKeywords = {};
    try {
      const stored = localStorage.getItem('VNP_custom_keywords');
      if (stored) {
        customKeywords = JSON.parse(stored);
      }
    } catch (e) {
      console.error(e);
    }

    customKeywords[name] = {
      img: base64Img,
      alt: name,
      class: cssClass,
      useSuffix: !!useSuffix,
      isCustom: true
    };

    localStorage.setItem('VNP_custom_keywords', JSON.stringify(customKeywords));

    // Update active memory
    keywordsData[name] = customKeywords[name];
    updateEffects();
    renderCustomKeywordsList();
  }

  // Remove a custom keyword
  function removeCustomKeyword(name) {
    let customKeywords = {};
    try {
      const stored = localStorage.getItem('VNP_custom_keywords');
      if (stored) {
        customKeywords = JSON.parse(stored);
      }
    } catch (e) {
      console.error(e);
    }

    delete customKeywords[name];
    localStorage.setItem('VNP_custom_keywords', JSON.stringify(customKeywords));

    // Remove from active memory
    if (keywordsData[name]) {
      delete keywordsData[name];
    }

    // Reload baseline + remaining custom keywords
    loadKeywords();
  }

  // Render list of custom keywords in the UI panel
  function renderCustomKeywordsList() {
    const listContainer = document.getElementById('custom-kw-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    let customKeywords = {};
    try {
      const stored = localStorage.getItem('VNP_custom_keywords');
      if (stored) {
        customKeywords = JSON.parse(stored);
      }
    } catch (e) {
      console.error(e);
    }

    const keys = Object.keys(customKeywords);
    if (keys.length === 0) {
      listContainer.innerHTML = '<div style="color: #64748b; font-style: italic; font-size: 11px; padding: 4px;">Chưa có keyword custom nào.</div>';
      return;
    }

    keys.forEach(function (name) {
      const kw = customKeywords[name];
      const item = document.createElement('div');
      item.className = 'kw-item';
      item.innerHTML = `
        <div class="kw-item-info">
          <img src="${kw.img}" class="kw-item-img" alt="${kw.alt}">
          <span><strong>${name}</strong></span>
        </div>
        <button type="button" class="kw-item-del-btn" data-name="${name}">×</button>
      `;
      listContainer.appendChild(item);
    });

    // Add event listeners to delete buttons
    listContainer.querySelectorAll('.kw-item-del-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const name = this.getAttribute('data-name');
        removeCustomKeyword(name);
      });
    });
  }

  // Export current keywordsData to keywords.json file for download
  function exportKeywordsJSON() {
    const blob = new Blob([JSON.stringify(keywordsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'keywords.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  function convertTextToHTML(text, options) {
    if (!text) return "Hiệu ứng lá bài sẽ được render tại đây...";

    const opts = options || {};
    const cardType = opts.cardType || "";
    const isSpecial = !!opts.isSp || cardType.includes("tk") || cardType === "nudsr";

    let html = text;

    html = html.replace(/\/\*([\s\S]*?)\*\//g, "《span class='text-red-500'》$1《/span》");

    html = html.replaceAll("<<", "&#12298;").replaceAll(">>", "&#12299;");

    while (html.indexOf("<") !== -1 && html.indexOf(">") !== -1) {
      let content = "";
      let startIdx = html.indexOf("<");
      let d = startIdx + 1;
      while (html.charAt(d) !== ">" && d < html.length) {
        content += html.charAt(d);
        d++;
      }
      html = html.substring(0, startIdx) + "《span class='quitt'》&lt;《/span》" + content + "《span class='quitt'》&gt;《/span》" + html.substring(d + 1);
    }
    html = html.replaceAll("《", "<").replaceAll("》", ">");

    const suffix = isSpecial ? "SP" : "";
    const prefix = "../www.vg-iyako.me/";

    html = html.replaceAll("/i", "<span class='italic reminder'>(").replaceAll("i/", ")</span>");

    html = html.replaceAll("_*", "<span class='image-wrapper under-line'>").replaceAll("*_", "</span>");

    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;

    function ra(node, isRed) {
      const children = Array.prototype.slice.call(node.childNodes);
      for (let i = 0; i < children.length; i++) {
        const child = children[i];

        if (child.nodeType === Node.TEXT_NODE) {
          let text = child.textContent;
          const tokens = [];

          function addToken(htmlTag) {
            const placeholder = `__KW_TOKEN_${tokens.length}__`;
            tokens.push(htmlTag);
            return placeholder;
          }

          function buildKeywordImgTag(key) {
            const item = keywordsData && keywordsData[key];
            if (!item) return key;

            let imgSrc = item.img;
            if (typeof imgSrc === 'string' && !imgSrc.startsWith("data:")) {
              const itemSuffix = item.useSuffix ? suffix : "";
              imgSrc = prefix + item.img + itemSuffix + ".png";
            }

            return "<img src='" + imgSrc + "' alt='" + item.alt + "' class='" + item.class + "'>";
          }

          // Preserve brackets around VC/RC/GC by converting them to placeholders first.
          text = text.replace(/\((VC|RC|GC)\)/g, function (match, key) {
            const token = "(" + buildKeywordImgTag(key) + ")";
            return addToken(token);
          });

          text = text.replace(/\[(VC|RC|GC)\]/g, function (match, key) {
            const token = "[" + buildKeywordImgTag(key) + "]";
            return addToken(token);
          });

          // 1. Replace keywords (sorted by length descending)
          if (keywordsData) {
            const sortedKeys = Object.keys(keywordsData).sort(function (a, b) {
              return b.length - a.length;
            });

            sortedKeys.forEach(function (key) {
              const item = keywordsData[key];
              let imgSrc = item.img;
              
              if (typeof imgSrc === 'string' && !imgSrc.startsWith("data:")) {
                const itemSuffix = item.useSuffix ? suffix : "";
                imgSrc = prefix + item.img + itemSuffix + ".png";
              }
              
              const imgTag = "<img src='" + imgSrc + "' alt='" + item.alt + "' class='" + item.class + "'>";
              const placeholder = addToken(imgTag);
              
              if (key.startsWith("[") && key.endsWith("]")) {
                text = text.replaceAll(key, placeholder);
              } else {
                text = text.replaceAll("[" + key + "]", placeholder);
                text = text.replaceAll(key, placeholder);
              }
            });
          }

          // 2. Replace Blast Charges (EB, EC, CB, CC, SB, SC)
          const bcTypes = [
            { short: "EB", full: "Energy Blast" },
            { short: "EC", full: "Energy Charge" },
            { short: "CB", full: "Counter Blast" },
            { short: "CC", full: "Counter Charge" },
            { short: "SB", full: "Soul Blast" },
            { short: "SC", full: "Soul Charge" }
          ];

          bcTypes.forEach(function (item) {
            const type = item.short;
            const full = item.full;
            
            // Match short or full name with optional spaces and a numeric parameter, e.g., CB(1), Soul Blast (1)
            const regexWithNum = new RegExp("(?:" + type + "|" + full + ")\\s*\\((\\d+)\\)", "g");
            text = text.replace(regexWithNum, function (match, num) {
              const imgTag = "<img src='" + prefix + "BlastCharge/" + type + num + ".png' alt='" + type + num + "' class='image-wrapper skill'>";
              return addToken(imgTag);
            });

            // Match short or full name with optional spaces and empty parameter, e.g., CB(), Soul Blast ()
            const regexEmpty = new RegExp("(?:" + type + "|" + full + ")\\s*\\(\\)", "g");
            text = text.replace(regexEmpty, function () {
              const imgTag = "<img src='" + prefix + "BlastCharge/" + type + ".png' alt='" + type + "' class='image-wrapper skill'>";
              return addToken(imgTag);
            });
          });

          // 3. Support both GB[1-8], GB [1-8], Generation Break[1-8], and Generation Break [1-8]
          text = text.replace(/(?:GB|Generation Break)\s?([1-8])/g, function (match, num) {
            const imgTag = "<img src='" + prefix + "GB/GB" + num + ".png' alt='GB" + num + "' class='image-wrapper skill'>";
            return addToken(imgTag);
          });

          // 4. Replace Legion
          text = text.replace(/Legion(26000|23000|22000|21000|20000)/g, function (match, val) {
            const num = val.substring(0, 2);
            const imgTag = "<img src='" + prefix + "legion/" + num + ".png' alt='Legion " + val + "' class='image-wrapper legion'>";
            return addToken(imgTag);
          });

          // 5. Replace brackets & basic values
          let se = "";
          let H = "";

          if (isRed) {
            se = isSpecial ? "E" : "";
            H = isSpecial ? "e" : "";
          } else {
            if (isSpecial) {
              se = "E";
              H = "e";
            }
          }

          // Match ): first to prevent matching ) in ):
          text = text.replaceAll("):", addToken("<span style='white-space: nowrap'><img src='" + prefix + se + "RSB" + suffix + ".png' alt='Image' class='brack image-wrapper'>:</span>"));
          text = text.replaceAll("(", addToken("<span class='image-wrapper'><img src='" + prefix + se + "LSB" + suffix + ".png' alt='Image' class='brack'></span>"));
          text = text.replaceAll(")", addToken("<span><img src='" + prefix + se + "RSB" + suffix + ".png' alt='Image' class='brack image-wrapper'></span>"));

          const powerPrefix = isRed ? "RED" : H;

          text = text.replaceAll("[Power]", addToken("<span class='image-wrapper'><img src='" + prefix + powerPrefix + "Power Icon" + suffix + ".png' alt='Power' class='value'></span>"));
          text = text.replaceAll("[Shield]", addToken("<span class='image-wrapper'><img src='" + prefix + H + "Shield Icon" + suffix + ".png' alt='Shield' class='value'></span>"));
          text = text.replaceAll("[Critical]", addToken("<span class='image-wrapper'><img src='" + prefix + H + "Critical Icon" + suffix + ".png' alt='Critical' class='value'></span>"));

          // 6. Restore all placeholders to their actual HTML tags
          for (let k = 0; k < tokens.length; k++) {
            text = text.replaceAll(`__KW_TOKEN_${k}__`, tokens[k]);
          }

          const fragment = document.createRange().createContextualFragment(text);
          node.replaceChild(fragment, child);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          const childIsRed = isRed || (child.classList && child.classList.contains("text-red-500"));
          ra(child, childIsRed);
        }
      }
    }

    ra(tempDiv, false);
    return tempDiv.innerHTML;
  }

  function updateEffects() {
    const dom = VNP.dom;
    if (!dom) return;

    const rawText = dom.inputEffect.value;
    const parsedHTML = convertTextToHTML(rawText, {
      isSp: dom.inputIsSp.checked,
      cardType: dom.inputCardType.value
    });
    dom.cardEffectsDisplay.innerHTML = parsedHTML;
  }

  // Register methods on the global VNP object
  VNP.effects = {
    convertTextToHTML: convertTextToHTML,
    updateEffects: updateEffects,
    loadKeywords: loadKeywords,
    addCustomKeyword: addCustomKeyword,
    removeCustomKeyword: removeCustomKeyword,
    renderCustomKeywordsList: renderCustomKeywordsList,
    exportKeywordsJSON: exportKeywordsJSON
  };

  // Asynchronously load external keyword definitions from keywords.json
  loadKeywords();
})();
