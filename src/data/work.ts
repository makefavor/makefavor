export type WorkItem = {
  company: string
  period: string
  role: string
  summary?: string
  bullets?: string[]
}

export const work: WorkItem[] = [
  {
    company: '정인부동산 그룹',
    period: '2026.05 — 현재',
    role: 'CTO, PropTech AI Platform',
    summary:
      '검증된 PropTech·공간데이터 역량을 바탕으로 사내 기술 조직과 제품 로드맵 전반을 총괄하고 있습니다.',
    bullets: [
      '빌딩샵AI 고도화 — 공간 데이터 인프라 및 추정가·임대료·사업비 산정 알고리즘 운영·개선 리드, AI Agent 기능 확장',
      '부동산 도메인 AI Agent 개발 — LLM 기반 업무 자동화 에이전트 개발 진행중',
    ],
  },
  {
    company: '넥서스 아이티허브',
    period: '2024.11 — 2026.05',
    role: 'CSO / Tech Lead',
    summary: '부동산 도메인 AI 플랫폼을 만들었습니다.',
    bullets: [
      '빌딩샵AI — PostgreSQL/PostGIS 기반 공간 데이터 인프라, 추정가·임대료·사업비 산정 로직 설계',
      '지도 기반 서비스 부하 처리를 위한 H3 격자 정규화·Redis 캐싱·PostGIS 쿼리 튜닝',
      'AIBPS — AI 기반 상업용 부동산 임대 중개 서비스 (2025.01 출시)',
      '피부과용 CRM — 진료 차트·고객 관리·수가/약가 관리, 심평원 청구 표준 리서치',
    ],
  },
  {
    company: 'Folsn',
    period: '2022.08 — 2024.06',
    role: 'Senior Engineer',
    summary: '물류 SaaS와 이미지 인식 쪽 일을 했습니다.',
    bullets: [
      '물류 관리 SaaS — React + Node.js 기반 입고·재고·구매 모듈',
      '상품 인식 모델 — Self-Supervised Transfer Learning 기반, 쇼핑몰 상품 매칭',
      '이미지 배경 제거 API',
      '부동산 사업계획서 자동화 — 공공·민간 데이터 통합 파이프라인',
    ],
  },
  {
    company: 'AIMIFY',
    period: '2017.09 — 2022.08',
    role: '공동 창업자 / 기술 책임자',
    summary: '공동 창업하여 이동통신 측정 솔루션과 위치 기반 모바일 앱을 만들었습니다.',
    bullets: [
      '이동통신 측정 플랫폼 — 드론·지하철 기반 전파 측정, LG U+ POC, RAPA 납품',
      '지하철 알람 앱 — 실내 위치 추적 기반, 한국·일본 출시',
    ],
  },
  {
    company: 'Seerslab',
    period: '2015.09 — 2017.09',
    role: 'Tech Lead',
    summary:
      '동영상 카메라 앱 *롤리캠* 개발팀의 Tech Lead로 일했습니다. 멀티미디어 기술 스택 의사결정과 아키텍처 설계, A/V 녹화·GIF·클라우드 앨범 등의 기능 개발을 담당했습니다.',
  },
  {
    company: 'AirPlug',
    period: '2012.12 — 2015.09',
    role: 'Senior Software Engineer',
    summary:
      '네트워크 최적화 엔진(WiFi/LTE 선택·전환)을 개발했습니다. KT olleh tv mobile, SK텔레콤 HOPPIN 등의 스트리밍 서비스에 적용되었습니다.',
  },
  {
    company: 'LG전자',
    period: '2011.06 — 2012.12',
    role: 'Automotive Embedded SW Engineer',
    bullets: [
      '전기차 배터리 관리 시스템(BtMS) — OSEK 기반, 중국 OEM(QOROS) 납품',
      'ADAS 알고리즘 임베디드 포팅',
    ],
  },
  {
    company: '팬택',
    period: '2009.10 — 2011.05',
    role: 'Android Platform Engineer',
    summary:
      'Sirius, Vega 시리즈 안드로이드 단말기 개발에 참여했습니다. TDMB·DLNA 등 멀티미디어 애플리케이션을 다뤘습니다.',
  },
  {
    company: '코아로직 / 엠큐브웍스',
    period: '2006.02 — 2009.10',
    role: 'Embedded Multimedia Engineer',
    bullets: [
      'TDMB 라이브러리·드라이버 (LG전자 Secret 폰)',
      'DVB-H 라이브러리, A/V Player',
    ],
  },
]
