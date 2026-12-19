---
title: "체크 디지트"
summary: "번호를 입력하다 생기는 일부 오류를 찾아내도록 붙인 검사용 숫자다."
aliases: ["Check Digit"]
category: "소프트웨어·컴퓨터과학"
tags: ["Luhn 알고리즘", "MOD 97", "IBAN"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

긴 번호를 한 번 잘못 옮겨 적었다고 하자. 원본을 다시 꺼내지 않아도 번호 안의 간단한 산수로 알아챌 때가 있다.

## 번호 한 자리를 더 붙여 어떤 입력 오류를 발견할 수 있을까?

GS1 상품 번호는 본문 오른쪽부터 3과 1을 번갈아 곱해 합한다. 합이 67이면 3을 붙여 70을 만든다. 이미 10의 배수라면 0이다.

[[복합 키]]가 서로 다른 항목을 구별한다면 검사용 숫자는 이미 주어진 번호를 잘못 옮겨 적었는지 확인하는 데 쓴다.

> [!memory]
> [[모듈러 산술]]을 쓰는 이 [[오류 검출]]은 두 실수가 상쇄되면 놓칠 수 있다.

## 참고 자료

- [How to calculate your check digit · gs1uk.org](https://www.gs1uk.org/sites/default/files/how_to_calculate_your_check_digit.pdf#page=3)
