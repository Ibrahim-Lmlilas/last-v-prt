import clsx from "clsx";
import { useEffect, useState, useRef } from "react";

const navItems = [
  { name: "Hero", id: "hero" },
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const NavBar = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [barPosition, setBarPosition] = useState({ top: "0px", left: "-12px" });
  const buttonRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => {
        const element = document.getElementById(item.id);
        return element
          ? {
              id: item.id,
              top: element.offsetTop,
              bottom: element.offsetTop + element.offsetHeight,
            }
          : null;
      }).filter(Boolean);

      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        if (scrollPosition >= section.top && scrollPosition < section.bottom) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update bar position when active section changes
  useEffect(() => {
    const updateBarPosition = () => {
      const activeButton = buttonRefs.current[activeSection];
      if (!activeButton) return;
      
      const buttonTop = activeButton.offsetTop;
      const buttonHeight = activeButton.offsetHeight;
      const barHeight = 20; // h-5 = 20px
      const barTop = buttonTop + (buttonHeight - barHeight) / 2;
      
      setBarPosition({
        top: `${barTop}px`,
        left: "-12px",
      });
    };

    // Use requestAnimationFrame to ensure DOM is ready
    requestAnimationFrame(() => {
      updateBarPosition();
    });
  }, [activeSection]);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const isHeroOrAboutActive = activeSection === "hero" || activeSection === "about";

  return (
    <nav className="fixed left-0 top-0 z-50 flex h-screen flex-col justify-start pl-6 pt-6">
      <div className="relative flex flex-col gap-6 items-start">
        <button
          type="button"
          onClick={() => handleNavClick("hero")}
          className={clsx(
            "shrink-0 rounded-md p-1 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80",
            !isHeroOrAboutActive && "invert brightness-0"
          )}
          aria-label="Home"
        >
          <img src="/img/ar.svg" alt="" width={28} height={28} className="size-7" />
        </button>

        {/* Fixed active indicator bar - positioned absolutely */}
        <div
          className="absolute h-5 w-1 rounded-full transition-all duration-300 ease-in-out"
          style={{
            ...barPosition,
            background: "linear-gradient(to bottom, #00FFFF, #007FFF, #DA70D6)",
          }}
        />

        {navItems.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              ref={(el) => (buttonRefs.current[item.id] = el)}
              onClick={() => handleNavClick(item.id)}
              className="group relative flex items-center"
            >
              {/* Nav item text */}
              <span
                className={clsx(
                  "text-lg font-medium transition-colors duration-300 relative",
                  {
                    // If Hero or About is active: all items are black
                    "text-black": isHeroOrAboutActive,
                    // If Projects/Education/Contact is active: normal colors
                    "text-white": !isHeroOrAboutActive && isActive,
                    "text-gray-800 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300":
                      !isHeroOrAboutActive && !isActive,
                  }
                )}
              >
                {item.name}
                {/* Hover underline */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 ease-in-out group-hover:w-full"></span>
              </span>
            </button>
          );
        })}
          </div>
        </nav>
  );
};

export default NavBar;
