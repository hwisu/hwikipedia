---
title: "영상 안정화"
summary: "프레임 사이의 움직임을 추정해 원치 않는 카메라 흔들림을 줄이는 처리다."
aliases: ["Video Stabilization"]
category: "문화·출판"
tags: ["손떨림 보정", "수평 유지", "화각"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

카메라를 들고 걸을 때 생긴 흔들림과 일부러 고개를 돌려 담은 움직임을 구별해 보자. 어느 움직임을 살리느냐에 따라 영상이 달라진다.

## 흔들림을 줄이면서 영상 가장자리의 화각이 좁아지는 이유는 뭘까?

한 장을 오른쪽으로 옮겨 앞 장과 맞추면 왼쪽 가장자리가 빈다. 여러 장에 공통으로 남는 부분만 잘라 키우면 화면은 안정되지만 [[화각]]이 좁아진다.

영상을 찍을 때부터 의도한 [[카메라 제어]] 경로가 있다면 그 움직임은 보존하고 잔떨림만 골라내는 것이 목표다.

> [!memory]
> 걸어가는 사람을 따라 찍은 움직임과 떨림을 구별해야 한다. 노출 중 생긴 [[모션 블러]]는 별도 문제다.

## 참고 자료

- [Tracking and stabilization motion workflows in After Effects · helpx.adobe.com](https://helpx.adobe.com/mena_en/after-effects/desktop/animate-in-after-effects/track-motion/tracking-stabilizing-motion-cs5.html)
