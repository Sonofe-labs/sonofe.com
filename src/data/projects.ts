export type Project = {
    name: string;
    summary: string;
    /** 페이지 주소. 없으면 카드를 눌러도 이동하지 않습니다(준비 중인 프로젝트). */
    href?: string;
    /** 목록 카드에 붙는 상태 표시. 없으면 표시하지 않습니다. */
    status?: string;
    /** `src/assets/projects/<images>/`의 첫 화면을 목록의 미리보기로 씁니다. 없으면 생략합니다. */
    images?: string;
};

export const projects: Project[] = [
    {
        name: "secretary.ai",
        summary: "누구나 쉽게 쓰는 데스크톱 AI 비서",
        href: "/secretary",
        images: "secretary",
    },
    {
        name: "none",
        summary: "아직 정해지지 않은 프로젝트",
        status: "준비 중",
    },
];
