import {
  mint,
  gold,
  pink,
  ink,
  paper,
  dim,
  rail,
  panel,
  scene,
  many,
  mix,
  num,
  rect,
  circle,
  path,
  line,
  txt,
  arrow,
  ring,
  cross,
  axis,
} from './draw.js';
import { arm, solveArm } from '../physics.js';

function links(cx, cy, scale, a, b, upper, lower) {
  const [x, y, X, Y] = arm(a, b);
  const u = cx + x * scale,
    v = cy - y * scale,
    s = cx + X * scale,
    h = cy - Y * scale;
  return (
    line(cx, cy, u, v, upper, 9) +
    line(u, v, s, h, lower, 8) +
    ring(u, v, upper, 7) +
    ring(cx, cy, paper, 8) +
    circle(s, h, 6, paper)
  );
}

// One update moves 60% of the measured error. Both histories start at zero.
export function feedback(lag) {
  const history = [0];
  for (let i = 0; i < 8; i++) history.push(history[i] + 0.6 * (1 - history[Math.max(0, i - lag)]));
  return history;
}
const traces = [feedback(0), feedback(1)];
export const robotics = {
  joints: scene(
    '팔꿈치를 90° 더 굽히면 어디로 갈까?',
    '어깨부터 팔꿈치까지는 30cm, 팔꿈치부터 손끝까지는 20cm다. 어깨를 원점으로 두고 손끝의 좌표를 읽어 보자.',
    [
      '두 관절 각도가 모두 0°다. 두 막대가 나란히 오른쪽을 향해 손끝은 (50, 0)에 있다.',
      '어깨만 45° 돌렸다. 팔꿈치를 움직이지 않아도 두 번째 막대가 함께 돈다.',
      '어깨가 90°에 왔다. 팔꿈치 각도는 아직 0°라서 손끝이 (0, 50)에 있다.',
      '어깨를 고정하고 팔꿈치만 45° 굽혔다. 둘째 막대가 왼쪽 위를 가리킨다.',
      '팔꿈치도 90°가 됐다. 둘째 막대는 처음 방향에서 180° 돌아 손끝은 (−20, 30)에 온다.',
    ],
    (t) => {
      const a = (Math.min(t, 2) * Math.PI) / 4,
        b = (Math.max(0, t - 2) * Math.PI) / 4;
      const [, , x, y] = arm(a, b);
      return (
        axis(54, 169, 362) +
        line(154, 20, 154, 187, rail, 1.6, '4 6') +
        path('M294 169 A140 140 0 0 0 154 29 A56 56 0 0 0 98 85', rail, 1.5, '3 5') +
        links(154, 169, 2.8, a, b, mint, gold) +
        txt(395, 32, '어깨 ' + Math.round((a * 180) / Math.PI) + '°', mint, 16, 'end') +
        txt(395, 59, '팔꿈치 ' + Math.round((b * 180) / Math.PI) + '°', gold, 16, 'end') +
        txt(210, 203, `손끝 (${num(x)}, ${num(y)}) cm`, paper, 17)
      );
    },
  ),
  elbows: scene(
    '두 자세가 하나로 겹치는 순간',
    '어깨 높이에서 목표를 점점 멀리 옮긴다. 길이가 30cm, 20cm인 두 막대를 잇고 손끝 위치만 맞춘다. 관절 각도에는 제한이 없다.',
    [
      '30cm 앞에 손을 댄다. 팔꿈치가 위에 있어도 아래에 있어도 손끝 위치는 같다.',
      '40cm로 옮기니 두 팔꿈치가 서로 가까워진다. 아직 두 가지 자세가 가능하다.',
      '50cm에서 두 막대가 일직선으로 펴진다. 두 자세가 하나로 겹쳤다.',
      '55cm는 팔 길이보다 5cm 멀다. 팔을 어떻게 꺾어도 손끝이 닿지 않는다.',
    ],
    (t) => {
      const d = t <= 2 ? 30 + 10 * t : 50 + 5 * (t - 2),
        poses = solveArm(d, 0),
        tx = 60 + 5 * d;
      return (
        axis(26, 111, 386) +
        line(310, 31, 310, 188, rail, 1.5, '3 4') +
        txt(310, 17, '한계 50cm', dim, 14) +
        (poses.length
          ? poses.map(([a, b], i) => links(60, 111, 5, a, b, i ? mint : gold, i ? mint : gold)).join('')
          : links(60, 111, 5, 0, 0, rail, rail)) +
        circle(tx, 111, 11, 'none', poses.length ? paper : pink, 2) +
        (poses.length ? '' : cross(tx, 111)) +
        txt(22, 202, '목표 ' + num(d) + 'cm', paper, 16, 'start') +
        txt(
          398,
          202,
          poses.length ? '가능한 자세 ' + poses.length + '개' : '도달 불가',
          poses.length ? mint : pink,
          16,
          'end',
        )
      );
    },
  ),
  tangent: scene(
    '팔이 향하는 쪽과 손끝이 움직이는 쪽',
    '길이 0.5m의 막대를 초당 2라디안씩 반시계 방향으로 돌린다. 화살표는 그 순간 끝점의 속도다.',
    [
      '막대는 오른쪽을 향하지만 끝점은 위로 움직인다. 수평 속도는 0이다.',
      '30° 돌면 끝점은 왼쪽 위로 움직인다. 속도 화살표는 막대와 계속 직각이다.',
      '60°에서는 위쪽 성분보다 왼쪽 성분이 더 크다. 속력은 여전히 초당 1m다.',
      '막대가 위쪽을 향하는 순간에는 끝점이 왼쪽으로만 움직인다.',
    ],
    (t) => {
      const a = (t * Math.PI) / 6,
        c = Math.cos(a),
        s = Math.sin(a),
        x = 114 + 115 * c,
        y = 163 - 115 * s;
      return (
        path('M229 163 A115 115 0 0 0 114 48', rail, 2, '4 5') +
        axis(70, 163, 242) +
        line(114, 163, 114, 25, rail, 1.5, '4 5') +
        line(114, 163, x, y, dim, 7) +
        ring(114, 163, paper, 9) +
        arrow(x, y, x - 75 * s, y - 75 * c, gold, 4) +
        circle(x, y, 6, gold) +
        txt(337, 42, '속도 (m/s)', dim, 15) +
        txt(337, 84, '왼쪽  ' + s.toFixed(2), gold) +
        txt(337, 116, '위쪽  ' + c.toFixed(2), gold) +
        txt(337, 163, '속력  1.00', paper) +
        txt(114, 199, Math.round(30 * t) + '°', paper, 17)
      );
    },
  ),
  clearance: scene(
    '벽을 넓히면 로봇을 점으로 그려도 된다',
    '위는 반지름 20cm인 원형 로봇이다. 아래는 벽을 20cm 넓힌 지도에 같은 로봇의 중심만 찍었다. 접촉도 충돌로 센다.',
    [
      '중심과 실제 벽 사이는 50cm다. 로봇 앞쪽에는 30cm가 남아 있다.',
      '중심이 벽에서 30cm 떨어졌다. 위쪽 몸체와 아래쪽 중심점 모두 경계까지 10cm를 남겨 뒀다.',
      '중심이 벽에서 20cm 떨어진 순간 몸체가 벽에 닿는다. 아래쪽 점도 넓힌 벽의 경계에 닿았다.',
      '10cm까지 밀어 넣은 가상 위치다. 실제 몸체와 벽이 겹치고, 지도에서도 점이 금지 영역 안에 있다.',
    ],
    (t) => {
      const d = t <= 1 ? 50 - 20 * t : 40 - 10 * t,
        x = 332 - 1.8 * d,
        c = d <= 20 ? pink : mint;
      return (
        many(2, (i) => {
          const y = 49 + i * 96;
          return (
            txt(18, y, i ? '중심점' : '몸체', dim, 16, 'start') +
            axis(90, y, 332) +
            rect(332, y - 41, 69, 82, rail, 2) +
            txt(368, y, '벽', paper, 15) +
            (i
              ? rect(296, y - 41, 36, 82, '#724447', 1) +
                many(8, (j) => line(298, y - 35 + j * 10, 330, y - 35 + j * 10, pink, 1, '2 4'))
              : circle(x, y, 36, panel, c, 2)) +
            line(296, y - 41, 296, y + 41, pink, 1.5, '4 4') +
            circle(x, y, 5, c)
          );
        }) +
        txt(20, 206, '중심과 벽 사이 ' + num(d) + 'cm', paper, 15, 'start') +
        txt(395, 206, d > 20 ? '여유 ' + num(d - 20) + 'cm' : d === 20 ? '접촉' : '겹침', c, 16, 'end')
      );
    },
  ),
  collision: scene(
    '처음과 끝만 검사하면 놓치는 것',
    '같은 곳에서 출발해 같은 곳에서 멈추는 두 경로다. 로봇의 크기만큼 장애물을 미리 넓혀서 중심점이 지나는 길만 살펴본다.',
    [
      '출발점과 도착점은 모두 장애물 밖에 있다. 두 지점만 보면 어느 쪽도 문제가 없어 보인다.',
      '직선 경로는 장애물로 다가가고, 곡선 경로는 미리 위로 휜다.',
      '절반 지점이다. 직선 경로는 장애물 한가운데를 지나지만 위로 돌아간 경로는 안전하다.',
      '두 점 모두 장애물을 지났다. 직선이 충돌한 구간을 붉은 선으로 남겼다.',
      '도착점에서 두 점은 다시 겹친다. 도착한 모습만 보면 도중의 충돌을 알 수 없다.',
    ],
    (t) => {
      const u = t / 4,
        x = 43 + 334 * u,
        y = 147 - 105 * Math.sin(Math.PI * u);
      const blocked = x >= 170 && x <= 250;
      const curve =
        'M43 147' +
        many(65, (i) => `L${num(43 + (334 * i) / 64)} ${num(147 - 105 * Math.sin((Math.PI * i) / 64))}`);
      return (
        rect(170, 85, 80, 103, '#663e43', 5, pink) +
        txt(210, 110, '장애물', paper, 15) +
        path(curve, mint, 2, '5 5') +
        line(43, 147, 377, 147, gold, 2, '5 5') +
        (x >= 170 ? line(170, 147, Math.min(250, x), 147, pink, 5) : '') +
        circle(43, 147, 6, ink, paper, 2) +
        circle(377, 147, 6, ink, paper, 2) +
        txt(43, 177, '출발', dim, 15) +
        txt(377, 177, '도착', dim, 15) +
        circle(x, 147, 8, blocked ? pink : gold) +
        (blocked ? cross(x, 147, ink) : '') +
        circle(x, y, 12, 'none', mint, 4) +
        txt(24, 19, '우회', mint, 15, 'start') +
        txt(396, 19, x >= 170 ? '직선 · 충돌 발생' : '직선', x >= 170 ? pink : gold, 15, 'end')
      );
    },
  ),
  delay: scene(
    '한 번 전의 오차로 움직인다면',
    '목표는 100이다. 매번 측정한 오차의 60%만큼 움직인다. 초록색은 현재 위치를, 주황색은 한 번 전의 위치를 쓴다. 둘 다 0에서 시작한다.',
    [
      '두 제어기가 읽는 위치는 0이다. 둘 다 첫걸음에 60만큼 움직이기로 한다.',
      '두 번째 걸음에서 차이가 난다. 주황색은 아직 위치가 0인 줄 알고 다시 60을 더해 120이 됐다.',
      '세 번째에는 144까지 올라간다. 네 번째에야 목표를 넘었다는 측정값이 반영돼 방향을 바꾼다.',
      '한 번 늦게 반응하는 쪽은 이번에는 목표 아래로 내려왔다.',
      '같은 비율로 오차를 줄여도 어떤 시점의 값을 읽었는지에 따라 경로가 달라진다.',
    ],
    (t) => {
      const k = 2 * t,
        X = (i) => 45 + 39 * i,
        Y = (v) => 182 - 102 * v;
      return (
        axis(38, Y(1), 383) +
        txt(38, Y(1), '100', dim, 14, 'end') +
        line(45, 182, 357, 182, rail, 1) +
        many(9, (i) => txt(X(i), 202, i, dim, 14)) +
        traces
          .map((values, i) => {
            const c = i ? gold : mint,
              j = Math.floor(k),
              val = mix(values[j], values[j + 1] ?? values[j], k - j);
            return (
              txt(20 + 200 * i, 16, (i ? '한 번 전  ' : '현재  ') + num(100 * val), c, 15, 'start') +
              many(j, (n) => line(X(n), Y(values[n]), X(n + 1), Y(values[n + 1]), c, 3)) +
              line(X(j), Y(values[j]), X(k), Y(val), c, 3) +
              many(j + 1, (n) => circle(X(n), Y(values[n]), 3, c)) +
              ring(X(k), Y(val), c, 5)
            );
          })
          .join('') +
        txt(380, 202, '회', dim, 14)
      );
    },
  ),
};
