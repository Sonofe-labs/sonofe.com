const RELEASES_URL = "https://api.github.com/repos/Sonofe-labs/secretary.ai-releases/releases?per_page=20";

type GitHubRelease = {
    tag_name: string;
    name: string | null;
    body_html?: string | null;
    published_at: string;
    draft: boolean;
    prerelease: boolean;
    assets: { name: string; size: number; browser_download_url: string }[];
};

export type Release = {
    version: string;
    title: string;
    /** GitHub가 마크다운을 안전한 HTML로 바꿔 준 릴리스 글 */
    notesHtml: string;
    publishedAt: Date;
    installer: { url: string; sizeMb: number } | null;
};

function toRelease(release: GitHubRelease): Release {
    const installer = release.assets.find((asset) => asset.name.endsWith(".exe"));
    return {
        version: release.tag_name,
        title: release.name || release.tag_name,
        notesHtml: release.body_html?.trim() ?? "",
        publishedAt: new Date(release.published_at),
        installer: installer
            ? { url: installer.browser_download_url, sizeMb: Math.round(installer.size / 1024 / 1024) }
            : null,
    };
}

let loadedReleases: Release[] | null = null;

export async function getReleases(): Promise<Release[]> {
    if (loadedReleases) {
        return loadedReleases;
    }
    const token = import.meta.env.GITHUB_TOKEN;
    const response = await fetch(RELEASES_URL, {
        headers: {
            Accept: "application/vnd.github.html+json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    });
    if (!response.ok) {
        if (import.meta.env.DEV) {
            console.warn(`릴리스를 불러오지 못했습니다: ${response.status}`);
            return [];
        }
        throw new Error(`릴리스를 불러오지 못했습니다: ${response.status}`);
    }
    const releases = (await response.json()) as GitHubRelease[];
    loadedReleases = releases.filter((release) => !release.draft && !release.prerelease).map(toRelease);
    return loadedReleases;
}
