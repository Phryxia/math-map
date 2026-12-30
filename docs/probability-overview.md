# 확률론 개관

# 개요

확률론(probability theory)은 우연에 맡긴 결과가 따르는 규칙을 다루는 분야다. 동전을 $10$ 번 던지면 앞면이 $3$ 번 나올 수도 $8$ 번 나올 수도 있지만, $10000$ 번 던지면 앞면의 비율은 약 95% 의 확률로 $0.49$ 와 $0.51$ 사이에 있다. 각 결과에 확률을 주는 모형을 세우고, 많은 시행을 모았을 때 합과 평균이 어디로 모이고 얼마나 흩어지는지를 그 모형에서 계산한다.

처음 읽는 사람은 [유한 확률 공간](probability.md)에서 시작한다. 측도론적 기반은 [측도론 개관](measure-theory-overview.md)에, 추론 쪽은 [통계 개관](statistics-overview.md)에 있다.

# 지도

```mermaid
graph TD
  FN["함수"] --> PR["유한 확률 공간"]
  PR --> BY["Bayes 정리"]
  PR --> RV["확률변수"]
  LI["Lebesgue 적분"] --> RV
  PM["상측도"] --> WC["약수렴"]
  RV --> LLN["큰 수의 법칙"]
  LLN --> CLT["중심극한정리"]
  WC --> CLT
  WC --> CF["특성함수"]
  RV --> CF
  LLN --> CI["집중부등식"]
  RV --> CE["조건부 기댓값"]
  CE --> MG["Martingale"]
  RV --> MC["Markov 연쇄"]
  MC --> RW["무작위 걷기"]
  MC --> PP["Poisson 과정"]
  RV --> PD["Poisson 분포"] --> PP
  MG --> BM["Brown 운동"]
  CLT --> BM
  BM --> IT["Itô 적분"]
  IT --> SDE["확률미분방정식"]
  IT --> GS["Girsanov 정리"]
  SDE --> FK["Feynman–Kac 공식"]
  GS --> FK
  CLT --> WS["Wigner 반원법칙"]
  WS --> MP["Marchenko–Pastur 법칙"]
  WS --> TW["Tracy–Widom 분포"]
  RV --> DPP["결정점과정"]
  DPP --> TW
  CF --> GP["Gauss 과정"]
  CE --> GP
  GP --> BM
```

# 갈래

처음 읽는 사람은 확률 공간과 확률변수, 극한정리의 순서로 읽는다. 그 뒤는 네 방향으로 갈린다. 편차와 Gauss 구조는 유한 표본에서 벗어날 확률을 재고, 조건부 구조와 이산시간 확률과정은 정보가 늘어나는 열을 다루고, 연속시간 확률과정은 Brown 운동 위의 미적분을 세우고, 무작위 행렬과 점과정은 고윳값의 극한 분포를 다룬다.

## 확률 공간과 확률변수

먼저 읽을 것: [함수](functions.md)(기초 개관), [Cauchy–Schwarz 부등식](cauchy-schwarz.md)(선형대수 개관). 시작 문서: [유한 확률 공간](probability.md).

- [유한 확률 공간](probability.md): 표본공간, 사건, 확률측도
  - [Bayes 정리](bayes.md): 조건부확률의 역전
    - [Monty Hall 문제](monty-hall-problem.md): 진행자가 염소 문을 연 뒤 바꾸면 2/3 로 이기는 문제, 진행자의 선호 q 와 승률 1/(1+q), 모르고 연 경우의 1/2, 문이 n 개인 경우
    - [Bertrand 상자 역설](bertrand-box-paradox.md): 금화를 꺼낸 상자의 다른 동전도 금화일 확률 2/3, 동전을 하나씩 세는 방법과 1/2 이 모순을 낳는 까닭, 관찰 규칙에 따라 바뀌는 답
    - [두 봉투 문제](two-envelope-problem.md): 두 배가 든 봉투로 바꾸면 5/4 배를 얻는다는 논증의 오류, 반반 가정의 불가능, 기댓값이 무한인 분포의 11/10 배와 무작위 문턱 전략
    - [잠자는 숲속의 공주 문제](sleeping-beauty-problem.md): 앞면이면 한 번, 뒷면이면 두 번 기억 없이 깨어나는 사람이 앞면에 둘 믿음, 깨어남마다 세는 1/3 과 던지기마다 세는 1/2, 월요일이라고 들은 뒤의 1/2 과 2/3, 깨어날 때마다 치르는 내기의 손익 분기 1/3
  - [Dutch book 정리](dutch-book-theorem.md): 사건마다 매긴 내기 값으로 반드시 잃는 내기 묶음이 없는 것과 그 값이 확률분포에서 오는 것의 동치, Farkas 논법, 조건부 값과 엄격한 정합성, 유한 가법성
    - [시점 간 Dutch book 정리](diachronic-dutch-book.md): 미리 밝힌 갱신 규칙이 조건화가 아니면 오늘과 내일의 거래로 반드시 잃게 하는 구성, 손실 P(E)(q−r), 조건화의 정합성과 반영 원리
  - [생일 문제](birthday-problem.md): 무작위로 뽑은 값이 처음 겹치는 시점, 약 √N 번에서 충돌 확률이 절반을 넘는 계산과 해시 충돌
  - [100 죄수 문제](hundred-prisoners-problem.md): 죄수 100 명이 저마다 서랍 100 개 가운데 50 개만 열어 자기 번호를 찾아야 모두 사는 놀이, 서랍에서 나온 번호의 서랍을 차례로 열면 서랍 배치를 순열로 볼 때 가장 긴 순환의 길이로 성패가 정해지는 까닭, 100 명일 때 약 31% 인 성공 확률과 죄수 수를 늘리면 다가가는 값 1 − log 2, 한 사람이 서랍 둘의 내용을 맞바꾸면 모두 사는 이유. 대칭군(추상대수 개관)을 먼저 읽는다
  - [투표 정리](ballot-theorem.md): 개표 내내 앞설 확률 (a − b)/(a + b), 반사 원리와 무작위 걷기의 도달 시간 정리
  - [비추이적 주사위](nontransitive-dice.md): A 가 B 를, B 가 C 를, C 가 A 를 이기는 주사위, 마방진의 세 행과 5/9, Efron 의 네 주사위와 2/3, 순환 승률의 상한과 Condorcet 역설
  - [Radically elementary 확률론](radically-elementary-probability.md): 초유한 크기의 유한 확률공간 위에서 측도 없이 세운 Brown 운동과 확률적분
- [확률변수](random-variables.md): 가측함수로서의 확률변수와 적분으로서의 기댓값
  - [Jensen 부등식](jensen-inequality.md): 평균을 먼저 낼 때와 나중에 낼 때의 대소, 지지선 증명과 등호 조건
  - [적률생성함수](moment-generating-function.md): 지수함수의 기댓값으로 적률을 모은 함수, 독립 합의 곱 분해, 유일성과 연속성, 누적생성함수의 볼록성
  - [분위수](quantiles.md): 누적분포함수가 비율 p 이상이 되는 가장 작은 값, 주사위의 계단 분위 함수, 중앙값과 사분위수, 분포함수와의 동치, 기댓값의 분위 적분, 증가 변환과의 교환, 절대오차와 비대칭 손실의 최소점
- [이항분포](binomial-distribution.md): 독립 시행의 성공 횟수, 최빈값과 Chernoff 꼬리, Poisson 과 정규분포로의 두 극한
  - [기하분포](geometric-distribution.md): 첫 성공까지의 시행 횟수, 무기억성과 지수분포로의 극한, 음이항분포
    - [쿠폰 수집가 문제](coupon-collector.md): n 종류를 모두 모으는 데 걸리는 평균 n Hₙ 번의 뽑기, 꼬리 확률과 Gumbel 극한
  - [다항분포](multinomial-distribution.md): 결과가 여러 가지인 독립 시행의 결과별 횟수, 음의 공분산과 Poisson 표현, Pearson 카이제곱 통계량의 극한
  - [초기하분포](hypergeometric-distribution.md): 되돌려 넣지 않고 뽑을 때 표시된 것의 개수, 유한 모집단 수정과 이항분포 근사
  - [Banach 성냥갑 문제](banach-matchbox-problem.md): 두 갑 가운데 하나가 비었음을 알 때 다른 갑에 남은 성냥 수의 분포, 빈 갑을 N + 1 번째 고르는 순간으로 세는 이항계수와 음이항분포, 0 과 1 의 확률이 같은 까닭
- [Poisson 분포](poisson-distribution.md): 희귀 사건의 개수 분포, 이항분포의 극한과 Le Cam 오차 한계
- [확률밀도](probability-density.md): 분포를 기준측도로 적분해 쓴 함수와 밀도가 없는 분포
  - [균등분포](uniform-distribution.md): 범위 안의 값이 똑같이 나오기 쉬운 분포, 역변환 표본추출과 확률 적분 변환, 순서통계량
    - [Buffon 의 바늘 문제](buffons-needle.md): 평행선 위에 던진 바늘이 선과 만날 확률 2ℓ/(πd), 긴 바늘과 격자, 곡선의 교차 횟수 기댓값과 Barbier 정리
    - [Bertrand 역설](bertrand-paradox.md): 무작위 현이 고르는 방법에 따라 1/3, 1/2, 1/4 의 확률을 주는 예, 직선의 불변 측도와 Jaynes 의 해법
    - [코퓰라](copulas.md): 주변분포가 균등분포인 결합분포로 적은 의존 구조, Sklar 정리, Fréchet–Hoeffding 경계, 순위로 정한 상관, Gauss 와 Clayton 코퓰라, 꼬리 의존
  - [Cauchy 분포](cauchy-distribution.md): 평균이 없는 두꺼운 꼬리의 분포, 표본평균이 같은 분포를 따르는 성질과 정규분포의 비
  - [로지스틱 분포](logistic-distribution.md): 분포함수가 S 자 곡선 1/(1+e⁻ˣ) 인 분포, 로그 오즈, 분산 π²/3, 정규분포와의 비교, Gumbel 분포의 차, 로그로지스틱 분포
- [지수분포](exponential-distribution.md): 지난 시간이 앞으로의 확률을 바꾸지 않는 대기시간, 최솟값과 합의 분포
  - [감마분포](gamma-distribution.md): 지수 대기시간 여러 개의 합, 합의 가법성과 비의 베타분포
    - [베타분포](beta-distribution.md): 모르는 확률에 대한 분포, 이항 관측의 켤레 사전분포와 균등분포의 순서통계량
  - [Pareto 분포](pareto-distribution.md): 문턱의 두 배를 넘을 확률이 문턱과 무관한 거듭제곱 꼬리 분포, 로그가 지수분포를 따르는 것, 문턱 위의 분포, 꼬리 지수와 적률, 상위 비율의 몫과 80/20, 최댓값과 꼬리 지수의 추정
    - [Zipf 법칙](zipf-law.md): n 번째로 큰 값이 n 에 반비례한다는 경험 법칙, 일반화 조화수로 정규화한 Zipf 분포, Pareto 표본의 크기를 순위의 함수로 다시 써서 지수 s = 1/α 를 얻는 계산, 이 순위 법칙이 어디서 생기는지 설명하는 선호 연결 모형과 글자를 무작위로 쳐서 만든 글
- [순서통계량](order-statistics.md): 표본을 늘어놓은 k 번째 값의 분포, 역변환에 의한 환원, 지수 간격, 표본 분위수의 정규 극한과 최댓값의 Gumbel 극한
  - [극값 분포](extreme-value-distributions.md): 최댓값의 극한으로 나오는 Gumbel, Fréchet, Weibull 세 꼴, 최대 안정성과 Poisson 근사, 끌림 영역
    - [일반화 Pareto 분포](generalized-pareto-distribution.md): 높은 문턱을 넘은 양의 극한분포, 문턱 안정성과 일차 평균 초과량, Pickands–Balkema–de Haan 정리와 문턱 초과 방법
    - [Weibull 분포](weibull-distribution.md): 위험률이 나이의 거듭제곱인 수명 분포, 지수분포의 거듭제곱 변환, 최솟값 안정성과 약한 고리 극한, 최솟값의 Gumbel 분포인 로그
- [공분산](covariance.md): 두 확률변수가 함께 벗어나는 정도, 상관계수와 Cauchy–Schwarz, 공분산행렬, 최적 선형 예측
  - [정규분포](normal-distribution.md): 평균과 분산으로 정해지는 종 모양 분포, 다변량 정규분포의 선형변환과 조건부분포, 꼬리와 최대 엔트로피
    - [로그정규분포](lognormal-distribution.md): 로그가 정규분포를 따르는 양수의 분포, 곱의 극한과 적률로 정해지지 않는 예
    - [Rayleigh 분포](rayleigh-distribution.md): 독립 정규 오차 두 개로 정한 점의 원점까지 거리, 극좌표 계산, 거리의 제곱과 균등한 방향, Box–Muller 변환, 무작위 위상 진동의 합
    - [Hermite 다항식](hermite-polynomials.md): 정규분포의 밀도를 가중치로 직교하는 다항식, 표준정규 변수의 다항식의 평균과 분산을 계수로 읽는 전개, 노름 n!, 점화식과 미분, 생성함수, Ornstein–Uhlenbeck 생성작용소의 고유함수. 해석 개관의 직교다항식을 먼저 읽는다
- [조건부 기댓값](conditional-expectation.md): 부분 $\sigma$ 대수 위로의 사영
  - [Borel–Kolmogorov 역설](borel-kolmogorov-paradox.md): 구 위의 균등한 점을 적도와 자오선에 조건화하면 분포가 달라지는 예, 변수에 대한 조건부 분포와 근방의 극한
- [Kolmogorov 확장정리](kolmogorov-extension.md): 정합적 유한차원 분포족에서 확률과정을 세우는 정리

## 극한정리

먼저 읽을 갈래: 확률 공간과 확률변수. 먼저 읽을 것: [Fourier 변환](fourier-transform.md)(해석 개관), [Dynkin 계](dynkin-system.md)(측도론 개관), [Weierstrass 인수분해 정리](weierstrass-factorization.md)(복소해석 개관), [Stone–Weierstrass 정리](stone-weierstrass.md)(해석 개관), [Riesz–Markov–Kakutani 표현 정리](riesz-markov-kakutani.md)(측도론 개관), [기대효용](expected-utility.md)(최적화 개관). 시작 문서: [약수렴](weak-convergence.md).

- [약수렴](weak-convergence.md): 분포의 수렴과 tightness
  - [전변동거리](total-variation-distance.md): 사건 확률의 최대 차, 결합 표현과 Pinsker 부등식
  - [결합](coupling.md): 두 분포를 주변분포로 갖는 쌍, 불일치 확률의 최솟값이 전변동거리
    - [확률 지배](stochastic-dominance.md): 모든 증가함수나 모든 증가 오목함수의 기댓값으로 두 분포를 비교하는 순서, 분포함수와 그 적분의 부등식, Hadar–Russell 정리, 평균 보존 확산으로 적는 Rothschild–Stiglitz 정리
  - [Skorokhod 표현정리](skorokhod-representation.md): 분포 수렴을 거의 확실한 수렴으로 실현하는 결합
- [특성함수](characteristic-functions.md): Fourier 변환으로 분포 수렴을 판정
- [Hausdorff 적률 문제](hausdorff-moment-problem.md): 구간 위 분포가 적률로 하나로 정해진다는 것과 적률 수열이 완전 단조 수열이라는 판정
  - [Hamburger 적률 문제](hamburger-moment-problem.md): 실수 위 분포의 적률 수열을 [Hankel 행렬](hankel-matrices.md)의 양의 준정부호성으로 판정, Carleman 조건과 로그정규분포의 비결정성
  - [Cramér 분해 정리](cramer-decomposition.md): 정규분포를 독립 합으로 나누면 각 조각이 정규분포라는 정리, Hadamard 인수분해와 Raikov 정리
- [Borel–Cantelli 보조정리](borel-cantelli.md): 사건열의 상극한을 확률의 합으로 판정하는 두 보조정리
- [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md): 독립열의 꼬리사건의 확률이 0 이나 1 이라는 정리, 꼬리 가측 확률변수, Hewitt–Savage 0-1 법칙
- [확률변수의 수렴](convergence-of-random-variables.md): 거의 확실한 수렴, 확률수렴, Lᵖ 수렴, 분포수렴의 함의와 반례, 부분열 정리, Slutsky 정리
  - [Kolmogorov 세 급수 정리](kolmogorov-three-series.md): 독립 확률변수 급수가 거의 확실히 수렴하는 조건, Kolmogorov 최대 부등식
- [큰 수의 법칙](law-of-large-numbers.md): 표본평균이 기댓값으로
  - [중요도 표집](importance-sampling.md): 다른 분포에서 뽑은 표본에 밀도비를 곱해 기댓값을 추정하는 방법, 최적 제안분포와 꼬리 조건, 유효 표본 크기
  - [St. Petersburg 역설](st-petersburg-paradox.md): 기댓값이 무한대인 동전 게임, Bernoulli 의 로그 효용과 확실한 금액 4, 자금 한도의 m + 1, 합이 n log₂ n 으로 자라는 Feller 의 법칙
  - [Benford 법칙](benford-law.md): 첫 자리 숫자가 d 일 비율 log(1+1/d), 상용로그 소수부의 등분포, 척도 불변성과 독립 곱의 극한
- [중심극한정리](central-limit-theorem.md): 요동의 정규분포 근사
  - [Stein 방법](stein-method.md): 정규분포의 특징 항등식을 얼마나 어기는지로 분포 거리를 누르는 방법, 독립이 없는 합의 수렴 속도
- [안정 분포](stable-distributions.md): 독립 복사본 n 개의 합이 하나를 n 의 1/α 제곱 배 한 것과 같은 분포족, 거듭제곱 꼬리와 일반화 중심극한정리
  - [정칙 변동](regular-variation.md): 함숫값의 비가 거듭제곱으로 가는 함수, 천천히 변하는 인수의 표현 정리, Karamata 정리와 [Tauber 정리](tauberian-theorems.md), 극값과 안정 분포의 끌림 영역

## 편차와 Gauss 구조

먼저 읽을 갈래: 극한정리. 먼저 읽을 것: [고윳값](eigenvalues.md)(선형대수 개관), [KL divergence](kl-divergence.md)(정보이론 개관), [볼록 공액](convex-conjugate.md)(최적화 개관), [Poincaré 부등식](poincare-inequality.md), [행렬 지수](matrix-exponential.md)(해석 개관). 시작 문서: [Markov 부등식](markov-inequality.md).

- [Markov 부등식](markov-inequality.md): 음이 아닌 확률변수가 평균의 t 배 이상일 확률이 1/t 이하, 등호 조건, 증가함수와의 합성으로 얻는 [Chebyshev 부등식](chebyshev-inequality.md)과 [Chernoff 한계](chernoff-bound.md), 첫째 적률 방법
  - [Chebyshev 부등식](chebyshev-inequality.md): 평균에서 표준편차의 k 배 이상 떨어질 확률이 1/k² 이하, 등호를 이루는 세 점 분포, 표본평균과 약한 큰 수의 법칙, 둘째 적률 방법
    - [Gauss 부등식](gauss-inequality.md): 단봉 분포가 최빈값에서 λτ 이상 떨어질 확률이 4/(9λ²) 이하, 균등분포들의 섞음으로 쓰는 단봉 분포, 이차식으로 꼬리를 누르는 증명과 두 경우의 등호, Chebyshev 부등식의 4/9 배
  - [Chernoff 한계](chernoff-bound.md): 적률생성함수에 Markov 부등식을 써서 얻는 꼬리 상한, 독립합에서 지수적으로 줄어드는 확률, Bernoulli 합의 KL divergence 지수와 곱셈 꼴
- [집중부등식](concentration-inequalities.md): 유한 표본에서 평균을 벗어날 확률의 지수적 상한
  - [Khintchine 부등식](khintchine-inequality.md): 무작위 부호 합의 $L^p$ 노름이 계수의 $\ell^2$ 노름과 동등, 최적 상수와 Gauss 비교
    - [비가환 Khintchine 부등식](noncommutative-khintchine-inequality.md): 행렬에 무작위 부호를 붙인 합의 Schatten 노름이 행 제곱함수와 열 제곱함수 가운데 큰 쪽과 동등, 두 제곱함수가 모두 필요한 예, 연산자 노름의 √(log d) 한계와 Rudelson 보조정리. 함수해석 개관의 Schatten 아이디얼을 먼저 읽는다
  - [Talagrand 볼록 거리 부등식](talagrand-convex-distance.md): 좌표마다 무게를 고르는 볼록 거리로 곱 공간의 집중을 재는 부등식, 집합 A 에서 볼록 거리 t 이상 떨어질 확률과 P(A) 의 곱이 e^(−t²/4) 이하, 확인 가능한 함수의 √(rM) 규모 요동과 최장 증가 부분수열의 n^(1/4)
  - [Gauss 등주부등식](gaussian-isoperimetric-inequality.md): 정규분포로 잰 확률이 같은 집합 가운데 반공간의 확대가 가장 작다는 정리, 구면의 Poincaré 극한, Bobkov 부등식, Lipschitz 함수의 꼬리 1-Φ(r) 과 Borell–TIS 부등식
  - [로그 Sobolev 부등식](log-sobolev-inequality.md): 엔트로피를 기울기로 누르는 부등식, Gauss 측도의 상수 1 과 두 점 공간 판본, Herbst 논법의 Gauss 꼬리, 텐서화와 Bakry–Émery 판정, 초축약성과 엔트로피의 지수 감소
  - [Talagrand 수송 부등식](talagrand-transport-inequality.md): 수송 비용을 KL divergence 로 누르는 부등식, Gauss 측도의 상수 1, Marton 논법의 집중, Otto–Villani 정리와 Bobkov–Götze 판정
  - [Bernstein 부등식](bernstein-inequality.md): 합의 분산과 변수 하나의 크기로 누르는 꼬리 확률, 드문 사건 1000 번 관찰에서 Hoeffding 의 0.45 와 5.7×10⁻⁶, 정규 꼴과 Poisson 꼴의 두 영역, Bennett 부등식, 적률 조건
    - [행렬 Bernstein 부등식](matrix-bernstein-inequality.md): 독립인 무작위 대칭행렬 합의 가장 큰 고윳값의 꼬리 확률, 행렬 분산, 차원 인수 d, Lieb 오목성으로 하는 행렬 [Laplace 변환](laplace-transform.md)의 증명, 행렬 완성과 스펙트럼 희소화. 해석학 개관의 Lieb 오목성 정리를 먼저 읽는다
    - [경험적 Bernstein 부등식](empirical-bernstein-inequality.md): 분산 대신 표본분산으로 계산하는 평균의 신뢰 한계, 1000 번에 10 번 관측에서 Hoeffding 의 0.0487 과 0.0272, 표본 표준편차의 집중과 7/3 상수, 표본이 많을 때 2σ 배로 줄어드는 오차폭, UCB-V 와 표본분산 벌점
      - [행렬 Chernoff 부등식](matrix-chernoff-inequality.md): 독립인 무작위 양의 준정부호 행렬 합의 가장 작은 고윳값과 가장 큰 고윳값이 기댓값의 (1±δ) 배 밖으로 벗어날 확률, 쿠폰 수집가 문제로 본 차원 인수, 랜덤 그래프의 연결성과 행 추출
    - [Hanson–Wright 부등식](hanson-wright-inequality.md): 독립 좌표로 만든 이차식이 평균에서 벗어날 확률, 계수 행렬의 Frobenius 노름과 작용소 노름으로 적는 두 영역의 꼬리, 분리 부등식에 의한 증명, 무작위 벡터 노름의 집중
  - [Cantelli 부등식](cantelli-inequality.md): 평균과 분산만으로 한쪽 꼬리를 누르는 σ²/(σ²+t²), 평균 70 점 표준편차 10 점에서 90 점 이상의 비율이 Chebyshev 의 1/4 대신 1/5 이하, 두 점 분포의 등호, 평균과 중앙값의 거리가 표준편차 이하
  - [Paley–Zygmund 부등식](paley-zygmund-inequality.md): 음이 아닌 확률변수가 평균의 일정 비율을 넘을 확률의 하한, 정점 넷의 삼각형 수에서 Chebyshev 가 5/2 를 줄 때 나오는 2/7, 2차 적률법, 분산 판본과 높은 적률 판본, 분지과정의 생존 확률. 선형대수 개관의 Cauchy–Schwarz 부등식을 먼저 읽는다
- [대편차 원리](large-deviations.md): 벗어날 확률의 지수를 결정하는 rate function, Cramér 정리와 Sanov 정리
  - [Gärtner–Ellis 정리](gartner-ellis.md): 독립 없이 쓰는 대편차 원리, 적률생성함수 극한의 미분가능성과 Markov 연쇄의 시간평균
- [Gauss 과정](gaussian-processes.md): 평균함수와 공분산핵으로 결정되는 과정, 조건부분포의 닫힌 형태
  - [Slepian 보조정리](slepian-lemma.md): 분산이 같으면 상관이 작은 정규분포 벡터의 최댓값이 더 크다는 비교, Sudakov–Fernique 부등식과 Gauss 보간, 덮개수로 쓴 Sudakov 하한, Gauss 행렬 노름의 √m + √n
    - [Gordon 부등식](gordon-inequality.md): 행마다 최댓값을 취한 뒤 최솟값을 취한 정규분포 양의 비교, 가장 작은 특이값의 평균 √m−√n 이상, Gauss 폭과 그물 통과 정리, 압축 센싱의 측정 수
      - [통계적 차원](statistical-dimension.md): 표준정규 벡터를 원뿔에 사영한 길이 제곱의 평균, 무작위 방정식의 음 아닌 해에 대한 Wendel 확률과 n/2, 원뿔 내재 부피와 [Crofton 공식](crofton-formula.md), 근사 운동학 공식의 상전이, 하강 원뿔과 ℓ₁ 복원의 측정 수
        - [볼록 Gauss 최소최대 정리](convex-gaussian-min-max-theorem.md): 정규 행렬이 든 볼록 최소최대 문제를 정규 벡터 둘의 보조 문제로 바꾸는 비교, Gordon 부등식에서 오는 한쪽과 볼록성에서 오는 반대쪽, 최소제곱 오차 σ²n/(m−n), 해의 위치, 일반화 LASSO 오차 δ/(m−δ)
- [Hellinger 거리](hellinger-distance.md): 확률의 제곱근 벡터 사이의 거리, 곱분포에서 곱이 되는 Bhattacharyya 계수, 전변동거리를 위아래로 누르는 부등식과 n 번 관찰의 표본 수, KL divergence 와 [Fisher 정보](fisher-information.md)와의 관계

## 조건부 구조와 이산시간 확률과정

먼저 읽을 갈래: 확률 공간과 확률변수. 먼저 읽을 것: [고윳값](eigenvalues.md)(선형대수 개관), [행렬 지수](matrix-exponential.md)(해석 개관). 시작 문서: [Martingale](martingales.md).

- [de Finetti 정리](de-finetti-theorem.md): 교환가능 무한열이 독립 동일분포열의 혼합으로 유일하게 적힌다
- [Martingale](martingales.md): 공정한 도박의 형식화, 선택적 정지와 수렴정리
  - [Wald 항등식](wald-identity.md): 미래를 보지 않는 규칙으로 멈춘 독립 합의 평균이 평균 횟수와 한 번의 평균의 곱, 둘째 항등식과 지수 항등식
  - [Penney 게임](penney-game.md): 동전 패턴 경주, 공정한 도박꾼 무리로 얻는 평균 대기 시간 2(A∗A)와 Conway 승산 공식, 둘째 사람이 언제나 이기는 비추이적 응답
  - [Azuma–Hoeffding 부등식](azuma-hoeffding-inequality.md): 증분이 유계인 martingale 이 처음 값에서 t 이상 벗어날 확률의 지수 상한, 노출 martingale 과 McDiarmid 부등식, Freedman 부등식
    - [Efron–Stein 부등식](efron-stein-inequality.md): 독립 입력의 함수의 분산을 좌표 하나씩 다시 뽑은 변화의 합으로 누르는 부등식, 합에서의 등호, jackknife 와 최장 공통 부분수열
  - [Doob 분해](doob-decomposition.md): martingale 과 예측 가능 과정의 합으로의 유일한 분해, 예측 가능 2차 변동
    - [Doob–Meyer 분해](doob-meyer-decomposition.md): 류 (D) 의 우연속 submartingale 을 martingale 과 예측 가능 증가과정으로 나누는 유일한 분해, Poisson 과정의 보정항 λt, 이산 분해의 극한, 연속 martingale 의 2차 변동
    - [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md): martingale 의 최댓값의 p 차 적률을 증분 제곱합의 p/2 차 적률로 위아래에서 막는 부등식, 두 배 걸기, Davis 분해, 연속시간 판
      - [Burkholder 함수](burkholder-function.md): 원래 손익과 부호를 바꾼 손익의 쌍에서 걸음마다 기댓값이 늘지 않는 함수, 위에서 누르기와 처음 값과 오목성의 세 조건, martingale 변환의 날카로운 상수 p*−1, Haar 계의 무조건 상수와 [Beurling 변환](beurling-transform.md)
        - [차등 종속](differential-subordination.md): 걸음마다의 증분 크기만 비교하는 martingale 쌍의 관계, 같은 상수 p*−1 의 Burkholder 부등식, 직교하는 연속 martingale 의 cot(π/2p*) 상수, Riesz 변환과 Beurling 변환의 노름
    - [Rosenthal 부등식](rosenthal-inequality.md): 평균 0 인 독립 합의 p 차 적률이 분산 합의 몫과 각 항의 p 차 적률 합의 몫 가운데 큰 쪽과 상수배 안에서 같다는 부등식, 대칭화와 음이 아닌 합의 적률 재귀, p/log p 상수, martingale 판
  - [확률근사](stochastic-approximation.md): 잡음 섞인 관측으로 $f(\theta)=0$ 을 푸는 반복법, Robbins–Monro 보폭 조건
    - [Robbins–Siegmund 정리](robbins-siegmund-theorem.md): 한 걸음마다 늘어나는 몫의 합이 유한한 음이 아닌 과정의 수렴과 줄어드는 몫의 합의 유한성, 표본평균의 오차 제곱, 확률근사의 수렴 증명
    - [확률근사의 상미분방정식 방법](ode-method.md): 반복의 보간 경로가 평균 미분방정식의 점근 유사 궤적이라는 Benaïm 정리, 극한 집합의 내부 사슬 추이성, 불안정 평형점의 회피
      - [두 시간 스케일 확률근사](two-timescale-stochastic-approximation.md): 보폭 비가 0 으로 가는 두 반복, 빠른 반복이 느린 반복의 현재 값에 맞춰 먼저 수렴한다는 Borkar 정리, 관측 하나로 치우치는 평균의 비선형 함수
  - [Martingale 최적 수송](martingale-optimal-transport.md): 두 시각 분포를 주변분포로 갖는 martingale 결합에 걸친 기댓값의 최솟값과 최댓값, 볼록 순서와 Strassen 정리, 옵션과 주식 거래로 쓴 쌍대 문제, 모형에 의존하지 않는 옵션 가격 한계
    - [Left-curtain 결합](left-curtain-coupling.md): 왼쪽 출발점의 질량부터 그림자로 가장 좁게 퍼뜨린 martingale 결합, 왼쪽 단조성, 두 함수 그래프 위의 받침, h′ 이 순볼록인 비용 h(y−x) 의 유일한 최소화 결합
  - [Pólya 항아리](polya-urn.md): 꺼낸 색의 공을 더해 넣는 추출, 교환가능성과 베타 혼합 표현, 비율 martingale 의 베타 극한
- [Markov 연쇄](markov-chains.md): 전이행렬, 정상분포, 수렴정리
  - [가역 Markov 연쇄](reversible-markov-chains.md): 상세균형과 시간 역전 연쇄, 고리마다 확률의 곱을 비교하는 Kolmogorov 기준, 가중 그래프 위의 걷기와 실수 스펙트럼
    - [Ehrenfest 모형](ehrenfest-model.md): 공 하나씩 다른 항아리로 옮기는 연쇄, 이항 정상분포와 상세균형, 평균 귀환 시간 2ᴺ 과 Kac 의 비가역성 설명, 고윳값 1 − 2j/N 과 [Krawtchouk 다항식](krawtchouk-polynomials.md)
    - [Kipnis–Varadhan 정리](kipnis-varadhan-theorem.md): 가역 연쇄를 따라 더한 함숫값의 중심극한정리, 스펙트럼 측도로 적는 점근 분산 (1+λ)/(1−λ), 두 방 연쇄의 (1−p)/p, 해결 방정식으로 만든 martingale 근사, Markov 연쇄 Monte Carlo 의 오차와 표지 입자
  - [Parrondo 역설](parrondo-paradox.md): 혼자 하면 지는 두 게임을 섞으면 이기는 현상, 가진 돈을 3 으로 나눈 나머지의 Markov 연쇄와 정상분포 (5/13, 2/13, 6/13), 섞는 순서마다 다른 평균 이득
  - [무작위 걷기](random-walks.md): 재귀성을 유효저항으로 읽는 대응
    - [균등 신장트리](uniform-spanning-tree.md): 신장트리를 고르게 뽑은 무작위 나무, 고리 지운 걸음으로 뽑는 Wilson 알고리즘, 간선 포함 확률과 유효저항, 음의 상관
  - [Poisson 과정](poisson-process.md): 독립·정상 증분을 가진 계수과정, 지수 대기시간
    - [복합 Poisson 과정](compound-poisson-process.md): Poisson 과정의 사건마다 독립인 같은 분포의 크기를 더한 누적합, 특성함수와 분산, 크기별 분해, Panjer 점화식, 무한 분해 가능성
  - [연속시간 Markov 연쇄](continuous-time-markov-chains.md): 아무 순간에나 상태가 바뀌는 연쇄, 전이율 행렬 Q 와 전이확률 e^(tQ), 지수 체류 시간과 점프 연쇄, πQ=0 인 정상분포로의 수렴, 균일화
  - [출생사망 과정](birth-death-process.md): 하나씩 늘고 주는 연속시간 연쇄, 상세균형으로 얻는 곱꼴 정상분포, 재귀 판정과 순수 출생 과정의 폭발
  - [Gillespie 알고리즘](gillespie-algorithm.md): 다음 사건까지의 지수 대기시간과 성향에 비례한 반응 선택으로 연쇄의 경로를 정확히 뽑는 절차, 다음 반응 방법과 타우 도약
  - [단순 배제 과정](simple-exclusion-process.md): 한 칸에 하나씩만 들어가는 입자들의 이웃 이동, Bernoulli 곱측도의 불변성과 흐름 ρ(1−ρ), 대칭 경우의 이산 [열방정식](heat-equation.md), 열방정식과 [Burgers 방정식](burgers-equation.md)으로의 유체역학 극한, t¹ᐟ⁴ 표지 입자와 Tracy–Widom 흐름 요동
    - [Zero range 과정](zero-range-process.md): 칸마다 쌓인 입자 수로 정한 빠르기로 입자를 하나씩 이웃 칸에 보내는 과정, 고리 위 두 입자의 정상분포 계산, 곱 꼴의 정상분포와 퓨가시티, 빠르기 1+b/k 에서 b > 2 일 때의 몰림, 완전 비대칭 배제 과정의 빈 칸으로 본 대응, 닫힌 대기행렬 망
  - [Jukes–Cantor 모형](jukes-cantor-model.md): 염기 네 개 사이를 같은 빈도로 바꾸는 치환 연쇄, 다른 자리 비율 p 에서 치환 수를 구하는 거리 -(3/4)ln(1-4p/3) 와 포화, 추정량의 분산
    - [Kimura 2 모수 모형](kimura-two-parameter-model.md): 전이와 전환에 다른 빈도를 준 치환 연쇄, 두 차이 비율로 쓴 거리와 전이·전환 비의 추정
    - [일반 시간 가역 모형](general-time-reversible-model.md): 염기 빈도와 쌍마다의 교환 빈도로 놓은 가역 치환 연쇄, F81 거리, 대칭화로 구하는 전이확률, 뿌리 위치와 무관한 가능도
  - [위상형 분포](phase-type-distributions.md): 유한 연쇄가 흡수될 때까지의 시간, 분포함수 αe^(tS)1 과 적률, Erlang 분포와 초지수 분포, 합과 혼합에 대한 닫힘, 조밀성, 변동계수 하한 1/√m
  - [재생 과정](renewal-process.md): 독립 동일분포 간격으로 되풀이되는 사건의 계수, 기본 재생 정리와 검사 역설, 격자형이 아닐 때의 Blackwell 정리
  - [대기행렬](queues.md): 도착과 서비스로 놓은 손님 수의 연쇄, M/M/1 의 기하 정상분포와 Little 법칙, M/G/1 의 Pollaczek–Khinchine 공식과 Jackson 망의 곱꼴
    - [M/G/1 대기행렬](mg1-queue.md): 서비스 시간이 일반 분포인 단일 서버 체계, 이탈 시점 연쇄, Pollaczek–Khinchine 평균값 공식과 변환 공식, 바쁜 기간의 평균
    - [Lindley 방정식](lindley-equation.md): 앞 손님의 대기로 다음 손님의 대기를 적는 점화식, 무작위 걷기의 최댓값 표현과 안정 조건, 지수 꼬리와 파산 확률의 쌍대, Kingman 부등식
    - [Erlang C 공식](erlang-c-formula.md): 서버 c 대의 대기행렬에서 기다릴 확률과 평균 대기, 손실 체계의 Erlang B 공식, 줄을 합치는 이득과 제곱근 인원 규칙
  - [Markov 연쇄의 혼합시간](mixing-time.md): 전변동거리로 재는 수렴 속도, 결합 상한과 스펙트럼 간격
  - [경로 결합](path-coupling.md): 이웃한 두 상태의 한 걸음 결합만으로 얻는 혼합시간 상한, 그래프 색칠 연쇄의 $O(n\log n)$ 혼합
- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md): 목표분포를 불변분포로 갖는 연쇄의 구성, 세부균형과 수락확률
  - [Hamiltonian Monte Carlo](hamiltonian-monte-carlo.md): 보조 운동량을 더한 확장 분포와 Hamilton 흐름 제안, leapfrog 적분기
- [은닉 Markov 모형](hidden-markov-model.md): 관측 뒤에 숨은 상태열, 전향 후향 재귀와 Viterbi 복호
  - [확률 그래프 모형](graphical-models.md): 결합분포를 인수의 곱으로 적고 그 구조를 그래프로 둔 모형, 믿음 전파와 나무폭에 지수인 추론 비용
- [Markov 결정 과정](markov-decision-process.md): 행동으로 전이를 고르는 연쇄, Bellman 방정식과 값 반복
  - [부분관측 Markov 결정 과정](partially-observable-mdp.md): 상태 위의 사후분포를 상태로 삼아 다시 Markov 결정 과정이 되는 구조, 조각마다 선형이고 볼록한 값함수
- [최적 정지](optimal-stopping.md): Snell 포락과 문턱 규칙, 비서 문제
  - [Gittins 지표](gittins-index.md): 팔마다 따로 계산한 수의 최댓값이 할인 밴딧의 최적 정책이다
    - [Whittle 지표](whittle-index.md): 고르지 않은 팔도 움직이는 슬롯머신에서 제약을 평균으로 풀고 보조금으로 팔을 나눠 얻는 우선순위 값, 지표 가능성, Gittins 지표로의 환원, Weber–Weiss 점근 최적성. 최적화 개관의 Lagrange 쌍대성을 먼저 읽는다
  - [예언자 부등식](prophet-inequality.md): 값을 하나씩 보며 그 자리에서 받는 사람이 문턱 E[max]/2 하나로 모든 값을 미리 아는 사람의 절반 이상을 얻는다는 보장, 상수 2 가 최선인 예, 같은 분포의 0.745 와 무작위 순서의 1−1/e
    - [예언자 비서 문제](prophet-secretary.md): 분포를 아는 값이 무작위 순서로 올 때의 같은 비교, Pr(max < T) = 1/e 인 문턱 하나로 얻는 1−1/e, 시간에 따라 내려가는 문턱, 0.669 의 개선과 같은 분포에서 오는 0.745 상한
- [분지과정](branching-processes.md): 자손 생성함수의 합성으로 세대를 잇는 과정, 소멸 확률이 생성함수의 고정점
  - [SIR 모형](sir-model.md): 감염, 회복 비율의 미분방정식, 기초 감염 재생산수와 문턱 정리, 최종 크기 방정식 1-z=e^(-R₀z) 와 집단 면역 문턱, 초기 소멸 확률 1/R₀
    - [SEIR 모형](seir-model.md): 잠복기 칸을 더한 SIR 모형, 같은 최종 크기와 느려진 초기 증가율, 증가율에서 재생산수를 얻는 식
    - [출생이 있는 SIR 모형](endemic-sir-model.md): 출생과 사망으로 감염될 수 있는 사람이 채워지는 모형, 풍토병 평형의 전역 안정성, 주기 2π√(AD) 의 감쇠 진동
  - [접촉 과정](contact-process.md): 감염과 회복을 되풀이하는 격자 위의 연속시간 과정, 두 사람의 평균 소멸 시간 1+λ/2, Harris 의 그림 표현과 자기 쌍대성, 분지과정 비교로 얻는 임계값의 하한 1/(2d), 임계점에서의 소멸, 나무 위의 두 임계값
  - [Kesten–Stigum 정리](kesten-stigum-theorem.md): 살아남은 가계가 m 의 거듭제곱 속도로 자라는 조건 E[ξ log ξ] 유한, 크기 치우친 나무와 측도변환으로 하는 Lyons–Pemantle–Peres 증명
    - [다형 분지과정](multitype-branching-processes.md): 형마다 다른 자손 분포, 평균 행렬의 Perron 고윳값이 정하는 성장률과 소멸, 형의 비율이 왼쪽 고유벡터로 가는 Kesten–Stigum 정리
    - [분지 무작위 걷기](branching-random-walk.md): 개체에 위치를 준 분지과정, 가장 오른쪽 개체의 속도와 덧셈 martingale 의 극한이 양수인 조건(Biggins 정리)
      - [무작위 이진 탐색 트리](random-binary-search-trees.md): 고르게 섞은 순서로 넣은 트리, 평균 깊이 2 ln n 과 가장 왼쪽 개체의 속도로 얻는 높이 4.311 ln n
- [Wright–Fisher 모형](wright-fisher-model.md): 무작위로 베껴 만드는 세대의 유전자 개수, martingale 로 얻는 고정 확률 i/N, 이형접합도의 1-1/N 감소, 계보의 합류
  - [Kingman 합류](kingman-coalescent.md): 표본 계보가 쌍마다 세기 1 로 합쳐지는 분할 과정, 공통 조상까지의 평균 시간 2(1-1/k), 총 가지 길이와 Watterson 추정량
    - [Ewens 표본 공식](ewens-sampling-formula.md): 무한 대립유전자 모형에서 표본의 유형별 개수 분포, 중국집 과정과 같은 순차 규칙, 유형 수의 충분성과 무작위 순열의 순환
      - [Kingman 표현정리](kingman-representation-theorem.md): 번호를 바꾸어도 분포가 같은 무작위 분할을 식탁 비율의 무작위 선택과 물감 상자 분할로 적는 정리, 점근 빈도, EPPF, de Finetti 정리를 쓰는 Aldous 의 증명, 극단점과 Thoma 단체
        - [Poisson–Dirichlet 분포](poisson-dirichlet-distribution.md): 막대 꺾기 GEM 분포의 조각을 큰 순서로 늘어놓은 분포, 순열의 순환 길이와 소인수의 극한, 크기 편향 순서, 대칭 Dirichlet 분포의 극한과 Poisson 과정 표현, 가장 큰 성분과 Dickman 함수
      - [Λ-합류](lambda-coalescent.md): 여럿이 한꺼번에 합쳐지는 교환가능한 합류 과정, 세기 λ(b,k) 를 주는 측도 Λ 와 Pitman 의 일관성 정리, 물감 상자 구성과 Ξ-합류, Bolthausen–Sznitman 합류, 무한에서 내려오는 조건
    - [Tajima D](tajima-d.md): 쌍의 평균 차이와 다른 자리 수로 낸 두 돌연변이율 추정의 표준화된 차이, 부호로 읽는 집단 팽창과 선택
  - [Moran 모형](moran-model.md): 한 번에 한 개체가 낳고 한 개체가 죽는 집단의 출생사망 과정, 상대 적합도 r 의 고정 확률 (1-r⁻ⁱ)/(1-r⁻ᴺ), 중립 고정 시간 N-1 과 두 배 빠른 이형접합도 감소
    - [그래프 위의 Moran 모형](moran-on-graphs.md): 자식이 이웃만 대체하는 Moran 모형, 들어오고 나가는 가중치가 같은 등온 그래프에서 고정 확률이 같다는 정리, 실효 적합도 r² 의 별 그래프 증폭기
- [침투](percolation.md): 변을 확률 $p$ 로 열어 무한 클러스터가 생기는 임계값, 나무에서는 분지과정과 같은 판정
  - [Ising 모형](ising-model.md): 정점마다 부호를 배정하고 같은 부호의 이웃을 선호하는 분포, 2 차원 이상에서 낮은 온도의 자발 자화
    - [Griffiths 부등식](griffiths-inequality.md): 강자성 Ising 측도에서 스핀 부호 곱의 기댓값이 음이 아니고 두 부호 곱의 공분산도 음이 아니라는 두 부등식, 결합 세기에 대한 단조성과 자발 자화의 단조성
    - [Glauber 동역학](glauber-dynamics.md): 정점 하나의 상태를 이웃을 보고 다시 뽑는 Markov 연쇄, 가역성, 영향의 합이 1 미만이면 O(n log n) 혼합이라는 Dobrushin 조건과 경로 결합, Ising 의 Δtanhβ<1, Curie–Weiss 모형의 지수적 느려짐
      - [Swendsen–Wang 알고리즘](swendsen-wang-algorithm.md): 같은 색 이웃 사이의 간선을 확률 1−e^(−β) 로 열고 덩어리마다 색을 다시 뽑는 연쇄, Edwards–Sokal 결합과 두 주변분포, 2 차원 Ising 의 다항 혼합과 평균장 q≥3 Potts 의 임계 느려짐. 조합 개관의 Potts 모형을 먼저 읽는다
    - [단단한 알갱이 모형](hard-core-model.md): 그래프의 독립집합에 크기마다 활동도 λ 를 곱한 분포, 나무 위의 재귀와 정칙 나무의 유일성 문턱 (Δ−1)^(Δ−1)/(Δ−2)^Δ, Glauber 동역학의 경로 결합, 근사 세기가 갈리는 문턱. 그래프 개관의 그래프 준동형과 계산 개관의 독립집합 문제를 먼저 읽는다
      - [단단한 육각형 모형](hard-hexagon-model.md): 삼각 격자에서 이웃한 칸을 함께 채우지 않는 입자 배치, 임계 활동도 (11+5√5)/2 와 세 부분격자의 대칭 깨짐, Rogers–Ramanujan 함수로 적힌 Baxter 의 해
      - [Weitz 알고리즘](weitz-algorithm.md): 같은 정점을 다시 밟지 않는 걸음들을 펼친 나무에서 뿌리의 확률이 그래프의 확률과 같다는 나무 정리, 돌아온 잎의 채움과 비움, 강한 공간 혼합과 자른 나무의 오차, 유일성 문턱 아래의 상관 감쇠, 조건부 확률의 곱으로 하는 결정적 FPTAS. 근사 세기(계산 개관)를 먼저 읽는다
        - [스펙트럼 독립성](spectral-independence.md): 한 정점의 상태가 다른 정점의 확률을 바꾸는 정도를 모은 영향 행렬의 가장 큰 고윳값 조건, 세 정점 경로의 고윳값 2/3, 국소에서 전역으로 가는 다항식 혼합, 유일성 문턱 아래의 단단한 알갱이 모형, O(n log n) 최적 혼합
      - [Barvinok 보간법](barvinok-interpolation.md): 분배함수의 로그를 원점에서 전개해 앞 계수 몇 개로 근사하는 방법, 영점까지의 거리로 정해지는 절단 오차, 다항식 사상으로 원판 밖의 점에 닿기, Patel–Regts 의 계수 계산, Scott–Sokal 원판과 Peters–Regts 의 영점 없는 근방
    - [나무 위의 재구성 문제](tree-reconstruction.md): 잡음 섞여 전해진 깊은 세대의 값으로 뿌리를 맞히는 문제, 다수결이 통하는 Kesten–Stigum 경계 dλ²>1 과 확률적 블록 모형의 검출 문턱
      - [확률적 블록 모형](stochastic-block-model.md): 무리 안과 밖의 간선 확률이 다른 무작위 그래프, 검출 문턱 (a-b)²>2(a+b) 와 완전 복원 문턱, 비역행 행렬의 스펙트럼 방법
  - [최초 통과 침투](first-passage-percolation.md): 변마다 무작위 통과 시간을 준 격자의 최소 통과 시간, 시간 상수의 존재와 Cox–Durrett 모양 정리
  - [방향 있는 침투](directed-percolation.md): 변을 아래로만 지나는 침투, 깊이 n 까지의 길 수로 얻는 임계 확률의 하한 1/2 와 Peierls 논법의 상한 1 미만, 젖은 영역의 쐐기 꼴 확산 속도, 임계점에서의 소멸, 접촉 과정의 이산판. 접촉 과정을 먼저 읽으면 관계 절이 바로 읽힌다
  - [Cardy 공식](cardy-formula.md): 육각형 칸의 임계 침투에서 두 경계 호를 잇는 확률의 극한, 교차비의 초기하 함수 꼴, 정삼각형에서 변 위 길이의 비가 되는 Carleson 꼴, Smirnov 의 등각 불변성 증명
  - [네트워크 위의 감염 모형](network-epidemics.md): 접촉 그래프 위의 SIR 과 변 침투의 대응, 이웃의 이웃 수로 정한 문턱 Tν=1, 생성함수로 푼 최종 크기, 두꺼운 꼬리 차수에서 사라지는 문턱

## 연속시간 확률과정

먼저 읽을 갈래: 조건부 구조와 이산시간 확률과정. 먼저 읽을 것: [고윳값](eigenvalues.md)(선형대수 개관), [강연속 반군](c0-semigroups.md)(함수해석 개관). 시작 문서: [Brown 운동](brownian-motion.md).

- [Brown 운동](brownian-motion.md): 연속시간 Gauss 과정과 경로의 성질
  - [Donsker 불변원리](donsker-invariance-principle.md): 부분합의 꺾은선이 $C\lbrack 0,1\rbrack$ 에서 Brown 운동으로 약수렴
    - [일반 사슬](generic-chaining.md): 크기가 2^(2^k) 인 근사 집합의 열로 점마다 오차를 더한 γ₂ 범함수, Gauss 과정의 최댓값의 평균을 위아래에서 누르는 Fernique–Talagrand 다수 측도 정리, Dudley 적분과 Sudakov 하한 사이의 위치, Bernoulli 과정과 덮는 시간
  - [Brown 다리](brownian-bridge.md): 양 끝값을 0 으로 묶은 Gauss 과정, Brown 운동의 조건부 분포와 최댓값의 Kolmogorov 분포
  - [반복로그 법칙](law-of-iterated-logarithm.md): 부분합과 Brown 운동의 상극한이 $\sqrt{2t\log\log t}$ 규모라는 정리, Strassen 의 함수형 판본
  - [Lévy 연속률](levy-modulus.md): 길이 h 인 구간의 가장 큰 증분이 $\sqrt{2h\log(1/h)}$ 규모라는 정리. Hölder 지수 1/2 의 경계와 빠른 점
  - [Feller 과정](feller-processes.md): 전이 작용소가 연속함수 공간의 강연속 반군을 이루는 Markov 과정, 생성원과 양의 최댓값 원리, Hille–Yosida–Ray 정리와 Dynkin 공식
    - [Lévy 과정](levy-processes.md): 독립 정상 증분의 과정, 흐름과 확산과 도약으로 나누는 Lévy–Khintchine 공식과 Lévy–Itô 분해, 생성원과 무한 분해 가능 분포
      - [Cramér–Lundberg 모형](cramer-lundberg-model.md): 보험료와 Poisson 보험금으로 놓은 잔고의 파산 확률, 조정 계수와 Lundberg 부등식, 지수분포 보험금의 정확한 공식과 두꺼운 꼬리의 경우
        - [부분지수 분포](subexponential-distributions.md): 합이 큰 사건이 한 값이 큰 사건과 같은 확률을 갖는 꼬리, 긴 꼬리와 적률생성함수의 발산, 무작위 개수의 합과 큰 보험금의 파산 확률
      - [자기유사 과정](self-similar-processes.md): 시간을 c 배 하면 값이 c 의 H 제곱 배가 되는 과정, 안정 Lévy 과정과 분수 Brown 운동, 장기 의존성과 Lamperti 변환
      - [완전 무작위 측도](completely-random-measures.md): 서로소 영역의 값이 독립인 무작위 측도, Poisson 점과정으로 뽑은 원자의 합과 Lévy 측도, 감마·베타·안정 과정, 정규화로 얻는 Dirichlet 과정과 [Indian 뷔페 과정](indian-buffet-process.md)
  - [아크사인 법칙](arcsine-law.md): 공정한 걷기가 마지막으로 0 을 지난 시각과 양수인 시간의 비율이 밀도 1/(π√(x(1−x))) 의 분포를 따른다는 정리, Chung–Feller 정리와 Brown 운동의 세 법칙
  - [Sparre Andersen 정리](sparre-andersen-theorem.md): 대칭이고 연속인 걸음의 걷기가 n 걸음 동안 양수에 머물 확률이 분포와 상관없이 C(2n, n)/4ⁿ 이라는 정리, 생성함수 항등식과 동치 원리
    - [무작위 걷기의 Wiener–Hopf 분해](random-walk-wiener-hopf.md): 걸음 분포를 오름 사다리와 내림 사다리의 생성함수 곱으로 쪼개는 식, Spitzer–Baxter 항등식, 기록을 깰 확률과 최고 높이의 분포
      - [일반화된 아크사인 법칙](generalized-arcsine-law.md): 각 시각에 양수일 확률이 ρ 일 때 양수인 시간의 비율이 Beta(ρ, 1−ρ) 로 수렴한다는 Lamperti 정리, 양수 횟수의 생성함수와 Spitzer 조건
  - [Schramm–Loewner 진화](schramm-loewner-evolution.md): Löwner 방정식의 구동 함수를 Brown 운동의 상수배로 둔 평면 무작위 곡선, 등각 불변성과 영역 Markov 성질에 의한 특징짓기, κ 에 따른 세 상과 차원, 침투와 고리 지운 걷기의 축척 극한
  - [Skorokhod 매장](skorokhod-embedding.md): 평균 0 인 분포를 Brown 운동의 정지시간에서의 값으로 실현하는 구성. 무작위 걷기 전체를 한 경로 위에 놓아 Brown 운동의 정리를 부분합에 옮긴다
    - [Root 매장](root-embedding.md): 위치마다 문턱 시각을 정한 장벽에 처음 닿을 때 멈추는 매장, Root 의 존재 정리와 Loynes 의 유일성, 멈춤 시각의 분산을 가장 작게 하는 Rost 의 최적성, 장애물 문제로의 특징, Rost 매장과 분산 옵션
    - [Komlós–Major–Tusnády 근사](komlos-major-tusnady.md): 부분합과 Brown 운동을 반씩 나누는 분위수 변환으로 맞추어 오차를 log n 으로 묶는 강근사, 정규분포만 더 줄일 수 있다는 최적성, 경험 과정의 Brown 다리 근사
  - [분지 Brown 운동](branching-brownian-motion.md): Brown 운동으로 움직이며 갈라지는 입자들, 맨 앞 입자의 분포가 따르는 F-KPP 방정식과 Bramson 의 로그 보정
- [Itô 적분](ito-integral.md): 유계변동이 없는 경로 위의 적분과 Itô 공식
  - [Semimartingale](semimartingales.md): 국소 martingale 과 유계변동 과정의 합으로 쓰이는 과정, 연속 분해의 유일성과 2차 변동, Itô 공식, 분수 Brown 운동이 아닌 이유와 Bichteler–Dellacherie 정리
    - [특수 semimartingale](special-semimartingales.md): 추세를 예측 가능한 유계변동 과정으로 잡아 하나로 정해지는 표준 분해, 보정자, 최대 과정의 국소 적분가능성으로 하는 판정, 평균이 유한한 Lévy 과정, 예측 가능 2차 변동
      - [Semimartingale 의 특성](semimartingale-characteristics.md): 절단 함수로 큰 도약을 떼어 낸 표준 분해의 추세, 연속 부분의 2차 변동, 도약 측도의 보정자, Itô 공식에 의한 특징, 결정적인 특성과 독립 증분
    - [확률 지수](stochastic-exponential.md): 변화가 그때의 값에 비례하는 과정의 해, 2 차 변동의 절반을 빼는 지수, 도약의 곱, 두 지수의 곱의 공식, Novikov 조건, 확률 로그
  - [국소 시간](local-time.md): 한 점 근처 띠에 머문 시간을 띠의 폭으로 나눈 극한, 반사된 Brown 운동을 확률적분과 국소 시간으로 나누는 Tanaka 공식, 점유 시간 공식과 Lévy 정리
    - [Skorokhod 문제](skorokhod-problem.md): 벽에 닿을 때만 미는 조절자를 더해 경로를 벽 한쪽에 가두는 문제, 최솟값으로 적는 해와 유일성, Skorokhod 사상의 Lipschitz 연속성, 반사 Brown 운동의 지수 정상분포, 여러 차원의 Harrison–Reiman 조건과 대기행렬의 과부하 극한
  - [Martingale 표현 정리](martingale-representation-theorem.md): Brown 여과의 제곱적분 확률변수가 상수와 확률적분의 합이라는 정리, Clark–Ocone 공식과 Wiener 혼돈 전개, 완비 시장의 복제
    - [Malliavin 미적분](malliavin-calculus.md): 경로를 올렸을 때 확률변수가 바뀌는 비율인 Malliavin 미분과 그 수반인 Skorokhod 적분, Clark–Ocone 공식으로 구하는 보유량, Bouleau–Hirsch 밀도 판정법, Gauss 범함수의 정규 근사
      - [4차 적률 정리](fourth-moment-theorem.md): 고정된 Wiener 혼돈의 확률변수열이 정규분포로 갈 필요충분조건이 4차 적률이 3 으로 가는 것이라는 Nualart–Peccati 정리, Stein 방법과 Malliavin 미분으로 얻는 전변동거리의 상한, 여러 성분의 Peccati–Tudor 정리
        - [Breuer–Major 정리](breuer-major-theorem.md): 상관된 정상 Gauss 수열에 Hermite 순위 q 인 함수를 씌운 합이 상관의 q 제곱의 합이 유한할 때 정규분포를 따른다는 정리, 장기 의존의 비중심 극한과 분수 Brown 운동의 2차 변동
          - [Rosenblatt 과정](rosenblatt-process.md): 장기 의존 Gauss 수열의 제곱 합이 가는 비정규 극한, 분수 Brown 운동과 같은 공분산의 두 번째 혼돈 자기유사 과정
            - [Hermite 과정](hermite-processes.md): 장기 의존 Gauss 수열에 Hermite 순위 q 인 함수를 씌운 합의 극한, q 중 Wiener–Itô 적분 표현, H = 1 − qα/2 의 비중심 극한정리와 qα > 1 의 정규 극한, 순위와 무관한 분수 Brown 운동 공분산, q ≥ 2 의 비정규성
      - [Hörmander 정리](hormander-theorem.md): 잡음 방향과 표류 방향의 Lie 괄호가 모든 방향을 채우면 2계 작용소가 저타원이고 확률미분방정식의 해가 매끄러운 밀도를 갖는다는 정리, 속도에만 잡음이 든 수레의 위치와 속도
- [확률미분방정식](stochastic-differential-equations.md): 잡음 항이 들어간 미분방정식의 해와 그 밀도
- [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md): 한 값 쪽으로 끌려 돌아오는 Gauss–Markov 과정, 해의 표현과 정상분포, 지수 감소 공분산
  - [Vasicek 모형](vasicek-model.md): 단기 금리를 Ornstein–Uhlenbeck 과정으로 둔 금리 모형, 정규분포인 금리와 음수 금리의 확률, 금리 적분의 평균과 분산으로 얻는 할인채 가격, 수익률 곡선의 극한, 처음 곡선에 맞춘 Hull–White 판본
    - [Heath–Jarrow–Morton 체계](heath-jarrow-morton.md): 오늘의 선도금리 곡선 전체를 출발점으로 흔드는 금리 모형의 틀, 흔들림이 표류를 정하는 무차익 조건, Ho–Lee 와 Hull–White 를 특수 사례로 얻는 것, 곡선을 상태로 들고 다니는 비 Markov 성
  - [기하 Brown 운동](geometric-brownian-motion.md): 변화가 현재 값에 비례하는 과정, 로그정규 해와 성장률의 σ²/2 감소, 지수 martingale
- [Bessel 과정](bessel-processes.md): 여러 차원 Brown 운동의 출발점까지 거리, 차원 2 를 경계로 갈리는 원점 도달, 제곱 Bessel 과정의 가법성과 Pitman 정리
  - [Doob h 변환](doob-h-transform.md): 조화함수의 비를 전이확률에 곱해 사건을 조건으로 건 과정을 만드는 변환, 이기는 판만 모은 도박꾼의 걷기, 0 에 닿지 않는 Brown 운동으로서의 3차원 Bessel 과정, Brown 다리와 부딪히지 않는 Brown 운동
    - [Martin 경계](martin-boundary.md): 먼 점에서 본 방문 횟수의 비로 찾는 연쇄의 끝, 양의 조화함수를 극소 조화함수의 적분으로 적는 Martin 표현 정리, 경계로의 수렴과 유계 조화함수, 원판의 Poisson 핵과 쌍곡군
      - [Poisson 경계](poisson-boundary.md): 군 위의 걷기가 남기는 마지막 정보로 유계 조화함수를 적는 공간, 자유군의 끝, 가환군의 Choquet–Deny 정리, 점근 엔트로피 판정, 지수 증가와 순종성, 화환곱 위의 걷기
        - [무작위 걷기의 탈출 속도](rate-of-escape.md): 걸음당 멀어지는 거리의 극한, 점근 엔트로피가 탈출 속도와 지수 증가율의 곱 이하라는 Guivarc'h 기본 부등식, 대칭 걷기에서 탈출 속도로 판정하는 Liouville 성질
  - [후방 확률미분방정식](backward-sdes.md): 끝값을 주고 적합 과정 쌍 (Y, Z) 를 찾는 방정식, Pardoux–Peng 의 존재와 유일성, 선형 BSDE 와 비교 정리, 반선형 편미분방정식과 잇는 비선형 Feynman–Kac 공식
    - [이차 증가 후방 확률미분방정식](quadratic-bsdes.md): 생성자가 z 에 대해 제곱만큼 자라는 BSDE, 지수 효용 보험료와 Cole–Hopf 변환, 유계 끝값에서의 Kobylanski 존재 정리, 유일성과 비교, BMO 성질, 지수 적률 조건과 연립 방정식의 반례
- [Fokker–Planck 방정식](fokker-planck.md): 해의 밀도가 만족하는 편미분방정식, 확률흐름과 정상분포, 세부균형
  - [평균장 게임](mean-field-games.md): 많은 참가자가 분포만 보고 행동을 고르는 게임의 균형, 가치함수와 밀도의 연립계, Lasry–Lions 단조성과 유일성
  - [Langevin 동역학](langevin-dynamics.md): 기울기 흐름에 열잡음을 더한 과정, Gibbs 측도 표본추출과 이산화 편향
    - [저강압성](hypocoercivity.md): 감쇠가 속도에만 걸려도 위치까지 지수적으로 평형에 가는 성질, 교차항을 더한 수정 노름과 Villani 의 교환자 조건
  - [Freidlin–Wentzell 이론](freidlin-wentzell.md): 작은 잡음 확률미분방정식의 대편차, 작용범함수와 탈출 시간
  - [Wright–Fisher 확산](wright-fisher-diffusion.md): N 세대 단위로 잰 빈도의 확률미분방정식, Kimura 의 고정 확률과 돌연변이 하나의 2s, 중립 흡수 시간, Beta 정상분포와 Kingman 합류와의 쌍대성
  - [거친 경로](rough-paths.md): 경로에 2단 반복 적분을 덧붙인 쌍과 Chen 관계, 작은 원을 도는 경로에서 보이는 해의 불연속, 거친 미분방정식과 Lyons 의 보편 극한 정리, Itô 와 Stratonovich 의 두 Brown 거친 경로, Wong–Zakai 정리
    - [경로 서명](path-signatures.md): 경로의 모든 단의 반복 적분을 모은 텐서 대수의 원소, 이어 붙인 경로의 서명이 곱이라는 Chen 정리, 섞기 곱 항등식, 나무꼴 동치까지의 유일성, 서명의 일차결합에 의한 보편 근사
- [Girsanov 정리](girsanov.md): 측도변환으로 표류항을 바꾼다
  - [BMO martingale](bmo-martingales.md): 어느 정지시간에서도 남은 이차변동의 조건부 평균이 유계인 연속 martingale, 에너지 부등식과 John–Nirenberg 부등식, 확률 지수가 균등적분가능한 martingale 이라는 Kazamaki 정리, 측도변환 아래의 불변성과 역 [Hölder 부등식](holder-inequality.md)
  - [Zakai 방정식](zakai-equation.md): 연속 관측을 조건으로 한 상태 분포를 정규화하지 않은 밀도의 선형 확률편미분방정식으로 계산하는 방정식, Kallianpur–Striebel 공식과 참조측도, Kushner–Stratonovich 방정식과 혁신 과정, 선형 Gauss 모형의 Kalman–Bucy 필터, Beneš 필터
    - [Wonham 필터](wonham-filter.md): 몇 개의 상태를 오가는 Markov 연쇄를 연속 측정으로 지켜볼 때 상태 확률 벡터가 만족하는 확률미분방정식, 유한차원 선형 Zakai 방정식, 양수성, 가장 빠른 변화 탐지와 국면 전환 모형
- [Feynman–Kac 공식](feynman-kac.md): 편미분방정식의 해를 경로 적분의 기댓값으로
  - [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md): 잡음을 금리의 제곱근에 비례시켜 음수가 되지 않는 평균 회귀 금리 모형, Feller 조건, 비중심 카이제곱 전이분포와 감마 정상분포, Riccati 방정식으로 푸는 할인채 가격의 닫힌 꼴, 수익률 곡선의 모양
- [Black–Scholes 방정식](black-scholes-equation.md): 복제로 얻는 가격 방정식, 추세를 지우고 변수를 바꾸어 열전도 꼴의 편미분방정식으로 옮기는 풀이
  - [내재 변동성](implied-volatility.md): 시장 가격을 Black–Scholes 공식에 넣어 거꾸로 푼 변동성, 베가가 양수여서 생기는 존재와 유일성, 풋과 콜의 같은 값, 0.4Sσ√T 근사, 변동성 곡면의 무차익 조건, 날개의 기울기를 모멘트로 정하는 Lee 공식
    - [SVI 매개화](svi-parametrization.md): 총 내재 분산을 로그 행사가의 쌍곡선 꼴로 둔 모수 다섯의 곡선, Lee 공식과 맞는 선형 날개, 나비 차익 거래가 없을 조건, 만기 방향으로 늘인 SSVI, Heston 모형의 긴 만기 극한
    - [분산 스왑](variance-swaps.md): 실현 분산과 미리 정한 값의 차이를 주고받는 계약, Itô 공식으로 실현 분산을 로그 계약과 매매로 쓰는 복제, 풋과 콜을 1/K² 비율로 묶은 공정 분산 행사가, 날개와 도약의 영향, Jensen 부등식으로 본 변동성 스왑, VIX
  - [이항 옵션 가격 모형](binomial-options-pricing-model.md): 주가가 기간마다 두 값 가운데 하나로 움직이는 격자에서 복제로 정하는 옵션 가격, 위험 중립 확률 (1+r−d)/(u−d), 거슬러 올라가는 계산과 헤지 비율, 이항분포로 쓴 닫힌 꼴, 기간을 잘게 나눌 때 Black–Scholes 공식으로의 수렴
  - [장벽 옵션](barrier-options.md): 주가가 장벽에 닿았는지에 따라 보수가 생기거나 없어지는 옵션, 소멸과 발효의 합, 반사원리와 Girsanov 정리로 얻는 하향 소멸 콜의 닫힌 꼴, 장벽에서 0 인 경계값 문제, 이산 감시의 0.5826σ√Δt 보정
  - [Asian 옵션](asian-options.md): 만기까지의 주가 평균으로 보수를 정하는 옵션, 분산이 1/3 로 줄어드는 기하평균의 닫힌 꼴, 산술평균과 기하평균의 부등식, 기하평균 콜을 대조 변수로 쓰는 Monte Carlo, 변수를 하나로 줄인 편미분방정식
  - [미국형 옵션](american-options.md): 행사 시각을 함께 고르는 가격 문제, 변분 부등식과 행사 경계
    - [반사 후방 확률미분방정식](reflected-bsdes.md): 해가 장애물 아래로 내려가지 않게 경계에 닿을 때만 밀어 올리는 증가 과정을 더한 방정식, Skorokhod 조건, 존재와 유일성, Snell 포락의 연속판인 최적 정지 표현, 장애물 편미분방정식, 미국형 풋에서 행사가의 이자만큼 늘어나는 증가 과정
    - [Longstaff–Schwartz 방법](longstaff-schwartz.md): 모의한 경로에서 기다린 가치를 현재 상태에 최소제곱 회귀해 행사 시각을 정하는 미국형 옵션의 Monte Carlo 가격, 독립 경로로 얻는 하한, 경로 수와 기저함수 수에 대한 수렴, martingale 쌍대로 얻는 상한
  - [기준 자산 변경](change-of-numeraire.md): 가격을 재는 단위를 다른 거래 자산으로 바꾸고 그에 맞는 측도로 기댓값을 내는 방법, 두 측도 사이의 밀도 M_T/N_T, 주식을 단위로 쓸 때 표류가 σ² 만큼 커지는 것, Black–Scholes 공식의 Φ(d₁) 과 Φ(d₂) 의 뜻
  - [Margrabe 공식](margrabe-formula.md): 한 자산을 내고 다른 자산을 받는 교환 옵션의 가격, 둘째 자산을 기준 자산으로 삼아 행사가를 1 로 고정하는 측도 변환, 비율의 변동성 σ₁²+σ₂²−2ρσ₁σ₂, 금리와 무관함, 스프레드 옵션과 최댓값 옵션
  - [Merton 신용 위험 모형](merton-credit-model.md): 주식을 회사 자산에 대한 콜로, 회사채를 무위험 채권에서 풋을 뺀 것으로 보는 부도 모형, 위험 중립 부도 확률 Φ(−d₂), 만기가 짧으면 0 으로 가는 신용 스프레드, 주식 변동성에서 자산 변동성을 푸는 관계, 만기 전 부도의 Black–Cox 모형
    - [부도 강도 모형](reduced-form-credit-models.md): 부도를 강도 λ 인 Poisson 과정의 첫 도약으로 둔 신용 위험 모형, 생존 확률 E exp(−∫λ), 할인율 r+λ 로 쓴 회사채 가격, 회수를 넣은 Duffie–Singleton 공식, 짧은 만기에도 양인 스프레드, 신용부도스왑. 조건부 구조 갈래의 Poisson 과정을 먼저 읽는다
    - [신용 가치 조정](credit-valuation-adjustment.md): 상대방의 부도 위험을 파생상품 가격에서 빼는 금액, 기대 노출과 부도 확률과 손실률의 적분, 잘못된 방향의 위험, 자신의 부도에 대한 DVA, 담보와 상계
  - [Black 공식](black-formula.md): 선도가격을 기초로 한 유럽형 옵션의 가격, Black–Scholes 공식에서 주가를 할인한 선도가격으로 바꾼 꼴, 선도 측도와 할인채, 캡렛과 스왑션의 가격, Black 내재 변동성의 호가
    - [Garman–Kohlhagen 모형](garman-kohlhagen-model.md): 외국 통화를 외국 금리만큼 배당을 주는 자산으로 본 환율 옵션의 가격, 금리 평형으로 정해지는 선도 환율, 콜과 풋의 관계, 국내와 외국 통화로 잰 가격의 대칭, 외국 금리로 할인한 델타, 델타로 쓰는 호가
    - [LIBOR 시장 모형](libor-market-model.md): 기간 금리마다 자기 선도 측도에서 로그정규로 두어 캡렛 가격이 Black 공식과 맞는 금리 모형, 측도를 하나로 맞출 때 생기는 표류, 로그정규가 아닌 스왑 금리와 Rebonato 근사식, 순간 선도금리의 폭발을 피하는 HJM 체계의 특수 사례
      - [Bermuda 스왑션](bermudan-swaptions.md): 여러 이표일 가운데 한 날을 골라 남은 기간의 금리 스왑에 들어가는 권리, 바로 들어간 값과 기다린 값을 비교하는 역방향 귀납, 공동 만기 유럽형 스왑션의 최댓값과 합으로 잡는 범위, 행사 경계와 Andersen 문턱 규칙, 시장 모형의 회귀 Monte Carlo 하한과 Andersen–Broadie 쌍대 상한. Longstaff–Schwartz 방법을 먼저 읽는다
  - [Bachelier 모형](bachelier-model.md): 가격이 크기가 일정한 정규 잡음으로 움직이는 모형, 정규분포의 분포함수와 밀도로 쓴 옵션 가격, Black–Scholes 변동성과의 대응 σ_N ≈ σF, 음수 금리에 쓰는 정규 변동성
  - [Heston 모형](heston-model.md): 분산이 평균 회귀 확산을 따르는 옵션 가격 모형, 행사가에 따라 기우는 내재 변동성, Feller 조건, 특성함수의 Riccati 닫힌 꼴과 Fourier 적분으로 계산하는 옵션 가격. 통계 개관의 확률적 변동성 모형을 먼저 읽는다
  - [국소 변동성 모형](local-volatility.md): 변동성을 시각과 주가의 함수로 둔 옵션 가격 모형, 나비 포지션 가격으로 읽는 만기 주가의 밀도, 유럽형 콜 가격의 곡면에서 변동성을 읽는 Dupire 공식, 확률적 변동성의 조건부 기댓값으로 주변분포를 맞추는 Gyöngy 정리, 주가가 움직일 때 내재 변동성 곡선이 반대로 움직이는 한계
    - [CEV 모형](cev-model.md): 흔들림의 크기를 주가의 거듭제곱 δS^β 로 둔 국소 변동성 모형, Black–Scholes 와 Bachelier 를 잇는 지수 β, Hagan–Woodward 내재 변동성 근사, 0 에 닿는 확률과 제곱 Bessel 과정, 비중심 카이제곱 가격 공식
    - [확률적 국소 변동성 모형](stochastic-local-volatility.md): 확률적 변동성의 분산에 지렛대 함수 L(t,S) 를 곱한 모형, 시장 콜 가격을 그대로 내는 Gyöngy 보정 조건, McKean–Vlasov 꼴의 비선형 방정식, 국소 변동성 모형과 잇는 혼합 비율, 입자 방법에 의한 보정
  - [SABR 모형](sabr-model.md): 선도가격과 변동성이 상관된 채 함께 움직이는 모형, Monte Carlo 와 0.05%p 안에서 맞는 Hagan 의 내재 변동성 근사식, 모수 β, ρ, ν 의 역할, 선도가격을 따라 옮겨 가는 곡선, 낮은 행사가에서 근사식이 내는 음의 밀도
  - [Merton 점프 확산 모형](merton-jump-diffusion.md): 연속 흔들림에 정규분포 크기의 드문 도약을 더한 주가 모형, 도약 횟수별 Black–Scholes 가격의 Poisson 가중합인 가격 공식, Lévy 과정의 특성함수, 복제할 수 없는 도약 위험, 만기가 짧을수록 가파른 내재 변동성 곡선. 조건부 구조 갈래의 복합 Poisson 과정을 먼저 읽는다
    - [Kou 모형](kou-model.md): 도약 크기를 위아래로 다른 지수분포로 둔 점프 확산 모형, 장벽을 넘은 양의 무기억성, 누적생성함수의 네 실근, 첫 통과 시각의 Laplace 변환으로 계산하는 장벽 옵션
    - [Variance gamma 모형](variance-gamma-model.md): 감마 과정의 시계 위에서 움직이는 Brown 운동으로 둔 로그 주가, 닫힌 꼴의 특성함수, 기간에 반비례하는 초과 첨도 3ν/t, 무한히 많은 작은 도약과 유한 변동, Fourier 적분으로 계산하는 옵션 가격. Lévy 과정을 먼저 읽는다

## 무작위 행렬과 점과정

먼저 읽을 갈래: 극한정리. 먼저 읽을 것: [고윳값](eigenvalues.md)(선형대수 개관), [실안정 다항식](real-stable-polynomials.md)(선형대수 개관). 시작 문서: [Wigner 반원법칙](wigner-semicircle.md).

- [Wigner 반원법칙](wigner-semicircle.md): 고윳값 분포의 극한
  - [Marchenko–Pastur 법칙](marchenko-pastur.md): 표본공분산행렬의 스펙트럼
  - [자유확률](free-probability.md): 교환하지 않는 변수의 자유독립, R 변환과 자유 합성곱
- [결정점과정](determinantal-point-process.md): 상관함수가 행렬식으로 주어지는 점과정
  - [강한 Rayleigh 측도](strongly-rayleigh-measures.md): 생성다항식이 실안정인 부분집합 분포, 조건화와 무게 바꾸기로 유지되는 음의 연관, 크기 분포의 Bernoulli 합 표현, 균등 신장트리와 결정점과정
- [Tracy–Widom 분포](tracy-widom.md): 최대 고윳값의 요동
  - [Plancherel 측도](plancherel-measure.md): 무작위 순열의 RSK 모양의 분포, 성장 과정과 극한 모양, 첫 행의 Tracy–Widom 요동
  - [KPZ 보편성류](kpz-universality.md): 높이 요동이 시간의 1/3 제곱 규모인 무작위 성장 모형의 부류, 마지막 통과 침투와 배제 과정
    - [정칙성 구조](regularity-structures.md): 잡음으로 만든 기호를 Taylor 다항식 대신 쓰는 국소 전개, 재구성 정리, 발산 상수를 빼는 재규격화로 얻는 KPZ 와 Φ⁴₃ 방정식의 해
      - [확률 양자화](stochastic-quantization.md): 장의 측도를 Langevin 확률편미분방정식의 불변측도로 만드는 방법, 2 차원의 Da Prato–Debussche 분해, 3 차원의 재규격화와 무한대에서 내려옴
- [Baik–Deift–Johansson 정리](baik-deift-johansson.md): 무작위 순열의 최장 증가 부분수열 길이가 $n^{1/6}$ 규모로 흔들리고 그 극한 분포가 Tracy–Widom 분포라는 정리, Poisson 화와 Toeplitz 행렬식
- [Hammersley 과정](hammersley-process.md): Poisson 점의 최장 증가 사슬을 직선 위 입자의 생성과 소멸로 세는 과정, 초가법성에 의한 시간 상수와 c = 2

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [유한 확률 공간](probability.md)
- [약수렴](weak-convergence.md)

#probability #measure_theory #statistics #overview
