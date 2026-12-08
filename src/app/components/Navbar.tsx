"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
const navItems = [
  { label: "Home", href: "/" },
  { label: "Advisory Committee", href: "/speakers" },
  { label: "Tracks & Call for Papers", href: "/topics" },
  { label: "Conference Committee", href: "/committee" },
  { label: "Registration", href: "/registration" },
  {
    label: "CMT Acknowledgement",
    href: "/cmt-acknowledgement",
  },
  { label: "Venue", href: "/venue" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Contact", href: "/contact" },
];
const programItems = [
  ["Program Details", "/program#program-details"],
  ["Social Program", "/program#social-program"],
  ["PES YP Sessions", "/program#pes-yp"],
  ["Keynote Speakers", "/program#keynote-speakers"],
  ["Tutorials", "/program#tutorials"],
  ["Technical Tours", "/program#technical-tours"],
  ["Call for Industry Sessions", "/program#industry-sessions"],
];
const attendeeItems = [
  ["Venue & Accommodation", "/attendee#venue-accommodation"],
  ["Program Floorplan", "/attendee#program-floorplan"],
  ["Visa", "/attendee/visa"],
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);
  const [attendeeOpen, setAttendeeOpen] = useState(false);
  const [mobileProgramOpen, setMobileProgramOpen] = useState(false);
  const [mobileAttendeeOpen, setMobileAttendeeOpen] = useState(false);
  const desktopNavRef = useRef<HTMLElement | null>(null);

  // Close the desktop dropdowns when clicking outside or pressing Escape.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target as Node)
      ) {
        setProgramOpen(false);
        setAttendeeOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProgramOpen(false);
        setAttendeeOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };
  const programIsActive =
    pathname === "/program" ||
    pathname.startsWith("/program/");
  const attendeeIsActive =
    pathname === "/attendee" ||
    pathname.startsWith("/attendee/");
  const closeDesktopMenus = () => {
    setProgramOpen(false);
    setAttendeeOpen(false);
  };
  const closeMobileMenu = () => {
    setMenuOpen(false);
    setMobileProgramOpen(false);
    setMobileAttendeeOpen(false);
  };
  return (
    <header className="pesys-navbar-root sticky top-0 z-50 w-full border-b border-emerald-900/15 bg-[#f5f8f6] shadow-[0_2px_14px_rgba(15,23,42,0.07)]">
      {/* Pearl Mist background: subtle soft sage light, no changes to branding */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[158px] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_110%_at_50%_35%,rgba(255,255,255,0.82),transparent_80%)]" />
        <svg className="absolute -left-16 -top-10 h-[170px] w-[min(45vw,650px)] opacity-[0.33]" viewBox="0 0 650 170" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${64 + i * 3.5} C105 ${148 + i * 2.2}, 220 ${-24 + i * 2.2}, 390 ${32 + i * 2.3} S550 ${66 + i * 2}, 690 ${-12 + i * 2}`}
              stroke="#6da68d"
              strokeWidth="0.6"
            />
          ))}
        </svg>
        <svg className="absolute -right-12 -top-10 h-[178px] w-[min(45vw,650px)] -scale-x-100 opacity-[0.30]" viewBox="0 0 650 170" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${64 + i * 3.5} C105 ${148 + i * 2.2}, 220 ${-24 + i * 2.2}, 390 ${32 + i * 2.3} S550 ${66 + i * 2}, 690 ${-12 + i * 2}`}
              stroke="#6da68d"
              strokeWidth="0.6"
            />
          ))}
        </svg>
      </div>
      {/* =========================================================
          DESKTOP BRANDING
          \========================================================= */}
      <div className="relative z-10 hidden lg:block">
        <div className="mx-auto flex min-h-[158px] max-w-[1880px] items-center px-6 xl:px-10">
          {/* LEFT LOGOS */}
          <div className="flex w-[32%] shrink-0 items-center justify-start gap-5">
            {/* IEEE main logo space reserved until official permission */}
            <div
              aria-hidden="true"
              className="h-[108px] w-[142px] shrink-0"
            />

            {/* IEEE PES Singapore Chapter */}
            <Link
              href="/"
              className="group flex h-[108px] w-[180px] shrink-0 items-center justify-center"
            >
              <img
                src="/logos/singapore_chapter_pes.png"
                alt="IEEE PES Singapore Chapter"
                className="h-[104px] w-[180px] object-contain transition duration-300 group-hover:scale-[1.04]"
              />
            </Link>
          </div>
          {/* CENTER CONFERENCE BRANDING */}
          <Link
            href="/"
            className="flex min-w-0 flex-1 flex-col items-center justify-center px-8 text-center"
          >
            <p className="text-[17px] font-black uppercase tracking-[0.20em] text-emerald-700 xl:text-[19px]">
              1st INTERNATIONAL CONFERENCE ON
            </p>
            <p className="mt-3 max-w-[820px] text-[19px] font-bold leading-tight tracking-[0.01em] text-slate-600 xl:text-[21px]">
              Integrated Energy, Microgrids &amp; Power Engineering Systems
            </p>
            <h1 className="mt-3 text-[34px] font-black tracking-tight text-slate-950 xl:text-[40px]">
              IEM - PESYS 2027
            </h1>
          </Link>
          {/* RIGHT LOGOS */}
{/* RIGHT LOGOS — balanced size and spacing */}
<div className="flex w-[29%] min-w-0 shrink-0 items-center justify-end gap-3">
  {/* Conference Logo */}
  <Link
    href="/"
    aria-label="IEEE IEM-PESYS 2027 Conference"
    className="group flex h-[108px] min-w-0 flex-1 items-center justify-center"
  >
    <img
      src="/logos/pesys_logo_new.jpeg"
      alt="IEEE IEM-PESYS 2027 Conference"
      className="h-[104px] w-full max-w-[150px] object-contain transition duration-300 group-hover:scale-[1.03]"
    />
  </Link>
  {/* IEM Logo */}
  <Link
    href="/"
    aria-label="Institute of Engineering and Management"
    className="group flex h-[108px] min-w-0 flex-1 items-center justify-center"
  >
    <img
      src="/logos/iem_logo_new.png"
      alt="Institute of Engineering & Management"
      className="h-[104px] w-full max-w-[150px] object-contain transition duration-300 group-hover:scale-[1.03]"
    />
  </Link>
  {/* UEM Logo */}
  <Link
    href="/"
    aria-label="University of Engineering and Management"
    className="group flex h-[108px] min-w-0 flex-1 items-center justify-center"
  >
    <img
      src="/logos/uem_logo_new.png"
      alt="University of Engineering & Management"
      className="h-[104px] w-full max-w-[150px] object-contain transition duration-300 group-hover:scale-[1.03]"
    />
  </Link>
</div>
        </div>
        {/* =======================================================
            DESKTOP NAVIGATION
            \======================================================= */}
        <nav ref={desktopNavRef} className="pesys-nav-3d relative z-20 border-t border-emerald-900/10 bg-[#edf3f0]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_3px_12px_rgba(15,23,42,0.035)] backdrop-blur-xl">
          <div className="mx-auto flex min-h-[64px] max-w-[1880px] items-center justify-center px-3 py-1 xl:px-7">
            <div className="flex w-full min-w-0 flex-nowrap items-center justify-between gap-0.5 xl:gap-1.5">
              {/* NORMAL NAVIGATION */}
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`pesys-3d-link group relative flex min-w-0 shrink items-center justify-center rounded-xl px-1.5 py-2.5 text-center text-[clamp(10px,0.83vw,14px)] font-bold leading-tight xl:px-3 ${
                    isActive(item.href)
                      ? "pesys-active-link bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-emerald-600 transition-all duration-300 ${
                      isActive(item.href)
                        ? "w-6"
                        : "w-0 group-hover:w-6"
                    }`}
                  />
                </Link>
              ))}
              {/* =================================================
                  PROGRAM DROPDOWN
                  \================================================= */}
              <div className="relative min-w-0 shrink pesys-dropdown-anchor">
                <button
                  type="button"
                  onClick={() => {
                    setProgramOpen((current) => !current);
                    setAttendeeOpen(false);
                  }}
                  aria-expanded={programOpen}
                  aria-controls="pesys-program-dropdown"
                  className={`pesys-3d-link relative flex min-w-0 items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-center text-[clamp(10px,0.83vw,14px)] font-bold leading-tight xl:px-3 ${
                    (programIsActive || programOpen)
                      ? "pesys-active-link bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                  }`}
                >
                  Program
                  <span
                    className={`text-[11px] transition-transform duration-200 ${
                      programOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>
                {programOpen && (
                  <div
                    id="pesys-program-dropdown"
                    className="pesys-nav-dropdown absolute left-1/2 top-full z-[70] mt-2 w-[330px] max-w-[90vw] overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2"
                  >
                    {programItems.map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closeDesktopMenus}
                        className="pesys-nav-subitem block rounded-xl px-4 py-3 text-sm font-semibold leading-5 text-slate-700 hover:text-emerald-700"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {/* =================================================
                  ATTENDEE INFORMATION DROPDOWN
                  \================================================= */}
              <div className="relative min-w-0 shrink pesys-dropdown-anchor">
                <button
                  type="button"
                  onClick={() => {
                    setAttendeeOpen((current) => !current);
                    setProgramOpen(false);
                  }}
                  aria-expanded={attendeeOpen}
                  aria-controls="pesys-attendee-dropdown"
                  className={`pesys-3d-link relative flex min-w-0 items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-center text-[clamp(10px,0.83vw,14px)] font-bold leading-tight xl:px-3 ${
                    (attendeeIsActive || attendeeOpen)
                      ? "pesys-active-link bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                  }`}
                >
                  Attendee Information
                  <span
                    className={`text-[11px] transition-transform duration-200 ${
                      attendeeOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>
                {attendeeOpen && (
                  <div
                    id="pesys-attendee-dropdown"
                    className="pesys-nav-dropdown absolute left-1/2 top-full z-[70] mt-2 w-[280px] max-w-[90vw] overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2"
                  >
                    {attendeeItems.map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={closeDesktopMenus}
                        className="pesys-nav-subitem block rounded-xl px-4 py-3 text-sm font-semibold leading-5 text-slate-700 hover:text-emerald-700"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>
      {/* =======================================================
          MOBILE / TABLET HEADER
          \======================================================= */}
      <nav className="relative z-10 flex min-h-[82px] items-center px-4 sm:px-6 lg:hidden">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
        >
          {/* IEEE main logo placeholder: 48px space retained */}
          <div aria-hidden="true" className="h-12 w-12 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-[9px] font-black uppercase tracking-[0.18em] text-emerald-700">
              1st International Conference on
            </p>
            <p className="mt-1 text-base font-black tracking-tight text-slate-900">
              IEM - PESYS 2027
            </p>
          </div>
        </Link>
        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((current) => !current)
          }
          className="pesys-mobile-toggle ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-emerald-200 hover:text-emerald-700"
        >
          <span className="relative block h-5 w-5">
            <span
              className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-current transition ${
                menuOpen
                  ? "top-2 rotate-45"
                  : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-current transition ${
                menuOpen
                  ? "opacity-0"
                  : ""
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-5 rounded-full bg-current transition ${
                menuOpen
                  ? "top-2 -rotate-45"
                  : ""
              }`}
            />
          </span>
        </button>
      </nav>
      {/* =======================================================
          MOBILE MENU
          \======================================================= */}
      <div
        className={`pesys-mobile-nav relative z-10 overflow-hidden border-t border-emerald-900/10 bg-[#f5f8f6]/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[2200px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-5 pt-3 sm:px-6">
          {/* MOBILE TOP LOGOS */}
          <div className="grid grid-cols-3 gap-2 border-b border-slate-200 pb-4">
            <div className="flex h-16 items-center justify-center">
              {/* Reserved for the IEEE main logo */}
              <div aria-hidden="true" className="h-10 w-full" />
            </div>
            <div className="flex h-16 items-center justify-center">
              <img
                src="/logos/ieee_pes.webp"
                alt="IEEE PES"
                className="max-h-11 w-auto object-contain"
              />
            </div>
            <div className="flex h-16 items-center justify-center">
              <img
                src="/logos/singapore_chapter_pes.png"
                alt="IEEE PES Singapore Chapter"
                className="max-h-10 w-auto max-w-full object-contain"
              />
            </div>
          </div>
          {/* MOBILE CONFERENCE BRANDING */}
          <div className="mt-4 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-emerald-700">
              1st International Conference on
            </p>
            <p className="mt-2 text-sm font-bold leading-6 text-slate-600">
              Integrated Energy, Microgrids &amp; Power Engineering Systems
            </p>
            <p className="mt-2 text-xl font-black text-slate-900">
              IEM - PESYS 2027
            </p>
          </div>
          {/* MOBILE LINKS */}
          <div className="mt-4 grid gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`pesys-mobile-link rounded-xl px-4 py-3.5 text-sm font-bold ${
                  isActive(item.href)
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
            {/* MOBILE PROGRAM */}
            <button
              type="button"
              aria-expanded={mobileProgramOpen}
              aria-controls="pesys-mobile-program-submenu"
              onClick={() =>
                setMobileProgramOpen(
                  (current) => !current
                )
              }
              className={`pesys-mobile-link flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold ${
                programIsActive ||
                mobileProgramOpen
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
              }`}
            >
              <span>Program</span>
              <span
                className={`transition-transform duration-200 ${
                  mobileProgramOpen
                    ? "rotate-180"
                    : ""
                }`}
              >
                ▼
              </span>
            </button>
            {mobileProgramOpen && (
              <div id="pesys-mobile-program-submenu" className="pesys-mobile-submenu ml-3 space-y-1 border-l-2 border-emerald-100 pl-3">
                {programItems.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobileMenu}
                    className="pesys-mobile-subitem block rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:text-emerald-700"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
            {/* MOBILE ATTENDEE INFORMATION */}
            <button
              type="button"
              aria-expanded={mobileAttendeeOpen}
              aria-controls="pesys-mobile-attendee-submenu"
              onClick={() =>
                setMobileAttendeeOpen(
                  (current) => !current
                )
              }
              className={`pesys-mobile-link flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold ${
                attendeeIsActive ||
                mobileAttendeeOpen
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
              }`}
            >
              <span>Attendee Information</span>
              <span
                className={`transition-transform duration-200 ${
                  mobileAttendeeOpen
                    ? "rotate-180"
                    : ""
                }`}
              >
                ▼
              </span>
            </button>
            {mobileAttendeeOpen && (
              <div id="pesys-mobile-attendee-submenu" className="pesys-mobile-submenu ml-3 space-y-1 border-l-2 border-emerald-100 pl-3">
                {attendeeItems.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobileMenu}
                    className="pesys-mobile-subitem block rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:text-emerald-700"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {/* MOBILE IEM + UEM */}
          <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
            <div className="flex h-20 w-full items-center justify-center">
              <img
                src="/logos/iem_logo_new.png"
                alt="IEM"
                className="h-[64px] w-[150px] object-contain"
              />
            </div>
            <div className="flex h-20 w-full items-center justify-center">
              <img
                src="/logos/uem_logo_new.png"
                alt="UEM"
                className="h-[64px] w-[150px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
      {/* All animations live here: no additional CSS file needed. */}
      <style jsx global>{`
        .pesys-navbar-root {
          background-image: radial-gradient(ellipse 46% 90% at 50% 23%, rgba(255,255,255,.96) 0%, transparent 85%), linear-gradient(180deg,#fbfcfb 0%,#f5f8f6 55%,#eef3f0 100%);
        }
        .pesys-nav-3d {
          perspective: 1000px;
          overflow: visible;
        }
        .pesys-nav-3d .pesys-3d-link {
          position: relative;
          isolation: isolate;
          transform: translateZ(0);
          transform-style: preserve-3d;
          transition: transform 280ms cubic-bezier(.2,.75,.25,1),
            box-shadow 280ms ease, background-color 280ms ease,
            color 280ms ease;
        }
        .pesys-nav-3d .pesys-3d-link::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          border-radius: inherit;
          background: linear-gradient(145deg, rgba(255,255,255,.7), rgba(16,185,129,.1));
          opacity: 0;
          pointer-events: none;
          transition: opacity 280ms ease;
        }
        .pesys-nav-3d .pesys-3d-link:hover,
        .pesys-nav-3d .pesys-3d-link:focus-visible {
          transform: perspective(650px) translateY(-3px) rotateX(5deg) scale(1.018);
          background-color: #ecfdf5;
          color: #047857;
          box-shadow: 0 5px 0 rgba(5,150,105,.11),
            0 12px 20px rgba(6,78,59,.12);
        }
        .pesys-nav-3d .pesys-3d-link:hover::before,
        .pesys-nav-3d .pesys-3d-link:focus-visible::before { opacity: 1; }
        .pesys-nav-3d .pesys-3d-link:active {
          transform: translateY(1px) scale(.98);
          box-shadow: 0 1px 2px rgba(6,78,59,.1);
        }
        .pesys-nav-3d .pesys-active-link {
          background: linear-gradient(145deg, #ecfdf5, #f0fdfa);
          box-shadow: inset 0 0 0 1px rgba(16,185,129,.10);
        }
        .pesys-dropdown-anchor { perspective: 900px; }
        .pesys-nav-3d .pesys-nav-dropdown {
          background: linear-gradient(160deg, #fff 45%, #f0fdf4 100%);
          box-shadow: 0 18px 45px rgba(15,23,42,.15),
            0 5px 12px rgba(5,150,105,.07);
          transform-origin: 50% 0;
          animation: pesys-dropdown-in 300ms cubic-bezier(.16,1,.3,1) both;
        }
        .pesys-nav-3d .pesys-nav-subitem {
          position: relative;
          transition: transform 220ms cubic-bezier(.2,.75,.25,1),
            background-color 220ms ease, box-shadow 220ms ease, color 220ms ease;
        }
        .pesys-nav-3d .pesys-nav-subitem:hover,
        .pesys-nav-3d .pesys-nav-subitem:focus-visible {
          transform: translate3d(5px,-2px,0) scale(1.01);
          background: #ecfdf5;
          box-shadow: 0 5px 12px rgba(6,78,59,.10);
          color: #047857;
        }
        .pesys-nav-3d .pesys-nav-subitem:active {
          transform: translateY(1px) scale(.99);
          box-shadow: none;
        }
        @keyframes pesys-dropdown-in {
          from { opacity: 0; transform: translate3d(-50%,12px,0) rotateX(-8deg) scale(.97); }
          to { opacity: 1; transform: translate3d(-50%,0,0) rotateX(0) scale(1); }
        }
        .pesys-mobile-nav .pesys-mobile-link,
        .pesys-mobile-nav .pesys-mobile-subitem,
        .pesys-mobile-toggle {
          transition: transform 240ms cubic-bezier(.2,.75,.25,1),
            box-shadow 240ms ease, background-color 240ms ease, color 240ms ease;
        }
        .pesys-mobile-nav .pesys-mobile-link:hover,
        .pesys-mobile-nav .pesys-mobile-link:focus-visible,
        .pesys-mobile-nav .pesys-mobile-subitem:hover,
        .pesys-mobile-nav .pesys-mobile-subitem:focus-visible,
        .pesys-mobile-toggle:hover {
          transform: translate3d(3px,-2px,0);
          background: #ecfdf5;
          box-shadow: 0 5px 12px rgba(6,78,59,.10);
        }
        .pesys-mobile-nav .pesys-mobile-link:active,
        .pesys-mobile-nav .pesys-mobile-subitem:active,
        .pesys-mobile-toggle:active { transform: translateY(1px) scale(.99); }
        .pesys-mobile-nav .pesys-mobile-submenu {
          transform-origin: top;
          animation: pesys-submenu-in 240ms ease-out both;
        }
        @keyframes pesys-submenu-in {
          from { opacity: 0; transform: translateY(-6px) scaleY(.97); }
          to { opacity: 1; transform: translateY(0) scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pesys-nav-3d .pesys-3d-link,
          .pesys-nav-3d .pesys-3d-link::before,
          .pesys-nav-3d .pesys-nav-subitem,
          .pesys-nav-3d .pesys-nav-dropdown,
          .pesys-mobile-nav .pesys-mobile-link,
          .pesys-mobile-nav .pesys-mobile-subitem,
          .pesys-mobile-nav .pesys-mobile-submenu,
          .pesys-mobile-toggle {
            animation: none !important;
            transition: none !important;
            transform: none !important;
          }
          .pesys-nav-3d .pesys-nav-dropdown { transform: translateX(-50%) !important; }
        }
      `}</style>
    </header>
  );
}