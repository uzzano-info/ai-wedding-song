# Design Spec: OurSong

## 1. Color System (CSS Variables)
```css
:root {
  /* Colors */
  --color-primary: #f472b6; /* 로즈 핑크 / 약간 톤다운된 우아함 원하면 #d9777f 고려 */
  --color-primary-hover: #db2777;
  --color-gold: #d4af37; /* 샴페인 골드 포인트 */
  --color-gold-hover: #b5952f;
  
  --color-bg: #ffffff;
  --color-bg-alt: #fffbfb; /* 아주 옅은 핑크/베이지 틴트 교차 배경 */
  --color-bg-dark: #2d2a2a; /* 푸터 및 다크 배경 필요 시 */
  
  --color-text: #1f2937;
  --color-text-secondary: #4b5563;
  --color-text-muted: #9ca3af;
  --color-border: #f3f4f6;

  /* Spacing */
  --space-xs: 4px; --space-sm: 8px; --space-md: 16px;
  --space-lg: 32px; --space-xl: 64px; --space-2xl: 96px;

  /* Layout */
  --nav-height: 72px;
  --max-width: 1200px;
  
  /* Utilities */
  --radius-sm: 8px; --radius-md: 12px; --radius-lg: 16px; --radius-xl: 24px;
  --shadow-sm: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 10px 15px -3px rgba(0, 0, 0, 0.08);
  --transition: 0.3s ease;
}
```

## 2. Typography
*   H1: 44px (Mo: 32px), Bold (700)
*   H2: 36px (Mo: 26px), Bold (700)
*   H3: 20px (Mo: 18px), Semi-Bold (600)
*   Body: 16px (Mo: 15px), Regular (400), Line-height 1.7
*   Button: 17px, Bold, Line-height 1
*   Font: Pretendard Variable URL.

## 3. Component Specs
*   **CTA Button:**
    *   Padding: 16px 32px
    *   Radius: 30px (둥근 필(pill) 형태 선호 - 웨딩의 부드러움 강조)
    *   Background: 로즈 핑크 그라데이션 또는 샴페인 골드.
*   **Cards (Pain Point / Pricing):**
    *   Padding: 32px
    *   Radius: 16px
    *   Hover: translateY(-6px) + shadow-md
*   **Audio Player/Playlist Item:**
    *   Radius: 12px, Play/Pause Icon 교체 지원

## 4. Animation Specs
*   **스플래시 인트로 (Option):** 로고 1.5초 띄웠다가 페이드 아웃.
*   **스크롤 페이드인 업:** opacity 0 -> 1, translateY(40px -> 0)
*   **순차적 페이드인:** 카드형 요소 delay 0.15s 추가 적용.
*   **카톡 플로팅 펄스:** 무한 scale 펄스 애니메이션.

## 5. Responsive Breakpoints
*   PC: >= 1024px
*   Tablet: 768px ~ 1023px
*   Mobile: <= 767px
