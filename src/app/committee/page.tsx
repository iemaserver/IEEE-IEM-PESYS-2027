
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type Member = {
  name: string;
  role?: string;
  photo?: string;
};

const committeeSections: {
  title: string;
  members: Member[];
}[] = [
  {
    title: "Advisory Chair",
    members: [
      {
        name: "Prof. Dr. Satyajit Chakrabarti",
        role: "Advisory Chair",
        photo: "/committee/satyajit-chakrabarty1.jpg",
      },
      {
        name: "Prof. Dr. Banani Chakrabarti",
        role: "Advisory Chair",
        photo: "/committee/banani-chakrabarty.jpg",
      },
      {
        name: "Prof. Dr. Rajashree Paul",
        role: "Advisory Chair",
        photo: "/committee/rajashree-paul.jpg",
      },

    ],
  },

  {
    title: "General Chair",
    members: [
      {
  name: "Prof. Dr. Sivaneasan Bala Krishnan",
  role: "General Chair",
  photo: "/committee/sivaneasan-bala-krishnan.jpg",
},
      {
        name: "Dr. Lai Kai Xian",
        role: "General Chair",
        photo: "/committee/lai-kai-xian.jpg",
      },
    ],
  },

  {
    title: "General Co-Chair",
    members: [
      {
        name: "Prof. Dr. Subhajit Kar",
        role: "General Co-Chair",
        photo: "/committee/Dr-subhajit-kar.jpg",
      },
    ],
  },

  {
    title: "Technical Program Chair",
    members: [
      {
        name: "Prof. Dr. Sourav Das",
        role: "TPC Chair",
        photo: "/committee/sourav-das.jpg",
      },
      {
        name: "Prof. Dr. Unmesha Ray",
        role: "TPC Chair",
        photo: "/committee/unmesha-ray_chaudhury.jpeg",
      },
      {
        name: "Prof. Dr. Deepro Sen",
        role: "TPC Chair",
        photo: "/committee/Prof-Deepro-Sen.jpeg",
      },
      {
        name: "Prof. Dr. Sivaneasan Bala Krishnan",
        role: "TPC Chair",
        photo: "/committee/sivaneasan-bala-krishnan.jpg",
      },
    ],
  },

  {
    title: "Finance Chair",
    members: [
      {
        name: "Prof. Somnath Hazra",
        role: "Finance Chair",
        photo: "/committee/Prof-Somnath-Hazra.jpg",
      },
      {
        name: "Prof. Dr. Deepro Sen",
        role: "Finance Chair",
        photo: "/committee/Prof-Deepro-Sen.jpeg",
      },
      {
        name: "Prof. Dr. unmesha Ray",
        role: "Finance Chair",
        photo: "/committee/unmesha-ray_chaudhury.jpeg",
      },
    ],
  },

  {
    title: "Registration Chair",
    members: [
      {
        name: "Prof. Dr. Sayak Mondal",
        role: "Registration Chair",
        photo: "/committee/sayak-mondal.jpg",
      },
      {
        name: "Prof. Dr. Debashis Jana",
        role: "Registration Chair",
        photo: "/committee/Prof-Debashis Jana.jpg",
      },
    ],
  },

  {
    title: "Publicity Chair",
    members: [
      {
        name: "Prof. Dr. Dhivya Sampath Kumar",
        role: "Publicity Chair",
        photo: "/committee/Dhivya-Sampath-Kumar.jpg",
      },
      {
        name: "Prof. Dr. Sourav Das",
        role: "Publicity Chair",
        photo: "/committee/sourav-das.jpg",
      },
    ],
  },

  {
    title: "Local Arrangement Chair",
    members: [
      {
        name: "Dr. Muhammad M. Roomi",
        role: "Local Arrangement Chair",
        photo: "/committee/Dr-Muhammad-M-Roomi.jpg",
      },
    ],
  },

  {
    title: "Publication Chair",
    members: [
      {
        name: "Prof. Dr. Unmesha Ray",
        role: "Publication Chair",
        photo: "/committee/unmesha-ray_chaudhury.jpeg",
      },
      {
        // Confirm the complete surname before final publication.
        name: "Prof. Dr. Muhammad Ramadan Saifuddin",
        role: "Publication Chair",
        photo: "/committee/Muhammad-Ramadan-Saifuddin.jpeg",
      },
      {
        name: "Dr. Jiaxin Dong",
        role: "Publication Chair",
        photo: "/committee/Jiaxin Dong.jpeg",
      },
    ],
  },

  {
    title: "Industry & Technical Chair",
    members: [
      {
        name: "Prof. Dr. Debasis Chatterjee",
        role: "Industry Chair",
        photo: "/committee/debasis-chatterjee.jpg",
      },
      {
        name: "Prof. Dr. Anurag Sharma",
        role: "Technical Chair",
        photo: "/committee/Anurag-Sharma.jpeg",
      },
    ],
  },

  {
    title: "Website Chair",
    members: [
      {
        name: "Abhik Biswas",
        role: "Web Chair",
        photo: "/committee/abhik-biswas.jpg",
      },
      {
        name: "Prof. Dr. Deepro Sen",
        role: "Web Committee",
        photo: "/committee/Prof-Deepro-Sen.jpeg",
      },
    ],
  },
];

function getInitials(name: string) {
  if (name === "To Be Announced") {
    return "TBA";
  }

  return name
    .replace(/\b(Prof|Dr)\.?\s*/g, "")
    .replace(/\./g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

function getGridClass(memberCount: number) {
  if (memberCount === 1) {
    return "mx-auto grid w-full max-w-md grid-cols-1";
  }

  if (memberCount === 2) {
    return "mx-auto grid w-full max-w-4xl grid-cols-1 gap-9 sm:grid-cols-2";
  }

  if (memberCount === 3) {
    return "mx-auto grid w-full max-w-5xl grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3";
  }

  return "mx-auto grid w-full max-w-6xl grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4";
}

function MemberCard({ member }: { member: Member }) {
  const isTBA = member.name === "To Be Announced";

  return (
    <article
      className="group relative isolate flex h-full min-h-[295px] flex-col items-center overflow-hidden rounded-[30px] border border-emerald-200 bg-gradient-to-br from-white via-emerald-50 to-teal-100 px-6 py-9 text-center shadow-[0_9px_0_#a7f3d0,0_22px_40px_rgba(6,95,70,0.16)] transform-gpu transition-all duration-500 ease-out hover:-translate-y-3 hover:rotate-[-0.4deg] hover:border-emerald-400 hover:shadow-[0_15px_0_#6ee7b7,0_32px_52px_rgba(6,95,70,0.23)] active:translate-y-1 active:rotate-0 active:shadow-[0_3px_0_#a7f3d0,0_9px_20px_rgba(6,95,70,0.15)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      {/* Decorative glass highlight. Does not block clicks or selection. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-300/20 blur-3xl transition-colors duration-500 group-hover:bg-emerald-300/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-14 h-40 w-40 rounded-full bg-teal-300/20 blur-3xl"
      />

      {/* Raised circular portrait */}
      <div className="relative z-10 mx-auto h-32 w-32 shrink-0 overflow-hidden rounded-full border-[5px] border-white bg-slate-100 shadow-[0_6px_0_#a7f3d0,0_12px_20px_rgba(6,95,70,0.16)] ring-2 ring-emerald-200/80 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_9px_0_#6ee7b7,0_18px_26px_rgba(6,95,70,0.22)] motion-reduce:transform-none motion-reduce:transition-none">
        {member.photo && !isTBA ? (
          <img
            src={member.photo}
            alt={member.name}
            className="h-full w-full bg-slate-100 object-contain p-1 transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-50 to-green-100">
            <span className="text-2xl font-bold text-emerald-700">
              {getInitials(member.name)}
            </span>
          </div>
        )}
      </div>

      {/* Member details */}
      <div className="relative z-10 mt-7 flex flex-1 flex-col items-center">
        <h3
          className={`text-lg font-bold leading-snug ${
            isTBA ? "text-slate-500" : "text-green-900"
          }`}
        >
          {member.name}
        </h3>

        {!isTBA && (
          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-emerald-400 to-green-700 shadow-[0_2px_8px_rgba(5,150,105,0.22)] transition-all duration-500 group-hover:w-20" />
        )}

        <p
          className={`mt-3 text-sm font-medium ${
            isTBA ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {member.role}
        </p>
      </div>
    </article>
  );
}

export default function CommitteePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-emerald-700 px-6 py-24 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative mx-auto max-w-5xl text-center animate-soft-fade-up">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-200">
             IEM-PESYS
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Conference Committee
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-green-100">
            The organizing, technical and supporting committee of
            IEM-PESYS.
          </p>
        </div>
      </section>

      {/* Committee */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-600">
              Committee Members
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-slate-900">
              Organizing &amp; Technical Committee
            </h2>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-emerald-600" />
          </div>

          {/* All committee sections share the floating 3D emerald card style */}
          <div className="space-y-10">
            {committeeSections.map((section) => (
              <section
                key={section.title}
                className="relative rounded-[32px] border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50/50 px-7 pb-12 pt-8 shadow-[0_5px_0_#ecfdf5,0_15px_35px_rgba(15,118,110,0.07)] transition-all duration-500 hover:border-emerald-200 hover:shadow-[0_7px_0_#d1fae5,0_20px_40px_rgba(15,118,110,0.10)] sm:px-9 sm:pb-14 sm:pt-9 motion-reduce:transition-none"
              >
                {/* Committee Title */}
                <div className="mb-8 flex items-center gap-4">
                  <div className="h-9 w-1.5 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-700 shadow-[0_3px_7px_rgba(5,150,105,0.22)]" />

                  <h3 className="text-2xl font-bold text-slate-900">
                    {section.title}
                  </h3>
                </div>

                {/* Empty Section */}
                {section.members.length === 0 ? (
                  <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
                    <p className="font-semibold text-slate-500">
                      To Be Announced
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Details will be updated soon.
                    </p>
                  </div>
                ) : (
                  <div className={getGridClass(section.members.length)}>
                    {section.members.map((member, index) => (
                      <MemberCard
                        key={`${section.title}-${member.name}-${index}`}
                        member={member}
                      />
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
