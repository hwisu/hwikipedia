---
title: "서버 전송 이벤트"
summary: "HTTP 응답을 열어 두고 서버가 브라우저로 사건을 이어 보내는 방식이다."
aliases: ["Server-Sent Events", "SSE"]
category: "소프트웨어·컴퓨터과학"
tags: ["SSE", "폴링", "재연결"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

브라우저가 연결을 열어 놓으면 서버가 소식이 생길 때마다 같은 통로로 텍스트를 흘려보낸다.

## 응원 댓글도 같은 길로 갈까?

경기 점수처럼 받는 일이 대부분이면 [[EventSource]]로 연결해 새 점수만 받을 수 있다. 응원 댓글은 별도 요청으로 보낸다.

[[발행·구독]]으로 모은 소식을 브라우저까지 전달하는 마지막 구간에 쓸 수 있다. 내부에서 구독자마다 별도의 연결을 유지해야 한다는 뜻은 아니다.

> [!memory]
> 재연결할 때 마지막 사건 번호를 보내도 서버가 기록을 보관해야 복구할 수 있다. [[이벤트 순서]]가 중요한 이유다.

## 참고 자료

- [Server-sent events - Web APIs · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)
