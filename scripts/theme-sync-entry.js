import { StatusBar, Style } from '@capacitor/status-bar';
import { NavigationBar } from '@hugotomazi/capacitor-navigation-bar';

(() => {
  'use strict';

  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const colors = {
    light: { background: '#E4ECF5', iconStyle: Style.Light, darkButtons: true },
    dark: { background: '#02070D', iconStyle: Style.Dark, darkButtons: false }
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

    nativeQueue = nativeQueue.then(() => Promise.allSettled([
      safeCall(() => StatusBar.setBackgroundColor({ color: palette.background })),
      safeCall(() => StatusBar.setStyle({ style: palette.iconStyle })),
      safeCall(() => NavigationBar.setTransparency({ isTransparent: false })),
      safeCall(() => NavigationBar.setColor({
        color: palette.background,
        darkButtons: palette.darkButtons
      }))
    ])).catch(() => {});
  };

  window.purchaseSalesThemeSync = syncTheme;
  syncTheme();
  new MutationObserver(syncTheme).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
})();
