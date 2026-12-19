---
title: "이벤트 루프"
summary: "준비된 사건을 받아 그에 맞는 코드를 차례로 실행하는 구조다."
aliases: ["Event Loop"]
category: "소프트웨어·컴퓨터과학"
tags: ["비동기 I/O", "마이크로태스크", "콜백"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

전화가 올 때까지 한 자리에 서 있는 대신 다른 일을 하다 벨이 울리면 받는다. 준비된 일을 차례로 꺼내 실행하는 방식이다.

## 한 요청의 긴 계산이 다른 연결의 응답을 늦추는 이유는 뭘까?

파일 읽기를 맡기면 기다리는 동안 다른 요청을 처리할 수 있다. 하지만 한 [[콜백]]이 거대한 표를 정렬하느라 오래 걸리면 이미 도착한 답도 화면으로 못 보낸다.

한 덩어리씩 처리하는 [[스트림 처리]]에서도 덩어리 하나를 다루는 계산이 길면 다른 요청은 그 시간만큼 밀린다.

> [!memory]
> [[비동기 쓰기]]로 바꿔도 쓰기 전에 하는 계산량은 그대로다.

## 참고 자료

- [Don't Block the Event Loop (or the Worker Pool) · nodejs.org](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop)
