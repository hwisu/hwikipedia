---
title: "컨텍스트 관리"
summary: "언어 모델이 한 번에 읽을 수 있는 분량에 맞춰 어떤 자료를 남기고 언제 다시 불러올지 정하는 일이다."
aliases: ["Context Management"]
category: "AI·로보틱스"
tags: ["대화 요약", "메시지 이력", "무상태 API"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

어제 두 시간 동안 오류를 추적한 대화를 오늘 이어 간다고 하자. 모델이 그동안 오간 말을 전부 읽을 수 없다면 어떤 부분을 남겨야 같은 두 시간을 또 쓰지 않을까?

## 다시 시도할 때 필요한 기록

긴 오류 기록을 줄일 때 실패한 명령과 버전, 아직 배제하지 못한 가설을 남긴다. 결론만 남기면 다음 [[세션 인계]]에서 같은 실험을 반복하기 쉽다.

처음부터 자료 전부를 넣는 대신 [[검색 증강 생성]]으로 필요한 부분만 다시 불러올 수도 있다. 이때는 어떤 자료가 빠졌는지를 확인할 수 있게 검색 조건도 남긴다.

## 무엇을 요약하지 말아야 할까?

‘테스트가 실패했다’는 한 문장에는 실패한 검사 이름도 기대값도 없다. 다시 실행하는 데 오래 걸린다면 실패한 입력과 실제 출력, 실행한 코드 버전은 그대로 남기고 같은 경고가 수백 줄 이어진 부분을 횟수로 줄이는 편이 낫다.

요약을 점검하는 쉬운 방법은 원래 대화를 가리고 다음 작업을 고르는 것이다. 이미 기각한 가설을 다시 제안하거나 어느 파일을 고칠지 결정하지 못한다면 다음 판단에 쓰일 단서를 너무 많이 덜어 냈다.

> [!tip]
> [[문맥 창]]이 넓어도 오래된 지시와 최신 결정을 구분할 필요는 남는다.

## 참고 자료

- [Effective context engineering for AI agents \ Anthropic · anthropic.com](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Context windows - Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/context-windows)
