---
title: "이벤트 소싱"
summary: "입금과 출금처럼 상태를 바꾼 사건들을 순서대로 저장하고, 그 기록에서 현재 상태를 계산하는 방식이다."
aliases: ["Event Sourcing"]
category: "소프트웨어·컴퓨터과학"
tags: ["이벤트 로그", "상태 재구성", "CQRS"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

장부 맨 아래 합계가 바뀌어도 입출금 내역은 남는다. 이런 내역을 차례로 적용해 현재 상태를 구한다.

## 과거의 잔액을 어떻게 알아낼까?

잔액 7천 원만 남기면 만 원 입금 뒤 3천 원을 썼는지 알 수 없다. 입출금을 순서대로 남기면 과거 시점의 잔액도 구할 수 있다.

모든 [[도메인 이벤트]]를 영구히 보관해야 하는 것은 아니다. 원본을 사건으로 둘지, 상태를 저장하고 필요한 알림만 따로 보낼지를 구별한다.

## 틀린 기록은 지워야 할까?

어제 3천 원을 출금했는데 오늘 착오로 확인됐다. 원래 사건을 지우면 어제 장부에서 왜 3천 원이 줄어 있었는지 설명하기 어려워진다. 취소할 원래 번호를 가리키는 정정 사건을 덧붙이면 두 시점의 사정을 모두 남길 수 있다.

다만 정정이 적용될 날짜와 실제로 기록한 날짜가 다를 수 있다. ‘어제 알던 잔액’과 ‘오늘 다시 계산한 어제 잔액’을 모두 보여 주려면 시간 기준도 구분해서 저장해야 한다.

> [!memory]
> [[스냅샷]] 이후만 읽으면 복원이 빨라진다. [[리플레이 검증]] 때 실제 출금까지 반복하지 않도록 분리한다.

## 참고 자료

- [Azure Cosmos DB design pattern: Event sourcing - Code Samples · learn.microsoft.com](https://learn.microsoft.com/en-us/samples/azure-samples/cosmos-db-design-patterns/event-sourcing/)
- [learn.microsoft.com · Event Sourcing Snapshot](https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing)
