export type Project = {
    name: string;
    summary: string;
    href: string;
    status: string;
    /** `src/assets/projects/<images>/`의 첫 화면을 목록의 미리보기로 씁니다. 없으면 생략합니다. */
    images?: string;
};

export const projects: Project[] = [
    {
        name: "secretary.ai",
        summary: "누구나 쉽게 쓰는 데스크톱 AI 비서",
        href: "/secretary",
        status: "준비 중",
        images: "secretary",
    },
];
