---
title: "비디오 코덱"
summary: "영상 데이터를 압축해 기록하고 재생할 때 다시 풀어내는 규칙과 구현이다."
aliases: ["Video Codecs"]
category: "문화·출판"
tags: ["AV1", "HEVC", "H.264"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

동영상은 비슷한 장면이 잇달아 나타난다. 앞에서 본 정보를 다시 이용하면 모든 화면을 통째로 저장하는 것보다 용량을 줄일 수 있다.

## 보관용 파일과 실시간 재생용 파일은 어떤 성능 기준이 다를까?

같은 MP4 파일도 기기마다 재생 여부가 다를 수 있다. MP4는 영상과 음성 등을 담는 [[컨테이너 형식]]이고 내부 영상의 압축 방식은 따로 정한다.

오랫동안 쓸 원본과 빠르게 넘겨 보는 미리보기는 요구가 다르다. [[데이터 수명주기]]에서 두 파일을 얼마나 오래 남겨 둘지도 함께 정한다.

> [!memory]
> [[영상 검색]]에서 자주 임의 위치로 이동한다면 독립적으로 읽을 수 있는 [[키 프레임]]의 간격도 비용에 영향을 준다.

## 참고 자료

- [Media container formats (file types) - Media · developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Containers)
