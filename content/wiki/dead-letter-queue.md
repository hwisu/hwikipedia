---
title: "실패 메시지 큐"
summary: "처리에 거듭 실패한 메시지를 원래 대기열에서 꺼내 따로 보관하는 곳이다."
aliases: ["Dead Letter Queue", "DLQ"]
category: "소프트웨어·컴퓨터과학"
tags: ["DLQ", "재처리", "격리"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

한 건이 계속 실패하더라도 뒤에 선 작업까지 멈출 필요는 없다. 문제가 생긴 메시지를 별도로 보관할 곳을 마련한다.

## 주문서에 필수 항목이 빠졌다면?

필수 필드가 빠진 주문은 다시 읽어도 실패한다. [[재시도 전략]]에 횟수 제한을 두고 실패 원인과 원문을 격리하면 다른 주문은 계속 보낼 수 있다.

[[비동기 쓰기]]를 쓰는 서비스라면 사용자에게도 실패 상태가 보여야 한다. 관리자가 문제를 발견한 시간과 이용자가 기다린 시간은 다르다.

## 실패 큐가 비었는데 주문이 사라졌다

주문 메시지의 형식이 잘못돼 발행자가 처음부터 큐에 넣지 못했다고 하자. 이 주문은 실패 큐에도 도착할 수 없다. 반대로 메시지를 받은 작업자가 외부 서비스 오류를 무시하고 처리에 성공했다고 알린 경우에도 실패 큐는 비어 있다.

접수한 주문과 실제 처리 결과를 주문 번호로 대조하면 어디서 빠졌는지 범위를 좁힐 수 있다. 실패 큐에서 메시지를 꺼내 다시 보내는 [[재구동]]은 그 안에 메시지가 남아 있을 때만 가능하다.

> [!tip]
> 주문 처리가 중간에 멈춰도 재고는 이미 줄었을 수 있다. 같은 주문을 다시 처리할 때 재고가 두 번 차감되지 않도록 [[멱등성]]을 확인한다.

## 참고 자료

- [Using dead-letter queues in Amazon SQS - Amazon Simple Queue Service · docs.aws.amazon.com](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
- [docs.aws.amazon.com · Dead-letter Redrive](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-configure-dead-letter-queue-redrive.html)
