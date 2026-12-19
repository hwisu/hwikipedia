---
title: "가상 사설망"
summary: "공용 네트워크 위에 논리적인 사설 통신 경로를 만드는 기술이다."
aliases: ["Virtual Private Network", "VPN"]
category: "소프트웨어·컴퓨터과학"
tags: ["VPN", "터널링", "OpenVPN"]
created: "2026-12-19"
updated: "2026-12-19"
---

## 개요

멀리 있는 기기끼리 공용 인터넷 위에 별도의 통신 경로를 만든다. 어느 주소 대역으로 가는 데이터를 그 길로 보낼지는 [[IP 주소와 CIDR]] 표기를 이용해 정할 수 있다.

## 접속 중인 네트워크와 실제 외부 요청의 출발지가 달라지는 이유는 뭘까?

집에서 사내 문서만 회사 경로로 보내고 다른 사이트는 집 회선을 그대로 쓸 수 있다. 이런 [[분할 터널링]]에서는 요청마다 외부에서 보이는 출발 주소가 다를 수 있다.

터널을 통과한 다음 업무 시스템이 별도로 [[상호 TLS]]를 요구할 수도 있다. 네트워크 경로와 접속 장치 확인은 맡은 역할이 다르다.

## 접속 표시는 뜨는데 주소가 안 열린다면?

사내 자료실을 여는 데에는 우선 그 이름을 주소로 바꾸는 일이 필요하다. 회사 안에서만 아는 이름을 외부 DNS 서버에 물었다면 터널이 정상이어도 목적지를 모른다.

이름을 올바르게 풀었다면 그 주소가 어느 경로에 걸리는지, 목적지에서 기기로 답을 돌려보낼 길이 있는지 살핀다. 특히 [[분할 터널링]]에서는 사내망과 현재 연결한 망이 같은 주소 대역을 쓰는지도 확인할 만하다.

> [!tip]
> [[IP 주소와 CIDR]]로 어떤 대역이 터널을 쓰는지 확인한다. 터널 밖의 연결까지 보호되는 것은 아니다.

## 참고 자료

- [What is a VPN? · cloudflare.com](https://www.cloudflare.com/learning/access-management/what-is-a-vpn/)
- [learn.microsoft.com · Split Tunneling](https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-routing)
