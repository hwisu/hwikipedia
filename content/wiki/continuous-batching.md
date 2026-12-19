---
title: "연속 배칭"
summary: "생성 도중에도 끝난 요청을 빼고 빈자리에 새 요청을 넣는 방식이다."
aliases: ["Continuous Batching"]
category: "AI·로보틱스"
tags: ["continuous batching", "요청 대기열", "스케줄링"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

글자 수가 제각각인 답을 한꺼번에 만들면 빈자리가 하나씩 생긴다. 다음 번 토큰을 계산할 때 그 자리에 새 요청을 끼워 넣는다.

## 먼저 끝난 요청의 자리를 새 작업이 바로 채울 수 있을까?

한 줄 번역과 긴 소설을 같이 생성하면 번역이 먼저 끝난다. 매 [[프리필과 디코딩|디코딩]] 단계에서 묶음을 다시 짜면 소설이 끝나기 전에 다른 번역을 시작할 수 있다.

[[일괄 추론]]에서 긴 요청 하나가 묶음의 다음 출발을 늦추는 상황과 비교해 볼 만하다.

> [!tip]
> 빈자리 하나에 긴 요청이 들어가려면 [[KV 캐시]] 공간도 충분해야 한다.

## 참고 자료

- [Continuous batching from first principles · huggingface.co](https://huggingface.co/blog/continuous_batching)
