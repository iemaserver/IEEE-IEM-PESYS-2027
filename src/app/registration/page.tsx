import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Categories match the conference Attendees table.
// Fee amounts are deliberately not shown until officially announced.
const attendeeCategories = [
  "IEEE PES Society Member",
  "IEEE Member",
  "Non-Member",
  "IEEE PES Student Member",
  "IEEE Student Member",
  "Student Non-Member",
  "Industry Participants",
];

export default function RegistrationPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* ========================================================= */}
      {/* HERO                                                       */}
      {/* ========================================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(110,231,183,0.18),transparent_35%)]" />

        <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-green-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center md:py-24">
          <div className="mx-auto inline-flex rounded-full border border-emerald-300/40 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-100 backdrop-blur">
            Conference Registration
          </div>

          <h1 className="mt-6 text-5xl font-black tracking-tight text-white md:text-6xl">
            Registration
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-emerald-50/90">
            Explore registration information for IEM-PESYS 2027.
            Registration fees and procedures will be announced by the organizers.
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* IMPORTANT DATES                                           */}
      {/* ========================================================= */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <div className="mb-4 inline-flex rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Timeline
            </div>

            <h2 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              Registration Dates
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Official registration dates will be announced by the conference
              organizers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
                Abstract Acceptance
              </p>

              <h3 className="mt-3 text-2xl font-black text-slate-900">
                Coming Soon
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Notification date will be published with the official
                conference schedule.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
                Early Bird Registration
              </p>

              <h3 className="mt-3 text-2xl font-black text-slate-900">
                Coming Soon
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                The early bird deadline will be announced by the organizing
                committee.
              </p>
            </div>

            <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
                Conference
              </p>

              <h3 className="mt-3 text-2xl font-black text-slate-900">
                21st - 23rd June, 2027
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                IEM-PESYS will be held in Singapore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* ATTENDEES — SINGLE TABLE (MATCHES THE HOME PAGE)           */}
      {/* ========================================================= */}
      <section id="registration-categories" className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
            <div className="px-6 py-7 text-center sm:py-9">
              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Attendees
              </h2>
              <p className="mt-2 text-base text-slate-500 sm:text-lg">
                Registration categories and fees will be announced soon.
              </p>
            </div>

            {/* A single table instead of the previous National / International tables. */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[31%]" />
                  <col className="w-[23%]" />
                  <col className="w-[23%]" />
                  <col className="w-[23%]" />
                </colgroup>
                <thead className="bg-emerald-900 text-white">
                  <tr>
                    <th scope="col" className="px-6 py-5 text-sm font-bold sm:px-9">
                      Category
                    </th>
                    <th scope="col" className="px-5 py-5 text-sm font-bold sm:px-7">
                      Early Bird
                    </th>
                    <th scope="col" className="px-5 py-5 text-sm font-bold sm:px-7">
                      After Deadline
                    </th>
                    <th scope="col" className="px-5 py-5 text-sm font-bold sm:px-7">
                      On Spot
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {attendeeCategories.map((category) => (
                    <tr key={category} className="border-b border-slate-200 last:border-b-0">
                      <th scope="row" className="px-6 py-5 text-sm font-bold text-slate-800 sm:px-9 sm:py-6">
                        {category}
                      </th>
                      <td className="px-5 py-5 text-sm font-bold text-emerald-700 sm:px-7 sm:py-6">
                        Coming Soon
                      </td>
                      <td className="px-5 py-5 text-sm font-semibold text-slate-600 sm:px-7 sm:py-6">
                        Coming Soon
                      </td>
                      <td className="px-5 py-5 text-sm font-semibold text-slate-600 sm:px-7 sm:py-6">
                        Coming Soon
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-7 py-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-9">
            <h3 className="text-base font-bold text-slate-800">
              Accompanying Person
            </h3>
            <p className="font-bold text-emerald-700">Coming Soon</p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* PAYMENT INFORMATION — NO ACTIVE PAYMENT OR FORM YET        */}
      {/* ========================================================= */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center md:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 font-black text-emerald-700">
              ₹
            </div>
            <h2 className="mt-5 text-3xl font-black text-slate-900">
              Registration &amp; Payment Information
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Registration fees, payment instructions and the official
              registration process will be announced by the conference organizers.
              Online registration and payment are not available on this page yet.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
