import { useEffect } from "react";

// Ported from the original single-file demo, with one behavior change per
// the "fix readability" requirement: every reveal is now one-shot. Once an
// element (or the process rail, or the score dial) is revealed, it stays
// revealed — nothing un-lights or resets when you scroll back past it.
export function useLandingAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const head = document.getElementById("scanhead");

    function onScroll() {
      if (!head) return;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? y / max : 0;
      const travel = window.innerHeight - 70;
      head.style.transform = `translateY(${pct * travel}px)`;
      head.style.setProperty("--rail-color", pct < 0.5 ? "var(--signal)" : "var(--signal-blue)");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // --- one-shot sequence reveal, used by every terminal-style panel ---
    function playSequence(items: NodeListOf<Element>, delay: number) {
      items.forEach((it, i) => {
        setTimeout(() => it.classList.add("show", "ticked"), i * delay);
      });
    }
    function wireSequencePanel(panelEl: HTMLElement | null, itemSelector: string, delay: number) {
      if (!panelEl) return;
      const items = panelEl.querySelectorAll(itemSelector);
      if (reduced) {
        items.forEach((it) => it.classList.add("show", "ticked"));
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              playSequence(items, delay);
              io.unobserve(panelEl);
            }
          });
        },
        { threshold: 0.3 },
      );
      io.observe(panelEl);
    }
    wireSequencePanel(document.getElementById("scanPanel"), ".logline", 170);
    wireSequencePanel(document.getElementById("reportPanel"), ".logline", 140);
    wireSequencePanel(document.getElementById("accessPanel"), ".logline", 160);
    wireSequencePanel(document.getElementById("auditScanPanel"), ".as-row", 220);

    // --- score dial: counts up once and stays at the final value ---
    const dialArc = document.getElementById("dialArc") as SVGCircleElement | null;
    const dialNum = document.getElementById("dialNum");
    const target = 58;
    const circumference = 465;
    function runDial() {
      if (!dialArc || !dialNum) return;
      if (reduced) {
        dialNum.textContent = String(target);
        dialArc.style.strokeDashoffset = String(circumference - (target / 100) * circumference);
        return;
      }
      let start: number | null = null;
      const duration = 1100;
      function step(ts: number) {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const val = Math.round(p * target);
        dialNum!.textContent = String(val);
        dialArc!.style.strokeDashoffset = String(circumference - (p * target / 100) * circumference);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (dialArc) {
      if (reduced) {
        runDial();
      } else {
        const dialObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                runDial();
                dialObs.unobserve(dialArc);
              }
            });
          },
          { threshold: 0.3 },
        );
        dialObs.observe(dialArc);
      }
    }

    // --- ambient cursor glow: only moves in response to the user's own pointer, never autoplays ---
    const glow = document.getElementById("cursorGlow");
    let onPointerMove: ((e: PointerEvent) => void) | null = null;
    let onPointerLeave: (() => void) | null = null;
    if (glow && window.matchMedia("(pointer: fine)").matches) {
      onPointerMove = (e: PointerEvent) => {
        glow.style.opacity = "1";
        glow.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;
      };
      onPointerLeave = () => { glow.style.opacity = "0"; };
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }

    // --- process flow rail: advances forward through the 5 steps, never reverts ---
    const stepEls = Array.from(document.querySelectorAll<HTMLElement>("[data-step]"));
    const flowFill = document.getElementById("flowFill");
    const frValue = document.getElementById("frValue");
    const flowDots = document.querySelectorAll(".flow-dot");
    let currentStep = -1;
    function applyFlow() {
      const pct = currentStep < 0 ? 0 : ((currentStep + 1) / 5) * 100;
      if (flowFill) flowFill.style.height = `${pct}%`;
      if (frValue) frValue.textContent = currentStep < 0 ? "—" : stepEls[currentStep].dataset.readout ?? "—";
      flowDots.forEach((d, di) => d.classList.toggle("active", di <= currentStep));
    }

    // --- generic reveal: headings, notes, checklist items, loop items, sector cards ---
    const genericEls = document.querySelectorAll(".line");
    if (reduced) {
      genericEls.forEach((el) => el.classList.add("lit"));
      currentStep = 4;
      applyFlow();
    } else {
      const genericObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            const el = e.target as HTMLElement;
            if (e.isIntersecting) {
              el.classList.add("lit");
              if (el.dataset.step !== undefined) {
                const i = parseInt(el.dataset.step, 10);
                if (i > currentStep) {
                  currentStep = i;
                  applyFlow();
                }
              }
              genericObs.unobserve(el);
            }
          });
        },
        { threshold: 0.3 },
      );
      genericEls.forEach((el) => genericObs.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (onPointerMove) window.removeEventListener("pointermove", onPointerMove);
      if (onPointerLeave) document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);
}
