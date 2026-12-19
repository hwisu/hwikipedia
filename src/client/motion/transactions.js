import {
  mint,
  gold,
  pink,
  blue,
  ink,
  paper,
  dim,
  rail,
  panel,
  scene,
  many,
  ease,
  mix,
  rect,
  circle,
  line,
  txt,
  fade,
  tag,
  arrow,
  ring,
  cross,
  axis,
} from './draw.js';

function seat(x, y, c) {
  return (
    rect(x - 19, y - 22, 38, 30, c, 9) +
    rect(x - 24, y + 4, 48, 10, c, 4) +
    line(x - 16, y + 13, x - 16, y + 20, c, 4) +
    line(x + 16, y + 13, x + 16, y + 20, c, 4)
  );
}
function ticket(x, y, c, number) {
  return (
    rect(x - 36, y - 18, 72, 36, c, 4) +
    circle(x - 36, y, 4, ink) +
    circle(x + 36, y, 4, ink) +
    line(x + 18, y - 15, x + 18, y + 15, ink, 1.3, '2 3') +
    txt(x - 6, y, number, ink, 16)
  );
}
// The first operation succeeds. Its return message disappears in transit.
function retry(t, isPoints) {
  const arrived = t >= 1,
    lost = t >= 2,
    second = t >= 4;
  const amount = isPoints ? '500점' : 'R17',
    key = isPoints ? 'E5' : 'K1';
  const totals = isPoints ? ['0점', '500점', '1,000점'] : ['0장', '1장', '2장'];
  const X = 302;
  const row = (y, name, repeat, c) =>
    rect(13, y - 38, 394, 77, panel, 10) +
    txt(27, y - 18, name, c, 15, 'start') +
    line(30, y + 12, 380, y + 12, rail, 2) +
    circle(42, y + 12, 5, dim) +
    (arrived ? ticket(X - 36, y + 12, mint, amount) : '') +
    (second
      ? repeat
        ? ticket(X + 48, y + 12, gold, isPoints ? '500점' : 'R18')
        : rect(X + 3, y - 2, 82, 30, panel) +
          txt(X + 44, y + 12, isPoints ? '적립 생략' : 'R17 재확인', mint, 14)
      : '') +
    txt(391, y - 18, totals[Number(arrived) + Number(second && repeat)], paper, 16, 'end');
  const moving = (a, b, p, tagText, c) => tag(mix(a, b, ease(p)), 38, tagText, c, 84);
  return (
    txt(18, 13, isPoints ? '메시지 큐' : '민지의 앱', dim, 14, 'start') +
    txt(399, 13, isPoints ? '적립 서버' : '예매 서버', dim, 14, 'end') +
    axis(50, 38, 368) +
    (t < 1
      ? moving(54, 362, t, key + ' 전송', blue)
      : t < 2
        ? moving(362, 200, t - 1, isPoints ? '처리 확인' : '예약 성공', mint)
        : t < 3
          ? tag(62, 38, isPoints ? '확인 대기' : '응답 대기', gold, 98)
          : t < 4
            ? moving(62, 362, t - 3, key + ' 재시도', gold)
            : tag(359, 38, '처리 완료', blue, 90)) +
    (lost && t < 3 ? cross(200, 38) + txt(227, 37, '유실', pink, 14, 'start') : '') +
    row(97, isPoints ? '도착할 때마다 적립' : '남은 표만 확인', true, gold) +
    row(180, isPoints ? '사건 번호도 확인' : '요청 번호도 확인', false, mint)
  );
}
export const transactions = {
  reservation: scene(
    '민지가 표를 받기 전에 연결이 끊겼다',
    '여유가 있는 자유석이다. 위아래 모두 한 번에 한 요청씩 처리한다. 아래쪽만 민지의 요청 번호 K1과 발권 결과를 함께 저장한다.',
    [
      '민지가 자유석 한 장을 산다. 예매 버튼을 한 번 누르자 앱이 요청 번호 K1을 붙여 보낸다.',
      '두 방식 모두 R17 한 장을 발권했다. 이때 이미 첫 거래는 끝났고 잠금도 풀렸다.',
      '성공 응답만 도중에 사라졌다. 서버에 남은 R17은 없어지지 않는다.',
      '민지의 앱이 같은 요청 K1을 다시 보낸다. 앞선 요청과 시간상 겹치지 않는다.',
      '위는 새 표 R18을 발권했다. 아래는 K1로 기존 R17을 찾아 알려 준다.',
    ],
    (t) => retry(t, false),
  ),
  delivery: scene(
    '확인 신호 하나가 사라지면',
    '사건 E5는 포인트 500점을 더하라는 뜻이다. 두 줄은 같은 메시지를 처리하는 별개의 방식이다.',
    [
      '큐가 E5를 처음 전달한다. 두 장부의 잔액은 모두 0점이다.',
      '적립이 끝났다. 아래 장부는 사건 번호와 잔액 변경을 한 거래로 저장했다.',
      '처리 확인이 큐에 닿지 않았다. 큐는 적립이 끝났는지 알 수 없다.',
      '큐가 같은 E5를 다시 보낸다. 두 번째 적립을 요청한 사람은 없다.',
      '받을 때마다 적립하면 1,000점이다. 이미 처리한 E5를 건너뛴 장부에는 500점이 남는다.',
    ],
    (t) => retry(t, true),
  ),

  seat: scene(
    '잠금을 얻으면 표도 얻을까?',
    '민지와 준호가 같은 공연의 A열 7번을 신청한다. 좌석 행은 미리 있고, 두 요청 모두 잠근 뒤 상태를 확인한다.',
    [
      '민지가 먼저 좌석에 잠금을 요청한다. 잠금을 잡는 것과 표를 발급하는 것은 서로 다른 동작이다.',
      '민지가 잠금을 잡았다. 준호도 같은 행을 요청한다.',
      '준호는 잠금 앞에서 기다린다. 민지의 변경은 아직 확정 전이다.',
      '민지가 예약을 확정하고 잠금을 푼다. 이제 좌석에는 예약 기록이 남아 있다.',
      '준호도 잠금을 얻었다. 다시 읽어 보니 이미 예약된 좌석이다.',
      '준호의 예약은 거절되고 잠금이 풀린다. 발권된 표는 민지의 한 장이다.',
    ],
    (t) => {
      const owner = t >= 1 && t < 3 ? '민지' : t >= 4 && t < 5 ? '준호' : '';
      const color = owner === '민지' ? mint : owner ? gold : dim;
      const a = mix(100, 231, ease(t)),
        b = mix(100, 194, ease(t - 1)) + 37 * ease(t - 3);
      return (
        rect(268, 25, 135, 168, panel, 12) +
        txt(335, 48, 'A열 7번') +
        seat(335, 98, t >= 3 ? mint : dim) +
        txt(335, 145, t >= 3 ? '민지 예약' : t >= 2 ? '변경 중' : '빈 좌석', t >= 3 ? mint : paper) +
        txt(335, 171, t >= 3 ? '발권 1장' : '발권 0장', dim, 14) +
        txt(19, 69, '민지', mint, 17, 'start') +
        txt(19, 151, '준호', gold, 17, 'start') +
        axis(70, 69, 267) +
        axis(70, 151, 267) +
        line(248, 44, 248, 177, color, 3) +
        txt(241, 20, owner ? owner + ' 잠금' : '잠금 없음', color, 14) +
        (t < 3 ? ring(a, 69, mint) : tag(151, 69, '예약 확정', mint, 94)) +
        (t < 5 ? ring(b, 151, gold) : tag(151, 151, '예약 거절', pink, 94)) +
        txt(
          139,
          113,
          t >= 2 && t < 3
            ? '잠금 대기'
            : t >= 3 && t < 4
              ? '잠금 획득 중'
              : t >= 4 && t < 5
                ? '상태 확인'
                : '',
          gold,
          15,
        )
      );
    },
  ),

  version: scene(
    '왜 재고를 7개로 저장하면 안 될까?',
    '두 직원이 재고 10개를 함께 읽었다. 한 사람은 2개, 다른 사람은 3개를 팔려고 한다.',
    [
      '두 직원의 화면 모두 7판이다. 각자 계산한 남은 수량은 8개와 7개다.',
      '먼저 도착한 요청이 7판인지 확인하고 8개를 저장한다. 재고 기록은 8판이 된다.',
      '두 번째 요청의 조건은 여전히 7판이다. 이제 8판이므로 아무 행도 바뀌지 않는다.',
      '두 번째 직원은 새 재고 8개를 다시 읽는다. 여기서 원래 의도대로 3개를 뺀다.',
      '8판이라는 조건으로 5개를 저장한다. 버전만 바꿔 7개를 저장했다면 첫 판매가 사라졌을 것이다.',
    ],
    (t) => {
      const v = t < 1 ? 7 : t < 4 ? 8 : 9;
      const x =
        t < 2 ? mix(151, 265, ease(t - 1)) : t < 3 ? mix(265, 151, ease(t - 2)) : mix(151, 265, ease(t - 3));
      return (
        rect(300, 22, 105, 178, panel, 12) +
        txt(352, 53, '저장소', dim) +
        txt(352, 105, (v === 7 ? 10 : v === 8 ? 8 : 5) + '개', mint, 26) +
        txt(352, 153, v + '판', paper, 17) +
        txt(18, 38, '첫 직원', mint, 16, 'start') +
        txt(18, 73, '10 − 2', paper, 17, 'start') +
        axis(83, 73, 296) +
        (t < 1 ? tag(mix(151, 265, ease(t)), 73, '8개', mint, 56) : txt(171, 73, '반영 완료', mint)) +
        txt(18, 135, '둘째 직원', gold, 16, 'start') +
        txt(18, 170, t < 3 ? '10 − 3' : '8 − 3', paper, 17, 'start') +
        axis(83, 170, 296) +
        (t < 4 ? tag(x, 170, t < 3 ? '7개' : '5개', gold, 56) : txt(171, 170, '반영 완료', mint)) +
        txt(
          198,
          115,
          t >= 2 && t < 3 ? '7판 ≠ 8판' : t < 2 ? '7판일 때만' : t < 4 ? '8판일 때만' : '두 판매 반영',
          t >= 2 && t < 3 ? pink : dim,
          15,
        )
      );
    },
  ),

  cycle: scene(
    '기다림이 고리로 닫히는 순간',
    '화살표는 잠금을 기다리는 거래에서 그 잠금을 보유한 거래를 향한다. 여기서는 C가 중단된다고 가정한다.',
    [
      '거래 A, B, C가 각자 다른 행을 잠갔다. 아직 서로를 기다리지는 않는다.',
      'A는 B를 기다린다. B가 작업을 마치면 A도 계속할 수 있다.',
      'B도 C를 기다린다. 대기 줄은 길어졌지만 C는 여전히 일을 끝낼 수 있다.',
      'C가 A의 행을 요청한다. 이제 세 거래가 모두 상대가 먼저 끝나야 진행할 수 있다.',
      'C를 중단해 잠금을 놓으면 고리가 끊긴다. B가 먼저 진행하고 뒤이어 A가 진행할 수 있다.',
    ],
    (t) => {
      const nodes = [
        [210, 43],
        [337, 171],
        [83, 171],
      ];
      const cycle = t >= 3 && t < 4;
      return (
        many(3, (i) => {
          const [x, y] = nodes[i],
            [X, Y] = nodes[(i + 1) % 3],
            u = ease(t - i),
            d = Math.hypot(X - x, Y - y);
          return fade(
            i === 0 ? 1 : 1 - ease(t - 3),
            arrow(x, y, mix(x, X, (1 - 31 / d) * u), mix(y, Y, (1 - 31 / d) * u), cycle ? pink : mint, 3),
          );
        }) +
        many(3, (i) => {
          const [x, y] = nodes[i],
            c = i === 2 && t >= 4 ? rail : cycle ? pink : [mint, blue, gold][i];
          return circle(x, y, 27, ink, c, 3) + txt(x, y, 'ABC'[i], c, 20);
        }) +
        txt(
          210,
          119,
          cycle ? '교착 상태' : t >= 4 ? 'C 중단' : Math.floor(t) + '건 대기',
          cycle ? pink : paper,
          17,
        )
      );
    },
  ),

  replica: scene(
    '저장은 끝났는데 옛 이름이 보인다',
    '새 닉네임은 ‘여름’이다. 복제본에 반영되기까지 5초가 걸린다고 가정한다.',
    [
      '원본과 복제본 모두 ‘봄’을 보여 준다.',
      '원본이 ‘여름’을 저장하고 성공을 알린다. 복제본은 아직 ‘봄’이다.',
      '저장 2초 뒤 복제본에 물었다. 새 이름이 전달되는 중이라 답은 ‘봄’이다.',
      '저장 5초 뒤 복제본도 변경을 적용했다. 이제 두 곳의 조회 결과가 같다.',
    ],
    (t) => {
      const sec = t < 1 ? 0 : t < 2 ? 2 * (t - 1) : 2 + 3 * (t - 2);
      return (
        txt(210, 26, t < 1 ? '저장 전' : '저장 후 ' + sec.toFixed(1) + '초', dim) +
        axis(94, 99, 326) +
        many(2, (i) => {
          const x = i ? 344 : 76,
            changed = t >= (i ? 3 : 1);
          return (
            rect(x - 56, 55, 112, 89, panel, 11) +
            txt(x, 77, i ? '복제본' : '원본', dim, 15) +
            txt(x, 111, changed ? '여름' : '봄', changed ? mint : gold, 22)
          );
        }) +
        (t >= 1 && t < 3 ? tag(159 + sec * 20, 99, '여름', mint, 54) : '') +
        txt(
          210,
          181,
          t < 1
            ? '두 곳의 값이 같다'
            : t < 2
              ? '원본 저장 성공'
              : t < 3
                ? '복제본에서 읽은 값  ·  봄'
                : '복제본에서 읽은 값  ·  여름',
          t >= 2 && t < 3 ? gold : mint,
          17,
        )
      );
    },
  ),
};
