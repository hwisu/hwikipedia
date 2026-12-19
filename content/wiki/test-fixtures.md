---
title: "테스트 픽스처"
summary: "검사를 시작할 때 준비해 두는 데이터와 환경, 그 준비 절차다."
aliases: ["Test Fixtures"]
category: "소프트웨어·컴퓨터과학"
tags: ["테스트 팩토리", "시드 데이터", "전제 조건"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

시험 문제를 내기 전에 책상 위에 무엇이 놓여 있어야 할지 정하는 일이다. 다음 시험에 지난번 흔적이 남으면 결과를 믿기 어렵다.

## 실행 순서를 바꾸자 실패했다면?

장바구니 할인을 시험할 때 상품과 쿠폰을 매번 같은 조건으로 만든다. 이전 검사가 쓴 쿠폰이 남아 있으면 실행 순서에 따라 결과가 바뀐다.

[[테스트 대역]]이 성공을 돌려주도록 해 놓은 상태에서 실패 경로를 검사하면 검사 자체가 엉뚱해진다. 기본값이 무엇인지 읽을 수 있어야 한다.

> [!memory]
> [[테스트 대역]]을 써도 상태가 남을 수 있다. 준비와 정리를 한 쌍으로 두면 [[테스트 격리]]가 쉬워진다.

## 참고 자료

- [About fixtures - pytest documentation · docs.pytest.org](https://docs.pytest.org/en/latest/explanation/fixtures.html?highlight=conftest.py)
