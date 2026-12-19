---
title: "데이터베이스 트랜잭션"
summary: "관련된 읽기와 쓰기를 한 단위로 완료하거나 취소하는 장치다."
aliases: ["Database Transactions"]
category: "소프트웨어·컴퓨터과학"
tags: ["원자적 갱신", "격리 수준", "커밋"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

여러 번의 읽기와 쓰기가 모여 한 가지 일을 이룬다면 중간에 실패했을 때 어디까지 되돌릴지 정해야 한다.

## 조회와 저장 사이에 다른 작업이 끼어들면 어떤 가정이 깨질까?

송금에서 출금만 끝나고 입금이 실패하면 둘을 함께 되돌려야 한다. 그런데 잔액을 두 번 읽을 때 같은 값이 보일지는 [[격리 수준]]에 따라 달라진다.

여러 테이블을 바꾸는 작업에서 [[ORM의 변경 추적]]이 찾아낸 변경을 하나씩 별도로 확정해 버리면 중간 실패 때 일부만 남을 수 있다.

> [!memory]
> [[비관적 잠금]]으로 특정 행을 보호할 때도 트랜잭션의 끝이 중요하다.

## 참고 자료

- [PostgreSQL: Documentation: 19: 13.2. Transaction Isolation · postgresql.org](https://www.postgresql.org/docs/current/transaction-iso.html)
