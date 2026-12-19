---
title: "교환 논증"
summary: "어떤 최적해의 일부를 원하는 선택으로 바꿔도 결과가 나빠지지 않음을 보이는 증명 방법이다."
aliases: ["Exchange argument"]
category: "소프트웨어·컴퓨터과학"
tags: ["탐욕법", "최적성", "증명"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

회의실 하나에 가장 많은 회의를 넣으려 한다. 끝나는 시각이 가장 이른 회의를 먼저 고르는 방법이 좋아 보인다. 그런데 그 회의를 빼고 더 많은 회의를 넣을 수는 없을까?

## 첫 회의만 바꿔 보자

최대한 많은 회의를 담은 시간표 하나를 가져온다. 그 첫 회의를 전체 후보 중 가장 일찍 끝나는 회의로 바꾼다. 새 회의는 원래 첫 회의보다 늦게 끝나지 않으니 뒤의 회의는 전부 그대로 들어간다.

이제 [[탐욕 알고리즘]]의 첫 선택으로 시작하는 최적 시간표가 하나는 있다. 남은 회의에도 같은 논리를 적용하면 된다. 이처럼 [[수학적 귀납법]]으로 한 단계의 교환을 전체 선택으로 이어 간다.

> [!tip]
> 회의 수를 최대한 늘리는 게 목표라면 첫 회의의 대관료는 상관없다. 대관료 합계가 목표라면 이야기가 달라진다. [[형식 증명]]에서 보존하려는 값도 회의 수에서 금액으로 바뀐다.

## 참고 자료

- [Hope College, Greedy Interval Scheduling](https://cusack.hope.edu/DAIADS/Content/Algorithms/Greedy/Interval%20Scheduling.html?path=Problems%2FOptimization%2FInterval+Scheduling)
