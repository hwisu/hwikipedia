---
title: "연속 배칭"
summary: "생성 도중에도 끝난 요청을 빼고 빈자리에 새 요청을 넣는 방식이다."
aliases: ["Continuous Batching"]
category: "AI·로보틱스"
tags: ["continuous batching", "요청 대기열", "스케줄링"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

한 줄 번역과 긴 소설을 한 묶음으로 생성한다면 번역이 훨씬 먼저 끝날 수 있다. 그 자리에 다음 번역을 넣으려면 소설이 끝날 때까지 기다려야 할까?

## 토큰을 하나 만들 때마다 바뀌는 명단

처음 정한 묶음을 끝까지 유지하면 번역이 끝난 자리는 소설을 다 쓸 때까지 비게 된다. 연속 배칭에서는 매 [[프리필과 디코딩|디코딩]] 단계에 어떤 요청을 함께 처리할지 다시 정한다. 소설의 다음 토큰을 계산할 때 새 번역도 함께 처리할 수 있다.

:::motion batch

## 빈자리가 생겼는데 요청을 못 넣는다

짧은 답 하나를 다 썼는데 다음 요청에 수백 쪽짜리 자료가 붙어 있다. 요청 수만 보면 한 자리가 비었지만 이미 진행 중인 긴 대화가 [[KV 캐시]]를 차지해 새 자료를 보관할 공간이 부족할 수 있다.

입력 읽기를 작은 구간으로 나눠 진행 중인 답의 생성을 끼워 넣는 방법도 있다. 이 경우 새 요청이 첫 글자를 받는 시간과 기존 사용자가 다음 글자를 기다리는 간격을 같이 봐야 한다.

> [!tip]
> 사용자가 자료를 모아 한 번에 맡기는 [[일괄 추론]]에서도 서버는 내부적으로 연속 배칭을 쓸 수 있다. 접수한 작업 한 건이 계산 한 묶음과 꼭 일치할 필요는 없다.

## 참고 자료

- [Continuous batching from first principles · huggingface.co](https://huggingface.co/blog/continuous_batching)
- [Batchers — NVIDIA Triton Inference Server](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html)
