# 작업 체크포인트

## 완료

### scope-check

- 사용자: 센터 3개 지점을 관리하는 본부장과 신규 원장
- 입력: 익명 회원·매출 현황, 신규 매출 기준값, 익명 강사 면담 요약
- 핵심 규칙: 순수 신규 매출 = 전체 목표 - 확정 매출 - 재등록 예정 매출
- 결과: 신규 원장이 첫 주에 확인할 한 화면
- 제외: 실제 개인정보, Google Sheets 연결, 로그인, 외부 전송, 금전 결정 자동화
- 근거: `PROJECT_BRIEF.md` 사용자 확인

### environment-check

- 스택: React 19 + Vite 8
- 실행: `npm run dev`
- 빌드: `npm run build`
- 설치 없이 인접 수업 프로젝트의 준비된 런타임을 사용

### first-screen

- 보이는 결과: 회원 구조, 순수 신규 매출 목표, 이번 주 행동, 본사 승인 경계, 강사 배치, 시장 변화가 한 화면에 표시됨
- 샘플 데이터: 익명·가상 데이터만 사용
- 검증 명령: `npm run build`
- 모바일 근거: 390px 너비에서 문서 너비 390px, 가로 스크롤 없음
- 브라우저 근거: 오류·경고 로그 0건
- 다음 단계: `core-function` — 세 가지 매출 값을 입력해 신규 매출 목표를 계산하는 기능

### core-function

- 보이는 결과: 전체 목표·확정 매출·재등록 예정 입력 시 순수 신규 매출 목표가 즉시 계산됨
- 업무 정리: 중요도와 실행 시점 기준 자동 정렬, 세부 줄을 번호 체크리스트로 변환
- 주간 달성도: 원장만 항목·배점·수행 여부 수정, 65점 이상 달성 판정
- 변경 보고: 변경 이유, 적용 주차, 금전 영향 여부와 승인 필요 상태를 브라우저에 저장
- 저장: 서버 없이 `localStorage`에 자동 저장

### error-mobile

- 빈 업무명·세부 작업 입력 시 오류 안내 확인
- 변경 이유 없이 주간 배점 보고 저장 시 오류 안내 확인
- 강사 역할에서 업무 추가와 주간 달성도 수정 비활성화 확인
- 390px에서 문서 너비 390px, 넘침 요소 0개 확인
- 모바일 메뉴는 가로 스크롤 없이 2×2로 전환

### build-check

- 검증 명령: `npm run build`
- Vite 프로덕션 빌드 성공
- 브라우저 오류·경고 로그 0건
- 다음 단계: `release-handoff` — 사용자가 원할 때 공개 배포 진행

## 진행 중

### release-handoff

- 1단계 확인: GitHub CLI 설치 및 `seapi0203-cell` 계정 로그인 정상
- 현재 브랜치: `main`
- 저장소: `https://github.com/seapi0203-cell/center-handover-dashboard`
- 첫 커밋: `b44abcb` — 프로젝트 11개 파일 업로드 완료
- 공개 범위: PUBLIC
- 현재 상태: `origin/main` 연결 및 동기화 완료, 사이트 배포는 아직 시작하지 않음
- Pages 준비: 저장소 경로용 Vite base와 GitHub Actions 배포 워크플로 추가
- 독립 빌드: React 19.2.6, Vite 8.2.1 의존성 및 `package-lock.json` 고정
- 보안 검사: `npm audit --audit-level=high` 취약점 0건
- 배포 커밋: `f2f40cd` — GitHub Actions 빌드와 deploy 작업 성공
- 공개 주소: `https://seapi0203-cell.github.io/center-handover-dashboard/`
- 공개 확인: HTTPS 적용, HTTP 200, 제목 `센터 운영 인수인계`, JS·CSS 저장소 경로 정상
- 다음 단계: 실제 운영 문구 검수 후 필요한 변경을 `main`에 올리면 자동 재배포
