---
title: "ORM의 변경 추적"
summary: "불러온 객체의 변화를 기억했다가 저장할 때 필요한 SQL로 옮기는 기능이다."
aliases: ["ORM Change Tracking"]
category: "소프트웨어·컴퓨터과학"
tags: ["Unit of Work", "Identity Map", "엔티티 생명주기"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

객체의 값을 바꾼 뒤 저장하면 어떤 열을 고쳐야 하는지 누가 알아낼까? ORM이 처음 읽은 값이나 변경 내역을 기억해 두기도 한다.

## 같은 행을 두 번 읽으면 메모리에서도 같은 객체여야 할까?

한 작업 안에서 같은 행을 두 번 읽었을 때 [[동일성 맵]]은 이미 만든 객체를 다시 건넬 수 있다. 읽은 값을 고쳐도 저장 전에는 DB가 그대로일 수 있다.

[[데이터베이스 트랜잭션]]은 저장할 변경을 묶어 주지만 메모리에서 객체를 바꾼 순서가 SQL 실행 순서와 같다는 보장까지 하지는 않는다.

> [!tip]
> 다른 작업의 수정까지 감지하려면 [[낙관적 잠금]] 같은 별도 검사가 필요하다.

## 참고 자료

- [Change Tracking - EF Core · learn.microsoft.com](https://learn.microsoft.com/en-gb/ef/core/change-tracking/)
