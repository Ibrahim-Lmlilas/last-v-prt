import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    // Fade out video and fade in image after 0.1s delay
    clipAnimation.to(".about-video", {
      opacity: 0,
      duration: 0.3,
      ease: "power2.inOut",
    }, "0.1"); // Start after 0.1s

    clipAnimation.fromTo(
      ".about-image-overlay",
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.3,
        ease: "power2.inOut",
      },
      "0.1" // Start after 0.1s (same time as video fade)
    );

    // Animate container size after image appears
    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    }, "0.4"); // Start after image appears (0.1s delay + 0.3s fade)
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">
          Hello, You can call me <b>HAKARI</b>
        </p>

        <AnimatedTitle
          title="Ibr<b>a</b>him L<b>m</b>lil<b>a</b>s, <b>20</b><b>a</b>ns"
          containerClass="mt-5 !text-black text-center"
        />

        <div className="about-subtext">
          <p className="text-gray-500">
            As a passionate and self-taught full stack developer, I'm always eager to explore the latest trends and best practices in web development. My solid skill set has been honed through personal projects and online courses, allowing me to deliver versatile and valuable contributions to any development team.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <video
            src="img/Scene.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="about-video absolute left-0 top-0 size-full object-cover"
          />
          <img
            src="img/brahim.png"
            alt="Gallery"
            className="about-image-overlay absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
