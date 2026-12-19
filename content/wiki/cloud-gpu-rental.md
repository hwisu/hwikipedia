---
title: "클라우드 GPU 대여"
summary: "필요한 기간에 가속기가 달린 원격 컴퓨터를 빌려 쓰는 방식이다."
aliases: ["Cloud GPU Rental"]
category: "AI·로보틱스"
tags: ["시간당 과금", "중단 가능 인스턴스", "저장 비용"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

실험할 때만 비싼 장비를 빌려 쓰는 셈이다. [[분산 추론]] 실험이라면 GPU 이름이 같아도 장치끼리 데이터를 주고받는 길이 다를 수 있다.

## 실험 시간과 청구 시간은 왜 다를까?

네 시간짜리 실험에서 두 시간을 파일 변환에 써도 장비를 계속 켜 뒀다면 그 시간도 비용에 들어간다. [[로봇 시뮬레이션]]용 자산은 미리 준비할 만하다.

[[기계학습 데이터 파이프라인]]에서 학습 장비를 기다리게 만드는 단계가 어디인지 보자. 데이터를 읽는 쪽이 느리다면 더 빠른 GPU를 빌려도 빈 시간은 늘어날 수 있다.

## 한 시간 가격에서 한 번의 실험 비용으로

가상의 장비 A가 시간당 2단위에 세 시간, 장비 B가 시간당 3단위에 한 시간 반 걸린다. 순수 학습비는 각각 6과 4.5다. 데이터를 옮기고 검사를 하는 동안 같은 장비를 두 시간 더 점유한다면 총액은 10과 10.5로 순서가 뒤집힌다.

시간에 비례해 과금한다는 가정의 예시다. 실제 비교에서는 같은 품질에 도달한 시점, 실패로 다시 시작한 횟수, 남은 저장장치와 전송 비용을 같은 범위로 맞춘다.

> [!memory]
> 인스턴스를 멈춘 뒤에도 [[블록 스토리지]] 비용이 남을 수 있다. [[총소유비용]]에 넣어야 한다.

## 참고 자료

- [Purchasing On-Demand Instances for Amazon EC2 - Amazon Elastic Compute Cloud · docs.aws.amazon.com](https://docs.aws.amazon.com/us_en/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html)
- [AWS, Amazon EBS persistent block storage for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/storage_ebs.html)
