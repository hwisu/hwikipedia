---
title: "관계형 데이터 모델링"
summary: "사실을 표로 나누고 키로 관계를 표현하는 설계다."
aliases: ["Relational Modeling"]
category: "소프트웨어·컴퓨터과학"
tags: ["정규화", "JSONB", "외래 키"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

표의 한 줄에 무엇을 담을지 정하는 것부터 시작한다. 책 한 권과 그 책을 빌린 기록 한 건은 수가 다르게 늘어난다.

## 함께 읽는 데이터도 따로 수정하거나 검색한다면 언제 테이블로 분리할까?

책마다 저자의 주소를 복사하면 이사할 때 여러 행을 고쳐야 한다. 저자 표를 따로 두고 책과 저자를 [[외래 키]]로 연결하면 주소를 한 군데서 바꿀 수 있다.

이 구조로 바꾸려면 예전 주소를 저자별로 모아야 한다. 같은 저자에게 서로 다른 주소가 남아 있을 때 어떤 값을 살릴지는 [[스키마 마이그레이션]] 전에 결정한다.

> [!memory]
> 공저라면 연결 표에 책과 저자 번호를 [[복합 키]]로 둘 수 있다.

## 참고 자료

- [PostgreSQL: Documentation: 19: 3.3. Foreign Keys · postgresql.org](https://www.postgresql.org/docs/current/tutorial-fk.html)
