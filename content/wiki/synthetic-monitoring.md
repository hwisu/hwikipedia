---
title: "합성 모니터링"
summary: "정해 둔 사용자 행동을 주기적으로 실행해 서비스가 실제로 동작하는지 확인한다."
aliases: ["Synthetic Monitoring"]
category: "소프트웨어·컴퓨터과학"
tags: ["가상 사용자", "브라우저 점검", "가용성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

손님이 불편을 신고하기 전에 직접 손님처럼 접속해 보는 방법이다. 같은 경로를 주기적으로 밟으면 평소보다 느려진 단계도 보인다.

## 첫 손님보다 먼저 오류를 찾으려면?

홈 화면이 열려도 로그인 다음 검색이 실패할 수 있다. 시험용 계정으로 검색 결과까지 보는 [[카나리 검사]]를 돌리면 새벽에도 이상을 찾을 수 있다.

[[브라우저 자동화]]로 확인할 단계가 많아지면 점검 자체가 느려진다. 첫 화면과 핵심 동작을 분리하면 어느 쪽에서 늦는지 알 수 있다.

> [!memory]
> [[관측성]]을 위해 실패한 단계와 요청 식별자를 남긴다. 실제 구매가 일어나지 않도록 경로도 분리한다.

## 참고 자료

- [Synthetic monitoring (canaries) - Amazon CloudWatch · docs.aws.amazon.com](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html)
