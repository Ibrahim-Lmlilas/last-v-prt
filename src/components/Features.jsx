import { useState, useRef, useEffect, useCallback } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TiLocationArrow } from "react-icons/ti";
import { FaGithub, FaGlobe, FaBuilding } from "react-icons/fa";
import axios from "axios";

export const BentoTilt = ({ children, className = "" }) => {
  return (
    <div
      className={`${className} transition-transform duration-300 ease-in-out hover:scale-[0.98]`}
    >
      {children}
    </div>
  );
};

export const GitHubReadmeCard = ({ githubUrl }) => {
  const [profileData, setProfileData] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [fetchFinished, setFetchFinished] = useState(false);
  const containerRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { rootMargin: "40px 0px", threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || !githubUrl) return;
    setFetchFinished(false);

    const fetchGitHubProfile = async () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();
      const username = githubUrl.split("/").pop();

      try {
        const response = await axios.get(`https://api.github.com/users/${username}`, {
          signal: abortControllerRef.current.signal,
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        });
        setProfileData(response.data);
      } catch (error) {
        if (error.name !== "CanceledError" && error.name !== "AbortError") {
          if (error.response?.status !== 403 && error.response?.status !== 429) {
            console.error("Error fetching GitHub profile:", error.message);
          }
        }
      } finally {
        setFetchFinished(true);
      }
    };

    fetchGitHubProfile();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [isVisible, githubUrl]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full min-h-0 w-full flex-col overflow-hidden bg-gray-900 [contain:layout]"
    >
      {!isVisible ? null : !fetchFinished ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="text-blue-50">Loading...</div>
        </div>
      ) : (
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-5 text-blue-50">
        {/* Capsule Render Header */}
        <img 
            width="100%" 
            src="https://capsule-render.vercel.app/api?type=waving&color=01C363&height=120&section=header" 
            alt="Header"
            className="mb-4"
            loading="lazy"
          />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Profile Information */}
          {profileData && (
            <div className="mb-8 flex flex-col items-center text-center">
              {/* Profile Picture */}
              <div className="relative inline-block mb-4">
                <img
                  src={profileData.avatar_url}
                  alt={profileData.name || profileData.login}
                  className="w-32 h-32 rounded-full border-4 border-gray-700 mx-auto"
                  loading="lazy"
                />
              </div>

              {/* Name and Handle */}
              <h1 className="text-2xl font-bold text-white mb-1">
                {profileData.name || profileData.login}
              </h1>
              <p className="text-gray-400 text-sm mb-3">
                {profileData.login} · {profileData.bio?.includes('he/him') ? 'he/him' : ''}
              </p>

              {/* Bio */}
              {profileData.bio && (
                <p className="text-gray-300 text-sm mb-4 max-w-md">
                  {profileData.bio}
                </p>
              )}

              {/* Followers/Following */}
              <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mb-4">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-white">{profileData.followers}</span>
                  <span>followers</span>
                </div>
                <span>·</span>
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-white">{profileData.following}</span>
                  <span>following</span>
                </div>
              </div>

              {/* Links */}
              <div className="space-y-2 text-sm text-gray-400 mb-4 flex flex-col items-center">
                {profileData.company && (
                  <div className="flex items-center gap-2">
                    <FaBuilding className="w-4 h-4" />
                    <span>{profileData.company}</span>
                  </div>
                )}
                
              </div>

              <hr className="my-4 border-gray-700 w-full" />
            </div>
          )}

          
          {/* Typing SVG Animation */}
          <img 
            width="100%" 
            src="https://readme-typing-svg.herokuapp.com/?color=01C363&size=35&center=true&vCenter=true&width=1000&lines=HELLO,+MY+NAME+is+Ibrahim+Lmlilas;I%27m+20+years+old;I+from+Morocco;I+am+a+Full+Stack+Developer;Laureate+at+Youcode.;Be+Welcome!+:%29)" 
            alt="Typing Animation"
            className="mb-4"
            loading="lazy"
          />

          <hr className="my-4 border-gray-600" />

          {/* Contribution-style graphic (local asset — avoids raw.githubusercontent.com DNS / wrong-repo URLs) */}
          <img
            src="/img/contributions-snake.svg"
            alt=""
            className="mt-4 w-full h-auto rounded-md border border-gray-700"
            width={720}
            height={160}
            loading="lazy"
            decoding="async"
          />

          {/* GitHub Link Button */}
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit mx-auto mt-4 cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2 text-white hover:opacity-80 transition-opacity"
          >
            <FaGithub className="w-4 h-4" />
            <p className="text-xs uppercase">View on GitHub</p>
          </a>
        </div>
      </div>
      )}
    </div>
  );
};

const LazyAutoplayVideo = ({ src, className }) => {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: "120px 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView]);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        preload="none"
        className={className}
      />
    </div>
  );
};

export const BentoCard = ({ src, imageSrc, title, description, isComingSoon, githubUrl, projectUrl, textBlack }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);
  const rafIdRef = useRef(null);

  const handleMouseMove = useCallback((event) => {
    if (!hoverButtonRef.current) return;

    // Cancel previous animation frame
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }

    rafIdRef.current = requestAnimationFrame(() => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
    });
  }, []);

  const handleMouseEnter = useCallback(() => setHoverOpacity(1), []);
  const handleMouseLeave = useCallback(() => {
    setHoverOpacity(0);
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return (
    <div className="relative size-full overflow-hidden">
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={title}
          className="absolute left-0 top-0 size-full object-cover object-center scale-125"
          loading="lazy"
        />
      ) : (
        <LazyAutoplayVideo
          src={src}
          className="absolute left-0 top-0 size-full object-cover object-center scale-125"
        />
      )}
      <div className={`relative z-10 flex size-full flex-col justify-between p-5 ${textBlack ? 'text-black' : 'text-blue-50'}`}>
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className={`mt-3 max-w-64 text-xs sm:text-sm md:text-base ${textBlack ? 'text-black' : 'text-white'}`}>{description}</p>
          )}
        </div>

        {projectUrl ? (
          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2 text-white hover:opacity-80 transition-opacity"
          >
            <FaGlobe className="w-4 h-4" />
            <p className="text-xs uppercase">Visit Site</p>
          </a>
        ) : githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit cursor-pointer items-center gap-2 rounded-full bg-black px-5 py-2 text-white hover:opacity-80 transition-opacity"
          >
            <FaGithub className="w-4 h-4" />
            <p className="text-xs uppercase">View on GitHub</p>
          </a>
        ) : isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
          >
            {/* Radial gradient hover effect */}
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => {
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
  <section id="projects" className="relative z-10 bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-20 flex flex-col items-center text-center">
        <h1 className="special-font hero-heading text-blue-50 text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4">
          <b>Projects</b>
        </h1>
        <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
          A collection of my projects, showcasing expertise in both frontend and backend development, from modern web applications to robust server-side solutions.
        </p>
      </div>

      <div className="grid h-auto min-h-[135vh] w-full min-h-0 grid-cols-2 gap-4 sm:gap-5 md:gap-7 [grid-template-rows:repeat(3,minmax(0,1fr))]">
        <BentoTilt className="bento-tilt_1 hidden md:block row-span-1 md:col-span-1 md:row-span-2">
          <GitHubReadmeCard
            githubUrl="https://github.com/Ibrahim-Lmlilas"
        />
      </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 col-span-2 ms-0 md:col-span-1 md:row-span-1">
          <BentoCard
            src="videos/Frame-20.mp4"
            title={
              <>
                <b>CraftBid</b>
              </>
            }
            description="CraftBid is an interactive online auction platform that modernizes the traditional marketplace experience. I contributed by developing the back-end with Laravel, the front-end with React, and containerizing the app using Docker."
            githubUrl="https://github.com/Ibrahim-Lmlilas/craft"
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 col-span-2 md:col-span-1 md:me-0">
          <BentoCard
            src="videos/Square-Pics-[remix].mp4"
            title={
              <>
                <b>Mini Games Retro</b>
              </>
            }
            description="A collection of classic games like Snake, Tic Tac Toe, and Tetris with a modern retro pixel-art style. Built with HTML, CSS, and JavaScript, featuring smooth gameplay and interactive web design."
            projectUrl="https://ibrahim-lmlilas.github.io/Play/"
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2 hidden md:block col-span-2 md:col-span-1">
          <BentoCard
            imageSrc="img/image copy.png"
            title={
              <>
                E-Market <b>API</b>
              </>
            }
            description="E-commerce API with Express and MongoDB. Management of products, categories and users with comprehensive API documentation."
            projectUrl="https://mern-demo-ccdhbshydtayhfdj.swedencentral-01.azurewebsites.net/api-docs/#/"
            textBlack={true}
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 col-span-2 md:col-span-1 md:me-0">
        <BentoCard
            src="videos/Showreel_-Web-gallery-[remix].mp4"
            title={
              <>
                Job Dating <b>Platform</b>
              </>
            }
            description="A job dating site. Built with MVC architecture, PHP, PostgreSQL, and Twig templates. It features an admin interface for company management, a job posting system, and a student portal."
            textBlack={true}
          />
        </BentoTilt>
      </div>
    </div>
  </section>
  );
};

export default Features;
