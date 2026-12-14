import { ACTIVITY_YEAR, CAPTURED_ON, activityStats, activityWeeks } from "@/lib/github-activity";
import SectionTitle from "@/components/SectionTitle";

const LEVEL_CLASSES = [
  "bg-white/[0.06]",
  "bg-emerald-900",
  "bg-emerald-700",
  "bg-emerald-500",
  "bg-emerald-300",
] as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(iso: string, withYear = false) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}${withYear ? ` ${y}` : ""}`;
}

// Label a column when it holds the 1st of a month.
const monthLabels = activityWeeks.map((week) => {
  const first = week.find((d) => d && d.date.endsWith("-01"));
  return first ? MONTHS[Number(first.date.slice(5, 7)) - 1] : "";
});

export default function GitHubActivity() {
  const { total, activeDays, activeWeeks, elapsedWeeks, busiestMonth, busiestMonthCount } = activityStats;
  const stats = [
    { value: String(activeDays), label: "active days" },
    { value: `${activeWeeks} / ${elapsedWeeks}`, label: "weeks with commits so far" },
    { value: busiestMonthCount.toLocaleString("en-US"), label: `in ${MONTHS[Number(busiestMonth.slice(5, 7)) - 1]}, my busiest month` },
  ];

  return (
    <section id="activity" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <SectionTitle
        eyebrow="Activity"
        title={`${total.toLocaleString("en-US")} contributions in ${ACTIVITY_YEAR}`}
        subtitle="My GitHub contribution graph for this year. Most of the work is in private client repositories, so the code itself isn't public."
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card rounded-2xl p-5">
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="mt-1 text-sm text-slate-400">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card rounded-2xl p-6">
        <div className="overflow-x-auto pb-2">
          <div className="mx-auto w-max">
            <div className="ml-10 flex gap-1 text-xs text-slate-500" aria-hidden="true">
              {monthLabels.map((label, i) => (
                <span key={i} className="w-[14px] overflow-visible whitespace-nowrap">{label}</span>
              ))}
            </div>
            <div className="mt-2 flex gap-1">
              <div className="mr-1 grid w-8 grid-rows-7 gap-1 text-xs leading-[14px] text-slate-500" aria-hidden="true">
                {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </div>
              <div
                role="img"
                aria-label={`GitHub contribution graph for ${ACTIVITY_YEAR}: ${total} contributions on ${activeDays} days`}
                className="flex gap-1"
              >
                {activityWeeks.map((week, wi) => (
                  <div key={wi} className="grid grid-rows-7 gap-1">
                    {week.map((day, di) =>
                      day ? (
                        <span
                          key={day.date}
                          title={`${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date, true)}`}
                          className={`h-[14px] w-[14px] rounded-[3px] ${LEVEL_CLASSES[day.level]}`}
                        />
                      ) : (
                        <span key={`pad-${wi}-${di}`} className="h-[14px] w-[14px]" />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>Data from GitHub, as of {formatDate(CAPTURED_ON, true)}.</span>
          <span className="flex items-center gap-1.5" aria-hidden="true">
            Less
            {LEVEL_CLASSES.map((c) => (
              <span key={c} className={`h-[11px] w-[11px] rounded-[2px] ${c}`} />
            ))}
            More
          </span>
        </div>
      </div>
    </section>
  );
}
