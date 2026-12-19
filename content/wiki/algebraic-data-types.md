---
title: "대수적 자료형"
summary: "여러 값을 함께 담거나 여러 경우 중 하나를 고르는 조합으로 타입을 만든다."
aliases: ["Algebraic Data Types", "ADT"]
category: "소프트웨어·컴퓨터과학"
tags: ["합 타입", "곱 타입", "패턴 매칭"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

이름과 나이는 둘 다 필요하다. 반면 결제 결과는 성공과 실패 중 하나일 수 있다. ‘그리고’와 ‘또는’을 조합해 값의 모양을 만든다.

## 성공과 실패를 표현할 때 허용되지 않는 상태를 없앨 수 있을까?

조회 결과에 성공 여부와 오류, 본문을 각각 두면 성공인데 오류만 있는 값도 만들 수 있다. 성공에는 본문, 실패에는 오류만 담는 [[합 타입]]으로 모순을 줄인다.

[[유한 상태 기계]]의 각 상태를 따로 표현해 보자. 배송 중인 주문에만 운송장 번호가 필요하다는 규칙을 코드에 드러낼 수 있다.

> [!tip]
> 각 경우에 필요한 필드를 묶는 [[곱 타입]]과 [[타입 좁히기]]를 함께 쓰면 빠진 처리를 찾기 쉽다.

## 참고 자료

- [Enums and Pattern Matching - The Rust Programming Language · doc.rust-lang.org](https://doc.rust-lang.org/book/ch06-00-enums.html?highlight=match+enum)
