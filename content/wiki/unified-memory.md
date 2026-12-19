---
title: "통합 메모리"
summary: "CPU와 GPU가 같은 메모리 자원을 이용하는 구조다."
aliases: ["Unified Memory", "Unified Memory Architecture", "UMA"]
category: "AI·로보틱스"
tags: ["공유 메모리", "전용 GPU 메모리", "메모리 복사"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

한 사람이 그림을 그리고 다른 사람이 색을 입힌다. 종이를 매번 복사해 건네는 대신 책상 하나를 같이 쓰는 셈이다.

## CPU와 GPU가 같은 메모리를 쓰면 어떤 전송 비용이 달라질까?

사진을 CPU에서 보정한 뒤 GPU가 읽는다고 하자. 같은 버퍼를 볼 수 있다면 별도 복사본을 만들지 않아도 된다. 대신 어느 쪽이 쓰기를 끝냈는지 [[동기화]]해야 한다.

[[모델 오프로딩]]을 생각할 때는 실제로 어디서 어디까지 옮기는지 먼저 그려 본다. 메모리를 공유하는 기기에서는 장치 이름만 달라지고 물리적으로 같은 공간을 쓸 수도 있다.

> [!memory]
> 두 장치가 [[메모리 대역폭]]을 나눠 쓴다면 복사를 줄여도 기다림은 생긴다.

## 참고 자료

- [hasUnifiedMemory · developer.apple.com](https://developer.apple.com/documentation/metal/mtldevice/hasunifiedmemory?changes=_2)
