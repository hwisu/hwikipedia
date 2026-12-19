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

## 수정 요청에 없던 값은 그대로일까?

다른 요청에서 온 회원 객체에는 이름만 있고 전화번호가 비었다. 이 객체의 모든 필드를 변경됐다고 표시하면 비어 있는 전화번호까지 저장할 수 있다. 반대로 이미 추적하던 객체가 있다면 같은 키의 새 객체를 붙일 때 충돌할 수도 있다.

기존 객체를 읽어 허용된 필드만 옮기거나 수정한 항목을 명시하는 식으로 처리한다. 받은 자료에서 ‘값을 지웠다’와 ‘보내지 않았다’가 구분되는지는 [[HTTP 부분 갱신]]의 형식도 확인해야 한다.

> [!tip]
> 다른 작업의 수정까지 감지하려면 [[낙관적 잠금]] 같은 별도 검사가 필요하다.

## 참고 자료

- [Change Tracking - EF Core · learn.microsoft.com](https://learn.microsoft.com/en-gb/ef/core/change-tracking/)
- [learn.microsoft.com · Identity Map](https://learn.microsoft.com/ef/core/change-tracking/identity-resolution)
