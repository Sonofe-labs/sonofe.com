# sonofe.com

Sonofe의 프로젝트를 소개하고 내려받을 수 있는 사이트입니다. [Astro](https://astro.build)로 만든 정적 사이트입니다.

| 주소         | 내용                                                |
| ------------ | --------------------------------------------------- |
| `/`          | 프로젝트 목록                                       |
| `/secretary` | secretary.ai 소개, 다운로드, 앱 화면, 업데이트 목록 |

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

## 폴더 구조

```
src/
├─ pages/        파일 하나가 주소 하나
├─ layouts/      모든 페이지의 공통 틀
├─ components/   화면 조각과 CSS 모듈
├─ data/         프로젝트 목록
├─ lib/          릴리스와 이미지를 읽는 코드
├─ assets/       로고와 앱 화면
└─ styles/       색, 글꼴 크기, 여백 변수와 페이지별 스타일
```

## 브랜치

`dev`에서 작업하고, 공개할 준비가 되면 PR로 `main`에 합칩니다.
