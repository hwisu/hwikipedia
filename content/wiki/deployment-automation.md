---
title: "배포 자동화"
summary: "검증한 산출물을 정해진 환경으로 옮기고 결과를 확인하는 과정을 코드로 반복하는 일이다."
aliases: ["Deployment Automation", "자동 배포"]
category: "소프트웨어·컴퓨터과학"
tags: ["온프레미스", "배포 대상", "릴리스 버전"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

빌드부터 서비스 교체까지 사람이 매번 반복하던 단계를 실행 가능한 절차로 남긴다. 중간에 멈춘 경우도 그 절차의 일부다.

## 같은 코드를 배포해도 달라질까?

같은 커밋도 환경마다 다시 빌드하면 의존성이 달라질 수 있다. 한 번 만든 [[빌드 산출물]]에 버전을 붙여 시험 환경에서 운영 환경까지 넘긴다.

[[코드형 인프라]]로 만든 환경과 배포할 프로그램의 버전을 함께 남기면 같은 코드가 특정 서버에서만 실패한 원인을 찾기 쉽다.

> [!memory]
> [[기능 플래그]]가 꺼져 있다면 배포가 끝나도 기능은 보이지 않을 수 있다.

## 참고 자료

- [Deployment environments - GitHub Docs · docs.github.com](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments)
