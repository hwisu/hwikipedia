---
title: "수동 적외선 센서"
summary: "사람이나 물체에서 오는 적외선의 변화로 움직임을 감지하는 센서. 자체적으로 빛을 쏘지 않으며, 자동 조명 같은 곳에 쓰인다."
aliases: ["PIR", "PIR 센서", "Passive Infrared Sensor", "초전형 적외선 센서"]
category: "생활·기술"
tags: ["적외선", "동작 감지", "센서"]
created: "2026-12-27"
updated: "2026-12-27"
---

## 개요

어두운 공간에 발을 들이자 조명이 저절로 켜지는 장면을 생각해 보자. 수동 적외선 센서(PIR)는 주변을 카메라처럼 촬영하는 대신 사람과 물체에서 나오는 적외선의 변화를 읽는다. 빛을 직접 내보내 반사되는 신호를 측정하는 장치가 아니라 이미 들어오는 복사를 수신한다는 점에서 '수동'이다.

## 온도가 아니라 들어오는 복사의 변화

사람뿐 아니라 주변 벽과 가구도 온도가 있는 물체라면 [[복사열|열복사]]를 내보낸다. PIR 센서 안의 초전 소자(pyroelectric element)는 흡수한 적외선 에너지가 변하면 전기 신호를 만든다.

흔히 보이는 반투명한 렌즈는 단순한 덮개가 아니다. 여러 방향에서 오는 적외선을 소자에 모아 감지 영역을 나눈다. 사람이 그 영역을 지나가면서 센서에 들어오는 적외선의 양이 달라지면 신호가 생기고, 증폭 회로와 판단 회로가 이를 동작 감지 신호로 바꾼다. 센서는 사람의 정확한 체온을 읽거나 누군지 알아보는 장치가 아니다.

## 자동 조명에서 하는 일

PIR 센서의 출력은 감지 신호일 뿐이다. 조명이 얼마나 오래 켜져 있을지는 별도의 타이머, 주변이 밝을 때 켜지지 않도록 할지는 조도 감지 및 제어 회로가 맡는 경우가 많다. 그래서 제품에 적힌 감도, 점등 시간, 조도 설정은 서로 다른 기능이다.

감지 영역 안의 열적 변화가 사람의 움직임에서만 나오는 것은 아니다. 주변 온도와 물체 표면의 복사량이 갑자기 달라져도 신호가 생길 수 있다. 반대로 움직임이 거의 없는 사람의 존재를 계속 보장하는 센서도 아니다. 자동 조명에는 PIR 이외에 전파의 반사 변화 등을 읽는 [[마이크로웨이브 동작 센서]]도 쓰이며, 같은 센서등이라도 사용하는 기술은 다를 수 있다.

## 참고 자료

- [PIR Motion Sensors Technology · Panasonic Industry](https://na.industrial.panasonic.com/blog/pir-motion-sensors-technology-low-power-or-line-power-applications-and-lens-options)
- [PaPIRs PIR MOTION SENSORS FAQ's · Panasonic Industry](https://api.pim.na.industrial.panasonic.com/file_stream/main/fileversion/244673)
- [PIR Motion Sensor PaPIRs · Panasonic Industry](https://industrial.panasonic.com/ww/products/pt/papirs)
- [Radar sensors for smart lighting · Infineon](https://www.infineon.com/assets/row/public/documents/cross-divisions/64/infineon-general-lighting-led-applicationbrochure-en.pdf#page=37)
