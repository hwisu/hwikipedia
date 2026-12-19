---
title: "이상 탐지"
summary: "관측값이 평소의 패턴에서 크게 벗어나는 순간을 찾는 방법이다."
aliases: ["Anomaly Detection"]
category: "소프트웨어·컴퓨터과학"
tags: ["CloudWatch", "기준선", "계절성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

평소와 다르다는 판단에는 비교할 대상이 필요하다. 지난 한 시간과 비교할 때와 지난주 같은 요일과 비교할 때의 답은 다를 수 있다.

## 매주 같은 시간의 트래픽 급증을 장애와 구분하려면 어떤 기준선이 필요할까?

매주 월요일 아침 요청이 세 배라면 일요일 밤과 비교할 때마다 경고가 난다. 같은 요일과 시간대의 [[계절성]]을 반영하면 예상 범위가 달라진다.

[[합성 모니터링]] 결과는 실제 이용자가 적은 시간에도 비교할 표본을 만들어 준다. 다만 점검 프로그램만 지나가는 경로도 있을 수 있다.

> [!memory]
> [[관측성]] 지표의 이탈은 조사할 단서다. 장애 원인까지 알려 주지는 않는다.

## 참고 자료

- [Using CloudWatch anomaly detection - Amazon CloudWatch · docs.aws.amazon.com](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html)
