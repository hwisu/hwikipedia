---
title: "영상 검색"
summary: "글이나 이미지로 영상에서 관련 있는 작품 또는 시간 구간을 찾아내는 기술이다."
aliases: ["Video Retrieval"]
category: "문화·출판"
tags: ["영상 구간 검색", "시간 코드", "자막"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

두 시간짜리 영상에서 특정한 동작이 나오는 몇 초를 찾으려면 화면에 무엇이 있었는지와 언제 있었는지를 함께 기억해야 한다.

## 문을 여는 걸까, 닫는 걸까?

‘문을 닫고 돌아서는 사람’을 찾을 때 정지 화면 하나로는 여는지 닫는지 분간하기 어렵다. 앞뒤 프레임을 묶은 [[영상 임베딩]]과 자막을 함께 비교해 볼 수 있다.

같은 장면도 [[비디오 코덱]]의 압축 구조에 따라 찾아낸 위치부터 바로 재생하기 어려울 수 있다. 찾는 시간과 재생을 시작하는 시간을 따로 잰다.

## 검색에 성공했는데 다시 한참 찾아야 한다면

축구 경기 90분에서 골 장면 하나를 찾는다. 경기 영상 자체가 맨 위에 떴다면 어느 경기인지 맞혔다. 그런데 재생 버튼을 누를 때마다 전반전 시작으로 돌아간다면 골 장면은 아직 찾지 못한 셈이다.

정답이 60초에서 70초이고 검색기가 65초에서 75초를 골랐다고 하자. 겹치는 시간은 5초, 둘을 합쳐 차지하는 범위는 15초다. 이 비율은 3분의 1이다. 영상 순위를 따지는 일과 시작점과 끝점을 얼마나 잘 찾았는지 재는 일을 나눌 수 있다.

> [!memory]
> [[검색 증강 생성]]에 쓸 때는 영상 제목과 함께 찾은 구간의 시각을 남긴다.

## 참고 자료

- [CLIP4Clip: An Empirical Study of CLIP for End to End Video Clip Retrieval · arxiv.org](https://arxiv.org/abs/2104.08860)
- [Google Research, Multi-modal Transformer for Video Retrieval](https://research.google/pubs/multi-modal-transformer-for-video-retrieval/)
