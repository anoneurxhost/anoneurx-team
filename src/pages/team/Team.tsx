import { useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import SEO from "@/components/SEO";
import { EmailButton, Mark, ProfileStyles } from "@/components/team/ProfileKit";
import { teamPortfolios, type TeamPortfolio } from "@/data/teamPortfolios";

const CEO_SLUG = "muhammadqasim";
/** From this many people on, the page has search, department filters and smaller cards. */
const BIG_TEAM = 9;

/** Tile and letter colours, for people without a photo. */
const TILES = [
  ["#dccbfb", "#6a23d9"],
  ["#21143f", "#a97bf5"],
  ["#6a23d9", "#e6d8ff"],
  ["#c5b4e6", "#21143f"],
];

// The founder first, then everyone else by name.
const members = Object.values(teamPortfolios).sort(
  (a, b) => Number(b.slug === CEO_SLUG) - Number(a.slug === CEO_SLUG) || a.name.localeCompare(b.name),
);
const departments = [...new Set(members.map((m) => m.department))].filter(Boolean).sort((a, b) => a.localeCompare(b));
const big = members.length >= BIG_TEAM;

const matches = (m: TeamPortfolio, query: string) => {
  const text = [m.name, m.title, m.department, m.location, ...m.skills.core, ...m.skills.languages, ...m.skills.frameworks, ...m.projects.map((p) => p.title)]
    .join(" ")
    .toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word));
};

const Card = ({ member, index }: { member: TeamPortfolio; index: number }) => {
  const [tile, letter] = TILES[index % TILES.length];
  const ceo = member.slug === CEO_SLUG;
  return (
    <Link to={ceo ? "/ceo" : `/people/${member.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg [container-type:inline-size]" style={{ background: member.photo ? "#fff" : tile }} aria-hidden="true">
        {member.photo ? (
          <img
            src={member.photo}
            alt=""
            loading={index < 8 ? "eager" : "lazy"}
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${ceo ? "object-contain object-bottom" : "object-cover"}`}
          />
        ) : (
          <span
            className="absolute -bottom-[1.5cqw] left-[7cqw] block text-[118cqw] font-semibold leading-[0.74] tracking-[-0.06em] transition-transform duration-500 ease-out group-hover:-translate-y-[5cqw]"
            style={{ color: letter }}
          >
            {member.name.charAt(0)}
          </span>
        )}
      </div>
      <h3 className={`mt-4 font-semibold leading-tight tracking-[-0.02em] underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 group-hover:decoration-[#6a23d9] ${big ? "text-lg" : "text-xl sm:text-2xl"}`}>{member.name}</h3>
      <p className={`mt-1 leading-snug text-[#5c5175] ${big ? "text-[15px]" : "text-[15px] sm:text-[17px]"}`}>{ceo ? "Founder & CEO" : member.title}</p>
    </Link>
  );
};

/** The last card. It opens the careers site. */
const JoinCard = () => (
  <Link to="/careers" className="group block">
    <div className="flex aspect-[4/5] flex-col justify-between rounded-lg border-2 border-dashed border-[#b9a3e3] p-5 transition-colors duration-200 group-hover:border-[#6a23d9] group-hover:bg-[#eae2f9]">
      <ArrowUpRight className="h-8 w-8 self-end text-[#6a23d9] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
      <span className={`font-semibold leading-[1.05] tracking-[-0.03em] ${big ? "text-2xl" : "text-2xl sm:text-3xl"}`}>Your name here?</span>
    </div>
    <p className={`mt-4 font-semibold leading-tight tracking-[-0.02em] ${big ? "text-lg" : "text-xl sm:text-2xl"}`}>Join the team</p>
    <p className={`mt-1 leading-snug text-[#5c5175] ${big ? "text-[15px]" : "text-[15px] sm:text-[17px]"}`}>Roles and internships</p>
  </Link>
);

const Team = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const wanted = params.get("department");
  const department = big && wanted && departments.includes(wanted) ? wanted : null;
  const text = query.trim();
  const filtering = !!department || !!text;
  const shown = members.filter((m) => (!department || m.department === department) && (!text || matches(m, text)));

  const pick = (d: string | null) => setParams(d ? { department: d } : {}, { replace: true });
  const clear = () => {
    setQuery("");
    pick(null);
  };

  return (
    <PageTransition>
      <SEO title="Team" description="Meet the team behind Anoneurx, and see how to join." path="/people" />
      <ProfileStyles />
      <div className="profile-page min-h-screen bg-[#f4f1fa] text-[#21143f]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <nav aria-label="Site" className="flex items-center justify-between py-6 text-[15px] font-medium sm:py-8">
            <Link to="/" className="inline-flex items-center gap-2.5 font-semibold"><Mark className="h-9 mix-blend-multiply" />Anoneurx</Link>
            <Link to="/careers" className="py-2 underline decoration-[#b9a3e3] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#6a23d9]">Join us</Link>
          </nav>

          <header className="grid items-end gap-x-16 gap-y-6 pb-12 pt-8 sm:pt-12 lg:grid-cols-[auto_1fr] lg:pb-16">
            <h1 className="-ml-[0.04em] text-[clamp(5rem,17vw,13rem)] font-semibold leading-[0.85] tracking-[-0.06em]">Team</h1>
            <p className="max-w-[30ch] text-xl leading-relaxed text-[#4d4366] sm:text-2xl sm:leading-relaxed lg:justify-self-end">
              The people who build Anoneurx, and what each of them works on.
            </p>
          </header>

          <main className="pb-24 lg:pb-32">
            <h2 className="sr-only">Team members</h2>
            {big && (
              <div className="mb-10 flex flex-col gap-5 border-t border-[#d8cfe9] pt-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
                <div role="group" aria-label="Filter by department" className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
                  {[null, ...departments].map((d) => (
                    <button
                      key={d ?? "all"}
                      type="button"
                      aria-pressed={department === d}
                      onClick={() => pick(d)}
                      className={`h-11 shrink-0 rounded-full px-4 text-[15px] font-medium transition-colors ${department === d ? "bg-[#21143f] text-white" : "bg-[#e6dcf7] hover:bg-[#d8c8f3]"}`}
                    >
                      {d ?? "Everyone"}
                    </button>
                  ))}
                </div>
                <label className="relative block shrink-0 lg:w-80">
                  <span className="sr-only">Search the team</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#5c5175]" aria-hidden="true" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Name, role or skill"
                    autoComplete="off"
                    className="h-[52px] w-full rounded-full border border-[#b9a3e3] bg-white pl-11 pr-12 text-base text-[#21143f] placeholder:text-[#6b6085]"
                  />
                  {query && (
                    <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-1.5 top-1.5 grid h-10 w-10 place-items-center rounded-full hover:bg-[#eae2f9]">
                      <X className="h-[18px] w-[18px]" />
                    </button>
                  )}
                </label>
              </div>
            )}
            <p role="status" className={filtering ? "mb-6 text-[15px] text-[#5c5175]" : "sr-only"}>
              {filtering && shown.length > 0 && `${shown.length} of ${members.length} people`}
            </p>
            {shown.length > 0 ? (
              <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 ${big ? "xl:grid-cols-5" : ""}`}>
                {shown.map((m) => <li key={m.slug}><Card member={m} index={members.indexOf(m)} /></li>)}
                {!filtering && <li><JoinCard /></li>}
              </ul>
            ) : (
              <div className="py-16">
                <p className="text-2xl font-semibold tracking-[-0.02em]">Nobody matches that search.</p>
                <button type="button" onClick={clear} className="mt-5 h-11 rounded-full bg-[#21143f] px-5 text-[15px] font-medium text-white hover:bg-[#35235f]">Show everyone</button>
              </div>
            )}
          </main>
        </div>

        <footer className="bg-[#e2d5fa]">
          <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-9 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-20">
            <div>
              <p className="max-w-[20ch] text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[2.75rem]">Want to build something with us?</p>
              <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-[#4d4366]">
                Write to us, <a href="https://github.com/anoneurx" target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">contribute code</a>, or <Link to="/collaboration" className="font-medium underline underline-offset-4">propose a collaboration</Link>.
              </p>
            </div>
            <EmailButton email="connect@anoneurx.com" />
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default Team;
