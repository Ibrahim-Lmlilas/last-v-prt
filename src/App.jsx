import { lazy, Suspense, useEffect } from "react";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";

const About = lazy(() => import("./components/About"));
const Features = lazy(() => import("./components/Features"));
const Story = lazy(() => import("./components/Story"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

function App() {
  useEffect(() => {
    const fullName = "Ibrahim Lmlilas";
    let currentIndex = 0;

    const typeInterval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        // Show typed characters + dashes for remaining
        const typed = fullName.substring(0, currentIndex);
        const remaining = fullName.length - currentIndex;
        const dashes = "-".repeat(remaining);
        document.title = typed + dashes;
        currentIndex++;
      } else {
        // Once complete, keep showing full name
        document.title = fullName;
        clearInterval(typeInterval);
      }
    }, 150); // Typing speed: 150ms per character

    return () => clearInterval(typeInterval);
  }, []);

  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <Suspense fallback={null}>
        <About />
      </Suspense>
      <Suspense fallback={null}>
        <Features />
      </Suspense>
      <Suspense fallback={null}>
        <Story />
      </Suspense>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </main>
  );
}

export default App;
