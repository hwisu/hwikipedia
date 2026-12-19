---
title: "지속적 통합"
summary: "작은 변경을 자주 합치고 자동으로 빌드와 검사를 돌려 충돌을 일찍 발견하는 개발 관행이다."
aliases: ["Continuous Integration", "CI"]
category: "소프트웨어·컴퓨터과학"
tags: ["CI", "타입 검사", "린트"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

각자 만든 조각을 자주 합쳐 보고 합친 상태에서 검사를 돌린다. 서로의 작업이 어긋났을 때 원인을 찾을 범위가 작아진다.

## 검사가 실패한 경우와 새 커밋 때문에 취소된 경우를 어떻게 구분할까?

각자 통과한 두 변경이 함께 쓰일 때만 실패할 수 있다. [[병합 대기열]]에서는 앞선 변경까지 합친 상태에서 검사를 다시 돌릴 수 있다.

검사를 통과한 모든 커밋을 운영 서버에 보낼 필요는 없다. 함께 작동하는지 확인하는 일과 [[배포 자동화]]의 공개 범위는 따로 정한다.

> [!tip]
> 새 커밋 때문에 취소된 검사는 성공한 검사가 아니다. [[배포 자동화]]는 어느 버전의 결과인지 확인해야 한다.

## 참고 자료

- [Continuous integration - GitHub Docs · docs.github.com](https://docs.github.com/en/actions/get-started/continuous-integration)
