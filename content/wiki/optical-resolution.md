---
title: "광학 해상도"
summary: "스캐너나 카메라가 실제로 구별해 낼 수 있는 세부 정보의 정도. 프로그램에서 픽셀을 늘리면 파일은 커지지만 장비가 못 읽은 선까지 되살아나지는 않는다."
aliases: ["Optical Resolution", "스캐너 광학 해상도", "광학해상도"]
category: "문화·출판"
tags: ["스캔", "해상도", "디지털화"]
created: "2026-12-26"
updated: "2026-12-26"
---

## 개요

스캐너의 설명서를 보면 광학 해상도와 최대 출력 해상도가 따로 적혀 있는 경우가 있다. 숫자가 더 큰 쪽이 무조건 성능 좋은 설정일 것 같지만, 실제로는 앞의 숫자가 더 중요할 때가 많다. 장비의 센서와 광학계가 종이 위 정보를 읽어 내는 능력과 프로그램이 결과 파일의 픽셀 수를 늘려 출력하는 능력은 별개이기 때문이다.

스캔할 때는 흔히 DPI(dots per inch)라고 부르지만, 원본 길이 1인치(25.4mm)당 몇 개의 픽셀을 기록하느냐는 PPI(pixels per inch)로 표현하는 것이 정확하다. 프린터의 잉크 점 수까지 같은 단위로 비교하면 헷갈리기 쉽다.

## 600에서 1,200으로 올리면 네 배 커진다

가로와 세로가 각각 10cm인 종이를 예로 들면, 1인치당 기록하는 픽셀 수에 따라 대략 다음과 같은 파일이 나온다.

| 기록 설정 | 가로 × 세로 픽셀 | 총 픽셀 |
| --- | --- | --- |
| 300ppi | 1,181 × 1,181 | 약 139만 |
| 600ppi | 2,362 × 2,362 | 약 558만 |
| 1,200ppi | 4,724 × 4,724 | 약 2,232만 |

600ppi로 읽은 파일을 1,200ppi 크기로 확대할 때 [[보간]]을 쓰면 기존 픽셀들의 색과 밝기를 바탕으로 그 사이에 새 값을 만들어 낸다. 가로와 세로가 각각 두 배이므로 총 픽셀은 네 배가 되지만, 처음 읽어 내지 못한 가는 선이나 인쇄 활자의 획이 실제로 측정된 것은 아니다. 압축 형식 등에 따라 파일 용량이 정확히 네 배로 늘어나는 것도 아니다.

## 두 줄이 실제로 두 줄로 보이는가

반대로 광학적으로 600ppi를 표방한다고 해서 그 밀도의 모든 정보를 완벽히 분리해 기록한다는 뜻도 아니다. 렌즈와 초점, 조명, 원본 상태, 이미지 처리 때문에 가까이 붙은 선 두 개의 대비가 약해질 수 있다. 문화유산 디지털화 지침(FADGI)은 단순히 픽셀 수만 보지 않고, 실제로 얼마나 세밀한 간격의 무늬에서 대비를 보존하는지를 [[공간 주파수 응답]] 같은 지표로 검사한다.

[[원화 디지털화]]에서 두 장비를 비교한다면 같은 종이의 가는 선과 잔잔한 색 단계가 있는 부분을 서로 다른 설정으로 읽고 같은 화면 크기로 늘어놓아 본다. 더 높은 설정에서도 두 선 사이의 간격이나 종이결이 새롭게 드러나지 않는다면 픽셀만 늘어난 것이다. 반면 작은 활자의 획이 실제로 분리되면 [[광학 문자 인식]]에도 도움이 될 여지가 있다. 따라서 책이나 사진을 스캔할 때는 가장 높은 숫자보다는 원본의 세부 정보가 추가로 살아나는 지점과 저장·처리 비용 사이에서 균형을 잡는다.

## 참고 자료

- [FADGI, Resolution](https://www.digitizationguidelines.gov/term.php?term=resolution)
- [FADGI, PPI](https://www.digitizationguidelines.gov/term.php?term=PPI)
- [FADGI, Technical Guidelines for Digitizing Cultural Heritage Materials](https://www.digitizationguidelines.gov/guidelines/digitize-technical.html)
- [Library of Congress, Personal Digital Archiving: The Basics of Scanning](https://blogs.loc.gov/thesignal/2014/03/personal-digital-archiving-the-basics-of-scanning/)
- [Library of Congress, Aspects of Collection Analysis for Preservation Digitization](https://www.loc.gov/preservation/resources/rt/guide/guid_asp.html)
