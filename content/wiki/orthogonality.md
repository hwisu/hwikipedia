---
title: "직교성"
summary: "한 부분을 바꿔도 다른 부분이 함께 흔들리지 않는 성질이다."
aliases: ["Orthogonality"]
category: "소프트웨어·컴퓨터과학"
tags: ["결합도", "응집도", "변경의 파급 효과"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

라디오에서 소리를 키워도 주파수는 그대로다. 프로그램의 두 설정도 이렇게 따로 움직이면 한쪽만 시험하기 쉽다.

## 한 규칙을 고쳤을 때 다른 모듈도 함께 바뀌는 이유를 어떻게 추적할까?

알림 채널 셋과 언어 넷을 따로 설계하면 새 언어를 추가할 때 전송 코드까지 복제할 이유가 없다. 채널별 길이 제한이 있다면 그 접점만 따로 다룬다.

[[가역적 설계]]를 확보하기도 쉬워진다. 결제 수단을 바꿨다가 원래대로 돌리는 일이 배송 정책까지 건드리지 않기 때문이다.

> [!memory]
> [[도메인 경계]]를 넘는 수정이 늘어나면 어느 규칙이 두 모듈의 [[결합도]]를 높였는지 찾는다.

## 참고 자료

- [The Pragmatic Programmer, 20th Anniversary Edition: your journey to mastery by David… · pragprog.com](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)
