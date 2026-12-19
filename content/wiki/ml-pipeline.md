---
title: "기계학습 데이터 파이프라인"
summary: "수집한 자료가 검수와 학습, 평가를 거쳐 모델로 나오는 경로다."
aliases: ["ML Pipeline"]
category: "AI·로보틱스"
tags: ["데이터 버전 관리", "모델 서빙", "재현성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

학습에 쓴 사진 한 장을 골라 보자. 어디서 왔고 누가 정답을 붙였으며 어느 모델에 들어갔는지 거슬러 올라갈 수 있어야 한다.

## 새 모델에서 동작 하나만 달라졌다면?

어제까지 멀쩡하던 팔이 컵을 놓친다. [[rosbag]]은 같아도 센서 시각을 맞춘 코드가 달라졌다면 학습용 짝이 바뀐다. 원본과 변환 규칙, 모델을 [[데이터 계보]]로 잇는다.

학습이 끝난 뒤에도 [[데이터 수명주기]]가 이어진다. 대용량 영상은 다른 곳으로 옮기더라도 그 영상을 가리키던 버전표까지 없애면 같은 실험을 재현하기 어렵다.

> [!memory]
> [[모델 평가]] 때는 가중치를 고정하고 입력만 바꿔 보면 원인을 좁힐 수 있다.

## 참고 자료

- [Data validation using TFX Pipeline and TensorFlow Data Validation · tensorflow.org](https://www.tensorflow.org/tfx/tutorials/tfx/penguin_tfdv)
