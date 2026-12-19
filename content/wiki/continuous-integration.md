---
title: "지속적 통합"
summary: "작은 변경을 자주 합치고 자동으로 빌드와 검사를 돌려 충돌을 일찍 발견하는 개발 관행이다."
aliases: ["Continuous Integration", "CI"]
category: "소프트웨어·컴퓨터과학"
tags: ["CI", "타입 검사", "린트"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

각자 만든 조각을 자주 합쳐 보고 합친 상태에서 검사를 돌린다. 서로의 작업이 어긋났을 때 원인을 찾을 범위가 작아진다.

## 따로는 통과한 두 변경이 합치면 깨진다

한 사람이 아무도 쓰지 않는 함수를 지웠다. 같은 시각에 다른 사람은 그 함수를 호출하는 코드를 추가했다. 둘 다 원래 코드에 각자의 변경만 적용하면 검사를 통과할 수 있다. [[병합 대기열]]에서 앞선 변경까지 합쳐 다시 검사하면 이미 지워진 함수를 호출하는 문제를 발견할 수 있다.

검사를 통과한 모든 커밋을 운영 서버에 보낼 필요는 없다. 어느 시점에 어떤 버전을 사용자에게 공개할지는 [[배포 자동화]] 과정에서 따로 정한다.

## 빨간 표시와 취소 표시

첫 번째 커밋은 테스트에서 실패했다. 두 번째 커밋을 검사하던 중 세 번째 커밋이 올라와 두 번째 검사가 취소됐다. 이 기록만으로는 두 번째 커밋에서 문제가 고쳐졌는지 알 수 없다. 세 번째 커밋을 합치려면 그 버전에서 테스트가 끝날 때까지 기다려야 한다.

> [!tip]
> 중복 검사를 줄이려고 이전 실행을 자동으로 취소할 때는 실제로 합칠 버전의 필수 검사까지 취소되지 않는지 살핀다. 결과가 없으면 병합 대기열도 멈춘다.

## 참고 자료

- [Continuous integration - GitHub Docs · docs.github.com](https://docs.github.com/en/actions/get-started/continuous-integration)
- [GitHub Docs, Managing a merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)
