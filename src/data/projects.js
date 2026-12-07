// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '최현민(ilyshm)',      // '최현민'
  intro: '사이버보안을 공부하며 안전한 웹을 만드는 학생입니다.',
  github: 'https://github.com/ilyshm',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w04-calculator/',
    code: 'https://github.com/ilyshm/26-w04-calculator',
    summary: '기본적인 사칙연산과 초기화 기능을 제공하는 웹 계산기입니다.',
    learned: 'JavaScript 이벤트 처리와 Grid 레이아웃 배치 방법을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w04-profilecard/',
    code: 'https://github.com/ilyshm/26-w04-profilecard',
    summary: 'PC와 모바일 화면 크기에 맞춰 레이아웃이 변하는 개인 프로필 카드 웹페이지입니다.',
    learned: 'CSS Flexbox와 미디어 쿼리를 활용해 반응형 웹 디자인을 구현하는 방법을 익혔습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/web-inline/',
    code: 'https://github.com/ilyshm/26-w05-web-inline',
    summary: '가상의 사이버보안 기업 소개와 주요 보안 서비스를 안내하는 랜딩 페이지입니다.',
    learned: 'AI 인라인 코드 자동완성을 활용해 시맨틱 HTML 구조와 스타일을 빠르게 작성하는 법을 배웠습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w05-web-plan/',
    code: 'https://github.com/ilyshm/26-w05-web-plan',
    summary: 'AI의 단계별 구현 계획(Plan)을 먼저 수립한 뒤 제작한 보안회사 웹사이트입니다.',
    learned: '코드를 바로 생성하기보다 전체 설계 계획을 먼저 검토하고 수정하는 방식이 완성도를 높인다는 것을 알았습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w06-apple/',
    code: 'https://github.com/ilyshm/26-w06-apple',
    summary: '드래그 영역 안의 사과 숫자 합이 10이 되면 점수를 얻는 브라우저 퍼즐 게임입니다.',
    learned: '기능 명세서(PRD)를 작성해 마우스 드래그 좌표 계산과 게임 타이머 로직을 구현하는 경험을 했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w06-minesweeper/',
    code: 'https://github.com/ilyshm/26-w06-minesweeper',
    summary: '첫 클릭 안전 보장과 빈 칸 연쇄 탐색, 양클릭(Chording) 기능을 갖춘 웹 지뢰찾기 게임입니다.',
    learned: '2차원 배열 상태 관리와 재귀 탐색 알고리즘을 활용해 게임 규칙을 논리적으로 구현했습니다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://ilyshm.github.io/26-w08-todo/',
    code: 'https://github.com/ilyshm/26-w08-todo',
    summary: '우선순위 표시와 진행률 트래킹을 지원하는 시험 공부 일정 관리 웹 애플리케이션입니다.',
    learned: 'Tailwind CSS 유틸리티 클래스와 localStorage를 이용해 데이터를 브라우저에 유지하는 방법을 배웠습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://ilyshm.github.io/26-w09-diary/',
    code: 'https://github.com/ilyshm/26-w09-diary',
    summary: '날짜별 감정 상태와 일기를 기록하고 조회할 수 있는 React 기반 풀스택 웹앱입니다.',
    learned: 'React 컴포넌트 상태 관리와 Supabase 데이터베이스 연동 및 환경변수(.env) 보안 관리법을 익혔습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://ilyshm.github.io/26-w10-weather/',
    code: 'https://github.com/ilyshm/26-w10-weather',
    summary: '공공·오픈 기상 API를 연동해 현재 날씨와 미세먼지 수치를 시각화해 주는 대시보드입니다.',
    learned: '외부 REST API 비동기 호출(fetch) 처리와 로딩·에러 상태 UI 구성 방법을 배웠습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://ilyshm.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/ilyshm/26-w11-mobile-otp',
    summary: '외부 서버 통신 없이 30초마다 동일한 6자리 인증 번호를 생성하는 TOTP 웹 인증기입니다.',
    learned: 'Web Crypto API(getRandomValues, HMAC-SHA1)를 활용해 비밀키를 외부에 전송하지 않는 무전송 보안을 구현했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://ilyshm.github.io/26-w12-password/',
    code: 'https://github.com/ilyshm/26-w12-password',
    summary: '비밀번호 강도 분석, 안전한 난수 생성, k-익명성 기반 유출 조회를 통합한 보안 점검 웹앱입니다.',
    learned: 'SHA-1 해시의 앞 5글자만 전송하는 k-익명성 원리로 비밀번호 원문 노출 없이 유출 여부를 검증하는 법을 익혔습니다.',
    image: 'w12-password.png',
  },
]
