---
title: "게임 이식성"
summary: "다른 기기나 운영체제에서도 게임의 규칙과 조작, 저장 상태를 의도대로 유지할 수 있는 성질이다."
aliases: ["Game Portability"]
category: "게임·디자인"
tags: ["운영체제", "그래픽 API", "호환성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

같은 게임을 다른 기기에서 실행하려면 그림이 뜨는지부터 저장한 판을 다시 열 수 있는지까지 살펴야 한다.

## 기존 게임을 새 운영체제로 옮길 때 무엇을 그대로 유지해야 할까?

개발 환경에서만 맞는 파일 이름의 대소문자 때문에 배포한 게임에서 그림이 사라질 수 있다. 또 키보드로 가능한 동작이 터치에서는 막힐 수도 있다.

[[게임 루프]]가 시간 대신 화면을 그린 횟수에 기대고 있다면 같은 퍼즐이 기기마다 다른 속도로 진행될 수 있다.

> [!memory]
> [[지속적 통합]]에서 대상별 실행 파일을 만든 뒤 실제 [[저장 파일 호환성]]까지 시험한다.

## 참고 자료

- [Export — Godot Engine (stable) documentation in English · docs.godotengine.org](https://docs.godotengine.org/en/stable/tutorials/export/index.html?hl=en-IN)
