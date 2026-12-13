/** Session flag set once Dart has woken up, so the loader shows once per visit. */
export const SESSION_KEY = "dart-awake";

/** Inline <head> script: skips the loader on repeat visits (or reduced motion) before first paint. */
export const INTRO_SKIP_SCRIPT = `try{if(sessionStorage.getItem("${SESSION_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`;
