---
title: "발행·구독"
summary: "발행자가 주제에 메시지를 올리면 구독한 쪽으로 전달하는 통신 방식이다."
aliases: ["Publish–Subscribe", "Pub/Sub"]
category: "소프트웨어·컴퓨터과학"
tags: ["Pub/Sub", "채널 구독", "팬아웃"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

소식을 내는 쪽은 주제를 붙이고, 받는 쪽은 관심 있는 주제를 골라 둔다. 구독자가 늘어도 발행자가 매번 명단을 고칠 필요가 없다.

## 많은 접속자 중 특정 주제에 관심 있는 사람에게만 어떻게 전달할까?

주문 한 건을 배송과 통계가 모두 받아야 한다면 구독을 나눈다. 배송 쪽의 여러 작업자는 같은 구독에서 일을 나눠 가질 수 있다.

서버 내부에서는 구독을 나누고 웹 화면에서는 [[서버 전송 이벤트]]로 한 이용자가 볼 소식만 전달하는 식으로 조합할 수 있다.

수신자가 자기 상태를 들고 메시지를 하나씩 처리하게 만들 수도 있다. [[액터 모델]]에서는 누가 어떤 상태를 바꿀 수 있는지까지 정한다.

> [!memory]
> [[메시지 큐]]에서 작업을 나눠 갖는 일과 여러 곳에 복사해 보내는 [[팬아웃]]은 다르다.

## 참고 자료

- [What is Pub/Sub and Pub/Sub Lite?  |  Google Cloud Documentation · docs.cloud.google.com](https://docs.cloud.google.com/pubsub/docs/pubsub_overview)
