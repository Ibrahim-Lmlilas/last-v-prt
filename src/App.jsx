import { useEffect } from "react";
import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import Story from "./components/Story";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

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
      <About />
      <Features />
      <Story />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
