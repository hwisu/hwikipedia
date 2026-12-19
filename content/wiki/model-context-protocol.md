---
title: "MCP"
summary: "AI 앱과 외부 도구가 제공 기능을 소개하고 호출하는 형식을 맞춘 통신 규약이다."
aliases: ["Model Context Protocol"]
category: "AI·로보틱스"
tags: ["Model Context Protocol", "함수 호출", "도구 스키마"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

대화 프로그램이 새 도구를 만날 때마다 사용법을 제각각 묻는다면 연동할 일이 늘어난다. MCP는 도구 목록과 호출 방법 등을 주고받는 약속이다.

## 도구를 고르는 일과 실행하는 일

서버가 책 검색 도구와 입력 형식을 알리면 앱은 모델에 선택지를 준다. 모델이 도구를 골라도 실제 호출은 앱의 권한 검사와 [[JSON-RPC]] 통신을 거친다.

사용자가 직접 키를 등록하는 [[BYOK]]도 호출 권한 전부를 뜻하지 않는다. 모델 사용료를 낼 계정과 외부 파일을 읽을 주체는 다를 수 있다.

## 도구를 발견했는데도 일은 실패할 수 있다

도구 목록에 책 검색이 있고 필수 입력으로 제목을 요구한다고 하자. 클라이언트는 목록을 받아 사용 가능한 입력을 확인한 다음 제목을 넣어 호출한다. 형식을 틀려 요청을 해석하지 못한 경우와 검색을 실행했지만 결과가 한 권도 없는 경우는 다르다.

통신이 성공해도 도구 자체가 작업 실패를 보고할 수 있다. 이때는 응답이 왔는지, 도구가 성공을 보고했는지, 사용자가 원하던 책이 맞는지를 한 단계씩 확인한다.

> [!memory]
> [[에이전트 스킬]]은 어떤 순서로 일할지 안내한다. MCP로 연결했다고 모든 작업이 허용되지는 않는다.

## 참고 자료

- [Tools - Model Context Protocol · modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
- [JSON-RPC 2.0 Specification](https://www.jsonrpc.org/specification)
