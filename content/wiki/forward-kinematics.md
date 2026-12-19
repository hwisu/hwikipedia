---
title: "순기구학"
summary: "관절 값과 로봇의 구조에서 손끝 등 각 부분의 위치와 방향을 계산하는 방법이다."
aliases: ["Forward Kinematics", "FK"]
category: "AI·로보틱스"
tags: ["관절각", "좌표 변환", "말단 장치"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

책상 위에 자 두 개를 끝끼리 이어 붙였다. 첫 자를 돌리면 두 번째 자의 시작점도 함께 돈다. 두 번째 자의 각도를 어디에서부터 잰 것인지 알아야 끝점이 정해진다. 로봇팔의 각 마디도 이렇게 이어진다.

:::motion joints

## 직각 두 번은 어느 쪽일까?

길이가 각각 30㎝와 20㎝인 두 막대가 처음에 모두 오른쪽을 향한다. 첫 관절을 반시계 방향으로 90도 돌리면 첫 막대 끝은 위쪽 30㎝에 온다. 둘째 관절도 첫 막대에 대해 같은 방향으로 90도 접으면 둘째 막대는 왼쪽을 향한다. 손끝은 처음 뿌리에서 왼쪽 20㎝, 위쪽 30㎝다.

공간에서 움직이는 로봇은 회전 순서까지 중요하다. 그래서 각 마디의 [[좌표 변환]]을 뿌리에서 손끝까지 차례로 합성한다.

팔꿈치를 직각으로 고정하고 어깨만 돌려 보자. 팔꿈치와 손끝이 같은 중심을 두고 서로 다른 원을 그린다.

:::lab forward

> [!tip]
> [[역기구학]]으로 구한 후보를 다시 순기구학에 넣어 목표 자세와 얼마나 다른지 확인할 수 있다. 이 자세 근처에서 손끝이 움직이는 방향은 [[자코비안]]으로 알아낸다.

## 참고 자료

- [4.1.1. Product of Exponentials Formula in the Space Frame – Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/4-1-1-product-of-exponentials-formula-in-the-space-frame/)
