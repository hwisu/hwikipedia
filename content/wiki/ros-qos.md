---
title: "서비스 품질 정책"
summary: "ROS 2에서 메시지를 얼마나 확실하게 전달하고 얼마나 오래 보관할지 등을 정하는 통신 조건이다."
aliases: ["ROS 2 QoS", "Quality of Service"]
category: "AI·로보틱스"
tags: ["메시지 전달", "신뢰성", "구독"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

로봇을 운전할 때는 카메라 영상을 한 장 놓치더라도 최신 장면을 빨리 보는 게 나을 수 있다. 반면 문이 열렸다가 곧바로 닫혔다는 기록에서 중간 메시지를 놓치면 문이 열렸던 사실 자체를 모를 수도 있다. [[ROS 2]]는 토픽 이름과 메시지 형식에 더해 발행자가 제공하는 수준과 구독자가 요구하는 수준을 맞춘다.

## 왜 한 방향으로만 연결될까?

신뢰성 정책을 예로 들어 보자. 구독자는 `Reliable` 수준의 전달을 요구하는데 발행자가 `Best Effort`까지만 제공한다면 요구를 충족하지 못한다. 반대로 발행자가 `Reliable`을 제공하고 구독자가 `Best Effort`만 요구한다면 이 항목은 통과한다. 실제로 연결되려면 다른 정책들도 서로 맞아야 한다.

[[내구성 정책]]은 나중에 참여한 구독자에게 이전 값이 필요할 때 살펴본다. 대기열에 몇 개를 남길지 정하는 깊이와는 별개의 항목이다.

> [!memory]
> [[rosbag]]으로 녹화할 때도 기록기가 구독자로 참여한다. 원래 화면에서 영상이 보였다고 해서 기록기와도 조건이 맞았다는 보장은 없다.

## 참고 자료

- [ROS 2, Quality of Service settings](https://github.com/ros2/ros2_documentation/blob/rolling/source/ROS-Framework/interfaces/topics/About-Quality-of-Service-Settings.rst)
