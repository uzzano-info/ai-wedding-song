# Tech Spec: OurSong

## 1. Tech Stack
*   **HTML5:** 시맨틱 태그 구조 (<header>, <main>, <section>, <article>, <footer>)
*   **CSS3:** Vanilla CSS, Variables 기반 테마, BEM(또는 직관적 클래스) 네이밍, Mobile-first 미디어 쿼리.
*   **JavaScript:** Vanilla JS (ES6+), 모듈화 패턴으로 각각 기능 수행.

## 2. File Structure
```
ai-wedding-song/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js         (Scroll-reveal, Nav toggle, Go to top)
│   ├── splash.js       (옵션: 인트로 로고 스플래시)
│   ├── audio.js        (포트폴리오 오디오 플레이어 로직)
│   └── accordion.js    (FAQ 아코디언 토글)
├── images/
│   └── (추후 생성할 WebP 이미지들)
└── docs/
    └── (현재 4종 문서)
```

## 3. JS Function Specs
### main.js
*   `IntersectionObserver`: 클래스명 `.fade-in`이 뷰포트 진입 시 `.visible` 부여.
*   `Sticky Header`: `window.scrollY`에 따라 `.scrolled` 클래스 토글.
*   `Mobile Menu`: 햄버거 토글러 `.active` 부여 및 오버레이 메뉴 제어.

### audio.js (Key Feature)
*   HTML5 `<audio>` 태그 활용.
*   플레이리스트의 개별 곡 Play 버튼 클릭 시, 이전 재생 중이던 곡 Pause() 처리 후 신규 곡 Play() 진행.
*   재생 중 상태 표시 (Play 아이콘 -> Pause 아이콘 변환) 관리.

### accordion.js
*   FAQ 클릭 시 Element의 `scrollHeight`를 읽어 동적 `max-height` 부여.
*   `aria-expanded` 속성 업데이트 적용.

## 4. Performance & Accessibility
*   Lazy-loading: 모든 비주얼 이미지에 `loading="lazy"` 적용 (Hero 타겟 제외).
*   A11y: 모든 버튼 `aria-label` 부여, 시맨틱 구조 유지.
*   Image: WebP 전환 및 용량 2MB 이하 압축 권장.
