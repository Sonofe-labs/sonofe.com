export type Project = {
    name: string;
    summary: string;
    href: string;
    status: string;
};

export const projects: Project[] = [
    {
        name: "secretary.ai",
        summary: "누구나 쉽게 쓰는 데스크톱 AI 비서",
        href: "/secretary",
        status: "준비 중",
    },
];
