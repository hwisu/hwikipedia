import {
  field as f,
  lab,
  view,
  fmt,
  pct,
  seq,
  curves,
  bars,
  svg,
  box,
  label,
  green,
  amber,
} from './plots.js';

export const atLeastOne = (probability, n) => (n === 0 ? 0 : -Math.expm1(n * Math.log1p(-probability)));
export function drawDice(n, random = Math.random) {
  const counts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < n; i++) counts[Math.floor(random() * 6)]++;
  return counts;
}
export const experiments = {
  rare: lab(
    '백 번이면 한 번은 꼭 나올까?',
    '시행마다 성공 확률이 같고 결과는 서로 독립이다. 그래프는 한 번 이상 성공할 확률을 보여 준다.',
    [f('한 번의 성공률', '%', 0, 100, 0.1, 1), f('시행 횟수', '회', 1, 1000, 1, 100)],
    ([p, n]) => {
      const prob = atLeastOne(p / 100, n);
      const points = seq(n + 1, (i) => atLeastOne(p / 100, i) * 100);
      const display = prob >= 0.99995 && p < 100 ? '99.99% 초과' : pct(prob);
      return view(
        curves([['한 번 이상 성공', points]], n + '회', '%', { high: 100 }),
        `한 번 이상 성공할 확률 ${display}`,
        `성공 횟수의 기댓값은 ${fmt((p * n) / 100, 3)}회다. 한 번도 성공하지 못할 확률은 ${prob > 0.99995 && p < 100 ? '0.01% 미만' : pct(1 - prob)}다.`,
      );
    },
    { '절반을 넘는 순간': [1, 69], '300번 뽑기': [1, 300] },
  ),

  dice: {
    ...lab(
      '기댓값 3.5가 눈금에 없는 주사위',
      '버튼을 누를 때마다 주사위를 새로 던진다. 횟수를 늘려도 매번 평균이 더 가까워진다는 보장은 없다.',
      [f('던질 횟수', '회', 1, 1000, 1, 30)],
      ([n], run) => {
        const counts = run ? drawDice(n) : Array(6).fill(n / 6);
        const mean = counts.reduce((s, c, i) => s + c * (i + 1), 0) / n;
        return view(
          bars(counts.map((v, i) => [i + 1 + '점', v, fmt(v) + '회'])),
          run ? `${n}번 던진 평균 ${fmt(mean, 3)}점` : '던지기 전 · 이론상 평균 3.5점',
          run
            ? `3.5와의 거리는 ${fmt(Math.abs(mean - 3.5), 3)}점이다. 같은 횟수로 다시 던져 보자.`
            : '같은 확률로 나오는 여섯 눈의 기대 횟수다.',
        );
      },
      { '한 번': [1], '천 번': [1000] },
    ),
    action: '다시 던지기',
  },

  pyramid: lab(
    '한 세대가 나이 드는 모습을 따라가 보자',
    '가상 마을의 두 집단을 양쪽에 놓았다. 한 칸은 5세다. 기준 연도 주민만 추적하고 출생·사망·이동은 생략했다. 빈칸은 새로 태어날 세대를 계산하지 않은 자리다.',
    [f('기준 연도 이후', '년', 0, 20, 5, 0)],
    ([years]) => {
      const shift = years / 5;
      const a = [34, 43, 53, 48, 62, 71, 123, 69, 65, 61, 52, 38],
        b = [31, 45, 51, 53, 55, 74, 110, 76, 60, 60, 48, 44];
      const plot =
        label(104, 17, 'A 집단 (명)') +
        label(296, 17, 'B 집단 (명)') +
        seq(16, (i) => {
          const j = i - shift,
            y = 303 - i * 18,
            color = j === 6 ? amber : green;
          return (
            label(200, y + 5, `${i * 5}–${i * 5 + 4}`) +
            (j < 0 || j >= a.length
              ? ''
              : box(164 - a[j], y - 7, a[j], 14, color) +
                box(236, y - 7, b[j], 14, color) +
                label(159 - a[j], y + 5, a[j], 'end') +
                label(241 + b[j], y + 5, b[j], 'start'))
          );
        }).join('');
      return view(
        svg(plot, 320),
        `기준 연도 30~34세 → ${30 + years}~${34 + years}세`,
        '주황색 두 막대는 같은 233명이다. 실제 인구 자료에서는 그 사이에 나가거나 들어온 사람도 센다.',
      );
    },
    { '10년 뒤': [10] },
  ),

  dependency: lab(
    '고령 인구는 그대로인데 비율이 달라진다',
    '0~14세는 20명으로 고정했다. 취업 여부는 따지지 않는 나이 기준의 비교다.',
    [f('15~64세', '명', 10, 150, 1, 60), f('65세 이상', '명', 0, 80, 1, 20)],
    ([adults, older]) =>
      view(
        bars([
          ['전체 주민', adults + older + 20],
          ['15~64세', adults],
          ['65세 이상', older],
        ]),
        `노년부양비 ${fmt((older / adults) * 100, 1)}명 · 고령 인구 비중 ${pct(older / (adults + older + 20))}`,
        `앞의 값은 15~64세 100명당 인원이다. 뒤의 값은 전체 ${adults + older + 20}명 중 차지하는 비율이다.`,
      ),
  ),

  pixels: lab(
    '이 원화는 얼마나 키워 찍을 수 있을까?',
    '원화를 가로로 자르거나 새 픽셀을 보간하지 않고 같은 파일을 인쇄한다. 원본 픽셀은 가장 가까운 정수로 반올림했다.',
    [
      f('원화 폭', 'cm', 5, 80, 1, 20),
      f('스캔 해상도', 'ppi', 100, 1200, 50, 600),
      f('인쇄 폭', 'cm', 5, 160, 1, 40),
    ],
    ([source, ppi, width]) => {
      const pixels = Math.round((source * ppi) / 2.54),
        effective = (pixels * 2.54) / width;
      return view(
        bars([
          ['원화 폭', source, source + 'cm'],
          ['인쇄 폭', width, width + 'cm'],
        ]),
        `가로 ${fmt(pixels)}픽셀 · 인쇄 시 약 ${fmt(effective, 1)}ppi`,
        `300ppi로 배치하면 가로 약 ${fmt((pixels * 2.54) / 300, 1)}cm다. 이 계산은 선명도 자체를 보장하지 않는다.`,
      );
    },
  ),

  work: lab(
    '마지막 한 장을 그릴 수 있는 날',
    '오늘부터 마감일까지의 작업 가능 일수만 센다. 교정과 제출에 쓸 날을 먼저 빼고 하루 평균 진도를 적용한다.',
    [
      f('남은 원화', '장', 1, 40, 1, 5),
      f('가능한 날', '일', 1, 90, 1, 7),
      f('교정·제출', '일', 0, 10, 1, 2),
      f('하루 진도', '장', 0.1, 3, 0.1, 1),
    ],
    ([n, days, reserve, speed]) => {
      const drawing = Math.ceil((n * 10) / Math.round(speed * 10)),
        delta = days - drawing - reserve;
      return view(
        bars([
          ['남은 날', days],
          ['그림과 마무리', drawing + reserve],
        ]),
        delta === 0 ? '마감일에 딱 맞는다' : `${Math.abs(delta)}일 ${delta < 0 ? '부족' : '여유'}`,
        `그림에 ${drawing}일, 교정과 제출에 ${reserve}일이 필요하다. 부분 작업은 다음 날 이어서 할 수 있다고 봤다.`,
      );
    },
    { '하루 0.4장씩': [8, 21, 3, 0.4] },
  ),

  criticalpath: lab(
    '표지를 하루 먼저 끝내면',
    '표지와 본문은 동시에 시작한다. 둘이 끝나는 대로 인쇄를 시작하며 쉬는 날은 없다.',
    [f('표지', '일', 1, 12, 1, 3), f('본문', '일', 1, 12, 1, 5), f('인쇄', '일', 1, 6, 1, 2)],
    ([a, b, c]) => {
      const ready = Math.max(a, b),
        k = 300 / (ready + c);
      const plot = [
        ['표지', 0, a],
        ['본문', 0, b],
        ['인쇄', ready, c],
      ]
        .map(
          ([name, start, n], i) =>
            label(58, 28 + i * 39, name, 'end') +
            box(
              70 + start * k,
              9 + i * 39,
              n * k,
              25,
              i === 2 ? amber : green,
              i !== 2 && n < ready ? 0.4 : 1,
            ),
        )
        .join('');
      return view(
        svg(plot + label(70, 136, '시작', 'start') + label(370, 136, ready + c + '일', 'end'), 148),
        `${ready}일 뒤 인쇄 시작 · 총 ${ready + c}일`,
        a === b
          ? '둘이 동시에 끝난다. 한쪽만 앞당겨도 인쇄 시작일은 그대로다.'
          : `${a > b ? '본문' : '표지'}는 ${Math.abs(a - b)}일까지 늦어져도 된다. 주황색이 인쇄 기간이다.`,
      );
    },
    { '본문을 사흘 줄이면': [3, 2, 2] },
  ),

  gear: lab(
    '페달을 같은 속도로 밟는다면',
    '내장 기어가 없고 바퀴가 미끄러지지 않는다고 가정한다. 한 바퀴에 가는 거리를 기준으로 본다.',
    [
      f('앞 톱니', '개', 24, 60, 1, 48),
      f('뒤 톱니', '개', 10, 52, 1, 16),
      f('바퀴 둘레', 'm', 1, 2.5, 0.05, 2),
      f('페달 회전', 'rpm', 30, 120, 0.1, 80),
    ],
    ([a, b, w, r]) =>
      view(
        bars([
          ['바퀴 한 바퀴', w, w + 'm'],
          ['페달 한 바퀴', (w * a) / b, fmt((w * a) / b) + 'm'],
        ]),
        `기어비 ${fmt(a / b)} · 시속 ${fmt(((w * a) / b) * r * 0.06)}km`,
        `분당 이동 거리는 ${fmt(((w * a) / b) * r)}m다. 뒤 톱니 수를 늘리면 같은 속도를 유지하는 데 더 많은 페달 회전이 필요하다.`,
      ),
    { '작은 바퀴': [48, 16, 1.5, 80] },
  ),

  dough: lab(
    '발효종 안의 물까지 세어 보기',
    '발효종은 밀가루와 물을 같은 무게로 섞었다. 소금과 기름은 이 계산에서 뺐다.',
    [
      f('따로 넣은 밀가루', 'g', 100, 1200, 10, 450),
      f('따로 넣은 물', 'g', 50, 1000, 0.5, 300),
      f('발효종', 'g', 0, 400, 10, 100),
    ],
    ([a, b, s]) =>
      view(
        bars([
          ['밀가루 합계', a + s / 2, fmt(a + s / 2) + 'g'],
          ['물 합계', b + s / 2, fmt(b + s / 2) + 'g'],
        ]),
        `수화율 ${pct((b + s / 2) / (a + s / 2))}`,
        `발효종을 빼고 계산한 수화율은 ${pct(b / a)}다. 발효종에서 물과 밀가루가 각각 ${s / 2}g씩 더해진다.`,
      ),
  ),

  espresso: lab(
    '잔에 담긴 고형물은 몇 g일까?',
    '음료 질량에 측정한 고형물 농도를 곱하고 원두 질량으로 나눠 수율을 추정한다. 농도는 무게 기준이다.',
    [f('원두', 'g', 12, 24, 0.5, 18), f('음료', 'g', 15, 60, 1, 36), f('농도', '%', 2, 15, 0.1, 8)],
    ([dose, drink, tds]) =>
      view(
        bars([
          ['원두', dose, dose + 'g'],
          ['음료에 녹은 고형물', (drink * tds) / 100, fmt((drink * tds) / 100, 3) + 'g'],
        ]),
        `추출 수율 ${fmt((drink * tds) / dose)}% · 질량비 1 대 ${fmt(drink / dose)}`,
        (drink * tds) / dose > 35
          ? '수율이 매우 크게 나온다. 농도 단위와 음료 무게를 함께 확인해 보자.'
          : '같은 무게로 내려도 농도가 달라지면 원두에서 나온 고형물의 양도 달라진다.',
      ),
    { '농도 10%': [18, 36, 10] },
  ),
};
