// 바잇미 업무툴 숫자 표기 v1 (2026-11-12)
// 표 안 금액 = won(), KPI 카드·요약 = krw(), 비율 = pct(), 증감 = delta()
const DASH = '–';      // 값 없음 (en dash)
const MINUS = '−';     // 음수 기호 (U+2212)
const empty = (n) => n === null || n === undefined || Number.isNaN(n);
const comma = (n) => Math.round(Math.abs(n)).toLocaleString('ko-KR');
const sign = (n) => (n < 0 ? MINUS : '');

/** 표 안 금액: 원 단위 쉼표. 815230000 → "815,230,000" */
export function won(n) {
  if (empty(n)) return DASH;
  return sign(n) + comma(n);
}

/** KPI 카드 금액: 1억↑ 억 2자리, 1만↑ 만, 그 아래 원. */
export function krw(n) {
  if (empty(n)) return DASH;
  const a = Math.abs(n);
  if (a >= 1e8) return sign(n) + (a / 1e8).toFixed(2) + '억';
  if (a >= 1e4) return sign(n) + comma(a / 1e4) + '만';
  return sign(n) + comma(a) + '원';
}

/** 수량: 정수 쉼표 */
export function qty(n) {
  if (empty(n)) return DASH;
  return sign(n) + comma(n);
}

/** 비율: 0.924 → "92.4%" (ratio 입력) */
export function pct(r, digits = 1) {
  if (empty(r)) return DASH;
  return sign(r) + Math.abs(r * 100).toFixed(digits) + '%';
}

/**
 * 증감: 좋아짐/나빠짐 기준 색.
 * delta(0.032) → { text: "▲ 3.2%", tone: "done" }
 * opts.lowerIsBetter: 비용·반품률처럼 내려가야 좋은 지표
 * opts.unit: '%'(변화율, 기본) | '%p'(비율 포인트 차, 입력은 ratio 차이)
 * opts.flat: 이 절대값 미만이면 변화 없음(기본 0.005)
 */
export function delta(r, { lowerIsBetter = false, unit = '%', flat = 0.005 } = {}) {
  if (empty(r)) return { text: DASH, tone: 'idle' };
  if (Math.abs(r) < flat) return { text: DASH, tone: 'idle' };
  const up = r > 0;
  const good = lowerIsBetter ? !up : up;
  return {
    text: `${up ? '▲' : '▼'} ${Math.abs(r * 100).toFixed(1)}${unit}`,
    tone: good ? 'done' : 'risk',
  };
}
