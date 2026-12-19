---
title: "배포 자동화"
summary: "새 버전을 서버에 올리고 제대로 작동하는지 검사하는 등 배포 절차를 프로그램이 실행하도록 만드는 일이다."
aliases: ["Deployment Automation", "자동 배포"]
category: "소프트웨어·컴퓨터과학"
tags: ["온프레미스", "배포 대상", "릴리스 버전"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

빌드부터 서비스 교체까지 사람이 매번 반복하던 단계를 실행 가능한 절차로 남긴다. 중간에 멈춘 경우도 그 절차의 일부다.

## 같은 코드를 배포해도 달라질까?

같은 커밋도 환경마다 다시 빌드하면 의존성이 달라질 수 있다. 한 번 만든 [[빌드 산출물]]에 버전을 붙여 시험 환경에서 운영 환경까지 넘긴다.

[[코드형 인프라]]로 만든 환경과 배포할 프로그램의 버전을 함께 남기면 같은 코드가 특정 서버에서만 실패한 원인을 찾기 쉽다.

## 성공 표시가 뜨기 전에 확인할 것

서버가 새 파일을 받았다고 바로 손님을 받을 수 있는 것은 아니다. 주문 서비스라면 상품 목록이 열리는지, 저장소에 연결되는지부터 확인한다. 준비가 덜 된 서버를 먼저 투입하면 일부 요청만 실패할 수 있다.

한 무리씩 교체한다면 먼저 바꾼 곳의 준비 상태와 오류율을 보고 다음 무리로 넘어간다. 문제가 생겼을 때 되돌릴 [[빌드 산출물]]도 남겨 둔다. 다만 저장 형식까지 바뀌었다면 옛 버전에서 읽을 수 있는지 별도로 점검한다.

> [!memory]
> [[기능 플래그]]가 꺼져 있다면 배포가 끝나도 기능은 보이지 않을 수 있다.

## 참고 자료

- [Deployment environments - GitHub Docs · docs.github.com](https://docs.github.com/en/actions/concepts/workflows-and-actions/deployment-environments)
- [docs.github.com · Build Artifact](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts)
