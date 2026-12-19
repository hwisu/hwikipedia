---
title: "요청률 제한"
summary: "일정 시간에 받아들일 요청 수를 제한하는 방식이다."
aliases: ["Rate Limiting"]
category: "소프트웨어·컴퓨터과학"
tags: ["rate limiting", "스로틀링", "쿼터"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

한 사람이 창구를 독차지하지 않도록 일정 시간 동안 몇 번까지 요청할 수 있는지 정한다. 같은 한도라도 몰아서 쓸 수 있는지는 다르다.

## 한꺼번에 열 번은 가능할까?

[[토큰 버킷]]에 표를 초당 두 장씩 채우되 열 장까지만 모은다. 잠잠하다가 열 건을 한꺼번에 처리해도 그 뒤로는 표가 채워지는 만큼만 받을 수 있다.

요청을 거절하는 대신 [[가상 대기실]]에서 순서를 기다리게 할 수도 있다. 사용자가 기다릴 수 있는 시간도 설계 조건이다.

> [!tip]
> 느린 작업은 적게 들어와도 쌓일 수 있어 [[동시성 제한]]도 함께 살핀다.

## 참고 자료

- [Throttle requests to your HTTP APIs for better throughput in API Gateway - Amazon API… · docs.aws.amazon.com](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-throttling.html)
