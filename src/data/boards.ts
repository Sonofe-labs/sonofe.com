// 프로젝트 세부 페이지에 놓이는 게시판. 게시판마다 id가 달라 서로 다른 게시판으로 씁니다.
// id는 구간의 앵커(#persona-board)로도 쓰므로 페이지 안에서 겹치지 않게 정합니다.
export type Board = {
    id: string;
    /** 구간 라벨에 붙는 영문 이름 */
    label: string;
    title: string;
    lead?: string;
    /** 게시판이 비어 있을 때 보이는 문구 */
    emptyText: string;
};

export const boards = {
    /** secretary.ai: 직접 만든 페르소나를 자유롭게 나누는 게시판 */
    persona: {
        id: "persona-board",
        label: "Share",
        title: "공유 게시판",
        lead: "직접 만든 페르소나를 자유롭게 나누는 곳이에요.",
        emptyText: "아직 올라온 페르소나가 없어요.",
    },
    /** none: 쓰임이 정해지면 이 게시판만 따로 채웁니다 */
    none: {
        id: "none-board",
        label: "Share",
        title: "공유 게시판",
        emptyText: "준비 중입니다.",
    },
} satisfies Record<string, Board>;
