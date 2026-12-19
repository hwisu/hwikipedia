---
title: "패키지 배포"
summary: "다른 프로젝트가 설치할 수 있도록 파일과 의존성 정보를 묶어 등록하는 작업이다."
aliases: ["Package Publishing"]
category: "소프트웨어·컴퓨터과학"
tags: ["GitHub Packages", "Releases", "워크스페이스"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

개발자가 작업한 폴더와 사용자가 내려받는 꾸러미는 다를 수 있다. 설치하는 쪽에서는 꾸러미 안에 든 것만 보인다.

## 저장소에 있던 파일이 사라졌다

저장소에서는 테스트가 통과했는데 설치한 사람에게는 파일이 없다. [[패키지 레지스트리]]에 올리는 압축본에서 빌드 결과가 빠졌을 수 있다.

[[ES 모듈과 CommonJS]]을 모두 지원한다면 각각의 방식으로 설치본을 불러와 같은 기능에 닿는지 확인할 수 있다.

> [!memory]
> [[지속적 통합]]에서 실제 배포 묶음을 빈 프로젝트에 설치해 보면 소스 폴더에만 있던 의존성이 드러난다.

## 참고 자료

- [npm-publish · docs.npmjs.com](https://docs.npmjs.com/cli/commands/npm-publish/)
