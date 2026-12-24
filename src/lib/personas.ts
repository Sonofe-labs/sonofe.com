// 페르소나 공유 게시판의 글을 읽는 곳. 화면은 이 파일의 함수만 씁니다.
import { personaPosts } from "../data/personaPosts";

export type PersonaPost = {
    /** 주소에 쓰는 이름: /secretary/share/<id> (페이지는 지금 닫혀 있음) */
    id: string;
    title: string;
    /** 캐릭터의 출처나 역할. 제목 옆에 작게 보입니다 */
    source: string;
    summary: string;
    author: string;
    /** YYYY-MM-DD */
    date: string;
    tags: string[];
    /** 페르소나 본문(마크다운). secretary.ai의 persona.md와 같은 형식입니다. */
    persona: string;
    examples: { situation: string; line: string }[];
};

export const PERSONA_BOARD_PATH = "/secretary/share";

/** 최근 글부터 돌려줍니다. */
export function getPersonaPosts(): PersonaPost[] {
    return [...personaPosts].sort((a, b) => b.date.localeCompare(a.date));
}

export function personaPostPath(post: PersonaPost): string {
    return `${PERSONA_BOARD_PATH}/${post.id}`;
}

/** 대사 예시를 secretary.ai의 voice_examples.md 형식으로 바꿉니다. */
export function toVoiceExamples(post: PersonaPost): string {
    return post.examples
        .map(({ situation, line }) => `<example situation="${situation}">\n${line}\n</example>`)
        .join("\n");
}
