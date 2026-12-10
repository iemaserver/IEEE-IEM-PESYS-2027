
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const speakerGroups = [
  {
    title: "Plenary Speaker(s)",
    count: 2,
  },
  {
    title: "Keynote Speaker(s)",
    count: 4,
  },
  {
    title: "Invited Speaker(s)",
    count: 4,
  },
];

// 17 Advisory Committee Members
// Add member details yourself when confirmed.
const advisoryMembers = [
  {
    name: "Khalid Abidi",
    affiliation: "Newcastle University",
    country: "UNITED KINGDOM",
  },
  {
    name: "Aktab Quadir Sreshtho",
    affiliation: "University of Oklahoma",
    country: "UNITED STATES OF AMERICA",
  },
  {
    name: "Atif Iqbal",
    affiliation: "Qatar University",
    country: "QATAR",
  },
  {
    name: "Mousa Mrzband",
    affiliation: "King Abdulaziz University",
    country: "SAUDI ARABIA",
  },
  {
    name: "Ian Chew",
    affiliation: "CEO, Greenie Web",
    country: "SINGAPORE",
  },
  {
    name: "Paola Verde",
    affiliation: "University of Cassino and Southern Lazio (UNICAS) in Cassino",
    country: "ITALY",
  },
  {
    name: "Nicola Sorrentino",
    affiliation: "Università degli Studi della Calabria, Rende(CS)",
    country: "ITALY",
  },
  {
    name: "Dr Chao Long",
    affiliation: "University of Liverpool",
    country: "UNITED KINGDOM",
  },
  {
    name: "Angela Russo",
    affiliation: "Energy Department, Politecnico di Torino",
    country: "ITALY",
  },
  {
    name: "Arindam Ghosh",
    affiliation: "Curtin University",
    country: "AUSTRALIA",
  },
  {
    name: "Valentina Emilia Balas",
    affiliation: "Aurel Vlaicu University of Arad / Academy of Romanian Scientists",
    country: "ROMANIA",
  },
  {
    name: "Abhik Banerjee",
    affiliation: "Research Institute for Sustainable Energy (RISE), TCG CREST",
    country: "INDIA",
  },
  {
    name: "Maria Dicorato",
    affiliation: "Politecnico di Bari",
    country: "ITALY",
  },
  {
    name: "Amir, Mohammad",
    affiliation: "University of Liverpool",
    country: "UNITED KINGDOM",
  },
  {
    name: "Syed Islam",
    affiliation: "Federation University",
    country: "AUSTRALIA",
  },
  {
    name: "Andrew West",
    affiliation: "Consultant, Integral SCADA Pty Ltd",
    country: "AUSTRALIA",
  },
  {
    name: "Vedran Perić",
    affiliation: "University of Bayreuth",
    country: "GERMANY",
  },
  {
    name: "Morteza Nazari-Heris",
    affiliation: "East Carolina University",
    country: "UNITED STATES OF AMERICA",
  },
  // Continue until all 17 members are entered.
];

const industryParticipants = [
  {
    name: "To Be Announced",
    affiliation: "To Be Announced",
  },
];

function SpeakerCard() {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Placeholder Photo */}
      <div className="mx-auto flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-slate-100 to-slate-200">
        <span
          className="text-4xl text-slate-400"
          aria-hidden="true"
        >
          👤
        </span>
      </div>

      {/* Name */}
      <h3 className="mt-6 text-lg font-bold text-slate-900">
        TBA
      </h3>

      {/* Designation */}
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Speaker details will be announced soon.
      </p>
    </article>
  );
}

export default function SpeakersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* ===================================================== */}
      {/* HERO - ADVISORY COMMITTEE                             */}
      {/* ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-r from-green-950 via-green-900 to-emerald-700 px-6 py-24 text-white">

        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative mx-auto max-w-5xl text-center animate-soft-fade-up">

          <span className="inline-flex rounded-full bg-white/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            People
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Advisory Committee
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-green-100">
            Dignitaries contributing to the 1st
            International Conference on Integrated Energy,
            Microgrids &amp; Power Engineering Systems
          </p>

        </div>
      </section>

      {/* ===================================================== */}
      {/* ADVISORY COMMITTEE TABLE - NEW                        */}
      {/* ===================================================== */}

      <section className="bg-slate-50 px-5 py-14 sm:px-6 sm:py-16">

        <div className="mx-auto max-w-7xl">

          {/* Table Heading */}
          <div className="mb-9 text-center">

            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Advisory Committee
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Advisory Committee Members
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
              Distinguished members representing institutions
              and organizations across different countries.
            </p>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-emerald-600" />

          </div>

          {/* Responsive Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">

            <div className="overflow-x-auto">

              <table className="w-full min-w-[600px] table-fixed border-collapse text-left">

                {/* Table Header */}
                <thead>
                  <tr className="bg-gradient-to-r from-green-950 via-green-900 to-emerald-700 text-white">

                    <th
                      scope="col"
                      className="w-[36%] border-r border-white/15 px-6 py-5 text-sm font-bold uppercase tracking-wider sm:px-8"
                    >
                      Member Name
                    </th>

                    <th
                      scope="col"
                      className="w-[39%] border-r border-white/15 px-6 py-5 text-sm font-bold uppercase tracking-wider sm:px-8"
                    >
                      Affiliation
                    </th>

                    <th
                      scope="col"
                      className="w-[25%] px-6 py-5 text-sm font-bold uppercase tracking-wider sm:px-8"
                    >
                      Country
                    </th>

                  </tr>
                </thead>

                {/* 17 Table Rows */}
                <tbody>

                  {advisoryMembers.map((member, index) => (

                    <tr
                      key={index}
                      className={`border-t border-slate-200 transition-colors duration-200 hover:bg-emerald-50 ${
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-emerald-50/30"
                      }`}
                    >

                      {/* Member Name */}
                      <td className="break-words border-r border-slate-200 px-6 py-5 text-sm font-semibold text-slate-800 sm:px-8">
                        {member.name || "\u00A0"}
                      </td>

                      {/* Affiliation */}
                      <td className="break-words border-r border-slate-200 px-6 py-5 text-sm text-slate-600 sm:px-8">
                        {member.affiliation || "\u00A0"}
                      </td>

                      {/* Country */}
                      <td className="break-words px-6 py-5 text-sm text-slate-600 sm:px-8">
                        {member.country || "\u00A0"}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          </div>

          <p className="mt-4 text-center text-xs text-slate-400">
            Advisory committee details will be updated as officially confirmed.
          </p>

        </div>
      </section>

      {/* ===================================================== */}
      {/* FEATURED SPEAKERS                                     */}
      {/* ===================================================== */}

      <section className="px-5 py-16 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}
          <div className="text-center animate-soft-fade-up">

            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              People
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Speakers
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
              Speaker details and profiles will be published as
              they are officially confirmed.
            </p>

          </div>

          {/* Speaker Groups */}
          <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20">

            {speakerGroups.map((group) => (

              <section key={group.title}>

                <h3 className="mb-8 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
                  {group.title}
                </h3>

                <div
                  className={`mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7 ${
                    group.count === 2
                      ? "max-w-3xl lg:grid-cols-2"
                      : "max-w-6xl lg:grid-cols-4"
                  }`}
                >

                  {Array.from(
                    { length: group.count },
                    (_, index) => (
                      <SpeakerCard
                        key={`${group.title}-${index}`}
                      />
                    )
                  )}

                </div>

              </section>

            ))}

          </div>
        </div>
      </section>

      {/* ===================================================== */}
      {/* INDUSTRY PARTICIPANTS                                 */}
      {/* ===================================================== */}

      <section className="bg-slate-100 px-5 py-16 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-5xl text-center">

          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            People
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Industry Participants
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500 sm:text-lg">
            Industrial and corporate leaders joining
            IEM-PESYS.
          </p>

          {/* Coming Soon Box */}
          <div className="mx-auto mt-12 flex min-h-[180px] max-w-2xl items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white px-8 py-10 shadow-sm hover-soft-card">

            <div>
              <p className="text-2xl font-semibold text-slate-900">
                Coming Soon...
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Industry participants will be announced shortly.
              </p>
            </div>

          </div>

          {/* Industry Participants Table */}
          <div className="mx-auto mt-12 max-w-4xl">

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">

              <table className="w-full table-fixed border-collapse text-left">

                {/* Table Header */}
                <thead className="bg-gradient-to-r from-green-950 via-green-900 to-emerald-700 text-white">

                  <tr>
                    <th
                      scope="col"
                      className="w-1/2 border-r border-white/20 px-5 py-5 text-sm font-bold tracking-wide sm:px-8 sm:text-lg"
                    >
                      Name
                    </th>

                    <th
                      scope="col"
                      className="w-1/2 px-5 py-5 text-sm font-bold tracking-wide sm:px-8 sm:text-lg"
                    >
                      Affiliation
                    </th>
                  </tr>

                </thead>

                {/* Table Body */}
                <tbody>

                  {industryParticipants.map(
                    (participant, index) => (

                      <tr
                        key={index}
                        className="border-t border-slate-200 transition-colors duration-200 hover:bg-emerald-50"
                      >

                        <td className="break-words border-r border-slate-200 px-5 py-6 text-sm font-semibold text-slate-600 sm:px-8 sm:text-base">
                          {participant.name}
                        </td>

                        <td className="break-words px-5 py-6 text-sm font-medium text-slate-500 sm:px-8 sm:text-base">
                          {participant.affiliation}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}
