---
title: "함수형 프로그래밍"
summary: "입력에서 결과를 만드는 함수의 조합을 중심으로 프로그램을 구성한다."
aliases: ["Functional Programming"]
category: "소프트웨어·컴퓨터과학"
tags: ["Haskell", "Scala", "Cats"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

입력이 같으면 결과도 같은 계산을 따로 꺼내 놓으면 시계나 파일이 없어도 그 부분만 실행해 볼 수 있다.

## 값을 바꾸지 않고 작은 변환을 조합하면 어떤 추론이 쉬워질까?

장바구니에 쿠폰을 적용할 때 원본을 바꾸지 않고 새 금액을 돌려주면 같은 주문에 조건만 바꿔 비교하기 쉽다. 시각과 환율도 입력으로 받으면 재현이 쉬워진다.

합계를 만드는 덧셈과 글을 이어 붙이는 연산은 서로 달라도 둘 다 [[모노이드]]의 법칙으로 묶을 수 있다.

> [!memory]
> 외부 상태에 기대지 않는 [[순수 함수]]는 [[속성 기반 테스트]]로 반복해서 호출하기 좋다.

## 참고 자료

- [Functional Programming HOWTO — Python 3.14.7 documentation · docs.python.org](https://docs.python.org/3/howto/functional.html?highlight=functools)
