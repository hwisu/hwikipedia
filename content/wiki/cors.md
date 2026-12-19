---
title: "CORS"
summary: "브라우저가 다른 출처의 응답을 스크립트에 읽혀 줘도 되는지 서버의 응답 헤더로 판단하는 규칙이다."
aliases: ["Cross-Origin Resource Sharing"]
category: "소프트웨어·컴퓨터과학"
tags: ["출처", "사전 요청", "자격 증명"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

웹페이지가 다른 출처에 요청을 보냈더라도 그 답을 페이지의 스크립트가 읽을 수 있는지는 브라우저가 따로 살핀다.

## 서버끼리는 되는 요청을 브라우저가 제한하는 기준은 뭘까?

포트만 달라도 출처가 다르다. 일부 요청에는 실제 호출 전에 [[프리플라이트]]로 메서드와 헤더를 허용할지 물어본다. 서버 사이의 직접 호출에는 이 브라우저 검사가 없다.

[[쿠키와 세션]]으로 로그인 상태를 이어 가는 호출은 출처가 허용됐는지와 인증 정보가 함께 전송되는지 모두 확인한다.

> [!memory]
> 응답을 못 읽어도 요청은 전달됐을 수 있다. [[인증과 인가]]는 서버가 별도로 검사한다.

## 참고 자료

- [Preflight request - Glossary · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Glossary/Preflight_request)
