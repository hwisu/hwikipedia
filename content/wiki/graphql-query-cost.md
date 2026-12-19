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

## 한 번에 읽는 개수로만 셀 수 없는 일

첫 페이지에 글 열 개만 달라고 하면서 조건에 맞는 글이 모두 몇 개인지도 물었다. 앞의 열 개는 정렬된 인덱스를 따라 금방 찾더라도 전체 건수는 훨씬 많은 후보를 검사해야 구할 수 있다.

다음 페이지가 있는지만 궁금하다면 열한 번째 후보까지만 찾아 한 건 더 있었는지 알려 주는 방법이 있다. 정확한 전체 건수가 필요한 화면과 끝없이 내려 읽는 화면에서 요청할 필드를 달리 잡는 이유다.

> [!memory]
> [[DataLoader]]가 조회 횟수를 줄여도 응답에 담을 책의 수는 그대로다.

## 참고 자료

- [Excessive query complexity · goldenpath.graphql.org](https://goldenpath.graphql.org/problems/query-complexity/)
- [relay.dev · Pagination](https://relay.dev/graphql/connections.htm)
