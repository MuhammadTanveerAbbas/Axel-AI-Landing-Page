import Marquee from "../components/Marquee.jsx";
import { platforms } from "../constants/index.jsx";

/**
 * The platform band: a quiet paper strip with the four platforms Axel
 * runs on, set large and scrolling.
 */
const Integrations = () => (
  <section
    aria-label="Platforms"
    className="border-b border-line py-10 md:py-14"
  >
    <p className="label-mono mb-8 text-center text-ink-3">Axel runs on</p>
    <Marquee
      items={platforms.map((platform) => platform.title)}
      label="Platforms Axel runs on"
    />
  </section>
);

export default Integrations;
