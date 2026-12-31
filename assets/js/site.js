document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".content pre").forEach((pre) => {
    if (pre.dataset.controlsReady === "true" || pre.querySelector("code.language-mermaid, code.lang-mermaid")) return;
    pre.dataset.controlsReady = "true";
    const wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    const toolbar = document.createElement("div");
    toolbar.className = "code-toolbar";
    toolbar.setAttribute("dir", "ltr");

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "code-action";
    copy.textContent = "Copy";
    copy.addEventListener("click", async () => {
      const code = pre.querySelector("code");
      const value = code ? code.innerText : pre.innerText;
      try {
        await navigator.clipboard.writeText(value);
        copy.textContent = "Copied";
      } catch {
        const field = document.createElement("textarea");
        field.value = value;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try { document.execCommand("copy"); copy.textContent = "Copied"; }
        catch { copy.textContent = "Copy failed"; }
        field.remove();
      }
      window.setTimeout(() => { copy.textContent = "Copy"; }, 1600);
    });

    const wrap = document.createElement("button");
    wrap.type = "button";
    wrap.className = "code-action";
    wrap.textContent = "Wrap";
    wrap.addEventListener("click", () => {
      const active = pre.classList.toggle("code-wrapped");
      wrap.textContent = active ? "Unwrap" : "Wrap";
    });
    toolbar.append(copy, wrap);
    wrapper.insertBefore(toolbar, pre);
  });
});
