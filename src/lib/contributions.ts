// GitHub 프로필의 기여 달력. 공개 페이지(github.com/users/<login>/contributions)를 빌드할 때 한 번 읽습니다.
// 토큰이 필요 없고 GitHub 화면과 같은 숫자가 나옵니다. 읽지 못하면 달력 없이 빌드를 이어 갑니다.
export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = {
    date: string;
    count: number;
    level: ContributionLevel;
};

export type Contributions = {
    total: number;
    activeDays: number;
    maxCount: number;
    start: string;
    end: string;
    /** 일요일부터 토요일까지 7칸씩 묶은 주. 기간 밖의 칸은 null입니다. */
    weeks: (ContributionDay | null)[][];
    /** 달이 바뀌는 주의 위치와 이름 */
    months: { week: number; label: string }[];
};

const DAYS_IN_WEEK = 7;
const CELL_PATTERN = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
const TOOLTIP_PATTERN = /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g;

function readAttribute(tag: string, name: string): string | undefined {
    return tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}

function parseDays(html: string): ContributionDay[] {
    const counts = new Map<string, number>();
    for (const [, id, text] of html.matchAll(TOOLTIP_PATTERN)) {
        const count = text.match(/^([\d,]+) contributions? on/)?.[1];
        counts.set(id, count ? Number(count.replaceAll(",", "")) : 0);
    }
    return [...html.matchAll(CELL_PATTERN)].map(([tag, date]) => {
        const level = Math.min(4, Math.max(0, Number(readAttribute(tag, "data-level") ?? 0))) as ContributionLevel;
        return { date, count: counts.get(readAttribute(tag, "id") ?? "") ?? 0, level };
    });
}

function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
    const weeks: (ContributionDay | null)[][] = [];
    let week: (ContributionDay | null)[] = [];
    for (const day of days) {
        const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
        if (week.length === 0) {
            week = Array.from({ length: weekday }, () => null);
        }
        week.push(day);
        if (weekday === DAYS_IN_WEEK - 1) {
            weeks.push(week);
            week = [];
        }
    }
    if (week.length > 0) {
        weeks.push([...week, ...Array.from({ length: DAYS_IN_WEEK - week.length }, () => null)]);
    }
    return weeks;
}

function toMonths(weeks: (ContributionDay | null)[][]): Contributions["months"] {
    const months: Contributions["months"] = [];
    let lastMonth = "";
    weeks.forEach((week, index) => {
        const first = week.find((day) => day !== null);
        const month = first?.date.slice(5, 7);
        if (month && month !== lastMonth) {
            months.push({ week: index, label: `${Number(month)}월` });
            lastMonth = month;
        }
    });
    return months;
}

const loaded = new Map<string, Contributions | null>();

export async function getContributions(login: string): Promise<Contributions | null> {
    if (loaded.has(login)) {
        return loaded.get(login)!;
    }
    let result: Contributions | null = null;
    try {
        const response = await fetch(`https://github.com/users/${encodeURIComponent(login)}/contributions`, {
            headers: { "User-Agent": "sonofe.com-build" },
        });
        if (!response.ok) {
            throw new Error(`응답 ${response.status}`);
        }
        const days = parseDays(await response.text()).sort((left, right) => left.date.localeCompare(right.date));
        if (days.length === 0) {
            throw new Error("달력을 찾지 못했습니다");
        }
        const weeks = toWeeks(days);
        result = {
            total: days.reduce((sum, day) => sum + day.count, 0),
            activeDays: days.filter((day) => day.count > 0).length,
            maxCount: Math.max(...days.map((day) => day.count)),
            start: days[0].date,
            end: days[days.length - 1].date,
            weeks,
            months: toMonths(weeks),
        };
    } catch (error) {
        console.warn(`GitHub 기여 기록을 불러오지 못했습니다: ${error instanceof Error ? error.message : error}`);
    }
    loaded.set(login, result);
    return result;
}
