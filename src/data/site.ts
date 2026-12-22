// 사이트 공통 문구. 디자인을 건드리지 않고 여기 내용만 바꾸면 됩니다.

/** 프로젝트 세부 페이지의 소개(Detail). 특징 카드가 없으면 한 줄 설명만 보입니다. */
export type ProjectDetail = {
    title: string;
    lead: string;
    features: { title: string; text: string }[];
};

export const site = {
    name: "Sonofe",
    eyebrow: "Sonofe Labs",
    meaning: "sogno felice · 행복한 꿈",
    lead: "행복한 꿈을 만들어갑니다.",
    sub: "Sonofe가 만드는 프로젝트를 한곳에 모았습니다.",
    // 홈의 버그 제보·문의 구간. 두 칸 모두 게시판이 들어올 자리를 미리 잡아 둡니다.
    support: {
        title: "버그 제보 · 문의",
        items: [
            { id: "bug-report", label: "Bug Report", title: "버그 제보", text: "준비 중입니다." },
            { id: "contact", label: "Contact", title: "문의", text: "준비 중입니다." },
        ],
    },
    // 홈 맨 아래의 협업 제안. 메일 발송은 아직 붙이지 않았습니다.
    collaboration: {
        title: "협업 제안",
        lead: "함께 만들고 싶은 프로젝트나 제안이 있다면 알려 주세요.",
        button: "메일 보내기",
        formTitle: "협업 제안 보내기",
    },
    // 홈의 GitHub 구간: 기여 달력은 이 계정의 공개 프로필에서 읽습니다.
    github: {
        login: "sonofe",
        url: "https://github.com/sonofe",
    },
    // 게시판은 만드는 중이라 우선 안내 문구만 둡니다.
    bugReport: {
        title: "버그 제보",
        text: "준비 중입니다.",
    },
    // 푸터 오른쪽의 조항 링크. 내용은 src/pages/의 같은 이름 파일에 씁니다.
    policies: [
        { label: "개인정보처리방침", href: "/privacy" },
        { label: "이용약관", href: "/terms" },
    ],
    // secretary.ai 소개(Detail). 문구는 여기서 바꿉니다.
    secretaryDetail: <ProjectDetail>{
        title: "앱 소개",
        lead: "secretary.ai는 내 PC에서 실행하는 AI 비서예요. 이름과 말투를 정해 두면, 지난 이야기를 기억하며 이어서 대화해요.",
        features: [
            { title: "나만의 비서", text: "이름, 말투(페르소나), 프로필 이미지를 직접 정해요." },
            { title: "기억하는 대화", text: "지난 대화를 정리해 기념일과 함께한 일을 기억해요." },
            { title: "내 PC에 저장", text: "대화와 설정은 내 PC에 저장되고, API 키는 암호화해서 보관해요." },
            { title: "알아서 업데이트", text: "앱을 켤 때마다 새 버전을 확인해 가볍게 바꿔 끼워요." },
        ],
    },
    // 아직 정해지지 않은 두 번째 프로젝트의 자리
    noneDetail: <ProjectDetail>{
        title: "앱 소개",
        lead: "준비 중입니다.",
        features: [],
    },
    shareBoard: {
        title: "공유 게시판",
        text: "준비 중입니다.",
    },
};
