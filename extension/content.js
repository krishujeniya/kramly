(() => {
  const params = new URLSearchParams(window.location.search);
  const prompt = params.get("q");
  if (!prompt) return;

  const MAX_ATTEMPTS = 30;
  let attempts = 0;

  const timer = setInterval(() => {
    attempts += 1;
    const editor =
      document.querySelector('rich-textarea [contenteditable="true"]') ||
      document.querySelector('div[contenteditable="true"][role="textbox"]') ||
      document.querySelector("textarea");

    if (editor) {
      clearInterval(timer);
      editor.focus();
      if (editor.tagName === "TEXTAREA") {
        editor.value = prompt;
      } else {
        editor.textContent = prompt;
      }
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      clearInterval(timer);
    }
  }, 300);
})();
