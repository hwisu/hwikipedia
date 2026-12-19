---
title: "코드형 인프라"
summary: "서버와 네트워크의 구성을 파일로 기록하고 도구로 적용하는 운영 방식이다."
aliases: ["Infrastructure as Code", "IaC"]
category: "소프트웨어·컴퓨터과학"
tags: ["IaC", "Terraform", "Helm"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

서버를 만들 때 누른 버튼들을 기억하는 대신 필요한 자원과 구성을 파일에 적어 둔다. 설정을 바꾼 이유도 코드처럼 검토할 수 있다.

## 실행 중인 환경과 선언한 설정이 달라진 사실을 어떻게 알까?

관리 화면에서 서버 크기만 바꾸면 다음 배포가 그 값을 되돌릴 수 있다. 선언과 실제 상태가 벌어진 [[구성 드리프트]]를 계획 단계에서 비교한다.

[[스키마 마이그레이션]]처럼 순서를 되돌리기 어려운 작업이 섞였다면 적용 계획과 함께 원래 자료를 복원할 방법도 확인한다.

## 같은 자원인지, 새로 만들 자원인지

저장소 이름을 보기 좋게 고치는 작은 수정도 실행 계획에서는 삭제 한 건과 생성 한 건으로 나타날 수 있다. 코드 안에서 부르는 이름과 실제로 운영 중인 자원의 연결이 끊겼을 수 있기 때문이다.

기존 자원을 계속 쓸 생각이라면 관리 도구가 제공하는 주소 이전 기능으로 그 관계를 이어 준다. 반대로 제공자가 해당 속성의 현장 변경을 허용하지 않는다면 자료 이전과 전환 순서까지 준비해야 한다.

> [!tip]
> [[배포 자동화]]를 켜기 전에 어떤 자원이 교체되거나 삭제될지 읽어 본다.

## 참고 자료

- [Plugin Development - SDKv2 Detecting Drift · developer.hashicorp.com](https://developer.hashicorp.com/terraform/plugin/sdkv2/best-practices/detecting-drift)
- [developer.hashicorp.com · Configuration Drift](https://developer.hashicorp.com/terraform/tutorials/state/resource-drift)
