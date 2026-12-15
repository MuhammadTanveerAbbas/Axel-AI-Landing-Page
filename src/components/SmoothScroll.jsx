import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Page-wide smooth scrolling.
 * `root` makes the instance scroll the <html> element.
 * Lenis honors prefers-reduced-motion by default, so people who
 * ask their system for less motion keep native scrolling.
 * `anchors` keeps in-page links working. The header offset comes from
 * `scroll-mt-24` on each section, which applies with or without Lenis.
 */
const SmoothScroll = () => (
  <ReactLenis
    root
    options={{
      lerp: 0.1,
      anchors: true,
    }}
  />
);

export default SmoothScroll;
