// Redirect markup for the prerendered `/` only. Keep the language list and the matching rule
// in sync with SUPPORTED_LANGS, DEFAULT_LANG and resolvePreferredLang() in src/app/core/i18n/langs.ts.

/** Picks the first `navigator.languages` entry whose primary subtag is supported (`es-419` → `es`). */
export const ROOT_REDIRECT_SCRIPT = `<script>
    // "/" has no page of its own: go to the visitor's language before anything renders.
    (function () {
      if (location.pathname !== '/') return;
      var supported = ['es', 'en', 'pt', 'fr'];
      var prefs = navigator.languages || [navigator.language || ''];
      var lang = 'es';
      for (var i = 0; i < prefs.length; i++) {
        var primary = String(prefs[i]).split('-')[0].toLowerCase();
        if (supported.indexOf(primary) !== -1) { lang = primary; break; }
      }
      location.replace('/' + lang + location.search + location.hash);
    })();
  </script>`;

/** Only for visitors without JavaScript; inside <noscript> it never fires when the script runs. */
export const ROOT_NOSCRIPT_REFRESH = '<noscript><meta http-equiv="refresh" content="0; url=/es"></noscript>';

/** Markers that make a page navigate away on load. */
export const REDIRECT_MARKERS = [/location\.replace\(/, /http-equiv="refresh"/i];
