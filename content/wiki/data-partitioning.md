---
title: "데이터 파티셔닝"
summary: "한 덩어리의 데이터를 키나 범위에 따라 여러 부분으로 나누는 방법이다."
aliases: ["Data Partitioning"]
category: "소프트웨어·컴퓨터과학"
tags: ["샤딩", "키 범위", "해시 분할"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

거래 내역을 연도별 장부로 나누면 올해 내역만 볼 때는 한 권이면 된다. 반대로 한 사람의 평생 기록은 여러 권에 걸친다.

## 데이터 양이 균등한데도 특정 서버에만 요청이 집중되는 이유는 뭘까?

주문을 월별로 나누면 지난달 조회 때 다른 달을 건너뛸 수 있다. 하지만 오늘 주문이 몰리면 이번 달에만 쓰기가 집중된다. 이런 곳이 [[핫 파티션]]이다.

테이블 하나를 나눈다고 복사본이 생기지는 않는다. 여러 서버에 같은 자료를 유지하다 생기는 [[복제 지연]]과는 원인부터 다르다.

## 월별 표를 만들면 언제 덜 읽을까?

주문 시각을 기준으로 12개 표에 나눴다면 3월 1일 이상, 4월 1일 미만이라는 조건으로 3월 표만 남길 수 있다. 이런 식으로 관계없는 부분을 건너뛰는 작업을 파티션 가지치기라 한다.

월을 모르는 주문 번호 하나만 받으면 열두 표 모두 후보가 된다. 이때는 표마다 번호를 빨리 찾는 [[데이터베이스 인덱스]]가 따로 필요할 수 있다. 실행 계획에서 방문한 표와 각 표 안에서 읽은 행을 나눠 살핀다.

> [!tip]
> [[데이터베이스 인덱스]]를 정할 때도 각 조각에서 자주 찾는 조건을 따로 본다.

## 참고 자료

- [PostgreSQL: Documentation: 15: 5.11. Table Partitioning · postgresql.org](https://www.postgresql.org/docs/15/ddl-partitioning.html)
- [docs.aws.amazon.com · Hot Partition](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html)
