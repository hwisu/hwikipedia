---
title: "가역적 설계"
summary: "나중에 결정을 바꾸는 비용을 예상하고 돌아갈 경로를 남기는 설계다."
aliases: ["Reversible Design"]
category: "소프트웨어·컴퓨터과학"
tags: ["가역성", "교체 가능성", "선택 비용"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

도입할 때 드는 시간만큼이나 걷어 낼 때 드는 시간도 중요하다. 나중에 갈아 끼울 곳의 경계를 미리 정해 둔다.

## 지금 정한 구현을 나중에 바꾸기 위해 어느 경계를 남겨 둬야 할까?

저장소를 바꿀 때 호출만 감싸 두면 충분할까? 새 형식으로 저장한 자료를 이전 형식으로 복원하지 못하면 코드만 되돌려도 읽을 방법이 없다.

[[직교성]]이 높아도 삭제한 원본까지 돌아오지는 않는다. 변경의 파급 범위와 정보가 사라지는 지점을 따로 표시해 본다.

> [!tip]
> [[점진적 시스템 교체]]에서 [[롤백]] 연습은 새로 쓴 데이터가 있는 상태로 해 본다.

## 참고 자료

- [Architecture Decision Record · martinfowler.com](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html)
