export const initialData = {
  center: '가양점',
  revenue: {
    total: 4000,
    confirmed: 1000,
    renewal: 1800,
    strategy: '개인레슨 체험 전환과 장기 미스 고객 재상담을 이번 주 우선 실행합니다.',
  },
  members: [
    { id: 'private', label: '개인레슨 회원', value: 18, note: '강사 3명 합계' },
    { id: 'group', label: '그룹레슨 회원', value: 72, note: '현재 이용 중' },
    { id: 'loyal', label: '장기 충성 고객', value: 24, note: '그룹 회원 중' },
    { id: 'missed', label: '미스 고객', value: 18, note: '상담 후 미등록' },
  ],
  teachers: [
    { id: 'teacher-a', code: 'A', strength: '차분한 설명 · 초보 회원 지도', placement: '입문 개인레슨 · 장기 회원 관리' },
    { id: 'teacher-b', code: 'B', strength: '활기찬 진행 · 그룹 분위기 조성', placement: '그룹레슨 · 체험 수업' },
    { id: 'teacher-c', code: 'C', strength: '전문 동작 분석 · 내부 교육', placement: '고난도 개인레슨 · 강사 교육' },
  ],
  marketSignals: [
    { id: 'market-1', type: '신규 오픈', title: '인근 센터 그룹 20회 상품', detail: '공개 회당 단가 2만 원', date: '2026-08-17', badge: '주의' },
    { id: 'market-2', type: '프로모션', title: '개인레슨 신규 혜택 공지', detail: '가격 미공개 · 추가 확인 필요', date: '2026-08-17', badge: '확인' },
    { id: 'market-3', type: '영업 종료', title: '인근 센터 폐업 안내', detail: '신규 문의 유입 가능성 점검', date: '2026-08-16', badge: '기회' },
  ],
  tasks: [
    {
      id: 'task-1',
      category: '매출',
      priority: '필수',
      timing: '즉시',
      title: '회원과 매출 구조 파악',
      details: ['강사별 개인레슨 회원 규모를 확인한다', '그룹·충성·미스 고객 규모를 확인한다', '재등록 예정 매출을 별도로 집계한다'],
      completion: '순수 신규 매출 목표와 이번 주 전략이 작성됨',
      report: '본부장에게 첫 주 전략 보고',
      requiresApproval: false,
    },
    {
      id: 'task-2',
      category: '강사',
      priority: '필수',
      timing: '즉시',
      title: '강사 면담과 적재적소 배치',
      details: ['강점·성향·보완점을 면담한다', '적합한 회원과 수업을 정한다', '지원 계획을 기록한다'],
      completion: '강사별 우선 배치와 지원 계획이 기록됨',
      report: '배치 변경이 크면 본부장 공유',
      requiresApproval: false,
    },
    {
      id: 'task-3',
      category: '시장 조사',
      priority: '중요',
      timing: '매주',
      title: '주변 센터 변화 조사',
      details: ['폐업·신규 오픈을 확인한다', '신규 프로모션과 공개 가격을 기록한다', '예상 영향과 대응안을 작성한다'],
      completion: '확인일과 공개 출처가 포함된 조사 기록 1건 이상',
      report: '가격 변경 제안은 본사 사전 승인',
      requiresApproval: true,
    },
    {
      id: 'task-4',
      category: '운영',
      priority: '중요',
      timing: '매일',
      title: '공용 시트 누락 점검',
      details: ['상담·체험·미등록 탭을 확인한다', '만료자와 온라인 문의의 다음 행동을 확인한다', '강사 보고 내용을 원장이 기록한다'],
      completion: '당일 누락 항목과 다음 행동이 모두 정리됨',
      report: '강사는 보기 전용, 수정은 원장이 수행',
      requiresApproval: false,
    },
  ],
  weekly: {
    week: '2026-08-17',
    threshold: 65,
    items: [
      { id: 'weekly-1', label: '회원 상담 및 후속 기록', points: 20, done: true },
      { id: 'weekly-2', label: '개인레슨 신규 등록', points: 25, done: true },
      { id: 'weekly-3', label: '그룹 회원 등록 또는 전환', points: 15, done: false },
      { id: 'weekly-4', label: '센터 콘텐츠 작성', points: 10, done: true },
      { id: 'weekly-5', label: '청소·비품·일일 업무 마감', points: 10, done: false },
    ],
    history: [],
  },
}

export const roleOptions = [
  { value: 'director', label: '원장', description: '운영 정보와 주간 달성도 수정' },
  { value: 'head', label: '본부장', description: '인수인계 업무 작성과 변경 이력 확인' },
  { value: 'teacher', label: '강사', description: '전체 내용 보기 전용' },
]

export const priorityOrder = { 필수: 0, 중요: 1, 일반: 2 }
export const timingOrder = { 즉시: 0, 매일: 1, 매주: 2, 월초: 3, 월말: 4, '상황 발생 시': 5, 참고: 6 }
