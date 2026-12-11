---
title: "동그리오"
category: business
slug: dongurio
subtitle: "일상에서 사용하는 Windows 할 일 관리 프로그램"
status: "제품 출시·판매 경험"
summary: "개인 일정과 할 일을 관리하는 데스크톱 프로그램을 개발하고 판매하며, 기존 제품을 안정적으로 유지하는 방향을 검토했습니다."
strengthIds: ["product-operation"]
strengthLabels: ["제품 실행 및 운영","제품 관점"]
stack: ["Electron","TypeScript","Windows 데스크톱 배포"]
relatedCases: ["business/sigumchichi"]
role: "요청자 인터뷰 · 제품 개발 · 배포 및 판매"
outcome: "유료 구매 7건 · 정산 완료 19,170원"
cover: {"images": [{"file": "dongurio-default.png", "label": "기본 테마", "preview": "dongurio-default-calendar.png"}, {"file": "dongurio-forest.png", "label": "커스텀 테마 숲의 기록", "preview": "dongurio-forest-calendar.png"}], "thumbnail": "dongurio-forest.png", "title": "같은 일정, 두 가지 꾸미기", "caption": "동그리오 1.4.1의 실제 렌더러를 독립 브라우저 환경에서 실행했습니다. 같은 데모 데이터·날짜·창 크기에서 기본 테마와 직접 만든 테마를 비교합니다. 같은 달력 영역의 요일 표시줄과 작업 공간 색상을 발췌했습니다. 그림을 선택하면 전체 화면이 열립니다.", "sources": []}
problem: "기존 할 일 앱에서는 사용자가 원하는 방식으로 작업 공간을 꾸미기 어려웠습니다."
contribution: "요청자 인터뷰를 바탕으로 꾸미기를 우선하고, 새 실험은 판매 중인 제품과 분리했습니다."
draft: false
---

**소프트웨어를 실제로 사용할 수 있는 제품으로 만들고 판매하다**

동그리오는 Windows에서 개인 일정과 할 일을 관리하는 데스크톱 프로그램입니다. 일정과 할 일뿐 아니라 이미지, 오디오, 타이머 등 사용자 취향과 일상적인 사용 방식을 고려한 기능을 다뤘습니다.

관련 기술: Electron, TypeScript, Windows 데스크톱 배포.



## 제품에서 고려한 문제

동그리오는 실제 개발 요청에서 출발한 제품입니다. 요청자에게 인터뷰를 제안하고 기존 도구의 불편을 파악한 뒤 이를 개선하는 제품을 기획했습니다. 기존 투두앱을 자유롭게 꾸미기 어렵다는 불편에 주목했으며, 이러한 고객 요청 중심 접근을 통해 사용자를 확보한 첫 번째 서비스였습니다.

기존 투두앱과 차별화하기 위해 사용자의 취향을 반영할 수 있는 이미지 배치, 레이어, 테마, 폰트, 오디오 등의 꾸미기 요소를 검토했습니다. 출시 전 피드백에서는 달마다 꾸민 화면을 보존하거나 여러 꾸미기 설정을 프리셋으로 저장하고 싶다는 서로 다른 이용 방식도 확인했습니다. 타이머, 메모, 그룹별 색상 등 일상적인 사용 요구도 함께 고려했습니다.

7월 16일 출시 전 피드백을 오류·조작성 개선, 즉시 구현 가능한 기능, 후속 개발 기능, 개발 비용이 클 것으로 예상되는 기능으로 분류했습니다. 모든 요청을 즉시 개발하기보다 출시 범위와 후속 작업을 구분했습니다. 일정 기능을 확장하는 과정에서는 새로운 기능과 기존 제품의 방향을 구분해 검토했습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  월별 꾸미기 편집
 </strong>
 <video aria-label="편집 모드를 열고 색상 테마를 만들어 적용하는 실제 시연" controls="" poster="../../media/dongurio-default.png" preload="none" src="../../media/dongurio-edit.webm">
 </video>
 <figcaption>
  동그리오 1.4.1 데모. 편집 모드에서 주 색상과 작업 공간 배경색을 선택하고 저장하는 과정입니다.
 </figcaption>
</figure>

## 제품 유지와 새로운 실험의 분리

기존 제품 동그리오와 실험적 기능을 탐색하는 맨다코를 별도로 관리하는 방향으로 전환했습니다. 제품의 설치 식별자와 사용자 데이터, 자동 실행, 업데이트 경로가 서로 영향을 주지 않도록 분리하는 구조를 개발 도구와 함께 구성했습니다.

저장소에는 동그리오를 안정적이고 단순한 개인용 할 일 앱으로 유지하며 버그 수정과 안정성 작업에 집중하고, 맨다코는 별도 실험 제품으로 관리하는 정책이 기록되어 있습니다. 기존 사용자 설정을 유지하기 위해 설치 ID와 데이터 경로를 구분하고, 설치 파일과 blockmap이 준비된 뒤 업데이트 메타데이터를 게시하도록 배포 순서를 정했습니다. 이는 문서와 구현 구조의 확인 범위이며 실제 모든 사용자 단말의 업데이트 성공을 뜻하지 않습니다.

## 판매 및 운영 경험

시금치치와 마찬가지로 타깃 사용자가 많이 활동하는 X를 홍보 채널로 선택했습니다. 2026년 7월 18일 배포 게시글에서 커스터마이징과 할 일·메모·캘린더·플레이리스트 기능을 실제 화면과 GIF로 소개하고, 지인에게는 무료 배포 경로를, 외부 사용자에게는 유료 구매 링크를 제공했습니다. 사용자 제공 캡처에는 조회수 약 1.6만, 재게시 90회, 좋아요 78개, 답글 2개가 기록되어 있습니다.

<figure class="evidence-figure launch-post">
  <strong class="figure-title">7월 18일 X 배포 게시글</strong>
  <div class="launch-post-body">
    <div class="post-excerpts">
      <a href="../../media/dongurio-post-text.png"><img src="../../media/dongurio-post-text.png" alt="7월 18일 동그리오 출시 안내 본문 확대" /></a>
      <a href="../../media/dongurio-post-reactions.png"><img src="../../media/dongurio-post-reactions.png" alt="같은 게시글의 반응 집계 확대" /></a>
    </div>
    <dl class="launch-post-metrics">
      <div><dt>조회</dt><dd>1.6만</dd></div>
      <div><dt>재게시</dt><dd>90</dd></div>
      <div><dt>좋아요</dt><dd>78</dd></div>
    </dl>
  </div>
  <figcaption>2026년 7월 18일 게시 · 제공된 캡처 시점의 표시값. 게시 계정과 개인 블로그 주소, 첨부 삽화는 비공개·권리 미확인 영역으로 제외했습니다. 날짜·본문과 하단 반응 행을 각각 발췌했습니다.</figcaption>
</figure>

개인사업을 진행하며 투비컨티뉴드에서 동그리오를 유료로 판매했습니다. 2026년 7월 19일부터 10월 10일까지 확인된 구매는 총 7건이며, 구매 포인트 합계는 21,500P, 정산 완료 금액은 19,170원입니다. 7월에는 2,500P로 3건, 이후에는 3,500P로 4건의 구매가 발생했습니다. 최초 출시 시점뿐 아니라 이후에도 유료 구매가 발생한 경험입니다. 제품을 만드는 데 필요한 기술뿐 아니라 사용자가 설치하고 업데이트할 수 있는 배포 과정까지 고려했습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  구매가 발생한 날짜별 판매 건수
 </strong>
 <dl class="study-metrics">
  <div>
   <dt>
    유료 구매
   </dt>
   <dd>
    7건
   </dd>
  </div>
  <div>
   <dt>
    구매 포인트
   </dt>
   <dd>
    21,500P
   </dd>
  </div>
  <div>
   <dt>
    정산 완료
   </dt>
   <dd>
    19,170원
   </dd>
  </div>
 </dl>
 <a aria-label="7월 19일 3건, 8월 30일 2건, 9월 12일과 10월 10일 각 1건 확대" href="../../media/sales.svg">
  <picture>
   <source media="(max-width: 600px)" srcset="../../media/sales-mobile.svg"/>
   <img alt="7월 19일 3건, 8월 30일 2건, 9월 12일과 10월 10일 각 1건" loading="lazy" src="../../media/sales.svg"/>
  </picture>
 </a>
 <figcaption>
  투비컨티뉴드 판매 기록 · 2026.12.10 확인. 가로축은 구매일 네 개를 같은 간격으로 나열합니다. 구매 건수와 정산액을 집계했으며, 고유 고객 수나 순이익은 산출하지 않았습니다.
 </figcaption>
</figure>

## 결과와 성장

소프트웨어를 만들어 보는 것에서 나아가 사용자가 직접 선택하고 구매할 수 있는 제품으로 제공하는 경험을 쌓았습니다. 기능의 개발 속도뿐 아니라 기존 제품의 유지, 사용자 편의, 배포와 판매의 관점도 함께 고려하게 되었습니다.

## 관련 자료

[투비컨티뉴드 판매 페이지](https://tobe.aladin.co.kr/n/642144) · [무료 배포 안내](https://srejis.tistory.com/2)
