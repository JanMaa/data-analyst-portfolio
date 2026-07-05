import StyleGuide from "@/pages/StyleGuide.jsx";
import Navbar from "@/components/Navbar/Navbar.jsx";
import Hero from "@/sections/Hero.jsx";
import SelectedWork from "@/sections/SelectedWork.jsx";
import Approach from "@/sections/Approach.jsx";
import Toolbelt from "@/sections/Toolbelt.jsx";
import About from "@/sections/About.jsx";
import Contact from "@/sections/Contact.jsx";

export default function App() {
  const isStyleGuide = window.location.pathname.replace(/\/$/, "") === "/styleguide";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div
        className="plot-grid"
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, zIndex: -1 }}
      />

      {isStyleGuide ? (
        <StyleGuide />
      ) : (
        <>
          <Navbar />
          <main id="main" style={{ paddingTop: "var(--nav-height)" }}>
            <Hero />
            <SelectedWork />
            <Approach />
            <Toolbelt />
            <About />
            <Contact />
          </main>
        </>
      )}
    </>
  );
}
