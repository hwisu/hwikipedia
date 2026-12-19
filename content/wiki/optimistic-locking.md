---
title: "낙관적 잠금"
summary: "먼저 수정해 보고 저장하는 순간 다른 변경이 있었는지 검사하는 방식이다."
aliases: ["Optimistic Locking"]
category: "소프트웨어·컴퓨터과학"
tags: ["버전 필드", "충돌 감지", "조건부 갱신"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

둘이 같은 대상을 동시에 고칠 일이 드물다면 일단 각자 편집하게 두고 저장하는 순간에 판본을 대조할 수 있다.

## 저장 버튼을 누른 뒤 충돌이 드러나는 이유

두 사람이 문서 7판을 연다. 먼저 저장한 사람이 8판을 만들면 ‘현재 7판일 때만 수정’하는 두 번째 요청은 한 행도 고치지 못한다. 이때 [[버전 번호]]가 충돌을 드러낸다.

충돌을 알리는 것과 두 버전을 합치는 것도 다르다. [[공동 편집]]에서는 양쪽의 변경을 모두 남기는 방법을 따로 설계한다.

> [!memory]
> [[비관적 잠금]]과 달리 편집하는 내내 잠그지 않는다. 충돌 뒤 합치는 일은 남는다.

## 참고 자료

- [Handling Concurrency Conflicts - EF Core · learn.microsoft.com](https://learn.microsoft.com/en-us/ef/core/modeling/concurrency)
