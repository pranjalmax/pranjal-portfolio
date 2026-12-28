import report from "../assets/intentbench-replay.png";

type IntentBenchCardProps = {
  expanded: boolean;
  onToggle: () => void;
  repository: string;
};

function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12 12 4M4 4h8v8" />
    </svg>
  );
}
export default function IntentBenchCard({
  expanded,
  onToggle,
  repository,
}: IntentBenchCardProps) {
  return (
    <article
      aria-labelledby="intentbench-title"
      className={`relative md:grid md:grid-cols-2 md:gap-x-6 md:p-5 rounded-2xl border border-sky-700/70 bg-white/5 p-3 shadow-[0_10px_32px_rgba(15,23,42,0.9)] backdrop-blur-md transition-all duration-300 hover:border-sky-400/80 motion-safe:hover:-translate-y-1 ${expanded ? "ring-1 ring-sky-400/80" : ""}`}
    >
      <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.14em] text-sky-300">
        <span>AI verification</span>
        <span className="border-l border-slate-600 pl-3 text-emerald-300">
          Read-only REPLAY
        </span>
      </div>
      <h3
        id="intentbench-title"
        className="mt-1 mb-2 text-base md:text-lg font-semibold text-slate-50"
      >
        IntentBench — Evidence-Backed AI Code Verification
      </h3>
      <img
        src={report}
        width={978}
        height={342}
        loading="lazy"
        alt="Saved IntentBench report linking requirement R1 to one proof obligation and two evidence records."
        className="mb-3 w-full rounded-lg md:col-start-2 md:row-start-1 md:row-span-5 md:self-center md:mb-0"
      />
      <p className="text-xs leading-relaxed text-slate-200">
        Code can pass every test and still miss a requirement. IntentBench
        checks each requirement and shows the evidence behind its verdict.
      </p>
      <p id="intentbench-mode" className="mt-1 text-[11px] text-slate-300">
        Explore recorded reviews here. AI verification runs only in the local
        app.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <a
          href="https://pranjalmax.github.io/IntentBench/"
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby="intentbench-mode"
          className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sky-300 px-4 py-2.5 text-slate-950 transition hover:bg-sky-200 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Live Demo <ExternalArrow />
        </a>
        <a
          href={repository}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-sky-500/60 bg-sky-500/10 px-3 py-2.5 text-sky-200 transition hover:bg-sky-500/25 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          GitHub Repository <ExternalArrow />
        </a>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="intentbench-details"
          onClick={onToggle}
          className="min-h-11 py-2.5 text-slate-200 after:absolute after:inset-0 after:rounded-2xl hover:text-sky-300 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          {expanded ? "Hide details −" : "How it works +"}
        </button>
      </div>
      <div
        id="intentbench-details"
        hidden={!expanded}
        className="md:col-span-2 mt-3 space-y-2 border-t border-slate-700 pt-3 text-xs leading-relaxed text-slate-300"
      >
        <p>
          Each requirement gets a proof obligation defining what would count as
          evidence. Trace the AI reviewer’s steps, compare the two runs and
          download the report. The static replay verifies evidence integrity
          before display.
        </p>
        <p>
          <strong className="text-sky-200">
            Final comparison · 8/12 each.
          </strong>{" "}
          The general reviewer (V0) and the requirement-grounded verifier (A1.1)
          judged the same 12 implementations. A1.1 took 62.5 minutes versus 12.1
          for V0 without improving accuracy.
        </p>
      </div>
    </article>
  );
}
