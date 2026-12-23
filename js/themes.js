(function () {
  const VNP = window.VNP || (window.VNP = {});

  VNP.NATION_THEMES = {
    "Brandt Gate": {
      accent: "#00d4ff",
      solid: "#003b99",
      grad1: "#090979",
      grad2: "#020024",
      frame: "#747474",
      icon: "img/BG_ICON.png"
    },
    "Stoicheia": {
      accent: "#00ff88",
      solid: "#006437",
      grad1: "#073a1e",
      grad2: "#020024",
      frame: "#58ad87",
      icon: "img/STOICH_ICON.png"
    },
    "Dragon Empire": {
      accent: "#ff3333",
      solid: "#800000",
      grad1: "#4a0000",
      grad2: "#020024",
      frame: "#ed2024",
      icon: "img/DE_ICON.png"
    },
    "Keter Sanctuary": {
      accent: "#ffd700",
      solid: "#8b7500",
      grad1: "#4a3c00",
      grad2: "#020024",
      frame: "#ffe115",
      icon: "img/KT_ICON.png"
    },
    "Dark States": {
      accent: "#a020f0",
      solid: "#4b0082",
      grad1: "#2e0854",
      grad2: "#020024",
      frame: "#5169a7",
      icon: "img/DS_ICON.png"
    },
    "Lyrical Monasterio": {
      accent: "#ff82ab",
      solid: "#c71585",
      grad1: "#6d104b",
      grad2: "#020024",
      frame: "#ff5dae",
      icon: "img/LM_ICON.png"
    },
    "Collab": {
      accent: "#3b82f6",
      solid: "#1d4ed8",
      grad1: "#1e3a8a",
      grad2: "#020024",
      frame: "#007bff",
      icon: ""
    }
  };

  VNP.updateNationTheme = function (nationName) {
    const dom = VNP.dom;
    if (!dom) return;

    const theme = VNP.NATION_THEMES[nationName] || VNP.NATION_THEMES["Brandt Gate"];
    document.documentElement.style.setProperty('--nation-accent', theme.accent);
    document.documentElement.style.setProperty('--nation-solid', theme.solid);
    document.documentElement.style.setProperty('--nation-gradient-1', theme.grad1);
    document.documentElement.style.setProperty('--nation-gradient-2', theme.grad2);
    document.documentElement.style.setProperty('--nation-frame-color', theme.frame || "#5a4de6");

    if (theme.icon) {
      dom.sheetNationIcon.style.backgroundImage = "url('" + theme.icon + "')";
      dom.sheetNationIcon.style.display = 'block';
    } else {
      dom.sheetNationIcon.style.backgroundImage = 'none';
      dom.sheetNationIcon.style.display = 'none';
    }
  };
})();
