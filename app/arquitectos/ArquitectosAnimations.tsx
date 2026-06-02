'use client';

import { useEffect } from 'react';

export function ArquitectosAnimations() {
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReducedMotion = mediaQuery.matches;

    if (isReducedMotion) {
      return undefined;
    }

    let cleanupGsap: (() => void) | undefined;
    let rafId = 0;
    let disposed = false;

    const runAnimations = async () => {
      const { gsap, ScrollTrigger } = await import('@/lib/gsap');

      if (disposed) return;

      const context = gsap.context(() => {
        gsap.fromTo(
          '[data-architects-hero-item]',
          { autoAlpha: 1, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            clearProps: 'transform,opacity,visibility'
          }
        );

        gsap.fromTo(
          '[data-architects-step-card]',
          { autoAlpha: 1, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            stagger: 0.12,
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '[data-architects-steps]',
              start: 'top 78%',
              once: true
            }
          }
        );

        gsap.fromTo(
          '[data-architects-reveal]',
          { autoAlpha: 1, y: 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.76,
            ease: 'power3.out',
            stagger: 0.1,
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '[data-architects-partner-zone]',
              start: 'top 76%',
              once: true
            }
          }
        );

        gsap.utils.toArray<HTMLElement>('[data-architects-blob]').forEach((blob, index) => {
          const direction = index % 2 === 0 ? 1 : -1;
          gsap.to(blob, {
            x: direction * (18 + index * 7),
            y: -direction * (14 + index * 5),
            rotate: direction * 5,
            scale: 1.05,
            duration: 7 + index * 1.4,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true
          });
        });
      });

      const glassPanels = gsap.utils.toArray<HTMLElement>('[data-architects-glass]');
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch' || window.innerWidth < 1024) return;

        const panel = event.currentTarget;
        if (!(panel instanceof HTMLElement)) return;

        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          const rect = panel.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          panel.style.setProperty('--architects-glass-x', `${x.toFixed(2)}%`);
          panel.style.setProperty('--architects-glass-y', `${y.toFixed(2)}%`);
        });
      };

      const onPointerLeave = (event: PointerEvent) => {
        const panel = event.currentTarget;
        if (!(panel instanceof HTMLElement)) return;
        panel.style.removeProperty('--architects-glass-x');
        panel.style.removeProperty('--architects-glass-y');
      };

      glassPanels.forEach((panel) => {
        panel.addEventListener('pointermove', onPointerMove);
        panel.addEventListener('pointerleave', onPointerLeave);
      });

      ScrollTrigger.refresh();

      cleanupGsap = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        glassPanels.forEach((panel) => {
          panel.removeEventListener('pointermove', onPointerMove);
          panel.removeEventListener('pointerleave', onPointerLeave);
        });
        context.revert();
      };
    };

    void runAnimations();

    return () => {
      disposed = true;
      cleanupGsap?.();
    };
  }, []);

  return null;
}
