---
title: "파티션 테이블"
summary: "디스크를 어떤 구역으로 나눴는지 적어 둔 표다. USB를 포맷할 때 보이는 GUID와 MBR은 이 표를 기록하는 방식이다."
aliases: ["Partition Table", "파티션 맵", "파티션 구성표"]
category: "소프트웨어·컴퓨터과학"
tags: ["USB", "디스크", "GPT", "MBR"]
created: "2026-12-21"
updated: "2026-12-21"
---

## 개요

맥에서 USB를 지우려는데 포맷에서 exFAT을 골랐더니 그 밑에 또 선택지가 있다. GUID 파티션 맵과 마스터 부트 레코드다. 방금 포맷을 정했는데 왜 하나를 더 물을까?

## 디스크를 두 칸으로 나눠 보면

가령 저장 장치 하나를 사진용과 영상용으로 나눴다고 치자. 사진 구역과 영상 구역이 각각 몇 번째 [[논리 블록]]에서 시작하고 어디까지 이어지는지를 파티션 테이블에 적는다. 사진 구역 안에서 ‘여름.jpg’를 찾아 주는 일은 그 구역의 [[파일 시스템]]이 맡는다.

그래서 USB에 구역이 딱 하나여도 **GUID 파티션 맵과 exFAT**을 동시에 쓸 수 있다. 앞쪽은 구역의 위치를, 뒤쪽은 그 안의 파일을 읽는 데 쓰인다.

## 설명서에 MBR만 지원한다고 적혀 있다면

오래된 재생 기기가 MBR 방식의 파티션 표만 읽는다고 가정해 보자. 이 기기가 exFAT을 지원하더라도 GUID 파티션 맵(GPT)으로 나눈 디스크에서는 파일이 든 구역부터 찾지 못할 수 있다.

반대로 MBR을 골라도 FAT32의 파일 한도는 그대로다. 기기가 USB 자체를 못 알아보는 상황과 큰 파일 하나만 복사가 안 되는 상황에서 먼저 살필 곳이 다른 셈이다.

## 참고 자료

- [Apple, 디스크 유틸리티의 파티션 설계](https://support.apple.com/en-am/guide/disk-utility/dsku1c614201/mac)
- [Microsoft, GPT와 MBR의 구성](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq)
