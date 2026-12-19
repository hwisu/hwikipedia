---
title: "퍼즐 설계"
summary: "플레이어가 규칙과 단서를 이용해 답을 찾아가도록 문제를 구성하는 일이다."
aliases: ["Puzzle Design"]
category: "게임·디자인"
tags: ["단서", "제약", "턴 수"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

답을 아는 사람이 쉬운 길과 처음 보는 사람이 알아챌 수 있는 길은 다르다. 푸는 사람이 어떤 단서를 언제 만나게 할지 정한다.

## 정답을 숨기면서도 플레이어가 추론할 근거를 남기는 방법은 뭘까?

잠긴 상자 셋 중 하나에 열쇠가 있다. 전부 열어 봐야 한다면 탐색이고, 자국 두 개로 빈 상자를 지울 수 있다면 [[소거법]]이 통한다.

[[게임의 행위성]]을 남기려면 힌트가 관찰할 곳을 알려 주는 단계와 답을 대신 실행하는 단계를 구분한다.

## 정답이 하나라는 말과 그 답을 알아낼 수 있다는 말

정답 칸을 안쪽에서 하나로 정해 두더라도 바깥에서 보이는 단서가 두 칸을 똑같이 허용하면 푸는 사람은 마지막에 찍어야 한다. 설계자의 정답표를 가리고 각 단서를 만족하는 후보를 실제로 적어 본다.

반대로 후보가 처음부터 하나라면 뒤에 준비한 단서는 읽을 필요가 없다. 단서를 하나씩 빼고도 답이 정해지는지 확인하면 꼭 필요한 정보와 막혔을 때를 대비한 보조 단서를 구별할 수 있다.

> [!tip]
> [[난이도 곡선]]을 조절할 때는 단서를 덜 보이게 하는 일과 필요한 추론을 한 단계 늘리는 일을 구분한다.

## 참고 자료

- [GDC Vault - Level Design Workshop: Solving Puzzle Design · gdcvault.com](https://www.gdcvault.com/play/1023549/Level-Design-Workshop-Solving-Puzzle)
- [Conceptis, Sudoku techniques](https://www.conceptispuzzles.com/index.aspx?uri=puzzle%2Fsudoku%2Ftechniques)
