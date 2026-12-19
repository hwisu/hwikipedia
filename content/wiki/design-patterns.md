---
title: "디자인 패턴"
summary: "반복되는 설계 문제의 조건과 해법, 그 대가를 함께 기록한 것이다."
aliases: ["Design Patterns"]
category: "소프트웨어·컴퓨터과학"
tags: ["전략 패턴", "설계 의도", "추상화"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

서로 다른 프로그램에서 비슷한 고민을 만난 사람들이 해법에 이름을 붙여 둔다. 이름을 알면 그 선택의 장단점까지 짧게 이야기할 수 있다.

## 반복되는 문제가 드러나기 전에 패턴부터 넣으면 어떤 비용이 생길까?

나라별 배송료 계산을 교체하고 싶을 때 [[전략 패턴]]으로 계산 방식을 따로 넘길 수 있다. 계산식이 하나뿐이면 오히려 파일만 더 찾아다니게 된다.

문제가 사라진 뒤에도 구조가 남으면 [[추상화]]를 이해하는 비용만 들 수 있다. 지금 바꿔 끼울 대상이 무엇인지 짚어 본다.

> [!memory]
> [[객체지향 설계]]에서 패턴 이름보다 자주 바뀌는 부분을 설명하면 적용 이유가 분명해진다.

## 참고 자료

- [Design Patterns: Elements of Reusable Object-Oriented Software · informit.com](https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780321770462)
