/**
 * Decides before first paint whether the crest intro plays: once per browser session, never
 * with prefers-reduced-motion. Lives outside the "use client" IntroLoader module so the server
 * layout can inline it as a plain string.
 */
export const INTRO_KEY = "mo-intro-seen";
export const INTRO_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("intro-skip")}else{sessionStorage.setItem("${INTRO_KEY}","1")}}catch(e){document.documentElement.classList.add("intro-skip")}`;
