---
title: "통합 메모리"
summary: "CPU와 GPU가 같은 메모리 공간을 쓰도록 하는 방식이다. 실제 데이터가 장치 사이를 오가는지는 구현에 따라 다르다."
aliases: ["Unified Memory", "Unified Memory Architecture", "UMA"]
category: "AI·로보틱스"
tags: ["공유 메모리", "전용 GPU 메모리", "메모리 복사"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

한 사람이 밑그림을 그리고 다른 사람이 색을 입힌다. 두 사람이 한 장의 종이에 번갈아 작업할 수 있다면 밑그림을 복사해서 건넬 수고를 덜 수 있다. CPU와 GPU가 같은 물리 메모리를 쓸 때 기대할 수 있는 이점이다.

## 복사를 생략해도 기다려야 할 때

사진을 CPU에서 보정한 뒤 GPU가 읽는다고 하자. 같은 버퍼를 볼 수 있다면 별도 복사본을 만들지 않아도 된다. 대신 어느 쪽이 쓰기를 끝냈는지 [[동기화]]해야 한다.

[[모델 오프로딩]]을 생각할 때는 실제로 어디서 어디까지 옮기는지 먼저 그려 본다. 메모리를 공유하는 기기에서는 장치 이름만 달라지고 물리적으로 같은 공간을 쓸 수도 있다.

## 주소가 같아도 데이터가 이동할 수 있다

프로그램이 CPU와 GPU에서 같은 주소를 쓸 수 있게 하는 일과 두 장치가 물리적으로 같은 메모리 칩을 읽는 일은 구분해야 한다. 별도 메모리를 가진 장치에서도 소프트웨어가 필요한 페이지를 옮겨 같은 주소처럼 보이게 할 수 있다.

그림을 짧게 고칠 때마다 CPU와 GPU가 번갈아 같은 부분을 쓴다면 페이지가 계속 오갈 수도 있다. 복사 명령이 코드에서 사라졌다고 해서 실제 전송량까지 0인지 알 수는 없다.

> [!memory]
> 두 장치가 [[메모리 대역폭]]을 나눠 쓴다면 복사를 줄여도 기다림은 생긴다.

## 참고 자료

- [hasUnifiedMemory · developer.apple.com](https://developer.apple.com/documentation/metal/mtldevice/hasunifiedmemory?changes=_2)
- [2.5. Asynchronous Execution — CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/asynchronous-execution.html)
