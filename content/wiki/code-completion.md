---
title: "코드 자동완성"
summary: "커서 주변의 코드 등을 바탕으로 다음에 적을 표현이나 코드 조각을 제안하는 기능이다."
aliases: ["Code Completion"]
category: "AI·로보틱스"
tags: ["편집기", "코드 제안", "문맥"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

편집기가 커서 뒤에 이어질 코드를 제안한다. 한 글자만 보고도 후보가 하나로 좁혀질 때가 있고, 파일 밖의 약속까지 알아야 할 때도 있다.

## 짧은 편집 제안과 저장소 전체를 다루는 작업은 어떤 맥락을 요구할까?

바로 위 함수와 이름이 비슷하면 호출 형태를 맞히기 쉽다. 그러나 다른 모듈이 약속한 실패 조건까지 보려면 [[함수 시그니처]]와 사용 예를 함께 읽어야 한다.

짧은 제안에서는 현재 파일이 중요한 단서다. 여러 패키지를 한꺼번에 다루는 [[바이브 코딩]]에서는 관련 검사와 변경을 허용한 범위도 [[컨텍스트 관리]]에 포함된다.

## 옆의 코드가 오히려 함정일 때

두 함수가 모두 숫자로 시간을 받는데 하나는 초, 다른 하나는 밀리초를 쓴다. 바로 위에서 30을 넘긴 예를 따라 썼더니 30초 대신 0.03초 만에 연결이 끊긴다. 숫자라는 타입과 파라미터의 개수가 맞아도 생길 수 있는 오류다.

제안이 길어질수록 함수 선언 옆의 단위 설명과 실제 호출 예를 같이 본다. 시간을 명시한 변수 이름을 쓰거나 단위를 바꾸는 함수를 호출 경계에 두면 다음 제안에서도 의도가 더 잘 드러난다.

> [!memory]
> [[타입 시스템]]이 허용하는 제안도 실제 업무 규칙에 어긋날 수 있다.

## 참고 자료

- [Quickstart for using GitHub Copilot in your IDE - GitHub Docs · docs.github.com](https://docs.github.com/en/copilot/get-started/quickstart-for-using-github-copilot-in-your-ide)
- [TypeScript: Handbook - Interfaces](https://www.typescriptlang.org/docs/handbook/interfaces)
