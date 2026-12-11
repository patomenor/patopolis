/**
 * Script do tema (claro, escuro ou do sistema) para páginas renderizadas no servidor.
 *
 * - aplica o tema salvo antes da pintura (coloque no `<head>`);
 * - qualquer elemento com `data-set-theme="light|dark|system|toggle"` troca o tema ao clicar.
 *
 * Sem tema salvo, o daisyUI segue o `prefers-color-scheme` do sistema.
 *
 * Astro: `<script is:inline set:html={THEME_SCRIPT} />`
 */
export const THEME_SCRIPT = `(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  function apply(theme) {
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
  }
  try { apply(localStorage.getItem(KEY)); } catch (e) {}
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[data-set-theme]') : null;
    if (!target) return;
    var theme = target.getAttribute('data-set-theme');
    if (theme === 'toggle') {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      theme = current === 'dark' ? 'light' : 'dark';
    }
    try {
      if (theme === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch (e) {}
    apply(theme);
  });
})();`;
