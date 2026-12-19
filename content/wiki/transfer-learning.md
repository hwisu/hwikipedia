---
title: "전이학습"
summary: "먼저 익힌 과제의 지식이나 표현을 다른 과제를 배우는 출발점으로 쓰는 방법이다."
aliases: ["Transfer Learning", "전이 학습"]
category: "AI·로보틱스"
tags: ["머신러닝", "사전학습", "적응"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

여러 동물 사진을 구별하던 모델에 참새와 멧새를 구분하는 법을 가르친다. 이미 부리의 윤곽이나 깃털 무늬를 알아본다면 처음부터 가르칠 때보다 적은 사진으로도 두 종을 구분할 수 있다.

## 어디까지 고칠까?

앞부분은 그대로 두고 마지막 분류기만 학습하는 방식과 기존 층 일부까지 다시 조정하는 [[미세조정]]이 있다. [[GR00T]]처럼 새 로봇에 적응하는 경우에는 센서와 관절의 표현도 맞춰야 한다.

## 비용을 어디부터 셀까?

공개 가중치로 출발하면 첫 학습에 들어간 자원을 직접 쓰지 않아도 된다. 대신 새 시범 수집과 조정, [[모델 평가]] 비용은 남는다. 여러 작업에 반복 사용할 계획이면 [[총소유비용]]을 작업별로 나눠 볼 만하다.

## 시범을 늘릴 것인가, 기존 모델을 쓸 것인가

로봇에게 시범을 10개, 50개, 200개씩 주며 처음부터 학습한 모델과 사전학습을 거친 모델을 나란히 시험해 보자. 10개에서는 차이가 크고 200개에서는 비슷하다면 이 사례의 이점은 최종 실력보다 필요한 시범 수를 줄이는 데 있다.

비교할 때 시범을 무작위로 뽑는 과정도 맞춘다. 한쪽에만 모든 종류의 물체가 들어갔다면 출발점이 좋았는지 단지 연습할 기회가 더 많았는지 구별하기 어렵다.

> [!memory]
> 먼저 배운 대상과 새 데이터가 너무 다르면 오히려 성능이 나빠지기도 한다. 이를 [[부정적 전이]]라고 한다.

## 참고 자료

- [TensorFlow, Transfer learning and fine-tuning](https://www.tensorflow.org/tutorials/images/transfer_learning)
- [Characterizing and Avoiding Negative Transfer](https://openaccess.thecvf.com/content_CVPR_2019/papers/Wang_Characterizing_and_Avoiding_Negative_Transfer_CVPR_2019_paper.pdf)
