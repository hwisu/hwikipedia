---
title: "Git 참조"
summary: "커밋 같은 Git 객체를 이름으로 가리키는 표지다."
aliases: ["Git Refs"]
category: "소프트웨어·컴퓨터과학"
tags: ["refs", "커밋 객체", "브랜치"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

매번 긴 커밋 식별자를 기억할 필요가 없는 건 Git이 그 자리에 이름표를 달아 주기 때문이다.

## 이름은 같은데 커밋이 달라지는 이유

브랜치에 커밋을 더하면 브랜치 이름은 그대로인데 가리키는 객체가 바뀐다. 별도 참조로 [[실행 추적]]을 담은 커밋을 가리키면 코드 이력과 독립해 움직일 수 있다.

두 작업을 합친 뒤 [[Git 병합과 리베이스]] 중 어떤 방법을 썼는지에 따라 원래 커밋에서 최종 결과로 가는 길이 달라진다.

> [!memory]
> 참조를 지워도 다른 이름이나 [[reflog]]에서 닿는 객체가 곧바로 사라지지는 않는다.

## 참고 자료

- [Git - Git References · git-scm.com](https://git-scm.com/book/en/v2/Git-Internals-Git-References)
