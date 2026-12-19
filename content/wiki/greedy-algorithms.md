---
title: "탐욕 알고리즘"
summary: "매 단계에서 현재 기준에 가장 좋은 선택을 확정해 가는 알고리즘이다."
aliases: ["Greedy Algorithms"]
category: "소프트웨어·컴퓨터과학"
tags: ["Jump Game II", "도달 범위", "최적성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

가장 큰 것부터, 혹은 가장 싼 것부터 고른 뒤 남은 문제에 같은 규칙을 적용한다. 앞선 선택을 되돌아보지 않아도 되는지가 관건이다.

## 큰 동전부터 내면 언제나 이득일까?

동전이 1원, 3원, 4원일 때 6원을 큰 동전부터 내면 세 개가 든다. 3원 두 개가 더 낫다. 한 번의 선택이 전체 최선을 보장하지 않는 사례다.

반례를 직접 만드는 일도 쓸모가 크다. [[속성 기반 테스트]]에서 작은 금액을 모두 풀어 본 결과와 비교하면 규칙이 어디서 깨지는지 보인다.

> [!memory]
> [[교환 논증]]으로 최선의 해를 첫 선택과 맞바꿔도 손해가 없는지 보이면 [[형식 증명]]의 실마리가 된다.

## 참고 자료

- [Lecture 12: Greedy Algorithms: Minimum Spanning Tree · ocw.mit.edu](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-12-greedy-algorithms-minimum-spanning-tree/index.html)
