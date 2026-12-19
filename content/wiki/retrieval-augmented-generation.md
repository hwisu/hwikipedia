---
title: "검색 증강 생성"
summary: "질문과 관련된 자료를 먼저 찾아 모델의 입력에 더하고 답을 생성하는 방식이다."
aliases: ["Retrieval-Augmented Generation", "RAG"]
category: "AI·로보틱스"
tags: ["RAG", "문서 분할", "검색"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

책을 펴 놓고 시험을 치르는 셈이다. 어느 쪽을 펼칠지 고르는 단계와 펼친 내용을 바탕으로 답을 쓰는 단계가 있다.

## 문서가 있는데도 답이 틀린다면?

개정된 규정을 물었는데 옛 조항만 검색됐다면 문장을 매끄럽게 써도 오답이다. [[검색 재현율]]과 찾은 내용을 제대로 인용했는지를 따로 잰다.

찾은 두 조항이 같은 개정문을 가리킬 수도 있다. [[지식 그래프]]에 원문과 인용 관계를 남기면 독립적인 근거를 세는 데 도움이 된다.

> [!memory]
> [[컨텍스트 관리]] 때 출처와 적용 날짜를 문단에 붙여 두면 요약 뒤에도 원문으로 돌아갈 수 있다.

## 참고 자료

- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · arxiv.org](https://arxiv.org/abs/2005.11401)
