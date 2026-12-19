---
title: "MCP"
summary: "AI 앱이 외부 도구의 기능을 알아보고 호출하는 방법을 맞춘 통신 규약이다."
aliases: ["Model Context Protocol"]
category: "AI·로보틱스"
tags: ["Model Context Protocol", "함수 호출", "도구 스키마"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

대화 프로그램이 새 도구를 만날 때마다 사용법을 제각각 묻는다면 연동할 일이 늘어난다. MCP는 도구 목록과 호출 방법 등을 주고받는 약속이다.

## 도구를 고르는 일과 실행하는 일

서버가 책 검색 도구와 입력 형식을 알리면 앱은 모델에 선택지를 준다. 모델이 도구를 골라도 실제 호출은 앱의 권한 검사와 [[JSON-RPC]] 통신을 거친다.

사용자가 직접 키를 등록하는 [[BYOK]]도 호출 권한 전부를 뜻하지 않는다. 모델 사용료를 낼 계정과 외부 파일을 읽을 주체는 다를 수 있다.

## 검색 결과가 비었다면?

책 검색 도구가 제목을 필수로 받는데 저자만 보냈다면 요청부터 고쳐야 한다. 제목을 제대로 보냈지만 도서관 시스템이 멈췄다면 도구가 작업 실패를 알릴 수 있다. 검색이 정상적으로 끝나도 그 제목의 책이 한 권도 없을 수 있다.

사용자 눈에는 셋 다 ‘책이 안 나온다’는 문제로 보인다. 어디서 막혔는지 알려면 요청 형식, 도구의 실행 결과, 실제로 찾은 책을 순서대로 살핀다.

> [!memory]
> [[에이전트 스킬]]은 어떤 순서로 일할지 안내한다. MCP로 연결했다고 모든 작업이 허용되지는 않는다.

## 참고 자료

- [Tools - Model Context Protocol · modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
- [JSON-RPC 2.0 Specification](https://www.jsonrpc.org/specification)
