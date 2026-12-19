---
title: "데이터 수명주기"
summary: "데이터를 만든 뒤 사용하고 보관하다가 삭제하기까지 거치는 단계들이다."
aliases: ["Data Lifecycle"]
category: "소프트웨어·컴퓨터과학"
tags: ["파티셔닝", "보존 기간", "집계 테이블"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

어제 찍은 영상과 십 년 전 영상은 다시 열어 보는 빈도가 다르다. 얼마나 자주 읽고 언제까지 보관할지에 따라 둘 곳이 달라진다.

## 싼 곳으로 바로 옮기지 않는 이유

첫 주에는 매일 읽는 로그도 석 달 뒤에는 장애 조사 때만 찾는다. 싼 [[저장 등급]]으로 옮기기 전에 긴급 복구 시간과 꺼낼 때의 요금을 계산한다.

이용자를 다시 식별할 수 있다면 [[개인정보 수명주기]]의 기준도 함께 적용한다. 저장료가 거의 들지 않아도 무기한 남겨 둘 근거가 되는 건 아니다.

기간별로 오래된 자료를 통째로 옮길 생각이라면 [[데이터 파티셔닝]]을 설계할 때부터 보관 기한과 경계를 맞춰 두면 관리하기 쉽다.

## 날짜만 보고 지우기 어려운 이유

원본 사진을 지워도 미리보기와 검색 결과에 작은 사본이 남을 수 있다. 반대로 원본을 먼저 치우면 미리보기를 만드는 작업이 뒤늦게 실패했을 때 다시 만들 수 없다.

그래서 만료 날짜와 처리 완료 여부를 나눠 기록한다. 원본을 장기 보관용 [[저장 등급]]으로 옮기는 작업이라면 새 복사본이 읽히는지, 원래 주소를 참조하던 곳이 어디인지 확인한 뒤 이전 사본을 정리한다.

> [!memory]
> [[총소유비용]]에는 장기 보관료와 복원 비용이 모두 들어간다.

## 참고 자료

- [Cost optimization - Amazon Simple Storage Service · docs.aws.amazon.com](https://docs.aws.amazon.com/AmazonS3/latest/userguide/cost-optimization.html)
- [docs.aws.amazon.com · Storage Class](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)
