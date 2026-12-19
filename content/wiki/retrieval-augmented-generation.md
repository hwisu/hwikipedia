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

## 틀린 답을 거꾸로 추적하기

어떤 장비의 반품 기한을 물었다고 하자. 이용 안내 본문에는 ‘14일’이란 숫자가 있고 옆 표에는 ‘개봉한 소모품 제외’라고 적혀 있다. 문서를 일정 글자 수로 잘라 색인을 만들다가 표 제목과 표의 행이 갈라지면 예외 문구를 찾아도 어디에 붙여야 할지 알 수 없다.

본문과 표를 직접 답변 모델에 넣어 같은 질문을 던져 본다. 그때만 맞힌다면 문서 분할이나 순위부터 손볼 근거가 된다. 이 경우 모델의 크기를 키워도 빠진 조건은 돌아오지 않는다.

> [!memory]
> [[컨텍스트 관리]] 때 출처와 적용 날짜를 문단에 붙여 두면 요약 뒤에도 원문으로 돌아갈 수 있다.

## 참고 자료

- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks · arxiv.org](https://arxiv.org/abs/2005.11401)
- [Stanford, Introduction to Information Retrieval · Evaluation of unranked retrieval sets](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html)
