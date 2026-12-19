---
title: "실패 메시지 큐"
summary: "여러 번 처리하지 못한 메시지를 본래 줄에서 꺼내 따로 보관하는 곳이다."
aliases: ["Dead Letter Queue", "DLQ"]
category: "소프트웨어·컴퓨터과학"
tags: ["DLQ", "재처리", "격리"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

한 건이 계속 실패하더라도 뒤에 선 작업까지 멈출 필요는 없다. 문제가 생긴 메시지를 별도로 보관할 곳을 마련한다.

## 계속 실패하는 작업을 언제 꺼내 두고 어떤 근거로 재처리할까?

필수 필드가 빠진 주문은 다시 읽어도 실패한다. [[재시도 전략]]에 횟수 제한을 두고 실패 원인과 원문을 격리하면 다른 주문은 계속 보낼 수 있다.

[[비동기 쓰기]]를 쓰는 서비스라면 사용자에게도 실패 상태가 보여야 한다. 관리자가 문제를 발견한 시간과 이용자가 기다린 시간은 다르다.

> [!tip]
> 오류를 고쳐 [[재구동]]하기 전 이미 일부 반영됐는지 확인한다. [[멱등성]]이 필요한 순간이다.

## 참고 자료

- [Using dead-letter queues in Amazon SQS - Amazon Simple Queue Service · docs.aws.amazon.com](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
