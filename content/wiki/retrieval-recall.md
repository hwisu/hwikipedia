---
title: "검색 재현율"
summary: "질문에 필요한 자료 가운데 검색 결과가 얼마나 많이 건져 올렸는지를 재는 비율이다."
aliases: ["Recall at K", "Recall@K"]
category: "AI·로보틱스"
tags: ["정보 검색", "순위", "관련 문서"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

도서관 사서가 책을 다섯 권 추천했다. 한 권도 엉뚱하지 않더라도 중요한 여섯 번째 책을 놓쳤을 수 있다. [[검색 증강 생성]]에서 필요한 근거 자체가 빠진 문제를 찾을 때는 가져온 책만 들여다봐서는 부족하다.

## 같은 첫 다섯 권에서 나온 두 점수

질문과 관련 있는 문서를 여덟 편으로 정했다. 검색 결과 상위 다섯 편 중 네 편이 관련 문서라면 재현율은 4÷8로 50%다. 찾은 다섯 편 가운데 맞은 비율을 뜻하는 [[검색 정밀도]]는 4÷5로 80%다. 분모가 다르다.

열 편까지 읽혀 두 편을 더 찾으면 재현율은 75%가 된다. 그만큼 읽을 글이 길어지므로 뒤 단계에서 실제 정답률까지 올랐는지 [[모델 평가]]로 확인한다.

> [!tip]
> 관련 문서 목록이 덜 만들어졌다면 좋은 검색기가 목록 밖의 근거를 찾아도 점수에 반영되지 않을 수 있다.

## 참고 자료

- [Stanford, Introduction to Information Retrieval · Evaluation of unranked retrieval sets](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html)
