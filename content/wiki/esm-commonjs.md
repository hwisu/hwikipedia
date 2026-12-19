---
title: "ES 모듈과 CommonJS"
summary: "자바스크립트 코드를 파일 사이에서 가져오고 내보내는 두 모듈 체계다."
aliases: ["ES Modules and CommonJS", "ESM", "CommonJS"]
category: "소프트웨어·컴퓨터과학"
tags: ["ESM", "require", "import"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

자바스크립트 예제에는 파일을 불러오는 첫 줄부터 두 가지 문법이 등장한다. 불러오는 시점과 내보낸 값을 다루는 방식에도 차이가 있다.

## 파일의 형식을 누가 정할까?

같은 js 파일도 Node.js에서는 가까운 패키지의 type 설정 등에 따라 해석이 달라진다. mjs와 cjs 확장자는 각각 형식을 명시하는 방법이다.

한 묶음이 두 경로로 따로 로드되면 초기화도 두 번 일어날 수 있다. 상태를 공유한다고 가정한 [[테스트 픽스처]]에서는 특히 놓치기 쉽다.

> [!tip]
> [[패키지 배포]] 때는 실행 환경에서 [[모듈 해석]]이 어느 파일을 골랐는지부터 확인한다.

## 참고 자료

- [Modules: ECMAScript modules · nodejs.org](https://nodejs.org/download/release/latest-lithium/docs/api/esm.html)
