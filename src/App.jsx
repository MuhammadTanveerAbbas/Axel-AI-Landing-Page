import Header from "./sections/Header.jsx";
import Hero from "./sections/Hero.jsx";
import Integrations from "./sections/Integrations.jsx";
import Features from "./sections/Features.jsx";
import Capabilities from "./sections/Capabilities.jsx";
import UseCases from "./sections/UseCases.jsx";
import Demo from "./sections/Demo.jsx";
import Metrics from "./sections/Metrics.jsx";
import Showcase from "./sections/Showcase.jsx";
import HowItWorks from "./sections/HowItWorks.jsx";
import Pricing from "./sections/Pricing.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Security from "./sections/Security.jsx";
import Faq from "./sections/Faq.jsx";
import Download from "./sections/Download.jsx";
import Footer from "./sections/Footer.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import Frame from "./components/Frame.jsx";

const App = () => {
  return (
    <>
      <SmoothScroll />
      <Frame />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-panel"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Integrations />
        <Features />
        <Capabilities />
        <UseCases />
        <Demo />
        <Metrics />
        <Showcase />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <Security />
        <Faq />
        <Download />
      </main>

      <Footer />
    </>
  );
};

export default App;
