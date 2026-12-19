import {
  mint,
  gold,
  blue,
  ink,
  paper,
  dim,
  rail,
  panel,
  scene,
  many,
  num,
  rect,
  circle,
  path,
  line,
  txt,
  arrow,
  axis,
} from './draw.js';
import { displacement } from '../physics.js';
const pi = Math.PI;
function coil(x1, x2, y) {
  const dx = (x2 - x1 - 20) / 16;
  return (
    line(x1, y, x1 + 10, y, dim) +
    path(
      `M${x1 + 10} ${y}` +
        many(16, (i) => `L${num(x1 + 10 + dx * (i + 1))} ${y + (i === 15 ? 0 : i % 2 ? 9 : -9)}`),
      dim,
      1.7,
    ) +
    line(x2 - 10, y, x2, y, dim)
  );
}
export function springState(t) {
  const z = 0.2;
  const x = displacement(t, z, 10);
  // Velocity in cm/s for this underdamped oscillator.
  const w = 10 * Math.sqrt(1 - z * z);
  const v = (-100 / w) * Math.exp(-10 * z * t) * Math.sin(w * t);
  return { x, v };
}
function chainWheel(x, r, count, c, turn) {
  const a = turn * 2 * pi - pi / 2;
  return (
    circle(x, 104, r - 3, ink, c, 3) +
    many(count, (i) => {
      const d = a + (2 * pi * i) / count,
        dx = Math.cos(d),
        dy = Math.sin(d);
      return line(x + (r - 2) * dx, 104 + (r - 2) * dy, x + (r + 2) * dx, 104 + (r + 2) * dy, c, 3);
    }) +
    many(4, (i) => {
      const d = a + (pi / 2) * i;
      return line(x, 104, x + (r - 6) * Math.cos(d), 104 + (r - 6) * Math.sin(d), i ? rail : c, i ? 3 : 5);
    }) +
    circle(x, 104, 5, ink, c, 2) +
    circle(x + (r - 6) * Math.cos(a), 104 + (r - 6) * Math.sin(a), 5, paper)
  );
}
function chain(turn) {
  const X = 102,
    Y = 318,
    d = Y - X,
    R = 60,
    r = 20,
    n = (R - r) / d,
    v = Math.sqrt(1 - n * n);
  const tx = X + R * n,
    ty = 104 - R * v,
    ux = Y + r * n,
    uy = 104 - r * v;
  const route = `M${tx} ${ty}L${ux} ${uy}A20 20 0 0 1 ${ux} ${208 - uy}L${tx} ${208 - ty}A60 60 0 1 1 ${tx} ${ty}Z`;
  const pitch = (2 * pi * R) / 48;
  return (
    chainWheel(X, R, 48, mint, turn) +
    chainWheel(Y, r, 16, gold, turn * 3) +
    path(route, rail, 4) +
    `<path d="${route}" fill="none" stroke="${paper}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 ${pitch - 1}" stroke-dashoffset="${-2 * pi * R * turn}"/>`
  );
}
export const mechanics = {
  damping: scene(
    '어느 쪽이 먼저 제자리로 돌아올까?',
    '같은 스프링에 1kg짜리 추를 달아 오른쪽으로 1cm 당겼다. 수직 점선은 평형점, 세 줄의 감쇠 계수는 각각 10, 20, 40 N·s/m다.',
    [
      '세 추를 같은 위치에서 가만히 놓는다. 스프링 상수는 모두 100 N/m다.',
      '약한 감쇠 쪽이 먼저 점선에 가까워진다. 속도가 남아 있어 그대로 통과할 수 있다.',
      '위쪽은 평형점을 넘어갔다. 가운데와 아래쪽은 아직 오른쪽에서 다가온다.',
      '가운데 추는 거의 돌아왔지만 강한 감쇠를 받는 아래쪽 추는 아직 멀다.',
      '제동이 가장 강한 아래쪽의 추가 평형점에서 가장 멀리 남았다. 세 추의 처음 속도가 0일 때의 비교다.',
    ],
    (t) => {
      const sec = t * 0.2;
      return (
        line(249, 15, 249, 182, dim, 1.5, '4 5') +
        many(3, (i) => {
          const c = [blue, mint, gold][i],
            x = 249 + 118 * displacement(sec, [0.5, 1, 2][i], 10),
            y = 36 + 57 * i;
          return (
            txt(18, y, ['부족', '임계', '과다'][i], c, 16, 'start') +
            line(76, y - 21, 76, y + 21, rail, 5) +
            axis(76, y, 396) +
            coil(76, x - 16, y) +
            rect(x - 16, y - 16, 32, 32, c, 7) +
            circle(x, y, 3.5, ink)
          );
        }) +
        txt(249, 199, '평형점', dim, 14) +
        txt(399, 199, sec.toFixed(2) + '초', paper, 15, 'end')
      );
    },
  ),

  forces: scene(
    '복원력과 감쇠력은 언제 같은 쪽을 향할까?',
    '1kg 추를 1cm 당겼다. 스프링 상수는 100 N/m, 감쇠 계수는 4 N·s/m다. 화살표 길이는 힘의 크기에 비례한다.',
    [
      '놓는 순간에는 속도가 0이라 감쇠력도 0이다. 복원력만 왼쪽으로 작용한다.',
      '추가 왼쪽으로 움직인다. 감쇠력은 이동 방향을 거슬러 오른쪽으로 작용한다.',
      '평형점을 지난 직후에는 복원력까지 오른쪽을 향한다. 두 힘이 추를 함께 늦춘다.',
      '추가 왼쪽 끝에서 방향을 바꾸며 감쇠력도 방향을 바꾼다.',
      '추가 오른쪽으로 돌아온다. 평형점에 다다르기 전까지 복원력은 오른쪽, 감쇠력은 왼쪽이다.',
    ],
    (t) => {
      const sec = t * 0.11,
        { x, v } = springState(sec),
        cx = 237 + 109 * x;
      return (
        line(237, 21, 237, 101, dim, 1.5, '4 5') +
        line(48, 23, 48, 91, rail, 5) +
        coil(48, cx - 19, 57) +
        rect(cx - 19, 38, 38, 38, paper, 7) +
        txt(396, 18, sec.toFixed(2) + '초', dim, 14, 'end') +
        many(2, (i) => {
          const f = i ? -0.04 * v : -x,
            y = 127 + i * 51,
            c = i ? gold : mint;
          return (
            txt(17, y, i ? '감쇠력' : '복원력', c, 16, 'start') +
            axis(90, y, 396) +
            circle(240, y, 3, c) +
            arrow(240, y, 240 + 123 * f, y, c, 4)
          );
        })
      );
    },
  ),

  gears: scene(
    '페달 한 바퀴를 셋으로 나누면',
    '앞 48개, 뒤 16개인 체인 구동이다. 흰 점은 각각의 톱니바퀴에 새긴 표시다. 체인이 미끄러지지 않는 경우를 그렸다.',
    [
      '두 흰 점이 모두 12시 방향을 가리킨다. 표시가 어디로 가는지 따라가 보자.',
      '앞이 3분의 1바퀴를 돌았다. 체인이 톱니 16개만큼 지나 뒤는 이미 한 바퀴를 돌았다.',
      '앞이 3분의 2바퀴를 도는 동안 뒤의 흰 점은 두 번째로 출발점에 돌아왔다.',
      '앞이 한 바퀴를 마쳤다. 같은 체인 길이를 나눠 쓴 작은 톱니바퀴는 세 바퀴를 마쳤다.',
    ],
    (t) =>
      chain(t / 3) +
      txt(102, 19, '앞 48개', mint) +
      txt(318, 19, '뒤 16개', gold) +
      txt(102, 195, (t / 3).toFixed(2) + '바퀴', mint, 18) +
      txt(318, 195, t.toFixed(2) + '바퀴', gold, 18),
  ),

  torque: scene(
    '렌치를 밀어도 돌지 않는 방향',
    '손을 대는 곳은 축에서 30cm, 힘은 40N으로 고정했다. 주황색은 힘, 초록색은 축에서 힘의 작용선까지의 수직 거리다.',
    [
      '렌치를 따라 밀면 힘의 작용선이 축을 지난다. 모멘트 암이 0이라 토크도 0이다.',
      '각도를 30°로 바꾸자 모멘트 암이 15cm가 됐다. 토크는 6 N·m다.',
      '60°로 기울이면 앞서와 같은 힘으로 약 10.39 N·m의 토크를 낸다.',
      '직각인 90°에서는 수직 거리가 렌치 길이와 같다. 토크는 12 N·m다.',
    ],
    (t) => {
      const a = (t * pi) / 6,
        c = Math.cos(a),
        s = Math.sin(a),
        u = 241 - 132 * c * c,
        v = 121 + 132 * s * c;
      return (
        line(109, 121, 241, 121, rail, 16) +
        circle(109, 121, 17, panel, dim, 4) +
        circle(241, 121, 7, paper) +
        line(u, v, 241, 121, gold, 1.5, '4 4') +
        line(109, 121, u, v, mint, 4) +
        circle(u, v, 4, mint) +
        arrow(241, 121, 241 + 88 * c, 121 - 88 * s, gold, 4) +
        txt(109, 91, '축', dim, 15) +
        txt(20, 22, Math.round(t * 30) + '°', gold, 19, 'start') +
        txt(398, 22, '토크 ' + (12 * s).toFixed(2) + ' N·m', paper, 16, 'end') +
        txt(210, 206, '수직 거리 ' + (30 * s).toFixed(1) + 'cm', mint, 15)
      );
    },
  ),

  pivot: scene(
    '같은 각도, 다른 이동 거리',
    '같은 기준점에서 각각 2m, 20m 떨어진 두 점을 같은 각속도로 돌린다. 숫자는 두 점이 원을 따라 움직인 거리다.',
    [
      '출발선에 두 점을 찍는다. 기준점에 가까운 점이 초록색이다.',
      '30°를 돌았다. 각도가 같아도 바깥 점이 지나온 길은 안쪽의 열 배다.',
      '60°에서는 두 점의 이동 거리가 각각 처음 구간의 두 배가 된다.',
      '90°를 돌면 안쪽은 약 3.14m, 바깥쪽은 31.42m를 움직인다.',
    ],
    (t) => {
      const a = (t * pi) / 6;
      return (
        line(64, 181, 234, 181, rail, 1.5, '3 5') +
        line(64, 181, 64, 13, rail, 1.5, '3 5') +
        line(64, 181, 64 + 157 * Math.cos(a), 181 - 157 * Math.sin(a), dim, 2) +
        circle(64, 181, 5, dim) +
        many(2, (i) => {
          const r = i ? 157 : 15.7,
            x = 64 + r * Math.cos(a),
            y = 181 - r * Math.sin(a),
            c = i ? gold : mint;
          return (
            path(`M${64 + r} 181 A${r} ${r} 0 0 0 ${x} ${y}`, c, 3) +
            circle(x, y, i ? 7 : 5, c) +
            txt(301, 70 + 44 * i, i ? '20m' : '2m', dim, 15, 'end') +
            txt(392, 70 + 44 * i, (a * (i ? 20 : 2)).toFixed(2) + 'm', c, 16, 'end')
          );
        }) +
        txt(64, 207, '기준점', dim, 14) +
        txt(333, 167, Math.round(t * 30) + '°', paper, 25)
      );
    },
  ),
};
