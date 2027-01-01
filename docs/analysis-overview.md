# 해석학 개관

# 개요

해석학(analysis)은 극한으로 정의되는 대상을 다루는 분야다. 원의 넓이는 원 안에 정다각형을 그리고 변의 수를 늘려 가며 구한 넓이가 다가가는 수로 정하는데, 그런 수가 언제 있는지, 있다면 다각형들의 성질을 물려받는지는 따로 따져야 한다. 수열이 한 수에 다가간다는 것을 오차의 크기로 정의하고, 그 정의로 극한의 존재와 성질의 보존을 증명한다.

처음 읽는 사람은 [실수](real-numbers.md)에서 시작한다.

# 지도

```mermaid
graph TD
  FN["함수"] --> LM["수열의 극한"]
  RN["실수"] --> LM
  MS["거리 공간"] --> CT["연속함수"]
  MS --> CM["완비성"]
  LM --> UC["균등수렴"]
  CT --> UC
  CT --> DV["미분"]
  DV --> GD["기울기 벡터"]
  GD --> JM["Jacobi 행렬"]
  JM --> IF["역함수 정리"]
  CT --> RI["Riemann 적분"]
  LM --> SC["급수의 수렴판정"]
  SC --> PS["멱급수"]
  DV --> PS
  DV --> FC["미적분학의 기본 정리"]
  RI --> FC
  CM --> BF["축약사상 고정점 정리"]
  BF --> OD["상미분방정식"]
  FC --> OD
  OD --> CV["변분법"]
  RI --> LI["Lebesgue 적분"]
  RI --> FS["Fourier 급수"]
  FS --> FT["Fourier 변환"]
  FS --> PSm["Poisson 합 공식"]
  PSm --> MT["Mellin 변환"]
  PS --> AS["점근급수"]
  AS --> EM["Euler–Maclaurin 공식"]
  EM --> GM["감마 함수"]
  EM --> PSm
  GM --> LP["Laplace 방법"]
  LP --> SP["정상위상법"]
  LP --> ST["Stokes 현상"]
  ST --> RS["Resurgence"]
  SP --> AF["Airy 함수"]
  AF --> PE["Painlevé 방정식"]
  OD --> WK["WKB 근사"]
  WK --> EW["정확한 WKB"]
  RS --> EW
  FT --> CZ["Calderón–Zygmund 이론"]
```

# 갈래

처음 읽는 사람은 극한과 연속, 함수공간의 근사정리, Lipschitz 조건, 미분과 적분의 순서로 읽는다. 그 네 갈래가 이 분야의 공통 기반이고, 나머지 일곱은 거기서 갈라진다.

측도와 복소평면으로의 확장을 먼저 읽으면 뒤의 여섯 갈래에서 적분과 해석적 연속을 전제할 수 있다. 변분법과 비선형 방정식은 미분방정식을 잇고, 멱급수와 점근해석은 Fourier 해석과 적분변환보다 앞에 온다.

보간과 특이적분, 퍼텐셜과 작용소는 Fourier 해석을 쓴다.

## 극한과 연속

먼저 읽을 것: [함수](functions.md)(기초 개관). 시작 문서: [실수](real-numbers.md).

- [실수](real-numbers.md): 상한 공리를 만족하는 순서체, Dedekind 절단 구성과 Archimedes 성질
  - [재배열 부등식](rearrangement-inequality.md): 같은 순서로 짝지은 곱의 합이 가장 크다는 부등식, 맞바꾸기 증명과 Chebyshev 합 부등식, Hardy–Littlewood 의 함수 판본- [수열의 극한](limits.md): 수렴의 정의와 극한의 사칙연산
  - [산술-기하 평균 부등식](am-gm-inequality.md): 합을 개수로 나눈 값이 곱의 거듭제곱근 이상이라는 부등식, Cauchy 의 귀납 증명과 로그의 오목성, 조화·기하·산술·제곱 평균의 순서와 곱에 대한 Young 부등식
    - [Maclaurin 부등식](maclaurin-inequality.md): 기본 대칭다항식의 평균을 차수만큼 제곱근한 값이 차수에 따라 줄어든다는 부등식, Newton 부등식과 그 Rolle 증명
    - [Nesbitt 부등식](nesbitt-inequality.md): 각 수를 나머지 두 수의 합으로 나눈 세 분수의 합이 3/2 이상이라는 부등식, Cauchy–Schwarz 와 재배열과 조화평균의 세 증명, Shapiro 부등식의 n = 3 인 경우. Cauchy–Schwarz 부등식(선형대수 개관)을 먼저 읽는다
  - [Fekete 보조정리](fekete-lemma.md): 부분가법 수열을 n 으로 나눈 극한의 존재와 그 값이 하한이라는 것, 엔트로피와 증가율
  - [Stolz–Cesàro 정리](stolz-cesaro-theorem.md): 두 수열의 비의 극한을 이웃한 항의 차의 비의 극한으로 구하는 정리, Cesàro 평균과 n 제곱근 판본
    - [Silverman–Toeplitz 정리](silverman-toeplitz-theorem.md): 가중평균 행렬이 수렴하는 수열의 극한을 보존할 세 조건, 선형범함수의 노름으로 보이는 필요성과 Stolz–Cesàro 정리의 유도
      - [Kronecker 보조정리](kronecker-lemma.md): 항을 번호로 나눈 급수가 수렴하면 평균이 0 으로 간다는 정리, 부분합산으로 하는 증명과 표본평균의 거의 확실한 수렴
      - [Euler 변환](euler-transform.md): 교대급수를 차분의 급수로 바꿔 수렴을 빠르게 하는 변환, 이항계수 가중평균으로 보이는 같은 합과 발산 급수의 합
- [연속함수](continuity.md): $\varepsilon\text{-}\delta$ 정의와 열린집합 정의의 동치
  - [중간값 정리](intermediate-value-theorem.md): 구간 위의 연속함수가 두 끝값 사이의 모든 값을 갖는다는 정리, 이분법 증명과 구성적 근사형
    - [Conway 13진 함수](conway-base-13-function.md): 13진 전개의 끝부분을 부호와 소수점이 있는 십진수로 읽는 함수, 모든 구간에서 모든 실수를 값으로 가져 중간값 성질을 갖지만 어디서도 연속이 아닌 것, 거의 모든 점에서 0
    - [Sharkovskii 정리](sharkovskii-theorem.md): 구간 위 연속함수의 주기점이 3, 5, 7, …, 4, 2, 1 의 순서로 서로를 강제한다는 정리, 주기 3 이면 모든 주기, 덮는 구간의 고리로 만드는 주기점
    - [Sturm 정리](sturm-theorem.md): 다항식과 도함수에서 나머지를 이어 만든 열의 부호 변화로 구간 안의 서로 다른 실근을 세는 정리, 중근과 전체 실근의 개수
  - [Cauchy 함수방정식](cauchy-functional-equation.md): f(x+y)=f(x)+f(y) 의 해가 정비례가 되는 조건(연속, 단조, 유계, 가측)과 Hamel 기저로 만든 다른 해
- [완비성](completeness.md): 극한값을 모르고도 수렴을 판정하는 조건
  - [Bolzano–Weierstrass 정리](bolzano-weierstrass.md): 유계 수열에서 수렴하는 부분수열을 뽑는 구간 반분 논증
- [최대·최소 정리](extreme-value-theorem.md): 닫힌 유계 구간의 연속함수가 최댓값과 최솟값을 갖는다는 정리, 가정이 빠질 때의 반례, 콤팩트 공간판과 최대점 후보
- [균등연속](uniform-continuity.md): $\delta$ 를 점에 의존하지 않게 고른 조건, Heine–Cantor 정리
- [균등수렴](uniform-convergence.md): 연속성과 적분을 극한과 바꿔 쓸 수 있게 하는 조건
- [기하급수](geometric-series.md): 공비가 일정한 급수의 부분합 공식, 공비의 절댓값이 1 보다 작을 때의 합과 Neumann 급수
- [급수의 수렴판정](series-convergence.md): 비교, 비율, 근, 적분, 교대급수 판정과 재배열
  - [조화급수](harmonic-series.md): 자연수 역수의 합, 책 쌓기와 묶음으로 보이는 발산, 로그 증가와 Euler–Mascheroni 상수, 정수가 아닌 조화수, 교대 조화급수와 소수 역수의 합
    - [Cauchy 응집 판정](cauchy-condensation-test.md): 감소하는 양수 급수의 수렴을 2 의 거듭제곱 번째 항만으로 정하는 판정, 거듭제곱과 로그가 붙은 급수의 경계, 단조성이 빠질 때의 반례
    - [Abel–Dini 정리](abel-dini-theorem.md): 발산하는 양수 급수의 항을 부분합으로 나눈 급수도 발산하고 부분합의 1+ε 제곱으로 나누면 수렴한다는 정리, 꼬리합으로 본 수렴 급수 쪽, 가장 느리게 발산하는 급수가 없다는 비교의 한계
    - [Kempner 급수](kempner-series.md): 숫자 9 가 없는 자연수의 역수의 합, 자릿수마다 9/10 배로 줄어드는 상한 80, 값 22.92 와 숫자열을 막은 일반화
  - [Abel 합산 공식](abel-summation.md): 곱의 합을 부분합과 이웃한 항의 차로 바꿔 쓰는 등식, Dirichlet 판정법과 조화합의 점근식
  - [Raabe 판정](raabe-test.md): 이웃한 항의 비가 1 로 갈 때 그 비가 1 에서 벗어나는 빠르기로 수렴을 정하는 판정, Gauss 판정과 평면 무작위 걷기의 재귀성
    - [Kummer 판정](kummer-test.md): 고른 양수열과 항의 비를 섞은 값의 부호로 정하는 판정, 비율판정과 Raabe 판정과 Bertrand 판정이 나오는 자리, Gauss 판정의 증명, 모든 급수를 판정하는 수열
  - [Cauchy 곱](cauchy-product.md): 번호의 합이 같은 항끼리 묶은 두 급수의 곱, 한쪽이 절대수렴할 때의 Mertens 의 곱 정리, 조건수렴끼리의 발산 반례와 Cesàro 평균
  - [Riemann 재배열 정리](riemann-rearrangement-theorem.md): 조건수렴하는 급수의 항 순서를 바꿔 합을 임의의 실수로 만드는 정리, 절대수렴 급수의 무조건 수렴, 교대 조화급수의 규칙적 재배열과 Lévy–Steinitz 정리
    - [Sierpiński 재배열 정리](sierpinski-rearrangement-theorem.md): 음의 항을 제자리에 둔 채 양의 항끼리만 바꾸어 원래 합 이하의 모든 값을 얻는 구성, 양의 항이 감소하면 원래 합을 넘지 못하는 까닭

## 함수공간의 근사정리

먼저 읽을 갈래: 극한과 연속. 먼저 읽을 것: [Banach 공간](banach-spaces.md)(함수해석 개관). 시작 문서: [Arzelà–Ascoli 정리](arzela-ascoli.md).

- [Arzelà–Ascoli 정리](arzela-ascoli.md): 함수족이 균등수렴하는 부분열을 가질 조건, 동등연속
  - [Baire 범주 정리](baire-category.md): 완비 공간이 성긴 집합 가산 개로 덮이지 않는다는 정리, 구성 없는 존재 증명
- [Baire 함수](baire-functions.md): 연속함수에서 점별 극한을 되풀이해 얻는 함수의 등급, 1 급 함수의 연속점이 조밀하다는 Baire 정리, Borel 가측함수와 같다는 Lebesgue–Hausdorff 정리
- [Stone–Weierstrass 정리](stone-weierstrass.md): 점을 분리하는 부분대수의 균등근사, Weierstrass 근사정리
- [Korovkin 정리](korovkin-theorem.md): 양작용소 열의 균등수렴을 세 검정함수에서 판정, Bernstein 다항식의 수렴
- [직교다항식](orthogonal-polynomials.md): 가중 내적의 직교 기저, 삼항 점화식과 영점의 실근 분리, 영점을 절점으로 쓰면 차수 $2n-1$ 까지 정확한 구적 공식
  - [Hahn 다항식](hahn-polynomials.md): 정수 0, …, N 위의 가중 내적에 대한 직교다항식, 무게가 베타이항분포에 비례하고 Jacobi 와 Krawtchouk 다항식이 극한으로 나온다
  - [Legendre 다항식](legendre-polynomials.md): 구간 [−1, 1] 에서 가중치 없이 직교하고 1 에서 값이 1 인 다항식, x³ 의 최량 일차 근사 3x/5 와 오차 8/175, Rodrigues 공식, 노름 2/(2n+1) 과 근사 계수, Bonnet 점화식, 생성함수, Legendre 방정식, 크기와 영점
- [Chebyshev 다항식](chebyshev-polynomials.md): 구간에서 균등노름이 가장 작은 최고차 계수 $1$ 의 다항식, 등진동과 절점 보간
  - [최량 균등 근사](best-uniform-approximation.md): 차이의 최댓값이 가장 작은 다항식, n + 2 개 교대점으로 하는 Chebyshev 교대 정리와 유일성, de la Vallée Poussin 하한과 Remez 알고리즘
    - [Jackson 근사 정리](jackson-approximation-theorem.md): 차수 n 의 최량 오차가 연속률 ω(f, 1/n) 의 상수배 이하라는 정리, Jackson 핵의 합성곱, Bernstein 역정리와 |x| 의 Bernstein 상수
  - [Markov 형제 부등식](markov-brothers-inequality.md): 구간에서 크기 M 이하인 n 차 다항식의 도함수가 2n²M/(b−a) 이하라는 부등식, Chebyshev 다항식의 끝점에서 등호, 고차 도함수의 상수와 근사 차수 하한
  - [Remez 부등식](remez-inequality.md): 구간의 측도 2 − s 이상에서 크기 1 이하인 n 차 다항식이 구간 전체에서 Tₙ((2+s)/(2−s)) 이하라는 부등식, 옮긴 Chebyshev 다항식의 등호, 구간인 경우의 유도

## Lipschitz 조건과 고정점

먼저 읽을 갈래: 극한과 연속. 시작 문서: [Lipschitz 사상](lipschitz-maps.md).

- [Lipschitz 사상](lipschitz-maps.md): 거리를 상수배 이내로 옮기는 조건, McShane 확장
- [축약사상 고정점 정리](banach-fixed-point.md): 완비성이 해의 존재와 유일성을 주는 첫 사례
  - [Aitken Δ² 과정](aitken-delta-squared.md): 연속한 세 항에서 오차의 공비와 극한을 함께 푸는 가속, 기하수열에서의 정확성, 이차 수렴하는 Steffensen 법
  - [Dottie 수](dottie-number.md): cos x = x 의 하나뿐인 실근 0.739085…, 두 번 반복한 뒤 [cos 1, 1] 위의 축약으로 보이는 모든 출발점에서의 수렴, Newton 법과의 비교, 초월성, Kepler 방정식과 베타분포 중앙값으로 쓴 꼴
- [Ekeland 변분 원리](ekeland-variational-principle.md): 아래로 유계인 하반연속 함수에 거의 최소이고 기울기 ε 보다 빨리 떨어지지 않는 점이 있다는 정리, Palais–Smale 열, Caristi 고정점 정리, 완비성과의 동치
  - [산길 정리](mountain-pass-theorem.md): 두 골짜기를 잇는 길들의 최고 높이 가운데 가장 낮은 값이 임계값이라는 정리, Palais–Smale 조건, 조건이 없을 때의 반례, 반선형 타원 방정식의 해
- [Hölder 공간](holder-spaces.md): 거리의 $\alpha$ 제곱으로 차를 통제하는 함수의 Banach 공간, Morrey 부등식과 지수의 포함관계

## 미분과 적분

먼저 읽을 갈래: Lipschitz 조건과 고정점. 먼저 읽을 것: [선형사상](linear-maps.md), [스펙트럼 정리](spectral-theorem.md)(선형대수 개관). 시작 문서: [미분](derivative.md).

- [미분](derivative.md): 국소 선형근사
  - [Weierstrass 함수](weierstrass-function.md): 모든 점에서 연속이고 어느 점에서도 미분 가능하지 않은 코사인 급수, 차분몫이 양쪽에서 부호를 달리하며 커지는 증명, Hölder 지수와 그래프의 차원
    - [Takagi 함수](takagi-function.md): 높이와 폭을 절반씩 줄인 톱니의 합, 할선 기울기가 정수의 합이라 보이는 미분 불가능성, δ log(1/δ) 연속성, 자기 아핀성과 최댓값 2/3
    - [Riemann 의 미분 불가능 함수](riemann-nondifferentiable-function.md): sin(n²x)/n² 의 합, π 의 유리수배 가운데 분자와 분모가 모두 홀수인 점에서만 기울기 −1/2 로 미분 가능한 것, 점마다 다른 Hölder 지수
  - [Dini 도함수](dini-derivatives.md): 오른쪽과 왼쪽 할선 기울기의 상극한과 하극한 네 값, 연속함수의 증가 판정, 거의 모든 점에서 네 경우만 남는다는 Denjoy–Young–Saks 정리와 증가함수의 미분 가능성
- [평균값 정리](mean-value-theorem.md): 두 끝점을 잇는 선분의 기울기가 어느 안쪽 점의 미분계수와 같다는 정리, Rolle 정리와 Cauchy 평균값 정리, 도함수 부호로 정하는 단조성, Darboux 정리
  - [Descartes 부호 법칙](descartes-rule-of-signs.md): 계수열의 부호 변화의 수가 양의 근의 개수의 상한이고 차가 짝수라는 법칙, Rolle 정리의 귀납 증명, 근이 모두 실수일 때의 등호
  - [L'Hôpital 법칙](lhopital-rule.md): 0/0 꼴과 ∞/∞ 꼴 극한을 도함수의 비의 극한으로 구하는 정리, 다른 꼴의 환원과 역이 성립하지 않는 예
  - [Taylor 정리](taylor-theorem.md): 근사 다항식의 오차를 다음 차수의 도함수로 적는 정리, Lagrange·적분·Peano 형 나머지항, Taylor 급수로 수렴하지 않는 매끄러운 함수
    - [듀레이션](bond-duration.md): 채권 가격의 로그를 금리로 미분한 민감도와 현금 시각의 가중평균, 이계도함수인 볼록성과 이차 근사, 무이표채와 포트폴리오의 듀레이션, Redington 면역
    - [Budan–Fourier 정리](budan-fourier-theorem.md): 두 끝점에서 도함수열의 부호 변화의 차가 구간 안 근의 개수의 상한이고 차가 짝수라는 정리, Descartes 부호 법칙의 위치 이동
    - [Landau–Kolmogorov 부등식](landau-kolmogorov-inequality.md): 함수와 고계 도함수의 상한으로 중간 도함수를 기하평균 꼴로 막는 부등식, 실수 전체의 √2 와 반직선의 2, Kolmogorov 의 상수
  - [다항식 보간](polynomial-interpolation.md): 주어진 점들의 값을 지나는 유일한 다항식, Lagrange 꼴과 Newton 꼴, 오차 공식과 Runge 현상
    - [Neville 알고리즘](neville-algorithm.md): 보간 다항식의 식 없이 한 점의 값만 직선 섞기를 되풀이해 내는 방법, 2ˣ 의 세 값에서 x=3 의 4, 6, 7, Neville 표의 정당성과 O(n²) 계산량, 오차의 어림, Richardson 외삽과 Romberg 적분
    - [Leja 점](leja-points.md): 이미 고른 마디까지의 거리의 곱이 가장 큰 자리에 다음 보간 마디를 놓는 수열, 평형 측도로의 수렴, 지수보다 느린 Lebesgue 상수, Newton 꼴의 안정성
    - [Hermite 보간](hermite-interpolation.md): 함숫값과 도함숫값을 함께 맞추는 다항식, 출발 속력 1 로 떠나 멈추는 자동차의 −t³+t²+t, 3차 Hermite 기저, 겹친 점의 분할 차분, 중복도를 센 오차 공식, 3차 Bézier 제어점과의 대응
      - [Catmull–Rom 스플라인](catmull-rom-splines.md): 앞뒤 점의 차의 절반을 기울기로 삼아 모든 점을 지나는 조각별 3차 곡선, 네 점으로 쓴 조각의 식, 도함수 연속과 국소성, Bézier 제어점, 평평한 자료에서 −2/27 까지 처지는 넘침
      - [단조 3차 보간](monotone-cubic-interpolation.md): 증가하는 자료를 증가하는 조각별 3차 곡선으로 잇는 기울기 선택, 누적량 0, 1, 10 에서 0.074 까지 올랐다 내려오는 곡선과 기울기 3 으로 자른 곡선, Fritsch–Carlson 방법, 평균 기울기의 3 배라는 단조 조건
    - [Bézier 곡선](bezier-curves.md): 제어점의 Bernstein 무게 가중합으로 그리는 다항식 곡선, 선분 나누기를 되풀이하는 de Casteljau 알고리즘, 끝점 접선과 볼록 껍질 성질, 분할과 변동 감소, Bernstein 다항식의 그래프, 글꼴과 SVG 경로. 최적화 개관의 볼록성을 먼저 읽는다
      - [B-스플라인](b-splines.md): 제어점마다 짧은 구간에서만 0 이 아닌 무게를 주는 조각별 다항식 곡선, 변의 가운데 점을 이음매로 쓰는 2차 곡선, Cox–de Boor 점화식, 국소 제어와 매듭 다중도에 따른 매끄러움, Curry–Schoenberg 정리, 3차 스플라인 보간
        - [NURBS](nurbs.md): 제어점마다 무게를 붙여 무게의 합으로 나눈 B-스플라인, 무게 √2/2 로 정확히 그리는 사분원, 동차좌표로 올린 B-스플라인, 무게의 효과, 원뿔곡선과 원 전체, 사영 변환 불변성
        - [Chaikin 알고리즘](chaikin-algorithm.md): 변마다 1/4 과 3/4 지점만 남겨 모서리를 깎는 일을 되풀이하는 방법, 정사각형에서 나오는 팔각형, 극한이 2차 B-스플라인이라는 것의 Bézier 분할 증명, 단계마다 1/4 배가 되는 거리, Lane–Riesenfeld 알고리즘과 Doo–Sabin 곡면
          - [세분 곡면](subdivision-surfaces.md): 다각형 그물을 잘게 나누고 점을 이웃의 평균으로 옮기는 일을 되풀이한 곡면, 정육면체에서 나오는 사각형 18 개와 삼각형 8 개, Doo–Sabin 과 Catmull–Clark 규칙, 정칙 부분의 쌍2차·쌍3차 B-스플라인 극한, 특이 꼭짓점의 접평면 연속과 Reif 판정법, Loop 세분
            - [세분 행렬](subdivision-matrices.md): 세분 한 단계가 한 점 둘레의 조종점을 바꾸는 행렬, 3차 B-스플라인 곡선의 고윳값 1, 1/2, 1/4 과 극한 위치 (P₋₁ + 4P₀ + P₁)/6, 왼쪽 고유벡터로 얻는 접선과 접평면, 특성 사상과 Reif 판정법, Catmull–Clark 의 버금 고윳값, 곡률 판정
          - [4점 세분](four-point-subdivision.md): 점은 두고 변마다 이웃 네 점의 3차 보간값을 끼워 넣어 점을 지나는 곡선을 얻는 방법, 정사각형 변 밖으로 0.125 부푼 새 점, 장력 w 와 (√5−1)/8 까지의 매끄러움, 3차 다항식의 재생, Deslauriers–Dubuc 기본 함수, butterfly 세분
        - [상자 스플라인](box-splines.md): 방향마다의 단위 선분을 더한 다각형 위 균등분포의 밀도로 만든 조각별 다항식, 정사각형을 대각선으로 평균한 삼각형 격자의 모자 함수, 차수 n−d 와 m(Ξ)−2 번의 매끄러움, 방향마다 갈라지는 Fourier 변환, 정수 평행이동과 세분 다항식, Loop 세분의 극한
      - [Pythagorean-hodograph 곡선](pythagorean-hodograph-curves.md): 속력이 다항식인 다항식 곡선, 호도그래프의 (u²−v², 2uv) 꼴, 3차 곡선의 제어 다각형 조건, 다항식 길이와 유리 평행 곡선
  - [로지스틱 사상](logistic-map.md): x 를 rx(1−x) 로 보내는 구간 사상의 되풀이, 미분계수로 판정하는 끌어당기는 고정점, 주기 배가와 Feigenbaum 상수, r = 4 에서 텐트 사상과의 켤레
- [연쇄법칙](chain-rule.md): 합성함수의 미분이 각 미분의 곱이라는 규칙, 편미분을 늘어놓은 행렬의 곱으로 쓴 여러 변수판, 역함수의 미분과 곱의 계산 순서
  - [자동미분](automatic-differentiation.md): 프로그램의 단계마다 연쇄법칙을 적용하는 전진 모드와 역전 모드, Baur–Strassen 의 기울기 비용과 검사점
- [기울기 벡터](gradient.md): 편미분을 모은 벡터, 방향도함수가 기울기 벡터와 방향의 내적이라는 공식, 가장 가파른 방향과 임계점, 등위집합에 수직인 성질, 방향도함수가 모두 있어도 미분 가능하지 않은 예
  - [Jacobi 행렬](jacobian-matrix.md): 벡터값 함수의 편미분을 늘어놓은 행렬, 행이 기울기 벡터이고 열이 좌표 방향의 움직임이라는 것, 합성의 행렬 곱, 부피 배율인 Jacobi 행렬식과 국소 가역성
    - [역함수 정리](inverse-function-theorem.md): 전미분과 연쇄법칙, 역함수 정리와 음함수 정리
- [Schwarz 정리](schwarz-theorem.md): 이계 편미분이 연속이면 미분 순서를 바꿔도 값이 같다는 정리, 직사각형 네 꼭짓점의 차분과 평균값 정리를 쓴 증명, 연속성이 없는 반례
- [Hessian 행렬](hessian.md): 이계 편미분의 대칭행렬, 이차 Taylor 전개와 임계점의 이계 판정, 볼록성 판정
- [Laplace 연산자](laplace-operator.md): Hessian 의 대각합, 구면 평균과의 차를 재는 평균값 공식, 회전 불변성과 극좌표 표현, 고윳값 개수의 점근 공식
- [Riemann 적분](riemann-integral.md): 분할과 상하합, 적분 가능성의 판정
  - [Thomae 함수](thomae-function.md): 기약분수 p/q 에서 1/q, 무리수에서 0 인 함수, 무리수에서만 연속인 것과 적분값 0, 유리수에서만 연속인 함수가 없다는 Baire 논증, 적분 가능한 함수의 합성이 적분 가능하지 않은 예
  - [Hermite–Hadamard 부등식](hermite-hadamard-inequality.md): 볼록함수의 구간 평균이 가운데 값과 끝점 평균 사이에 있다는 부등식, 로그 평균과 사다리꼴·중점 규칙의 오차 부호
  - [Newton–Cotes 공식](newton-cotes.md): 등간격 점의 보간 다항식을 적분한 수치적분, 사다리꼴 규칙과 Simpson 규칙의 오차, 높은 차수의 음의 가중치와 Romberg 적분
  - [Clenshaw–Curtis 구적](clenshaw-curtis-quadrature.md): Chebyshev 극값점의 보간 다항식을 적분한 수치적분, 양수 가중치와 연속함수에서의 수렴, 두 배로 늘려도 유지되는 노드
    - [Smolyak 희소격자 구적](smolyak-quadrature.md): 1 차원 구적의 차분을 텐서곱해 단계의 합이 작은 것만 더한 고차원 적분 공식, 점의 개수와 혼합 매끄러움에서의 오차
- [중적분](multiple-integral.md): 직사각형 조각의 Riemann 합으로 정의한 평면과 공간의 적분, Jordan 가측 영역, 연속함수의 Fubini 정리와 순서를 바꿀 수 없는 예
- [미적분학의 기본 정리](fundamental-calculus.md): 미분과 적분의 역관계
  - [Volterra 함수](volterra-function.md): 모든 점에서 미분 가능하고 도함수가 유계인데 그 도함수가 Riemann 적분 가능하지 않은 함수, 측도 1/2 인 Smith–Volterra–Cantor 집합의 빈 구간마다 붙인 x² sin(1/x) 의 복사본, Lebesgue 적분으로는 원래 함수가 나오는 것
  - [치환적분](integration-by-substitution.md): 적분변수를 바꾸는 공식, 여러 변수에서 Jacobi 행렬식의 절댓값으로 주는 부피 배율, 극좌표와 Gauss 적분
  - [이상적분](improper-integral.md): 무한 구간과 끝점에서 유계가 아닌 함수의 적분을 극한으로 정한 것, 거듭제곱 함수와 비교 판정, 절대수렴과 조건수렴, 적분판정과 Cauchy 주값
    - [Barbalat 보조정리](barbalat-lemma.md): 수렴하는 함수의 도함수가 균등연속이면 0 으로 간다는 정리, 좁아지는 삼각형 반례, 감소하고 아래로 유계인 Lyapunov 함수의 미분이 0 으로 가는 따름정리
    - [Gabriel 의 뿔](gabriels-horn.md): y = 1/x 를 돌린 뿔의 부피 π 와 2π ln a 이상으로 커지는 겉넓이, 칠장이의 역설과 물감의 두께, y = x^(−p) 에서 1/2 < p ≤ 1 인 경우, 겉넓이가 유한하면 부피도 유한한 회전체
  - [부분적분](integration-by-parts.md): 곱의 미분법을 적분한 공식, 경계항이 사라질 때의 약한 도함수, 발산 정리로 쓴 다변수판과 합의 부분적분, Fourier 계수의 감소
  - [Leibniz 적분 규칙](leibniz-integral-rule.md): 매개변수로 미분할 때 미분을 적분 안으로 넣는 조건, 움직이는 적분 구간, 연속성이 없는 반례와 Lebesgue 적분판
  - [곡선의 길이](arc-length.md): 꺾은선 길이의 상한, 속력의 적분 공식과 호길이 매개화, 길이가 무한인 연속 곡선
    - [타원적분](elliptic-integrals.md): 타원의 둘레에서 나오는 제곱근 적분, Legendre 의 세 표준형, 완전 적분의 급수와 도함수, Legendre 관계식
  - [선적분](line-integral.md): 곡선을 매개화해 벡터장과 속도의 내적을 적분한 값, 호길이에 대한 적분, 끝점의 퍼텐셜 차로 주는 기울기 정리, 경로 독립성과 보존장, 구멍 있는 영역의 반례
  - [면적분](surface-integral.md): 매개곡면의 넓이 요소와 외적, 함수와 벡터장의 면적분, 반구면의 넓이와 유량, 매개화 불변성, 그래프의 넓이 공식과 구면 띠의 넓이
  - [Green 정리](greens-theorem.md): 평면 영역의 이중적분을 경계의 선적분으로 바꾸는 정리, 넓이 공식과 신발끈 공식
    - [발산 정리](divergence-theorem.md): 닫힌 곡면을 지나는 유량이 안쪽의 발산을 적분한 값과 같다는 정리, 상자 계산과 조각 나누기, 점 원천의 Gauss 법칙, Green 항등식
    - [Kelvin–Stokes 정리](kelvin-stokes-theorem.md): 닫힌 곡선을 따른 순환이 걸친 곡면을 지나는 회전의 유량과 같다는 정리, 걸친 곡면에 무관함, 회전의 뜻, 회전이 0 인 벡터장과 퍼텐셜
- [상미분방정식](ordinary-differential-equations.md): Picard–Lindelöf 존재 정리와 선형 이론
  - [수송 방정식](transport-equation.md): 정해진 속도로 실려 가는 양의 1계 방정식, 특성곡선 위의 상수성과 Duhamel 원리, 연속 방정식과의 차이
  - [Peano 존재정리](peano-existence-theorem.md): 연속성만으로 얻는 해의 존재, 유일성의 실패와 Osgood 조건
    - [Filippov 해](filippov-solutions.md): 우변이 불연속인 방정식에서 근방 값의 볼록 껍질로 정한 미분 포함식의 해, 원점에서 멈추는 x'=−sign(x), 존재 정리, 곡면 위의 미끄럼 속도 공식, 한쪽 Lipschitz 조건과 유일성
  - [변수분리형 미분방정식](separable-differential-equations.md): 도함수가 시간의 식과 미지함수의 식의 곱인 방정식, 양변을 따로 적분하는 풀이와 그 근거, 평형해, 해가 여럿인 예와 유한 시간 폭발, 로지스틱 방정식
  - [완전미분방정식](exact-differential-equations.md): 왼쪽이 어떤 함수의 전미분인 방정식과 등위곡선 해, 판정 조건과 퍼텐셜 구하기, 적분인자와 일계 선형 방정식
  - [Wronski 행렬식](wronskian.md): 해와 도함수를 늘어놓은 행렬의 행렬식, 계수만으로 정해지는 Abel 항등식과 둘째 해 구하기, Liouville 공식, 상수 변화법
  - [행렬 지수](matrix-exponential.md): 거듭제곱급수로 정의한 행렬의 지수, 상수계수 선형 미분방정식의 해, 교환할 때만 성립하는 지수법칙, 행렬식이 대각합의 지수라는 것과 Jordan 블록 공식, 척도 조정과 제곱
    - [Duhamel 원리](duhamel-principle.md): 바깥 입력이 있는 선형 방정식의 해를 동차 해의 적분으로 쓰는 공식, 기본행렬과 상수 변화법, 파동방정식의 특성 삼각형, 로그 노름으로 본 해의 상한
      - [행렬 지수의 Fréchet 미분](matrix-exponential-frechet-derivative.md): 행렬을 조금 바꿀 때 지수의 변화의 일차 부분, 적분 표현과 고윳값 사이의 나눗셈 차분, 블록 행렬 공식, 정규행렬의 조건수
        - [Daleckii–Krein 공식](daleckii-krein-formula.md): 대칭행렬 함수의 미분을 고유벡터 기저에서 Loewner 행렬과의 성분별 곱으로 주는 공식, 대각합의 기울기, Frobenius 노름의 Lipschitz 성질, 연산자 단조 함수와 Löwner 정리
          - [연산자 단조 함수](operator-monotone-functions.md): 대칭행렬의 Löwner 순서를 지키는 함수, 제곱의 반례와 제곱근·역행렬·로그, Löwner–Heinz 부등식, Loewner 행렬 판정법, 상반평면의 Pick 함수로 주는 Löwner 정리, Kubo–Ando 평균
            - [연산자 볼록 함수](operator-convex-functions.md): 대칭행렬에서도 볼록 부등식이 Löwner 순서로 성립하는 함수, t³ 의 반례와 t² 의 등식, 역수의 볼록성, f(t)/t 의 연산자 단조성과의 동치, Jensen 연산자 부등식
              - [Lieb 오목성 정리](lieb-concavity-theorem.md): 두 양의 준정부호 행렬 A, B 에 대해 tr(AᵗB¹⁻ᵗ) 가 함께 오목하다는 정리, 텐서곱과 연산자 원근으로 하는 Ando 의 증명, 양자 상대 엔트로피의 결합 볼록성과 부분 대각합 단조성
            - [행렬 기하평균](matrix-geometric-mean.md): 양의 정부호 행렬 두 개의 기하평균, XA⁻¹X = B 의 유일한 양의 정부호 해, 산술·기하·조화 평균 부등식, Ando 의 블록 행렬 특징 짓기, 측지선의 중점
              - [Karcher 평균](karcher-mean.md): 양의 정부호 행렬 여럿의 Riemann 거리 제곱합을 최소로 하는 평균, 두 개씩 평균할 때의 순서 의존, Karcher 방정식, Lawson–Lim 의 단조성, Ando–Li–Mathias 평균
    - [행렬 로그](matrix-logarithm.md): eˣ = B 인 행렬 X, 고윳값의 허수부를 (−π, π) 에 둔 주 로그, 가역성과 실수 로그의 Jordan 블록 조건, 역 척도 조정과 제곱
    - [Magnus 전개](magnus-expansion.md): 계수가 바뀌는 선형 방정식의 해를 행렬 지수 하나로 쓰고 지수를 적분과 교환자의 급수로 구하는 방법, Magnus 적분법, 수렴 조건과 [Lie 군](lie-groups.md) 구조의 보존
    - [Floquet 이론](floquet-theory.md): 주기 계수 선형 방정식의 한 주기 흐름인 모노드로미 행렬과 Floquet 승수, 주기 행렬과 지수의 곱으로 쓰는 Floquet 정리, Hill 방정식의 대각합 판정과 매개변수 공명
    - [척도 조정과 제곱 방법](scaling-and-squaring.md): 2ˢ 로 나눈 행렬의 지수를 Padé 근사로 어림하고 s 번 제곱하는 계산법, 후진 오차와 기준값 θₘ, 과잉 척도 조정
- [Euler 방법](euler-method.md): 걸음마다 그 점의 기울기를 따라 나아가는 어림, 국소 절단오차와 1 차 수렴, 시험 방정식의 안정 조건, 음함수 Euler 방법
  - [수정 방정식](modified-equations.md): 수치해를 정확한 해로 갖는 바뀐 미분방정식, Euler 방법의 f₂ = −f′f/2, 지수적으로 작은 오차, 심플렉틱·대칭 구조의 보존
- [Runge–Kutta 방법](runge-kutta-methods.md): 걸음 안의 여러 점에서 잰 기울기를 가중평균해 나아가는 수치해법, Butcher 표와 차수 조건, 단의 수와 차수의 한계, 안정성 함수와 A-안정성
  - [선형 다단계 방법](linear-multistep-methods.md): 지나온 값과 기울기의 일차결합으로 다음 값을 정하는 방법, Adams 방법과 후진 차분 공식, 근 조건과 Dahlquist 동치 정리, Dahlquist 의 두 장벽
    - [예측자–수정자 방법](predictor-corrector-methods.md): 양함수 공식으로 어림한 값을 음함수 공식의 우변에 넣어 고친다. PECE, Milne 장치의 오차 어림, 차수, 유계인 안정 영역, 걸음 크기 조절
      - [Nordsieck 표현](nordsieck-representation.md): 지나온 값 대신 걸음으로 척도를 맞춘 도함수를 저장하는 표현, Pascal 행렬의 예측과 ℓ 벡터의 보정, Adams–Moulton 공식과 후진 차분 공식과의 동치, 걸음과 차수 바꾸기
    - [일반 선형 방법](general-linear-methods.md): 단과 들어오는 값을 행렬 A, U, B, V 로 함께 적어 Runge–Kutta 방법과 다단계 방법을 묶는 틀, 안정성 행렬, 무모순성과 안정성, Butcher 수렴 정리
  - [적응 걸음 크기 조절](adaptive-step-size-control.md): 내장 쌍의 두 결과의 차로 한 걸음 오차를 어림해 걸음을 늘리고 줄이는 방법, 걸음 갱신 규칙과 국소 외삽, 허용치 비례성, 강성 문제에서 안정 한계에 묶이는 걸음, PI 조절
  - [사격법](shooting-method.md): 경계값 문제를 처음 기울기를 미지수로 둔 초깃값 문제로 바꾸어 끝값을 맞추는 방법, 변분 방정식의 Newton 사격, 민감성과 다중 사격법
  - [배치 Runge–Kutta 방법](collocation-runge-kutta-methods.md): 걸음 안의 몇 점에서만 미분방정식을 만족하는 다항식으로 나아가는 방법, 계수를 Lagrange 기저의 적분으로 정하는 식, Gauss·Radau IIA·Lobatto IIIA 점, 단 차수 s 와 구적 차수, Padé 안정성 함수
  - [B 급수](b-series.md): 해와 한 걸음의 전개를 뿌리 있는 나무와 계수로 적는 급수, 기본 미분과 밀도, 기본 가중치, 나무마다 하나인 차수 조건, Butcher 군
- [Grönwall 부등식](gronwall-inequality.md): 자기 적분으로 눌린 함수의 지수 상한, 해의 유일성과 연속의존성
  - [Bihari 부등식](bihari-inequality.md): 비선형 함수의 적분으로 눌린 함수의 상한, Osgood 유일성 판정
- [강성 방정식](stiff-equations.md): 빨리 줄어드는 성분 때문에 양함수 방법의 걸음이 안정성으로 묶이는 방정식, L-안정성과 사다리꼴 규칙의 진동, 단조 조건과 B-안정성, 대수적 안정성
  - [θ 방법](theta-method.md): 걸음 양끝의 기울기를 1−θ 와 θ 로 섞는 한 걸음 방법, θ = 1/2 에서만 차수 2, θ ≥ 1/2 의 A-안정성과 θ = 1 의 L-안정성
  - [지수 적분기](exponential-integrators.md): 선형 부분을 행렬 지수로 정확히 풀고 나머지만 다항식으로 근사하는 방법, φ 함수, 지수 Euler 방법과 ETDRK2, 강성 문제에서의 감쇠
  - [Rosenbrock 방법](rosenbrock-methods.md): Newton 반복을 한 번에서 멈춘 선형 음함수 방법, 단마다 같은 계수행렬 I − hγJ, L-안정 2 차 방법, 근사 Jacobi 행렬을 허용하는 W 방법
  - [대각 음함수 Runge–Kutta 방법](diagonally-implicit-runge-kutta-methods.md): 하삼각 계수로 단을 하나씩 푸는 음함수 방법, 같은 계수 행렬 I − hγJ 를 쓰는 SDIRK 와 ESDIRK, 2 단 L-안정 방법, 차수 상한 s+1 과 단 차수 1
    - [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md): 강성인 항만 음함수로 풀고 나머지는 양함수로 처리하는 짝 Butcher 표, IMEX Euler, 2 차 짝과 결합 차수 조건, 걸음이 양함수 부분에만 묶이는 안정성
      - [점근 보존 방법](asymptotic-preserving-schemes.md): 작은 매개변수가 0 으로 갈 때 극한 방정식의 수치 방법이 되고 걸음 크기가 매개변수에 묶이지 않는 방법, 음함수 표가 가역인 IMEX 방법의 극한, 강성 정확성과 처음 층
  - [Runge–Kutta 방법의 차수 감소](runge-kutta-order-reduction.md): 강성 문제에서 음함수 방법의 오차가 고전적 차수보다 느리게 주는 현상, Prothero–Robinson 시험 방정식, 단 차수 C(q), R(∞) 에 따른 차수 q 와 q+1, B-수렴
  - [후진 차분 공식](backward-differentiation-formulas.md): 지나온 값과 새 값을 지나는 보간 다항식의 새 점 기울기로 만든 음함수 다단계 공식. 차수 k 와 k≤6 의 영안정성, A(α)-안정의 각, 무한대에서의 감쇠, Newton 반복
    - [미분대수방정식](differential-algebraic-equations.md): 도함수가 없는 제약식이 섞인 연립 미분방정식, 미분 지표와 무모순 처음 값, Weierstrass–Kronecker 표준형, 진자의 지표 3 과 이탈, 후진 차분 공식의 수렴
      - [미분대수방정식의 Runge–Kutta 방법](runge-kutta-methods-for-daes.md): 단마다 대수 제약식을 함께 푸는 음함수 Runge–Kutta 방법, 직접 방법과 사영 방법, 강성 정확 방법, 대수 변수의 차수 min(p, q+1) 과 min(p−1, q), 지표 2 계의 Radau IIA
- [Lyapunov 안정성](lyapunov-stability.md): 해를 구하지 않고 평형점 근처에 머무는지 판정하는 Lyapunov 함수와 선형화
  - [역 Lyapunov 정리](converse-lyapunov-theorems.md): 점근 안정이면 엄격한 Lyapunov 함수가 존재한다는 Massera 정리, 해를 따라 평평한 함수를 적분하는 구성, 지수 안정의 이차 상하한, 섭동에 대한 강건성, Zubov 방정식
  - [수축 해석](contraction-analysis.md): Jacobi 행렬의 로그 노름이 음수인 영역에서 해들이 지수적으로 모이는 것, 일반화된 Jacobi 행렬, 평형점의 유일성과 주기 입력에의 동조, 직렬과 되먹임 결합
    - [부분 수축](partial-contraction.md): 해들을 모두 해로 갖는 가상의 계가 수축하면 해들이 서로 모인다는 판정, 계 전체가 수축하지 않는 동기화, 연결 그래프의 대수적 연결성으로 쓴 결합 세기 조건
  - [Lotka–Volterra 방정식](lotka-volterra-equations.md): 서로 잡아먹거나 경쟁하는 종의 개체 수 방정식, 보존량으로 보이는 포식자와 피식자의 주기해, 시간 평균과 자기 억제 항의 점근 안정성
- [Hartman–Grobman 정리](hartman-grobman.md): 쌍곡 평형점 근처의 흐름이 선형화와 위상 공액이라는 정리, 안정 다양체 정리
  - [중심 다양체 정리](center-manifold-theorem.md): 실수부가 0 인 고윳값의 방향에 접하는 불변 다양체, 축소 원리
- [Sternberg 정리](sternberg-theorem.md): 고윳값에 공명이 없을 때 쌍곡 평형점 근처의 흐름을 선형화하는 매끄러운 좌표 변환, 호몰로지 방정식
- [Poincaré–Dulac 정규형](poincare-dulac-normal-form.md): 좌표 변환으로 공명 단항식만 남긴 꼴, Poincaré 영역의 해석적 판본, Hopf 정규형과 Takens 정규형
- [Hopf 분기](hopf-bifurcation.md): 켤레 고윳값 한 쌍이 허수축을 가로지를 때 평형점에서 주기해가 갈라져 나오는 현상, 초임계와 아임계
- [Poincaré–Bendixson 정리](poincare-bendixson.md): 평면에서 유계인 해가 다가가는 곳, 극한 순환의 존재와 Bendixson 판정법
  - [Lorenz 방정식](lorenz-system.md): 유계 영역에 갇히고 평형점이 모두 불안정한데도 주기해로 가지 않는 3 차원 계, 이상 끌개
- [Liénard 정리](lienard-theorem.md): 감쇠와 복원력의 부호 조건에서 극한 순환이 하나뿐이고 안정하다는 정리, van der Pol 방정식
- [Hilbert 의 16 번째 문제](hilbert-sixteenth-problem.md): 다항식 벡터장의 극한 순환 개수의 상한, 개별 유한성 정리와 Hilbert 수의 하한
- [약한 Hilbert 16 번째 문제](weak-hilbert-sixteenth-problem.md): Hamilton 벡터장의 섭동에서 극한 순환을 세는 Abel 적분의 영점 수, Poincaré–Pontryagin 정리와 Varchenko–Khovanskii 정리
- [Bogdanov–Takens 분기](bogdanov-takens-bifurcation.md): 고윳값 0 이 두 번인 평형점에서 안장점 마디점, Hopf, 호모클리닉 곡선이 만나는 여차원 2 분기, Abel 적분으로 본 극한 순환의 유일성
- [Sturm–Liouville 이론](sturm-liouville.md): 2 계 고윳값 문제의 직교성과 완전성, Sturm 진동정리
  - [Prüfer 변환](prufer-transformation.md): 해를 각도와 크기로 바꿔 영점 수를 각도로 세는 좌표, 진동정리와 비교정리의 증명, 고윳값의 점근식

## 측도와 복소평면으로의 확장

먼저 읽을 갈래: 미분과 적분. 시작 문서: [Lebesgue 적분](lebesgue-integral.md).

- [Lebesgue 적분](lebesgue-integral.md): 적분을 측도로 다시 세운다
  - [Rademacher 정리](rademacher-theorem.md): Lipschitz 사상이 거의 모든 점에서 미분가능하다는 정리
  - [Poincaré 회전수](poincare-rotation-number.md): 원 위상동형사상의 평균 회전량, 유리 회전수와 주기 궤도, Denjoy 정리와 Diophantine 회전수의 매끄러운 공액
  - [Henstock–Kurzweil 적분](henstock-kurzweil-integral.md): 점마다 다른 폭 상한을 허용한 Riemann 합의 극한, Cousin 보조정리, 모든 도함수가 적분되어 양 끝의 차가 되는 기본 정리, Lebesgue 적분과의 포함 관계와 Hake 정리
  - [Grüss 부등식](gruss-inequality.md): 범위가 정해진 두 함수의 곱의 평균과 평균의 곱의 차가 두 범위 길이 곱의 1/4 이하라는 부등식, 범위로 분산을 누르는 Popoviciu 와 Bhatia–Davis 부등식, 상수 1/4 의 최선성. 확률 개관의 공분산을 먼저 읽는다
- [Perron 적분](perron-integral.md): 기울기가 함수 이상인 위 함수와 이하인 아래 함수로 원시함수를 위아래에서 조이는 적분, 모든 도함수의 적분, 게이지 적분과의 동치
- [Denjoy 적분](denjoy-integral.md): 셀 수 있는 개수의 조각마다 진동이 작은 ACG∗ 함수를 원시함수로 받는 적분, 원시함수의 유일성, 모든 도함수의 적분, Perron 적분과의 동치
- [정칙함수](holomorphic-functions.md): 복소미분이 해석성을 강제한다
  - [비표준 해석학](nonstandard-analysis.md): 무한소를 원소로 갖는 순서체에서 극한을 계산으로 바꾼다

## 변분법과 기하 부등식

먼저 읽을 갈래: 측도와 복소평면으로의 확장. 시작 문서: [변분법](calculus-of-variations.md).

- [변분법](calculus-of-variations.md): 범함수의 정류 조건과 Euler–Lagrange 방정식
  - [최단강하선 문제](brachistochrone.md): 낙하 시간 범함수와 Beltrami 항등식, 사이클로이드 해와 등시성
  - [현수선](catenary.md): 길이를 고정한 위치 에너지 최소화, 쌍곡코사인 해와 수평 장력의 뜻
  - [Noether 정리](noether-theorem.md): 작용의 연속 대칭마다 나오는 보존량, 평행이동과 회전과 시간 대칭의 세 전하
- [변분법의 직접법](direct-method.md): 최소화열과 약수렴으로 얻는 최소점의 존재, 강제성과 약하반연속성
  - [Dirichlet 원리](dirichlet-principle.md): 경계값이 정해진 함수 가운데 에너지 최소점이 조화함수라는 원리, Weierstrass 의 반례
  - [Young 측도](young-measures.md): 진동하는 함수열이 점마다 갖는 값의 분포, Bolza 문제의 톱니 함수, 존재 정리와 강수렴 판정, [Jensen 부등식](jensen-inequality.md), Tartar 의 교환 관계
  - [Morrey 준볼록성](morrey-quasiconvexity.md): 균일한 변형에 경계에서 0 인 흔들림을 더해도 평균 에너지가 줄지 않는 조건, 행렬식의 예, 다볼록과 계수 1 볼록 사이의 순서, 층 구조, Šverák 반례, 약하반연속성 정리와 준볼록 포락
- [Γ 수렴](gamma-convergence.md): 최솟값과 최소점이 따라 수렴하도록 정한 범함수의 수렴, 하극한 부등식과 회복열, 좁아지는 홈의 예, 최소점 수렴 정리, 완화, Modica–Mortola 상전이
  - [Mumford–Shah 범함수](mumford-shah-functional.md): 영상을 매끄러운 조각과 경계선으로 나누는 에너지, 높이 문턱 √(2β)·α⁻¹ᐟ⁴, SBV 약한 꼴과 존재, Mumford–Shah 추측, Ambrosio–Tortorelli 근사, 취성 파괴
- [Brunn–Minkowski 부등식](brunn-minkowski.md): Minkowski 합의 부피 하한, 상자 분해 증명과 [Prékopa–Leindler 부등식](prekopa-leindler-inequality.md)
  - [Prékopa–Leindler 부등식](prekopa-leindler-inequality.md): 중점의 함숫값이 기하평균 이상인 세 함수의 적분 부등식, 수준집합으로 쓴 1 차원 증명, 로그오목 주변분포의 Prékopa 정리, Maurey 의 Gauss 집중
  - [Brascamp–Lieb 부등식](brascamp-lieb-inequality.md): 선형 사영 뒤에 놓은 함수들의 곱의 적분을 적분의 거듭제곱의 곱으로 누르는 부등식, Loomis–Whitney 와 Hölder 를 포함하는 것, 부분공간 차원으로 하는 유한성 판정과 Gauss 함수로 상수를 구하는 Lieb 정리
  - [등주부등식](isoperimetric-inequality.md): 길이를 고정한 넓이의 최대, 정류 곡선이 원인 것과 Hurwitz 의 Fourier 증명
    - [Lévy 등주부등식](levy-isoperimetric-inequality.md): 구면 위에서 넓이가 같은 집합 가운데 모자의 확대가 가장 작다는 정리, 두 점 대칭화, 모자 넓이의 상한 e^(-nε²/2) 과 측도 집중
    - [Faber–Krahn 부등식](faber-krahn.md): 부피가 같은 영역 가운데 Dirichlet 첫 고윳값이 가장 작은 것은 공이다, 대칭 감소 재배열과 Pólya–Szegő 부등식, Krahn–Szegő 정리
      - [Szegő–Weinberger 부등식](szego-weinberger.md): 부피가 같은 영역 가운데 Neumann 첫 양의 고윳값이 가장 큰 것은 공이다, Brouwer 고정점으로 중심을 맞춘 Weinberger 의 시험함수와 구면의 Hersch 부등식
    - [소파 옮기기 문제](moving-sofa-problem.md): 폭 1 인 복도의 직각 모퉁이를 도는 가장 넓은 도형, 반원판의 π/2 와 직사각형을 끼우고 홈을 판 도형의 π/2 + 2/π, 곡선 18 조각인 Gerver 소파의 2.2195…, 소파의 좌표에서 본 복도들의 교집합과 위 한계 2.37
  - [너비가 일정한 곡선](curves-of-constant-width.md): 모든 방향의 폭이 같은 볼록 곡선, Reuleaux 삼각형과 둘레 πw 의 Barbier 정리, 넓이의 Blaschke–Lebesgue 하한
  - [Crofton 공식](crofton-formula.md): 곡선과 만나는 직선을 교차 횟수만큼 센 측도가 길이의 두 배라는 공식, 직선의 불변 측도, Cauchy 공식과 Poincaré 공식
- [혼합부피](mixed-volumes.md): Minkowski 합의 부피를 계수별로 분해한 양, Steiner 공식과 Minkowski 1차 부등식
  - [Alexandrov–Fenchel 부등식](alexandrov-fenchel-inequality.md): 혼합부피의 두 자리에 대한 역 Cauchy–Schwarz 꼴 부등식, 혼합부피 수열의 로그 오목성, 상자의 영구식과 Newton 부등식, 선형 확장 개수의 로그 오목성
- [내재부피](intrinsic-volumes.md): 주변 차원에 의존하지 않는 기하량의 족, Hadwiger 정리와 Kubota 투영 공식
  - [주운동학 공식](principal-kinematic-formula.md): 고정한 볼록집합과 무작위로 놓은 볼록집합이 만나는 강체운동의 측도를 넓이와 둘레로 주는 Blaschke 공식, 기하 확률과 공간의 공식
  - [Bonnesen 부등식](bonnesen-inequality.md): 등주 결손이 내접·외접 반지름 차의 제곱의 π² 배 이상이라는 부등식, 원판과 볼록집합의 운동학적 증명
- [McMullen 분해](mcmullen-decomposition.md): 평행이동 불변 평가의 공간을 동차차수로 가른 직합, Alesker 조밀성 정리

## 비선형 방정식과 파동

먼저 읽을 갈래: 변분법과 기하 부등식. 시작 문서: [점성해](viscosity-solutions.md).

- [점성해](viscosity-solutions.md): 시험함수와의 접촉으로 정의하는 약한 해, 비교 원리와 Hopf-Lax 공식
- [Hamilton–Jacobi–Bellman 방정식](hamilton-jacobi-bellman.md): 연속 시간 최적 제어의 가치함수가 만족하는 방정식, 동적 계획 원리와 검증 정리, 확률 제어
  - [Pontryagin 최대 원리](pontryagin-maximum-principle.md): 최적 제어의 필요조건, 공상태 방정식과 Hamilton 함수의 최대화, 뱅뱅 제어
- [엔트로피 해](entropy-solutions.md): 보존법칙의 불연속 해를 가려내는 볼록 부등식, Rankine-Hugoniot 조건과 충격파·희박파의 구별
- [Riemann 문제](riemann-problem.md): 두 상수 상태를 잇는 자기유사 해, 파 곡선과 Lax 의 존재 정리
- [솔리톤](solitons.md): 분산과 비선형의 상쇄로 모양이 유지되는 고립파, Hirota 쌍선형 꼴과 충돌의 탄성
- [sine-Gordon 방정식](sine-gordon-equation.md): 위상 전하로 분류되는 kink 와 breather, Bäcklund 변환과 상수 음곡률 곡면의 대응

## 멱급수와 점근해석

먼저 읽을 갈래: 측도와 복소평면으로의 확장. 시작 문서: [멱급수](power-series.md).

- [멱급수](power-series.md): 수렴반경과 해석성
  - [Tauber 정리](tauberian-theorems.md): 평균의 수렴에 항의 조건을 더해 급수의 수렴과 점근을 얻는 정리, Tauber 와 Hardy–Littlewood 의 정리와 Karamata 의 다항식 근사 증명
  - [지수함수](exponential-function.md): 도함수가 자신과 같은 급수, 덧셈 법칙과 자연로그, 다항식보다 빠른 증가, e 의 무리수성
    - [쌍곡함수](hyperbolic-functions.md): 지수함수를 짝과 홀로 가른 두 함수, 삼각 항등식과 부호만 다른 항등식
    - [Euler–Mascheroni 상수](euler-mascheroni-constant.md): 조화수와 로그의 차이의 극한, 감마 함수의 도함수와 zeta 함수의 상수항
    - [Lambert W 함수](lambert-w-function.md): we^w 의 역함수, x^x=4 같은 방정식의 해, 두 실수 가지와 −1/e 의 분기점, Lagrange 반전으로 얻는 멱급수와 Newton 법 계산. 조합론 개관의 Lagrange 반전 공식을 먼저 읽는다
  - [삼각함수](trigonometric-functions.md): 급수로 정의한 사인과 코사인, 덧셈정리와 원주율, 단위원의 매개화와 Leibniz 급수
    - [극좌표](polar-coordinates.md): 거리와 각으로 쓰는 평면 좌표, 극곡선, 부채꼴 조각으로 구하는 넓이와 길이, 넓이 요소 r dr dθ, 복소수의 극형식
      - [구면좌표](spherical-coordinates.md): 거리와 극각, 방위각으로 쓰는 공간 좌표, 부피 요소 ρ² sin φ 와 공의 부피, 구면의 넓이 요소, 반지름에만 의존하는 함수의 적분, Laplace 연산자의 구면좌표 표현과 원기둥좌표
    - [조화 진동자](harmonic-oscillator.md): 거리에 비례하는 힘을 받는 물체의 방정식 mx″ + kx = 0, 각진동수와 진폭, 에너지 보존, 특성방정식으로 가르는 감쇠의 세 경우, 강제 진동과 공명
      - [Kepler 법칙](kepler-laws.md): 역제곱 가속도의 운동방정식을 극좌표로 풀어 얻는 타원 궤도, 면적 속도 일정, 주기의 제곱과 긴반지름의 세제곱의 비례, 이체 문제의 환원
        - [Kepler 방정식](kepler-equation.md): 시각에서 궤도 위의 위치를 정하는 방정식 M = E − e sin E, 해의 유일성, 고정점 반복과 Newton 반복, Bessel 함수 급수
        - [Bertrand 정리](bertrand-orbit-theorem.md): 묶인 궤도가 모두 닫히는 중심력은 역제곱 힘과 거리에 비례하는 힘뿐이라는 정리, 원 궤도 근처 흔들림의 각진동수와 근점 사이각, 근일점 이동
        - [Laplace–Runge–Lenz 벡터](laplace-runge-lenz-vector.md): 역제곱 힘에서 보존되는 근일점 방향의 벡터, 내적 하나로 얻는 궤도 방정식, 에너지와 이심률의 관계, 닫힌 궤도
          - [Kepler 문제의 SO(4) 대칭](kepler-problem-so4-symmetry.md): 각운동량과 척도를 맞춘 Laplace–Runge–Lenz 벡터의 Poisson 괄호가 이루는 so(4), 두 3 차원 회전으로의 분해, 궤도 공간 S² × S², Moser 정칙화와 수소 원자의 n² 축퇴
        - [Lagrange 점](lagrange-points.md): 원 제한 삼체 문제에서 회전 좌표계의 평형점 다섯, L₁ 의 거리 ∛(μ/3), Jacobi 적분, L₄ 와 L₅ 의 Routh 안정 조건
          - [Hill 영역](hill-regions.md): Jacobi 상수로 갈 수 있는 위치 2Ω ≥ C 와 영속도 곡선, 지구–달의 임계값 C₁ ≈ 3.1883 에서 L₁ 의 목이 열리는 단계, C₁ > C₂ > C₃ > C₄ = 3 − μ + μ², Hill 안정성과 Hill 반지름, Conley 의 목을 지나는 궤도
            - [Lyapunov 궤도](lyapunov-orbits.md): L₁ 과 L₂ 를 둘러싸고 도는 주기 궤도, 지구–달 L₁ 의 선형화 고윳값 ±2.93 과 ±2.33i, 안장과 중심으로 나뉜 에너지, Lyapunov 중심 정리, 목의 궤도를 네 종류로 가르는 Conley 의 분류, 안정·불안정 다양체의 관, halo 궤도
    - [Basel 문제](basel-problem.md): 제곱의 역수의 합이 π²/6 이라는 등식, 사인의 근으로 하는 Euler 의 계산, 코탄젠트 부등식으로 끼우는 증명과 Parseval 등식의 증명
    - [Viète 무한곱](viete-product.md): 2/π 를 중첩 제곱근의 곱으로 쓰는 등식, 내접 정다각형의 넓이와 배각 공식으로 하는 증명, sin x / x 의 코사인 곱
    - [Leibniz 의 π 공식](leibniz-pi-formula.md): 홀수 역수의 교대합이 π/4 라는 등식, 아크탄젠트 급수의 나머지를 적분으로 적는 증명, 오차 1/(4n) 의 느린 수렴과 Machin 공식
      - [Catalan 상수](catalan-constant.md): 홀수 제곱의 역수의 교대합 0.9160, 아크탄젠트를 x 로 나눈 적분과 ln cot 의 적분, 도미노 깔기 수의 증가율과 Picard 군의 부피
- [Padé 근사](pade-approximants.md): 멱급수 계수를 될 수 있는 대로 많이 맞춘 두 다항식의 비, log(1+x) 의 [2/2] 근사가 x = 2 에서 주는 12/11, 분모의 연립방정식과 Padé 표, 유일성, 지수함수의 근사와 대각 근사의 A-안정성, 연분수의 근사분수, de Montessus de Ballore 정리
- [점근급수](asymptotic-series.md): 수렴을 요구하지 않는 전개와 나머지항 조건, 최적 절단, Watson 보조정리
- [Euler–Maclaurin 공식](euler-maclaurin.md): 합과 적분의 차이를 도함수 값의 급수로 전개
  - [Richardson 외삽](richardson-extrapolation.md): 오차 전개의 첫 항을 두 간격의 근삿값의 선형결합으로 지우는 방법, Romberg 적분표
- [감마 함수](gamma-function.md): 계승의 해석적 연속
  - [2학년의 꿈](sophomores-dream.md): x^x 와 x^(−x) 를 0 부터 1 까지 적분한 값이 각각 Σ(−1)ⁿ⁺¹n⁻ⁿ 과 Σn⁻ⁿ 이라는 등식, 멱급수로 펼쳐 균등수렴을 근거로 항마다 적분하고 각 항을 감마 함수로 (−1)ⁿn!/(n + 1)ⁿ⁺¹ 로 구하는 증명, 급수의 빠른 수렴
- [Wallis 곱](wallis-product.md): 사인 거듭제곱 적분의 점화식과 비교로 얻는 π/2 의 무한곱, 중심 이항계수의 범위
- [Stirling 공식](stirling-formula.md): 큰 n 에서 계승을 √(2πn)(n/e)ⁿ 으로 근사하는 식, 합과 적분의 비교와 Wallis 적분, 오차 1/(12n), 중심 이항계수의 점근
- [Laplace 방법](laplace-method.md): 지수적으로 집중된 적분의 주항
- [정상위상법](stationary-phase.md): 진동적분의 위상이 멈추는 자리
  - [Bessel 함수](bessel-functions.md): 원통 대칭 경계값 문제의 반지름 방향 해, 영점이 정하는 고유진동수와 가중 직교성
- [Stokes 현상](stokes-phenomenon.md): 점근전개의 계수가 불연속으로 바뀌는 선
- [Borel–Padé 재합산](borel-pade.md): Borel 변환의 해석적 연장을 Padé 근사로 대신하는 절차, 가짜 극점과 등각사상 재합산
- [Resurgence 이론](resurgence.md): 섭동급수와 비섭동 효과의 연결
- [Airy 함수](airy-functions.md): 회전점 근방의 표준형
- [WKB 근사](wkb-approximation.md)(Wentzel–Kramers–Brillouin): 작은 매개변수를 가진 방정식의 지수적 해
- [정확한 WKB](exact-wkb.md): WKB 급수를 Borel 재합산으로 엄밀화
- [Painlevé 방정식](painleve-equations.md): 가동 특이점이 극뿐인 비선형 방정식

## Fourier 해석과 적분변환

먼저 읽을 갈래: 멱급수와 점근해석. 먼저 읽을 것: [Hilbert 공간](hilbert-spaces.md)(함수해석 개관), [Phragmén–Lindelöf 원리](phragmen-lindelof.md)(복소해석 개관). 시작 문서: [Fourier 급수](fourier-series.md).

- [Fourier 급수](fourier-series.md): 직교계 전개와 $L^2$ 수렴
  - [Gibbs 현상](gibbs-phenomenon.md): 도약 옆에서 부분합이 도약 크기의 약 9 퍼센트만큼 넘치는 것, 사인 적분으로 정해지는 극한 모양, 부분합 평균과 Lanczos 시그마 인자
  - [Fejér 핵](fejer-kernel.md): 부분합의 Cesàro 평균이 쓰는 음이 아닌 핵, Fejér 정리와 Gibbs 현상의 부재
  - [삼각다항식의 Bernstein 부등식](bernstein-trigonometric-inequality.md): 차수 n 이하 삼각다항식의 도함수가 최댓값의 n 배 이하라는 부등식, Riesz 보간 공식의 증명, 구간 안쪽에서 대수 다항식의 기울기 상한
  - [Nikolskii 부등식](nikolskii-inequality.md): 차수 n 이하 삼각다항식의 큰 지수 노름이 작은 지수 노름의 n^(1/p − 1/q) 상수배 이하라는 부등식, 제곱 노름에서 최댓값으로 가는 √(2n+1) 과 Dirichlet 핵의 등호
  - [Lobachevsky 함수](lobachevsky-function.md): Fourier 급수가 쌍곡 부피를 계산한다
- [Wirtinger 부등식](wirtinger-inequality.md): 평균이 $0$ 인 주기함수를 도함수의 $L^2$ 노름으로 누르는 부등식, 최적 상수와 등호 조건
  - [Poincaré 부등식](poincare-inequality.md): 경계에서 $0$ 이거나 평균이 $0$ 인 함수를 기울기의 $L^p$ 노름으로 누르는 부등식, 최적 상수가 첫 고윳값의 역수라는 것, 볼록 영역과 Gauss 측도의 판본
  - [Opial 부등식](opial-inequality.md): 양 끝에서 0 인 함수의 함수와 도함수의 곱의 적분을 도함수 제곱의 적분의 h/4 배로 누르는 부등식, 천막 꼴 함수의 등호, 두 점에서 0 이 되는 해의 간격
- [Fourier 변환](fourier-transform.md): 실직선 위의 적분변환과 반전 공식, Plancherel 정리
  - [불확정성 원리](uncertainty-principle.md): 함수와 변환의 분산의 곱에 대한 하한
  - [이산 Fourier 변환](fourier.md): 유한 순환군 위의 Fourier 해석
  - [합성곱](convolution.md): 평행이동의 가중평균, Young 부등식과 합성곱 정리, 평활화와 근사 항등원
  - [Radon 변환](radon-transform.md): 직선이나 초평면마다의 적분, 사영 단면 정리, 걸러낸 역사영과 Riesz 퍼텐셜 꼴 역변환, 홀수 차원의 국소성, 지지 정리, 컴퓨터 단층 촬영
  - [파동방정식](wave-equation.md): 두 방향으로 이동하는 해와 d'Alembert 공식, 유한 전파 속도와 에너지 보존, Huygens 원리
    - [Klein–Gordon 방정식](klein-gordon-equation.md): 파동방정식에 되돌리는 힘 m²u 를 더한 방정식, 분산 관계 ω²=k²+m², 에너지 보존과 유한 전파 속도, Bessel 기본해, 비상대론 극한
  - [열방정식](heat-equation.md): 열핵과의 합성곱으로 쓴 해, 평활화와 최대값 원리, 고유함수 전개, 역방향 불량설정
    - [선의 방법](method-of-lines.md): 공간만 이산화한 연립 상미분방정식을 시간 해법으로 푸는 방법, 오차의 분리, 격자가 잘수록 커지는 강성, 고윳값과 의사스펙트럼으로 본 안정성, 이류 방정식의 허수 고윳값
    - [Burgers 방정식](burgers-equation.md): 값이 곧 속도인 1계 방정식, 파괴 시간과 충격파 속도, Cole–Hopf 변환으로 바꾼 열방정식
    - [연속 방정식](continuity-equation.md): 흐름에 실린 양의 수지 계산, 흐름의 Jacobi 행렬식으로 쓴 해, 측도의 약한 꼴과 Benamou–Brenier 공식
    - [유체의 Euler 방정식](euler-equations-fluid.md): 질량, 운동량, 에너지를 보존하는 비점성 유체의 방정식계, 음속 √(γp/ρ) 와 세 파의 속도, 충격파 관
    - [Korteweg–de Vries 방정식](korteweg-de-vries-equation.md): 얕은 물의 긴 물결을 적는 3계 분산 방정식, sech² 고립파와 보존량, Miura 변환, 솔리톤으로 갈라지는 초기값
      - [수정 Korteweg–de Vries 방정식](modified-korteweg-de-vries-equation.md): 비선형 항을 v²vₓ 로 바꿔 부호 뒤집기에 불변인 방정식, 집속형과 발산형, ±√c sech 고립파, KdV 로 가는 Miura 변환
      - [KdV 위계](kdv-hierarchy.md): 보존량마다 하나씩 나오는 서로 가환인 흐름의 모음, 의사미분연산자 L 의 분수 거듭제곱, 유한 간격 해, [Witten 추측](witten-conjecture.md)
      - [Kadomtsev–Petviashvili 방정식](kadomtsev-petviashvili-equation.md): 수직 방향의 느린 변화를 더한 2차원 KdV, 기울어진 선 고립파, KP-I 의 lump 해, 주기 행렬이 곡선에서 왔는지 가르는 판정
        - [KP 위계](kp-hierarchy.md): 1계 의사미분연산자의 거듭제곱으로 만든 가환 흐름의 모음, KdV 와 Gelfand–Dickey 위계로의 환원, tau 함수와 Hirota 쌍선형 꼴, Schur 다항식 계수의 Plücker 관계
      - [Boussinesq 방정식](boussinesq-equation.md): 파동방정식에 비선형 항과 분산 항을 더한 두 방향 얕은 물 방정식, good 과 bad 의 잘 놓임, 두 방향 고립파, 3계 Lax 연산자
  - [분수 Laplace 연산자](fractional-laplacian.md): Fourier 곱 |ξ| 의 2s 제곱과 거리 가중 특이 적분으로 정의한 비국소 연산, 대칭 안정 과정의 생성원과 조화 확장
- [Poisson 합 공식](poisson-summation.md): 격자 합과 쌍대격자 합의 등식
- [Mellin 변환](mellin-transform.md): 곱셈적 구조 위의 적분변환
- [Laplace 변환](laplace-transform.md): 미분을 s 의 곱셈으로 바꿔 초기값 문제를 대수방정식으로 푸는 변환, 합성곱 정리와 Bromwich 반전 공식
  - [전달 함수](transfer-functions.md): 선형 시불변 장치에서 출력의 변환을 입력의 변환으로 나눈 함수, 임펄스 응답, 극과 영점, 직렬·병렬·되먹임 연결, 극의 실수부로 하는 BIBO 안정성 판정, 정현파 입력의 정상 응답, 상태 공간 실현
- [완전 단조 함수](completely-monotone-functions.md): 모든 도함수의 부호가 번갈아 나오는 함수, 지수적 감소의 혼합이라는 Bernstein 정리
  - [Schoenberg 정리](schoenberg-theorem.md): 거리의 함수로 정한 핵이 모든 차원에서 양의 준정부호인 것과 완전 단조인 것의 동치, 거리 공간의 Hilbert 매장
- [표본화 정리](sampling-theorem.md): 대역제한 함수를 균일한 표본으로 복원하는 공식과 Nyquist 조건
  - [Paley–Wiener 정리](paley-wiener-theorem.md): 지지 집합이 유한 구간인 함수의 Fourier 변환을 지수형 전해석함수로 특징짓는 정리, 대역제한 함수와 지지 집합의 크기
  - [비균일 표본화](nonuniform-sampling.md): 고르지 않은 시각의 표본으로 대역제한 함수를 정하는 조건, Kadec 1/4 정리와 Landau 밀도 정리
- [Kirszbraun 정리](kirszbraun-theorem.md): Hilbert 공간의 부분집합에서 정의된 Lipschitz 사상이 같은 상수로 전체에 확장된다는 정리, 공의 교집합 보조정리, McShane 확장과의 차이

## 보간과 특이적분

먼저 읽을 갈래: Fourier 해석과 적분변환. 시작 문서: [Marcinkiewicz 보간 정리](marcinkiewicz-interpolation.md).

- [Riesz–Thorin 정리](riesz-thorin.md): 두 끝 지수의 노름에서 그 사이 지수의 노름, [복소 보간](complex-interpolation.md)
- [Minkowski 적분 부등식](minkowski-integral-inequality.md): 단면들을 적분한 함수의 Lᵖ 노름이 단면 노름의 적분 이하라는 부등식, 혼합 노름의 교환
  - [Hardy 부등식](hardy-inequality.md): 누적 평균의 Lᵖ 노름이 원래 노름의 p/(p-1) 배 이하라는 부등식, 수열 꼴과 Carleman 의 부등식
    - [Carleman 부등식](carleman-inequality.md): 앞부분 기하평균들의 합이 원래 합의 e 배 이하라는 부등식, 가중 산술-기하 평균 증명, 상수 e 의 최선성과 Hardy 부등식의 극한
- [Hilbert 부등식](hilbert-inequality.md): 성분이 1/(m+n) 인 행렬의 ℓ² 노름이 π 라는 부등식, 무게를 준 Schur 판정법과 적분 꼴
- [Young 의 합성곱 부등식](young-convolution-inequality.md): 지수 등식 1+1/r=1/p+1/q 아래 합성곱의 Lʳ 노름을 두 함수 노름의 곱으로 누르는 부등식, 세 인수 Hölder 증명과 Gauss 함수가 주는 최적 상수
- [Marcinkiewicz 보간 정리](marcinkiewicz-interpolation.md): 약한 유형 추정 둘에서 그 사이 지수의 강한 추정
- [Hardy–Littlewood 극대함수](hardy-littlewood-maximal-function.md): 공 평균의 상한, 약한 추정과 Lebesgue 미분 정리
  - [Kakeya 극대함수](kakeya-maximal-function.md): 방향마다 폭 δ 인 관 위의 평균의 최댓값, Kakeya 추측을 함의하는 극대 부등식과 평면의 Córdoba 정리, 제한 추측과의 관계
    - [Wolff 의 머리빗 논법](hairbrush-argument.md): 한 관과 만나는 관들이 그 관을 품은 평면별로 나뉘어 평면 안에서 거의 겹치지 않는다는 셈, Besicovitch 집합의 차원 하한 (n+2)/2 와 덤불 논법의 (n+1)/2, 유한체판의 q^((n+2)/2) 하한
    - [Bochner–Riesz 평균](bochner-riesz-means.md): 공 밖의 주파수를 (1−|ξ|²)^δ 로 깎아 되돌리는 평균, 임계 지수 (n−1)/2, 공 곱셈자에 대한 Fefferman 정리, Bochner–Riesz 추측과 제한 추측
    - [다중선형 Kakeya 부등식](multilinear-kakeya.md): 방향이 서로 다른 관의 묶음 n 개가 함께 겹치는 양을 관의 개수의 1/(n−1) 제곱의 곱으로 누르는 부등식, 축에 평행한 경우의 Loomis–Whitney 부등식, Bennett–Carbery–Tao 의 Rᵋ 손실과 Guth 의 끝점, 이음점 문제, 분리 부등식과 다중선형 제한 추정. 해석학 개관의 Brascamp–Lieb 부등식을 먼저 읽는다
  - [Hardy–Littlewood–Sobolev 부등식](hardy-littlewood-sobolev-inequality.md): Riesz 퍼텐셜이 Lᵖ 에서 Lᵠ 로 유계라는 부등식, 핵을 가까운 조각과 먼 조각으로 가르는 Hedberg 증명과 Sobolev 매장
- [Fourier 제한 추측](fourier-restriction-conjecture.md): Fourier 변환을 구면 위로 제한한 값이 Lᵖ 노름으로 조절되는 범위, 구면 측도의 Fourier 변환이 줄어드는 속도와 평평한 원판의 비교, Stein–Tomas 정리와 Knapp 예, 평면의 경우와 Kakeya, Bochner–Riesz 추측과의 관계
  - [분리 부등식](decoupling-inequality.md): Fourier 변환이 포물면 근처에 놓인 함수를 곡면 조각별 성분의 ℓ² 합으로 누르는 부등식, 임계 지수 2(n+1)/(n−1) 까지의 Bourgain–Demeter 정리, N³ log N 으로 자라는 지수합의 여섯제곱 평균, 모멘트 곡선과 Vinogradov 주 추측, 원환면의 Strichartz 추정. 정수론 개관의 Vinogradov 평균값 정리를 먼저 읽는다
- [Hilbert 변환](hilbert-transform.md): 각 주파수 성분의 위상을 90 도 늦추는 주값 적분, 조화 켤레의 경계값, M. Riesz 정리의 Lᵖ 유계성과 끝점의 약형 부등식
- [Calderón–Zygmund 이론](calderon-zygmund-theory.md): 특이적분 작용소의 $L^p$ 유계성과 분해
  - [Beurling 변환](beurling-transform.md): 켤레 복소 방향 도함수를 복소 방향 도함수로 바꾸는 평면의 특이적분, L² 유니터리, Iwaniec 추측, Beltrami 방정식의 Neumann 급수
- [극대 특이적분](maximal-singular-integral.md): 절단 적분의 상한, Cotlar 부등식과 주값의 각점 존재
- [Littlewood–Paley 이론](littlewood-paley.md): 주파수의 이진 분해, 제곱함수와 $L^p$ 노름의 동등성
- [유계 평균 진동 공간](bounded-mean-oscillation.md): 구간마다 평균에서 벗어난 크기의 평균이 유계인 함수, log|x| 의 2/e, John–Nirenberg 부등식, 특이적분의 끝점 유계성, H¹ 과의 쌍대성과 Carleson 측도 판정
- [실 Hardy 공간](real-hardy-spaces.md): 특이적분을 취해도 적분 가능한 L¹ 함수의 공간, 평균이 0 인 원자의 분해, 원자의 특이적분 추정, BMO 와의 Fefferman 쌍대성, 국소 L log L 판정
  - [Wente 부등식](wente-inequality.md): 평면에서 우변이 Jacobi 행렬식인 Poisson 방정식의 해의 최댓값을 두 에너지의 곱으로 누르는 부등식, Hardy 공간을 쓰는 증명, 최적 상수 1/(2π), 상수 평균곡률 곡면
- [Hélein 정칙성 정리](helein-regularity-theorem.md): 평면에서 구면으로 가는 약한 조화사상은 매끄럽다. 비선형 항을 발산이 0 인 장과 기울기의 내적으로 바꾸는 보존 법칙, 3차원의 x/|x| 와 Rivière 의 반례, 반대칭 퍼텐셜 꼴
  - [Schoen–Uhlenbeck 정칙성 정리](schoen-uhlenbeck-theorem.md): 에너지 최소 사상의 특이점 집합은 차원 n−3 이하, 고슴도치 사상 x/|x| 의 에너지 8π, 단조 공식과 ε 정칙성, 접사상과 차원 축소
    - [Oseen–Frank 에너지](oseen-frank-energy.md): 액정 분자의 방향장이 펼침, 비틀림, 굽힘으로 바뀔 때의 탄성 에너지와 세 Frank 상수, 한 상수 근사에서 Dirichlet 에너지로 바뀌는 항등식, 평면과 공간의 점 결함 에너지, Hardt–Kinderlehrer–Lin 의 부분 정칙성, 비틀린 네마틱 화면
      - [Fréedericksz 전이](freedericksz-transition.md): 판과 나란한 액정 분자가 수직 전기장의 문턱을 넘어서야 기우는 현상, 시험 기울기 a sin(πz/d) 의 에너지 비교, 문턱 Ec = (π/d)√(K₁/ε₀Δε), Wirtinger 부등식으로 하는 문턱 아래의 안정성, 문턱 위의 갈퀴 분기, 세 배치와 Frank 상수 측정

## 퍼텐셜과 작용소

먼저 읽을 갈래: 보간과 특이적분. 시작 문서: [Green 함수](greens-function.md).

- [Green 함수](greens-function.md): $-\Delta E=\delta_0$ 의 해, 표현 공식과 Poisson 핵
  - [Poisson 방정식](poisson-equation.md): -Δu=f 와 경계 조건, Green 함수로 쓴 해와 Dirichlet 원리, 5점 차분과 그 수렴
  - [Helmholtz 분해](helmholtz-decomposition.md): 벡터장을 기울기 성분과 회전 성분으로 나누는 정리, 기본해와의 합성곱으로 적는 두 퍼텐셜과 Leray 정사영
    - [Maxwell 방정식](maxwell-equations.md): 전기장과 자기장의 발산과 회전을 전하와 전류로 정하는 네 식, 변위 전류, 퍼텐셜과 게이지 변환, 속도 c 의 전자기파
      - [Yee 방법](yee-scheme.md): 전기장과 자기장을 공간에서 반 칸, 시간에서 반 걸음 어긋나게 두는 도약 개구리 차분, Courant 수와 안정성 조건, 수치 분산 관계, 이산 발산의 보존. 먼저 함수해석 개관의 엇갈린 격자를 읽는다
        - [완전 정합층](perfectly-matched-layer.md): 계산 영역 가장자리에서 파동을 되튀기지 않고 흡수하는 층, 전기장과 자기장에 같은 감쇠를 넣는 정합, 복소 좌표 늘이기, 입사각에 따른 감쇠와 격자에서의 반사 계수
- [퍼텐셜 이론](potential-theory.md): 열조화함수의 상한으로 만든 Dirichlet 해, 용량과 균형 측도, Wiener 기준
  - [로그 용량](logarithmic-capacity.md): 평면 집합 위 확률측도의 로그 에너지 최솟값, 초월 지름과 Chebyshev 상수의 일치, 균형 측도와 대수적 정수의 분포
    - [Bernstein–Walsh 정리](bernstein-walsh-theorem.md): 다항식 최선 근사 오차의 지수적 감소율과 Green 함수 등위선 안쪽까지의 정칙 연장의 동치, Bernstein 타원과 Chebyshev 계수의 상한
  - [De Giorgi–Nash–Moser 정리](de-giorgi-nash-moser.md): 유계 측정가능 계수의 약한 해가 Hölder 연속이다, Caccioppoli 부등식과 진동 감소
    - [Hilbert 의 열아홉째 문제](hilbert-nineteenth-problem.md): 균등 볼록 적분범함수의 최소점이 매끄러운지, 미분한 Euler–Lagrange 방정식에 측정가능 계수 정리를 쓰고 Schauder 추정을 되풀이하는 증명, 벡터값 반례
- [최대값 원리](maximum-principle.md): $Lu\le 0$ 인 함수가 최대값을 경계에서 갖는다, Hopf 보조정리와 선험 상한
- [Allen–Cahn 방정식](allen-cahn-equation.md): 확산 항과 이중 우물로 미는 항을 더한 반응 확산 방정식, tanh 경계층, 에너지 감소와 최대값 원리, 층 에너지 2√2/3 와 둘레로의 Γ 수렴, 평균곡률 흐름 극한, De Giorgi 추측
- [Cahn–Hilliard 방정식](cahn-hilliard-equation.md): 총량을 보존하는 4계 상분리 방정식, 스피노달 분해의 가장 빨리 자라는 물결 k=1/(√2ε), 총량 보존과 H⁻¹ 기울기 흐름, 최대값 원리의 부재, 부피 제약 둘레 최소화, 날카로운 경계 극한, t¹ᐟ³ 굵어짐
- [Mullins–Sekerka 문제](mullins-sekerka-problem.md): 상마다 조화함수이고 경계에서 μ=σκ 인 자유 경계 문제, 임계 반지름 2σ/μ∞ 보다 작은 방울의 소멸, 부피 보존과 넓이의 H⁻¹ 기울기 흐름, 평평한 경계 섭동의 k³ 감쇠, 묽은 방울들의 굵어짐
  - [Lifshitz–Slyozov–Wagner 이론](lifshitz-slyozov-wagner-theory.md): 방울 반지름 분포의 연속 방정식, 임계 반지름이 평균 반지름이라는 부피 보존, 평균 반지름 세제곱의 4σt/9 성장, 평균의 3/2 배에서 끊기는 자기 닮은 분포, 처음 분포의 꼬리에 대한 의존
- [장애물 문제](obstacle-problem.md): 장애물 위에 머무는 에너지 최소점, 변분 부등식과 상보성 조건, 접촉 집합과 자유 경계
  - [Signorini 문제](signorini-problem.md): 경계 위의 장애물, Signorini 경계 조건의 상보성, 얇은 장애물 문제의 최적 정칙성
- [Alexandrov–Bakelman–Pucci 추정](alexandrov-bakelman-pucci.md): 해의 최댓값을 위 접촉 집합 위 오른쪽 항의 $L^n$ 노름으로 묶는 부등식, 기울기 상의 공과 측정가능 계수
  - [Monge–Ampère 방정식](monge-ampere-equation.md): 볼록함수의 Hessian 행렬식을 정하는 방정식, 기울기 상의 부피로 정의한 Alexandrov 해, 비교 원리와 Dirichlet 문제
- [Krylov–Safonov Harnack 부등식](krylov-safonov-harnack.md): 측정가능 계수 비발산형 방정식의 음 아닌 해의 Harnack 부등식, 측도 추정과 약한 Harnack 부등식, Hölder 연속성
  - [Evans–Krylov 정리](evans-krylov-theorem.md): 오목한 완전 비선형 타원형 방정식의 해가 $C^{2,\alpha}$ 에 속한다, 2계 도함수의 한쪽 부등식과 Bellman 방정식
- [유계 작용소](bounded-operators.md): 작용소 노름, 스펙트럼과 분해 스펙트럼
  - [비유계 작용소](unbounded-operators.md): 조밀한 정의역, 자기수반성, 한 모수 유니터리 군
    - [Schrödinger 방정식](schrodinger-equation.md): 파동함수의 시간 발전 iψₜ=-Δψ+Vψ, 확률 보존과 Stone 정리, 자유 방정식의 풀이와 분산 추정
      - [비선형 Schrödinger 방정식](nonlinear-schrodinger-equation.md): 세기에 따라 위상이 도는 항을 더한 분산 방정식, sech 고립파와 보존량, 1차원 적분가능성과 2차원 폭발
        - [Morawetz 추정](morawetz-estimates.md): 바깥 방향 운동량이 늘기만 하고 유계라는 사실로 얻는 시공간 적분 상계, 3차원 |x| 가중의 부호, 상호작용 Morawetz 추정
      - [Strichartz 추정](strichartz-estimates.md): 자유 Schrödinger 해의 시공간 혼합 노름을 처음 상태의 L² 노름으로 누르는 부등식, 허용 쌍과 TT* 논법, Keel–Tao 끝점
        - [비선형 분산 방정식의 산란](nonlinear-scattering.md): 해가 자유 파동을 따라가게 되는 현상, 끝 상태와 파동 연산자, Strichartz 노름에 의한 판정, 임계 지수, 집속형의 바닥 상태 문턱과 장거리 경우
- [Fredholm 작용소](fredholm-operators.md): 핵과 여핵이 유한차원인 작용소의 정수 불변량
- [Fredholm 행렬식](fredholm-determinant.md): [핵 작용소](nuclear-operators.md)의 행렬식과 적분방정식
- [Peter–Weyl 정리](peter-weyl.md): 콤팩트군 위 $L^2$ 의 기약표현 분해
  - [Funk 변환](funk-transform.md): 구면의 대원마다의 평균, 홀함수를 지우는 핵과 짝함수 위의 단사성, 차수 n 구면조화함수에 곱하는 P_n(0), 역변환 공식, 폭과 둘레가 같은 볼록체, Q-ball 확산 영상. Fourier 해석 갈래의 Radon 변환과 대수 개관의 구면조화함수를 먼저 읽는다
    - [구면 코사인 변환](spherical-cosine-transform.md): 핵 |u·v| 로 구면 위의 함수를 적분하는 변환, 짝함수 위의 단사성, 차수마다 곱하는 수, S² 에서 Funk 변환과 잇는 식 (Δ+2)C = 4πF, 조노이드의 지지함수, Cauchy 사영 공식과 사영체, Shephard 문제. 기하 부등식 갈래의 혼합부피를 먼저 읽는다

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [실수](real-numbers.md)
- [수열의 극한](limits.md)
- [완비성](completeness.md)
- [연속함수](continuity.md)
- [이산 Fourier 변환](fourier.md)

#analysis #complex_analysis #overview
