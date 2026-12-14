// GitHub contribution history for 2026, captured on 14 Dec 2026 from the signed-in
// contribution calendar of github.com/UsamaKaleem322 (private contributions included).
// Saved as static data so the section keeps working after access to that account ends.
// Format: "MMDD:count" for every day with at least one contribution.

export const ACTIVITY_YEAR = 2026;
export const CAPTURED_ON = "2026-12-14";
export const GITHUB_TOTAL = 1343; // total GitHub showed for 2026 on the capture date

const ACTIVE_DAYS_2026 =
  "0112:4 0113:5 0119:4 0121:6 0122:4 0126:2 0127:2 0128:2 0129:2 0130:5 0203:3 0212:1 0213:1 0217:1 0220:3 " +
  "0225:4 0310:2 0312:1 0313:4 0316:1 0317:1 0330:1 0331:1 0403:1 0406:10 0407:3 0408:2 0409:4 0410:14 0413:19 " +
  "0414:6 0415:17 0416:17 0417:8 0420:14 0422:2 0423:2 0424:4 0427:2 0428:4 0429:3 0430:6 0501:8 0504:2 0505:1 " +
  "0506:4 0507:2 0508:4 0511:3 0512:10 0513:2 0514:5 0518:4 0519:3 0520:4 0521:6 0522:2 0525:4 0601:2 0602:5 " +
  "0604:8 0605:4 0610:5 0612:2 0614:2 0615:4 0619:7 0623:9 0624:6 0625:2 0626:1 0627:3 0629:2 0630:2 0701:5 " +
  "0702:10 0703:2 0706:2 0707:6 0708:10 0709:10 0710:2 0715:9 0716:2 0717:2 0720:4 0722:2 0724:2 0727:6 0728:10 " +
  "0729:3 0730:12 0731:9 0803:7 0804:2 0805:6 0806:2 0807:9 0810:8 0811:3 0817:2 0818:1 " +
  "0819:4 0820:4 0821:3 0824:14 0825:8 0826:3 0827:3 0828:16 0831:12 0901:4 0902:9 0903:11 0908:2 0909:3 " +
  "0910:8 0914:8 0915:9 0916:11 0917:11 0918:13 0921:9 0922:7 0923:20 0924:7 0925:13 0928:10 0929:17 0930:21 " +
  "1001:27 1002:10 1005:7 1006:6 1007:6 1008:10 1012:8 1013:5 1014:15 1015:12 1016:16 1019:24 1020:13 1021:23 " +
  "1022:20 1023:12 1026:7 1027:13 1028:15 1029:6 1030:6 1102:17 1103:11 1104:13 1105:14 1106:8 1110:17 1111:8 " +
  "1112:19 1113:15 1116:22 1117:11 1118:13 1119:7 1120:21 1123:15 1124:6 1125:8 1126:6 1127:9 1130:17 1201:16 " +
  "1202:16 1203:14 1204:15 1207:12 1208:2 1209:6 1210:1 1211:8 1214:1";

export type ActivityDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const counts = new Map<string, number>(
  ACTIVE_DAYS_2026.split(" ").map((entry) => {
    const [mmdd, count] = entry.split(":");
    return [`${ACTIVITY_YEAR}-${mmdd.slice(0, 2)}-${mmdd.slice(2, 4)}`, Number(count)];
  }),
);

function levelFor(count: number): ActivityDay["level"] {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 8) return 2;
  if (count <= 15) return 3;
  return 4;
}

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Every day of the year, in order (UTC dates, so the build is timezone-independent). */
export const activityDays: ActivityDay[] = (() => {
  const days: ActivityDay[] = [];
  const day = new Date(Date.UTC(ACTIVITY_YEAR, 0, 1));
  while (day.getUTCFullYear() === ACTIVITY_YEAR) {
    const date = isoDate(day);
    const count = counts.get(date) ?? 0;
    days.push({ date, count, level: levelFor(count) });
    day.setUTCDate(day.getUTCDate() + 1);
  }
  return days;
})();

/** Weeks as columns, Sunday first (like GitHub); null pads days outside the year. */
export const activityWeeks: (ActivityDay | null)[][] = (() => {
  const weeks: (ActivityDay | null)[][] = [];
  let week: (ActivityDay | null)[] = Array(new Date(activityDays[0].date).getUTCDay()).fill(null);
  for (const d of activityDays) {
    week.push(d.date <= CAPTURED_ON ? d : null); // no data after the capture date
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);
  return weeks;
})();

export const activityStats = (() => {
  const total = activityDays.reduce((sum, d) => sum + d.count, 0);
  const activeDays = activityDays.filter((d) => d.count > 0).length;
  const byMonth = new Map<string, number>();
  for (const d of activityDays) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.count);
  const [busiestMonth, busiestMonthCount] = [...byMonth.entries()].sort((a, b) => b[1] - a[1])[0];
  const elapsedWeeks = activityWeeks.filter((w) => w.some((d) => d !== null)).length;
  const activeWeeks = activityWeeks.filter((w) => w.some((d) => d && d.count > 0)).length;
  return { total, activeDays, activeWeeks, elapsedWeeks, busiestMonth, busiestMonthCount };
})();
