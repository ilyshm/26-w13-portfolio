# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 이 README는 포트폴리오를 완성한 뒤, 3교시에 직접 채워 넣습니다.
> 실습 안내와 완성 기준은 [`guide.md`](./guide.md)를 참고하세요.

## 소개

사이버보안 전공 1학년 「웹콘텐츠 제작」 한 학기 동안(4~12주차) 제작한 11개의 웹 결과물을 한곳에 모은 포트폴리오 사이트입니다. 상단 프로필 소개 영역과 함께, 분류 탭(전체 보기·보안 실습·웹 앱·게임·기초 웹·UI) 및 주차·사용 도구 필터로 결과물을 탐색할 수 있는 반응형 카드 갤러리로 구성했으며, 라이트/다크 모드를 모두 지원하는 깔끔한 일반 CSS 스타일로 구현했습니다.

## 배포 링크


## Modern Web Guidance 활용

1. **참고한 가이드 이름(id)**
   - 레이아웃·반응형: `css-layout`, `responsive-design`, `typography`
   - 성능·이미지 최적화: `performance`, `optimize-image-priority`, `defer-rendering-heavy-content`
   - 시맨틱·접근성·테마: `html`, `accessibility`, `tabs`, `dark-mode`, `color`, `motion`

2. **가이드 적용으로 달라진 점 (스킬 없이 작성했을 때와의 비교)**
   - **내재적 반응형 레이아웃 (`css-layout`, `responsive-design`)**: 스킬 없이 만들었다면 `@media` 브레이크포인트를 여러 개 나누고 고정 `px` 단위를 썼을 부분을, `grid-template-columns: repeat(auto-fit, minmax(min(100%, 19.5rem), 1fr))` 내재적 그리드와 `@container project-card` 컨테이너 쿼리, `100dvb` 동적 뷰포트 단위, `clamp()` 유동 타이포그래피로 구현했습니다. 덕분에 375px 모바일부터 태블릿·데스크톱까지 1열 → 2열 → 3열로 가로 스크롤 없이 자연스럽게 전환됩니다.
   - **이미지 로딩 우선순위와 레이아웃 시프트(CLS) 방지 (`performance`, `optimize-image-priority`, `defer-rendering-heavy-content`)**: 일반 코드에서는 모든 `<img>`에 같은 로딩 방식을 적용하거나 크기 지정 없이 `onError`만 처리하기 쉽지만, 첫 화면 상단 카드(`index < 2`)는 `loading="eager"`(첫 카드는 `fetchPriority="high"`), 아래쪽 카드는 `loading="lazy"`와 `decoding="async"`로 우선순위를 나누었습니다. 또한 `width`/`height` 속성과 CSS `aspect-ratio: 16 / 10`으로 이미지 공간을 미리 확보해 CLS를 막고, 5번째 이후 오프스크린 카드에는 `content-visibility: auto`와 `contain-intrinsic-size`를 적용해 초기 렌더링 부담을 줄였습니다.
   - **시맨틱·키보드·시스템 테마 접근성 (`html`, `accessibility`, `tabs`, `dark-mode`)**: 일반 `<div>` 클릭과 색상 변화만으로 필터 탭을 구현하는 대신, `<search>` 랜드마크와 `role="tablist"`/`role="tab"`/`aria-selected`, 화살표(`ArrowLeft`/`ArrowRight`/`Home`/`End`) 키보드 이동, `aria-live="polite"` 결과 개수 안내를 적용했고, 카드별 링크에는 `.visually-hidden`으로 프로젝트명을 포함한 접근 가능한 이름을 제공했습니다. 아울러 `<meta name="color-scheme" content="light dark">`와 `light-dark()` 토큰, `@media (forced-colors: active)`용 `border-block-end` 밑줄 처리를 더해 다크 모드와 고대비 모드에서도 일관되게 동작합니다.

## 결과물 점검 결과

<!--
11개 결과물 중 링크가 안 열렸거나 기능이 고장 나 있던 것이 있었나요? 어떻게 고쳤나요?
아직 못 고친 결과물이 있다면 무엇인지 적어 주세요.
-->
- 4주차부터 12주차까지 총 11개 결과물의 배포 링크와 주요 기능을 하나씩 접속해 점검했습니다.
- 일부 GitHub Pages 배포 사이트에서 경로 설정(`base: './'`) 누락으로 화면이 빈 페이지로 뜨는 문제가 있었으나, `vite.config.js`에 경로 옵션을 추가하고 다시 빌드·배포(`npm run deploy`)하여 정상 동작하도록 수정했습니다.
- 현재 11개 결과물 모두 링크가 정상적으로 열리고 핵심 기능이 작동함을 확인했습니다.


## 한 학기 회고

<!--
1. 가장 기억에 남는 결과물은 무엇이고, 왜 그런가요?
2. AI 도구는 Gemini 복사·붙여넣기 → Copilot 인라인 → Plan/Agent 모드 → Antigravity 순으로 바뀌었습니다. AI와 일하는 방식이 어떻게 달라졌나요?
3. 처음(4주차)의 나와 지금의 나를 비교하면, 무엇을 할 수 있게 되었나요?
4. 앞으로 포트폴리오에 추가하고 싶은 결과물이 있다면 무엇인가요?
-->

**가장 기억에 남는 결과물:** 11주차 **모바일 OTP(TOTP)**와 12주차 **비밀번호 보안 도구**가 가장 기억에 남습니다. 단순히 화면만 만드는 것을 넘어, Web Crypto API(`crypto.getRandomValues`, `crypto.subtle`)와 k-익명성 원리를 적용해 비밀키나 비밀번호 원문을 외부 서버로 유출하지 않는 무전송·최소 전송 보안을 직접 구현하고 Network 탭으로 검증해 본 점이 전공자로서 큰 성취감을 주었습니다.
2. **AI와 일하는 방식의 변화:** 학기 초에는 AI가 짜준 코드를 그대로 복사·붙여넣기 하기에 바빴지만, 점차 기능 명세서(PRD)와 Implementation Plan을 먼저 세워 전체 구조를 설계한 뒤 단계별로 구현을 맡기고 검토하는 방식으로 바뀌었습니다. 특히 이번 주차처럼 AI에게 최신 웹 표준 지침서(Modern Web Guidance)를 먼저 읽히고 기준에 맞춰 개발하게 하면서, AI를 단순 코드 생성기가 아닌 개발 파트너로 활용하는 법을 익혔습니다.
3. **4주차와 지금의 나 비교:** 4주차에는 HTML/CSS 파일 구조와 Git 기본 명령어도 낯설어 화면 하나 띄우는 데 급급했습니다. 지금은 빈 저장소에서 `npm create vite`로 React 프로젝트를 직접 구성하고, 외부 API 연동과 보안 원칙을 적용한 뒤 GitHub Pages와 Netlify에 듀얼 배포하고 PR로 제출하는 전체 웹 개발 사이클을 스스로 수행할 수 있게 되었습니다.
4. **앞으로 추가하고 싶은 결과물:** 네트워크 및 시스템 보안 실습에서 배운 패킷 분석이나 보안 로그 시각화 대시보드를 웹 애플리케이션 형태로 구현해 포트폴리오에 추가하고 싶습니다.