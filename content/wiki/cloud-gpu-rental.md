---
title: "클라우드 GPU 대여"
summary: "필요한 기간에 가속기가 달린 원격 컴퓨터를 빌려 쓰는 방식이다."
aliases: ["Cloud GPU Rental"]
category: "AI·로보틱스"
tags: ["시간당 과금", "중단 가능 인스턴스", "저장 비용"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

평소에는 노트북으로 코드를 짜다가 모델을 학습시킬 때만 원격으로 GPU를 빌려 쓸 수 있다. [[분산 추론]] 실험이라면 GPU 사이의 연결 방식도 살핀다. 같은 기종을 빌려도 장치끼리 데이터를 주고받는 속도가 다를 수 있다.

## 실험 시간과 청구 시간은 왜 다를까?

네 시간짜리 실험에서 두 시간을 파일 변환에 써도 장비를 계속 켜 뒀다면 그 시간도 비용에 들어간다. [[로봇 시뮬레이션]]용 자산은 미리 준비할 만하다.

[[기계학습 데이터 파이프라인]]에서 학습 장비를 기다리게 만드는 단계가 어디인지 보자. 데이터를 읽는 쪽이 느리다면 더 빠른 GPU를 빌려도 빈 시간은 늘어날 수 있다.

## 두 시간 더 빌리면 어느 쪽이 쌀까?

요금을 가정해 보자. 시간당 2천 원인 장비 A로 세 시간 걸리는 학습이 시간당 3천 원인 장비 B로는 한 시간 반이면 끝난다. 사용한 시간만큼만 요금을 낸다면 어느 쪽이 쌀까?

| 비용 | 장비 A | 장비 B |
| --- | --- | --- |
| 학습 | 6,000원 | 4,500원 |
| 데이터 이동과 검사에 2시간 더 사용 | 4,000원 | 6,000원 |
| 합계 | 10,000원 | 10,500원 |

학습만 보면 B가 1,500원 싸지만, 두 장비를 똑같이 두 시간 더 쓰면 A가 500원 싸다. 실제 비교에서는 같은 품질에 도달한 시점, 실패로 다시 시작한 횟수, 남은 저장장치와 전송 비용을 같은 범위로 맞춘다.

준비 시간만 조금씩 늘리면서 빠른 장비가 아껴 준 돈이 언제 사라지는지 살펴보자.

:::lab rental

> [!memory]
> 인스턴스를 멈춘 뒤에도 [[블록 스토리지]] 비용이 남을 수 있다. [[총소유비용]]에 넣어야 한다.

## 참고 자료

- [Purchasing On-Demand Instances for Amazon EC2 - Amazon Elastic Compute Cloud · docs.aws.amazon.com](https://docs.aws.amazon.com/us_en/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html)
- [AWS, Amazon EBS persistent block storage for Amazon EC2 instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/storage_ebs.html)
