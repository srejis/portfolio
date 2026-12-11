---
title: "Cascade-GAN 및 개인 AI 연구"
category: research
slug: ai-research
subtitle: "신경망의 구조와 학습·추론 방식에 대한 탐구"
status: "대학원 연구 과제 수행 · 개인 후속 연구"
summary: "대학원에서 Point-GCN 공동 연구에 참여하고 Cascade-GAN의 핵심 모델 구조를 고안해 제1저자 논문을 게재했으며, 이후 가변 구조 신경망과 공유 가중치 반복 추론을 개인 연구로 탐구했습니다."
strengthIds: ["technical-investigation","problem-structuring"]
evidence:
  - label: "개인 AI 연구 저장소"
    href: "https://github.com/srejis/ai_research"
relatedCases: ["backend/screen-translator","agents/review-coding"]
role: "Point-GCN 제4저자 · Cascade-GAN 제1저자"
outcome: "Cascade-GAN 제1저자 논문 게재. 32³ 비행기 FID 34.74 (비교 모델 68.11 · 39.47)."
cover: {"images": [{"file": "gan.png", "label": "입력 이미지에서 64³ 복셀까지"}], "thumbnail": "gan.png", "title": "입력 이미지에서 64³ 복셀까지", "caption": "비행기·의자·침대의 실제 복셀 복원 결과. Yu et al., Sensors 2024, Figure 6의 원문 그림 영역을 발췌했습니다.", "sources": [{"label": "Yu et al., Sensors 2024, Figure 6", "href": "https://doi.org/10.3390/s24030751"}, {"label": "출판사 PDF", "href": "https://mdpi-res.com/d_attachment/sensors/sensors-24-00751/article_deploy/sensors-24-00751-v2.pdf"}, {"label": "CC BY 4.0", "href": "https://creativecommons.org/licenses/by/4.0/"}]}
problem: "한 장의 이미지에서 더 높은 해상도의 3D 복셀을 어떻게 복원할 수 있을까요?"
contribution: "낮은 해상도의 생성 결과에서 출발해 복셀 해상도를 단계적으로 높이는 구조를 고안했습니다."
draft: false
---

**모델을 적용하는 것에서 나아가, 모델이 어떻게 학습하고 판단하는지를 연구합니다.**

대학원에서 AI 모델 연구 과제를 수행한 경험과 이후 개인적으로 진행한 신경망 관련 연구를 소개합니다. 개인 연구는 모델 성능의 우위를 입증한 학술 성과가 아니라, 제가 직접 제기한 연구 질문과 이를 검토한 과정입니다.

## 1. Point-GCN — 공동 연구에서 이론을 구현하고 검증하다

같은 연구실의 박사 선배로부터 기존 모델의 이론과 구조를 설명받고, 모델을 어떻게 변경할지 함께 논의했습니다. 기존 코드를 이해한 뒤 이론적 변경점을 직접 코드에 반영하고, 실험 코드를 작성하여 실제 실험을 진행했습니다.

이 연구는 불규칙한 3차원 포인트 클라우드를 그래프로 표현하고, GCN 및 keypoint attention을 활용해 객체를 검출하고 9자유도의 자세를 추정하는 방법을 다뤘습니다. [Graph Convolutional Network for 3D Object Pose Estimation in a Point Cloud](https://doi.org/10.3390/s22218166) (Sensors, 2022, 22, 8166, 2022-10-25 게재)의 제4저자로 참여했으며, 논문에 소프트웨어 개발·검증·연구 조사·시각화 기여가 명시되어 있습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  Point-GCN의 세 구성 요소
 </strong>
 <a aria-label="Point-GCN의 세 구성 요소 확대" href="../../media/gcn.png">
  <img alt="Point-GCN의 세 구성 요소" loading="lazy" src="../../media/gcn.png"/>
 </a>
 <figcaption>
  점군 그래프 구성, 객체 검출·자세 추정, 3D IoU·NMS.
  <a href="https://doi.org/10.3390/s22218166">
   Jung et al., Sensors 2022, Figure 1
  </a>
  ·
  <a href="https://mdpi-res.com/d_attachment/sensors/sensors-22-08166/article_deploy/sensors-22-08166-v2.pdf">
   출판사 PDF
  </a>
  ·
  <a href="https://creativecommons.org/licenses/by/4.0/">
   CC BY 4.0
  </a>
  · 원문 그림 영역 발췌.
 </figcaption>
</figure>

## 2. Cascade-GAN — 대학원 3D GAN 연구

대학원에서 3D GAN 관련 연구 과제를 수행하면서 Cascade-GAN 모델 구조의 핵심 아이디어를 직접 고안하고 모델 개발에 참여했습니다. 석사학위논문 「Cascade-GAN을 이용한 3D 객체 생성 시스템」(2023년 12월)과 제1저자로 참여한 학술지 논문 [A Variational Autoencoder Cascade Generative Adversarial Network for Scalable 3D Object Generation and Reconstruction](https://doi.org/10.3390/s24030751) (Sensors, 2024, 24, 751, 2024-01-24 게재)으로 연구 결과를 정리했습니다.

학술지 연구에서는 생성기·판별기의 복셀 해상도를 4³에서 64³까지 단계적으로 확대하고, VAE·Wasserstein loss·gradient penalty와 판별기 학습 방식의 변경을 결합했습니다. ShapeNet 비행기 클래스 32³ 비교에서 기존 3D-VAE-IWGAN 대비 FID 68.11→34.74, IoU 0.3329→0.4220을 보고했습니다(Table 3). 의자·침대의 FID 평균도 169.255→108.28로 보고되었습니다(Table 4). 모든 지표·해상도에서 우수한 것은 아니며, 실제 환경 일반화는 별도 문제입니다. 석사학위논문은 고해상도 복셀 변환과 DIB-R을 연결해 메쉬를 생성하는 시스템까지 연구한 별도 결과입니다. 두 논문의 비교 조건과 수치를 혼합하지 않습니다.

학술지의 저자 기여도에는 연구 개념, 방법론, 소프트웨어, 조사, 초고 작성, 검토·편집, 시각화 참여가 명시되어 있습니다. 공동 연구이며 검증 전체를 단독 수행했다는 뜻은 아닙니다.

기존 모델을 단순히 적용하는 데서 나아가 연구 문제에 맞는 새로운 모델 구조를 고민하고 실제 모델을 개발하는 경험을 쌓았습니다. 이후에도 신경망이 내부에서 어떻게 학습하고 새로운 기능을 획득할 수 있는지에 관심을 갖고 개인 연구를 진행해 왔습니다.



<figure class="evidence-figure">
 <strong class="figure-title">
  32³ 복셀에서의 FID 비교
 </strong>
 <a aria-label="32³ 복셀에서의 FID 비교 확대" href="../../media/fid.svg">
  <picture>
   <source media="(max-width: 600px)" srcset="../../media/fid-mobile.svg"/>
   <img alt="32³ 복셀에서의 FID 비교" loading="lazy" src="../../media/fid.svg"/>
  </picture>
 </a>
 <figcaption>
  ShapeNet · FID가 낮을수록 좋습니다. Sensors 2024, Table 3–4의 보고 수치로 재시각화했습니다.
 </figcaption>
</figure>
<details class="study-details">
 <summary>
  클래스별 FID 수치
 </summary>
 <table>
  <thead>
   <tr>
    <th scope="col">
     클래스
    </th>
    <th scope="col">
     3D-VAE-IWGAN
    </th>
    <th scope="col">
     ResNet VAE-WGAN
    </th>
    <th scope="col">
     VAE Cascade GAN
    </th>
   </tr>
  </thead>
  <tbody>
   <tr>
    <td>
     비행기
    </td>
    <td>
     68.11
    </td>
    <td>
     39.47
    </td>
    <td>
     34.74
    </td>
   </tr>
   <tr>
    <td>
     의자
    </td>
    <td>
     159.55
    </td>
    <td>
     137.00
    </td>
    <td>
     120.54
    </td>
   </tr>
   <tr>
    <td>
     침대
    </td>
    <td>
     178.96
    </td>
    <td>
     137.56
    </td>
    <td>
     96.02
    </td>
   </tr>
  </tbody>
 </table>
</details>

## 3. 개인 연구 — 가변 구조 신경망

### 연구 질문

**신경망이 이미 학습한 기능을 유지하면서 새로운 기능을 획득하도록 구조를 확장할 수 있을까?**

고정된 구조의 신경망이 학습 중 새로운 뉴런을 추가할 때 기존 파라미터의 학습 방향과 기능에 어떤 변화가 발생하는지 탐구했습니다.

### 실험과 문제 제기

기준 MLP 모델의 학습 상태를 저장하고, 뉴런을 추가한 경우와 추가하지 않은 경우를 비교하는 실험을 진행했습니다. 구조 변경 이후 기존 가중치의 업데이트 방향이 달라지는 현상이 보고되었습니다. 후속 실험은 동일 체크포인트와 AdamW 상태, 배치 순서를 통제하여 3 seed·4시점·12개 대응 분기쌍을 비교했습니다. 기존 가중치의 실제 업데이트 cosine이 사전 기준 0.99 미만으로 떨어진 경우가 36개 조합 중 35개에서 관측되었지만, 같은 시간 예산의 평균 성능 이득은 확인하지 못했습니다. 이는 실험 저장소의 보고 결과이며 구조 성장의 일반적 우월성을 뜻하지 않습니다.

저는 이 결과를 단순히 특정 뉴런의 역할이 바뀌었다는 의미로 해석해서는 안 된다고 보았습니다. 신경망은 여러 뉴런이 서로 영향을 주고받는 구조이기 때문에, 어느 한 지점의 가중치 변화는 다른 부분의 변화에서 비롯되었을 수도 있습니다.

이에 기존 기능의 보존과 신규 기능의 학습을 분리하는 방향을 다음 연구 질문으로 설정했습니다. 실제로 기능이 분리·보존되는 학습 방식은 아직 검증되지 않았습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  구조 성장 이후 기존 가중치의 업데이트 방향
 </strong>
 <a aria-label="구조 성장 이후 기존 가중치의 업데이트 방향 확대" href="../../media/growth.png">
  <img alt="구조 성장 이후 기존 가중치의 업데이트 방향" loading="lazy" src="../../media/growth-p25.png"/>
 </a>
 <figcaption>
  EXP003 원본의 P25(564스텝) · seed 123. 같은 시점에 fc1과 fc2의 업데이트 방향이 다르게 변한 두 패널을 발췌했습니다. <a href="../../media/growth.png">전체 12패널 확대</a>. 3개 seed 전체 결과에서 36개 조합 중 35개가 사전 기준 cosine 0.99 미만이었습니다. 뉴런의 기능 보존이나 동일 시간 예산의 성능 개선을 입증한 결과는 아닙니다.
 </figcaption>
</figure>

## 4. 개인 연구 — 공유 가중치 반복 추론

### 연구 질문

**동일한 계산을 여러 번 반복하면 모델의 판단을 점진적으로 개선할 수 있을까?**

같은 가중치를 가진 모델이 이전 계산 결과를 다시 입력받아 처리하는 순환형 구조를 제안했습니다. 반복 자체의 효과를 확인하기 위해 작은 MLP를 사용하고, 한 번의 계산과 여러 번의 반복 계산, 학습 시 감독하는 스텝의 차이를 비교하는 실험을 진행했습니다.

### 실험에서 얻은 질문

초기 패턴 복원 실험에서는 반복 횟수를 늘리는 것만으로 성능 우위를 확인하지 못했습니다. 일부 조건에서는 오류가 오히려 증가했습니다. 이후 미로 도달 가능성과 실제 경로 탐색으로 실험 범위를 확장했습니다. 입력 원본을 매 단계 보존한 반복 조건에서는 개선이 관측됐지만 단일 계산 기준선의 최종 성능을 넘지 못했습니다. 이후 Moving AI 원본에서 파생한 52,516개 단일 에이전트 경로 탐색 문제, 잠재 Attention 반복 구조 및 자율 종료 후보까지 검토했습니다. 저장소 보고에서는 미관찰 지도 일반화와 성능 유지형 계산 절약에 실패했으며 반복·과거 기록의 일관된 우월성이 입증되지 않았습니다.

이 결과를 모든 반복 추론 방식의 한계로 일반화하지 않고, 반복을 통해 얻을 수 있는 정보와 학습 목표를 어떻게 구성해야 하는지에 대한 후속 연구 문제로 남겼습니다.

<figure class="evidence-figure">
 <strong class="figure-title">
  반복 횟수와 미로 최종 도달 영역 IoU
 </strong>
 <a aria-label="반복 횟수와 미로 최종 도달 영역 IoU 확대" href="../../media/maze.svg">
  <picture>
   <source media="(max-width: 600px)" srcset="../../media/maze-mobile.svg"/>
   <img alt="반복 횟수와 미로 최종 도달 영역 IoU" loading="lazy" src="../../media/maze.svg"/>
  </picture>
 </a>
 <figcaption>
  EXP002 · 8×8 미로, 테스트 1,024개, 80 epoch, seed 42·123·2026의 평균과 표본 표준편차. 실선은 A의 정상 사용 기준값 0.93216이며, 점선 테두리의 A 8·32회는 학습 범위 밖 진단입니다.
 </figcaption>
</figure>
<details class="study-details">
 <summary>
  평균 ± 표준편차와 비교 조건
 </summary>
 <table>
  <thead>
   <tr>
    <th scope="col">
     방식
    </th>
    <th scope="col">
     1회
    </th>
    <th scope="col">
     8회
    </th>
    <th scope="col">
     32회
    </th>
   </tr>
  </thead>
  <tbody>
   <tr>
    <td>
     A 단일 학습
    </td>
    <td>
     0.93216 ± 0.00144
    </td>
    <td>
     0.51758 ± 0.00141
    </td>
    <td>
     0.51721 ± 0.00204
    </td>
   </tr>
   <tr>
    <td>
     B 전체 상태 재입력
    </td>
    <td>
     0.06927 ± 0.01606
    </td>
    <td>
     0.68439 ± 0.02136
    </td>
    <td>
     0.37283 ± 0.08562
    </td>
   </tr>
   <tr>
    <td>
     C 원본 입력 보존
    </td>
    <td>
     0.27783 ± 0.03577
    </td>
    <td>
     0.91402 ± 0.00728
    </td>
    <td>
     0.91688 ± 0.00970
    </td>
   </tr>
   <tr>
    <td>
     D 원본 입력 보존+중간 감독
    </td>
    <td>
     0.10763 ± 0.00036
    </td>
    <td>
     0.59910 ± 0.00407
    </td>
    <td>
     0.75317 ± 0.00463
    </td>
   </tr>
  </tbody>
 </table>
 <p>
  B와 C는 유효 출력 헤드가 다릅니다. D는 단계별 목표로 학습했습니다. 같은 optimizer step에서 8회 반복은 코어 호출도 8배이며 연산 효율 우위는 확인되지 않았습니다.
 </p>
</details>

## 연구를 이어가는 방향

가변 구조 연구와 반복 추론 연구는 각각 신경망의 구조적 확장과 계산의 반복이라는 서로 다른 질문을 다룹니다. 두 연구 모두 기존 기능과 새로운 계산이 어떻게 연결되는지를 이해하는 데 관심을 두고 있습니다.

현재는 가설을 정의하고 비교 조건을 설정해 관찰 결과를 해석하는 단계입니다. 연구의 결과가 예상과 다르더라도 그 이유를 새로운 질문으로 발전시키는 것을 중요하게 생각합니다.

## 관련 자료

[개인 AI 연구 저장소](https://github.com/srejis/ai_research)
