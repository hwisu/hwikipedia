---
title: "서버리스 실행 수명주기"
summary: "요청을 처리하는 실행 환경이 준비되고 호출을 받은 뒤 멈추거나 다시 쓰이는 과정이다."
aliases: ["Serverless Lifecycle"]
category: "소프트웨어·컴퓨터과학"
tags: ["AWS Lambda", "응답 후 작업", "Promise 거부"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

짧은 함수 한 번을 실행하는 데도 준비와 정리가 필요하다. 다음 호출이 방금 쓰던 환경을 물려받을 수도 있다.

## 응답을 반환한 뒤 남은 비동기 작업은 언제까지 실행될까?

첫 요청에서 라이브러리를 읽는 [[콜드 스타트]] 비용이 다음 요청에는 안 보일 수 있다. 반대로 이전에 열어 둔 연결이 아직 살아 있다는 보장도 없다.

실행 환경 하나의 크기와 동시에 뜨는 환경 수는 따로 정해진다. 뒤에 있는 데이터베이스의 연결 수에 맞춰 [[동시성 제한]]을 적용하는 이유다.

## 함수 밖에 만든 값은 언제까지 남을까?

호출마다 변하지 않는 설정이나 연결 도구를 초기화 단계에서 만들면 같은 환경을 다시 쓸 때 비용을 아낄 수 있다. 하지만 실행 환경이 바뀌면 그 안에 쌓아 둔 횟수나 임시 파일이 사라질 수 있다.

반대로 환경이 남아 있다면 지난 요청의 정보도 다음 호출에 보일 수 있다. 요청자의 이름과 권한처럼 한 번의 실행에만 필요한 값은 호출 안에서 다루고, 이어져야 하는 작업 상태는 별도 저장소에 둔다.

> [!tip]
> 응답 뒤에도 꼭 끝내야 하는 일은 [[메시지 큐]]로 넘기고 접수를 확인한다.

## 참고 자료

- [Understanding the Lambda execution environment lifecycle - AWS Lambda · docs.aws.amazon.com](https://docs.aws.amazon.com/en_en/lambda/latest/dg/lambda-runtime-environment.html)
- [docs.aws.amazon.com · Cold Start](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)
