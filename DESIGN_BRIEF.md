# Design Brief

## Product job

- **Product job**: 신규 원장이 첫 주에 회원·매출 구조를 빠르게 읽고, 순수 신규 매출을 만들기 위한 행동 순서를 이해하도록 돕는다.
- **Audience**: 3개 지점을 관리하는 본부장과 새로 입사한 원장. 강사는 조회만 가능하고, 원장만 주간 달성도를 지점 상황에 맞게 수정한 뒤 본부장에게 보고한다.
- **Desired outcome**: 사용자는 첫 화면에서 `매출 목표 → 회원 구조 → 이번 주 행동 → 본사 확인 경계`를 읽은 뒤 다음 업무를 스스로 설명할 수 있어야 한다.
- **Primary journey**: 첫 화면 진입 → 순수 신규 매출 목표 확인 → 회원군 4종 확인 → 이번 주 행동 3개 확인 → 돈 관련 결정 경계 확인 → 강사 배치와 시장 조사 확인.
- **Visual asset strategy**: 사진이나 장식 일러스트는 사용하지 않는다. 이 화면은 운영 판단 도구이므로 큰 숫자, 정돈된 정보 구조, 선과 면의 대비로 시선을 유도한다.

## Direction

- **Visual direction**: `Calm Operations Ledger` — 홍보용 랜딩 페이지가 아니라 매출과 할 일을 차분하게 읽는 운영 장부의 인상.
- **Hierarchy**: 큰 신규 매출 목표, 19px 본문, 한 가지 청록 강조색으로 무엇을 먼저 봐야 하는지 명확히 한다.
- **Composition**: 첫 화면은 비대칭 2열의 매출 우선순위 보드, 아래는 정보 성격에 따라 1열과 2열을 교차한다.
- **Tone**: 간결하고 책임감 있으며 과장하지 않는다. 실제 업무 문구는 바꾸지 않고 읽기 순서만 정돈한다.

## Brand reading

- 공식 브랜드 가이드와 로고 파일은 아직 제공되지 않았다.
- **안전한 가정**: 기존의 `19` 원형 표식은 초안용 제품 마크로 유지한다. 실제 브랜드 로고라고 주장하지 않는다.
- 센터 운영 화면의 성격에 맞춰 차분함, 책임감, 명확함을 우선한다.
- 색상은 짙은 먹색, 따뜻한 백색, 청록 한 가지를 기본으로 사용한다. 금전 관련 경고에만 황토색을 제한적으로 쓴다.
- 폰트는 별도 설치가 필요 없는 macOS 시스템 한글 서체를 사용한다. 본문은 18~19px, 보조 문구도 최소 15~16px로 올린다.

## Reference evidence

### Reference A — Stripe Dashboard / Apps Design

- **Source**: https://docs.stripe.com/stripe-apps/design, https://docs.stripe.com/dashboard/basics?locale=en-GB
- **What was inspected**: 홈 화면이 사업의 빠른 개요와 핵심 업무 동선을 제공하는 방식, 중요한 알림을 전면에 두는 정보 구조, 색을 제한해 일관성과 접근성을 높이는 원칙.
- **Keep**: 첫 화면에 사업 개요와 가장 중요한 알림을 함께 배치하는 구조, 한 가지 강조색 중심의 운영 UI.
- **Adapt**: 결제 대시보드 대신 `순수 신규 매출`, `회원 구조`, `주간 행동`, `본사 확인 경계`를 원장 업무 흐름에 맞게 재배치한다.
- **Avoid**: Stripe의 로고, 고유 컴포넌트 외형, 보라색 계열, 실제 결제 UI를 복제하지 않는다.
- **Implementation target**: `src/main.jsx`의 `priority-board`, `member-section`, `hq-panel`; `src/styles.css`의 컬러 토큰과 카드 계층.

### Reference B — GOV.UK Type Scale and Layout

- **Source**: https://design-system.service.gov.uk/styles/type-scale/, https://design-system.service.gov.uk/styles/layout/
- **What was inspected**: 작은 화면에서도 본문 19px/25px를 유지하는 타입 스케일, 제목 크기의 반응형 변화, 약 75자 이내 줄 길이, 모바일 단일 열 우선 원칙.
- **Keep**: 19px 본문, 16px 보조 문구, 5px 단위에 가까운 세로 리듬, 읽기 폭 제한.
- **Adapt**: 한국어의 짧은 어절과 줄바꿈을 고려해 `word-break: keep-all`과 65ch 안팎의 설명 폭을 적용한다.
- **Avoid**: GOV.UK의 검정/노랑 브랜드 외형이나 컴포넌트를 그대로 복제하지 않는다.
- **Implementation target**: `src/styles.css`의 `--text-*` 토큰, 섹션 간격, 모바일 미디어 쿼리.

### Reference C — Motion Stagger

- **Source**: https://motion.dev/docs/stagger?via=cptv8
- **What was inspected**: 목록 항목에 짧은 시간 차를 두어 순서대로 나타나게 하는 stagger 원리와 진입 시퀀스.
- **Keep**: 사용자가 먼저 봐야 할 요소부터 약 80ms 간격으로 나타나는 한 번의 짧은 시퀀스.
- **Adapt**: 새 패키지를 설치하지 않고 CSS와 IntersectionObserver로 같은 원리를 가볍게 구현한다.
- **Avoid**: 반복 재생, 큰 이동, 업무 읽기를 방해하는 장식 모션.
- **Implementation target**: `src/main.jsx`의 `data-reveal`, `src/styles.css`의 `.reveal`과 `prefers-reduced-motion`.

## Reference synthesis

- **Structure**: Stripe처럼 홈 화면이 사업 개요와 핵심 업무를 연결하도록 구성하되, 매출 목표를 최우선에 둔다.
- **Typography**: GOV.UK의 읽기 중심 스케일을 적용해 본문을 18~19px로 키우고, 보조 문구도 15~16px 이하로 내려가지 않게 한다.
- **Color**: Stripe의 제한된 색 사용 원칙을 따라 기본 면은 백색/먹색으로 정리하고, 청록은 현재 우선순위, 황토는 본사 확인 경계에만 쓴다.
- **Motion**: Motion의 stagger 원리를 사용해 첫 진입 시 `제목 → 목표 숫자 → 계산식 → 우선순위`가 순서대로 나타나게 한다.
- **Responsive behavior**: 모바일은 한 열로 전환하고, 매출 목표를 제목 다음에 배치한다. 강사 행과 계산식은 가로 배치 대신 세로 정보 묶음으로 변환한다.

## Reference implementation map

| Reference evidence | Extracted principle | Local component | Motion/state | Mobile translation | Acceptance evidence |
|---|---|---|---|---|---|
| Stripe Dashboard / Apps | 홈에서 사업 개요와 핵심 업무, 중요한 경계를 함께 보여준다 | `.priority-board`, `.member-section`, `.hq-panel` | 경고색은 금전 경계에만 사용 | 모든 개요 영역을 한 열로 재배치 | 첫 화면에서 목표·업무 3단계·본사 경계가 보임 |
| GOV.UK Type Scale / Layout | 본문 19px, 보조 16px, 짧은 줄 길이, 모바일 단일 열 | 전역 타입 토큰, 섹션 설명, 카드 본문 | 확대/축소에도 rem 단위 유지 | 390px에서 19px 본문과 16px 보조 유지 | 계산된 폰트 크기와 가로 overflow 검사 |
| Motion Stagger | 중요한 요소를 짧은 시간 차로 순서대로 표시 | `[data-reveal]`, `.priority-board` 자식 | 80ms 간격, 420~520ms, 1회 | 이동 거리 축소, reduced-motion 즉시 표시 | 진입 순서와 reduced-motion CSS 확인 |

## Signature composition and component

- **Name**: 매출 우선순위 보드 (Revenue Priority Ledger)
- **Purpose**: 첫 화면을 일반적인 홍보용 히어로가 아니라 실제 업무를 시작하는 운영 보드로 만든다.
- **Composition**: 왼쪽에 작은 제목과 설명, 중앙에 큰 `1,200만 원`, 오른쪽에 `회원 구조 → 신규 매출 행동 → 강사 배치` 세 단계 레일을 둔다. 숫자 아래 계산식은 표처럼 읽히게 한다.
- **Distinctive rule**: 청록색 세로 레일이 화면의 우선순위를 하나의 흐름으로 연결한다.
- **Responsive transformation**: 900px 이하에서 목표가 설명 바로 아래로 이동하고 레일은 가로가 아닌 세로 목록으로 내려간다.

## Motion storyboard

- **Name**: 매출부터 읽기
- **Trigger**: 첫 화면 진입 및 각 섹션이 처음 뷰포트에 들어올 때 한 번.
- **Sequence**: ① 보드 제목 ② 목표 숫자 ③ 계산식 ④ 우선순위 레일을 80ms 간격으로 짧게 표시한다. 이후 섹션은 12px 아래에서 제자리로 이동하며 나타난다.
- **Duration**: 각 요소 420~520ms, 전체 첫 시퀀스 약 800ms 이내.
- **Reduced motion**: `prefers-reduced-motion: reduce`에서는 이동과 지연을 제거하고 즉시 표시한다.

| Beat | Trigger | Elements | From → to | Duration/ease | Purpose | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | 첫 로드 | 보드 제목과 설명 | opacity 0, y 12 → opacity 1, y 0 | 480ms ease-out | 화면 목적 제시 | 즉시 최종 상태 |
| 2 | Beat 1 + 80ms | `1,200만 원` 목표 | opacity 0, y 12 → opacity 1, y 0 | 520ms ease-out | 핵심 숫자 강조 | 즉시 최종 상태 |
| 3 | Beat 2 + 80ms | 계산식 | opacity 0, y 12 → opacity 1, y 0 | 460ms ease-out | 숫자의 근거 설명 | 즉시 최종 상태 |
| 4 | Beat 3 + 80ms | 우선순위 레일 3개 | opacity 0, x 12 → opacity 1, x 0 | 각 420ms ease-out | 실행 순서 연결 | 즉시 최종 상태 |
| 5 | 스크롤 진입 | 아래 주요 섹션 | opacity 0, y 12 → opacity 1, y 0 | 460ms ease-out, 1회 | 긴 화면의 읽기 위치 안내 | 즉시 최종 상태 |

### Microinteractions

1. 회원 통계 카드에 마우스를 올리면 2px 올라가고 청록색 상단선이 선명해진다.
2. 이번 주 행동 항목에 마우스를 올리면 배경이 옅은 청록으로 바뀌고 번호가 진하게 강조된다.
3. 강사 배치 행에 마우스를 올리면 A/B/C 표식과 방향선이 청록으로 연결된다.
4. 링크와 인터랙션 요소는 키보드 포커스 시 3px 청록 외곽선을 표시한다.

## Tokens

- **Color**: `--ink #152524`, `--paper #FFFFFF`, `--canvas #F4F6F3`, `--teal #0F766E`, `--teal-soft #E8F3F0`, `--amber #9A5B10`, `--amber-soft #FFF2DC`, `--line #D5DEDA`, `--muted #586663`.
- **Typography**: display 48/52, h1 mobile 32/36, h2 28/35, body 19/30, small 16/24, label 14/20.
- **Spacing**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px.
- **Radius**: 카드 16px, 큰 섹션 24px, 칩 999px. 같은 계층에서는 동일 반경을 유지한다.
- **Shadow**: 기본 그림자는 쓰지 않고, 호버 시에만 `0 12px 28px rgba(21,37,36,.08)`를 제한적으로 사용한다.

## Copy ladder

- **화면 제목**: 원장 첫 주 운영 보드
- **핵심 결과**: 이번 달 순수 신규 매출 목표 1,200만 원
- **업무 순서**: 회원 구조 파악 → 신규 매출 행동 → 강사 배치
- **필수 경계**: 돈과 관련된 결정은 본사 지침이 먼저입니다.
- **세부 근거**: 기존 회원 수, 미스 고객 정의, 계산식, 면담 샘플, 시장 조사 샘플.

## Screen priorities

1. 상단바: 제품명, 초안 상태, 지점명.
2. 매출 우선순위 보드: `원장 첫 주 운영 보드`, 순수 신규 매출 목표, 계산식, 세 단계 업무 레일.
3. 회원·매출 구조: 개인/그룹/장기 충성/미스 고객 수와 미스 고객 정의.
4. 이번 주 신규 매출 행동: 개인레슨 파이, 미스 고객 후속, 시장 변화 대응.
5. 돈 관련 결정 경계: 가격·환불·급여 등은 본사 지침 우선.
6. 강사 배치: 익명 샘플의 강점과 우선 배치.
7. 시장 변화: 오픈, 프로모션, 폐업 조사 카드.

## Behavior that must remain unchanged

- 순수 신규 매출 목표의 샘플 수치와 계산식은 유지한다.
- 회원 유형 4개와 미스 고객 정의는 유지한다.
- 이번 주 행동 3개, 본사 확인이 필요한 금전 항목, 강사 배치 샘플, 시장 조사 샘플은 삭제하지 않는다.
- 화면은 읽기 전용 초안이며 입력, 저장, 로그인, 데이터베이스 기능을 새로 추가하지 않는다.
- 실제 개인정보를 넣지 않고 익명 샘플만 사용한다.

## Anti-template decisions

- 일반적인 `큰 문구 + CTA 버튼` 홍보 히어로를 쓰지 않고 실제 숫자와 계산식이 있는 운영 보드를 첫 구성으로 쓴다.
- 무지개식 파스텔 카드 색을 제거하고 데이터 구분은 번호, 라벨, 선으로 해결한다.
- 모든 섹션을 같은 카드 그리드로 만들지 않고 업무 성격에 따라 장부형 통계, 행동 목록, 경고 패널, 배치 행을 다르게 구성한다.
- 거대한 그라디언트, 장식용 아이콘 묶음, 과한 그림자, 반복 애니메이션을 사용하지 않는다.

## Responsive and motion contract

- Viewports: 320 / 360 / 390 / 430 / desktop
- Reduced-motion final state: 모든 영역은 opacity 1과 transform none으로 즉시 표시한다.

- **Desktop (901px 이상)**: 최대 1180px, 우선순위 보드는 비대칭 2열, 행동/본사 경계는 1.15:0.85 2열.
- **Tablet (541~900px)**: 보드와 콘텐츠를 1열로 전환, 통계는 2열.
- **Mobile (390px 기준)**: 좌우 16px 여백, 모든 섹션 1열, 계산식은 세로 3행, 통계는 2열이되 각 카드 최소 폭을 보장한다. 가로 스크롤을 허용하지 않는다.

## Verification captures

- 데스크톱 첫 화면: 1280×720에서 `운영 보드 → 1,200만 원 → 첫 주 우선순위`의 3단 구성을 캡처하고 확인했다.
- 모바일: 320 / 360 / 390 / 430px 모두 `documentElement.scrollWidth === clientWidth`, 우측 넘침 요소 0개를 확인했다.
- 390px 계산 스타일: 본문 18px, 첫 설명 18px, 보조 설명 16px, h1 38px, 시스템 한글 폰트 스택 적용을 확인했다.
- 모션: `reveal-in` 진입 애니메이션, 80ms 단계 지연, `prefers-reduced-motion`의 즉시 최종 상태를 코드와 렌더링에서 확인했다.
- 브라우저 콘솔: warning 및 error 0개.
- 빌드: `npm run build` 성공, Vite 15개 모듈 변환 완료.
- 디자인 품질 자체 점검: 53/54. 읽기 전용 초안이라 별도 CTA가 없는 항목만 1점, 나머지 항목은 구현·검증 근거로 2점.

### Quality gates

- 화면 목적이 첫 뷰포트에서 5초 안에 이해된다.
- 본문은 데스크톱과 모바일 모두 18~19px, 보조 문구는 최소 15~16px로 읽힌다.
- 한 화면에서 기본 강조색은 청록, 경고색은 황토만 사용한다.
- 390px에서 가로 스크롤과 텍스트 겹침이 없다.
- 애니메이션을 끈 환경에서도 모든 정보가 즉시 보인다.
- 실제 개인정보를 포함하지 않는다.
- `npm run build`가 성공한다.
