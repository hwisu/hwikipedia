---
title: "오토스케일링"
summary: "관측한 부하에 맞춰 서버 수나 할당 자원을 자동으로 조절한다."
aliases: ["Autoscaling"]
category: "소프트웨어·컴퓨터과학"
tags: ["Aurora", "피크 부하", "사용률"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

가게 앞에 줄이 길어지면 계산대를 더 열고 한산해지면 닫는다. 서버도 부하에 따라 수나 크기를 바꿀 수 있다.

## 수요가 오르고 나서 증설해도 늦는 경우에는 어떤 신호를 앞서 볼까?

대기열이 늘어 서버를 더 띄웠는데 준비에 오 분이 걸린다. 일 분짜리 급증은 이미 끝났다. 예측 가능한 행사는 미리 여유를 두는 편이 낫다.

평소보다 큰 요청이 들어온 사실을 찾는 [[이상 탐지]]와 서버가 몇 대 필요한지 결정하는 일도 다르다. 매일 있는 정상적인 출근 시간에도 증설은 필요할 수 있다.

> [!tip]
> [[피드백 루프]]의 지연과 축소 전 [[안정화 구간]]을 같이 봐야 잦은 증감이 줄어든다.

## 참고 자료

- [Horizontal Pod Autoscaling · kubernetes.io](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/)
