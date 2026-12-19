---
title: "서비스 품질 정책"
summary: "ROS 2에서 메시지를 얼마나 확실하게 전달하고 얼마나 오래 보관할지 등을 정하는 통신 조건이다."
aliases: ["ROS 2 QoS", "Quality of Service"]
category: "AI·로보틱스"
tags: ["메시지 전달", "신뢰성", "구독"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

영상은 한 장 놓치더라도 다음 장을 빨리 보고 싶을 수 있다. 상태 변화 통지는 중간 값 하나가 더 중요할 수도 있다. [[ROS 2]]는 토픽 이름과 메시지 형식에 더해 발행자가 제공하는 수준과 구독자가 요구하는 수준을 맞춘다.

## 왜 한 방향으로만 연결될까?

신뢰성 정책만 놓고 보면 구독자가 안정적인 전달인 Reliable을 요구할 때 발행자가 Best Effort만 제공하면 맞지 않는다. 반대로 Reliable을 제공하는 발행자와 Best Effort만 요구하는 구독자는 이 항목에서 호환된다. 다른 정책도 각각 조건을 만족해야 한다.

[[내구성 정책]]은 나중에 참여한 구독자에게 이전 값이 필요할 때 살펴본다. 대기열에 몇 개를 남길지 정하는 깊이와는 별개의 항목이다.

> [!memory]
> [[rosbag]]으로 녹화할 때도 기록기가 구독자로 참여한다. 원래 화면에서 영상이 보였다고 해서 기록기와도 조건이 맞았다는 보장은 없다.

## 참고 자료

- [ROS 2, Quality of Service settings](https://github.com/ros2/ros2_documentation/blob/rolling/source/ROS-Framework/interfaces/topics/About-Quality-of-Service-Settings.rst)
