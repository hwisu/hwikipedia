---
title: "포워드 디플로이드 엔지니어"
summary: "고객의 업무 현장에서 문제를 찾아 직접 소프트웨어를 만들고 적용하는 엔지니어다."
aliases: ["Forward Deployed Engineer", "FDE", "FDSE"]
category: "일·조직"
tags: ["FDE", "고객 현장 개발", "프로토타입"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

병원에서 “예약이 자꾸 사라진다”는 연락이 왔다. 접수 직원 옆에서 예약 파일을 불러오는 과정을 살피고, 어느 단계에서 예약이 빠지는지 찾아 그 자리에서 확인할 도구까지 만든다. 이렇게 고객과 제품 개발팀 사이를 오가며 문제를 푸는 역할을 FDE라고 부른다.

## 어디까지 공통 기능으로 만들까?

어떤 병원은 파일에 ‘방문일’, 다른 병원은 ‘진료일’이라고 쓴다. 열 이름을 맞추는 일은 병원마다 다르지만 파일에 있던 예약이 모두 들어왔는지 대조하는 규칙은 여러 곳이 쓸 수 있다.

[[프로덕트 매니지먼트]] 관점에서 보면 다른 고객도 같은 문제를 겪는지, 얼마나 자주 겪는지가 [[제품화]] 여부를 판단할 근거가 된다.

## 현장용 코드가 사라져도 남을 것

한 고객의 자료를 처음 연결할 때는 개발자가 직접 누락된 값을 골라낼 수도 있다. 그러나 매번 담당자가 눈으로 대조해야만 돌아간다면 자료가 바뀌는 날마다 같은 지원이 필요해진다.

현장에서 발견한 대표 오류를 작은 예제로 만들고, 받아들일 형식과 거절할 조건, 실패했을 때 다시 시작할 지점을 남긴다. 다음 고객이 같은 도구를 쓰지 않더라도 중복과 누락을 구별하는 판단 기준은 다른 연동에 재사용할 수 있다.

> [!tip]
> 회사마다 역할의 범위가 다르다. [[현장 관찰 연구]]부터 배포 뒤 운영까지 누가 맡는지 살핀다.

## 참고 자료

- [Palantir Technologies - Forward Deployed Software Engineer · jobs.lever.co](https://jobs.lever.co/palantir/1bb19522-3936-4adc-9ced-c3df8b5900b9)
- [AWS, SaaS Architecture Fundamentals](https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/the-initial-motivation.html)
