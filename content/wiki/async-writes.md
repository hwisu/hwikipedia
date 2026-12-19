---
title: "비동기 쓰기"
summary: "쓰기 요청의 접수와 실제 반영을 서로 다른 시점에 처리하는 방식이다."
aliases: ["Async Writes"]
category: "소프트웨어·컴퓨터과학"
tags: ["queue-backed writes", "워커", "최종 반영"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

창구에서 접수증을 받았다고 서류 처리가 끝난 건 아니다. 데이터를 맡아 두는 순간과 저장을 마치는 순간 사이에도 이런 틈이 있다.

## 접수와 완료 사이

사진을 등록했는데 저장소가 잠시 멈췄다. 서버가 [[HTTP 202]]로 접수를 알렸다면 작업 번호로 완료나 실패를 다시 확인할 길이 있어야 한다.

접수 뒤에도 끝내 저장할 수 없는 요청이 있다. [[실패 메시지 큐]]로 옮겨 두면 대기 중인 작업과 더 이상 자동 처리하지 않는 작업을 구분할 수 있다.

## 접수증을 못 받은 사람

보고서를 만들라는 요청은 안전하게 저장됐지만 답을 보내던 연결이 끊어졌다. 이용자는 작업 번호를 모른다. 같은 화면에서 다시 만들기를 누르면 보고서가 두 번 만들어질 수도 있다.

요청을 시작할 때부터 [[멱등 키]]를 정해 두면 같은 요청이 다시 왔을 때 처음 정한 작업 번호를 돌려줄 수 있다. 진행 상태를 얼마나 오래 보관할지도 정해 둔다. 조회 기한이 지난 작업과 처음부터 접수하지 못한 작업은 의미가 다르다.

> [!memory]
> [[메시지 큐]]에 안전하게 넣은 시점과 사용자가 사진을 볼 수 있는 시점은 다르다.

## 참고 자료

- [Asynchronous Request-Reply Pattern - Azure Architecture Center · learn.microsoft.com](https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply)
- [rfc-editor.org · 202 Accepted](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3)
