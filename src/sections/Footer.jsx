import { useState } from "react";
import LegalDialog from "../components/LegalDialog.jsx";
import { LogoMark } from "../components/Icons.jsx";
import { legal } from "../constants/index.jsx";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Product tour", href: "#product" },
      { label: "Ask Axel", href: "#ask" },
      { label: "Pricing", href: "#pricing" },
      { label: "Download", href: "#download" },
    ],
  },
  {
    title: "Who it's for",
    links: [
      { label: "Creators", href: "#who" },
      { label: "Teams", href: "#who" },
      { label: "Builders", href: "#who" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "The numbers", href: "#numbers" },
      { label: "Security", href: "#security" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy", doc: "privacy" },
      { label: "Terms", doc: "terms" },
      { label: "Contact", href: "#faq" },
    ],
  },
];

const Footer = () => {
  const [doc, setDoc] = useState(null);

  return (
    <footer className="border-t border-line">
      <div className="container-page pt-14 pb-6 md:pt-16 md:pb-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] md:gap-16">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5 py-2">
              <LogoMark className="size-[24px] shrink-0" />
              <span className="inline-flex items-baseline gap-1.5">
                <span className="text-[24px] font-medium leading-none tracking-[-0.045em]">
                  Axel
                </span>
                <span className="label-mono text-[10px] leading-none text-ink-3">
                  AI
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-[28ch] text-[15px] leading-snug text-ink-2">
              The assistant that finishes the work, for creators and teams.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <p className="label-mono text-ink-3">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.doc ? (
                        <button
                          type="button"
                          onClick={() => setDoc(legal[link.doc])}
                          className="inline-block py-1 text-[15px] leading-snug text-ink-2 transition-colors duration-200 hover:text-ink"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="inline-block py-1 text-[15px] leading-snug text-ink-2 transition-colors duration-200 hover:text-ink"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-line pt-6 text-center sm:grid sm:grid-cols-3 sm:items-center sm:gap-4 sm:text-left">
          <p className="label-mono text-ink-3">© 2026 Axel AI</p>
          <div className="flex justify-center">
            <a
              href="https://muhammadtanveerabbas.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono group inline-flex items-center gap-1.5 rounded-full border border-line bg-panel/60 px-3 py-1 text-ink-3 transition-colors duration-200 hover:border-line-2 hover:bg-panel hover:text-ink"
            >
              <span>
                Built by <span className="text-ink-2 transition-colors group-hover:text-ink">Tanveer</span>
              </span>
              <span
                aria-hidden="true"
                className="text-[10px] leading-none text-ink-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              >
                ↗
              </span>
            </a>
          </div>
          <p className="label-mono text-ink-3 sm:text-right">
            iOS · Android · Windows · Web
          </p>
        </div>
      </div>

      {doc && <LegalDialog doc={doc} onClose={() => setDoc(null)} />}
    </footer>
  );
};

export default Footer;
