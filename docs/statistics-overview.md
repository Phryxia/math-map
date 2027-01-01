# 통계 개관

# 개요

통계(statistics)는 관측된 표본에서 그 표본을 만든 분포에 관한 진술을 끌어내는 분야다. 동전을 $100$ 번 던져 앞면이 $62$ 번 나왔을 때, 이 동전의 앞면 확률을 얼마로 볼지, 그 값을 얼마나 믿을지, 공정한 동전이라는 주장을 버려야 하는지가 이 꼴의 물음이다. 앞면 확률마다 결과의 분포를 적은 모형을 세우고, 관측된 $62$ 번이 각 모형에서 얼마나 그럴듯한지 비교해 답한다.

처음 읽는 사람은 [최대가능도 추정](maximum-likelihood.md)에서 시작한다.

# 지도

```mermaid
graph TD
  DV["미분"] --> ML["최대가능도 추정"]
  RV["확률변수"] --> ML
  ML --> EF["지수족"]
  BY["Bayes 정리"] --> BI["Bayes 추론"]
  RV --> BI
  ML --> HT["가설검정"]
  RV --> HT
  CLT["중심극한정리"] --> HT
  HT --> CI["신뢰구간"]
  CLT --> CI
  IP["내적 공간"] --> LR["선형회귀"]
  ML --> LR
  PCA["주성분 분석"] --> PPCA["확률적 PCA"]
  PPCA --> VAE["변분 오토인코더"]
```

# 갈래

처음 읽는 사람은 추정, 검정과 구간의 순서로 읽는다. 그 뒤는 세 방향으로 갈린다. 경험 분포와 재표본은 분포에 모수를 두지 않고 표본분포를 세우고, 회귀와 모형 선택은 설명변수를 둔 모형을 적합하고 비교하며, 잠재변수 모형은 관측되지 않는 변수를 둔 모형을 추정한다. 확률적 기반은 [확률론 개관](probability-overview.md)에, 우도비의 측도론적 정의는 [측도변환](change-of-measure.md)에 있다.

## 추정

먼저 읽을 것: [확률변수](random-variables.md)(확률 개관), [미분](derivative.md)(해석 개관), [Bayes 정리](bayes.md)(확률 개관), [KL divergence](kl-divergence.md)(정보이론 개관). 곁가지인 정보기하는 [내적 공간](inner-product-spaces.md)(선형대수 개관)과 [Riemann 계량](riemannian-metrics.md)(미분기하 개관)을 더 쓴다. 시작 문서: [최대가능도 추정](maximum-likelihood.md).

- [최대가능도 추정](maximum-likelihood.md): 가능도함수를 최대로 하는 모수, 점근 정규성과 Cramér–Rao 하한
- [M-추정량](m-estimators.md): 표본 손실의 합을 최소화하는 추정량, 샌드위치 분산의 점근 정규성, 영향 함수와 Huber 손실의 최소최대 성질
- [지수족](exponential-families.md): 자연모수와 로그분배함수로 적은 분포족, 충분통계량과 켤레 사전분포
  - [충분통계량](sufficient-statistics.md): 모수에 대한 정보를 잃지 않는 요약, 인수분해 정리, Rao–Blackwell 과 Lehmann–Scheffé 의 최소분산 불편추정, Basu 정리
- [Fisher 정보](fisher-information.md): 점수함수의 [공분산](covariance.md), 정보 등식과 Cramér–Rao 하한의 유도
  - [정보기하](information-geometry.md): 분포족을 다양체로 보는 Fisher–Rao 계량, 쌍대 접속과 자연 경사법
  - [Le Cam 인접성](contiguity.md): 한쪽 측도에서 확률이 0 으로 가는 사건이 다른 쪽에서도 0 으로 가는 측도열의 관계, 1/√n 이동과 고정 이동의 대비, Le Cam 의 첫째 보조정리, 로그 가능도비가 N(−σ²/2, σ²) 로 갈 때의 인접성, 극한분포의 이전. 측도론 개관의 Radon–Nikodym 정리를 먼저 읽는다
  - [국소 점근 정규성](local-asymptotic-normality.md): 참 모수에서 1/√n 떨어진 모형들이 정규분포 하나의 관측과 같아지는 성질, Hodges 추정량, 이차 평균 미분가능성, Le Cam 의 셋째 보조정리, Hájek 합성곱 정리와 국소 점근 최소최대 정리, 최대가능도 추정량의 효율성
- [Bayes 추론](bayesian-inference.md): 사전분포에서 사후분포로 가는 갱신, 사후예측분포와 최대사후추정
  - [Dirichlet 분포](dirichlet-distribution.md): 확률 벡터 위의 분포. 다항 관측의 켤레사전분포이고 감마 확률변수의 정규화로 표현된다
    - [Dirichlet 과정](dirichlet-process.md): 모든 유한 분할에서 Dirichlet 분포를 주는 무작위 확률측도, 켤레 갱신과 예측 규칙, 막대 꺾기 표현과 무리 수의 로그 증가
      - [계층적 Dirichlet 과정](hierarchical-dirichlet-process.md): 공통 Dirichlet 과정을 기준 분포로 삼아 묶음마다 같은 성분을 다른 비율로 쓰게 하는 사전분포, 중국집 체인과 막대 꺾기 표현, 로그보다 느리게 느는 성분 수, 주제 수를 정하지 않는 주제 모형과 HDP-HMM. 기계학습 개관의 잠재 Dirichlet 할당을 먼저 읽는다
      - [Indian 뷔페 과정](indian-buffet-process.md): 대상마다 특징 여러 개를 고르는 무한 열의 0-1 행렬, 손님이 요리를 m/i 확률로 담는 순차 정의, Beta(α/K,1) 유한 모형의 극한, Poisson(αH_N) 개의 특징과 베타 과정, 잠재 특징 모형
      - [Pitman–Yor 과정](pitman-yor-process.md): 탁자마다 할인 d 를 깎아 새 탁자에 주는 두 모수 중국집 과정, Beta(1−d, α+kd) 막대 꺾기, Ewens–Pitman 표본 공식, n^d 로 느는 탁자 수와 Zipf 꼬리, 언어 모형. 확률 개관의 Ewens 표본 공식을 먼저 읽는다
  - [Laplace 계승 규칙](rule-of-succession.md): 균등 사전분포 아래 다음 시행의 성공 확률 (s+1)/(n+2). 가산 평활, Krichevsky–Trofimov 추정량, 부호 길이의 후회
    - [Good–Turing 추정량](good-turing-estimator.md): 한 번 나온 종류의 수 n₁ 로 추정한 놓친 질량 n₁/N, 고친 셈 (r+1)n_{r+1}/n_r, 1/N 이하의 치우침, 단순 Good–Turing, Enigma 와 Katz 후퇴 평활
      - [Chao1 추정량](chao1-estimator.md): 한 번, 두 번 나온 종류의 수로 낸 종 수의 하한 S_obs+f₁²/(2f₂), Poisson 표집과 Cauchy–Schwarz 부등식으로 하는 하한의 증명, 종 풍부도와 어휘 크기
      - [희박화](rarefaction.md): 표본을 같은 크기로 줄였을 때 볼 종류 수의 기댓값, 초기하 확률로 쓴 희박화 곡선, 끝 기울기 f₁/N 과 표본 덮음률, 덮음률로 맞춘 비교. 확률 개관의 초기하분포를 먼저 읽는다
    - [Lincoln–Petersen 추정량](lincoln-petersen-estimator.md): 표시해 놓아준 개체의 재포획 비율로 낸 집단 크기 MC/R, 초기하 가능도의 최대점, 불편인 Chapman 추정량, 잡히는 확률이 다를 때의 과소 추정. 확률 개관의 초기하분포를 먼저 읽는다
      - [Schnabel 추정량](schnabel-estimator.md): 여러 번의 포획 기록을 모은 집단 크기 ΣC_tM_t/ΣR_t, 이항 근사 가능도에서 나오는 유도, 날마다의 Lincoln–Petersen 추정의 가중 평균, 직선 그림으로 하는 가정 점검
      - [Jolly–Seber 모형](jolly-seber-model.md): 개체가 죽고 들어오는 집단에서 여러 번의 포획 기록으로 낸 시점별 집단 크기와 생존율, 다시 잡히는 비율로 어림한 살아 있는 표시 개체 수 M = m + Rz/r, 추정할 수 없는 마지막 구간, Cormack–Jolly–Seber 가능도와 Seber 보정
  - [다중대체](multiple-imputation.md): 빈칸을 사후예측분포에서 여러 번 채운 자료 여러 벌, 완전 무작위·무작위·비무작위 결측, 무시가능성, Rubin 결합 규칙과 빠진 정보의 비율, 비무작위 결측의 민감도 분석
- [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md): 뽑힌 개체의 값을 포함확률로 나누어 더한 모집단 합계, 분포 가정 없는 불편성, Sen–Yates–Grundy 분산, 크기에 비례하는 표집, Hájek 추정량
  - [층화 표집](stratified-sampling.md): 층마다 따로 뽑은 표본 평균에 층 크기를 곱해 더한 합계, 층 안의 분산만 남는 분산 식, 비례 배분이 단순무작위표집보다 나은 만큼, 분산을 가장 작게 하는 Neyman 배분
    - [집락 표집](cluster-sampling.md): 개체 대신 무리를 뽑아 무리 안을 모두 조사한 합계, 무리 합계끼리의 차이만 남는 분산 식, 급내 상관 ρ 와 설계 효과 1+(L−1)ρ, 무리 안에서 다시 뽑는 이단 표집
      - [계통 표집](systematic-sampling.md): 무작위 시작점에서 일정 간격으로 뽑은 표본, 집락 하나를 뽑는 설계로 쓴 분산, 한 표본으로는 분산을 추정할 수 없음, 무작위 순서에서 단순무작위표집과 같음, 자기상관 모집단에서 층화보다 나은 Cochran 의 순서
  - [비 추정량](ratio-estimator.md): 합계를 아는 보조 변수에 대한 비로 낸 합계, Hartley–Ross 치우침 한계, 잔차 분산으로 쓴 선형화 분산, 상관이 변동계수 비의 절반을 넘을 때의 이득, 오차 분산이 x 에 비례하는 모형 아래의 최적성
    - [교정 추정량](calibration-estimator.md): 보조 변수 합계를 다시 내도록 가장 덜 고친 가중치, 카이제곱 거리의 해인 일반화 회귀 추정량, 비·회귀·사후층화·Hájek 추정량을 낳는 보조 변수, 거리와 무관한 점근 분산, 음수 가중치를 막는 raking 과 반복 비례 맞춤
    - [이중 표집](double-sampling.md): 큰 표본에서 싼 보조 변수를, 그 안의 작은 표본에서 비싼 관심 변수를 재는 설계, 보조 변수 합계를 어림값으로 바꾼 비·회귀 추정량, 두 단계로 나뉜 분산, 비용 아래의 표본 크기, Neyman 의 층화 이중 표집
  - [Hansen–Hurwitz 추정량](hansen-hurwitz-estimator.md): 크기에 비례하는 확률로 복원 추출해 값을 확률로 나눈 수의 평균, 공동 포함확률 없이 표본분산으로 내는 분산 추정, 비복원 설계와 견주기, 다단 표집의 최종 집락 분산 추정
- [Samuelson 부등식](samuelson-inequality.md): n 개의 값이 모두 평균에서 표준편차의 √(n−1) 배 안에 있다는 부등식, Cauchy–Schwarz 증명과 나머지 값이 같을 때의 등호, 값이 10 개 이하이면 z 점수가 3 을 넘지 않는 것, 실근 다항식의 근의 범위. 먼저 읽을 것: Cauchy–Schwarz 부등식(선형대수 개관)

## 검정과 구간

먼저 읽을 갈래: 추정. 먼저 읽을 것: [중심극한정리](central-limit-theorem.md), [반복로그 법칙](law-of-iterated-logarithm.md)(확률 개관). 시작 문서: [가설검정](hypothesis-testing.md).

- [카이제곱 분포](chi-squared-distribution.md): 독립 표준정규의 제곱합의 분포, 정규 표본의 표본분산과 Wilks 극한
  - [t 분포](t-distribution.md): 표준정규를 카이제곱의 제곱근으로 나눈 분포, 분산을 모르는 정규 표본의 평균과 두꺼운 꼬리
  - [F 분포](f-distribution.md): 자유도로 나눈 두 카이제곱의 비, 표본분산의 비와 회귀의 F 검정, 베타분포와 t 분포로 바꾸기
- [가설검정](hypothesis-testing.md): 귀무가설과 검정통계량, 제1종·제2종 오류, Neyman–Pearson 보조정리
  - [Bayes 인자](bayes-factors.md): 두 모형의 주변 가능도의 비, 사전 오즈를 사후 오즈로 바꾸는 배율, 복잡한 모형의 벌점과 BIC, Lindley 역설
  - [가능도비 검정](likelihood-ratio-test.md): 두 모수 집합 위의 최대 가능도의 비로 세우는 검정, Wilks 정리의 카이제곱 극한
  - [Pearson 카이제곱 검정](pearson-chi-squared-test.md): 범주별 횟수와 기대 횟수의 차이로 세우는 적합도 검정과 독립성 검정, 자유도 계산, 가능도비 통계량과 점근적으로 같다는 것
  - [Fisher 정확 검정](fisher-exact-test.md): 행과 열의 합을 고정한 2×2 표의 초기하 확률로 계산하는 p-값, 공통 비율의 소거와 보수성
  - [Wilcoxon 순위합 검정](wilcoxon-rank-sum-test.md): 두 집단을 합친 순위의 합으로 하는 검정, 분포 무관성과 Mann–Whitney U, Kruskal–Wallis 검정
  - [Wilcoxon 부호순위 검정](wilcoxon-signed-rank-test.md): 짝지은 차이의 절댓값 순위 가운데 양수 쪽의 합으로 하는 검정, 부호를 동전으로 정한 귀무분포, 양수인 Walsh 평균의 개수와 같다는 것, t 검정 대비 효율 3/π
    - [Hodges–Lehmann 추정량](hodges-lehmann-estimator.md): 두 집단의 모든 차이의 중앙값으로 하는 이동량 추정, 순위합 검정을 뒤집은 신뢰구간, 정규분포에서 효율 3/π 와 모든 분포에서 0.864 이상, Walsh 평균의 한 표본 추정량
  - [부호 검정](sign-test.md): 짝지은 차이 가운데 양수의 개수를 이항분포와 비교하는 검정, 대칭 가정 없는 중앙값의 신뢰구간, 효율 2/π, 결과가 달라진 쌍에 대한 McNemar 검정
  - [순열 검정](permutation-test.md): 집단 이름표를 바꿔 단 모든 배치에서 센 p-값, 교환가능성 아래 모든 표본 크기에서 정확하다는 것, 무작위 순열 판의 +1 보정, 날카로운 귀무가설, 분산이 다를 때의 표준화 통계량
    - [등각 예측](conformal-prediction.md): 보정 자료의 오차 가운데 새 오차의 순위로 정한 예측 구간, 교환가능성만으로 얻는 1−α 포함 보장과 1/(n+1) 상한, 조건부 보장의 불가능성, 한 점 뺀 모형의 jackknife+ 구간
      - [Mondrian 등각 예측](mondrian-conformal-prediction.md): 미리 정한 무리마다 따로 정한 구간 폭, 무리 안의 교환가능성으로 얻는 무리별 1−α 포함 보장, 작은 무리의 무한 폭, 부류별 보정, 겹치는 무리
      - [등각 위험 통제](conformal-risk-control.md): 놓친 정도를 재는 단조 손실의 기댓값을 α 이하로 맞추는 집합 크기, 새 자료의 손실 대신 최댓값을 넣은 평균, 포함 보장을 특수 경우로 담는 위험 보장과 하한, 단조가 아닌 손실의 Learn-then-Test
  - [가족별 오류율](family-wise-error-rate.md): 참인 귀무가설을 하나라도 잘못 기각할 확률, 강한 통제와 약한 통제, Bonferroni 절차와 Holm 절차, 닫힌 검정 원리, 독립일 때의 Šidák 보정
  - [거짓 발견률](false-discovery-rate.md): 여러 가설을 함께 검정할 때 기각한 것 가운데 잘못 기각한 것의 비율의 기댓값. Benjamini–Hochberg 절차와 의존하는 p-값
  - [최소최대 하한](minimax-lower-bounds.md): 추정을 가까운 분포들의 검정으로 바꿔 어떤 추정량도 넘지 못하는 최악 위험의 하한을 얻는 방법, Le Cam 의 두 점 방법, Fano 방법, Assouad 방법, 정규 평균의 1/√n 과 k/n
- [신뢰구간](confidence-intervals.md): 피벗량으로 세우는 구간, 피복확률, 검정을 뒤집어 구간을 얻는 쌍대성
  - [델타 방법](delta-method.md): 점근 정규 추정량에 미분가능한 함수를 씌운 값의 점근 분산, 로그 오즈와 오즈비의 구간, 분산 안정화 변환
- [순차확률비 검정](sequential-probability-ratio-test.md): 누적 우도비와 두 문턱, Wald 의 오류율 경계와 기대 표본 수
  - [누적합 검정](cusum.md): 분포가 바뀐 순간을 빨리 알아채려고 로그 가능도비를 더하되 0 아래로 내려가면 0 으로 되돌리는 통계량, 되풀이한 순차확률비 검정, 거짓 경보 평균 간격의 하한 eʰ, KL divergence 에 반비례하는 지연, Lorden 과 Moustakides 의 최적성
    - [Bayes 변화 탐지](bayesian-change-detection.md): 변화 시각에 기하 사전분포를 두고 변화가 일어났을 사후확률을 고치는 점화식, 사후확률 문턱 규칙이 최적이라는 Shiryaev 정리, Shiryaev–Roberts 통계량, 연속시간판과 Wonham 필터
- [군축차 설계](group-sequential-design.md): 중간분석 시점마다의 경계, 알파 소비 함수로 1 종 오류율을 통제하는 설계
- [신뢰열](confidence-sequences.md): 모든 표본 크기에서 동시에 모수를 포함하는 구간의 열. Ville 부등식과 혼합법, 반복로그 법칙이 주는 폭의 하한
  - [e-값](e-values.md): 귀무가설 아래 기댓값이 1 이하인 음이 아닌 통계량. 곱과 평균으로 합치고, p-값과 보정 함수로 바꾸며, 보편 추론과 e-BH 다중검정에 쓴다

## 경험 분포와 재표본

먼저 읽을 갈래: 추정. 먼저 읽을 것: [VC 차원](vc-dimension.md)(머신러닝 개관), [정칙 변동](regular-variation.md)(확률 개관), [Doob–Meyer 분해](doob-meyer-decomposition.md)(확률 개관). 시작 문서: [Glivenko–Cantelli 정리](glivenko-cantelli.md).

- [Glivenko–Cantelli 정리](glivenko-cantelli.md): 경험 분포함수가 참 분포함수로 균등수렴한다, Kolmogorov–Smirnov 거리와 Dvoretzky–Kiefer–Wolfowitz 부등식
  - [Kolmogorov–Smirnov 검정](kolmogorov-smirnov-test.md): 경험 분포함수와 가설 분포함수의 최대 차이로 세우는 적합도 검정, Kolmogorov 분포의 분위수와 이표본 판본
    - [이차 경험분포함수 통계량](quadratic-edf-statistics.md): 차이의 제곱을 가중 적분한 Cramér–von Mises 와 Anderson–Darling 통계량, Brown 다리의 Karhunen–Loève 전개로 얻는 극한분포
- [순위상관](rank-correlation.md): 값 대신 순위로 잰 단조 관계의 정도, Spearman 과 Kendall 의 두 계수, 단조 변환 불변성과 이상값 둔감성, 독립일 때의 분포와 검정, 코퓰라로 쓴 모집단 값. 확률 개관의 공분산을 먼저 읽는다
- [경험 과정](empirical-process.md): 함수족을 지표로 갖는 확률과정, Donsker 족과 덮개수, 사슬 묶기와 Dudley 적분
- [붓스트랩](bootstrap.md): 경험 분포에서 다시 표본을 뽑아 분포를 세우는 절차, Donsker 족에서 성립하는 타당성과 표본 최대값에서 깨지는 예
- [Jackknife](jackknife.md): 관측값을 하나씩 뺀 추정값으로 치우침과 분산을 추정하는 방법, 1/n 치우침의 제거, 표본평균에서 s²/n 과 같아지는 분산 추정, 표본 중위수에서 깨지는 예
- [영향함수](influence-function.md): 관측값 하나를 섞었을 때 추정값이 움직이는 비율, 평균의 x−μ 와 중앙값의 유계인 계단, von Mises 전개로 얻는 점근 분산, 총오차 민감도와 Hampel 의 최적성
- [Hill 추정량](hill-estimator.md): 가장 큰 k 개 값과 문턱의 로그 비 평균으로 꼬리 지수를 추정, 정확한 Pareto 표본의 감마분포, 일치성과 점근 정규성, Hill 그림과 높은 분위수의 외삽
- [재조정 범위 분석](rescaled-range.md): 누적 편차의 범위를 표준편차로 나눈 값이 토막 길이에 따라 자라는 지수로 Hurst 지수를 추정하는 방법, 독립 표본의 √n 과 유한 표본 치우침, 수정 R/S 통계량
  - [추세 제거 요동 분석](detrended-fluctuation-analysis.md): 누적 곡선을 토막마다 다항식으로 맞춘 뒤 남는 요동이 토막 길이에 따라 자라는 지수, 그 지수로 어림한 Hurst 지수, 다항식 추세 제거
- [Nelson–Aalen 추정량](nelson-aalen-estimator.md): 중도절단 자료에서 사망 시각마다 사망 수를 위험집합 크기로 나눠 더한 누적 위험률 추정, 계수과정의 보정항으로 얻는 martingale 과 분산 추정, 점근정규성
- [Kaplan–Meier 추정량](kaplan-meier-estimator.md): 사망 시각마다 그 시각을 넘길 비율을 곱한 생존함수 추정, 오른쪽으로 재분배, 비모수 최대가능도, Greenwood 공식과 martingale 표현
- [경쟁 위험](competing-risks.md): 여러 원인 가운데 하나로 끝나는 자료, 원인별 위험률과 누적 발생 함수, Aalen–Johansen 추정량, 다른 원인을 중도절단으로 다룬 Kaplan–Meier 값의 치우침
- [로그순위 검정](log-rank-test.md): 사망 시각마다 위험집합으로 구한 기대 사망 수와 실제 수의 차를 더한 두 집단 비교, 시각별 2×2 표의 초기하분포, martingale 표현, 가중 판본과 비례위험 아래의 검정력
- [Cox 비례위험 모형](cox-proportional-hazards.md): 기준 위험률은 그대로 두고 공변량이 곱하는 위험비만 추정하는 회귀, 부분가능도, 점수가 로그순위 통계량과 같다는 것, Breslow 추정량과 비례위험 가정의 확인
  - [Schoenfeld 잔차](schoenfeld-residuals.md): 사망 시각마다 사망자의 공변량에서 위험집합의 가중 평균을 뺀 잔차, 합과 조건부 평균이 0, 척도 잔차의 평균이 시간에 따른 계수를 따르는 것, Grambsch–Therneau 비례위험 검정
- [Weibull 분포](weibull-distribution.md): 위험률이 나이의 거듭제곱인 수명 분포, 지수분포의 거듭제곱 변환, 최솟값 안정성과 약한 고리 극한, Weibull 그림. 확률 개관의 극값 분포를 먼저 읽는다
- [가속 수명 모형](accelerated-failure-time.md): 공변량이 수명에 곱하는 시간비를 추정하는 모수 회귀, 극값·정규·로지스틱 오차와 Weibull·로그정규·로그로지스틱 수명, 중도절단 가능도, 비례위험이기도 한 유일한 경우인 Weibull 분포
- [취약성 모형](frailty-models.md): 관찰하지 않은 개인차를 위험에 곱한 Cox 모형, 살아남은 사람의 구성 변화로 줄어드는 집단 위험률, 감마 취약성과 위험비의 희석, 공유 취약성과 Clayton 모형, 조건부 평균에 의한 추정
- [Fine–Gray 모형](fine-gray-model.md): 다른 원인으로 사망한 사람을 위험 집합에 남긴 부분분포 위험률의 비례위험 회귀, 원인별 사망 확률에 대한 효과와 중도절단 무게
- [Bahadur 표현](bahadur-representation.md): 표본 분위수를 경험분포함수 한 점의 값의 일차식과 n^(−3/4) 차수의 나머지로 적는 식, 표본 분위수의 점근 정규성과 결합 분포, L 통계량과 분위수 회귀

## 회귀와 모형 선택

먼저 읽을 갈래: 추정. 먼저 읽을 것: 내적 공간(선형대수 개관), [Blackwell 접근 가능성 정리](blackwell-approachability.md)(최적화 개관). 시작 문서: [선형회귀](linear-regression.md).

- [선형회귀](linear-regression.md): 정규방정식과 사영으로 적은 최소제곱 추정, Gauss–Markov 정리
  - [재귀 최소제곱](recursive-least-squares.md): 관측이 하나 올 때마다 예측 오차와 이득으로 최소제곱 추정값을 고치는 계산, Sherman–Morrison 공식으로 보이는 일괄 최소제곱과 같은 결과, 초기값과 능형회귀, 망각 인자와 추적, 공분산 폭주
  - [등위 회귀](isotonic-regression.md): 자료에 가장 가까운 증가 수열, 이웃 위반 묶기 알고리즘과 앞부분 합의 최적성 조건, 누적합 도표의 볼록 하계
    - [Grenander 추정량](grenander-estimator.md): 감소하는 밀도의 최대가능도 추정, 경험분포함수의 가장 작은 오목 상계와 n^(1/3) 속도의 Chernoff 극한
  - [자본자산 가격결정 모형](capital-asset-pricing-model.md): 자산의 기대 초과수익이 시장 수익과 공분산을 시장 분산으로 나눈 베타에 비례한다는 모형, 접점 조건으로 하는 유도와 회귀 추정
  - [일반화선형모형](generalized-linear-models.md): 반응분포를 지수족으로 둔 회귀, 정준연결함수와 반복 가중최소제곱
    - [로지스틱 회귀](logistic-regression.md): 일차식을 로지스틱 함수에 넣은 이진 반응의 확률, 오즈비로 읽는 계수, 볼록한 교차 엔트로피 손실, 완전 분리와 정칙화, softmax 로 넓힌 다항 모형
    - [준가능도](quasi-likelihood.md): 분포 대신 평균과 분산함수만 정한 회귀, 준점수의 두 항등식, 산포모수의 Pearson 추정과 과대산포, 선형 추정방정식 가운데 최적성, 준 Poisson 과 준이항 회귀. 추정 갈래의 M-추정량을 먼저 읽는다
      - [일반화 추정방정식](generalized-estimating-equations.md): 한 대상을 여러 번 잰 자료의 주변 평균 모형, 작업 상관행렬, 대상 단위 잔차로 만든 샌드위치 분산, 작업 상관과 무관한 일치성, 주변 계수와 대상별 계수의 차이
    - [영과잉 모형](zero-inflated-models.md): 0 이 지나치게 많은 개수 자료를 구조적 영과 Poisson 쪽의 혼합으로 적은 분포, 평균보다 큰 분산, 숨은 지시변수로 하는 EM, 장애물 모형과 가능도 분리, 경계에 놓인 귀무가설의 검정
  - [Bradley–Terry 모형](bradley-terry-model.md): 둘씩 겨룬 승패로 힘 s 를 추정하는 모형, 기대 승수와 실제 승수의 일치, 강연결 조건과 Zermelo 반복, 로지스틱 회귀와 Elo 평점, 선호 학습의 보상 모형
    - [Plackett–Luce 모형](plackett-luce-model.md): 순위를 1 위부터 남은 대상 가운데 힘에 비례해 고르는 과정으로 본 순위 확률, Luce 선택 공리, Gumbel 효용 표현, MM 알고리즘과 Harville 공식
    - [Rasch 모형](rasch-model.md): 능력과 난이도의 차로 정답 확률을 정하는 모형, 총점의 충분성, 능력이 약분되는 조건부 가능도, 문항 사이의 Bradley–Terry 모형, 특수 객관성. 확률 개관의 로지스틱 분포를 먼저 읽는다
      - [문항 반응 이론](item-response-theory.md): 변별도와 추측 모수를 더한 정답 확률 곡선, 척도의 비결정성, 문항 정보 함수와 능력의 표준오차, 가중 점수의 충분성, 주변 최대가능도와 Bock–Aitkin 방법
  - [붕괴점](breakdown-point.md): 추정량을 한없이 보내려면 바꿔야 하는 표본의 비율, 평균의 1/n 과 중앙값의 1/2, 이동 동변 추정량의 상한, 회귀 M-추정량의 1/n 과 LMS 와 LTS 의 1/2
    - [절사평균](trimmed-mean.md): 크기순으로 놓은 자료의 양 끝을 같은 비율로 버린 평균, 점근 붕괴점 α 와 잘린 꼴의 영향함수, 정규분포의 효율 0.94(α=0.1), Bickel–Lehmann 하한 (1−2α)²
    - [최소 공분산 행렬식 추정량](minimum-covariance-determinant.md): 공분산행렬의 행렬식이 가장 작은 h 개 관측값의 평균과 공분산으로 정하는 다변량 위치와 산포, Mahalanobis 거리로 드러나는 이상치, 아핀 동변성, 붕괴점 ⌊(n−p+1)/2⌋/n, 정규분포의 배율, 행렬식을 줄이는 집중 단계와 FAST-MCD. 확률 개관의 공분산을 먼저 읽는다
    - [RANSAC](ransac.md): 모형을 정하는 최소 개수의 점을 무작위로 골라 맞추고 허용 오차 안의 점을 세어 고르는 맞춤, 필요한 시도 횟수 log(1−z)/log(1−wⁿ), MLESAC, PROSAC, LO-RANSAC 변형, 기본 행렬과 호모그래피 추정
  - [Theil–Sen 추정량](theil-sen-estimator.md): 모든 점 쌍의 기울기의 중앙값으로 하는 회귀 기울기, Kendall 타우를 0 으로 만드는 기울기, 붕괴점 0.293 과 반복 중앙값의 1/2
  - [Simpson 역설](simpson-paradox.md): 집단별 비교와 합친 비교의 순서가 뒤집히는 현상, 가중평균 꼴과 독립일 때의 불가능, 표준화와 뒷문 조정, 나누면 안 되는 매개 변수
    - [뒷문 기준](backdoor-criterion.md): 인과 그래프에서 치료로 들어오는 화살표로 시작하는 경로를 모두 막는 변수 집합, 개입과 절단 인수분해, 뒷문 조정 공식, 충돌자와 M 편향, 역확률 가중과 성향 점수, 앞문 기준
      - [성향 점수](propensity-score.md): 특성으로 계산한 치료 확률, 강한 무시가능성과 겹침, 균형 점수와 Rosenbaum–Rubin 정리, 역확률 가중 추정량의 불편성, 추정한 성향 점수의 효율, 이중 강건 추정과 짝짓기
        - [이중차분법](difference-in-differences.md): 처치 집단과 대조 집단의 전후 변화의 차이, 평행 추세 가정과 처치 집단의 평균 효과, 상호작용 항을 둔 회귀, 처치 전 추세의 점검, 처치 시점이 엇갈릴 때의 음의 가중치
    - [do 계산법](do-calculus.md): 개입 확률을 관찰 확률로 바꾸는 세 규칙, 수술한 그래프의 d 분리 조건, 앞문 공식의 유도, 완전성과 식별 불가능한 예
      - [c 성분](c-components.md): 측정하지 않은 공통 원인으로 이어진 변수 묶음, c 인수와 관찰 분포의 분해, 처치의 자식이 같은 묶음에 드는지로 정하는 Tian–Pearl 식별 조건, 일반 식별 알고리즘과 hedge
      - [전이 가능성](transportability.md): 한 모집단의 실험 효과를 다른 모집단으로 옮기는 조건, 선택 변수를 더한 선택 그래프, S 허용 집합과 재가중 공식, 매개 변수에서 생긴 차이, 옮길 수 없는 예와 완전성
    - [도구변수](instrumental-variables.md): 치료를 거쳐서만 결과에 영향을 주고 교란 요인과 무관한 변수, Wald 추정량과 두 단계 최소제곱, 약한 도구변수
      - [국소 평균 처리 효과](local-average-treatment-effect.md): 권유에 따라 치료 여부가 바뀌는 순응자의 평균 효과, 잠재 결과와 네 부류, 단조성 아래 Wald 추정량과 같다는 Imbens–Angrist 정리, 거스르는 사람이 있을 때의 어긋남, 순응자의 평균 결과
        - [한계 처리 효과](marginal-treatment-effect.md): 치료를 꺼리는 정도의 함수로 적은 효과, 성향 점수에 대한 평균 결과의 기울기로 얻는 국소 도구변수 공식, 여러 평균 효과를 한 함수의 가중 평균으로 적는 표현, 식별되는 범위
        - [회귀 불연속 설계](regression-discontinuity.md): 점수가 기준을 넘는 사람만 처치를 받는 규칙에서 기준 양쪽 극한의 차로 읽는 효과, 날카로운 설계와 흐린 설계, 연속성에 의한 식별, 기준 근방의 국소 평균 처리 효과, 국소 선형 추정과 띠폭
      - [Manski 경계](manski-bounds.md): 관찰하지 못한 잠재 결과를 0 과 1 로 채워 얻는 평균 처리 효과의 구간, 폭이 언제나 1 이라는 것, 단조 치료 반응과 단조 치료 선택으로 좁히기, 도구변수 경계와 Balke–Pearl 선형계획
        - [Balke–Pearl 경계](balke-pearl-bounds.md): 반응 유형의 비율을 미지수로 둔 선형계획으로 얻는 평균 처리 효과의 가장 좁은 구간, 여덟 식의 닫힌 꼴, 도구변수 부등식, 단조성의 검사
  - [분산분석](analysis-of-variance.md): 집단 사이 제곱합과 집단 안 제곱합의 분해, 귀무가설 아래 F 분포, 두 집단에서 t 검정과 같아지는 것
- [분위수 회귀](quantile-regression.md): 조건부 분위수를 일차식으로 추정하는 회귀, 확인 함수와 선형계획, 관측값 p 개를 지나는 해, 점근 정규성과 분위수 교차
- [기대 결손](expected-shortfall.md): 손실 분포의 위쪽 꼬리 평균, 위험가치의 부분가법성 실패와 정합 위험 측도, Rockafellar–Uryasev 공식, 유도 가능성
  - [정합 위험 측도](coherent-risk-measures.md): 단조성, 현금 불변성, 양의 동차성, 부분가법성을 만족하는 위험의 기준, 확률측도 집합 위의 최악 기댓값으로 쓰는 표현 정리, 볼록 위험 측도와 볼록 공액, 엔트로피 위험 측도, Kusuoka 표현
- [편향-분산 분해](bias-variance-decomposition.md): 평균제곱오차를 편향의 제곱과 분산으로 가르는 항등식
  - [James–Stein 추정량](james-stein-estimator.md): 세 개 이상의 정규 평균을 함께 줄여 추정하면 모든 모수에서 관측 자체보다 제곱오차가 작다
    - [Ledoit–Wolf 축소 추정](ledoit-wolf-shrinkage.md): 표본공분산을 단위행렬의 배수 쪽으로 줄이는 볼록결합, 자료에서 계산한 최적 비율과 신탁 추정량에 대한 일치성
    - [경험 Bayes](empirical-bayes.md): 사전분포를 관측 전체에서 추정해 쓰는 사후평균, 보험 사고 건수의 Robbins 공식, 정규 관측의 Tweedie 공식, 선택 편향의 보정과 점근 최적성
      - [선형 혼합모형](linear-mixed-models.md): 묶음마다 다른 수준을 임의효과로 둔 회귀, 급내 상관계수, 전체 평균 쪽으로 줄인 BLUP 와 Henderson 의 혼합모형 방정식, 능형 벌점으로 다시 쓰기, 분산성분의 제한 최대가능도
        - [일반화 선형 혼합모형](generalized-linear-mixed-models.md): 일반화선형모형의 선형예측자에 더한 묶음별 임의효과, 적분이 든 주변 가능도, 주변 계수의 감쇠, Laplace 근사와 적응 Gauss–Hermite 구적, 벌점 준가능도. 회귀 갈래의 일반화선형모형을 먼저 읽는다
    - [Stein 비편향 위험 추정](stein-unbiased-risk-estimate.md): 참값을 모르고 관측만으로 평균제곱오차를 불편추정하는 식, Stein 항등식에 의한 증명, 연성 문턱 처리의 문턱 선택, 선형 적합의 Mallows Cp 와 유효 자유도
  - [핵밀도추정](kernel-density-estimation.md): 표본점마다 넓이 1 인 봉우리를 세워 더한 밀도 추정, 띠폭과 핵, 편향 h²μ₂f″/2 와 분산 fR(K)/(nh), 최적 띠폭 n⁻¹ᐟ⁵ 과 오차 n⁻⁴ᐟ⁵, Silverman 규칙과 Epanechnikov 핵
    - [Nadaraya–Watson 추정량](nadaraya-watson-estimator.md): 가까운 관측의 반응을 핵으로 가중해 평균한 회귀함수 추정, 국소 상수 적합, 관측 밀도의 기울기가 만드는 편향 항과 경계 편향, 국소 선형 회귀, Attention 으로 다시 쓰기
    - [Lepski 방법](lepski-method.md): 띠폭이 다른 추정값들을 잡음 크기 안에서 일치하는지 비교해 편향을 모르고 띠폭을 고르는 규칙, 신탁 부등식, 한 점 추정의 로그 인자, 매끄러움의 차수에 대한 적응
- [정칙화](regularization.md): 잔차제곱합에 계수의 크기를 재는 벌점을 더하는 추정, 능형회귀와 라소의 축소와 희소성
- [교차검증](cross-validation.md): 적합에 쓰지 않은 조각으로 오차를 재는 절차, 선형 적합의 닫힌 꼴
- [정보 기준](information-criteria.md): 로그가능도에 모수 개수의 벌점을 더해 모형을 비교하는 양, 벌점의 크기에서 갈리는 두 기준
- [적정 점수 규칙](proper-scoring-rules.md): 참 분포를 그대로 예측할 때 기대 손실이 가장 작은 손실, 로그 점수와 Brier 점수, 볼록 함수와 Bregman 발산에 의한 표현, 로그 점수의 국소성
  - [보정된 예보](calibrated-forecasting.md): 예보값마다 실제 빈도가 예보값에 가까워지는 성질, 결정적 예보를 거스르는 결과열, 격자 위의 무작위 예보와 Foster–Vohra 정리, Brier 점수의 보정과 분해능 분해
- [일반화 Procrustes 분석](generalized-procrustes-analysis.md): 표지점 배치들의 위치, 크기, 회전을 맞추어 겹치고 평균 모양을 구하는 교대 반복, Procrustes 거리, 평면 모양 공간 CPᵐ⁻²

## 잠재변수 모형

먼저 읽을 갈래: 추정. 먼저 읽을 것: [주성분 분석](principal-component-analysis.md)(머신러닝 개관), [Jukes–Cantor 모형](jukes-cantor-model.md)(확률 개관). 시작 문서: [기댓값 최대화 알고리즘](em-algorithm.md).

- [기댓값 최대화 알고리즘](em-algorithm.md): 은닉변수 모형에서 가능도를 올리는 두 단계, 증거 하한과 가능도의 단조 증가
- [확률적 PCA](probabilistic-pca.md)(principal component analysis): 저차원 잠재변수를 둔 Gauss 모형, 잡음이 0 으로 갈 때 주성분 분석으로 돌아가는 성질
- [자기회귀 모형](autoregressive-models.md): 오늘 값을 지난 p 개 값의 일차결합과 백색잡음으로 놓는 시계열 모형, 정상성 조건, Yule–Walker 방정식, 편자기상관과 스펙트럼 밀도
- [벡터 자기회귀 모형](vector-autoregression.md): 여러 계열의 오늘 값을 모든 계열의 지난 값의 행렬 일차결합으로 놓는 모형, 충격 반응과 Granger 인과, 고윳값의 정상성 조건, [Stein 방정식](stein-equation.md)으로 구하는 공분산
- [ARMA 모형](arma-models.md): 지난 값의 일차결합에 지난 잡음의 일차결합을 더한 시계열 모형, 인과성과 가역성, 자기공분산의 모양으로 차수 고르기, 두 다항식의 비인 스펙트럼 밀도
  - [GARCH 모형](garch-models.md): 오늘의 분산을 어제의 수익률 제곱과 어제의 분산으로 정하는 수익률 모형, 정상성 조건 α + β < 1, 제곱 수익률의 ARMA(1,1) 꼴, 두꺼운 꼬리, 점화식으로 닫힌 가능도와 준최대가능도 추정
    - [EGARCH 모형](egarch-models.md): 로그 분산을 어제 충격의 크기와 부호로 움직이는 모형, 하락 충격이 분산을 더 키우는 비대칭, 양수 제약이 없는 모수, 정상성 조건 |β| < 1, 뉴스 충격 곡선과 GJR 모형
- [ARFIMA 모형](arfima-models.md): 차분 횟수 d 를 실수로 둔 시계열 모형, 이항급수로 펼친 분수 차분, 거듭제곱으로 줄어드는 자기상관과 장기 의존, H = d + 1/2
- [Whittle 추정량](whittle-estimator.md): 주기도와 모형의 스펙트럼 밀도를 진동수마다 맞추는 근사 가능도, [Toeplitz 행렬](toeplitz-matrices.md)의 Fourier 근사, 단기·장기 의존 아래의 점근 성질, O(n log n) 계산
- [국소 Whittle 추정량](local-whittle-estimator.md): 원점 근처 진동수 m 개의 주기도로만 장기 의존 d 를 추정하는 방법, G 를 지운 목적함수, 띠너비와 √m 수렴, 극한분산 1/4
- [Geweke–Porter-Hudak 추정량](geweke-porter-hudak-estimator.md): 낮은 진동수의 로그 주기도를 로그 진동수에 회귀한 기울기로 d 를 추정하는 방법, 지수분포 오차의 로그, 극한분산 π²/24
- [ARIMA 모형](arima-models.md): d 번 차분한 계열이 ARMA 모형을 따르는 모형, 단위근과 무작위 걷기, 커지는 예측구간, 지수평활로 다시 쓰기, Dickey–Fuller 검정
  - [Dickey–Fuller 검정](dickey-fuller-test.md): 단위근을 귀무가설로 하는 회귀 기울기의 τ 검정, 무작위 걷기에서 기울기가 음수로 나올 확률 0.68, 상수항과 추세에 따른 세 회귀식과 기각값, Brown 운동 범함수인 극한분포, 증강 회귀와 Said–Dickey 정리, 낮은 검정력과 KPSS 검정
    - [KPSS 검정](kpss-test.md): 정상성을 귀무가설로 두고 잔차 부분합의 제곱합을 장기분산으로 나눈 통계량, 무작위 걷기 성분의 분산이 0 이라는 Lagrange 승수 검정, Brown 다리 적분인 극한분포와 기각값, Bartlett 무게의 장기분산 추정, Dickey–Fuller 검정과 함께 쓰는 네 조합. Brown 다리(확률 개관)를 먼저 읽는다
- [공적분](cointegration.md): 각각 떠도는 계열의 일차결합이 정상인 관계, 공적분 벡터와 오차 수정 모형, Granger 표현 정리, 허위 회귀, Engle–Granger 방법과 Johansen 검정
  - [Johansen 검정](johansen-test.md): 공적분 관계의 수를 정하는 가능도비 검정, 축소 계수 회귀와 정준상관 제곱인 고윳값, 대각합 통계량과 최대 고윳값 통계량, Brown 운동 범함수인 극한분포와 결정적 항, 작은 계수부터 올라가는 순차 검정. 가능도비 검정을 먼저 읽는다
- [Kalman 필터](kalman-filter.md): 선형 Gauss 상태공간 모형의 순차 추정, Kalman 이득과 정보 형식
  - [ARMA 모형의 상태공간 표현](arma-state-space.md): ARMA 모형을 상태 벡터의 한 걸음 전이로 다시 쓴 꼴, 예측오차 분해로 얻는 정확한 가능도, Stein 방정식의 초기 공분산, 결측값 처리
  - [Rauch–Tung–Striebel 평활기](rauch-tung-striebel-smoother.md): 관측을 다 받은 뒤 마지막 시점에서 거슬러 가며 각 시점의 추정을 고치는 후향 재귀, 평활 이득
  - [입자 필터](particle-filter.md): 분포를 무게가 있는 표본점으로 나타내고 예측, 무게, 재표집을 되풀이하는 필터, 유효 표본 크기와 차원에 따른 입자 수
    - [입자 MCMC](particle-mcmc.md): 입자 필터의 가능도 추정값을 수락확률에 넣은 Metropolis–Hastings, 불편 추정량이 보장하는 정확한 사후분포와 입자 수의 선택
    - [SMC 표본기](smc-samplers.md): 쉬운 분포에서 목표분포로 옮겨 가는 분포열을 무게, 재표집, MCMC 이동으로 따라가는 표본추출, 주변 가능도의 불편 추정과 온도 계획
    - [확률적 변동성 모형](stochastic-volatility.md): 로그 분산을 자기회귀로 움직이는 숨은 상태로 둔 수익률 모형, 제곱 수익률의 상관과 두꺼운 꼬리, 입자 필터로 하는 가능도 추정
  - [앙상블 Kalman 필터](ensemble-kalman-filter.md): 모형을 여러 번 돌린 표본 공분산으로 이득을 계산하는 고차원 필터, 관측 섭동과 공분산 국소화
  - [Kalman–Bucy 필터](kalman-bucy-filter.md): 연속 관측에서 오차 공분산의 Riccati 미분방정식과 이득 PHᵀR⁻¹ 로 상태를 추정하는 연속시간 필터, [대수 Riccati 방정식](algebraic-riccati-equation.md)의 정상 상태와 Wiener 필터
  - [이동 구간 추정](moving-horizon-estimation.md): 최근 N 걸음의 측정값으로 궤적을 최소제곱으로 다시 맞추는 추정, 상태 조건을 넣은 이차 계획, 도착 비용, 조건이 없을 때 Kalman 필터와 같아지는 것
- [확장 Kalman 필터](extended-kalman-filter.md): 비선형 전이와 관측을 현재 추정값에서 편미분을 늘어놓은 행렬로 선형화해 같은 공식을 쓰는 필터, 반복 갱신과 Gauss–Newton 법
  - [무향 Kalman 필터](unscented-kalman-filter.md): 평균과 공분산이 같은 시그마 점의 함수값으로 비선형 변환의 모멘트를 근사하는 필터, 3 차까지 맞는 평균
- [은닉 Markov 모형](hidden-markov-model.md): 유한 상태 뒤에 숨은 열의 추정, 전향 후향 재귀와 Viterbi 복호
- [이웃 결합법](neighbor-joining.md): 거리표에서 (n-2)d(i,j)-Rᵢ-Rⱼ 가 가장 작은 쌍을 묶어 계통수를 세우는 절차, 가법 거리의 복원과 네 점 조건, 오차 안정성
- [UPGMA](upgma.md)(unweighted pair group method with arithmetic mean): 가장 가까운 두 무리를 묶고 거리를 평균으로 다시 계산해 세우는 뿌리 있는 계통수, 초거리의 복원과 분자 시계 가정
- [Felsenstein 가지치기 알고리즘](felsenstein-pruning-algorithm.md): 계통수의 잎에 놓인 서열의 가능도를 조상 염기에 대한 합으로 구하며 잎에서 뿌리로 올라가는 재귀, 서열 위치당 O(s²n) 계산과 도르래 원리
- [최대 절약법](maximum-parsimony.md): 염기 변화 수가 가장 적은 계통수의 선택, 집합의 교집합과 합집합으로 점수를 세는 Fitch 알고리즘, 나무 찾기의 NP 난해성과 Felsenstein 영역의 비일치성

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [최대가능도 추정](maximum-likelihood.md)
- [Bayes 추론](bayesian-inference.md)
- [확률적 PCA](probabilistic-pca.md)

#statistics #probability #machine_learning #overview
