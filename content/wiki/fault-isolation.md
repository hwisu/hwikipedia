---
title: "장애 격리"
summary: "한 부분의 실패가 다른 기능의 자원까지 소진하지 않도록 경계를 두는 설계다."
aliases: ["Fault Isolation"]
category: "소프트웨어·컴퓨터과학"
tags: ["부분 장애", "의존 관계", "실패 전파"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

배의 한 구획에 물이 들어와도 다른 구획은 버티도록 칸막이를 친다. 소프트웨어에서는 기능마다 쓸 수 있는 자원을 나누는 식이다.

## 한 서비스의 느린 응답이 다른 서비스로 번지는 경로를 어떻게 끊을까?

느린 이미지 서버가 공용 연결을 다 차지하면 결제 요청도 기다린다. [[격벽 패턴]]으로 풀을 나누면 사진이 늦어도 결제용 자리는 남는다.

자원을 나눠도 계속 실패하는 경로에 호출이 몰릴 수 있다. 그 경로만 [[서킷 브레이커]]로 잠시 닫아 두는 식으로 두 장치를 조합한다.

> [!memory]
> [[서킷 브레이커]]를 함께 두면 문제가 생긴 경로로 새 작업이 몰리는 일도 줄일 수 있다.

## 참고 자료

- [Bulkhead Pattern - Azure Architecture Center · learn.microsoft.com](https://learn.microsoft.com/azure/architecture/patterns/bulkhead)
