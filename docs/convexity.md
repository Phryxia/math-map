# 볼록성

# 개요

**볼록성(convexity)** 은 집합에서는 두 점을 잇는 선분이 집합 안에 들고, 함수에서는 그래프 위 두 점을 잇는 선분이 그래프 아래로 내려가지 않는 성질이다. 골짜기가 여러 개인 땅에서 가장 낮은 곳을 찾으려고 내리막을 따라 걸으면 가까운 골짜기에서 멈출 수 있다. 골짜기가 하나뿐인 그릇 모양의 땅에서는 어디서 출발하든 내리막을 따라가면 가장 낮은 곳에 닿는다. 볼록함수의 최솟값 문제에서는 국소 최소가 전역 최소이므로 내리막을 따라가는 방법으로 답을 구한다.

# 직관

함수 $g(x)=x^4-2x^2$ 은 $x=-1$ 과 $x=1$ 에서 가장 작은 값 $-1$ 을 갖고, 그 사이 $x=0$ 에서 값 $0$ 의 봉우리를 넘는다. $x=-2$ 에서 출발해 내리막을 따라가면 $x=-1$ 에서 멈춘다. 거기서는 어느 쪽으로 조금 움직여도 값이 커지므로, $x=1$ 에 골짜기가 하나 더 있는지는 근방의 정보로 알 수 없다. $g$ 의 그래프에서 $x=-1$ 과 $x=1$ 을 잇는 현은 높이 $-1$ 의 수평선인데, 그 사이 $x=0$ 에서 그래프가 현보다 위에 있다.

일반적인 함수에서는 한 점 근방의 정보로 멀리 있는 골짜기를 알 수 없다. 볼록함수에서는 두 점 사이의 함숫값이 양 끝의 선형보간을 넘지 않으므로, 어느 방향으로도 값이 내려가지 않는 점이 전역에서 가장 낮다. 접선도 그래프 아래에 깔리므로 한 점에서 계산한 기울기가 최솟값의 하한을 준다.

최적화 문제의 난이도는 선형과 비선형보다 볼록과 비볼록으로 갈린다. 볼록 문제는 차원이 커도 다항시간에 원하는 정밀도까지 풀리고, 비볼록 문제는 이차식에서도 NP(nondeterministic polynomial time)-난해가 된다. 목적함수만 볼록해서는 부족하고 허용 영역도 볼록해야 한다. $x^2$ 은 볼록하지만 $\lbrace-1,1\rbrace$ 위에서는 최소점이 둘이다.

# 정의

## 볼록집합

**볼록집합(convex set)** 은 임의의 두 점을 잇는 선분을 포함하는 집합이다. [벡터 공간](vector-spaces.md) $\mathbb{R}^n$ 의 부분집합 $K$ 가 볼록집합인 것은 모든 $x,y\in K$ 와 $t\in[0,1]$ 에 대해

$$
(1-t)x+ty\in K
$$

인 것이다. 초평면, 반공간, 공, 다면체, 양반정치 [행렬](matrices.md) 전체가 볼록집합이다. $\lbrace -1,1\rbrace$ 은 $t=1/2$ 에서 $0$ 을 포함하지 않으므로 볼록집합이 아니고, 구간 $\lbrack -1,1\rbrack$ 은 볼록집합이다.

## 볼록함수

**볼록함수(convex function)** 는 그래프가 임의의 현 아래에 있는 함수다. 볼록집합 $K$ 위의 $f:K\to\mathbb{R}$ 가 볼록함수인 것은 모든 $x,y\in K$ 와 $t\in[0,1]$ 에 대해

$$
f((1-t)x+ty)\le(1-t)f(x)+tf(y)
$$

인 것이다. 서로 다른 $x,y$ 와 $0\lt t\lt 1$ 에서 부등식이 엄밀하면 **엄밀히 볼록(strictly convex)** 하고, $-f$ 가 볼록하면 $f$ 는 **오목(concave)** 하다.

$f(x)=x^2$ 에서 $x=-1$, $y=1$, $t=1/2$ 이면 왼쪽은 $f(0)=0$, 오른쪽은 $1$ 이다. $x^2$ 은 엄밀히 볼록하고, $\vert x\vert$ 는 $x=1$, $y=2$ 에서 등호가 성립하므로 볼록하지만 엄밀히 볼록하지는 않다. 직관 절의 $g$ 는 $x=-1$, $y=1$, $t=1/2$ 에서 $g(0)=0\gt -1$ 이므로 볼록이 아니다.

## 에피그래프

$f:K\to\mathbb{R}$ 의 **에피그래프(epigraph)** 는 그래프 위쪽 영역이다.

$$
\mathrm{epi}\thinspace f=\lbrace(x,s)\in K\times\mathbb{R}: f(x)\le s\rbrace
$$

$x^2$ 의 에피그래프는 포물선 $s=x^2$ 과 그 위쪽이다. $f$ 가 볼록함수인 것과 $\mathrm{epi}\thinspace f$ 가 볼록집합인 것은 동치다. 함수에 대한 명제가 집합에 대한 명제로 바뀌므로 분리초평면 정리를 함수에 쓸 수 있다.

## 판정 조건

| 가정 | 볼록 조건 |
|---|---|
| 없음 | 선분 부등식 |
| $f$ 미분가능 | 모든 $x,y$ 에서 $f(y)\ge f(x)+\nabla f(x)^{\mathsf{T}}(y-x)$ |
| $f$ 두 번 미분가능 | 모든 $x$ 에서 [Hessian 행렬](hessian.md) $\nabla^2 f(x)$ 가 양반정치 |

일변수에서 셋째 조건은 $f''\ge0$ 이다.

# 성질

## 보존 연산

- 볼록집합의 교집합은 볼록집합이다. 임의 개수에서도 성립한다. 두 점이 교집합에 있으면 선분이 각 집합에 들어간다.
- 합집합은 일반적으로 볼록하지 않다. 떨어진 두 구간의 합집합이 반례다.
- 볼록함수의 음이 아닌 계수 합, 아핀사상과의 합성 $f(Ax+b)$ , 점별 상한 $\sup_i f_i$ 는 볼록함수다.
- 볼록함수 $g$ 와 증가하는 볼록함수 $h$ 의 합성 $h\circ g$ 는 볼록함수다. 순서를 바꾼 $g\circ h$ 는 일반적으로 볼록하지 않다.

점별 상한 규칙에서 최댓값, 대칭행렬의 최대 [고윳값](eigenvalues.md), 벡터의 큰 성분 $k$ 개의 합처럼 미분불가능한 함수의 볼록성이 나온다.

## 제곱함수

$$
(1-t)x^2+ty^2-\bigl((1-t)x+ty\bigr)^2=t(1-t)(x-y)^2\ge0
$$

이고 $0\lt t\lt 1$ , $x\ne y$ 에서 우변이 양수이므로 $x^2$ 은 엄밀히 볼록하다. 아핀사상과의 합성 규칙에 따라 최소제곱 목적함수 $\Vert Ax-b\Vert_2^2$ 도 볼록하다.

## 국소 최소의 전역성

볼록집합 위의 볼록함수에서 국소 최소점은 전역 최소점이다. 국소 최소는 [거리 공간](metric-spaces.md)의 근방으로 정의한다.

*증명.* 국소 최소점 $x$ 와 $f(y)\lt f(x)$ 인 $y$ 가 있다고 하자. $t\gt 0$ 를 충분히 작게 잡으면 $z=(1-t)x+ty$ 는 $x$ 의 임의의 근방에 들어가고

$$
f(z)\le(1-t)f(x)+tf(y)\lt f(x)
$$

이므로 $x$ 가 국소 최소라는 가정에 모순이다.

엄밀히 볼록하면 최소점은 존재할 경우 유일하다. 서로 다른 두 최소점의 중점에서 값이 더 작아진다. 최소점의 존재는 볼록성만으로 보장되지 않는다. $(0,1)$ 위의 항등함수는 볼록하지만 최솟값을 달성하지 않고, 존재에는 [콤팩트성](compactness.md)이나 강제성 조건이 따로 든다.

## 접선 하한

미분가능한 볼록함수 $f$ 는 모든 $x,y$ 에서 $f(y)\ge f(x)+\nabla f(x)^{\mathsf{T}}(y-x)$ 를 만족한다. 우변은 한 점 $x$ 에서만 계산한 $y$ 의 아핀함수이므로, 한 점의 기울기가 함수 전체의 하한을 준다. $\nabla f(x)=0$ 이면 $x$ 가 전역 최소점이다. 이 하한을 제약 있는 문제로 확장한 것이 [Lagrange 쌍대성](lagrange-duality.md)이고, 볼록 문제가 Slater 조건을 만족하면 쌍대 문제의 최적값이 원 문제의 최적값과 같다.

## Jensen 부등식

[Jensen 부등식](jensen-inequality.md)은 볼록함수 $f$ 와 [확률변수](random-variables.md) $X$ 에 대해

$$
f(\mathbb{E}[X])\le\mathbb{E}[f(X)]
$$

이다. 선분 부등식을 두 점의 가중평균에서 확률측도의 평균으로 일반화한 것이다. 산술·기하평균 부등식, [KL divergence](kl-divergence.md)(Kullback–Leibler)가 음이 아니라는 것, [Shannon 엔트로피](entropy.md)가 [균등분포](uniform-distribution.md)에서 최대라는 것이 이 부등식에서 나온다.

## 분리초평면 정리

서로소인 두 볼록집합 $A,B\subseteq\mathbb{R}^n$ 에 대해 모든 $x\in A$ , $y\in B$ 에서 $a^{\mathsf{T}}x\le b\le a^{\mathsf{T}}y$ 인 $a\ne0$ 과 $b$ 가 있다. 최적해가 아닌 점에서는 개선 방향의 집합과 허용 영역을 분리하는 초평면이 있고, 그 법선이 쌍대 변수다. [선형계획법](linear-programming.md)의 강쌍대성과 KKT(Karush–Kuhn–Tucker) 조건이 이 정리에서 나온다.

# 활용

- [경사하강법](gradient-descent.md)은 볼록함수에서 전역 최소로 수렴한다. 매끄러움과 강볼록성을 더하면 수렴 속도가 정량화된다. 신경망 학습처럼 비볼록인 문제에서는 같은 알고리즘을 쓰되 수렴 보증이 없다.
- 볼록 완화는 어려운 문제를 볼록 문제로 바꿔 최적값의 하한을 얻는다. 정수 제약을 구간으로 푸는 선형계획 완화, $\ell_0$ 를 $\ell_1$ 으로 바꾸는 희소 회귀, 계수 제약을 핵노름으로 바꾸는 [행렬 완성](matrix-completion.md)이 여기 든다. 완화된 답과 원래 답의 간극은 [근사 알고리즘](approximation-algorithms.md)에서 다룬다.
- 제약 $g(x)\le0$ 의 허용 영역은 $g$ 가 볼록함수이면 볼록집합이다. 등식 제약 $g(x)=0$ 은 $g$ 가 아핀일 때만 허용 영역이 볼록하다. $g(x)\le0$ 과 $-g(x)\le0$ 으로 쪼개도 $g$ 와 $-g$ 가 모두 볼록하려면 $g$ 가 아핀이어야 한다.[^1]

[^1]: Stephen Boyd and Lieven Vandenberghe, *Convex Optimization*, Chapters 2–4. 볼록집합, 볼록함수, 보존 연산과 최적화 조건. https://web.stanford.edu/~boyd/cvxbook/

# 연관 문서

## 선수지식

- [벡터 공간](vector-spaces.md)
- [거리 공간](metric-spaces.md)
- [최적화 개관](optimization-overview.md)

## 더 알아보기

### 볼록 해석과 쌍대성

- [Jensen 부등식](jensen-inequality.md)
- [산술-기하 평균 부등식](am-gm-inequality.md)
- [Hermite–Hadamard 부등식](hermite-hadamard-inequality.md)
- [부분미분](subdifferential.md)
- [볼록 공액](convex-conjugate.md)
- [준볼록 함수](quasiconvex-functions.md)
- [Farkas 보조정리](farkas-lemma.md)
- [Lagrange 쌍대성](lagrange-duality.md)
- [다수화](majorization.md)

### 볼록체의 기하

- [Krein–Milman 정리](krein-milman.md)
- [Brunn–Minkowski 부등식](brunn-minkowski.md)
- [Helly 정리](helly-theorem.md)
- [너비가 일정한 곡선](curves-of-constant-width.md)
- [Bézier 곡선](bezier-curves.md)
- [John 타원체](john-ellipsoid.md)

### 알고리즘과 응용

- [경사하강법](gradient-descent.md)
- [선형계획법](linear-programming.md)
- [기하 중앙값](geometric-median.md)
- [Bregman divergence](bregman-divergence.md)
- [압축 센싱](compressed-sensing.md)
- [곱셈 가중치 절차](multiplicative-weights.md)
- [볼록 껍질 알고리즘](convex-hull-algorithms.md)
- [볼록 비용 흐름](convex-cost-flow.md)
- [Nash 협상 해](nash-bargaining-solution.md)
- [Bayes 설득](bayesian-persuasion.md)

#optimization #analysis
