---
title: "포워드 디플로이드 엔지니어"
summary: "고객의 실제 업무 현장에 가까이 들어가 문제를 찾고 작동하는 소프트웨어까지 구현하는 역할이다."
aliases: ["Forward Deployed Engineer", "FDE", "FDSE"]
category: "일·조직"
tags: ["FDE", "고객 현장 개발", "프로토타입"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

고객이 실제로 일하는 곳에서 문제를 찾고 직접 프로그램을 만들어 적용하는 엔지니어다. 현장과 제품 개발팀 사이를 오가는 일이 많다.

## 고객별 구현과 여러 고객이 쓸 수 있는 제품 기능을 어디서 나눌까?

병원마다 다른 예약 파일을 연결한다고 하자. 열 이름을 맞추는 일은 현장별 작업이지만 누락된 예약을 탐지하는 규칙은 여러 곳이 쓸 수 있다. 어디까지 제품에 넣을지가 [[제품화]]의 문제다.

반복적으로 나타난 요구를 [[프로덕트 매니지먼트]]에 반영하려면 여러 고객이 공통으로 겪는 문제와 특정 고객의 운영 관행을 구분해야 한다.

## 현장용 코드가 사라져도 남을 것

한 고객의 자료를 처음 연결할 때는 개발자가 직접 누락된 값을 골라낼 수도 있다. 그러나 매번 담당자가 눈으로 대조해야만 돌아간다면 자료가 바뀌는 날마다 같은 지원이 필요해진다.

현장에서 발견한 대표 오류를 작은 예제로 만들고, 받아들일 형식과 거절할 조건, 실패했을 때 다시 시작할 지점을 남긴다. 다음 고객이 같은 도구를 쓰지 않더라도 중복과 누락을 구별하는 판단 기준은 다른 연동에 재사용할 수 있다.

> [!tip]
> 회사마다 역할의 범위가 다르다. [[현장 관찰 연구]]부터 배포 뒤 운영까지 누가 맡는지 살핀다.

## 참고 자료

- [Palantir Technologies - Forward Deployed Software Engineer · jobs.lever.co](https://jobs.lever.co/palantir/1bb19522-3936-4adc-9ced-c3df8b5900b9)
- [AWS, SaaS Architecture Fundamentals](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/the-initial-motivation.html)
