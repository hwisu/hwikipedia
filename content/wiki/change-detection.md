---
title: "변경 감지"
summary: "두 시점의 기록을 비교해 관심 있는 차이를 찾아내는 과정이다."
aliases: ["Change Detection"]
category: "소프트웨어·컴퓨터과학"
tags: ["스냅숏", "차이 비교", "중복 알림"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

어제와 오늘의 사본을 어디까지 같다고 볼지 먼저 정해야 한다. 한 글자만 달라져도 중요한 문서가 있는가 하면, 매번 바뀌는 시각이 붙는 문서도 있다.

## 파일이 달라지면 내용도 달라졌을까?

공고 페이지의 날짜 표시가 바뀌면 [[ETag]]도 달라질 수 있다. 새 본문을 가져온 뒤 조항과 시행일을 따로 대조해야 실제 요건이 바뀌었는지 안다.

실제로는 [[작업 스케줄링]]으로 같은 문서를 정기적으로 읽는 경우가 많다. 마지막 검사 시각과 문서가 바뀐 시각은 서로 다른 기록이다.

> [!memory]
> [[법령과 조례]]는 새로 게시된 날과 적용하기 시작하는 날을 따로 기록한다.

## 참고 자료

- [HTTP conditional requests - HTTP · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
