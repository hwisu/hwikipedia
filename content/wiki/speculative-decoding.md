---
title: "추측 디코딩"
summary: "작은 모델이 후속 토큰을 미리 제안하고 큰 모델이 한꺼번에 검증하는 생성법이다."
aliases: ["Speculative Decoding"]
category: "AI·로보틱스"
tags: ["speculative decoding", "초안 모델", "수락률"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

뒤에 올 말 몇 개를 미리 써 두면 큰 모델은 한 번에 여러 자리를 검사할 수 있다. 초안을 싸게 만들고 많이 통과시켜야 이득이다.

## 초안이 틀리면 어떻게 될까?

초안 다섯 토큰 중 두 번째에서 거절되면 그 뒤 초안도 그대로 쓸 수 없다. [[수락률]]이 낮으면 초안을 만드는 비용만 커진다.

입력은 길고 답은 짧다면 [[프롬프트 캐싱]] 쪽에 시간을 줄일 여지가 더 클 수 있다. 두 방법이 아끼는 계산은 서로 다르다.

> [!memory]
> 원 논문의 검증 규칙은 목표 모델의 출력 분포를 보존한다. [[프리필과 디코딩]] 중 출력을 잇는 단계를 줄이는 방법이다.

## 참고 자료

- [Fast Inference from Transformers via Speculative Decoding · arxiv.org](https://arxiv.org/abs/2211.17192)
