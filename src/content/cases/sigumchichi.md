---
title: "시금치치"
category: business
slug: sigumchichi
subtitle: "여러 모임의 일정을 조율하는 TRPG 일정 관리 서비스"
status: "출시·운영 경험"
summary: "여러 모임의 가능 시간을 반복해서 입력하는 불편을 줄이는 서비스를 출시하고, 실제 사용자의 피드백을 바탕으로 개선했습니다."
strengthIds: ["product-operation","problem-structuring"]
stack: ["React","TypeScript","Electron","Supabase"]
evidence:
  - label: "서비스"
    href: "https://sigumchichi.app/"
relatedCases: ["business/dongurio","backend/screen-translator"]
role: "요청자 인터뷰 · 제품 기획 · 출시 및 운영"
outcome: "등록 프로필 204개 · 시나리오 73개 · 등록 세션 264개 (2026.12.10)"
cover: {"images": [{"file": "coordination.png", "label": "참가자 선택과 공통 가능 시간"}], "thumbnail": "coordination.png", "title": "참가자 선택과 공통 가능 시간", "caption": "시금치치 웹 버전의 실제 일정 조율 컴포넌트. 별도 로컬 환경에서 가상 참가자 세 명과 불가능 시간으로 재현한 화면입니다.", "sources": []}
problem: "여러 모임에 참여할 때마다 같은 개인 일정을 다시 입력해야 했습니다."
contribution: "개인 불가능 시간을 한 번 입력하고, 모임별로 선택한 참가자의 공통 시간을 계산하도록 했습니다."
draft: false
---

**실제 사용자의 일정 조율 문제를 제품으로 연결하다**

시금치치는 여러 TRPG 모임의 참가자가 각자의 가능 시간을 공유하고 공통 일정을 정할 수 있도록 돕는 서비스입니다. 웹과 Windows 데스크톱 앱을 제공하며, 제품 개발에서 끝나지 않고 실제 이용자의 피드백과 출시 이후 발생하는 문제를 다뤘습니다.

관련 기술: React, TypeScript, Electron, Supabase.



## 문제 발견과 제품 기획

시금치치는 제가 먼저 기능을 구상한 제품이 아니라 실제 사용자의 개발 요청에서 시작했습니다. 요청자에게 인터뷰를 제안해 기존 일정 조율 방식의 불편을 파악하고, 그 문제를 개선하는 제품을 기획했습니다. 동그리오에 이어 이러한 방식으로 사용자 확보까지 이어진 두 번째 서비스입니다.

TRPG는 여러 사람이 정기적으로 시간을 맞춰 진행하는 활동입니다. 기존에 엑셀과 스프레드시트를 사용하여 일정을 조율하는 과정에서 불편이 있었습니다. 한 사람이 여러 모임에 참여하면 가능 시간을 반복 입력하거나 모임마다 일정을 다시 비교해야 합니다. 개인의 일정과 모임별 확정 일정을 구분하고, 한 번 입력한 개인 일정을 여러 모임에서 재사용할 수 있도록 제품의 중심 기능을 구성했습니다. 불가능 시간 입력, 여러 날짜의 일괄 등록, 반복 일정 관리로 입력 부담을 줄이고, 선택한 참가자의 공통 가능 시간을 확인해 세션을 확정하도록 했습니다. 여러 시나리오의 확정 일정은 개인 홈에서 통합해 확인할 수 있습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  한 번 입력한 개인 일정, 여러 모임에서 재사용
 </strong>
 <div class="schedule-flow">
  <div>
   <span>
    참가자 A
    <small>
     개인 불가능 시간
    </small>
   </span>
   <span>
    참가자 B
    <small>
     개인 불가능 시간
    </small>
   </span>
   <span>
    참가자 C
    <small>
     개인 불가능 시간
    </small>
   </span>
  </div>
  <b>
   ↓
  </b>
  <strong>
   선택한 참가자의 공통 가능 시간 계산
  </strong>
  <b>
   ↓
  </b>
  <div>
   <span>
    시나리오 A
    <small>
     일정 확인 · 확정
    </small>
   </span>
   <span>
    시나리오 B
    <small>
     일정 확인 · 확정
    </small>
   </span>
  </div>
 </div>
 <figcaption>
  사용 설명서를 바탕으로 구성한 기능 개념도. 화살표는 사용자 기능 사이의 관계를 표시합니다.
 </figcaption>
</figure>

## 출시와 사용자 확보

TRPG 이용자가 많이 활동하는 X를 초기 배포 채널로 선택했습니다. 2026년 8월 28일 시금치치 배포 게시글에서 일정 알림, 직관적인 일정 조율, 개인 일정 통합 확인, 컴퓨터 시작 시 자동 실행이라는 핵심 기능과 실제 제품 화면을 소개했습니다. 제공된 게시글 캡처 기준 조회수 약 2.4만, 재게시 220회, 좋아요 168개를 기록했습니다. 이는 게시글 반응 지표이며 가입 전환 수나 고유 사용자 수를 의미하지 않습니다.

<figure class="evidence-figure launch-post">
  <strong class="figure-title">8월 28일 X 배포 게시글</strong>
  <div class="launch-post-body">
    <a href="../../media/sigumchichi-launch.png" aria-label="시금치치 출시 게시글 확대"><img src="../../media/sigumchichi-launch.png" alt="시금치치의 배포 안내와 게시 당시 반응 수치" width="590" height="559" loading="lazy" /></a>
    <dl class="launch-post-metrics">
      <div><dt>조회</dt><dd>2.4만</dd></div>
      <div><dt>재게시</dt><dd>220</dd></div>
      <div><dt>좋아요</dt><dd>168</dd></div>
    </dl>
  </div>
  <figcaption>2026년 8월 28일 게시 · 제공된 캡처 시점의 표시값. 게시 계정은 가렸습니다.</figcaption>
</figure>

## 출시 전후의 사용자 피드백

실제 사용자 의견을 수집하면서 일정표만으로는 해결되지 않는 요구를 확인했습니다. 공동 진행자 권한, 참가자 역할 표시, 불가능 시간, 시나리오 링크와 핸드아웃, 알림 등 모임을 운영하는 데 필요한 기능이 제기되었습니다.

기능의 필요성과 구현 비용을 함께 검토했습니다. 예를 들어 출시 전 피드백에서 채팅의 비용을 고려했고, 친구 초대 기능을 보류하는 판단이 기록되어 있습니다. 이후 버전에서는 메모, 시나리오별 일정 표시와 색상, 웹 메시지 창 등 구체적인 사용자 요구를 검토했습니다. 2026년 8월 27일 공지에는 베타테스트와 다중 날짜 선택·알림 개선이 기록되어 있고, 9월 4일 공지에는 사용자 요청이 많았던 메모 기능을 디자인 완성 전에 기능부터 추가하고 웹 서비스를 출시한 내용이 남아 있습니다.

<figure class="evidence-figure"><strong class="figure-title">메모 요청을 받은 뒤 정한 출시 순서</strong>
<ol class="feedback-steps"><li>사용자가 모임 메모 기능을 요청</li><li>디자인 완성보다 메모 기능 제공을 우선</li><li>9월 4일 공지에서 메모 추가와 웹 출시 안내</li></ol>
<figcaption>출시 전후 사용자 피드백과 9월 4일 업데이트 기록.</figcaption></figure>

## 운영 중 발생한 문제

Windows 자동 업데이트 과정에서 문제가 발생했을 때 사용자가 앱을 계속 이용할 수 있도록 웹사이트를 통한 재설치 안내와 수정 작업을 진행했습니다. 제품 운영에서는 새 기능을 만드는 것만큼 기존 사용자의 이용 환경을 보존하고 문제 발생 시 대응하는 일이 중요하다는 점을 경험했습니다.

또한 운영 데이터를 유지하며 버전을 변경하는 과정에서는 사용자 설정과 기존 기록을 보존해야 했습니다. AI 개발 도구를 활용한 구현·검증 과정에서 데이터 안전성 및 메시지 재전송과 같은 실패 상황도 점검했습니다.

## 결과와 성장

<figure class="evidence-figure">
 <strong class="figure-title">
  출시 이후 등록 프로필 증가 추이
 </strong>
 <dl class="study-metrics">
  <div>
   <dt>
    등록 프로필
   </dt>
   <dd>
    204개
   </dd>
  </div>
  <div>
   <dt>
    시나리오
   </dt>
   <dd>
    73개
   </dd>
  </div>
  <div>
   <dt>
    등록 세션
   </dt>
   <dd>
    264개
   </dd>
  </div>
 </dl>
 <a aria-label="8월 31일 32개에서 12월 10일 204개까지 증가한 누적 프로필 확대" href="../../media/profiles.svg">
  <picture>
   <source media="(max-width: 600px)" srcset="../../media/profiles-mobile.svg"/>
   <img alt="8월 31일 32개에서 12월 10일 204개까지 증가한 누적 프로필" loading="lazy" src="../../media/profiles.svg"/>
  </picture>
 </a>
 <figcaption>
  2026.12.10 22:27 KST. 현재 남은 프로필의 생성일을 기준으로 집계했습니다. 마지막 구간은 10일이며 삭제·테스트 계정 여부는 미검증입니다.
 </figcaption>
</figure>

서비스를 실제 이용자에게 제공하고 사용자 의견을 수집해 개선하는 경험을 확보했습니다. 2026년 12월 10일 22:27(KST) 운영 DB를 직접 조회한 결과, 등록 계정 217개, 프로필 204개, 시나리오 73개, 세션 264개가 확인되었습니다. 세션 참가 기록은 695건이며 고유 참가 계정 ID는 65개입니다. 현재 보존된 프로필의 생성월별 등록 수는 8월 32개, 9월 22개, 10월 8개, 11월 75개, 12월 10일까지 67개입니다. 이는 계정 및 데이터 레코드 집계이며 활성 사용자, 고유 실인원 또는 실제 진행 완료 세션을 뜻하지 않습니다. 실제 사람들이 서비스를 사용하고 피드백을 보내는 것이 기뻤습니다. 피드백을 서비스에 대한 관심과 더 나은 제품을 바라는 사용자의 표현으로 받아들였고, 적극적으로 개선하고 싶었습니다. 개선된 서비스가 사용자 사이에서 더 널리 알려지고 더 많은 사람이 이용하기를 바랐습니다. 이 경험은 실제 사용자의 문제를 해결하고 계속 사용되는 제품을 만드는 일이 제게 중요한 개발 동기임을 보여줍니다.


<details class="study-details">
 <summary>
  날짜별 집계와 계정 정의
 </summary>
 <table>
  <thead>
   <tr>
    <th scope="col">
     기준일
    </th>
    <th scope="col">
     신규
    </th>
    <th scope="col">
     누적
    </th>
   </tr>
  </thead>
  <tbody>
   <tr>
    <td>
     8/31
    </td>
    <td>
     32
    </td>
    <td>
     32
    </td>
   </tr>
   <tr>
    <td>
     9/30
    </td>
    <td>
     22
    </td>
    <td>
     54
    </td>
   </tr>
   <tr>
    <td>
     10/31
    </td>
    <td>
     8
    </td>
    <td>
     62
    </td>
   </tr>
   <tr>
    <td>
     11/30
    </td>
    <td>
     75
    </td>
    <td>
     137
    </td>
   </tr>
   <tr>
    <td>
     12/10
    </td>
    <td>
     67
    </td>
    <td>
     204
    </td>
   </tr>
  </tbody>
 </table>
 <p>
  인증 계정 217개(비익명 194 · 익명 23), 참가 연결 기록 695건, 고유 참가 계정 ID 65개입니다.
 </p>
</details>

## 관련 자료

[시금치치 서비스](https://sigumchichi.app/)
