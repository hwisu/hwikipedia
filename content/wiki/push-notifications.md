---
title: "푸시 알림"
summary: "앱이 매번 확인하러 오지 않아도 서버가 기기에 소식을 보내는 방식이다."
aliases: ["Push Notifications"]
category: "소프트웨어·컴퓨터과학"
tags: ["발제문 등록", "전달 시점", "중복 방지"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

앱을 열어 새 소식이 있는지 계속 묻는 대신 소식이 생긴 쪽에서 기기에 알림을 보낸다. 보낸 시점과 사람이 읽은 시점 사이에는 여러 단계가 있다.

## 알림은 왔는데 왜 댓글이 안 보일까?

댓글을 저장하기 전에 알림이 도착하면 누른 사람이 빈 화면을 본다. [[도메인 이벤트]]를 저장 완료와 맞추고 알림에는 다시 조회할 식별자를 담는다.

[[발행·구독]] 구조로 한 사건을 여러 기기에 전파한다면 한 기기에서 읽은 뒤 다른 기기에 남아 있는 알림도 생각해야 한다.

> [!memory]
> 기기가 오프라인이면 늦게 도착할 수 있다. 지난 경기 속보에는 짧은 [[메시지 유효기간]]이 어울린다.

## 참고 자료

- [Set the lifespan of a message  |  Firebase Cloud Messaging · firebase.google.com](https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan)
