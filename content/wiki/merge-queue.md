---
title: "병합 대기열"
summary: "기본 브랜치에 들어갈 변경을 줄 세우고 한데 합쳐질 상태에서 검사를 통과한 변경을 반영하는 방식이다."
aliases: ["Merge queue", "머지 큐"]
category: "소프트웨어·컴퓨터과학"
tags: ["브랜치", "코드 통합", "검사"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

한 사람은 쓰지 않는 함수를 지우고 다른 사람은 그 함수를 새로 호출한다. 서로 다른 파일을 고쳤으니 텍스트 충돌이 없어도 두 변경을 합치는 순간 빌드가 깨진다.

## 두 번째 차례의 코드는 무엇과 합칠까?

A와 B가 각각 원래 코드에서 검사를 통과했다. A가 앞에 서면 첫 검사 대상은 원래 코드에 A를 더한 상태다. B는 여기에 자기 변경까지 더한 상태에서 [[지속적 통합]] 검사를 받아야 삭제된 함수 호출을 찾아낼 수 있다.

앞의 A가 검사에서 빠지면 B를 확인할 기준도 달라진다. 이때는 B가 틀렸다고 단정하기 전에 새 조합에서 확인한다. 플랫폼이 [[임시 브랜치]]를 만드는 까닭이다.

> [!tip]
> [[코드 리뷰]]가 끝났어도 대기열에서 돌아야 할 검사가 시작되지 않으면 반영이 막힌다. 검사 시작 조건에 대기열의 이벤트가 포함되는지 확인한다.

## 참고 자료

- [GitHub Docs, Managing a merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)
