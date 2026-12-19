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

## 가져온 뒤 값이 바뀌었다면

ES 모듈이 바깥에 공개한 변수의 값을 나중에 바꾸면 그 이름을 가져온 쪽에서 새 값을 읽을 수 있다. 다른 쪽이 가져온 이름에 직접 새 값을 대입할 수 있다는 뜻은 아니다.

CommonJS에서 객체를 받아 그중 숫자 한 칸을 별도 변수에 담으면 그때 읽은 숫자가 남는다. 같은 객체의 해당 칸을 나중에 다시 읽는 것과 다르다. 두 코드를 비교할 때는 모듈 형식뿐 아니라 가져온 대상이 연결된 이름인지 꺼내 놓은 값인지도 살핀다.

> [!tip]
> [[패키지 배포]] 때는 실행 환경에서 [[모듈 해석]]이 어느 파일을 골랐는지부터 확인한다.

## 참고 자료

- [Modules: ECMAScript modules · nodejs.org](https://nodejs.org/download/release/latest-lithium/docs/api/esm.html)
- [Node.js, ECMAScript modules](https://nodejs.org/api/esm.html)
