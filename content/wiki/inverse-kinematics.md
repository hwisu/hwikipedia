---
title: "역기구학"
summary: "로봇의 손끝이 도달해야 할 위치와 자세가 주어졌을 때 이를 만족하는 관절 각도를 찾는 계산이다."
aliases: ["Inverse Kinematics", "IK"]
category: "AI·로보틱스"
tags: ["로봇제어", "기구학", "로봇팔"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

컵에 손을 뻗을 때 팔꿈치를 몇 도 구부릴지부터 생각하는 사람은 드물다. 로봇팔은 어떨까? 손을 컵 손잡이에 대려면 어깨와 팔꿈치, 손목을 각각 얼마나 돌려야 하는지 거꾸로 풀어내는 계산이 역기구학이다.

## 순기구학과 무엇이 다를까?

관절의 각도를 알면 손끝의 위치와 자세를 계산할 수 있다. 이것이 [[순기구학]]이다. 역기구학은 반대로 손끝의 위치와 자세에서 관절 각도를 찾는다.

문제는 답이 반드시 하나가 아니라는 점이다. 같은 곳에 손을 뻗더라도 팔꿈치를 위나 아래로 둘 수 있다. 팔이 닿지 않는 먼 곳이라면 답이 아예 없다. 수치 해법에서는 관절이 조금 움직였을 때 손끝이 얼마나 움직이는지 보여 주는 [[자코비안]] 등을 사용해 오차를 줄인다.

## 닿는 자세까지 어떻게 갈까?

역기구학이 찾아 준 것은 목표 자세를 만족하는 관절 상태다. 현재 자세에서 목표 자세로 이동하는 도중 장애물과 충돌하지 않는지, 무게를 버틸 수 있는지는 별개의 문제다. 전자는 [[모션 플래닝]], 힘과 토크를 고려하는 문제는 로봇 동역학과 관련된다. 학습으로 관측 사이의 행동을 추정하는 [[역동역학 모델]]과도 이름은 비슷하지만 입력과 목적이 다르다.

[[VLA 모델]]이나 [[로봇 정책]]이 손끝의 목표 위치를 출력하는 경우 역기구학을 중간 단계로 사용할 수 있다. 모든 로봇 정책에 반드시 필요한 것은 아니다.

## 딱 닿는 지점이 오히려 까다롭다

평면에서 길이가 각각 30㎝, 20㎝인 두 막대를 이었다. 끝까지 펴면 두 길이의 합인 50㎝에 닿고, 완전히 포개지도록 접으면 두 길이의 차이인 10㎝까지 가까워진다. 관절을 자유롭게 돌려도 이 범위를 벗어날 수는 없다. 그 사이에 있는 점에는 팔꿈치를 위나 아래로 접어 닿을 수 있다.

거리가 정확히 50㎝가 되면 두 해가 팔을 일자로 편 자세 하나로 만난다. 이때 관절을 조금 돌리면 처음에는 옆으로 움직이고 뿌리 쪽으로 줄어드는 길이는 훨씬 작다. [[자코비안]]을 이용하는 풀이에서 이 근방을 주의하는 이유다.

> [!memory]
> 순기구학은 '관절이 이 각도라면 손은 어디에 있을까?', 역기구학은 '손을 여기 놓으려면 관절은 어떻게 움직여야 할까?'다.

## 참고 자료

- [Modern Robotics — Chapter 6: Inverse Kinematics](https://modernrobotics.northwestern.edu/chapters/chapter6/)
- [4.1.1. Product of Exponentials Formula in the Space Frame – Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/4-1-1-product-of-exponentials-formula-in-the-space-frame/)
- [Velocity Kinematics and Statics – Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/velocity-kinematics-and-statics/)
