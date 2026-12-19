---
title: "모델 오프로딩"
summary: "한 장치에 다 담기 힘든 모델 일부를 다른 메모리나 저장장치에 두는 방법이다."
aliases: ["Model Offloading"]
category: "AI·로보틱스"
tags: ["SSD 오프로딩", "CPU 오프로딩", "PCIe"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

GPU에 책 한 권을 다 펼칠 자리가 없다면 읽을 쪽만 그때그때 가져올 수 있다. 그만큼 자리를 아끼고 옮기는 비용을 치른다.

## 모델 일부를 다른 장치에 놓으면 어느 구간에서 전송을 기다리게 될까?

앞 층을 계산하는 동안 다음 층을 가져오면 전송 시간을 숨길 수 있다. 그런데 계산이 먼저 끝나면 GPU는 다음 가중치를 기다린다. 이때는 [[PCIe]] 전송량을 살핀다.

[[통합 메모리]]를 쓰는 경우에도 전체 용량을 넘긴 순간부터는 저장장치와 오가는 비용이 커질 수 있다.

> [!memory]
> [[양자화]]로 가져올 바이트를 줄이는 방법과 함께 쓸 수도 있다.

## 참고 자료

- [Working with large models · Hugging Face · huggingface.co](https://huggingface.co/docs/accelerate/main/en/package_reference/big_modeling)
