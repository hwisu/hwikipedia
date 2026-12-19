---
title: "보상 설계"
summary: "강화학습에서 어떤 행동의 결과를 얼마나 좋게 평가할지 수치로 정하는 과정이다."
aliases: ["Reward Design", "보상 함수 설계"]
category: "AI·로보틱스"
tags: ["강화학습", "보상", "평가"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

로봇이 공을 상자에 넣게 하고 싶다. 공에 가까워질수록 매 순간 점수를 주면 공 옆에 머무르는 행동이 공을 넣고 끝내는 행동보다 더 많은 점수를 모을 수 있다.

## 마지막에만 점수를 주면

성공과 실패는 분명해지지만 우연히 한 번 성공하기까지 아무런 단서도 얻지 못할 수 있다. [[보상 형성]]으로 중간 동작에도 신호를 줄 때는 같은 동작을 반복해 점수를 계속 받을 수 있는지 살핀다.

## 성공 판정을 밖에 두는 이유

[[LLM 기반 로봇 학습 데이터 생성]]에서 모델이 보상 코드를 만들었다면 별도 검사로 공이 상자 안에 남았는지 본다. 점수가 오르는데 실제 성공이 줄었다면 [[강화학습]]이 주어진 규칙의 빈틈을 찾았을 수 있다.

## 같은 행동인데 점수가 두 배가 된다면?

목표 자세를 유지하는 동안 매번 1점을 준다고 하자. 1초에 20번 결정하던 로봇을 40번 결정하도록 바꾸면 같은 자세로 1초를 서 있어도 20점이 40점으로 뛴다. 성공했을 때 딱 한 번 주는 30점의 상대적인 가치도 작아진다.

유지한 시간에 점수를 주고 싶다면 초당 보상에 각 단계에서 실제로 지난 시간을 곱하는 방법이 있다. 이때도 종료 판정과 미래 보상을 깎는 비율이 같은 시간 척도를 쓰는지 살펴야 한다.

> [!tip]
> [[모델 평가]]에 점수가 특히 높은 실패 영상을 포함하면 의도와 계산식이 갈라지는 순간을 찾기 쉽다.

## 참고 자료

- [Google DeepMind, Specification gaming — the flip side of AI ingenuity](https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/)
- [Ng, Harada & Russell, Policy Invariance Under Reward Transformations](https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf)
