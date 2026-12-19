---
title: "모델 오프로딩"
summary: "한 장치에 다 담기 힘든 모델 일부를 다른 메모리나 저장장치에 두는 방법이다."
aliases: ["Model Offloading"]
category: "AI·로보틱스"
tags: ["SSD 오프로딩", "CPU 오프로딩", "PCIe"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

모델이 너무 커서 GPU 메모리에 다 들어가지 않는다고 하자. 가중치 일부를 주 메모리에 두고 계산할 층의 가중치만 그때그때 GPU로 옮기면 모델 전체를 한꺼번에 올릴 공간이 없어도 된다. 관건은 다음 층을 계산할 차례가 오기 전에 전송을 마칠 수 있느냐다.

## GPU가 기다리는 순간

앞 층을 계산하는 동안 다음 층을 가져오면 전송 시간을 숨길 수 있다. 그런데 계산이 먼저 끝나면 GPU는 다음 가중치를 기다린다. 이때는 [[PCIe]] 전송량을 살핀다.

[[통합 메모리]]를 쓰는 경우에도 전체 용량을 넘긴 순간부터는 저장장치와 오가는 비용이 커질 수 있다.

## 초당 몇 번을 옮겨야 할까?

매 토큰을 만들 때마다 가중치 2GB를 다시 가져오고 실효 전송 속도가 초당 20GB라고 하자. 토큰 하나를 만드는 데 복사만 0.1초가 걸린다. 계산과 전송을 완전히 겹치더라도 이 통로로 한 요청을 처리할 때의 상한은 초당 10토큰이다. 전송 대역폭을 다른 작업과 나눠 쓰면 더 느려질 수 있다.

여러 문장을 한꺼번에 계산하면 가져온 가중치 한 벌을 여러 요청에 쓸 수 있다. 이때 서버가 처리하는 총 토큰 수가 늘어도 한 사람이 기다리는 간격은 여전히 길 수 있다.

> [!memory]
> [[양자화]]로 가져올 바이트를 줄이는 방법과 함께 쓸 수도 있다.

## 참고 자료

- [Working with large models · Hugging Face · huggingface.co](https://huggingface.co/docs/accelerate/main/en/package_reference/big_modeling)
- [NVIDIA, CUDA C++ Best Practices Guide](https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html)
