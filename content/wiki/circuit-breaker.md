---
title: "서킷 브레이커"
summary: "실패가 누적된 경로의 호출을 잠시 막고 회복 여부를 시험하는 장치다."
aliases: ["Circuit Breaker"]
category: "소프트웨어·컴퓨터과학"
tags: ["회로 차단기", "실패 임계값", "복구 탐색"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

고장 난 곳에 요청을 계속 보내다 보면 기다리는 쪽도 지친다. 잠깐 길을 닫았다가 조금씩 보내 회복됐는지 살핀다.

## 다시 시도해도 좋은 때

추천 서버가 느려졌다면 모든 화면이 시간을 다 쓰기 전에 기본 목록으로 돌린다. 일정 시간 뒤 [[반개방 상태]]에서 소수 요청만 보내 회복했는지 본다.

오류가 날 때까지 기다릴 여유도 없다면 [[장애 격리]]로 중요한 경로의 자원을 미리 나눠 둔다.

> [!memory]
> [[재시도 전략]]이 한 번 더 부를 시점을 정한다면 여기서는 당분간 부르지 않을 조건을 정한다.

## 참고 자료

- [Circuit Breaker Pattern - Azure Architecture Center · learn.microsoft.com](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
