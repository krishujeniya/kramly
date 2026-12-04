(() => {
  const params = new URLSearchParams(window.location.search);
  const prompt = params.get("q") || params.get("prompt");
  if (!prompt) return;

  const MAX_ATTEMPTS = 40;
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
        editor.dispatchEvent(new Event("input", { bubbles: true }));
      } else {
        // execCommand ensures Angular/rich-textarea frameworks register the change
        const inserted = document.execCommand("insertText", false, prompt);
        if (!inserted) {
          editor.textContent = prompt;
          editor.dispatchEvent(
            new InputEvent("input", { bubbles: true, data: prompt })
          );
        }
      }
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      clearInterval(timer);
    }
  }, 250);
})();
