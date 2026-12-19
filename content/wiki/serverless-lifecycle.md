---
title: "서버리스 실행 수명주기"
summary: "요청을 처리하는 실행 환경이 준비되고 호출을 받은 뒤 멈추거나 다시 쓰이는 과정이다."
aliases: ["Serverless Lifecycle"]
category: "소프트웨어·컴퓨터과학"
tags: ["AWS Lambda", "응답 후 작업", "Promise 거부"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

짧은 함수 한 번을 실행하는 데도 준비와 정리가 필요하다. 다음 호출이 방금 쓰던 환경을 물려받을 수도 있다.

## 첫 호출만 느린 이유

새 실행 환경에서 라이브러리를 읽고 초기 설정을 마칠 때까지 첫 요청은 기다려야 한다. 다음 요청이 같은 환경을 쓰면 이 [[콜드 스타트]] 비용을 아낄 수 있다. 다만 전에 열어 둔 연결이 아직 살아 있다는 보장은 없다.

요청이 몰려 환경이 100개로 늘어나면 환경마다 연결을 하나씩만 열어도 데이터베이스에는 연결 100개가 생긴다. 예를 들어 데이터베이스에 남은 연결 수에 맞춰 [[동시성 제한]]을 걸면 실행 환경이 한꺼번에 늘어나는 걸 막을 수 있다.

## 함수 밖에 만든 값은 언제까지 남을까?

호출마다 변하지 않는 설정이나 연결 도구를 초기화 단계에서 만들면 같은 환경을 다시 쓸 때 비용을 아낄 수 있다. 하지만 실행 환경이 바뀌면 그 안에 쌓아 둔 횟수나 임시 파일이 사라질 수 있다.

반대로 환경이 남아 있다면 지난 요청의 정보도 다음 호출에 보일 수 있다. 요청자의 이름과 권한처럼 한 번의 실행에만 필요한 값은 호출 안에서 다루고, 이어져야 하는 작업 상태는 별도 저장소에 둔다.

> [!tip]
> 응답을 보낸 뒤 실행 환경이 멈추면 남은 비동기 작업은 끝나지 않을 수 있다. 꼭 보내야 할 주문 확인 메일이라면 발송 요청을 [[메시지 큐]]에 넘기고 접수를 확인한 뒤 응답한다.

## 참고 자료

- [Understanding the Lambda execution environment lifecycle - AWS Lambda · docs.aws.amazon.com](https://docs.aws.amazon.com/en_en/lambda/latest/dg/lambda-runtime-environment.html)
- [docs.aws.amazon.com · Cold Start](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html)
