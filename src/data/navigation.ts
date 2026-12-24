// 헤더 메뉴. 페이지마다 그 페이지의 구간(#위치)을 넣습니다.
// 나눌 구간이 없는 페이지(공유 게시판 목록, 약관)는 메뉴를 두지 않습니다.

export type NavItem = { label: string; href: string };

export const homeNav: NavItem[] = [
    { label: "Projects", href: "#projects" },
    { label: "Support", href: "#support" },
    { label: "GitHub", href: "#github" },
    { label: "Collaboration", href: "#collaboration" },
];

export const sharePostNav: NavItem[] = [
    { label: "Share", href: "/secretary/share" },
    { label: "Persona", href: "#persona" },
    { label: "Voice", href: "#voice" },
];
