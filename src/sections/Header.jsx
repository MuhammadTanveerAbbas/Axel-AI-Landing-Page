import { useEffect, useRef, useState } from "react";
import { LogoMark } from "../components/Icons.jsx";
import { navLinks } from "../constants/index.jsx";

const Wordmark = ({ className }) => (
  <span className={"inline-flex items-center gap-2 " + (className ?? "")}>
    <LogoMark className="size-[22px] shrink-0" />
    <span className="inline-flex items-baseline gap-1.5">
      <span className="text-[21px] font-medium leading-none tracking-[-0.045em]">
        Axel
      </span>
      <span className="label-mono text-[10px] leading-none max-[420px]:hidden">
        AI
      </span>
    </span>
  </span>
);

const ThemeIcon = ({ dark }) =>
  dark ? (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-[18px] fill-none stroke-current stroke-[1.5]"
    >
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.5 1.5M14.5 14.5L16 16M16 4l-1.5 1.5M5.5 14.5L4 16" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-[18px] fill-none stroke-current stroke-[1.5]"
    >
      <circle cx="10" cy="10" r="6.5" />
      <path
        d="M10 3.5a6.5 6.5 0 0 1 0 13z"
        className="fill-current stroke-none"
      />
    </svg>
  );

const Header = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === "dark",
  );
  const menuButton = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#000000" : "#eeece5");
  }, [dark]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("axel-theme", next ? "dark" : "light");
    } catch {
      /* private mode: the choice just doesn't persist */
    }
  };

  useEffect(() => {
    if (!open) return;
    const button = menuButton.current;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const links = panel.current?.querySelectorAll("a, button");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="fixed left-1/2 top-2.5 z-[9991] w-max max-w-[calc(100%-120px)] -translate-x-1/2 rounded-b-panel bg-panel shadow-float max-[850px]:left-0 max-[850px]:right-0 max-[850px]:top-0 max-[850px]:w-full max-[850px]:max-w-none max-[850px]:translate-x-0">
        <div className="flex h-[76px] items-center justify-between gap-6 px-5 max-[850px]:h-[68px] max-[850px]:gap-3 max-[850px]:px-4">
          <a
            href="#top"
            className="ml-2 shrink-0 rounded-md py-2.5 max-[850px]:ml-0"
          >
            <Wordmark />
          </a>

          <nav
            aria-label="Main"
            className="hidden items-center gap-1 min-[1180px]:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="nav-word menu-pill border-transparent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                dark ? "Switch to light theme" : "Switch to dark theme"
              }
              aria-pressed={dark}
              title={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-current transition-colors duration-200 hover:bg-panel-2 max-[850px]:hidden"
            >
              <ThemeIcon dark={dark} />
            </button>
            <a
              href="#download"
              className="btn-main max-[420px]:px-4 max-[420px]:text-[15px]"
            >
              <span className="max-[420px]:hidden">Download Axel</span>
              <span className="hidden max-[420px]:inline">Download</span>
              <span aria-hidden="true">→</span>
            </a>
            <button
              ref={menuButton}
              type="button"
              className="menu-pill min-[1180px]:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="site-menu"
          ref={panel}
          className="fixed inset-0 z-[9992] flex flex-col bg-page px-6 pb-10 pt-3"
        >
          <div className="flex h-[68px] items-center justify-between">
            <a href="#top" onClick={() => setOpen(false)}>
              <Wordmark />
            </a>
            <button
              type="button"
              className="menu-pill"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>

          <nav aria-label="Menu" className="mt-8 flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-line py-5 text-[clamp(30px,8vw,44px)] leading-none tracking-[-0.03em]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col items-start gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={dark}
              className="menu-pill"
            >
              <ThemeIcon dark={dark} />
              {dark ? "Light theme" : "Dark theme"}
            </button>
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="btn-main"
            >
              Download Axel
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
