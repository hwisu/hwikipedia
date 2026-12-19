---
title: "원근 보정"
summary: "비스듬히 찍혀 평행한 선이 모여 보이는 사진을 정면에 가깝게 펴는 작업이다."
aliases: ["Perspective Correction"]
category: "문화·출판"
tags: ["수평 정렬", "렌즈 왜곡", "사다리꼴 왜곡"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

정면이 아닌 곳에서 종이를 찍으면 네모난 종이가 사다리꼴로 보인다. 종이 위의 네 모서리를 기준으로 좌표를 다시 맞출 수 있다.

## 휘어진 가장자리와 사다리꼴이 된 사각형을 같은 방법으로 고칠 수 있을까?

직사각형 그림의 윗변이 짧아졌다면 네 귀퉁이를 맞춰 펼 수 있다. 그런데 가장자리 직선 자체가 휘었다면 [[렌즈 왜곡]]도 의심해야 한다. 두 문제가 함께 생기기도 한다.

글자가 많은 페이지라면 이 단계가 [[광학 문자 인식]]의 줄 찾기에도 영향을 준다. 비뚤어진 글줄과 휘어진 책등은 다른 문제다.

## 네 모서리를 맞추고도 그림이 길어질 때

원근 변환으로 평평한 종이의 네 귀퉁이를 직사각형에 맞출 수 있다. 문제는 길쭉한 직사각형과 네모에 가까운 직사각형 어느 쪽에도 네 꼭짓점을 맞출 수 있다는 점이다. 원래 종이의 가로세로 비율을 모르면 수직과 수평이 반듯한 채로 인물이 늘어난다.

원화와 같은 평면에 자를 두거나 실물의 폭과 높이를 기록해 두면 출력 크기를 정할 근거가 생긴다. 가장자리뿐 아니라 안쪽에 그린 원이 타원으로 변하지 않았는지 확인하는 것도 방법이다.

> [!tip]
> [[원화 디지털화]]에서는 보정으로 늘어난 쪽의 붓결이 실제로 얼마나 남았는지 확대해 본다.

## 참고 자료

- [Correct lens distortion and perspective in Photoshop on desktop · helpx.adobe.com](https://helpx.adobe.com/photoshop/desktop/effects-filters/artistic-stylize-filters/correct-lens-distortion-and-perspective.html)
- [OpenCV, Camera Calibration](https://docs.opencv.org/3.4.20/d4/d94/tutorial_camera_calibration.html)
