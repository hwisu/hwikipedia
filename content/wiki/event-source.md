---
title: "EventSource"
summary: "브라우저에서 서버가 보내는 이벤트 흐름을 열고 이름별로 받아 처리하는 웹 인터페이스다."
aliases: ["Event Source API", "EventSource API"]
category: "소프트웨어·컴퓨터과학"
tags: ["웹 API", "이벤트 스트림", "재연결"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

경기 점수가 달라질 때마다 서버가 한 줄씩 소식을 보낸다고 하자. 브라우저에서 연결을 만들고, 줄을 읽어 사건의 경계를 찾아내고, 끊길 때마다 다시 접속하는 일을 모두 직접 짤 필요는 없다. [[서버 전송 이벤트]]를 위한 장치가 준비돼 있다.

## 빈 줄 하나가 중요한 이유

서버는 text/event-stream 형식으로 보낸다. data 필드 여러 줄은 줄바꿈으로 이어지고 빈 줄이 오면 이벤트 한 건을 내보낸다. event 필드에 score를 붙였다면 그 이름에 등록한 처리기가, 이름이 없다면 기본 message 처리기가 받는다.

id가 27인 사건까지 받은 뒤 연결이 끊어지면 브라우저는 재접속할 때 [[Last-Event-ID]]에 마지막 번호를 담을 수 있다. 그 뒤 기록을 이어 줄지 최신 상태를 다시 보낼지는 서버가 정한다.

> [!tip]
> 더 들을 이유가 없다면 close로 연결을 닫는다. [[이벤트 루프]]에서 같은 소식을 두 번 처리하지 않으려면 화면을 다시 열 때 이전 연결이 남았는지도 살핀다.

## 참고 자료

- [html.spec.whatwg.org · Event Source API](https://html.spec.whatwg.org/multipage/server-sent-events.html)
