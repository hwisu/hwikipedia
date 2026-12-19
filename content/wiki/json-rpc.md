---
title: "JSON-RPC"
summary: "호출할 기능과 인자를 JSON으로 표현하고 요청과 응답을 짝짓는 통신 규약이다."
aliases: ["JSON Remote Procedure Call", "JSON-RPC 2.0"]
category: "소프트웨어·컴퓨터과학"
tags: ["원격 호출", "메시지", "요청 식별자"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

[[원격 프로시저 호출]]을 편지로 한다고 생각하자. 하고 싶은 일의 이름과 필요한 자료, 답장을 받을 때 대조할 번호를 적는다. JSON-RPC 2.0에서는 각각 method, params, id라는 필드를 쓴다. 버전은 jsonrpc 필드에 문자열로 적는다.

## 두 번째 답이 먼저 온다면?

책 검색 두 건에 7과 8이라는 번호를 붙여 보냈다. 8번 결과가 먼저 도착해도 그 번호를 보고 어느 질문에 대한 답인지 알 수 있다. 정상 응답에는 result가, 오류 응답에는 error가 들어간다.

답장을 기대하지 않는 [[단방향 알림]]은 요청에서 id를 생략한다. 값에 null을 넣는 것과는 다르다. 상대방은 알림에서 오류가 나도 이 규약의 응답을 보내지 않는다.

> [!tip]
> [[MCP]]는 이런 메시지 형식 위에서 도구 목록과 호출 방법 등을 추가로 정한다. JSON-RPC만으로 누가 어떤 도구를 써도 되는지 결정되지는 않는다.

## 참고 자료

- [JSON-RPC 2.0 Specification](https://www.jsonrpc.org/specification)
