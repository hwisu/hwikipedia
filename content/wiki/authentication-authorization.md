---
title: "인증과 인가"
summary: "인증은 요청한 주체를 확인하고 인가는 그 주체가 할 수 있는 일을 판단한다."
aliases: ["Authentication and Authorization"]
category: "소프트웨어·컴퓨터과학"
tags: ["세션", "JWT", "OAuth 2.0"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

사원증으로 누구인지 확인한 뒤에도 어느 방까지 들어갈 수 있는지는 따로 확인한다. 온라인 서비스에서도 두 판단이 필요하다.

## 진짜 회원이면 모든 기록을 볼 수 있을까?

도서관 회원증이 진짜여도 다른 회원의 대출 기록을 볼 권한은 없다. [[쿠키와 세션]]으로 로그인 상태를 알았다면 대상 기록과 요청자의 관계도 검사한다.

서로 다른 사이트에서 브라우저가 응답을 읽게 해 주는 [[CORS]]도 계정의 권한을 정하는 규칙과는 다르다.

> [!memory]
> 화면에서 버튼을 숨기는 것만으로는 [[객체 수준 접근 제어]]를 대신할 수 없다.

## 참고 자료

- [What is Authentication vs. Authorization? Find out the Differences · auth0.com](https://auth0.com/intro-to-iam/authentication-vs-authorization)
