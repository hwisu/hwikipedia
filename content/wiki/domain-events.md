---
title: "도메인 이벤트"
summary: "업무에서 이미 일어났고 다른 처리에도 의미가 있는 사실을 표현한 메시지다."
aliases: ["Domain Events"]
category: "소프트웨어·컴퓨터과학"
tags: ["결제", "구독", "가입"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

업무에서 다른 사람이 알아야 할 변화를 과거형으로 말해 보자. ‘결제해 달라’와 ‘결제가 승인됐다’의 차이가 드러난다.

## 승인은 끝났는데 왜 배송을 모를까?

‘결제하라’는 요청이고 ‘결제가 승인됐다’는 사건이다. 주문 쪽에서는 승인 내역이 확정돼야 배송을 시작한다. 발행 전에 서버가 멈추면 어떻게 될까?

누락된 승인을 복구할 때 [[이벤트 소싱]]을 쓴 시스템이라면 원래 사건을 다시 읽을 수 있다. 다음 처리자가 이미 받았을 가능성도 살펴야 한다.

> [!memory]
> 업무 기록과 발송할 내용을 같은 [[데이터베이스 트랜잭션]]에 쓰는 [[트랜잭셔널 아웃박스]]가 한 방법이다.

## 참고 자료

- [Domain events: Design and implementation - .NET · learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-events-design-implementation?WT.mc_id=DOP-MVP-33518)
