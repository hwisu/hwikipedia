---
title: "시크릿 관리"
summary: "비밀번호와 API 키 같은 비밀 값의 발급, 전달, 교체, 폐기를 관리한다."
aliases: ["Secrets Management"]
category: "소프트웨어·컴퓨터과학"
tags: ["환경 변수", "CI", "비밀번호 관리자"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

비밀번호나 API 키는 쓸 때만 필요한 곳에 전달하고 바꿀 때는 옛 값이 남은 곳까지 찾아야 한다. 발급부터 폐기까지가 한 묶음이다.

## 빌드에만 필요한 키라면?

빌드용 키를 프로그램에 넣어 배포하면 실행할 때도 필요 없는 권한까지 따라간다. [[비밀 저장소]]에서 필요한 시점에만 읽고 용도별로 권한을 나눈다.

[[코드형 인프라]]를 쓸 때는 원본 파일뿐 아니라 실제 배포 상태를 보관하는 파일에 어떤 값이 남는지도 확인한다.

> [!memory]
> [[BYOK]]라면 이용자가 키를 폐기한 뒤 남은 복사본과 로그를 어떻게 처리할지도 정한다.

## 참고 자료

- [Secrets Management - OWASP Cheat Sheet Series · cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet)
