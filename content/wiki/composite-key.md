---
title: "복합 키"
summary: "여러 열의 조합으로 행 하나를 구별하는 키다."
aliases: ["Composite Key"]
category: "소프트웨어·컴퓨터과학"
tags: ["다대다 관계", "조인 테이블", "튜플 비교"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

강의실에 좌석 번호만 붙여 두면 다른 강의실에도 1번이 있다. 강의실과 번호를 함께 적어야 자리가 하나로 정해진다.

## 사용자와 항목 ID를 따로 모으면 어떤 잘못된 조합까지 조회될까?

주문 1의 상품 A와 주문 2의 상품 B를 찾는다. 주문 번호와 상품을 각각 목록으로 걸면 1의 B까지 딸려 온다. [[튜플]] 단위로 짝을 유지해야 한다.

조합의 의미는 [[관계형 데이터 모델링]]에서 정한다. 지점 안에서만 고유한 회원 번호라면 지점 번호를 떼어 낸 순간 다른 사람이 같은 키를 갖는다.

## 두 번호를 이어 붙이면 될까?

지점 1의 고객 23과 지점 12의 고객 3을 글자로 그냥 이어 붙이면 모두 123이다. 데이터베이스에서 두 열로 구별한 대상을 캐시에 넣는 순간 같은 손님으로 취급하는 셈이다.

각 값을 별도 자리로 보관하거나 자료형과 값의 경계를 보존하는 형식으로 [[직렬화]]하면 이런 혼동을 줄일 수 있다. 구분자 하나만 붙이는 방식이라면 실제 값에도 그 문자가 들어올 수 있는지 확인해야 한다.

> [!memory]
> [[DataLoader]]의 캐시 키도 두 값을 모두 구별해야 한다.

## 참고 자료

- [PostgreSQL: Documentation: 19: 5.5. Constraints · postgresql.org](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [postgresql.org · Tuple](https://www.postgresql.org/docs/17/functions-comparisons.html)
