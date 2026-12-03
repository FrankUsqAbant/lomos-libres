import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const EASE = 'power3.out';

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const extrusion = (el: Element, prop: '--e' | '--b') => getComputedStyle(el).getPropertyValue(prop).trim() || '0px';

/**
 * Movimiento con el lenguaje del Figma (extrusiones sin desenfoque, cortes rectos):
 * - Hero: el wordmark «se estampa» (sube y crece la extrusión roja), los asteriscos giran,
 *   la foto entra con su extrusión y el sello cae con rebote corto.
 * - [data-estampa]: títulos de sección con la misma estampa al entrar en pantalla.
 * - [data-reveal]: fundido + 18 px. [data-reveal-foto]: recorte vertical. [data-parallax]: leve, solo escritorio.
 * Lenis para scroll suave. Con prefers-reduced-motion no se inicia nada y todo queda visible.
 */
export function initMotion() {
  const reduced = prefersReducedMotion();
  document.documentElement.classList.toggle('reduce-motion', reduced);
  if (reduced) return () => undefined;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-on');

  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: false, anchors: { offset: -100 } });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.1 });
    const wm = document.querySelector('.hero .wordmark');
    if (wm) {
      const e = extrusion(wm, '--e');
      tl.fromTo('.hero [data-wm-linea]', { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0)
        .fromTo(wm, { '--e': '0px' }, { '--e': e, duration: 0.55, ease: 'power2.out' }, 0.45)
        .fromTo('.hero [data-wm-ast]', { rotate: -120, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 0.3);
    }
    tl.fromTo('[data-hero-in]', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.2);
    const foto = document.querySelector('[data-hero-foto]');
    if (foto) {
      const b = extrusion(foto, '--b');
      tl.fromTo(foto, { autoAlpha: 0, x: 28, '--b': '0px' }, { autoAlpha: 1, x: 0, duration: 0.9 }, 0.25).to(foto, { '--b': b, duration: 0.5, ease: 'power2.out' }, 0.85);
      const img = foto.querySelector('img');
      if (img) tl.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power2.out' }, 0.25);
    }
    tl.fromTo('[data-hero-sello]', { autoAlpha: 0, scale: 0.4, rotate: -28 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)' }, 0.95);
    tl.fromTo('.hero__trama img', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: { each: 0.025, from: 'start' }, ease: 'none' }, 0);

    gsap.utils.toArray<HTMLElement>('[data-estampa]').forEach((el) => {
      const e = extrusion(el, '--e');
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
        .fromTo(el, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE })
        .fromTo(el, { '--e': '0px' }, { '--e': e, duration: 0.45, ease: 'power2.out' }, 0.3);
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.9, delay: Number(el.dataset.delay || 0), ease: EASE, scrollTrigger: { trigger: el, start: 'top 92%', once: true } },
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-tarjeta]').forEach((el, i) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: (i % 3) * 0.08, ease: EASE, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal-foto]').forEach((el) => {
      const img = el.querySelector('img');
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      t.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath' });
      if (img) t.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.3, ease: EASE }, 0);
    });

    gsap.matchMedia().add('(min-width: 1100px)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(el, { yPercent: 0, scale: 1.08 }, {
          yPercent: Number(el.dataset.parallax || -5),
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
      });
    });
  });

  // Recalcular disparadores cuando cargan fuentes e imágenes.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

  return () => {
    ctx.revert();
    gsap.ticker.remove(tick);
    lenis.destroy();
    document.documentElement.classList.remove('motion-on');
  };
}
