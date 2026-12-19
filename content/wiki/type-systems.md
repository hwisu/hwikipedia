---
title: "타입 시스템"
summary: "값에 어떤 연산을 적용할 수 있는지 구별하고 확인하는 규칙이다."
aliases: ["Type Systems"]
category: "소프트웨어·컴퓨터과학"
tags: ["정적 타입", "동적 타입", "타입 추론"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

숫자 두 개를 더하는 건 쉬워도 그 합이 말이 되는지는 별개다. 값을 어떤 용도끼리 섞을 수 있는지 언어의 규칙으로 정한다.

## 주문 번호에 수량을 더할 수 있을까?

주문 번호와 수량을 모두 숫자로 두면 둘을 더해도 걸러지지 않는다. [[정적 타입 검사]]에 맡길 차이라면 서로 다른 타입으로 표현해야 한다.

[[대수적 자료형]]은 주문이 성공한 경우와 실패한 경우처럼 한꺼번에 나타날 수 없는 상태를 구별하는 표현을 제공한다.

> [!tip]
> [[런타임 입력 검증]]은 실제로 들어온 데이터가 그 약속에 맞는지 확인한다.

## 참고 자료

- [TypeScript: Documentation - The Basics · typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/basic-types)
