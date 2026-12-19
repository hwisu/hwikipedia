---
title: "GraphQL 스칼라"
summary: "GraphQL 응답에서 더 작은 필드로 펼치지 않는 값의 타입이다."
aliases: ["GraphQL Scalars"]
category: "소프트웨어·컴퓨터과학"
tags: ["사용자 정의 스칼라", "코드 생성", "날짜 직렬화"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

GraphQL로 받은 응답을 나뭇가지처럼 따라가 보자. 더 들어갈 필드 없이 값 하나로 끝나는 자리에 문자열이나 정수 같은 스칼라가 온다.

## 서버와 클라이언트가 같은 날짜 타입을 선언하면 실제 값도 같을까?

생일과 결제 시각을 모두 Date라고 불러도 하나는 달력의 날짜고 하나는 특정 순간이다. [[직렬화]]할 때 시간대와 정밀도를 약속해야 양쪽이 같은 뜻으로 읽는다.

시간 값을 해석하는 규칙과 [[GraphQL 쿼리 비용]]은 별개의 문제다. 정확한 날짜 타입을 쓰면서도 조회 기간에 제한이 없으면 한 번에 수년 치를 요청할 수 있다.

## ID와 Int는 왜 따로 둘까?

회원 번호 42와 주문 수량 42는 모양은 같아도 쓰임이 다르다. GraphQL의 ID는 식별자를 나타내고 응답에서는 문자열로 내보낸다. Int는 부호가 있는 32비트 정수 범위를 갖는다.

데이터베이스가 더 큰 정수를 담는다고 GraphQL의 Int 범위까지 넓어지지는 않는다. 큰 금액처럼 계산해야 하는 값이라면 식별자로 바꿔 부르는 대신 전송 형식과 허용 범위, 반올림 규칙을 명시한 스칼라를 따로 정할 수 있다.

> [!memory]
> 서버에 사용자 타입을 선언해도 클라이언트의 [[런타임 입력 검증]]이 자동으로 생기지는 않는다.

## 참고 자료

- [GraphQL Custom Scalars · scalars.graphql.org](https://scalars.graphql.org/)
- [spec.graphql.org · Serialization](https://spec.graphql.org/June2018/index.html#sec-Scalars)
