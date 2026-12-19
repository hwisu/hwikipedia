---
title: "스키마 마이그레이션"
summary: "사용 중인 데이터베이스의 구조를 버전별 변경으로 옮기는 작업이다."
aliases: ["Schema Migration", "DB 마이그레이션"]
category: "소프트웨어·컴퓨터과학"
tags: ["데이터베이스", "하위 호환성", "스키마"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

이미 쓰고 있는 장부의 칸을 바꾸는 일이다. 새 장부를 인쇄하는 동안에도 옛 양식에 주문이 들어온다.

## 이전 버전도 읽을 수 있게 바꾸기

이름 열을 둘로 쪼갤 때 기존 열부터 지우면 구버전이 멈춘다. 새 열을 추가하고 [[백필]]로 빈 값을 채운 뒤 읽는 쪽을 전환한다.

저장 형식이 바뀌어도 잠시 예전 코드가 동작하도록 두면 [[가역적 설계]]의 여지가 생긴다. 옛 열을 지우기 전에 마지막으로 읽은 곳을 확인한다.

## 이전 프로그램이 아직 쓰고 있다면?

새 열에 금액을 원 단위로 저장하고 옛 열에는 만 원 단위로 두기로 했다. 기존 주문의 [[백필]]까지 마쳤는데 이전 프로그램이 옛 열에만 환불을 기록했다. 빈칸 검사를 통과해도 두 금액은 달라진다.

새 열을 읽기 전에 쓰는 주체를 먼저 파악한다. 정기 작업과 관리 화면까지 두 형식을 함께 갱신하는지 확인하고, 바뀐 기간의 자료를 한 번 더 대조한 뒤 읽는 곳을 전환한다.

> [!memory]
> 기존 DB에 이력을 처음 붙일 때는 실제 구조와 기준 버전이 같은지 대조한다. [[점진적 시스템 교체]]의 출발점이다.

## 참고 자료

- [PostgreSQL: Documentation: 19: ALTER TABLE · postgresql.org](https://www.postgresql.org/docs/current/sql-altertable.htm)
- [docs.gitlab.com · Data Backfill](https://docs.gitlab.com/development/database/batched_background_migrations/)
