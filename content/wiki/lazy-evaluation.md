---
title: "지연 평가"
summary: "표현식이 등장할 때 계산을 미뤄 두고 결과가 필요해지는 순간에 구하는 방식이다."
aliases: ["Lazy Evaluation"]
category: "소프트웨어·컴퓨터과학"
tags: ["구독 시점", "Mono.defer", "지연 생성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

식당에서 주문을 받아 둔 순간과 실제로 요리를 시작하는 순간을 나눠 보자. 끝내 찾는 사람이 없는 값이라면 계산 자체를 건너뛸 수도 있다.

## 코드를 선언할 때와 실제로 값이 필요할 때의 차이가 왜 중요할까?

무한히 이어지는 자연수에서 짝수 다섯 개만 원한다. 하나씩 요청하면 10에서 멈출 수 있다. 먼저 목록을 다 만들려 들면 끝이 없다.

[[함수형 프로그래밍]]에서 계산 시점을 바꾸기 쉬운 이유도 여기 있다. 파일을 지우는 동작처럼 실행 자체가 외부에 영향을 미친다면 순서를 바꾸기 어렵다.

> [!memory]
> 계산한 값을 기억하는 [[메모이제이션]]과는 별개다. [[스트림 처리]]에서도 언제 값을 요구하는지가 중요하다.

## 참고 자료

- [Lazy Vals Initialization · docs.scala-lang.org](https://docs.scala-lang.org/scala3/reference/changed-features/lazy-vals-init.html)
