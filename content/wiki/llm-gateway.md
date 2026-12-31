---
title: "LLM 게이트웨이"
summary: "여러 언어 모델의 API를 한곳에서 관리하고 모델 선택, 장애 대응, 비용 및 사용량 정책을 적용하는 중계 계층이다."
aliases: ["LLM Gateway", "AI Gateway", "AI 게이트웨이", "대규모 언어 모델 게이트웨이"]
category: "소프트웨어·컴퓨터과학"
tags: ["LLM", "API", "라우팅", "비용"]
created: "2026-12-31"
updated: "2026-12-31"
---

## 개요

애플리케이션이 모델을 바꿀 때마다 호출 주소와 인증 키, 요청 형식을 갈아 끼워야 한다면 어느 모델이 좋은지 실험하는 일부터 번거로워진다. **LLM 게이트웨이**는 프로그램과 여러 모델 제공자 사이에 들어가 이런 차이를 한곳에서 관리하는 중계 계층이다. 모델 자체를 학습하거나 GPU에서 직접 실행하는 소프트웨어와는 다르며, 실제 [[LLM 추론]]은 보통 연결된 공급자가 처리한다.

## 이름 하나로 여러 모델을 다루는 방식

가령 앱에서 '번역용', '코딩용'이라는 논리적인 모델 이름을 사용하고, 중계 계층에서 각각의 이름에 연결된 실제 모델을 선택할 수 있다. 선택 기준은 요청 종류, 모델이 지원하는 기능, 오류 여부, 사용 가능한 용량, 비용 등이다. Cloudflare AI Gateway의 Dynamic Routes는 이름 붙인 라우팅 규칙과 조건 분기, 사용량 제한, 대체 경로를 지원하는 한 사례다.

다만 OpenAI 호환이라는 표시는 모든 API 기능이 똑같다는 보증이 아니다. 메시지 형식, 스트리밍, 도구 호출, 이미지 입력, 문맥 길이, 구조화된 출력 등은 별도로 맞춰야 한다.

## 장애를 감춘다고 무조건 좋아지는 것은 아니다

첫 요청이 실패하면 허용된 대체 모델에 넘겨 처리할 수 있다. 이때 일시적인 오류에 반복적으로 요청을 보내는 대신 정해진 재시도 정책, [[서킷 브레이커]], [[토큰 버킷]] 같은 사용량 제어를 적용한다. 제공자의 이용 한도와 계약 조건은 계속 유효하다. 출력이나 도구 호출이 이미 일부 전달된 스트리밍 요청은 처음부터 다른 모델에 단순 재시도하면 중복 실행이나 불완전한 응답이 생길 수 있다.

또 같은 이름의 경로라도 응답마다 모델이 달라지면 품질 비교가 꼬이고 [[프롬프트 캐싱]]의 재사용 조건이 달라질 수 있다. 재현성이 필요한 작업에서는 실제 모델과 제공자를 고정하거나 응답에 기록하는 편이 유리하다.

## 인증과 데이터의 경계

사용자나 운영자가 직접 제공자 키를 연결하는 [[BYOK]] 방식과 중계 서비스가 자신의 키로 호출하고 비용을 청구하는 방식은 별개다. 중계 서비스가 키를 가지고 있다고 해서 무료 호출이나 [[데이터 무보존]]이 보장되지는 않는다. 유료 대체 경로의 허용 여부, 기록·캐시의 보존 범위, 외부 제공자의 데이터 정책을 각각 확인해야 한다.

중계 계층은 요청을 전달하는 만큼 원문에 접근할 수 있는 지점이 한 군데 늘어나는 셈이다. 그래서 응답 시간을 측정하거나 사용량을 집계할 때 전문을 기록하지 않고 필요한 메타데이터만 남기는 식으로 설계하기도 한다.

## 참고 자료

- [Cloudflare AI Gateway, Dynamic routes](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/)
- [Cloudflare AI Gateway, Using a dynamic route](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/usage/)
- [Cloudflare AI Gateway, Unified Billing and credential precedence](https://developers.cloudflare.com/ai-gateway/features/unified-billing/)
- [LiteLLM, Router architecture](https://docs.litellm.ai/docs/routing)
