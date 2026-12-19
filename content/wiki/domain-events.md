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

## 같은 사건도 받는 쪽마다 필요한 정보가 다르다

배송팀이 결제 승인을 들은 뒤 주문의 최신 주소를 다시 읽었다. 그사이에 구매자가 주소를 바꿨다면 주문 당시 주소로 보내야 할지 바뀐 주소로 보내야 할지 사건 이름만으로는 알 수 없다.

사건이 일어났을 때의 값이 중요하면 그 값을 함께 전하거나 당시 판본을 찾아갈 수 있게 한다. 외부로 발행할 때는 내부 표의 모든 열을 복사하기보다 받는 쪽에 필요한 정보와 바꿀 수 없는 의미를 합의한다.

> [!memory]
> 업무 기록과 발송할 내용을 같은 [[데이터베이스 트랜잭션]]에 쓰는 [[트랜잭셔널 아웃박스]]가 한 방법이다.

## 참고 자료

- [Domain events: Design and implementation - .NET · learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/domain-events-design-implementation?WT.mc_id=DOP-MVP-33518)
- [docs.aws.amazon.com · Transactional Outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
