---
title: "객체지향 설계"
summary: "데이터와 동작을 맡을 객체를 정하고 객체끼리 주고받을 요청을 설계하는 방식이다."
aliases: ["Object-Oriented Design"]
category: "소프트웨어·컴퓨터과학"
tags: ["책임", "협력", "다형성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

장바구니에 상품을 더할 때 수량 제한을 누가 검사할까? 객체가 무슨 값을 갖느냐만큼 어떤 결정을 맡느냐가 중요하다.

## 할인 규칙이 달라질 때 어떤 객체까지 변경돼야 할까?

주문이 모든 할인 종류를 검사하는 대신 할인 규칙에 금액 계산을 맡겨 본다. 새 쿠폰을 추가해도 주문의 합산 절차는 유지할 수 있다.

같은 모양의 변경이 반복되면 [[디자인 패턴]]에서 이미 알려진 설계 선택과 그 단점을 찾아볼 수 있다.

> [!memory]
> [[캡슐화]]의 효과는 클래스 수보다 규칙 하나가 바뀔 때 [[도메인 경계]] 밖까지 수정하는지에서 드러난다.

## 참고 자료

- [What Is an Object? (The Java™ Tutorials > Learning the Java Language >… · docs.oracle.com](https://docs.oracle.com/javase/tutorial/java/concepts/object.html)
