---
title: "ORM의 변경 추적"
summary: "불러온 객체의 변화를 기억했다가 저장할 때 필요한 SQL로 옮기는 기능이다."
aliases: ["ORM Change Tracking"]
category: "소프트웨어·컴퓨터과학"
tags: ["Unit of Work", "Identity Map", "엔티티 생명주기"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

객체의 값을 바꾼 뒤 저장하면 어떤 열을 고쳐야 하는지 누가 알아낼까? ORM이 처음 읽은 값이나 변경 내역을 기억해 두기도 한다.

## 같은 회원을 두 번 읽으면 객체도 두 개일까?

회원 목록에서 7번 회원을 연 뒤 같은 작업 안에서 주문자의 정보를 조회했다. 주문자도 7번 회원이라면 ORM은 [[동일성 맵]]을 통해 앞에서 만든 객체를 다시 건넬 수 있다. 한쪽에서 이름을 고치면 다른 쪽에도 곧장 보이지만 저장 전에는 DB에 옛 이름이 남아 있을 수 있다.

[[데이터베이스 트랜잭션]]은 저장할 변경을 묶어 주지만 메모리에서 객체를 바꾼 순서가 SQL 실행 순서와 같다는 보장까지 하지는 않는다.

## 수정 요청에 없던 값은 그대로일까?

이름만 담긴 수정 요청으로 새 회원 객체를 만들었다. 모든 필드를 수정 대상으로 표시하면 요청에 없던 전화번호까지 빈 값으로 덮어쓸 수 있다. ORM이 같은 회원을 이미 추적하고 있다면 새 객체를 등록하는 단계에서 충돌할 수도 있다.

기존 객체를 읽어 허용된 필드만 옮기거나 수정한 항목을 명시하는 식으로 처리한다. [[HTTP 부분 갱신]]에서는 요청 형식부터 ‘전화번호를 지운다’와 ‘전화번호는 그대로 둔다’를 구분할 수 있어야 한다.

> [!tip]
> 다른 작업의 수정까지 감지하려면 [[낙관적 잠금]] 같은 별도 검사가 필요하다.

## 참고 자료

- [Change Tracking - EF Core · learn.microsoft.com](https://learn.microsoft.com/en-gb/ef/core/change-tracking/)
- [learn.microsoft.com · Identity Map](https://learn.microsoft.com/ef/core/change-tracking/identity-resolution)
