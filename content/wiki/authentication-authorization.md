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

## 로그인한 뒤 권한이 바뀌는 경우

문서 편집 권한을 받았던 사람이 팀을 옮겼다. 어제 로그인한 사람과 오늘 접속한 사람이 같다는 판단은 여전히 맞을 수 있다. 하지만 지난번에 열었던 문서를 지금도 고쳐도 되는지는 다시 살펴야 한다.

서버가 권한을 읽어 둔 사본에 얼마나 오래 의존하는지에 따라 변경이 반영되는 시간이 달라진다. 공유를 철회할 때는 목록, 원문, 첨부 파일에서 같은 시점에 접근이 막히는지도 확인한다.

> [!memory]
> 화면에서 버튼을 숨기는 것만으로는 [[객체 수준 접근 제어]]를 대신할 수 없다.

## 참고 자료

- [What is Authentication vs. Authorization? Find out the Differences · auth0.com](https://auth0.com/intro-to-iam/authentication-vs-authorization)
- [cheatsheetseries.owasp.org · Object-Level Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
