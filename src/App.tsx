import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ThreeCanvas from "./components/ThreeCanvas";
import OverlayHTML from "./components/OverlayHTML";

// Register ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollRef = useRef<number>(0);
  const [activeSection, setActiveSection] = useState<number>(0);

  useEffect(() => {
    // ScrollTrigger to smoothly map scroll progress (0% to 100%) to the 3D scene (0 to 4)
    const trigger = ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5, // subtle smoothing delay
      onUpdate: (self) => {
        // self.progress goes from 0 to 1 as we scroll from top to bottom
        // Map this to a scale of 0 to 4, representing our 5 sections
        scrollRef.current = self.progress * 4;

        // Determine active section index [0..4]
        // Adding a slight offset/threshold makes the active highlights snap smoothly
        const rawProgress = self.progress * 4;
        let index = 0;
        if (rawProgress < 0.5) {
          index = 0;
        } else if (rawProgress < 1.5) {
          index = 1;
        } else if (rawProgress < 2.5) {
          index = 2;
        } else if (rawProgress < 3.5) {
          index = 3;
        } else {
          index = 4;
        }
        
        setActiveSection(index);
      }
    });

    // Elite entrance animations for HTML text cards via GSAP ScrollTrigger
    const cardsCtx = gsap.context(() => {
      const cards = gsap.utils.toArray('[id^="service-card-"], #contact-glass-card');
      
      cards.forEach((card: any) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%", // triggers when card top is 88% from screen top
            end: "top 35%",
            toggleActions: "play none none reverse", // play when scrolling down, reverse when scrolling back up
          }
        });

        // 1. Sophisticated slide and fade for the parent container
        tl.fromTo(
          card,
          { 
            opacity: 0, 
            y: 50, 
            scale: 0.96,
            backdropFilter: "blur(0px)" 
          },
          { 
            opacity: 1, 
            y: 0, 
            scale: 1, 
            backdropFilter: "blur(12px)",
            duration: 0.85, 
            ease: "power2.out" 
          }
        );

        // 2. High-contrast micro-stagger for internal text details and tags
        const contentChildren = card.querySelectorAll(
          "h2, p, ul > li, .flex-wrap > span, .grid-cols-3 > div, form, address, a"
        );
        
        if (contentChildren.length > 0) {
          tl.fromTo(
            contentChildren,
            { 
              opacity: 0, 
              y: 15 
            },
            { 
              opacity: 1, 
              y: 0, 
              duration: 0.5, 
              stagger: 0.08, 
              ease: "power1.out" 
            },
            "-=0.55" // overlap stagger animation with card reveal for seamless feel
          );
        }
      });
    });

    return () => {
      trigger.kill();
      cardsCtx.revert(); // clean up GSAP context on unmount
    };
  }, []);

  return (
    <div id="trayetics-app" className="relative bg-bg-dark text-white min-h-screen font-sans selection:bg-brand-cyan/20 selection:text-brand-cyan">
      {/* Immersive Cinematic 3D Canvas Layer */}
      <ThreeCanvas scrollRef={scrollRef} />

      {/* FIXED ambient noise overlay for extra analog cinematic texture */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.015]" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Structured Corporate HTML Layer on top */}
      <OverlayHTML activeSection={activeSection} scrollRef={scrollRef} />
    </div>
  );
}
