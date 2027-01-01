# 최적화 개관

# 개요

최적화(optimization)는 제약 아래에서 목적함수를 가장 작게 만드는 점을 찾는 분야다. 함수 $x^2$ 에서는 기울기를 따라 내려가면 최솟값에 이르지만, $x^4-2x^2+x/2$ 처럼 오목하게 파인 곳이 둘인 함수에서는 출발점에 따라 더 높은 쪽 바닥에서 멈춘다. 그래프 위 두 점을 잇는 선분이 늘 그래프 위쪽에 있는 볼록 함수에서는 내려가다 멈춘 바닥이 곧 가장 낮은 점이므로, 문제가 볼록인지 먼저 보고 푸는 방법을 고른다.

처음 읽는 사람은 [볼록성](convexity.md)에서 시작한다.

# 지도

```mermaid
graph TD
  VS["벡터 공간"] --> CX["볼록성"]
  MS["거리 공간"] --> CX
  CX --> SG["부분미분"]
  SG --> CS["Clarke 준미분"]
  CX --> LD["Lagrange 쌍대성"]
  CX --> GD["경사하강법"]
  CX --> LP["선형계획법"]
  DV["미분"] --> LD
  DV --> GD
  BF["축약사상 고정점 정리"] --> NM["Newton 법"]
  DV --> NM
  LP --> LR["LP 반올림"]
  LP --> NF["네트워크 흐름"]
  LR --> SD["반정부호 계획법"]
  SD --> LT["Lovász 세타 함수"]
  GC["그래프 색칠"] --> LT
  LD --> OT["최적 수송"]
  PM["상측도"] --> OT
  OT --> SK["Sinkhorn 알고리즘"]
  SK --> UO["불균형 최적 수송"]
  OT --> WG["Wasserstein 기울기 흐름"]
```

# 갈래

처음 읽는 사람은 볼록성과 쌍대성을 순서대로 읽는다. 그 뒤는 다섯 방향으로 갈린다. 반복 알고리즘은 기울기와 2 차 정보로 해를 찾고, 선형·반정부호 계획법은 조합 문제를 완화해 풀고, 게임과 균형은 여러 주체의 목적이 맞서는 문제를 다루고, 최적 수송은 확률분포 사이의 거리를 최소화한다. 최적 제어는 시간에 따라 움직이는 계의 입력을 고른다.

## 볼록성과 쌍대성

먼저 읽을 것: [벡터 공간](vector-spaces.md)(선형대수 개관), [거리 공간](metric-spaces.md)(위상 개관), [미분](derivative.md)(해석 개관), [기울기 벡터](gradient.md)(해석 개관), [Euler 지표](euler-characteristic.md)(위상 개관), [Gauss 소거법](gaussian-elimination.md)(선형대수 개관), [행렬식](determinants.md)(선형대수 개관). 시작 문서: [볼록성](convexity.md).

- [볼록성](convexity.md): 볼록집합과 볼록함수, 국소 최적해가 전역 최적해가 되는 조건
  - [준볼록 함수](quasiconvex-functions.md): 수준집합만 볼록인 함수, 이분 탐색으로 푸는 최소화
  - [Bregman divergence](bregman-divergence.md): 볼록 함수와 접평면의 차이로 재는 비대칭 차이, 세 점 항등식과 사영의 Pythagoras 부등식, 평균의 최소성, 거울 하강법
  - [기하 중앙값](geometric-median.md): 점까지의 거리 합을 최소화하는 점, 단위벡터 합이 0 인 최적성 조건과 Fermat 점, Weiszfeld 반복의 단조 감소, 붕괴점 1/2
  - [John 타원체](john-ellipsoid.md): 볼록체에 포함되는 부피 최대의 타원체, 존재와 유일성, 볼록체를 n 배 안에 가두는 John 정리와 대칭일 때의 √n, 접점 분해 조건, Löwner 타원체와의 쌍대, log det 최대화로 하는 계산
- [Helly 정리](helly-theorem.md): 볼록집합 모임의 공통점을 $d+1$ 개씩의 교집합으로 판정하는 정리, Radon 분할과 Carathéodory 정리
  - [Kirchberger 정리](kirchberger-theorem.md): 빨간 점과 파란 점이 어느 d + 2 개씩 초평면으로 갈리면 전체가 갈린다는 정리, 매개변수 공간의 Helly 증명과 Radon 분할로 만든 등호 예
  - [Jung 정리](jung-theorem.md): 지름이 D 인 집합을 반지름 D√(n/(2(n+1))) 의 공 하나로 덮는다는 정리, 점 n + 1 개의 계산과 정단체의 등호
  - [시나리오 방법](scenario-approach.md): 불확실한 제약의 표본을 모두 만족하는 볼록 최적화의 해, 지지 제약이 결정 변수의 수 이하라는 Helly 정리의 증명, 분포와 상관없는 이항분포 꼴의 위반 확률 상계, 59 개 표본의 예, 제약 버리기
  - [Shapley–Folkman 보조정리](shapley-folkman-lemma.md): 볼록하지 않은 집합의 Minkowski 합이 볼록 껍질에 가까워진다는 정리, 집합 밖의 점을 고르는 항이 차원 수 이하인 분해, Starr 의 거리 상계, 쌍대 간극과 비볼록 시장
- [다색 Carathéodory 정리](colorful-caratheodory.md): 색마다 원점을 둘러싸는 점 집합에서 하나씩 골라 원점을 둘러싸는 단체, 첫째 선택 보조정리
- [Tverberg 정리](tverberg-theorem.md): 점 $(r-1)(d+1)+1$ 개를 볼록 껍질이 공통점을 갖는 $r$ 부분으로 나누는 분할, 위상적 판본
  - [중심점 정리](centerpoint-theorem.md): 어느 닫힌 반공간이 포함하든 점을 $n/(d+1)$ 개 이상 함께 포함하게 되는 점의 존재, Tukey 깊이
- [부분미분](subdifferential.md): 꺾인 볼록 함수에서 기울기를 대신하는 집합, $0$ 이 들어 있는 것이 최적성 조건
  - [Clarke 준미분](clarke-subdifferential.md): 볼록하지 않은 Lipschitz 함수에서 기울기 극한의 볼록껍질로 세우는 준미분
- [볼록 공액](convex-conjugate.md): 함수를 받침 아핀 함수의 모임으로 바꾸는 변환, Fenchel–Moreau 정리
- [Farkas 보조정리](farkas-lemma.md): 원뿔에 들지 않는 벡터를 가르는 증거 벡터, 대안 정리와 선형계획 강쌍대성의 증명
  - [볼록 다면체](convex-polytopes.md): 꼭짓점의 볼록 껍질과 반공간의 교집합이 같다는 Minkowski–Weyl 정리, 면과 f 벡터, Euler–Poincaré 관계식과 Dehn–Sommerville 관계식, 순환 다면체와 상계 정리
  - [Wallace–Bolyai–Gerwien 정리](wallace-bolyai-gerwien.md): 넓이가 같은 두 다각형은 유한 개의 조각으로 잘라 옮겨 붙이면 서로 맞는다는 정리, 삼각형을 직사각형으로 바꾸는 반 바퀴 회전, 같은 밑변과 높이의 평행사변형, 폭 1 인 직사각형으로 쌓는 증명, 평행이동만 쓸 때의 장애. 계산 개관의 다각형 삼각분할을 먼저 읽는다
    - [Dehn 불변량](dehn-invariant.md): 모서리의 길이와 이면각을 텐서곱으로 짝지어 더한 양, 잘라 붙여도 바뀌지 않음, 정육면체의 0 과 정사면체의 6a ⊗ arccos(1/3), 부피가 같아도 잘라 붙일 수 없다는 Dehn 정리와 Sydler 정리
  - [면 격자](face-lattice.md): 다면체의 면을 포함관계로 놓은 격자, 조합적 동치, 다이아몬드 성질, 쌍대 다면체에서 뒤집히는 순서, 구간마다 짝수 등급과 홀수 등급의 수가 같은 Euler 순서집합
    - [Cauchy 강성 정리](cauchy-rigidity-theorem.md): 대응하는 면이 합동인 두 볼록 다면체가 합동이라는 정리, 이면각의 부호와 팔 보조정리, Euler 공식으로 부호 변화를 세는 증명, Dehn 의 무한소 강성, 볼록하지 않은 다면체의 반례. 그래프 개관의 강성 이론을 먼저 읽는다
      - [움직이는 다면체](flexible-polyhedra.md): 면 모양을 지킨 채 연속으로 모양이 바뀌는 닫힌 다면체, 모서리 3V−6 개의 자유도 계산과 Gluck 의 일반 강성, 자기 자신과 만나는 Bricard 팔면체, 매장인 Connelly 다면체와 꼭짓점 9 개의 Steffen 다면체, 부피가 바뀌지 않는다는 풀무 정리와 Sabitov 다항식, Dehn 불변량의 보존
      - [Alexandrov 다면체 정리](alexandrov-polyhedron-theorem.md): 다각형을 붙인 구면 꼴 곡면이 모든 점에서 각 결손이 0 이상이면 하나뿐인 볼록 다면체의 겉면이라는 정리, 정육면체 꼭짓점의 결손 π/2, 합이 4π 인 Descartes 결손 정리, Cauchy 강성 정리에서 나오는 유일성
  - [Rupert 정육면체](prince-ruperts-cube.md): 단위 정육면체에 뚫은 굴로 한 변 3√2/4 보다 작은 정육면체가 지나간다는 사실, 모서리 위 네 점으로 만드는 정사각형 단면과 (2,2,−1) 방향 그림자, 대각선 방향 육각형 그림자, 다섯 정다면체의 Rupert 성질과 그 성질이 없는 볼록 다면체
  - [자산 가격 결정의 기본 정리](fundamental-theorem-of-asset-pricing.md): 한 기간 시장에서 차익 거래가 없는 것과 모든 성분이 양수인 상태 가격 벡터가 있는 것의 동치, Stiemke 보조정리, 위험 중립 확률과 완비 시장의 가격 유일성
  - [Fourier–Motzkin 소거법](fourier-motzkin-elimination.md): 변수 하나의 위 한계와 아래 한계를 짝지어 지우는 부등식 연립의 사영, 모든 변수를 지워 얻는 Farkas 보조정리, 부등식 수의 증가와 정수해의 Omega 검사
- [Gordan 보조정리](gordan-lemma.md): 유리 다면 원뿔의 정수점이 유한 개의 Hilbert 기저로 생성된다는 정리, 기약 원소의 최소 기저
  - [Graver 기저](graver-basis.md): 정수 영공간에서 부호를 지키며 더 쪼갤 수 없는 벡터의 유한 집합, 부합 분해, 정수계획의 시험 집합, 격자 기저와 [Gröbner 기저](groebner-bases.md)와의 비교
- [Lagrange 승수법](lagrange-multipliers.md): 등식 제약 아래 극값점에서 목적함수의 기울기가 제약 기울기의 일차결합이라는 조건, 정칙점과 이계 조건
  - [평균-분산 포트폴리오](mean-variance-portfolio.md): 기대수익을 고정하고 수익률 분산을 최소화하는 자산 배분, 효율적 경계의 닫힌 꼴과 접점 포트폴리오
- [Lagrange 쌍대성](lagrange-duality.md): 제약을 쌍대변수로 옮기는 변환과 최적성 조건
  - [이차 계획법](quadratic-programming.md): 일차 제약 아래 이차 함수의 최소화, KKT 조건과 쌍대 문제, 활성 집합법
  - [압축 센싱](compressed-sensing.md): 미지수보다 적은 측정에서 희소해를 복원하는 $\ell\_1$ 최소화, 제한 등거리 성질

## 반복 알고리즘

먼저 읽을 갈래: 볼록성과 쌍대성. 먼저 읽을 것: [축약사상 고정점 정리](banach-fixed-point.md)(해석 개관), [확률근사](stochastic-approximation.md)(확률 개관). 시작 문서: [경사하강법](gradient-descent.md).

- [경사하강법](gradient-descent.md): 기울기 방향의 1 차 방법과 그 수렴률
  - [선탐색](line-search.md): 하강방향의 보폭을 정하는 Armijo 와 Wolfe 조건, Zoutendijk 조건과 전역 수렴
  - [Nesterov 가속법](nesterov-acceleration.md): 직전 변위를 더해 조건수 의존을 제곱근으로 낮추는 1 차 방법
  - [부분기울기법](subgradient-method.md): 꺾인 볼록 함수를 부분기울기 방향의 줄어드는 걸음으로 최소화하는 방법, 거리 부등식과 1/√K 률, Polyak 보폭
  - [온라인 볼록 최적화](online-convex-optimization.md): 손실을 모르는 채 점을 고르는 반복 게임의 후회, 선도자 따르기의 실패와 온라인 경사하강법의 √T 한계, 강볼록 손실의 로그 후회
    - [온라인 Newton 단계](online-newton-step.md): 받은 기울기의 외적을 모은 행렬로 휜 정도를 어림해 Newton 걸음을 옮기는 온라인 규칙, 지수 오목 손실의 이차 하한, n log T 후회, 로그 손실의 포트폴리오 선택
  - [거울 하강법](mirror-descent.md): 거리의 제곱 대신 Bregman divergence 로 걸음을 재는 1 차 방법, 확률 단체에서 차원 의존이 log n 인 수렴률
  - [엑스트라그레이디언트 방법](extragradient-method.md): 시험 걸음 자리의 기울기로 다시 걸어 안장점 문제의 회전을 수렴으로 바꾸는 반복, 단조 Lipschitz 변분 부등식의 수렴과 평균 반복의 O(1/k) 간격, Popov 방법. 단조 작용소(함수해석 개관)를 먼저 읽는다
  - [극값 탐색 제어](extremum-seeking-control.md): 식을 모르는 성능의 값만 재며 조절 변수를 사인파로 흔들고 복조한 평균을 기울기로 쓰는 제어, 기울기의 a/2 배 추정, 평균화와 Krstić–Wang 수렴 정리, 떨림이 만드는 손실, 최대 전력점 추종
- [근접 경사법](proximal-gradient-method.md): 미분 불가능한 볼록 항을 근접 연산자로 처리하는 반복, 연성 문턱과 ISTA(iterative shrinkage-thresholding algorithm)
  - [Moreau 포락](moreau-envelope.md): 꺾인 볼록 함수를 근접 연산자의 최솟값으로 매끄럽게 만든 함수, 기울기 공식과 Moreau 분해
    - [근접점 방법](proximal-point-method.md): 근접 연산자만 되풀이하는 반복, 도착점의 부분기울기로 밟는 음해적 걸음, 보폭에 상한이 없는 O(1/k) 수렴률과 증강 Lagrangian 방법
      - [증강 Lagrangian 방법](augmented-lagrangian-method.md): 제약 위반의 제곱 벌점에 승수를 더한 함수를 최소화하고 승수를 고치는 반복, 유한한 벌점 계수의 정확성과 쌍대 근접점 방법
  - [Douglas–Rachford 분할](douglas-rachford-splitting.md): 두 꺾인 볼록 함수의 근접 연산자를 번갈아 쓰고 반사로 잇는 반복, 고정점과 최소점의 대응, 부분공간에서의 cos θ 수렴률
  - [교대 방향 승수법](admm.md): 목적함수를 두 변수로 나누어 번갈아 최소화하고 승수로 제약을 맞추는 반복, 잔차와 수렴, Douglas–Rachford 분할
- [확률적 경사하강법](stochastic-gradient-descent.md): 기울기를 표본으로 추정하는 반복, 잡음 구간과 보폭 일정
  - [적응적 경사 방법](adaptive-gradient-methods.md): 좌표별 기울기 제곱의 누적으로 보폭을 나누는 AdaGrad, RMSProp, Adam
  - [분산 축소 경사법](variance-reduced-gradient-methods.md): 항별 기울기를 기억해 추정량의 분산을 없애는 SVRG(stochastic variance reduced gradient)와 SAGA
  - [Kiefer–Wolfowitz 절차](kiefer-wolfowitz.md): 함숫값만 관측할 때 차분으로 기울기를 추정하는 반복, 동시 섭동과 $t^{-1/3}$ 수렴
- [이분법](bisection-method.md): 양 끝의 부호가 다른 구간을 반씩 줄이는 근 찾기, 걸음 수가 구간 길이와 허용 오차로 정해지는 비 1/2 의 선형 수렴
- [Newton 법](newton-method.md): 2 차 정보를 쓰는 국소 이차수렴
  - [할선법](secant-method.md): 도함수 대신 최근 두 점의 분할 차분을 쓰는 반복, 황금비 차수의 수렴, 가위치법과 중근에서의 선형 수렴
    - [Brent 법](brent-method.md): 부호가 바뀌는 구간을 유지하며 역 이차 보간과 할선 걸음을 쓰고 믿을 수 없으면 이분하는 방법, 수렴 보장과 1.839 차수
    - [Ridders 법](ridders-method.md): 구간의 두 끝과 가운데의 함숫값에 지수함수를 곱해 한 직선 위에 놓고 그 영점으로 가는 방법, 걸음마다 절반 이하로 주는 구간과 지수 곱 직선에서의 정확성
    - [Anderson 가속](anderson-acceleration.md): 고정점 반복의 최근 g 값들을 잔차 결합이 가장 작아지는 비율로 섞는 가속, 깊이 1 에서 할선법과 같음, 선형 문제에서 [GMRES](gmres.md) 와의 대응
    - [Muller 법](muller-method.md): 최근 세 점을 지나는 이차식의 영점으로 움직이는 반복, 실수 초깃값에서 닿는 복소수 근과 1.839 차수
  - [중근에서의 Newton 법](newton-method-multiple-roots.md): 중복도 m 의 근에서 Newton 법이 비 1 − 1/m 로 느려지는 이유, 걸음에 m 을 곱한 반복과 f/f′ 에 쓴 Schröder 법의 이차 수렴, 중복도의 추정과 도달할 수 있는 정밀도
  - [Smale α 이론](smale-alpha-theory.md): 한 점에서의 값과 도함수로 Newton 걸음의 길이 β 와 휘는 정도 γ 를 곱한 α 를 계산해 그 점이 근사 영점임을 증명하는 판정, α 정리와 γ 정리
  - [Halley 법](halley-method.md): 값, 기울기, 이계도함수를 맞춘 쌍곡선의 영점으로 움직이는 반복, 삼차 수렴과 Householder 법, 극분해 반복
  - [신뢰영역 방법](trust-region.md): 2 차 모형을 믿을 반경 안에서 최소화하는 반복, 감소 비율로 반경을 갱신하는 전역 수렴
  - [비선형 최소제곱](nonlinear-least-squares.md): 잔차 제곱합의 최소화, Jacobi 행렬로 Hessian 을 근사하는 Gauss–Newton 과 감쇠를 더한 Levenberg–Marquardt
    - [번들 조정](bundle-adjustment.md): 카메라 모수와 3차원 점을 함께 고쳐 재투영 오차를 줄이는 문제, 블록 대각 점 블록을 Schur 보수로 소거한 축소 카메라 계, 닮음변환 7 자유도의 게이지, 강건 손실. 선형대수 개관의 기본 행렬과 Schur 보수를 먼저 읽는다
  - [준Newton 법](quasi-newton-methods.md): secant 조건으로 Hessian 근사를 갱신하는 BFGS(Broyden–Fletcher–Goldfarb–Shanno)와 그 제한 기억 판 L-BFGS, 초선형 수렴
  - [Newton–Krylov 방법](newton-krylov-methods.md): Newton 걸음의 선형계를 Jacobi 행렬과 벡터의 곱만 쓰는 반복법으로 대강 푸는 방법, 강제항과 선형·초선형·이차 수렴, Eisenstat–Walker 강제항, 차분 곱과 그 오차, 전역화와 전처리. 선형대수 개관의 GMRES 를 먼저 읽는다
  - [순차 이차 계획법](sequential-quadratic-programming.md): 제약 문제의 KKT 조건에 Newton 법을 쓴 반복, 이차 계획 부분문제, 국소 이차 수렴과 벌점 함수에 의한 전역화

## 선형·반정부호 계획법

먼저 읽을 갈래: 볼록성과 쌍대성. 먼저 읽을 것: [행렬식](determinants.md)(선형대수 개관), [그래프 색칠](graph-coloring.md), [매칭](matchings.md)(그래프 이론 개관), [Matroid](matroids.md)(조합론 개관), [Lyapunov 안정성](lyapunov-stability.md)(해석 개관). 시작 문서: [선형계획법](linear-programming.md).

- [선형계획법](linear-programming.md): 다면체 위의 선형 목적함수, 꼭짓점 최적성과 쌍대성
  - [Frank–Wolfe 알고리즘](frank-wolfe.md): 사영 대신 집합 위의 일차함수 최소화를 되풀이하는 1 차 방법, Frank–Wolfe 간격과 O(1/k) 수렴, 희소한 반복점
  - [기회 제약 계획법](chance-constrained-programming.md): 제약이 정해 둔 확률 이상으로 지켜지는 결정 가운데 비용이 가장 작은 것을 찾는 최적화, 정규 수요의 빵집과 두 점 수요의 볼록하지 않은 예, 정규 계수 반공간 제약의 이차 원뿔 형태, 로그 오목 분포에서의 볼록성, 조건부 위험가치 근사, 결합 제약의 분해. 확률 개관의 정규분포를 먼저 읽는다
- [단체법](simplex-method.md): 기저 허용해를 따라 이웃 꼭짓점으로 옮기는 피벗, 축소 비용과 비율 검사, Bland 규칙과 Klee–Minty 예
  - [쌍대 단체법](dual-simplex-method.md): 축소 비용이 모두 0 이하인 기저에서 음수인 기저 변수를 내보내고 쌍대 비율 검사로 들어올 변수를 고르는 피벗, 제약을 더한 문제를 원래 최적 기저에서 다시 푸는 방법
  - [선형 상보성 문제](linear-complementarity.md): 음 아닌 두 벡터의 좌표마다 한쪽이 0 인 일차 계, P 행렬과 유일성, Lemke 알고리즘
  - [타원체법](ellipsoid-method.md): 분리 초평면으로 자른 반타원체를 최소 타원체로 감싸는 반복, 부피 감소율과 선형계획법의 다항 시간, 분리와 최적화의 동치
  - [내점법](interior-point-method.md): 경계에서 발산하는 장벽을 더해 내부를 지나는 다항시간 해법
  - [Klee–Minty 입방체](klee-minty-cube.md): Dantzig 규칙의 단체법이 꼭짓점 2ⁿ 개를 모두 지나게 찌그러뜨린 입방체, 아래 면과 위 면의 경로를 잇는 귀납, 다른 피벗 규칙의 하한과 평활 분석
  - [평활 분석](smoothed-analysis.md): 가장 나쁜 입력에 작은 Gauss 잡음을 더한 기대 비용, 그림자 꼭짓점 규칙의 단체법과 최소 특이값의 평활 상계, 의사다항 알고리즘과의 동치
- [열 생성](column-generation.md): 열이 너무 많은 선형계획을 일부 열의 제한 주 문제에서 시작해 축소 비용이 음수인 열을 가격 결정 부분문제로 찾아 더하는 방법, 쌍대 절단평면으로서의 해석과 Farley 하한, 재단 문제와 분기 가격법
  - [Dantzig–Wolfe 분해](dantzig-wolfe-decomposition.md): 연결 제약으로 묶인 블록 각형 선형계획을 블록 꼭짓점의 볼록 결합 비율을 변수로 하는 주 문제로 바꾸는 방법, 블록별 가격 결정, Lagrange 상한과 정수 문제의 완화
- [Balinski 정리](balinski-theorem.md): d 차원 볼록 다면체의 그래프가 꼭짓점 d−1 개를 지워도 연결이라는 정리, 일차식의 증가 경로와 단순 다면체의 등호, Hirsch 추측의 반례
  - [Hirsch 추측](hirsch-conjecture.md): 극대면 n 개인 d 차원 다면체의 지름이 n−d 이하라는 추측, d 걸음 추측과의 동치, Santos 의 반례와 준다항식 상한
  - [Blind–Mani 정리](blind-mani-theorem.md): 단순 다면체의 그래프가 면 격자를 정한다는 정리, 싱크가 하나인 방향 붙이기와 Kalai 의 셈, h 벡터와 Dehn–Sommerville 관계식
  - [순환 다면체](cyclic-polytopes.md): 모멘트 곡선 위의 점으로 만든 다면체, 다항식의 부호로 극대면을 가르는 Gale 짝수 조건, 모든 꼭짓점 쌍이 모서리인 이웃성과 상계 정리
- [정수계획법](integer-programming.md): 정수 조건을 더한 선형계획, 분기한정과 절단평면
- [완전 단일모듈 행렬](totally-unimodular-matrices.md): 선형 완화가 정수해를 주는 제약행렬, Hoffman-Kruskal 정리와 Ghouila-Houri 판정
  - [균형 행렬](balanced-matrices.md): 홀수 순환 부분행렬이 없는 0, 1 행렬, 완전 단일모듈 행렬을 포함하는 부류, 채우기와 덮개 다면체의 정수성, 균형 하이퍼그래프의 최소최대 등식
- [전체 쌍대 정수성](total-dual-integrality.md): 모든 정수 목적함수에서 쌍대 문제가 정수해를 갖는 부등식계, Edmonds–Giles 정리와 Hilbert 기저, 매칭 다면체
- [Chvátal 계수](chvatal-rank.md): 절단평면을 몇 번 반복해야 정수 껍질에 닿는지 재는 값
- [반정부호 계획법](semidefinite-programming.md): 반정부호 행렬 위의 완화와 Goemans–Williamson 알고리즘
  - [행렬 완성](matrix-completion.md): 일부만 관측된 저계수 행렬을 핵노름 최소화로 복원하는 문제, coherence 조건과 정확 복원 정리
  - [Lovász 세타 함수](lovasz-theta.md): 독립수와 채색수 사이에 끼는 반정부호 계획값
  - [S 보조정리](s-lemma.md): 이차 부등식 하나에서 다른 이차 부등식이 따라 나오는 것과 음 아닌 결합의 존재가 동치라는 정리, Dines 정리로 하는 증명, 선형 행렬 부등식, 제약이 둘 이상일 때의 실패, 신뢰영역 부분문제. 선형대수 개관의 결합 수치 범위를 먼저 읽는다
    - [Kalman–Yakubovich–Popov 보조정리](kalman-yakubovich-popov-lemma.md): 전달 함수의 모든 진동수에서의 이차 부등식과 행렬 P 하나의 선형 행렬 부등식이 동치라는 정리, 저장 함수 x²로 보는 수동성, 양의 실수 보조정리, 절대 안정성과 H∞ 노름. 해석학 개관의 Lyapunov 안정성을 먼저 읽는다
      - [원 판정법](circle-criterion.md): 기울기 구간 안의 모든 시변 비선형 되먹임에 대한 절대 안정성을 전달 함수 곡선이 반평면이나 원판을 피하는지로 판정, 공통 이차 Lyapunov 함수와 [Nyquist 판정법](nyquist-criterion.md)과의 비교
        - [Popov 판정법](popov-criterion.md): 시불변 비선형 되먹임에서 (1+iωγ)G 의 진동수 조건과 Popov 곡선, Lur'e–Postnikov Lyapunov 함수, 원 판정법보다 넓은 기울기 범위와 Aizerman 추측
      - [유계 실수 보조정리](bounded-real-lemma.md): H∞ 노름이 γ 미만이라는 조건과 저장 함수 행렬 부등식의 동치, Hamilton 행렬의 고윳값으로 하는 이분 탐색, 작은 이득 정리와 H∞ 제어
        - [작은 이득 정리](small-gain-theorem.md): 되먹임으로 이은 두 장치의 이득의 곱이 1 미만이면 고리 안 신호의 에너지가 유계라는 정리, 지연의 크기와 무관한 안정성, 선형 시불변 판본의 보수성, 강건 안정성의 역, 원 판정법을 주는 고리 변환
          - [입력 대 상태 안정성](input-to-state-stability.md): 상태를 초기값이 사라지는 항과 입력 크기의 함수로 누르는 성질, 비교 함수, ISS Lyapunov 함수와의 동치, 선형계와 직렬 연결, 비선형 이득의 작은 이득 정리
      - [적분 이차 제약](integral-quadratic-constraints.md): 모르는 부분의 성질을 진동수 영역 이차 부등식으로 적은 승수, Megretski–Rantzer 안정성 정리, 원 판정법·Popov 판정법·작은 이득 정리의 승수, 최적화 알고리즘의 수렴률 분석
        - [Zames–Falb 승수](zames-falb-multipliers.md): 단조 비선형의 출력과 지연시킨 입력의 곱이 지연 없는 곱 이하라는 부등식, 1−H 꼴의 승수, 기울기 제한 되먹임의 안정성 판정, 원 판정법과 상수 이득 한계 사이의 범위, 이산시간 판본
- [안정집합 다면체](stable-set-polytope.md): 안정집합 지시벡터의 볼록 껍질, 홀수 사이클 부등식과 클릭 부등식, 완벽그래프 판정과 확장 복잡도
- [매칭 다면체](matching-polytope.md): 매칭 지시벡터의 볼록 껍질, 홀수 집합 부등식과 Edmonds 의 정리, 분리 문제와 지수적 확장 복잡도
- [확장 복잡도](extension-complexity.md): 변수를 더한 다면체의 사영으로 적을 때 필요한 부등식의 최소 개수, 슬랙 행렬의 음 아닌 계수와 같다는 Yannakakis 정리, 직사각형 덮개 하한, 상관 다면체와 매칭 다면체의 지수적 하한. 통신 복잡도(계산 개관)를 먼저 읽는다
  - [반정부호 계수](psd-rank.md): 음 아닌 행렬의 성분을 양의 반정부호 행렬의 내적으로 쓰는 분해의 최소 크기, 음 아닌 계수와 계수 사이의 부등식, (i−j)² 표의 크기 2 분해, Gouveia–Parrilo–Thomas 의 반정부호 확장 정리, 외판원 다면체의 지수 하한
- [Sherali–Adams 계층](sherali-adams-hierarchy.md): 제약에 변수의 곱을 곱해 선형화하는 완화의 열, 단계 n 에서 정수 껍질, Lovász–Schrijver 연산과 국소 분포
- [Lasserre 계층](lasserre-hierarchy.md): 모멘트 행렬의 반정부호 조건을 더한 완화의 열, 세타 몸체와 제곱합 증명서, 단계의 하한
- [부분모듈 함수](submodular-functions.md): 한계 이득이 줄어드는 집합 함수, 볼록인 Lovász 확장과 다항시간 최소화, 단조 함수의 탐욕적 최대화가 주는 1 − 1/e
  - [다모듈 다면체](polymatroids.md): 단조 부분모듈 함수가 정하는 다면체, 탐욕법이 주는 꼭짓점과 matroid 다면체, 교집합의 정수성과 최소최대 공식
  - [영향력 최대화](influence-maximization.md): 확산 모형에서 퍼지는 정점 수의 기댓값을 최대로 하는 시작점 k 개, 무작위 부분그래프로 보이는 부분모듈성과 탐욕법의 1 − 1/e
- [부분모듈 흐름](submodular-flows.md): 집합마다 들어오는 양에서 나가는 양을 뺀 값을 교차 부분모듈 한도로 묶은 흐름, 순환과 방향 뒤집기의 예, Edmonds–Giles 의 전체 쌍대 정수성과 교차 풀기 증명, 정수 흐름. 먼저 전체 쌍대 정수성을 읽는다

## 게임과 균형

먼저 읽을 갈래: 볼록성과 쌍대성. 먼저 읽을 것: [Brouwer 고정점 정리](brouwer-fixed-point.md)(위상 개관), [Kakutani 고정점 정리](kakutani-fixed-point.md)(위상 개관), [Lyapunov 안정성](lyapunov-stability.md)(해석 개관), [Bayes 정리](bayes.md)(확률 개관), [Jensen 부등식](jensen-inequality.md)(확률 개관), [동적 계획법](dynamic-programming.md)(계산 개관), [할당 문제](assignment-problem.md)(그래프 개관), [Markov 결정 과정](markov-decision-process.md)(확률 개관), [최상위 거래 순환](top-trading-cycles.md)(그래프 개관). 시작 문서: [Nash 균형](nash-equilibrium.md).

- [Nash 균형](nash-equilibrium.md): 전략형 게임의 혼합전략 균형, 고정점 논증과 minimax 값, 계산의 복잡도
  - [부분게임 완전 균형](subgame-perfect-equilibrium.md): 차례로 두는 게임에서 모든 부분게임에 균형인 전략 조합, 역진 귀납과 Kuhn 정리, 한 번 이탈 원리, Zermelo 정리, 최후통첩 게임과 Stackelberg 경쟁
    - [떨리는 손 완전 균형](trembling-hand-perfect-equilibrium.md): 상대가 작은 확률로 실수해도 최선인 균형, 완전히 섞인 전략의 극한과 섭동 게임, Selten 의 존재 정리, 약하게 지배되는 전략의 배제, 대리인 전략형에서 부분게임 완전 균형의 함의, 적절 균형과 순차 균형
    - [반복 게임](repeated-games.md): 같은 게임을 할인하며 무한히 되풀이할 때 방아쇠 전략으로 유지되는 협력, 죄수의 딜레마의 조건 δ ≥ 1/2, 최소최대 값, Friedman 과 Fudenberg–Maskin 의 포크 정리, 담합 유지 조건 δ ≥ 1 − 1/n
    - [열 형식](sequence-form.md): 차례 게임의 전략을 자기 수의 열마다의 확률로 적은 실현 계획, 나무 크기의 일차 제약과 쌍선형 이득, 두 사람 영합 게임의 균형을 구하는 나무 크기의 선형계획, 일반합 게임의 선형 상보성 문제
      - [초과 간격 기법](excessive-gap-technique.md): 최선 응답의 최댓값을 근접 함수로 매끄럽게 하고 두 근사 사이의 간격 조건을 지키며 온도를 줄이는 1차 방법, 1/T 규모의 쌍대 간격, 열 형식 다면체 위의 근접 함수, 반사실적 후회 최소화와의 비교. Nesterov 가속법을 먼저 읽는다
  - [Bayes 게임](bayesian-games.md): 자기 유형만 알고 남의 유형은 공통 사전분포로 아는 게임, 유형에서 행동으로 가는 전략과 Bayes–Nash 균형, Harsanyi 변환과 존재, 첫째 가격 경매의 균형 (n−1)v/n, 혼합전략의 순화
  - [신호 게임](signaling-games.md): 유형을 아는 쪽이 보낸 행동으로 상대가 유형을 짐작하는 게임, 완전 Bayes 균형, Spence 교육 신호의 분리 균형과 합동 균형, 직관적 기준, Crawford–Sobel 의 비용 없는 신호
    - [순차 균형](sequential-equilibrium.md): 정보집합마다 마디의 믿음을 두고 모든 차례에서 최선을 요구하는 균형, 완전히 섞인 전략의 극한으로 정한 믿음의 일관성과 Selten 의 말 게임
  - [Bayes 설득](bayesian-persuasion.md): 미리 정한 신호 구조로 상대의 사후확률을 움직이는 문제, 검사와 판사의 선고 확률 0.6, Bayes 타당성과 분할 보조정리, 오목 덮개로 적는 Kamenica–Gentzkow 의 최적값, 모두 밝히기와 밝히지 않기, 약속의 역할, 정보 설계
  - [공통 지식](common-knowledge.md): 모두가 알고 안다는 것을 끝없이 아는 사건, 정보 분할의 앎 연산자와 만남에 의한 판정, 진흙 묻은 아이들, 공통 사전분포에서 사후확률이 공통 지식이면 같다는 Aumann 의 동의 정리, 사후확률을 주고받는 대화, 거래 없음 정리
    - [전역 게임](global-games.md): 이득을 정하는 값을 잡음 섞인 신호로 보는 조정 게임, 두 투자자의 문턱 1/2, 문턱 전략과 위험 우월, Carlsson–van Damme 의 유일 균형, Laplace 믿음, 공통 지식이 끊기는 사슬, 통화 공격과 예금 인출
  - [계시 원리](revelation-principle.md): 어떤 규칙의 균형 결과든 정직한 신고가 균형인 직접 메커니즘으로 낼 수 있다는 원리, 메시지 집합과 결과 함수, Bayes 유인 양립과 전략 방지, Myerson 의 Bayes–Nash 판과 Gibbard 의 지배전략 판, 다른 균형과 약속과 신고 길이의 한계
    - [선별](screening.md): 정보가 없는 쪽이 품질과 값의 메뉴로 유형을 가려내는 문제, 두 유형 예의 품질 1/2 과 정보 지대, 단일 교차 조건, 단조성과 포락선 식, 가상 유형에 의한 최적 메뉴, 위쪽 무왜곡과 아래쪽 왜곡, Rothschild–Stiglitz 경쟁 선별
    - [Nash 구현](nash-implementation.md): 모든 Nash 균형이 바라는 결과를 내는 메커니즘의 존재, 솔로몬 왕의 문제, Maskin 단조성의 필요성과 거부권 없음을 더한 충분성, Muller–Satterthwaite 정리, 벌금을 쓰는 부분게임 완전 구현
  - [기대효용](expected-utility.md): 결과마다 정한 수의 기댓값으로 복권을 비교하는 방법, von Neumann–Morgenstern 공리와 표현 정리, 오목성과 위험 회피, 확실성 등가와 위험 프리미엄, Arrow–Pratt 계수와 Pratt 정리, Allais 역설
    - [전망 이론](prospect-theory.md): 기준점에서의 이득과 손실을 다른 함수로 재고 확률에 가중치를 씌운 선택 모형, 손실 회피 계수 2.25, 확률 가중 함수, 누적 전망 이론과 1차 확률 지배의 보존, 네 갈래의 위험 태도, Allais 역설과 확실성 효과
    - [주관적 기대효용](subjective-expected-utility.md): 확률이 주어지지 않은 선택에서 선호로부터 주관적 확률과 효용을 함께 정하는 방법, 행위와 비교 확률, Savage 공리와 표현 정리, Anscombe–Aumann 정리, 조건부 선호와 Bayes 갱신
    - [모호성 회피](ambiguity-aversion.md): 확률을 모르는 불확실성을 더 싫어하는 태도, Ellsberg 역설과 Savage 의 확실성 원리, 분포 집합의 최소 기대효용과 Gilboa–Schmeidler 정리, Choquet 적분과 볼록 용량의 핵
  - [도덕적 해이](moral-hazard.md): 행동을 볼 수 없는 대리인에게 결과에 따른 임금으로 노력을 끌어내는 계약, 유인 조건과 참여 조건, 최선과 차선, 위험 중립 대리인에게 팔기, 우도비로 적는 Mirrlees–Holmström 조건, Jensen 부등식의 위험 비용, 정보성 원리
  - [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md): 두 사람 영합 게임에서 혼합전략의 아래 값과 위 값이 같다는 정리, 선형계획 쌍대성에 의한 증명, 안장점의 교환 가능성, Sion 의 일반화, 곱셈 가중치 학습에 의한 근사
    - [확률 게임](stochastic-games.md): 매 회의 수가 이득과 다음 상태를 정하는 영합 게임, 앞으로의 값을 더한 행렬 게임으로 만든 Shapley 연산자의 축약성, 정상 최적 전략, 값 반복, Big Match 와 할인하지 않는 값, 정상 Nash 균형의 존재
    - [Blotto 게임](colonel-blotto-game.md): 같은 병력을 여러 전장에 나눠 더 많이 보낸 전장을 이기는 영합 게임, 정해 둔 나눔이 지는 이유, 주변분포가 0 부터 2X/n 까지 균등한 균형, 반구를 내려 만드는 Borel 의 구성, 병력이 다른 경우의 Roberson 해, 주변분포 선형계획
    - [Blackwell 접근 가능성 정리](blackwell-approachability.md): 되풀이하는 게임의 보수가 벡터일 때 평균을 볼록집합으로 끌고 가는 전략, 반공간 조건과 1/√T 수렴, 상대의 혼합전략마다 응답이 있으면 접근 가능하다는 특징짓기, 후회 최소화와 상관균형
  - [Lemke–Howson 알고리즘](lemke-howson.md): 두 사람 게임의 균형을 최선 응답 다면체의 꼭짓점을 따라 찾는 보충 피벗, 균형 개수의 홀수성
  - [가격 무정부](price-of-anarchy.md): 가장 나쁜 균형의 사회적 비용과 최적 비용의 비, 아핀 지연에서 $4/3$ 유계와 Braess 역설
  - [Vickrey 경매](vickrey-auction.md): 최고 입찰자가 둘째 가격을 내는 봉인 경매, 진실한 입찰의 약우월성, 균등 가치의 기대 수입 (n−1)/(n+1) 과 수입 동등성, 유보 가격과 VCG 메커니즘
    - [수입 동등성 정리](revenue-equivalence-theorem.md): 배분 규칙이 같은 경매들의 기대 수입이 같다는 정리, 포락선 논증의 기대 지불액 식, 첫째 가격과 전원 지불 경매의 균형 입찰액, 가상 가치와 최적 경매
      - [소모전](war-of-attrition.md): 버티는 동안 둘 다 비용을 내고 먼저 포기한 쪽이 지는 게임, 순수전략 균형, 포기율 c/V 의 지수분포 균형과 가치 전부의 소진, 둘째 가격 전원 지불 경매와 사적 가치의 균형 입찰액
      - [순차 가격 게시](sequential-posted-pricing.md): 손님을 차례로 만나 손님마다 정한 가격을 보이는 판매, 가상 가치에 예언자 부등식을 써서 얻는 최적 경매 수입의 절반, 순서를 고를 때의 1−1/e 과 사전 완화, 익명 가격의 1/e. 확률 개관의 예언자 부등식을 먼저 읽는다
    - [VCG 메커니즘](vcg-mechanism.md): 가치 합을 최대로 하는 결과와 남이 잃은 가치만큼의 지불, Groves 메커니즘의 진실성과 Clarke 피벗 규칙의 개인 합리성, Green–Laffont 특징짓기와 Myerson–Satterthwaite 정리, 묶음 경매의 낮은 수입과 담합
      - [Myerson–Satterthwaite 정리](myerson-satterthwaite-theorem.md): 서로의 가치를 모르는 두 사람의 거래에서 사후 효율, Bayes 유인 양립, 개인 합리성, 예산 균형을 함께 만족하는 메커니즘이 없다는 정리, 균등분포의 부족분 1/6 과 최선의 거래 조건 v ≥ c + 1/4
      - [조합 경매](combinatorial-auctions.md): 물건의 묶음에 금액을 거는 경매, 동시 오름 경매의 노출 문제, 가중 집합 묶음인 승자 결정 문제와 근사 불가능성, 핵과 최소 수입 핵 지불, 총대체재 조건에서 VCG 지불의 핵 포함
  - [복제자 방정식](replicator-equation.md): 전략 비율이 평균보다 나은 만큼 느는 단체 위의 미분방정식, 대칭 Nash 균형과 평형점, 상대 엔트로피를 Lyapunov 함수로 쓴 진화적으로 안정한 전략의 점근 안정성, 가위바위보의 닫힌 궤도
    - [Fisher 자연선택 기본 정리](fisher-fundamental-theorem.md): 평균 적합도의 증가 속도가 적합도의 분산이라는 정리, 이배체 대칭 적합도에서의 단조성, 빈도 의존 적합도의 반례와 Price 방정식
      - [Price 방정식](price-equation.md): 형질 평균의 변화를 자손 수와의 공분산과 전달 항으로 나눈 항등식, 집단 사이와 집단 안의 선택, Hamilton 규칙 rb>c
  - [가상 플레이](fictitious-play.md): 상대의 과거 빈도에 최적반응을 내는 학습, 영합 게임에서의 Robinson 수렴과 Shapley 반례, 최적반응 동역학의 미분 포함으로 보는 Benaïm–Hofbauer–Sorin 방법
  - [잠재 게임](potential-games.md): 누구의 개선이든 함께 올리는 함수가 있는 게임, 유한 개선 성질과 순수전략 균형, 혼잡 게임과의 동치, 로그 선형 학습의 Gibbs 정상분포
  - [Cournot 경쟁](cournot-competition.md): 회사들이 생산량을 동시에 정하고 총생산량이 가격을 정하는 게임, 선형 수요의 균형 (a−c)/((n+1)b), 가격과 비용의 차를 점유율과 탄력성으로 적는 식과 HHI, 선형 수요의 잠재 함수, 회사 넷 이상에서 최적반응 조정의 발산
    - [Bertrand 경쟁](bertrand-competition.md): 회사들이 값을 동시에 정하고 손님이 가장 싼 곳에서 사는 게임, 회사 둘만으로 값이 원가까지 내려가는 균형, 다른 원가의 균형, 생산 능력을 먼저 정하면 Cournot 결과가 나온다는 Kreps–Scheinkman 정리, Hotelling 모형의 균형 c + t, 담합 유지 조건 δ ≥ 1 − 1/n
- [상관균형](correlated-equilibrium.md): 공통 신호를 보고 행동을 고르는 균형, 선형계획 표현과 후회 최소화의 수렴
  - [곱셈 가중치 절차](multiplicative-weights.md): 누적 손실의 지수로 가중치를 두는 온라인 절차, $O(\sqrt{T\log n})$ 후회 상한과 선형계획 근사해
    - [Fixed Share](fixed-share.md): 매 회 가중치의 일부를 고르게 나누어 최선의 조언자가 바뀌어도 따라가는 규칙, 전환하는 비교 대상과 추적 후회, Markov 사전분포의 혼합, k 번 전환에 대한 후회 상한
      - [적응 후회](adaptive-regret.md): 모든 연속 구간에서 그 구간의 최선 조언자와 견준 후회의 최댓값, 공유 단계에서 오는 Fixed Share 의 구간 후회, 추적 후회와의 관계, 기초 알고리즘을 여러 번 시작하는 Follow the Leading History, 길이 τ 인 구간마다 √(τ log T) 인 강한 적응
    - [섭동된 선도자 따르기](follow-the-perturbed-leader.md): 손실 합에 무작위 섭동을 더한 뒤 최솟값을 고르는 규칙, 선도자 되기 보조정리와 Kalai–Vempala 의 √T 후회, Gumbel 섭동과 Hedge 의 일치, 선형 최소화 신탁만 쓰는 온라인 최단경로
    - [집계 알고리즘](aggregating-algorithm.md): 예보자들의 손실 지수로 가중치를 두고 섞은 손실을 넘지 않는 예측을 고르는 규칙, 혼합 가능성과 대입 함수, 회차 수와 무관한 ln n/η 후회, 로그 손실과 제곱 손실, 지수 오목성과의 관계
      - [Vovk–Azoury–Warmuth 예측자](vovk-azoury-warmuth.md): 이번 입력의 답을 0 으로 놓고 푼 능형회귀로 내는 온라인 선형 예측, 답의 범위만으로 정해지는 d ln T 규모의 후회 상한, 정규 사전분포의 집계 알고리즘
    - [배증 기법](doubling-trick.md): 길이가 두 배씩 느는 구간마다 규칙을 다시 시작해 회차 수를 모르는 채로 제곱근 규모 후회를 지키는 방법
  - [후회 맞추기](regret-matching.md): 행동마다 쌓인 양의 후회에 비례해 고르는 규칙, 매개변수 없는 √((m−1)T) 외부 후회 상한, Hart–Mas-Colell 절차와 상관균형으로의 수렴, 후회 맞추기+ 와 CFR
    - [반사실적 후회 최소화](counterfactual-regret-minimization.md): 상대의 패를 모르는 차례 게임에서 정보집합마다 반사실적 값으로 후회를 쌓아 후회 맞추기를 돌리는 반복 알고리즘, 전체 후회의 정보집합별 분해, 영합 게임에서 평균 전략의 근사 균형 수렴, CFR+ 와 표본 CFR, 고정 베팅 홀덤
  - [교환 후회](swap-regret.md): 고른 행동마다 바꿀 행동을 따로 정해 얻었을 이득, 외부 후회와 내부 후회의 사이, 모두가 줄이면 상관균형, 외부 후회 절차 m 개와 정상분포로 만드는 Blum–Mansour 환원
- [Shapley 값](shapley-value.md): 모든 도착 순서에서 늘린 가치를 평균한 협력 게임의 배분, 네 공리에 의한 유일성과 Harsanyi 배당, Bondareva–Shapley 의 핵 조건과 볼록 게임의 핵, 투표 권력 지수와 SHAP
  - [Banzhaf 지수](banzhaf-index.md): 다른 사람이 동전으로 찬반을 정할 때 내 표가 결과를 가르는 확률, Shapley–Shubik 지수와의 가중치 차이, Dubey–Shapley 특징짓기, 권력이 없는 의석과 Penrose 제곱근 법칙
  - [Nucleolus](nucleolus.md): 연합의 불만을 큰 것부터 사전식으로 최소화한 배분, Schmeidler 의 존재와 유일성, 핵 안의 위치, 선형계획의 열, Talmud 의 파산 분배
    - [협상 집합](bargaining-set.md): 모든 항의에 맞항의가 있는 전가의 집합, 쌍마다 잉여를 맞춘 kernel, nucleolus 와 핵을 포함한다는 것과 Davis–Maschler 정리, 볼록 게임에서 핵과 같아지는 것
  - [von Neumann–Morgenstern 안정 집합](von-neumann-morgenstern-stable-sets.md): 서로 지배하지 않고 밖의 전가를 모두 지배하는 전가들의 집합, 다수결 게임의 대칭 안정 집합과 차별적 안정 집합, 핵의 포함과 유일성, 볼록 게임, 안정 집합이 없는 Lucas 의 10 인 게임
  - [Myerson 값](myerson-value.md): 그래프에서 이어진 조각끼리만 벌도록 고친 게임의 Shapley 값, 성분 효율성과 연결의 두 끝이 같은 만큼 잃는 공정성에 의한 유일성, 우가법 게임에서 연결의 안정성, 망 형성 모형의 배분 규칙
    - [위치 값](position-value.md): 연결을 참가자로 보는 게임의 Shapley 값을 두 끝이 반씩 나눈 배분, 성분 효율성, 공정성이 깨지는 예와 연결 기여의 균형에 의한 유일성
    - [쌍 안정성](pairwise-stability.md): 혼자 연결을 끊거나 둘이 함께 연결을 맺어 이득을 보는 사람이 없는 망, 연결 모형의 효율적인 망(완전그래프, 별, 빈 망), 비용이 직접 이득보다 크면 효율적인 별이 유지되지 않는 어긋남, 배분 규칙으로 맞출 수 없다는 Jackson–Wolinsky 정리
    - [Bala–Goyal 망 형성 모형](bala-goyal-model.md): 혼자 비용을 내고 거는 연결로 정보를 받는 게임, 일방 흐름의 엄격한 Nash 망인 바퀴와 양방 흐름의 중심이 비용을 내는 별, 효율적인 나무와 빈 망의 어긋남, 관성 있는 최적반응 동역학의 수렴
  - [Owen 값](owen-value.md): 같은 무리의 참가자가 붙어서 오는 도착 순서만 평균한 Shapley 값, 무리 몫의 합이 몫 게임의 Shapley 값이라는 것, 효율성과 두 층의 대칭성에 의한 유일성, 정당 투표와 두 단계 비용 분담
  - [할당 게임](assignment-game.md): 사는 사람과 파는 사람이 짝지어 이득을 돈으로 나누는 협력 게임, 핵과 할당 문제의 쌍대 최적해, 격자 구조와 양쪽에 가장 유리한 점, 한계 기여와 VCG, 오름 경매와 경쟁 균형
- [Nash 협상 해](nash-bargaining-solution.md): 결렬점보다 더 얻는 이득의 곱을 최대로 하는 합의안, 네 공리에 의한 유일성과 여분의 반분, Kalai–Smorodinsky 해, Rubinstein 의 번갈아 제안하기와 할인이 사라지는 극한
- [Fisher 시장](fisher-markets.md): 예산을 가진 사람들이 나눌 수 있는 물건을 사는 시장의 균형 가격, 예산을 가중치로 한 로그 효용 합의 볼록 계획과 Eisenberg–Gale 정리, 균형 가격의 유일성, 같은 예산의 경쟁 균형의 선망 없음, 비례 반응 동역학
  - [Walras 균형](walrasian-equilibrium.md): 서로 가진 물건을 바꾸는 교환 경제에서 초과수요를 0 으로 만드는 가격, Walras 법칙, Brouwer 고정점에 의한 Arrow–Debreu 존재 정리, 제1·제2 후생 정리, 총대체재의 유일성과 안정성, Scarf 의 불안정 예
    - [Debreu–Scarf 정리](debreu-scarf-theorem.md): 교환 경제의 핵, 같은 유형의 같은 몫, 복제를 늘리면 핵이 Walras 균형 배분으로 줄어드는 정리
- [순차 독재](serial-dictatorship.md): 줄 선 순서대로 남은 물건 가운데 가장 좋은 것을 가져가는 배정, Pareto 효율성과 전략 무관성, 무작위 순서와 최상위 거래 순환의 동치, Svensson 의 특징짓기, 확률 직렬 규칙

## 최적 수송

먼저 읽을 갈래: 볼록성과 쌍대성. 먼저 읽을 것: [약수렴](weak-convergence.md)(확률 개관), [KL divergence](kl-divergence.md)(정보이론 개관), [Itô 적분](ito-integral.md)(확률 개관), [멱 도형](power-diagrams.md)(계산 개관). 시작 문서: [최적 수송](optimal-transport.md).

- [최적 수송](optimal-transport.md): 분포를 옮기는 최소 비용과 Kantorovich 쌍대성
  - [반이산 최적 수송](semi-discrete-optimal-transport.md): 밀도를 점들로 옮기는 최적 사상이 몫을 맞춘 멱 도형이라는 것, 오목 쌍대 함수, 볼록 조각별 일차 Brenier 퍼텐셜, Laplace 행렬인 질량의 미분과 감쇠 Newton 법
- [Sinkhorn 알고리즘](sinkhorn.md): 엔트로피 항을 더해 행렬 스케일링으로 푼다
  - [불균형 최적 수송](unbalanced-optimal-transport.md): 질량이 보존되지 않는 경우로의 확장
- [Wasserstein 기울기 흐름](wasserstein-gradient-flow.md): 확률분포 공간 위의 기울기 흐름과 [Fokker–Planck 방정식](fokker-planck.md)

## 최적 제어

먼저 읽을 갈래: 볼록성과 쌍대성. 먼저 읽을 것: [동적 계획법](dynamic-programming.md)(계산 개관), [가제어성](controllability.md), [Sylvester 방정식](sylvester-equation.md)(선형대수 개관), [Brouwer 차수](brouwer-degree.md)(위상 개관), [Barbalat 보조정리](barbalat-lemma.md)(해석 개관), [Nyquist 판정법](nyquist-criterion.md)(복소해석 개관). 시작 문서: [선형 이차 조절기](linear-quadratic-regulator.md).

- [PID 제어](pid-control.md): 오차와 그 누적과 변화율의 상수배를 더한 입력, 적분 동작이 정상 상태 오차를 없애는 끝값 정리 계산, 이득으로 닫힌 고리 극을 놓는 PI 설계, 거른 미분, 적분 포화, Ziegler–Nichols 조율
  - [내부 모형 원리](internal-model-principle.md): 목표값과 외란을 만드는 동역학의 극을 제어기가 가져야 오차가 0 으로 간다는 원리, 신호 생성 다항식과 조정의 조건, 장치가 바뀌어도 조정이 유지되는 Francis–Wonham 정리, 장치 영점의 장애, 공진 제어기와 반복 제어. 복소해석 개관의 [Bode 감도 적분](bode-sensitivity-integral.md)을 함께 읽는다
  - [Smith 예측기](smith-predictor.md): 지연이 없는 모형의 출력으로 되먹임해 지연을 특성방정식에서 없애는 제어기, 1 초 지연에서 불안정해지는 PI 고리와 1 초 늦춘 응답, 지연 오차에 대한 작은 이득 조건, 불안정한 장치의 내부 불안정, Youla 매개화의 Q 로 쓴 꼴
  - [반복 학습 제어](iterative-learning-control.md): 같은 작업을 되풀이하는 계에서 지난 시행의 오차를 다음 입력에 더하는 방법, 세 번 만에 오차가 0 이 되는 예, 아래 삼각 [Toeplitz 행렬](toeplitz-matrices.md)로 들어 올린 계, 오차 전파 I−PL, |1−γCB|<1 의 Arimoto 조건, 과도 증가와 노름 조건
    - [반복 제어](repetitive-control.md): 한 주기 전의 입력에 한 주기 전의 오차를 걸러 더하는 되먹임, 비례 되먹임이 주기마다 같은 오차를 남기는 예, 모든 고조파의 극을 가진 반복 보상기 1/(1−z⁻ᴺ), 주기 사이의 오차 전파, 1−LG 의 크기가 1 미만이라는 수렴 조건, Q 필터
  - [적분기 와인드업 방지](anti-windup.md): 입력이 포화된 동안 적분값이 쌓이지 않게 하는 방법, 히터 예에서 0.958 의 넘침을 0.834 로 줄이는 역계산, 조건부 적분, 포화 중 적분 상태의 수렴값, 추적 시간 상수의 선택
- [앞섬–뒤짐 보상기](lead-lag-compensator.md): 영점 하나와 극 하나로 위상이나 낮은 주파수 이득을 고치는 제어기, 위상 여유 18° 를 51.8° 로 늘리는 예, 기하평균 주파수의 최대 위상 arcsin((p−z)/(p+z)), 높은 주파수 잡음, PID 제어의 극한. 복소해석 개관의 Bode 선도를 먼저 읽는다
- [기술 함수](describing-function.md): 비선형 소자를 사인파 진폭마다의 기본 진동수 이득으로 바꾼 것, 계전기 되먹임에서 어림한 진폭 1/(2π) 와 주기 2π/√3, 포화 소자의 기술 함수, 조화 균형 방정식, 높은 조화가 줄어드는 어림의 근거, 극한 순환의 안정성, 계전기 자동 조율
- [Youla 매개화](youla-parametrization.md): 장치를 안정화하는 제어기 전체를 안정한 전달 함수 Q 하나로 늘어놓는 방법, 내부 안정성, 서로소 분해와 Bézout 항등식, 감도 함수가 Q 에 대해 일차식이 되는 것, 불안정한 극과 영점의 보간 제약, 볼록 설계와 모형 맞춤
  - [내부 모형 제어](internal-model-control.md): 제어기 안의 모형 출력과 측정값의 차이만 되먹임하는 구조, 1/(s+1) 에서 빠르기 λ 하나로 정해지는 PI 제어기, T=GQ 와 S=1−GQ 의 일차식, 영점과 지연을 남기는 설계 절차, 자동으로 생기는 적분 동작, 1차 지연 장치의 PI 규칙, 모형 오차의 작은 이득 조건
- [선형 이차 조절기](linear-quadratic-regulator.md): 선형계에서 상태 이탈과 입력 크기의 이차 비용을 최소화하는 되먹임, Riccati 재귀와 대수 Riccati 방정식, [Kalman 필터](kalman-filter.md)와의 쌍대성
  - [대수 Riccati 방정식](algebraic-riccati-equation.md): 무한 구간 조절기의 이득을 주는 행렬 방정식, Hamilton 행렬의 고윳값으로 안정화 해를 고르는 방법, Schur 방법과 Newton–Kleinman 반복
    - [H∞ 제어](h-infinity-control.md): 외란이 출력에서 커지는 배율의 최댓값을 γ 미만으로 누르는 제어기, γ⁻² 항이 더해진 상태 되먹임 Riccati 방정식과 제곱 완성 증명, 두 Riccati 방정식과 스펙트럼 반지름 조건의 출력 되먹임 정리, γ→∞ 극한의 [선형 이차 Gauss 제어](linear-quadratic-gaussian-control.md)
      - [H∞ 고리 모양 다듬기](h-infinity-loop-shaping.md): 개루프 이득의 모양을 가중치로 정한 뒤 정규화 서로소 인수 오차에 대한 안정 여유가 가장 큰 제어기를 구하는 설계, 작은 이득 정리로 본 강건 안정성, Riccati 해 두 개로 적히는 최대 여유 1/√(1+ρ(XZ)), 적분기에서 이득 1 이 주는 여유 0.707
        - [ν 간격 거리](nu-gap-metric.md): 두 장치의 주파수 응답을 구면에 올려 잰 거리의 최댓값에 감김 조건을 더한 0 과 1 사이의 거리, 거리가 안정 여유보다 작으면 같은 제어기가 두 장치를 안정하게 한다는 정리와 그 역, 여유의 arcsin 부등식
      - [구조 특이값](structured-singular-value.md): 대각 꼴처럼 모양이 정해진 오차 가운데 I−MΔ 를 특이하게 만드는 가장 작은 것의 크기의 역수, 스펙트럼 반지름과 가장 큰 특이값 사이의 값, 척도 행렬로 구하는 볼록 상계와 2S+F≤3 의 등식, 진동수별 μ 의 상한으로 적히는 강건 안정성 정리, 강건 성능, NP-난해성, D–K 반복
  - [모형 예측 제어](model-predictive-control.md): 매 시각 상한을 조건으로 둔 유한 구간 이차 계획을 풀어 첫 입력만 쓰는 되먹임, 벽 앞의 수레에서 잘라 쓴 조절기와의 비교, 제약이 없을 때 조절기와 같다는 것, 종단 집합으로 하는 재귀적 가능성과 안정성, 조각별 일차인 명시적 해
    - [관 기반 모형 예측 제어](tube-based-mpc.md): 유계 외란이 있는 계에서 강건 불변집합만큼 조인 제약으로 계획 궤적을 구하고 어긋남을 되먹임으로 줄이는 방법, Minkowski 합과 Pontryagin 차, 재귀적 가능성과 집합으로의 수렴, 가장 작은 불변집합
    - [경제적 모형 예측 제어](economic-mpc.md): 목표와의 거리 대신 이윤 같은 실제 비용을 최소화하는 방법, 최적 정상 상태와 종단 등식 조건, 회전한 비용과 저장 함수로 정의되는 소산성, 최적해의 보존, 엄격한 소산성 아래의 점근 안정성, 평균 비용의 상계, 정상 운전의 최적성
      - [턴파이크 성질](turnpike-property.md): 구간이 긴 최적 궤적이 양 끝의 짧은 구간을 빼고 최적 정상 상태 가까이에 머무는 성질, 엄격한 소산성과 유계 저장 함수에서 벗어난 시각 수의 상계, 지수 턴파이크, 종단 조건 없는 예측 제어의 수렴
    - [확률적 모형 예측 제어](stochastic-mpc.md): 외란을 확률분포로 두고 제약을 정해 둔 확률 이상으로 지키게 하는 방법, 기회 제약, 정규 외란에서 분위수와 표준편차만큼 조인 확정적 등가식, 분포를 모를 때의 Cantelli 계수, 결합 기회 제약, 재귀적 가능성
  - [선형 이차 Gauss 제어](linear-quadratic-gaussian-control.md): 잡음 섞인 측정만 받는 선형계에서 Kalman 필터의 추정값에 조절기 이득을 곱하는 최적 제어, 분리 원리, 황금비 예의 평균 비용 √5, 최소 평균 비용의 분해, 닫힌 계의 고윳값, 안정 여유가 보장되지 않는 Doyle 의 예. 통계 개관의 Kalman 필터를 먼저 읽는다
    - [루프 전달 회복](loop-transfer-recovery.md): 입력 쪽 잡음을 크게 가정한 Kalman 필터로 출력 되먹임 고리를 상태 되먹임 고리에 가깝게 하는 설계, 위치만 재는 수레에서 이득 배율 상한 3 이 잡음 세기와 함께 커지는 예, 최소 위상 장치에서의 Doyle–Stein 극한, 오른쪽 반평면 영점의 장애, 측정 잡음 증폭, 출력 쪽 회복
- [되먹임 선형화](feedback-linearization.md): 비선형 항을 입력으로 지워 닫힌 계를 선형계로 만드는 설계, 진자의 중력 항을 지우는 예, [Lie 미분](lie-derivative.md)과 상대 차수, 정규형과 영 동역학, 최소 위상 계의 국소 안정화, 상태 선형화의 조건
  - [미분 평탄성](differential-flatness.md): 상태와 입력이 한 출력과 그 도함수들의 함수로 적히는 성질, 진자를 1 초 만에 옮기는 입력을 미분만으로 구하는 궤적 계획, 동적 되먹임 선형화와의 관계, 바퀴 달린 수레
- [역진 설계](backstepping.md): 입력이 적분기를 거쳐 들어가는 비선형 계를 가상 입력으로 한 단계씩 안정화하는 설계, 제어 Lyapunov 함수, 엄격 되먹임 꼴, 적분기 역진 보조정리와 차이 변수의 제곱을 더한 Lyapunov 함수. 해석 개관의 Lyapunov 안정성을 먼저 읽는다
- [미끄럼 모드 제어](sliding-mode-control.md): 곡면의 부호로 입력을 바꿔 유한 시간에 곡면에 닿고 머물게 하는 제어, 비례 되먹임이 외란 앞에서 멈추는 예, 도달 조건과 [Filippov 해](filippov-solutions.md), 등가 입력, 2 차 계의 곡면, 정합 외란에 대한 불변성, 떨림과 경계층, 초꼬임 알고리즘. 해석 개관의 Lyapunov 안정성을 먼저 읽는다
  - [미끄럼 모드 관측기](sliding-mode-observer.md): 출력 오차의 부호만으로 추정값을 고쳐 유한 시간에 출력을 맞추는 관측기, 바뀌는 외란을 늦게 따라가는 비례 관측기와의 비교, 등가 출력 주입으로 하는 모르는 입력의 복원, 계수 조건과 불변 영점 조건, 두 상태 관측기와 초꼬임 관측기. 선형대수 개관의 Luenberger 관측기를 먼저 읽는다
    - [견고한 정확 미분기](robust-exact-differentiator.md): 측정 신호를 위치로 둔 초꼬임 관측기로 도함수를 유한 시간에 정확히 내놓는 장치, 간격을 골라야 하는 차분과의 비교, k 차 미분기, 동차성, 잡음 크기의 거듭제곱에 비례하는 정확도와 그 차수의 하한, 권장 매개변수
  - [고차 미끄럼 모드 제어](higher-order-sliding-mode-control.md): 변수와 그 도함수 몇 개를 부호 입력으로 유한 시간에 함께 0 으로 만드는 방법, 상대 차수와 r 차 미끄럼 집합, 꼬임 알고리즘의 수렴 조건, 표본 간격에 대한 미끄럼 정확도, 임의 차수의 제어기
- [적응 제어](adaptive-control.md): 모르는 매개변수의 추정값을 되먹임에 넣고 추정 오차를 담은 Lyapunov 함수가 줄도록 갱신하는 설계, 확실성 등가, 상태 수렴과 추정값이 참값으로 가지 않는 예, 지속 여기, 매개변수 표류와 σ 수정, 조율 함수를 쓴 적응 역진 설계
  - [모형 기준 적응 제어](model-reference-adaptive-control.md): 장치 출력이 기준 모형의 출력과 같아지도록 추적 오차로 이득을 고치는 설계, 일치 조건, 직접 방식과 간접 방식, Barbalat 보조정리로 보이는 추적 오차의 수렴, 상수 기준값에서 이득이 직선 위에 멈추는 예와 정현파 기준값, MIT 규칙, 출력 되먹임과 상대 차수
  - [자기 동조 조절기](self-tuning-regulator.md): 이산시간 장치의 계수를 재귀 최소제곱으로 추정하고 그 값으로 제어 법칙을 매 표본 다시 정하는 제어기, 최소 분산 제어, 간접 방식과 극 배치, 고정 이득 아래에서 계수가 직선으로만 정해지는 식별 가능성, 추정값이 참값이 아니어도 극한이 최소 분산 제어기인 자기 동조 성질, 추정 폭주. 통계 개관의 재귀 최소제곱을 먼저 읽는다
    - [쌍대 제어](dual-control.md): 입력이 출력을 모는 일과 모르는 계수를 배우는 일을 함께 따지는 제어, 정보 상태와 쌍대 효과, 확실성 등가 제어와 조심 제어, 기대 비용 2 와 1.5 의 예, 쌍대 효과가 없을 때 확실성 등가가 최적인 결과, 조심 제어의 꺼짐, 탐색 입력. 확률 개관의 부분관측 Markov 결정 과정을 먼저 읽는다
- [Sontag 공식](sontag-formula.md): 제어 Lyapunov 함수의 두 방향 미분값으로 Lyapunov 함수를 줄이는 되먹임을 닫힌 식으로 적는 공식, 원점 밖의 해석성, 작은 제어 성질과 원점 연속성, Artstein 정리, [1/2, ∞) 이득 여유, 선형 이차 조절기와 같아지는 경우
- [Brockett 조건](brockett-condition.md): 연속 되먹임 안정화의 필요조건으로 평형점 근처의 속도들이 영벡터의 근방을 덮어야 한다는 것, 점근 안정 평형점의 지표 (-1)ⁿ 을 쓴 차수 증명, 선형계에서 Hautus 판정의 λ=0 경우, 가제어인데 조건을 어기는 수레와 비홀로노믹 적분기, 시변과 불연속 되먹임
- [제어 장벽 함수](control-barrier-functions.md): 안전 집합을 벗어나지 않도록 거리 함수의 감소 빠르기를 묶는 입력 조건, 지수 꼴 하한에 의한 전방 불변성, Nagumo 정리, 원래 입력을 가장 덜 바꾸는 이차 계획 안전 필터와 그 닫힌 해, 높은 상대 차수, 장벽 인증서

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [볼록성](convexity.md)
- [Newton 법](newton-method.md)

#optimization #analysis #algorithms #overview
