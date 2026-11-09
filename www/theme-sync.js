(() => {
  'use strict';

  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const colors = {
    light: { background: '#E4ECF5', iconStyle: 'LIGHT', darkButtons: true },
    dark: { background: '#02070D', iconStyle: 'DARK', darkButtons: false }
  };
  let nativeQueue = Promise.resolve();

  const isAndroidApp = () => {
    try {
      const cap = window.Capacitor;
      return !!cap && cap.isNativePlatform() && cap.getPlatform() === 'android';
    } catch (_) {
      return false;
    }
  };

  const safeCall = (fn) => {
    try { return Promise.resolve(fn()); }
    catch (_) { return Promise.resolve(); }
  };

  const syncTheme = () => {
    const dark = root.dataset.theme === 'dark';
    const theme = dark ? 'dark' : 'light';
    const palette = colors[theme];

    if (meta) meta.content = palette.background;
    root.style.colorScheme = theme;

    if (!isAndroidApp()) return;

    const plugins = window.Capacitor && window.Capacitor.Plugins;
    const statusBar = plugins && plugins.StatusBar;
    const navigationBar = plugins && plugins.NavigationBar;
    nativeQueue = nativeQueue.then(() => Promise.allSettled([
      ...(statusBar && statusBar.setBackgroundColor
        ? [safeCall(() => statusBar.setBackgroundColor({ color: palette.background }))]
        : []),
      ...(statusBar && statusBar.setStyle
        ? [safeCall(() => statusBar.setStyle({ style: palette.iconStyle }))]
        : []),
      ...(navigationBar && navigationBar.setTransparency
        ? [safeCall(() => navigationBar.setTransparency({ isTransparent: false }))]
        : []),
      ...(navigationBar && navigationBar.setColor
        ? [safeCall(() => navigationBar.setColor({
          color: palette.background,
          darkButtons: palette.darkButtons
        }))]
        : [])
    ])).catch(() => {});
  };

  window.purchaseSalesThemeSync = syncTheme;
  syncTheme();
  new MutationObserver(syncTheme).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
})();
