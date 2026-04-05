import { useRef, useMemo, useState, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaSpinner } from "react-icons/fa";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const clipRef = useRef(null);
  const maskRef = useRef(null);
  const imageRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Memoize animation config with optimized properties
  const animationConfig = useMemo(() => ({
    maskExpand: {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      force3D: true, // Enable hardware acceleration
    },
  }), []);

  // Memoize image load handler
  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  useGSAP(() => {
    if (!clipRef.current || !maskRef.current) return;

    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: clipRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        fastScrollEnd: true, // Optimize for fast scrolling
        refreshPriority: -1, // Lower priority for refresh
        markers: false, // Disable markers in production
        preventOverlaps: true, // Prevent overlapping triggers
      },
    });

    // Animate container size with hardware acceleration
    clipAnimation.to(
      maskRef.current,
      {
        ...animationConfig.maskExpand,
        ease: "none", // Linear for scroll-linked animations
      },
      "0"
    );

    // Cleanup function
    return () => {
      if (clipAnimation) {
        clipAnimation.kill();
      }
      const triggers = ScrollTrigger.getAll();
      triggers.forEach(trigger => {
        if (trigger.trigger === clipRef.current) {
          trigger.kill();
        }
      });
    };
  }, { scope: clipRef, dependencies: [animationConfig] });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5 px-4">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Hello, You can call me <b>HAKARI</b>
        </p>

        <AnimatedTitle
          title="Ibr<b>a</b>him L<b>m</b>lil<b>a</b>s, <b>20</b><b>a</b>ns"
          containerClass="mt-5 !text-black text-center"
        />
      </div>

      <div
        ref={clipRef}
        className="relative flex h-dvh w-screen flex-col items-center justify-start overflow-x-hidden overflow-y-auto pt-6 pb-8 md:pt-10 md:pb-10"
        id="clip"
      >
        <div 
          ref={maskRef} 
          className="mask-clip-path about-image"
          style={{ 
            willChange: "width, height, border-radius",
          }}
        >
          {/* Loading Icon */}
          {!imageLoaded && (
            <div 
              className="absolute left-0 top-0 size-full bg-gray-200 flex items-center justify-center z-10"
              aria-label="Loading image"
            >
              <FaSpinner 
                className="w-12 h-12 text-black animate-spin" 
                style={{ willChange: "transform" }}
              />
            </div>
          )}
          
          <img
            ref={imageRef}
            src="img/brahim.png"
            alt="Ibrahim Lmlilas"
            loading="lazy"
            decoding="async"
            onLoad={handleImageLoad}
            className={`absolute inset-0 size-full object-cover object-center transition-opacity duration-300 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            style={{ 
              willChange: imageLoaded ? "auto" : "transform, opacity",
              transform: "translateZ(0)",
            }}
          />
        </div>

        <div className="about-subtext mt-5 max-w-2xl md:mt-8">
          <p className="text-gray-600 text-sm sm:text-base">
            As a passionate and self-taught full stack developer, I&apos;m always eager to explore the latest trends and best practices in web development. My solid skill set has been honed through personal projects and online courses, allowing me to deliver versatile and valuable contributions to any development team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
