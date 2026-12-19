---
title: "쿠키와 세션"
summary: "쿠키는 브라우저가 보관해 조건에 맞는 요청에 싣는 값이고 세션은 여러 요청을 잇는 상태다."
aliases: ["Cookies and Sessions"]
category: "소프트웨어·컴퓨터과학"
tags: ["HttpOnly", "SameSite", "Secure"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

로그인한 사람이 다음 페이지에서도 같은 사람임을 어떻게 알아볼까? 브라우저가 가져오는 작은 표와 서버가 기억하는 상태를 함께 쓰는 방법이 있다.

## 브라우저가 직접 읽을 수 없는 쿠키를 어떻게 갱신할까?

서버가 세션을 보관하고 브라우저에는 식별자만 줄 수 있다. [[HttpOnly]] 쿠키는 스크립트가 직접 읽지 못해도 서버가 응답으로 새 값을 설정할 수 있다.

앱에서 직접 읽을 수 없다는 설명이 요청에 포함되지 않는다는 뜻은 아니다. [[CORS]]과 쿠키의 전송 조건도 별도로 적용된다.

> [!tip]
> [[인증과 인가]]에서 로그아웃을 다룰 때는 브라우저의 값과 서버에서 남은 세션을 모두 본다.

## 참고 자료

- [Using HTTP cookies - HTTP · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
