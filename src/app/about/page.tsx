import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, Wrap, CtaBand } from "@/components/ui";
import { company, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vexora Developers & Consulting Private Limited, a software studio in Khairahani, Chitwan, Nepal, founded by CA Shailesh Dallakoti and Aadarsha Khanal.",
};

const rules = [
  {
    n: "01",
    title: "Write it down first",
    body: "Scope, price and dates on paper before any money moves. If it is not written down, it is not agreed, and that protects you more than it protects us.",
  },
  {
    n: "02",
    title: "Show work weekly",
    body: "A link you can click, every week, from week one. Long silences are where projects quietly go wrong.",
  },
  {
    n: "03",
    title: "You own everything",
    body: "Repositories, domains, hosting and store accounts in your name from day one. No hostage-taking, ever, even on a bad breakup.",
  },
  {
    n: "04",
    title: "Say no when it is right",
    body: "If an existing product solves your problem, we will name it and help you set it up. Turning down work we should not take is how we intend to still be here in ten years.",
  },
];

const details: [string, string][] = [
  ["Legal name", company.legalName],
  ["Trading as", company.shortName],
  ["Reg. No.", company.regNo],
  ["Registered office", company.address],
];

export default function AboutPage() {
  return (
    <>
      <div className="relative overflow-hidden pt-14 lg:pt-[92px]">
        <div className="vx-glow left-[8%] top-[-300px] h-[620px] w-[880px]" />
        <Wrap className="vx-hero relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-20">
          <div className="flex flex-col gap-5">
            <Eyebrow>About Vexora</Eyebrow>
            <h1 className="text-[36px] leading-[1.06] lg:text-[58px] lg:leading-[1.04]">
              A small studio that would rather be trusted than impressive.
            </h1>
            <p className="text-pretty text-base leading-relaxed text-muted lg:text-[17px] lg:leading-[1.7]">
              {company.legalName} is a software studio working across three disciplines
              that rarely sit together: business workflow applications, distribution
              systems and real&#8209;time games. We also consult for businesses trying
              to decide what to build in the first place.
            </p>
            <p className="text-pretty text-base leading-relaxed text-muted lg:text-[17px] lg:leading-[1.7]">
              We started Vexora because we kept meeting businesses who had been sold
              software that did not fit them, by people who were never going to be around
              when it broke. The remedy is not clever technology. It is writing things
              down, showing work every week, and handing over everything at the end.
            </p>
          </div>

          <div className="vx-card flex flex-col gap-3.5 rounded-2xl border border-border bg-surface p-6 lg:p-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
              Company details
            </span>
            <div className="flex flex-col">
              {details.map(([k, v], i) => (
                <div
                  key={k}
                  className={`flex justify-between gap-5 py-3.5 ${
                    i === details.length - 1 ? "" : "border-b border-separator"
                  }`}
                >
                  <span className="shrink-0 text-sm text-faint">{k}</span>
                  <span className="text-right text-sm leading-relaxed">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Wrap>
      </div>

      <Wrap className="pt-16 lg:pt-[104px]">
        <div className="flex max-w-[720px] flex-col gap-4">
          <Eyebrow>How we operate</Eyebrow>
          <h2 className="text-[30px] lg:text-[44px]">Four rules we hold ourselves to.</h2>
          <p className="text-base leading-relaxed text-muted lg:text-[17px]">
            These are not values on a wall. They are the things a client can hold us to,
            and complain about if we miss.
          </p>
        </div>
        <div data-reveal="stagger" className="mt-8 grid gap-5 lg:mt-11 lg:grid-cols-4">
          {rules.map((r) => (
            <div key={r.n} className="vx-card flex flex-col gap-3 rounded-2xl border border-border bg-surface p-6 lg:p-7">
              <span className="font-display text-sm font-semibold tracking-[0.1em] text-accent">
                {r.n}
              </span>
              <h3 className="text-[21px]">{r.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{r.body}</p>
            </div>
          ))}
        </div>
      </Wrap>

      <Wrap className="pt-16 lg:pt-[104px]">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-[640px] flex-col gap-4">
            <Eyebrow>The team</Eyebrow>
            <h2 className="text-[30px] lg:text-[44px]">Who you will actually be working with.</h2>
          </div>
          <p className="max-w-[340px] text-sm leading-relaxed text-muted">
            Small on purpose. You will know everyone who touches your project by name, and
            you can reach any of them directly.
          </p>
        </div>
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-border bg-surface px-4 pb-10 pt-10 lg:mt-10 lg:px-10 lg:pb-14 lg:pt-14">
          <div className="vx-glow left-1/2 top-[-260px] h-[480px] w-[760px] -translate-x-1/2 opacity-60" />
          <div className="relative mx-auto max-w-[880px]">
            <div data-reveal="stagger" className="grid grid-cols-2">
              {team.map((p) => (
                <article key={p.name} className="flex flex-col items-center px-2 text-center lg:px-8">
                  <div className="relative size-[132px] overflow-hidden rounded-full bg-accent shadow-[0_0_0_6px_rgba(124,216,0,0.12),0_24px_60px_-24px_rgba(124,216,0,0.55)] sm:size-[180px] lg:size-[232px]">
                    <Image
                      src={p.photo}
                      alt={`${p.name}, ${p.role} at ${company.shortName}`}
                      width={p.width}
                      height={p.height}
                      style={{ width: p.frame.width, height: "auto", left: p.frame.left, top: p.frame.top }}
                      className="absolute max-w-none"
                    />
                  </div>
                  <h3 className="mt-5 flex min-h-[2.5em] items-center text-[17px] leading-tight sm:min-h-0 sm:text-[21px] lg:mt-7 lg:text-[26px]">
                    {p.name}
                  </h3>
                  <span className="mt-1.5 flex min-h-[2.6em] items-center font-mono text-[9.5px] font-medium uppercase leading-snug tracking-[0.1em] text-accent sm:min-h-0 sm:text-xs lg:text-[13px]">
                    {p.credential}
                  </span>
                  <span className="mt-2.5 whitespace-nowrap rounded-md bg-accent px-2 py-1 text-[10.5px] sm:px-2.5 font-semibold text-accent-foreground sm:text-xs lg:px-3 lg:text-[13px]">
                    {p.role}
                  </span>
                  <p className="mt-4 hidden max-w-[340px] text-pretty text-sm leading-relaxed text-muted sm:block">
                    {p.bio}
                  </p>
                </article>
              ))}
            </div>

            {/* Brace joining both founders to the company, as in the brand graphic. */}
            <svg
              viewBox="0 0 400 64"
              preserveAspectRatio="none"
              aria-hidden
              className="mt-6 h-12 w-full text-white/25 lg:mt-8 lg:h-16"
              fill="none"
            >
              <path
                d="M100 0 V14 Q100 34 130 34 H185 Q200 34 200 48 V64 M300 0 V14 Q300 34 270 34 H215 Q200 34 200 48"
                stroke="currentColor"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="mx-auto flex w-fit items-center gap-3 rounded-xl border border-border bg-background px-5 py-3.5 lg:px-7 lg:py-4">
              <Image src="/vexora-mark.png" alt="" width={340} height={360} className="h-6 w-auto lg:h-7" />
              <Image src="/vexora-wordmark.png" alt="Vexora" width={1012} height={128} className="h-[15px] w-auto lg:h-[18px]" />
            </div>

            {/* On phones the bios move under the chart so the circles stay side by side. */}
            <div className="mt-8 flex flex-col gap-5 sm:hidden">
              {team.map((p) => (
                <div key={p.name} className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium">{p.name}</span>
                  <p className="text-sm leading-relaxed text-muted">{p.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-white/[0.14] bg-background-secondary p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-7">
          <div className="flex flex-col gap-2">
            <h3 className="text-[21px]">Hiring soon</h3>
            <p className="max-w-[620px] text-sm leading-relaxed text-muted">
              We are a small team on purpose, but we grow with the work. If you build
              carefully and write plainly, write to us.
            </p>
          </div>
          <a href={company.emailHref} className="shrink-0 text-sm text-accent hover:brightness-110">
            {company.email}
          </a>
        </div>
      </Wrap>

      <CtaBand
        title="Tell us what you need built."
        body="One message, a 45-minute call, and a written answer on scope, price and timeline. No pitch deck, no pressure."
      />
    </>
  );
}
