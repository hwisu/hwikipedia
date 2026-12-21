---
title: "파일 시스템"
summary: "저장 장치의 어느 부분에 파일이 들어 있는지, 이름과 크기는 무엇인지 관리하는 규칙이다. 빈 공간이 넉넉해도 파일 하나의 크기 제한에 걸릴 수 있다."
aliases: ["File System", "파일시스템", "Filesystem"]
category: "소프트웨어·컴퓨터과학"
tags: ["저장장치", "USB", "포맷"]
created: "2026-12-21"
updated: "2026-12-21"
---

## 개요

USB 메모리에 20GiB가 비었다. 5GiB짜리 영상 하나를 넣으려니 너무 크다고 한다. 그런데 1GiB짜리 영상 다섯 개는 잘만 들어간다. 합계는 똑같은데 무슨 차이일까?

## 파일 하나의 한도

[[FAT32]]에서는 파일 하나의 크기를 4바이트짜리 부호 없는 정수로 기록한다. 표현할 수 있는 가장 큰 값은 2의 32제곱에서 1을 뺀 **4,294,967,295바이트**다. 딱 4GiB에서 한 바이트 모자란다. 파일을 다섯 개로 쪼개면 크기를 적는 칸도 다섯 개가 생긴다.

exFAT은 이보다 훨씬 큰 파일을 담을 수 있다. 다만 영상 재생 기기가 exFAT을 읽을 줄 알아야 그 기기에서도 영화를 볼 수 있다.

## 파일 이름을 누가 기억할까

[[블록 스토리지]]는 번호를 지정해 데이터를 읽고 쓴다. 사람은 그 번호를 외우는 대신 ‘여행’ 폴더의 ‘첫날.mp4’를 연다. 파일 시스템은 이 이름으로 파일을 찾고, 내용이 여러 군데 흩어져 있어도 순서대로 읽을 수 있게 위치를 관리한다.

디스크 유틸리티에서 exFAT과 함께 고르는 GUID나 MBR은 [[파티션 테이블]]의 형식이다. 파티션이 어디서 시작하는지 알아도 그 안의 파일 이름을 읽으려면 파일 시스템의 규칙까지 알아야 한다.

## 참고 자료

- [Microsoft, 파일 시스템별 크기 제한](https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison/)
- [Microsoft, FAT 파일 시스템 명세의 DIR_FileSize 항목](https://cscie92.dce.harvard.edu/fall2025/Microsoft%20Extensible%20Firmware%20Initiative%20FAT32%20File%20System%20Specification%2C%20Version%201.03%2C%2020001206.pdf)
