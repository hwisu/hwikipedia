---
title: "종단간 암호화"
summary: "보내는 기기에서 암호화한 대화 내용을 받는 쪽 기기에서 풀도록 설계한 통신 방식이다."
aliases: ["End-to-End Encryption", "E2EE"]
category: "소프트웨어·컴퓨터과학"
tags: ["Double Ratchet", "메시지 키", "순방향 비밀성"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

편지가 여러 우체국을 거쳐도 봉투 안의 글은 양 끝에서만 읽을 수 있도록 설계한다. 어느 기기를 그 끝으로 볼지가 중요하다.

## 대화방 밖에 남는 정보

중계 서버는 봉투를 배달해도 안의 문장을 읽을 필요가 없다. 하지만 수신 기기 화면과 별도 백업, 통신 시각 같은 [[메타데이터]]는 다른 보호 범위에 속한다.

메시지를 열 수 있는 기기를 새로 추가하는 순간도 중요하다. [[시크릿 관리]]에서 다루는 키 교체와 복구 절차가 이용자가 기대하는 보호 범위와 맞아야 한다.

> [!memory]
> [[상호 TLS]]로 서버까지의 연결을 보호해도 서버가 평문을 읽는 구조라면 보호가 끝나는 위치가 다르다.

## 참고 자료

- [Is it private? Can I trust it? – Signal Support · support.signal.org](https://support.signal.org/hc/en-us/articles/360007320391-Is-it-private-Can-I-trust-it)
