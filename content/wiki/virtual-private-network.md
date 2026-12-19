---
title: "가상 사설망"
summary: "공용 네트워크 위에 논리적인 사설 통신 경로를 만드는 기술이다."
aliases: ["Virtual Private Network", "VPN"]
category: "소프트웨어·컴퓨터과학"
tags: ["VPN", "터널링", "OpenVPN"]
created: "2026-12-19"
updated: "2026-12-20"
---

## 개요

멀리 있는 기기끼리 공용 인터넷 위에 별도의 통신 경로를 만든다. 어느 주소 대역으로 가는 데이터를 그 길로 보낼지는 [[IP 주소와 CIDR]] 표기를 이용해 정할 수 있다.

## VPN을 켜도 집의 IP 주소가 보일까?

재택근무 중에 사내 문서 요청은 회사의 터널로 보내고 다른 사이트에는 집 회선으로 바로 접속할 수 있다. 이런 [[분할 터널링]]을 쓰면 일반 사이트에서 접속 주소를 조회했을 때 여전히 집의 IP 주소가 보일 수 있다.

터널을 통과한 다음 업무 시스템이 별도로 [[상호 TLS]]를 요구할 수도 있다. 네트워크 경로와 접속 장치 확인은 맡은 역할이 다르다.

## 접속 표시는 뜨는데 주소가 안 열린다면?

사내 자료실을 여는 데에는 우선 그 이름을 주소로 바꾸는 일이 필요하다. 회사 안에서만 아는 이름을 외부 DNS 서버에 물었다면 터널이 정상이어도 목적지를 모른다.

주소를 올바르게 찾았다면 그 주소로 가는 요청이 터널을 통과하는지, 목적지에서 답을 돌려보낼 경로가 있는지 확인한다. 집과 회사가 같은 주소 대역을 쓰고 있으면 사내 자료실로 가야 할 요청이 집 안의 기기로 향할 수도 있다.

> [!tip]
> VPN 연결 표시만으로는 어느 사이트의 통신이 터널을 지나는지 알 수 없다. 터널 밖으로 나가는 통신에는 해당 VPN의 보호가 적용되지 않는다.

## 참고 자료

- [What is a VPN? · cloudflare.com](https://www.cloudflare.com/learning/access-management/what-is-a-vpn/)
- [learn.microsoft.com · Split Tunneling](https://learn.microsoft.com/windows/security/operating-system-security/network-security/vpn/vpn-routing)
