if (!customElements.get("calalina-gallery")) {
  customElements.define("calalina-gallery", class extends HTMLElement {
    connectedCallback() {
      this.events?.abort();
      this.events = new AbortController();
      const options = {signal: this.events.signal};
      const slides = [...this.querySelectorAll(".market-slide")];
      if (slides.length < 2) return;
      const stage = this.querySelector(".market-stage");
      const dots = [...this.querySelectorAll("[data-index]")];
      let active = Number(this.dataset.active);
      const select = index => {
        const count = slides.length;
        active = (index + count) % count;
        this.dataset.active = active;
        slides.forEach((slide, i) => {
          const half = Math.floor(count / 2);
          slide.dataset.position = (i - active + count + half) % count - half;
          slide.setAttribute("aria-hidden", String(i !== active));
          if (i === active) dots[i].setAttribute("aria-current", "true");
          else dots[i].removeAttribute("aria-current");
        });
      };
      this.addEventListener("click", event => {
        const button = event.target.closest("button");
        if (button?.hasAttribute("data-index")) select(Number(button.dataset.index));
        if (button?.hasAttribute("data-step")) select(active + Number(button.dataset.step));
      }, options);
      this.addEventListener("keydown", event => {
        if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        select(active + (event.key === "ArrowRight" ? 1 : -1));
      }, options);
      let start = null;
      stage.addEventListener("pointerdown", event => {
        start = event.clientX;
        stage.setPointerCapture(event.pointerId);
      }, options);
      stage.addEventListener("pointercancel", () => {start = null}, options);
      stage.addEventListener("pointerup", event => {
        if (start !== null && Math.abs(event.clientX - start) > 32)
          select(active + (event.clientX < start ? 1 : -1));
        start = null;
      }, options);
    }
    disconnectedCallback() { this.events?.abort(); }
  });
}
