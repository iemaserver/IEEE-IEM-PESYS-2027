import Link from "next/link";
import type { ReactNode } from "react";

// Decorative icons only. No extra packages or client-side JavaScript needed.
type IconName =
  | "home"
  | "speakers"
  | "topics"
  | "committee"
  | "registration"
  | "venue"
  | "contact"
  | "calendar"
  | "conference"
  | "organizers";

function FooterIcon({ name, className = "h-[18px] w-[18px]" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    speakers: <><circle cx="12" cy="7" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
    topics: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    committee: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2" /><path d="M17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v1" /></>,
    registration: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    venue: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></>,
    conference: <><path d="M4 21h16M6 21V7l6-4 6 4v14M9 10h1m4 0h1M9 14h1m4 0h1M11 21v-4h2v4" /></>,
    organizers: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 21v-2a6 6 0 0 1 12 0v2M16 15a5 5 0 0 1 6 5v1" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}

const footerLinks: { label: string; href: string; icon: IconName }[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Speakers", href: "/speakers", icon: "speakers" },
  { label: "Topics", href: "/topics", icon: "topics" },
  { label: "Committee", href: "/committee", icon: "committee" },
  { label: "Registration", href: "/registration", icon: "registration" },
  { label: "Venue", href: "/venue", icon: "venue" },
  { label: "Contact", href: "/contact", icon: "contact" },
];

const conferenceDetails: { title: string; value: string; icon: IconName }[] = [
  { title: "Location", value: "Singapore", icon: "venue" },
  { title: "Conference Dates", value: "21st - 23rd June, 2027", icon: "calendar" },
  { title: "Conference", value: "IEM-PESYS 2027", icon: "conference" },
  { title: "Organized By", value: "IEM & UEM", icon: "organizers" },
];

export default function Footer() {
  return (
    <footer
      className="relative isolate overflow-hidden bg-[#030b1c] text-slate-300"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 75% 70% at 0% 5%, rgba(16,185,129,.13), transparent 75%), radial-gradient(ellipse 55% 80% at 100% 15%, rgba(13,148,136,.15), transparent 80%), linear-gradient(120deg, #030b1c 0%, #06182a 55%, #031421 100%)",
      }}
    >
      {/* Fine technical grid and soft background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(110,231,183,.42) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,.42) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-4 h-80 w-80 rounded-full bg-emerald-500/10 blur-[100px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-12 h-80 w-80 rounded-full bg-teal-400/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-8 lg:pt-20">
        {/* Main footer: all original headings, copy, links and logos preserved */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.3fr] lg:gap-8 xl:gap-12">
          {/* BRAND */}
          <div className="min-w-0">
            <div className="relative border-l-[5px] border-emerald-400 pl-5">
              <h3 className="text-xs font-black uppercase leading-6 tracking-[0.25em] text-emerald-300">
                1st International Conference on
              </h3>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-[28px]">
                IEM - PESYS 2027
              </h3>
            </div>
            <div aria-hidden="true" className="mt-5 h-[3px] w-16 rounded-full bg-gradient-to-r from-emerald-400 to-transparent shadow-[0_0_15px_rgba(52,211,153,0.55)]" />

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              1st International Conference on Integrated Energy,
              Microgrids &amp; Power Engineering Systems.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Organized by Institute of Engineering &amp; Management and
              University of Engineering &amp; Management, Kolkata, India.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_6px_16px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/15 motion-reduce:transform-none">
                <FooterIcon name="calendar" className="h-4 w-4 shrink-0 text-emerald-400" />
                21st - 23rd June, 2027
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_6px_16px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/15 motion-reduce:transform-none">
                <FooterIcon name="venue" className="h-4 w-4 shrink-0 text-emerald-400" />
                Singapore
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="min-w-0 lg:border-l lg:border-emerald-200/10 lg:pl-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5"><path d="M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 1 0 7 7l1.7-1.7"/></svg>
              </span>
              <h4 className="text-sm font-black uppercase tracking-[0.23em] text-emerald-300">Quick Links</h4>
            </div>
            <div aria-hidden="true" className="ml-12 mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-emerald-400 to-transparent" />
            <nav aria-label="Footer quick links" className="mt-5 space-y-1">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl border border-transparent px-2.5 py-2.5 text-sm font-medium text-slate-300 transition-all duration-300 hover:translate-x-1 hover:border-emerald-400/25 hover:bg-emerald-500/10 hover:text-white hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <FooterIcon name={item.icon} className="h-[18px] w-[18px] shrink-0 text-emerald-400 transition-colors duration-300 group-hover:text-emerald-200" />
                  <span className="flex-1">{item.label}</span>
                  <span aria-hidden="true" className="translate-x-[-3px] text-emerald-300/70 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">›</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* CONFERENCE */}
          <div className="min-w-0 lg:border-l lg:border-emerald-200/10 lg:pl-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <FooterIcon name="calendar" className="h-5 w-5" />
              </span>
              <h4 className="text-sm font-black uppercase tracking-[0.23em] text-emerald-300">Conference</h4>
            </div>
            <div aria-hidden="true" className="ml-12 mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-emerald-400 to-transparent" />
            <div className="mt-6 space-y-5">
              {conferenceDetails.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                    <FooterIcon name={item.icon} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm text-slate-400">{item.title}</p>
                    <p className="mt-1 text-sm font-semibold leading-6 text-slate-100">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SUPPORTED BY */}
          <div className="min-w-0 lg:border-l lg:border-emerald-200/10 lg:pl-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/10 text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="m2 12 4-4 4 3 4-3 4 3 4-3"/><path d="m2 12 6 7 4-3 4 3 6-7"/><path d="M8 11l4 5m2-8 4 6"/></svg>
              </span>
              <h4 className="text-sm font-black uppercase tracking-[0.23em] text-emerald-300">Supported By</h4>
            </div>
            <div aria-hidden="true" className="ml-12 mt-3 h-[2px] w-14 rounded-full bg-gradient-to-r from-emerald-400 to-transparent" />

            <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6">
              {/* The IEM and UEM logo cards deliberately have matching sizes. */}
              <div className="group relative flex h-[112px] min-w-0 items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50 px-3 py-4 shadow-[0_6px_0_#065f46,0_17px_30px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_12px_0_#047857,0_26px_38px_rgba(16,185,129,0.22)] motion-reduce:transform-none motion-reduce:transition-none">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/80 via-transparent to-emerald-100/20" />
                <img src="/logos/iem_logo_new.png" alt="Institute of Engineering & Management" className="relative h-[82px] w-[145px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
              </div>
              <div className="group relative flex h-[112px] min-w-0 items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50 px-3 py-4 shadow-[0_6px_0_#065f46,0_17px_30px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_12px_0_#047857,0_26px_38px_rgba(16,185,129,0.22)] motion-reduce:transform-none motion-reduce:transition-none">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/80 via-transparent to-emerald-100/20" />
                <img src="/logos/uem_logo_new.png" alt="University of Engineering & Management" className="relative h-[82px] w-[145px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
              </div>
              <div className="group relative col-span-2 flex h-[112px] min-w-0 items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50 px-6 py-4 shadow-[0_6px_0_#065f46,0_17px_30px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_12px_0_#047857,0_26px_38px_rgba(16,185,129,0.22)] motion-reduce:transform-none motion-reduce:transition-none">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/80 via-transparent to-emerald-100/20" />
                <img src="/logos/singapore_chapter_pes.png" alt="IEEE PES Singapore Chapter" className="relative h-[78px] w-[270px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
              </div>
              <div className="group relative col-span-2 flex h-[112px] min-w-0 items-center justify-center rounded-2xl border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50 px-6 py-4 shadow-[0_6px_0_#065f46,0_17px_30px_rgba(0,0,0,0.3)] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_12px_0_#047857,0_26px_38px_rgba(16,185,129,0.22)] motion-reduce:transform-none motion-reduce:transition-none">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/80 via-transparent to-emerald-100/20" />
                <img src="/logos/smart-society-usa.jpg" alt="Smart Society USA" className="relative h-[78px] w-[270px] max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom edge: restrained energy wave and a decorative Singapore skyline */}
        <div aria-hidden="true" className="pointer-events-none relative mt-12 h-12 overflow-hidden opacity-60 lg:h-16">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M0 39 C120 4 180 76 310 45 S545 14 670 43 S940 67 1200 27" stroke="#10b981" strokeWidth="1.4" opacity=".5" />
            <path d="M0 56 C190 20 220 81 400 54 S740 17 900 51 S1060 65 1200 45" stroke="#2dd4bf" strokeWidth="1" opacity=".35" />
          </svg>
          <svg viewBox="0 0 340 80" className="absolute bottom-0 right-0 h-full w-44 text-emerald-400/70 sm:w-64 lg:w-80" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M0 78H340M18 78V57h11v21M38 78V47h16v31M66 78V32h11v46M83 78V21h10v57M99 78V39h14v39M126 78V25h10v53M141 78V44h13v34M162 78V56h13v22" />
            <path d="M190 78V36h13v42M225 78V36h13v42M260 78V36h13v42M185 33h93l-8-7h-77Z" />
            <circle cx="310" cy="43" r="26" /><path d="M310 17v52M284 43h52M291 24l38 38M329 24l-38 38" /><path d="M300 78V68h20v10" />
          </svg>
        </div>

        {/* BOTTOM DIVIDER / COPYRIGHT */}
        <div className="relative border-t border-emerald-300/20 pt-7">
          <div className="pointer-events-none absolute -top-px left-0 h-px w-1/3 bg-gradient-to-r from-emerald-400/80 to-transparent shadow-[0_0_14px_rgba(52,211,153,0.7)]" />
          <div className="flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-slate-300">© 2027 IEM-PESYS. All rights reserved.</p>
              <p className="mt-1 text-slate-500">
                Institute of Engineering &amp; Management ·
                University of Engineering &amp; Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
