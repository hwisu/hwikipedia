---
title: "GraphQL 쿼리 비용"
summary: "GraphQL 요청 하나가 실제로 요구할 조회와 계산의 양을 추정한 값이다."
aliases: ["GraphQL Query Cost", "GraphQL Query Complexity"]
category: "소프트웨어·컴퓨터과학"
tags: ["중첩 깊이", "허용 목록", "필드 수"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

요청 한 번이 서버 일 한 번을 뜻하지는 않는다. 목록 속에 또 목록을 넣어 달라고 하면 읽어야 할 항목 수가 곱셈으로 늘 수 있다.

## 깊이가 같은 두 요청이 DB에서 전혀 다른 양의 일을 만드는 이유는 뭘까?

저자 열 명의 책을 열 권씩 가져오면 최대 백 권이다. 깊이는 같아도 저자를 천 명 요청하면 규모가 달라진다. [[페이지네이션]]의 상한이 중요한 이유다.

동일한 요청이 반복될 때는 [[요청률 제한]]도 필요하다. 호출 수만 같다고 서버가 한 일이 같은 건 아니므로 건당 비용과 빈도를 나눠 본다.

> [!memory]
> [[DataLoader]]가 조회 횟수를 줄여도 응답에 담을 책의 수는 그대로다.

## 참고 자료

- [Excessive query complexity · goldenpath.graphql.org](https://goldenpath.graphql.org/problems/query-complexity/)
