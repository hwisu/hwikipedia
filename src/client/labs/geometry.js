import { arm, solveArm, displacement } from '../physics.js';
import {
  field as f,
  lab,
  view,
  fmt,
  seq,
  curves,
  svg,
  box,
  line,
  dot,
  label,
  green,
  amber,
  radians,
} from './plots.js';

export function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((pair) => {
      const v = parseInt(pair, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(fg, bg) {
  return lab(
    '글자색을 한 칸만 바꾸면',
    '불투명한 sRGB 두 색을 비교한다. 일반 크기 본문의 WCAG AA 판정에는 반올림 전 명암비를 쓴다.',
    [
      { label: '글자색', value: fg, type: 'color' },
      { label: '바탕색', value: bg, type: 'color' },
    ],
    ([ink, paper]) => {
      const a = luminance(ink),
        b = luminance(paper);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      return view(
        `<div class="lab-sample" style="background:${paper};color:${ink}" aria-hidden="true">어느 날, 작은 숲에 비가 내렸다.</div>`,
        `${fmt(ratio, 3)} 대 1 · 일반 본문 AA ${ratio >= 4.5 ? '충족' : '미달'}`,
        `상대 휘도는 글자 ${fmt(a, 4)}, 바탕 ${fmt(b, 4)}다. 밝은 쪽과 어두운 쪽에 각각 0.05를 더한 뒤 나눈다.`,
      );
    },
    {
      '한 톤 진한 회색': ['#767676', '#ffffff'],
      '빨강과 초록': ['#ff0000', '#00ff00'],
      '검정과 흰색': ['#000000', '#ffffff'],
    },
  );
}
function armPlot(poses, x, y) {
  const k = 1.8,
    px = (v) => 200 + k * v,
    py = (v) => 116 - k * v;
  const base =
    `<circle cx="200" cy="116" r="54" stroke="${green}" stroke-width="72" fill="none" opacity=".09"/>` +
    line(80, 116, 320, 116) +
    line(200, 12, 200, 220) +
    label(346, 121, 'x') +
    label(208, 14, 'y', 'start');
  return svg(
    base +
      poses
        .map(([a, b], i) => {
          const [u, v] = arm(a, b),
            color = i ? amber : green,
            dash = i ? '6 4' : '';
          return (
            line(200, 116, px(u), py(v), color, 4, dash) +
            line(px(u), py(v), px(x), py(y), color, 4, dash) +
            dot(px(u), py(v), 6, color)
          );
        })
        .join('') +
      dot(200, 116, 5, 'currentColor') +
      dot(px(x), py(y), 5, poses.length ? green : amber),
    232,
  );
}
function spring(c) {
  return lab(
    '손을 놓은 뒤 2초',
    '스프링 상수는 100 N/m다. 평형점에서 1cm 당겨 정지 상태로 놓았다. 점선은 같은 질량의 임계 감쇠다.',
    [f('질량', 'kg', 0.5, 4, 0.5, 1), f('감쇠 계수', 'N·s/m', 0, 70, 1, c)],
    ([m, d]) => {
      const threshold = 2 * Math.sqrt(100 * m),
        z = d / threshold;
      const samples = (q) => seq(201, (i) => displacement(i / 100, q, Math.sqrt(100 / m)));
      return view(
        curves(
          [
            ['현재 위치', samples(z)],
            ['임계 감쇠', samples(1)],
          ],
          '2초',
          '변위 (cm)',
          { low: -1, high: 1 },
        ),
        `감쇠비 ${fmt(z, 3)} · ${z === 0 ? '무감쇠' : z === 1 ? '임계 감쇠' : z < 1 ? '부족 감쇠' : '과감쇠'}`,
        `이 질량의 임계 감쇠 계수는 ${fmt(threshold)} N·s/m다. 그래프에서 0 아래로 내려가면 평형점을 지나친 순간이 있다.`,
      );
    },
    { '부족 감쇠': [1, 10], '임계 감쇠': [1, 20], 과감쇠: [1, 40] },
  );
}

export const geometry = {
  contrast: contrast('#777777', '#ffffff'),
  luminance: contrast('#ff0000', '#00ff00'),
  spring: spring(10),
  critical: spring(20),

  forward: lab(
    '어깨와 팔꿈치를 따로 돌려 보자',
    '두 막대의 길이는 30cm와 20cm다. 오른쪽을 0°로 두고 반시계 방향을 양수로 쓴다. 색칠한 고리가 손끝의 활동 범위다.',
    [f('어깨 각도', '°', -180, 180, 1, 90), f('팔꿈치 상대각', '°', -180, 180, 1, 90)],
    ([first, second]) => {
      const pose = [radians(first), radians(second)],
        [u, v, x, y] = arm(...pose);
      return view(
        armPlot([pose], x, y),
        `손끝 (${fmt(x)}, ${fmt(y)}) cm`,
        `팔꿈치는 (${fmt(u)}, ${fmt(v)}) cm에 있다. 두 번째 막대는 바닥을 기준으로 ${first + second}°를 향한다.`,
      );
    },
    { '곧게 펴기': [0, 0], '끝까지 접기': [0, 180] },
  ),

  inverse: lab(
    '손끝은 같은데 팔꿈치는 어디로 갈까?',
    '목표점의 두 좌표를 바꿔 보자. 두 막대는 30cm와 20cm다. 평면에서 관절 제한이나 장애물 없이 손끝 위치만 맞춘다.',
    [f('목표 x', 'cm', -55, 55, 1, 30), f('목표 y', 'cm', -55, 55, 1, 20)],
    ([x, y]) => {
      const poses = solveArm(x, y);
      return view(
        armPlot(poses, x, y),
        `거리 ${fmt(Math.hypot(x, y))}cm · 가능한 자세 ${poses.length}개`,
        poses.length
          ? poses
              .map(
                ([a, b], i) =>
                  `${i ? '점선' : '실선'}은 어깨 ${fmt((a * 180) / Math.PI, 1)}°, 팔꿈치 ${fmt((b * 180) / Math.PI, 1)}°`,
              )
              .join(' / ')
          : '목표점이 고리 밖이다. 끝까지 접으면 10cm, 끝까지 펴면 50cm가 된다.',
      );
    },
    { '바깥 경계': [50, 0], '너무 가까운 점': [5, 0], '너무 먼 점': [45, 35] },
  ),

  moment: lab(
    '손잡이와 힘이 이루는 각도',
    '초록색은 렌치, 주황색은 미는 방향이다. 회전축에서 힘의 작용선까지 그은 점선이 모멘트 암이다.',
    [f('렌치 길이', 'cm', 10, 40, 1, 30), f('힘', 'N', 5, 80, 5, 40), f('각도', '°', 0, 90, 1, 90)],
    ([length, force, angle]) => {
      const a = radians(angle),
        c = Math.cos(a),
        s = Math.sin(a),
        w = length * 4,
        x = 90 + w,
        h = w * s;
      const plot =
        line(90, 112, x, 112, green, 9) +
        dot(90, 112, 8, 'currentColor') +
        line(x, 112, x - w * c * c, 112 + w * c * s, amber, 1.5) +
        line(90, 112, x - w * c * c, 112 + w * c * s, 'currentColor', 2, '4 4') +
        line(x, 112, x + 75 * c, 112 - 75 * s, amber, 4) +
        dot(x, 112, 4, amber) +
        [1, -1]
          .map((dir) =>
            line(x + 75 * c, 112 - 75 * s, x + 62 * c + dir * 6 * s, 112 - 62 * s + dir * 6 * c, amber, 3),
          )
          .join('');
      return view(
        svg(plot, 204),
        `모멘트 암 ${fmt(h / 4)}cm · 토크 ${fmt((force * h) / 400)} N·m`,
        `힘을 직각으로 줄 때 최대 토크는 ${fmt((length * force) / 100)} N·m다. 렌치 길이가 같아도 각도에 따라 점선 길이가 달라진다.`,
      );
    },
    { '비스듬히 밀기': [30, 40, 30], '축을 따라 밀기': [30, 40, 0] },
  ),

  angle: lab(
    '같은 자리에서 얼마나 담길까?',
    '직선이 직선으로 찍히는 이상적인 렌즈를 가정했다. 카메라와 평행한 3m 앞 벽에서 가로로 보이는 범위다.',
    [f('센서 폭', 'mm', 12, 44, 1, 36), f('초점 거리', 'mm', 14, 120, 1, 50)],
    ([sensor, focal]) => {
      const half = sensor / (2 * focal),
        px = half * 105;
      const plot =
        `<path d="M200 141 L${200 - px} 36 H${200 + px}Z" fill="${green}" opacity=".15"/>` +
        line(15, 36, 385, 36) +
        line(200 - px, 36, 200 + px, 36, amber, 5) +
        dot(200, 141) +
        label(200, 20, '벽') +
        label(200, 165, '카메라');
      return view(
        svg(plot),
        `가로 화각 ${fmt((360 / Math.PI) * Math.atan(half), 1)}° · 폭 ${fmt(6 * half)}m`,
        '렌즈를 그대로 두고 센서 폭을 절반으로 줄이면 주황색으로 표시한 벽의 길이도 절반으로 줄어든다.',
      );
    },
    { '센서 폭 절반': [18, 50], '초점 거리 두 배': [36, 100] },
  ),

  bleed: lab(
    '칼이 지나가는 선 안팎',
    '바깥 주황색은 잘려 나갈 도련, 초록 선은 완성 크기, 안쪽은 주요 내용을 둘 안전 영역이다. 제본 여유는 별도로 본다.',
    [
      f('완성 폭', 'mm', 100, 350, 1, 200),
      f('높이', 'mm', 100, 350, 1, 250),
      f('한쪽 도련', 'mm', 0, 10, 1, 3),
      f('안전 여백', 'mm', 2, 25, 1, 10),
    ],
    ([w, h, b, m]) => {
      const k = Math.min(360 / (w + 2 * b), 220 / (h + 2 * b));
      const rect = (pad, color) =>
        box(200 - (w / 2 + pad) * k, 120 - (h / 2 + pad) * k, (w + 2 * pad) * k, (h + 2 * pad) * k, color);
      const plot =
        rect(b, amber) +
        rect(0, green) +
        rect(-1, 'var(--surface)') +
        rect(-m, 'var(--surface-selected)') +
        label(200, 125, '안전 영역');
      return view(
        svg(plot, 240),
        `도련 포함 ${w + 2 * b} × ${h + 2 * b}mm`,
        `안전 영역은 ${w - 2 * m} × ${h - 2 * m}mm다. 도련을 늘려도 완성 폭은 ${w}mm 그대로다.`,
      );
    },
    { '도련 확대': [200, 250, 10, 10], A4: [210, 297, 3, 10] },
  ),
};
