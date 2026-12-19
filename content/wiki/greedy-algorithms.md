---
title: "탐욕 알고리즘"
summary: "매 단계에서 현재 기준에 가장 좋은 선택을 확정해 가는 알고리즘이다."
aliases: ["Greedy Algorithms"]
category: "소프트웨어·컴퓨터과학"
tags: ["최적성", "시간표", "반례"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

가장 큰 것부터, 혹은 가장 싼 것부터 고른 뒤 남은 문제에 같은 규칙을 적용한다. 앞선 선택을 되돌아보지 않아도 되는지가 관건이다.

## 큰 동전부터 내면 언제나 이득일까?

동전이 1원, 3원, 4원일 때 6원을 큰 동전부터 내면 세 개가 든다. 3원 두 개가 더 낫다. 한 번의 선택이 전체 최선을 보장하지 않는 사례다.

반례를 직접 만드는 일도 쓸모가 크다. [[속성 기반 테스트]]에서 작은 금액을 모두 풀어 본 결과와 비교하면 규칙이 어디서 깨지는지 보인다.

## 먼저 끝나는 회의를 고르는 까닭

오전 9시부터 12시까지 쓰는 회의 하나와 9시부터 10시, 10시부터 11시, 11시부터 12시까지 한 시간짜리 회의 세 개가 있다. 시작이 빠른 순서로 골라서는 첫 두 후보의 우열부터 가리기 어렵다.

끝나는 시각을 기준으로 고르면 첫 한 시간 뒤에 남는 공간이 가장 크다. 선택한 회의가 끝나는 시각과 다음 회의의 시작 시각이 같아도 되는지까지 정하면 나머지는 겹치는 후보를 거르며 순서대로 볼 수 있다. 준비 시간이 필요하면 그 시간도 점유 구간에 넣는다.

## 가장 짧은 회의부터 잡는다면?

회의실에 오전 9시부터 11시까지, 11시부터 오후 1시까지 두 건의 예약 요청이 들어왔다. 여기에 오전 10시 30분부터 11시 30분까지 한 시간만 쓰겠다는 요청이 추가됐다.

한 시간짜리를 먼저 받으면 양쪽 두 시간짜리와 각각 30분씩 겹쳐 결국 회의 한 건만 열린다. 가장 일찍 끝나는 회의를 먼저 받으면 두 건을 열 수 있다. ‘시간을 가장 적게 쓰는 회의’와 ‘다음 회의를 가장 일찍 시작할 수 있게 해 주는 회의’가 갈리는 순간이다.

> [!memory]
> [[교환 논증]]으로 최선의 해를 첫 선택과 맞바꿔도 손해가 없는지 보이면 [[형식 증명]]의 실마리가 된다.

## 참고 자료

- [Lecture 12: Greedy Algorithms: Minimum Spanning Tree · ocw.mit.edu](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/resources/lecture-12-greedy-algorithms-minimum-spanning-tree/index.html)
- [Hope College, Greedy Interval Scheduling](https://cusack.hope.edu/DAIADS/Content/Algorithms/Greedy/Interval%20Scheduling.html?path=Problems%2FOptimization%2FInterval+Scheduling)
