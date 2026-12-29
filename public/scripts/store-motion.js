// Drive reversible motion from document positions, independent of animated transforms.
if (!customElements.get("calalina-motion")) {
  customElements.define("calalina-motion", class extends HTMLElement {
    connectedCallback() {
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      let frame = 0;
      let groups = [];
      let hero;
      let heroAction;
      const actionObserver = new IntersectionObserver(entries => {
        for (const entry of entries) entry.target.toggleAttribute("data-in-view", entry.isIntersecting);
      }, {threshold: .05});
      let pageEnd = 0;
      const clamp = value => Math.max(0, Math.min(1, value));
      const selector = {
        heading: "h1,h2,h3,h4,h5,h6",
        panel: ".market-about > img,.market-categories > div > a,main article,.market-contact > *,calalina-gallery,.latin-bento-tile,.latin-feature-film,.market-latin > video,main figure,footer form",
        detail: "main p,main li,main a,main dl,main button,footer p,footer li,footer label,footer button"
      };
      const bounds = element => {
        let top = 0;
        for (let box=element;box;box=box.offsetParent) top+=box.offsetTop;
        return {element,top,height:element.offsetHeight};
      };
      const paint = () => {
        frame = 0;
        if (motion.matches) return;
        const vh = innerHeight;
        const scroll = scrollY;
        if (hero) {
          const travel=clamp((scroll-hero.top)/hero.height);
          hero.element.style.setProperty("--sprig-turn", (travel * 23).toFixed(2) + "deg");
          hero.element.style.setProperty("--sprig-rise", (-travel * 42).toFixed(2) + "px");
          if (innerWidth <= 600) {
            const distance = Math.min(Math.max(scroll, 0), hero.height * .6);
            const angle = distance / (hero.height * .6) * Math.PI / 2;
            hero.element.style.setProperty("--fan-inset", (16 * Math.sin(angle)).toFixed(2) + "px");
            hero.element.style.setProperty("--fan-lift", (34 * (1 - Math.cos(angle))).toFixed(2) + "px");
            hero.element.style.setProperty("--fan-track", distance.toFixed(2) + "px");
            hero.element.style.setProperty("--fan-angle", (38 * Math.sin(angle)).toFixed(2) + "deg");
          }
          hero.element.style.setProperty("--scene-travel", travel*hero.height*.16+"px");
        }
        for (const {element,top,height,kind,index} of groups) {
          const y=top-scroll;
          if(y>vh+200 || y+height < -200) continue;
          if (kind === "heading") {
            // Zero the first screen at load; subsequent titles settle at mid-screen.
            const center = top + height / 2;
            const anchor = Math.min(center, vh / 2);
            const phase = Math.max(-1, Math.min(1, (center - scroll - anchor) / (vh * .55)));
            element.style.setProperty("--phase", phase.toFixed(4));
            element.style.setProperty("--edge", Math.abs(phase).toFixed(4));
            continue;
          }
          const range=vh*.33;
          const stagger=kind==="panel" ? index%4*12 : 0;
          const end=Math.min(pageEnd,Math.max(0,top-vh+range+stagger));
          const enter=clamp((end-scroll)/range);
          const leave=clamp((vh*.23-y-height)/(vh*.23));
          const phase=enter-leave;
          element.style.setProperty("--phase",phase.toFixed(4));
          element.style.setProperty("--edge",Math.max(enter,leave).toFixed(4));

        }
      };
      const schedule = () => {if (!motion.matches && !frame) frame=requestAnimationFrame(paint)};
      const measure = () => {
        this.toggleAttribute("data-motion", !motion.matches);
        const sceneHero=this.querySelector(".market-hero");
        hero=sceneHero && bounds(sceneHero);
        const action = sceneHero?.querySelector(".market-actions");
        if (action !== heroAction) {
          actionObserver.disconnect();
          if (action) actionObserver.observe(action);
          heroAction = action;
        }
        pageEnd=Math.max(0,document.documentElement.scrollHeight-innerHeight);
        groups=[];
        for(const [kind,query] of Object.entries(selector)){
          const elements=[...this.querySelectorAll(query)];
          elements.forEach((element,index)=>{
            if(element.closest("header,[role=dialog],dialog") || !element.offsetHeight) return;
            if(kind==="detail" && (element.matches(selector.panel) || element.closest("calalina-gallery"))) return;
            element.dataset.scrollItem=kind;
            element.style.setProperty("--side",index%2 ? 1 : -1);
            groups.push({...bounds(element),kind,index});
          });
        }
        schedule();
        const scene=this.querySelector(".market-scene:not([data-ready])");
        if(scene && !scene.hasAttribute("data-loading")){
          scene.dataset.loading="";
          const berries=["gerd","nabiu"].map(name=>{const img=new Image();img.src="/images/portada/"+name+".webp";return img.decode()});
          Promise.all([scene.querySelector("img").decode(),...berries]).then(()=>{scene.dataset.ready=""}).catch(()=>{});
        }
      };
      const resize = new ResizeObserver(measure);
      resize.observe(document.body);
      const changes = new MutationObserver(measure);
      changes.observe(this,{childList:true,subtree:true});
      motion.addEventListener("change",measure);
      window.addEventListener("scroll",schedule,{passive:true});
      window.addEventListener("resize",measure);
      measure();
      this.cleanup=()=>{
        actionObserver.disconnect();resize.disconnect();changes.disconnect();cancelAnimationFrame(frame);
        motion.removeEventListener("change",measure);
        window.removeEventListener("scroll",schedule);window.removeEventListener("resize",measure);
      };
    }
    disconnectedCallback(){this.cleanup?.()}
  });
}
