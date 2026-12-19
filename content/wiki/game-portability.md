---
title: "게임 이식성"
summary: "다른 기기나 운영체제에서도 게임의 규칙과 조작, 저장 상태를 의도대로 유지할 수 있는 성질이다."
aliases: ["Game Portability"]
category: "게임·디자인"
tags: ["운영체제", "그래픽 API", "호환성"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

컴퓨터에서 퍼즐을 절반쯤 풀고 저장한 뒤 휴대전화로 이어 한다. 저장한 판은 잘 열리는데, 마우스 오른쪽 버튼으로 돌리던 조각을 손으로는 돌릴 방법이 없다면 이식은 아직 덜 끝난 셈이다.

## 다른 기기에서만 생기는 문제

게임에서는 `Tile.png`를 찾는데 실제 파일 이름은 `tile.png`라고 하자. 파일 이름의 대소문자를 구별하지 않는 환경에서 개발하면 다른 환경에 배포하고 나서야 그림이 사라졌다는 걸 알아차릴 수 있다.

[[게임 루프]]가 시간 대신 화면을 그린 횟수에 기대고 있다면 같은 퍼즐이 기기마다 다른 속도로 진행될 수 있다.

## 다른 화면 비율에서 보이지 않는 손잡이

가로로 긴 화면에 퍼즐 판을 가득 채웠다. 세로 화면에서 같은 너비에 맞춰 그림만 줄이면 손잡이도 작아져 누르기 어렵다. 반대로 남는 공간을 없애려고 옆을 잘라 내면 단서가 사라질 수 있다.

반드시 보여야 하는 플레이 영역과 늘어나도 되는 배경을 구분하고, 버튼은 조작 가능한 크기를 따로 정한다. 화면에서 누른 자리를 게임 좌표로 되돌릴 때 여백과 배율까지 반영해야 보이는 물건과 실제로 잡히는 물건이 같다.

> [!memory]
> [[지속적 통합]]에서 대상별 실행 파일을 만든 뒤 실제 [[저장 파일 호환성]]까지 시험한다.

## 참고 자료

- [Export — Godot Engine (stable) documentation in English · docs.godotengine.org](https://docs.godotengine.org/en/stable/tutorials/export/index.html?hl=en-IN)
- [Saving games — Godot Engine (latest) documentation in English](https://docs.godotengine.org/en/latest/tutorials/io/saving_games.html)
