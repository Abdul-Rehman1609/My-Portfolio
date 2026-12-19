(function () {
  if (!window.React || !window.htm) {
    console.error("React or htm failed to load.");
    return;
  }
  window.UI = {
    html: window.htm.bind(window.React.createElement)
  };
  window.PortfolioComponents = window.PortfolioComponents || {};
})();
