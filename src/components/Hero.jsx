import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  const scrollingText = useMemo(() => ["IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  "], []);
  const [isInHero, setIsInHero] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [shouldShowCursor, setShouldShowCursor] = useState(false);
  const heroRef = useRef(null);
  const socialIconsRef = useRef(null);
  const cursorRef = useRef(null);
  const navbarRef = useRef(null);
  const scrollDownButtonRef = useRef(null);
  const rafIdRef = useRef(null);
  const isDesktopRef = useRef(window.matchMedia("(min-width: 768px)").matches);

  // Cache refs on mount
  useEffect(() => {
    navbarRef.current = document.querySelector('nav');
    scrollDownButtonRef.current = document.querySelector('[data-scroll-down]');
    
    // Update desktop check on resize
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      isDesktopRef.current = mediaQuery.matches;
    };
    mediaQuery.addEventListener('change', handleResize);
    
    return () => {
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Cancel previous animation frame
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        if (!heroRef.current) return;

        const rect = heroRef.current.getBoundingClientRect();
        const isInside = (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        );
        
        // Only update state if changed to prevent unnecessary re-renders
        setIsInHero(prev => prev !== isInside ? isInside : prev);
        
        if (isInside) {
          // Check if mouse is over navbar
          let isOverNavbar = false;
          if (navbarRef.current) {
            const navRect = navbarRef.current.getBoundingClientRect();
            isOverNavbar = (
              e.clientX >= navRect.left &&
              e.clientX <= navRect.right &&
              e.clientY >= navRect.top &&
              e.clientY <= navRect.bottom
            );
          }
          
          // Check if mouse is over social icons
          let isOverSocialIcons = false;
          if (socialIconsRef.current) {
            const socialRect = socialIconsRef.current.getBoundingClientRect();
            isOverSocialIcons = (
              e.clientX >= socialRect.left &&
              e.clientX <= socialRect.right &&
              e.clientY >= socialRect.top &&
              e.clientY <= socialRect.bottom
            );
          }
          
          // Check if mouse is over scroll down button
          let isOverScrollButton = false;
          if (scrollDownButtonRef.current) {
            const buttonRect = scrollDownButtonRef.current.getBoundingClientRect();
            isOverScrollButton = (
              e.clientX >= buttonRect.left &&
              e.clientX <= buttonRect.right &&
              e.clientY >= buttonRect.top &&
              e.clientY <= buttonRect.bottom
            );
          }
          
          // Show cursor only if not over navbar, social icons, or scroll button
          const showCursor = !isOverNavbar && !isOverSocialIcons && !isOverScrollButton;
          setShouldShowCursor(prev => prev !== showCursor ? showCursor : prev);
          
          // Update position directly using ref for instant response (no re-render)
          if (cursorRef.current && showCursor) {
            cursorRef.current.style.left = `${e.clientX}px`;
            cursorRef.current.style.top = `${e.clientY}px`;
          }
        } else {
          setShouldShowCursor(prev => prev ? false : prev);
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handleScrollDown = useCallback(() => {
    setIsClicked(true);
    setIsInHero(false);
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
    // Reset after scroll animation completes
    setTimeout(() => {
      setIsClicked(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Hide default cursor when in hero section (desktop only)
    if (isInHero && isDesktopRef.current) {
      document.body.style.cursor = "none";
    } else {
      document.body.style.cursor = "auto";
    }
    
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [isInHero]);

  return (
    <div 
      ref={heroRef}
      id="hero" 
      className="relative isolate z-[25] h-dvh w-screen overflow-x-hidden" 
      style={{ backgroundColor: "#dfdff0", cursor: "none" }}
    >
      {/* Custom Cursor - Circular (Desktop only) */}
      {isInHero && !isClicked && shouldShowCursor && (
        <div
          ref={cursorRef}
          onClick={handleScrollDown}
          className="hidden md:flex fixed w-16 h-16 md:w-20 md:h-20 rounded-full bg-black text-white items-center justify-center pointer-events-auto z-50 cursor-pointer hover:scale-110 border-2 border-white"
          style={{
            left: "0px",
            top: "0px",
            transform: "translate(-50%, -50%)",
            willChange: "transform",
            transition: "none",
            pointerEvents: "auto",
          }}
        >
          <span className="text-[10px] md:text-xs font-medium">ABOUT</span>
        </div>
      )}
      {/* Social icons */}
      <div ref={socialIconsRef} className="absolute top-3 md:top-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 md:gap-4 hero-link-container">
        <a
          href="https://github.com/Ibrahim-Lmlilas"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:opacity-70 transition-opacity hero-link"
        >
          <FaGithub className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
        </a>
        <a
          href="https://www.linkedin.com/in/ibrahim-lmlilas-346102334/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:opacity-70 transition-opacity hero-link"
        >
          <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
        </a>
      </div>

      {/* Grid background */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Scrolling text loop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[95%] max-w-[90vw]">
        <div className="overflow-hidden">
          <div className="scrolling-container flex whitespace-nowrap">
            {/* First set */}
            <div className="scrolling-content flex">
              {scrollingText.map((text, index) => (
                <span
                  key={`first-${index}`}
                  className="special-font hero-heading text-black mx-4 sm:mx-6 md:mx-8 inline-block text-6xl sm:text-7xl md:text-8xl lg:text-[20rem] xl:text-[22rem]"
                >
                  <b>{text}</b>
                </span>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="scrolling-content flex">
              {scrollingText.map((text, index) => (
                <span
                  key={`second-${index}`}
                  className="special-font hero-heading text-black mx-4 sm:mx-6 md:mx-8 inline-block text-6xl sm:text-7xl md:text-8xl lg:text-[20rem] xl:text-[22rem]"
                >
                  <b>{text}</b>
                </span>
              ))}
        </div>
          </div>
        </div>
      </div>



      <div className="absolute bottom-5 md:bottom-5 left-1/2 -translate-x-1/2 z-20 text-center px-4">
        <h1 className="special-font hero-heading text-black text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl mb-2 md:mb-4 whitespace-nowrap md:whitespace-normal">
          <b>F</b>ullstack <b>D</b>eveloper
      </h1>
        <p className="text-gray-700 text-xs sm:text-sm md:text-lg lg:text-xl max-w-xs sm:max-w-sm md:max-w-2xl mx-auto px-2 md:px-5 leading-tight md:leading-normal">
          Passionate full stack developer exploring latest web development trends and best practices.
        </p>
      </div>

      {/* Scroll Down indicator */}
      <button
        ref={scrollDownButtonRef}
        data-scroll-down
        onClick={handleScrollDown}
        className="hidden md:block absolute bottom-5 left-5 z-30 cursor-pointer hover:opacity-70 transition-opacity"
      >
        <span className="text-black uppercase text-sm font-medium">SCROLL DOWN</span>
      </button>
    </div>
  );
};

export default Hero;
