# ko-KR — 한국어 (대한민국)

**상태:** `complete` — 2,963 / 2,963개 키 (100%).

## 범위

설정과 인터페이스, HUD, 게임 메시지, 영웅과 성경 이야기, 스킨, 무기, 패시브, 액티브 스킬, 적과 보스, 업적, 성경 구절, 도서관, 프로필, 월드, 이벤트, 게임 팁, 버전 기록, 모든 진화 경로, 궁극 진화 및 숙련도 단계를 번역했습니다.

## 용어 기준

- 신앙: 게임의 Faith 자원
- 생명력: 체력/생존 게이지 (Salvação 속성)
- 은혜: Graça
- 축복: Bênção
- 은사: Dons/passivas
- 언약궤: Arca da Aliança
- 궁극 진화: Evolução Suprema
- 숙련도: Maestria
- 영원한 파수: Vigília Eterna
- 재사용 대기시간: recarga/cooldown

## 글꼴 및 런타임

- 로컬 글꼴: `Noto Sans KR` (`fonts/Noto_Sans_KR/NotoSansKR-VariableFont_wght.ttf`)
- CSS와 canvas 모두 ko-KR 글꼴 fallback을 사용합니다.
- `index.html`에서 `ko-KR.js`를 로드하고, `meta.status: complete`이므로 일반 언어 선택 메뉴에 표시됩니다.
- 앱은 오프라인에서 로컬 글꼴을 사용합니다.

## 파일

- `i18n/locales/ko-KR.js`: 런타임 카탈로그 전체
- `i18n/staging/ko-KR/batch-*.json`: 번역 내용 18개 검토 배치
- `catalog-flat.json`: 2,963개 키 평면 카탈로그
- `manifest.json`: 수량, 상태 및 검증 기준
- `TERMS.md`: 핵심 용어집

## 검토 메모

기술 검증은 키, placeholder, 숫자, 구조, 플ural 범주 및 글꼴 파일의 무결성을 확인합니다. 이것은 한국어 원어민 번역가의 모든 문장에 대한 최종 서명을 의미하지 않습니다. 특히 성경 고유명사, 신학적 표현 및 긴 진화 설명은 게임 내 검토를 권장합니다.
