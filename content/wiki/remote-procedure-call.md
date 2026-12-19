---
title: "원격 프로시저 호출"
summary: "다른 프로세스에서 실행할 작업을 함수처럼 호출하는 통신 방식이다."
aliases: ["Remote Procedure Call", "RPC"]
category: "소프트웨어·컴퓨터과학"
tags: ["RPC", "Connect", "Protocol Buffers"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

함수 호출 한 줄 뒤에서 인자를 포장해 보내고, 저쪽이 일을 끝내면 결과를 돌려받는다. 답이 오지 않는 경우도 계산에 넣어야 한다.

## 다른 언어의 클라이언트와 서버가 호출 계약을 어떻게 공유할까?

재고 차감에 성공했는데 응답만 사라지면 호출자는 시간 초과를 본다. [[인터페이스 정의 언어]]로 인자와 결과를 공유해도 이런 모호함은 남는다.

[[외부 함수 인터페이스]]도 다른 언어의 코드를 부르는 데 쓰인다. 결과를 기다리다가 상대 컴퓨터와 연결이 끊어질 수 있는지부터 구별하면 이해하기 쉽다.

## 남은 시간도 같이 전달한다

앱이 답을 기다릴 수 있는 시간이 1초다. 주문 서버가 700밀리초를 이미 썼는데 다음 호출에 새로 1초를 주면 이용자가 포기한 뒤에도 서버는 한참 일할 수 있다.

처음 정한 마감 시각이나 남은 시간을 다음 단계에 알려 주면, 이제는 끝낼 수 없는 작업을 일찍 멈추거나 일부 결과만 돌려줄 여지가 생긴다. 다만 중단 신호가 전달될 때 이미 확정한 변경까지 저절로 취소되는 것은 아니다.

> [!memory]
> [[재시도 전략]]을 세우기 전에 같은 요청이 두 번 도착했을 때의 효과를 정한다.

## 참고 자료

- [Introduction to gRPC · grpc.io](https://grpc.io/docs/what-is-grpc/introduction/)
- [protobuf.dev · Interface Definition Language](https://protobuf.dev/programming-guides/proto3/)
- [gRPC, Deadlines](https://grpc.io/docs/guides/deadlines/)
