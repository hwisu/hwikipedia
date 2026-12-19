---
title: "코드 자동완성"
summary: "편집기가 커서 주변의 코드를 보고 다음에 쓸 변수 이름이나 함수 호출 등을 제안하는 기능이다."
aliases: ["Code Completion"]
category: "AI·로보틱스"
tags: ["편집기", "코드 제안", "문맥"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

변수 이름 첫 글자만 쳐도 편집기가 나머지를 채워 줄 때가 있다. 그런데 함수 호출 한 줄을 통째로 제안했다면 어떨까? 함수 이름도 인자 개수도 맞는데 엉뚱한 결과가 나올 수 있다.

## 어디까지 읽어야 할까?

바로 위 함수와 이름이 비슷하면 호출 형태를 맞히기 쉽다. 그러나 다른 모듈이 약속한 실패 조건까지 보려면 [[함수 시그니처]]와 사용 예를 함께 읽어야 한다.

짧은 제안에서는 현재 파일이 중요한 단서다. 여러 패키지를 한꺼번에 다루는 [[바이브 코딩]]에서는 관련 검사와 변경을 허용한 범위도 [[컨텍스트 관리]]에 포함된다.

## 옆의 코드가 오히려 함정일 때

두 함수가 모두 숫자로 시간을 받는데 하나는 초, 다른 하나는 밀리초를 쓴다. 바로 위에서 30을 넘긴 예를 따라 썼더니 30초 대신 0.03초 만에 연결이 끊긴다. 숫자라는 타입과 파라미터의 개수가 맞아도 생길 수 있는 오류다.

제안이 길어질수록 함수 선언 옆의 단위 설명과 실제 호출 예를 같이 본다. 변수 이름을 `timeoutMs`로 짓거나 호출 직전에 `secondsToMilliseconds(30)`처럼 단위를 바꾸면 다음에 읽는 사람도 의도를 알아보기 쉽다.

## HTTP 서버 하나를 만드는 데 걸린 시간

깃허브 코파일럿의 효과를 살핀 초기 대조 실험에서 개발자들은 자바스크립트로 HTTP 서버 하나를 만들었다. 과제를 끝낸 사람끼리 비교하자 코파일럿을 쓸 수 있던 집단은 평균 약 71분, 비교 집단은 약 161분이 걸렸다.

이 수치를 팀 일정에 그대로 넣어도 될까? 요구 사항과 테스트를 받아 새 서버를 만드는 사람은 곧바로 구현을 시작할 수 있다. 몇 년 된 서비스에서 동작 하나를 고치는 사람은 어디까지 바꿔도 안전한지 파악하는 데 시간을 쓸 수 있다. 팀에서 [[개선 실험]]을 한다면 두 작업의 소요 시간을 따로 재 보자.

> [!memory]
> [[타입 시스템]]이 허용하는 제안도 실제 업무 규칙에 어긋날 수 있다.

## 참고 자료

- [Quickstart for using GitHub Copilot in your IDE - GitHub Docs · docs.github.com](https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-in-your-ide)
- [TypeScript: Handbook - Interfaces](https://www.typescriptlang.org/docs/handbook/interfaces)
- [Peng 외, The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/pdf/2302.06590#page=5)
