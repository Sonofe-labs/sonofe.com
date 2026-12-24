# sonofe.com

Sonofe의 프로젝트를 소개하고 내려받을 수 있는 사이트입니다. [Astro](https://astro.build)로 만든 정적 사이트입니다.

| 주소         | 내용                                                |
| ------------ | --------------------------------------------------- |
| `/`          | 프로젝트 목록                                       |
| `/secretary` | secretary.ai 소개, 다운로드, 앱 화면, 업데이트 목록 |
| `/privacy`   | 개인정보처리방침 (준비 중)                          |
| `/terms`     | 이용약관 (준비 중)                                  |

## 실행

Node.js 22.23.4 이상이 필요합니다.

```sh
npm install
npm run dev
```

http://localhost:4321 에서 볼 수 있습니다.

| 명령              | 하는 일                     |
| ----------------- | --------------------------- |
| `npm run dev`     | 개발 서버 실행              |
| `npm run build`   | `dist/`에 배포용 파일 생성  |
| `npm run preview` | 빌드한 결과를 로컬에서 확인 |
| `npm run format`  | Prettier로 코드 형식 맞추기 |

## 다운로드와 업데이트 목록

빌드할 때 [secretary.ai-releases](https://github.com/Sonofe-labs/secretary.ai-releases)의 GitHub Releases를 읽어 만듭니다. 새 릴리스를 보여 주려면 사이트를 다시 빌드해야 합니다.

- 다운로드 버튼은 가장 최근 정식 릴리스의 `.exe` 파일로 연결됩니다. 받을 파일이 없으면 눌리지 않습니다.
- 초안과 시험판(pre-release)은 나오지 않습니다.
- 릴리스를 읽지 못하면 빌드가 멈춥니다.

토큰 없이 조회하면 같은 IP에서 1시간에 60번까지만 됩니다. 자주 빌드한다면 `.env`에 읽기 전용 토큰을 넣습니다.

```sh
GITHUB_TOKEN=
```

## 앱 화면 넣기

`src/assets/projects/<프로젝트>/`에 번호로 이름을 붙여 넣으면 그 순서대로 슬라이드에 나옵니다.

```
src/assets/projects/secretary/
├─ 1.png
├─ 2.png
└─ 3.png
```

- 파일 이름은 `1`, `2`, `3`처럼 숫자만 쓰고, 같은 번호를 두 번 쓰지 않습니다. 어기면 빌드가 멈춥니다.
- `png`, `jpg`, `jpeg`, `webp`, `avif`, `svg`를 쓸 수 있습니다.
- 16:10 비율이 아니면 가장자리가 잘립니다.

## 공유 게시판

프로젝트마다 별도의 게시판을 둡니다. 게시판의 id와 문구는 `src/data/boards.ts`에 있습니다.

- `persona-board`: secretary.ai의 페르소나 공유 게시판. 지금 글은 `src/data/personaPosts.ts`의 예시이고, 화면은 `src/lib/personas.ts`를 거쳐 읽습니다.
- 전체 목록과 글 페이지(`/secretary/share`)는 지금 닫혀 있습니다. 다시 열려면 `src/pages/secretary/_share`를 `share`로 바꾸고(밑줄로 시작하는 폴더는 빌드에서 빠집니다) `PersonaBoard.astro`에 링크를 답니다.
- 공개되는 사이트이므로 예시 글에 기존 작품의 캐릭터를 쓰지 않습니다.
- `none-board`: 아직 비어 있습니다.

## 디자인

스크롤이 시간의 흐름입니다. 노을에서 시작해 밤을 지나 달이 뜬 밤바다로 끝납니다.

- 색, 글꼴, 구간 배경은 `src/styles/global.css`의 변수로만 씁니다.
- 화면 너비 기준은 태블릿 `max-width: 768px`, 휴대폰 `max-width: 425px` 두 개만 씁니다. 글자 크기와 간격도 이 기준마다 고정값이며 `global.css`의 `--text-*`, `--space-*`에서 바꿉니다.
- 전체 폭 구간에는 `data-band`를 붙입니다. 헤더 배경색이 이 구간들의 배경을 읽어 스크롤 위치에 맞게 따라옵니다.
- 한 구간의 끝 색은 다음 구간의 시작 색과 같아야 이음매가 보이지 않습니다. 마지막 밤바다 구간(`Horizon`)은 모든 페이지에 공통으로 붙고 `#2c2660`에서 시작합니다.
- 헤더 메뉴는 `src/data/navigation.ts`, 홈의 문구는 `src/data/site.ts`, 프로젝트 목록은 `src/data/projects.ts`에서 바꿉니다.

## 폴더 구조

```
src/
├─ pages/        파일 하나가 주소 하나
├─ layouts/      모든 페이지의 공통 틀
├─ components/   화면 조각과 CSS 모듈
├─ data/         프로젝트 목록과 사이트 문구
├─ lib/          릴리스와 이미지를 읽는 코드, 바다 그리기
├─ assets/       로고와 앱 화면
└─ styles/       색, 글꼴 크기, 여백 변수와 페이지별 스타일
```

## 브랜치

`dev`에서 작업하고, 공개할 준비가 되면 PR로 `main`에 합칩니다.
