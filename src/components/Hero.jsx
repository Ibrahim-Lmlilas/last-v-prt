import { useState, useEffect, useRef } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  const scrollingText = ["IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  ","IBRAHIM.LMLILAS  "];
  const [isInHero, setIsInHero] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [shouldShowCursor, setShouldShowCursor] = useState(false);
  const heroRef = useRef(null);
  const socialIconsRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const isInside = (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        );
        
        setIsInHero(isInside);
        
        if (isInside) {
          // Check if mouse is over navbar
          const navbar = document.querySelector('nav');
          let isOverNavbar = false;
          if (navbar) {
            const navRect = navbar.getBoundingClientRect();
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
          
          // Check if mouse is over scroll down button (bottom left)
          const scrollDownButton = document.querySelector('[data-scroll-down]');
          let isOverScrollButton = false;
          if (scrollDownButton) {
            const buttonRect = scrollDownButton.getBoundingClientRect();
            isOverScrollButton = (
              e.clientX >= buttonRect.left &&
              e.clientX <= buttonRect.right &&
              e.clientY >= buttonRect.top &&
              e.clientY <= buttonRect.bottom
            );
          }
          
          // Show cursor only if not over navbar, social icons, or scroll button
          const showCursor = !isOverNavbar && !isOverSocialIcons && !isOverScrollButton;
          setShouldShowCursor(showCursor);
          
          // Update position directly using ref for instant response (no re-render)
          if (cursorRef.current && showCursor) {
            cursorRef.current.style.left = `${e.clientX}px`;
            cursorRef.current.style.top = `${e.clientY}px`;
          }
        } else {
          setShouldShowCursor(false);
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleScrollDown = () => {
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
  };

  useEffect(() => {
    // Hide default cursor when in hero section
    if (isInHero) {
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
      className="relative h-dvh w-screen overflow-x-hidden" 
      style={{ backgroundColor: "#dfdff0", cursor: "none" }}
    >
      {/* Custom Cursor - Circular */}
      {isInHero && !isClicked && shouldShowCursor && (
        <div
          ref={cursorRef}
          onClick={handleScrollDown}
          className="fixed w-20 h-20 rounded-full bg-black text-white flex items-center justify-center pointer-events-auto z-50 cursor-pointer hover:scale-110 border-2 border-white"
          style={{
            left: "0px",
            top: "0px",
            transform: "translate(-50%, -50%)",
            willChange: "transform",
            transition: "none",
            pointerEvents: "auto",
          }}
        >
          <span className="text-xs font-medium">ABOUT</span>
        </div>
      )}
      {/* Social icons */}
      <div ref={socialIconsRef} className="absolute top-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-4 hero-link-container">
        <a
          href="https://github.com/Ibrahim-Lmlilas"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:opacity-70 transition-opacity hero-link"
        >
          <FaGithub className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
        </a>
        <a
          href="https://www.linkedin.com/in/ibrahim-lmlilas-346102334/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black hover:opacity-70 transition-opacity hero-link"
        >
          <FaLinkedin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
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
                  className="special-font hero-heading text-black mx-8 inline-block text-7xl sm:text-8xl md:text-[20rem] lg:text-[22rem]"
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
                  className="special-font hero-heading text-black mx-8 inline-block text-7xl sm:text-8xl md:text-[8rem] lg:text-[10rem]"
                >
                  <b>{text}</b>
                </span>
              ))}
        </div>
          </div>
        </div>
      </div>



      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 text-center">
        <h1 className="special-font hero-heading text-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4">
          <b>F</b>ullstack <b>D</b>eveloper
      </h1>
        <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-5">
          Passionate full stack developer exploring latest web development trends and best practices.
        </p>
      </div>

      {/* Scroll Down indicator */}
      <button
        data-scroll-down
        onClick={handleScrollDown}
        className="absolute bottom-5 left-5 z-30 cursor-pointer hover:opacity-70 transition-opacity"
      >
        <span className="text-black uppercase text-sm font-medium">SCROLL DOWN</span>
      </button>
    </div>
  );
};

export default Hero;
