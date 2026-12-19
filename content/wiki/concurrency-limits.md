---
title: "동시성 제한"
summary: "동시에 진행할 수 있는 작업 수에 상한을 두는 방법이다."
aliases: ["Concurrency Limits"]
category: "소프트웨어·컴퓨터과학"
tags: ["p-limit", "mergeMap", "concatMap"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

주문이 천 건 들어와도 화구가 네 개라면 동시에 올리는 냄비는 네 개로 맞출 수 있다. 기다릴 주문을 어디에 둘지도 정해야 한다.

## 기다릴 곳을 어디에 둘까?

연결이 열 개인데 조회 천 개를 한꺼번에 시작하면 대부분은 기다린다. [[세마포어]]로 자리가 날 때만 시작하면 메모리와 시간 초과를 줄일 수 있다.

대기 작업 자체가 끝없이 쌓인다면 자리를 제한했어도 메모리는 부족해진다. 앞 단계로 여유를 알리는 [[백프레셔]]가 필요한 상황이다.

> [!memory]
> 한 번에 열 개가 초당 열 개라는 뜻은 아니다. 시간당 횟수는 [[요청률 제한]]이 다룬다.

## 참고 자료

- [Synchronization Primitives — Python 3.15.3 documentation · docs.python.org](https://docs.python.org/3/library/asyncio-sync.html)
