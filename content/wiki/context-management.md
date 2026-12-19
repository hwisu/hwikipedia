---
title: "컨텍스트 관리"
summary: "모델이 한 번에 참고할 수 있는 범위 안에서 무엇을 남기고 다시 불러올지 정하는 일이다."
aliases: ["Context Management"]
category: "AI·로보틱스"
tags: ["대화 요약", "메시지 이력", "무상태 API"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

모델이 한 번에 읽을 수 있는 분량은 한정돼 있다. 다음 답에 꼭 필요한 정보가 무엇인지에 따라 남길 내용도 달라진다.

## 오래된 대화를 줄일 때 어떤 결정과 제약을 보존해야 할까?

긴 오류 기록을 줄일 때 실패한 명령과 버전, 아직 배제하지 못한 가설을 남긴다. 결론만 남기면 다음 [[세션 인계]]에서 같은 실험을 반복하기 쉽다.

처음부터 자료 전부를 넣는 대신 [[검색 증강 생성]]으로 필요한 부분만 다시 불러올 수도 있다. 이때는 어떤 자료가 빠졌는지를 확인할 수 있게 검색 조건도 남긴다.

> [!tip]
> [[문맥 창]]이 넓어도 오래된 지시와 최신 결정을 구분할 필요는 남는다.

## 참고 자료

- [Effective context engineering for AI agents \ Anthropic · anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
