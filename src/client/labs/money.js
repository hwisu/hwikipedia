import {
  field as f,
  lab,
  view,
  fmt,
  pct,
  seq,
  bars,
  curves,
  svg,
  line,
  box,
  label,
  green,
  amber,
} from './plots.js';

export function loanSchedule(amount, annual, months, fixedPrincipal) {
  const rate = annual / 1200;
  const payment = rate ? (amount * rate) / -Math.expm1(-months * Math.log1p(rate)) : amount / months;
  let balance = amount;
  return seq(months, (i) => {
    const interest = balance * rate;
    const principal = i === months - 1 ? balance : fixedPrincipal ? amount / months : payment - interest;
    balance -= principal;
    return { interest, principal, balance, payment: principal + interest };
  });
}
function loan(fixed) {
  return lab(
    fixed ? '매달 같은 원금을 갚으면' : '매달 같은 돈을 보내면',
    '매월 말에 갚는 고정금리 예시다. 연이율을 12로 나누고 거치 기간과 수수료, 원 단위 반올림은 생략했다.',
    [
      f('대출 원금', '만 원', 100, 100000, 1, 1200),
      f('연이율', '%', 0, 12, 0.01, 6),
      f('기간', '년', 1, 40, 1, 1),
    ],
    ([amount, annual, years]) => {
      const a = loanSchedule(amount, annual, years * 12, fixed);
      const last = a.at(-1);
      const series = [
        ['원금', a.map((p) => p.principal)],
        ['이자', a.map((p) => p.interest)],
      ];
      return view(
        curves(series, years * 12 + '회', '만 원 / 월', { xStart: '1회' }),
        `첫 달 ${fmt(a[0].payment)}만 원 → 마지막 달 ${fmt(last.payment)}만 원`,
        `첫 달 이자 ${fmt(a[0].interest)}만 원, 마지막 달 이자 ${fmt(last.interest)}만 원. 전체 이자는 약 ${fmt(a.reduce((s, p) => s + p.interest, 0))}만 원이다.`,
      );
    },
    { '30년 대출': [30000, 4, 30], 무이자: [1200, 0, 1] },
  );
}
export function allocation(common, extra, cost) {
  const own = (5 * common) / 100 + extra;
  const total = common + extra;
  const rate = (120 - cost) / total;
  return { own, total, rate, rights: own * rate };
}
const plan = (rights, price) =>
  bars([
    ['권리가액', rights, fmt(rights, 4) + '억 원'],
    ['조합원 분양가', price, fmt(price) + '억 원'],
  ]);
const difference = (price, rights) =>
  Math.abs(price - rights) < 1e-8
    ? '차액 0원'
    : (price < rights ? '권리가액 초과분 ' : '추정 분담금 ') + fmt(Math.abs(price - rights), 4) + '억 원';

export const money = {
  massing: lab(
    '같은 땅에 몇 층을 쌓을까?',
    '대지 1,000㎡에 같은 넓이의 지상층을 쌓았다. 왼쪽은 위에서, 오른쪽은 옆에서 본 모식도다. 모든 층을 용적률에 넣으며 인허가 조건은 고려하지 않는다.',
    [f('한 층의 면적', '㎡', 100, 800, 25, 400), f('지상 층수', '층', 1, 20, 1, 5)],
    ([foot, n]) => {
      const w = 132 * Math.sqrt(foot / 1000);
      const shape =
        box(24, 14, 132, 132, green, 0.09) +
        box(90 - w / 2, 80 - w / 2, w, w, green, 0.85) +
        line(210, 146, 380, 146) +
        seq(n, (i) => box(295 - w / 2, 145 - (i + 1) * 6.5, w, 5.5, amber)).join('') +
        label(90, 169, '건폐율 ' + fmt(foot / 10) + '%') +
        label(295, 169, '용적률 ' + fmt((foot * n) / 10) + '%');
      return view(
        svg(shape),
        `바닥면적 합계 ${fmt(foot * n)}㎡`,
        `건물이 덮지 않는 땅은 ${fmt(1000 - foot)}㎡다. 한 층을 더 올리면 용적률만 ${fmt(foot / 10)}%p 오른다.`,
      );
    },
    { '좁게 10층': [200, 10], '넓게 5층': [400, 5] },
  ),

  allocation: lab(
    '같은 비례율, 다른 분담금',
    '출발점은 수입에서 비용을 뺀 금액 120억 원, 전체 평가액 100억 원, 내 집 5억 원이다. 100%는 조정 전, 120%는 모두 20% 오른 경우다. 내 집만 더 오른 금액은 합계에도 더한다. 분양가는 8억 원으로 고정했다.',
    [
      f('일괄 조정 비율', '%', 80, 150, 1, 100),
      f('내 집만 추가 상승', '억 원', 0, 3, 0.1, 0),
      f('추가 공사비', '억 원', 0, 50, 1, 0),
    ],
    ([scale, extra, cost]) => {
      const { own, total, rate, rights } = allocation(scale, extra, cost);
      return view(
        plan(rights, 8),
        `비례율 ${pct(rate)} · ${difference(8, rights)}`,
        `내 몫은 ${fmt(own)}억 ÷ ${fmt(total)}억 = ${pct(own / total)}다. 나눌 돈 ${120 - cost}억 원에 이 몫을 곱하면 권리가액이 나온다.`,
      );
    },
    { '모두 20% 상승': [120, 0, 0], '공사비 20억 증가': [100, 0, 20], '내 집만 1억 상승': [100, 1, 0] },
  ),

  rights: lab(
    '분양가에서 얼마나 빼게 될까?',
    '같은 사업을 가정해 비례율을 직접 넣는 단순 추정이다. 옵션과 이주비 이자는 뺐다.',
    [
      f('평가액', '억 원', 1, 15, 0.1, 5),
      f('비례율', '%', 50, 160, 1, 90),
      f('분양가', '억 원', 3, 25, 0.1, 7),
    ],
    ([a, r, p]) =>
      view(
        plan((a * r) / 100, p),
        difference(p, (a * r) / 100),
        `평가액 ${fmt(a)}억 원에 ${r}%를 곱했다. 비례율이 1%p 오르면 권리가액은 ${fmt(a * 100)}만 원 늘어난다.`,
      ),
    { '비례율 110%': [5, 110, 7] },
  ),

  compound: lab(
    '이자를 다시 넣으면 언제 차이가 날까?',
    '매년 말 같은 이율이 적용되는 예시다. 단리는 이자를 따로 보관한다. 추가 납입과 세금은 없다.',
    [
      f('처음 넣은 돈', '만 원', 10, 10000, 10, 100),
      f('연이율', '%', 0, 15, 0.5, 10),
      f('기간', '년', 1, 40, 1, 20),
    ],
    ([a, r, n]) => {
      const fixed = seq(n + 1, (i) => a * (1 + (i * r) / 100)),
        reinvest = seq(n + 1, (i) => a * (1 + r / 100) ** i);
      return view(
        curves(
          [
            ['복리', reinvest],
            ['단리', fixed],
          ],
          n + '년',
          '만 원',
        ),
        `${n}년 뒤 차이 ${fmt(reinvest[n] - fixed[n])}만 원`,
        `복리는 ${fmt(reinvest[n])}만 원, 단리는 ${fmt(fixed[n])}만 원이다. 처음 한 해 동안은 두 금액이 같다.`,
      );
    },
    { '2년만 지나면': [100, 10, 2] },
  ),

  buying: lab(
    '월급으로 살 수 있는 장바구니 수',
    '지금 월급을 장바구니 100개 값으로 두고 한 해 뒤의 변화만 비교한다.',
    [f('월급 변화', '%', -10, 30, 1, 10), f('물가 변화', '%', -5, 30, 1, 5)],
    ([w, p]) =>
      view(
        bars([
          ['지난해', 100, '100개'],
          ['올해', (100 * (100 + w)) / (100 + p), fmt((100 * (100 + w)) / (100 + p)) + '개'],
        ]),
        `구매력 변화 ${pct((w - p) / (100 + p))}`,
        `월급은 ${fmt((100 + w) / 100)}배, 한 바구니 가격은 ${fmt((100 + p) / 100)}배다. 두 배율을 나눈 값이 구매력의 배율이다.`,
      ),
  ),

  annuity: loan(false),
  principal: loan(true),

  leverage: lab(
    '이틀의 수익률을 따로 바꿔 보자',
    '둘 다 100에서 시작한다. 매일 지수 등락률의 두 배를 정확히 따라간다고 가정하고 비용과 추적 오차는 뺐다.',
    [f('첫날 지수', '%', -30, 30, 1, 10), f('둘째 날 지수', '%', -30, 30, 0.01, -9.09)],
    ([a, b]) => {
      const path = (m) => [100, 100 + a * m, (100 + a * m) * (1 + (b * m) / 100)];
      const single = path(1),
        double = path(2);
      return view(
        curves(
          [
            ['지수', single],
            ['일일 2배', double],
          ],
          '둘째 날',
          '시작값 100',
          { low: 90, xStart: '시작' },
        ),
        `지수 ${fmt(single[2])} · 일일 2배 ${fmt(double[2])}`,
        `지수의 이틀 수익률을 두 배 하면 ${fmt(2 * (single[2] - 100))}%다. 매일 두 배로 맞춘 쪽은 첫날 마감값 ${double[1]}에서 다시 출발해 ${fmt(double[2] - 100)}%가 됐다.`,
      );
    },
    { '등락률의 합이 0': [10, -10], '이틀 연속 상승': [10, 10], '이틀 연속 하락': [-10, -10] },
  ),

  exposure: lab(
    '장이 끝나면 얼마를 조정할까?',
    '순자산 100, 지수 노출액 200에서 출발하는 가상 장부다. 비용은 생략했다.',
    [f('하루 지수 변화', '%', -40, 40, 1, 10)],
    ([r]) => {
      const before = 200 + 2 * r,
        target = 200 + 4 * r;
      return view(
        bars([
          ['조정 전 노출', before],
          ['목표 노출', target],
        ]),
        r === 0 ? '조정 없음' : `노출액을 ${fmt(Math.abs(2 * r))}만큼 ${r > 0 ? '늘린다' : '줄인다'}`,
        `순자산은 ${100 + 2 * r}, 조정 전 배율은 ${fmt(before / (100 + 2 * r))}배다. 바뀐 순자산의 두 배가 새 목표다.`,
      );
    },
    { '하락한 날': [-10] },
  ),

  shop: lab(
    '커피를 몇 잔 팔아야 월세가 나올까?',
    '고정비는 월세뿐이다. 한 잔 팔 때마다 같은 재료비가 들고 남는 재고는 없다고 가정했다.',
    [
      f('월세', '만 원', 10, 500, 10, 100),
      f('판매가', '원', 1000, 9000, 100, 5000),
      f('재료비', '원', 500, 5000, 100, 2000),
    ],
    ([rent, price, cost]) => {
      const margin = price - cost,
        count = margin > 0 ? Math.ceil((rent * 10000) / margin) : null;
      const end = count ? Math.ceil(count * 1.3) : 500;
      const plot = curves(
        [
          ['매출', [0, (end * price) / 10000]],
          ['비용', [rent, rent + (end * cost) / 10000]],
        ],
        fmt(end) + '잔',
        '만 원',
      );
      return view(
        plot,
        count ? `${fmt(count)}잔부터 적자를 벗어난다` : '판매량을 늘려도 월세를 충당할 수 없다',
        count
          ? `한 잔에 ${fmt(margin)}원이 남는다. ${fmt(count - 1)}잔이면 ${fmt(rent * 10000 - (count - 1) * margin)}원이 모자란다.`
          : `재료비를 빼면 한 잔당 ${fmt(margin)}원이다.`,
      );
    },
    { '재료비와 판매가가 같다면': [100, 3000, 3000] },
  ),

  ownership: lab(
    '장비를 빌릴까, 직접 돌릴까?',
    '같은 시간에 같은 양의 일을 끝내는 두 장비를 가정했다. 고정비는 나중에 되팔 값을 뺀 금액이다.',
    [
      f('고정비', '만 원', 50, 3000, 50, 300),
      f('직접 운용', '원/시간', 0, 3000, 100, 500),
      f('대여료', '원/시간', 100, 6000, 100, 2000),
      f('사용 시간', '시간', 100, 10000, 100, 3000),
    ],
    ([fixed, own, rent, h]) => {
      const a = fixed + (own * h) / 10000,
        b = (rent * h) / 10000;
      return view(
        curves(
          [
            ['구매', [fixed, a]],
            ['대여', [0, b]],
          ],
          fmt(h) + '시간',
          '만 원',
        ),
        `구매 ${fmt(a)}만 원 · 대여 ${fmt(b)}만 원`,
        rent > own
          ? `두 선이 만나는 시점은 약 ${fmt((fixed * 10000) / (rent - own))}시간이다.`
          : '직접 운용하는 시간당 비용이 대여료 이상이라 두 선이 만나지 않는다.',
      );
    },
    { '사용량이 적다면': [300, 500, 2000, 500] },
  ),

  rental: lab(
    '비싼 GPU가 더 싸지는 경우',
    '같은 작업을 A는 시간당 2천 원, B는 3천 원에 처리한다고 하자. 준비하는 동안도 과금되며 저장 비용은 뺐다.',
    [
      f('A 연산 시간', '시간', 1, 12, 0.5, 3),
      f('B 연산 시간', '시간', 1, 12, 0.5, 1.5),
      f('공통 준비 시간', '시간', 0, 6, 0.5, 0),
    ],
    ([a, b, p]) => {
      const x = (a + p) * 2000,
        y = (b + p) * 3000;
      return view(
        bars([
          ['A', x, fmt(x) + '원'],
          ['B', y, fmt(y) + '원'],
        ]),
        x === y ? '두 요금이 같다' : `${x < y ? 'A' : 'B'}가 ${fmt(Math.abs(x - y))}원 저렴하다`,
        '준비에 한 시간을 더 쓰면 A는 2천 원, B는 3천 원이 더 든다.',
      );
    },
    { '준비 2시간': [3, 1.5, 2] },
  ),

  cliff: lab(
    '첫 확정일에 몇 개가 들어올까?',
    '총 480개를 48개월에 걸쳐 매월 10개씩 확정하는 예시다. 첫 확정일에는 앞선 기간의 몫도 한꺼번에 반영한다.',
    [f('지난 개월 수', '개월', 0, 48, 1, 11), f('첫 확정 시점', '개월', 1, 24, 1, 12)],
    ([m, c]) => {
      const earned = m < c ? 0 : 10 * m;
      const plot =
        seq(48, (i) =>
          box(
            8 + i * 8,
            136 - (i + 1) * 2.5,
            7,
            (i + 1) * 2.5,
            i + 1 < c ? 'var(--border-strong)' : i + 1 <= m ? green : amber,
            i + 1 <= m ? 1 : 0.35,
          ),
        ).join('') +
        line(8 + 8 * m, 9, 8 + 8 * m, 138, 'currentColor', 2) +
        label(8, 158, '시작', 'start') +
        label(392, 158, '48개월', 'end');
      return view(
        svg(plot, 165),
        `${m}개월 경과 · ${earned}개 확정`,
        `세로선은 현재 시점이다. 회색 막대는 첫 확정일까지 보류된 누적분이다. ${c}개월을 채운 순간 ${10 * c}개가 확정된다.`,
      );
    },
    { '첫해를 채우면': [12, 12], '2년 뒤': [24, 12] },
  ),
};
