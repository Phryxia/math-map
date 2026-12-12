# Newton 법

# 개요

**Newton 법(Newton's method)** 은 방정식 $f(x)=0$ 의 해를 구하는 반복법이다. $x^2=2$ 의 해를 소수로 얻으려 할 때 근의 공식은 $\sqrt 2$ 라는 기호만 줄 뿐 자릿수를 주지 않는다. Newton 법은 현재 위치에서 함수를 접선으로 바꿔 치고 그 접선의 영점을 다음 근삿값으로 삼아, $1$, $1.5$, $1.41667$, $1.41422$, $\dots$ 처럼 맞는 자릿수를 빠르게 늘린다.

# 직관

$\cos x = x$ 를 만족하는 $x$ 를 구하려고 한다. 양변에서 $x$ 를 빼면 $\cos x - x = 0$ 이다. 묶어낼 공통 인수가 없고, $x$ 가 코사인 안과 밖에 함께 있어 한쪽으로 모을 수 없다. 근의 공식은 다항식에만 있으므로 이 해를 식으로 쓸 방법이 없다.

식으로 쓸 수 없으니 자릿수를 하나씩 얻는다. $h(x)=\cos x-x$ 는 [미분](derivative.md)가능하므로 한 점 근처에서 접선으로 바꿔 쓸 수 있고, 접선의 영점은 일차방정식이라 풀린다. $x_0=1$ 에서 $h(1)=-0.4597$ , $h'(1)=-1.8415$ 이므로 접선의 영점은 $1-h(1)/h'(1)=0.7504$ 다. 이 점에서 접선을 다시 긋고 그 영점에서 또 긋기를 되풀이하면 $0.7391$ , $0.73908513$ 이 나오는데, 이 절차가 Newton 법이다.

# 정의

## 스칼라 Newton 반복

**Newton 반복(Newton iteration)** 은 미분가능한 $f$ 와 $f'(x_k)\ne 0$ 인 점에서 다음 점화식이다.

$$
x_{k+1} = g(x_k),\qquad g(x) = x - \frac{f(x)}{f'(x)} .
$$

$f$ 가 두 번 미분가능하면 $g$ 의 도함수는 다음과 같다.

$$
g'(x) = \frac{f(x)\thinspace f''(x)}{f'(x)^2} .
$$

**단순근(simple root)** $r$ 은 $f(r) = 0$ , $f'(r) \ne 0$ 인 점이고, 그 점에서 $g'(r) = 0$ 이다. 직관 절의 $h(x)=\cos x-x$ 는 $g(x)=x-(\cos x-x)/(-\sin x-1)$ 이고 $g(1)\approx 0.7504$ 다. 해 $r\approx 0.7391$ 에서 $h'(r)=-\sin r-1\ne 0$ 이므로 $r$ 은 단순근이다.

## 다변수 Newton 법

$F$ 가 $n$ 차원 벡터값 함수일 때 접선 근사는 [Jacobi 행렬](jacobian-matrix.md)로 주어진다.

$$
J(x)\_{ij} = \frac{\partial F_i}{\partial x_j}(x),\qquad J(x_k)\thinspace\Delta_k = -F(x_k),\qquad x_{k+1} = x_k + \Delta_k .
$$

역행렬을 명시적으로 구하지 않고 매 단계 선형계를 푼다. [행렬식](determinants.md)이 0에 가까우면(즉 Jacobi 행렬이 특이에 가까우면) 이 단계가 불안정해진다.

최적화 문제 $\min f(x)$ 에 적용할 때는 $F=\nabla f$ 로 두므로 Jacobi 행렬이 [Hessian](hessian.md) 이 된다.

$$
x_{k+1} = x_k - H(x_k)^{-1} \nabla f(x_k).
$$

이것이 [경사하강법](gradient-descent.md)과의 차이다. 경사하강은 일차 정보만 쓰고 보폭을 따로 정해야 하지만, Newton 법은 이차 정보로 보폭과 방향을 동시에 결정한다. 단, Hessian 이 양의 정부호(positive definite)가 아니면 그 방향이 하강 방향이 아닐 수 있다.

## 수렴 차수

오차를 $e_k=x_k-r$ 이라 할 때, 어떤 상수와 지수에 대해

$$
\lvert e_{k+1}\rvert \le C\thinspace\lvert e_k\rvert^{p}
$$

가 성립하면 **수렴 차수(order of convergence)** 를 $p$ 라 한다. $p=1$ 이면 선형, $p=2$ 면 이차 수렴이다. 개요의 $x^2=2$ 반복에서 오차는 $0.0858$, $0.00245$, $2.1\times 10^{-6}$ 이고, $e_{k+1}/e_k^2$ 이 $0.333$, $0.353$ 으로 거의 일정하므로 $p=2$ 다.

# 성질

## 국소 수렴

$f$ 가 두 번 연속미분가능하고 $r$ 이 단순근이라 하자. $g'$ 이 연속이고 $g'(r) = 0$ 이므로, 임의의 양수 $q \lt 1$ 에 대해 구간 $I = \lbrack r-d, r+d\rbrack$ 를 충분히 작게 잡아 $\lvert g'\rvert \le q$ 가 되게 할 수 있다. [평균값 정리](mean-value-theorem.md)로

$$
\lvert g(x) - r\rvert = \lvert g(x) - g(r)\rvert \le q\thinspace\lvert x - r\rvert \le d
$$

이므로 $g$ 는 $I$ 를 자기 자신으로 보내는 축약사상이다. $I$ 는 완비 [거리 공간](metric-spaces.md)이므로 [축약사상 고정점 정리](banach-fixed-point.md)로 $I$ 안의 어떤 초깃값에서 시작해도 반복열은 유일한 고정점 $r$ 로 수렴한다.

## 이차 수렴

같은 가정 아래 $r$ 에서 Taylor 전개를 하면

$$
0 = f(r) = f(x_k) + f'(x_k)(r - x_k) + \frac{f''(\xi_k)}{2}(r - x_k)^2
$$

인 $\xi_k$ 가 $x_k$ 와 $r$ 사이에 존재한다([미적분학의 기본 정리](fundamental-calculus.md)에서 나오는 적분형 나머지로도 같다). 양변을 $f'(x_k)$ 로 나누고 반복식을 대입하면

$$
e_{k+1} = \frac{f''(\xi_k)}{2 f'(x_k)}\thinspace e_k^{2}
$$

를 얻는다. 따라서 $r$ 근방에서

$$
\lim_{k\to\infty} \frac{\lvert e_{k+1}\rvert}{\lvert e_k\rvert^2} = \left\lvert\frac{f''(r)}{2f'(r)}\right\rvert
$$

이고, 이 값이 유한하면 수렴은 이차다. $f''(r)=0$ 이면 차수가 $3$ 이상이다.

## Kantorovich 정리

초깃값이 해 근처라는 가정 없이 수렴을 보장할 때 Kantorovich 정리(Kantorovich theorem)를 쓴다. 이 정리는 초기점 한 곳의 값만으로 해가 있다는 것까지 증명한다.[^2]

정리. $F$ 가 $\mathbb R^n$ 의 열린 집합 $D$ 에서 미분가능하고, $J$ 가 $D$ 에서 상수 $L$ 의 [Lipschitz 사상](lipschitz-maps.md)이라 하자. 초기점 $x_0$ 에서 $J(x_0)$ 이 가역이고 $\Vert J(x_0)^{-1}\Vert\le\beta$, $\Vert J(x_0)^{-1}F(x_0)\Vert\le\eta$ 라 하자. $h=\beta L\eta$ 와 두 반지름을 다음으로 둔다.

$$
h\le\frac12,\qquad t^\ast=\frac{1-\sqrt{1-2h}}{\beta L},\qquad t^{\ast\ast}=\frac{1+\sqrt{1-2h}}{\beta L}
$$

닫힌 공 $\bar B(x_0,t^\ast)$ 가 $D$ 안에 있으면, Newton 반복열은 이 공 안에 머물며 $F$ 의 근 $x^\ast$ 로 수렴하고, $x^\ast$ 는 $B(x_0,t^{\ast\ast})\cap D$ 에서 유일한 근이다.

증명의 요지. 이차식 $\varphi(t)=\frac{L}{2}t^2-\frac{t}{\beta}+\frac{\eta}{\beta}$ 의 두 근이 $t^\ast$, $t^{\ast\ast}$ 다. $t_0=0$ 에서 $\varphi$ 에 Newton 법을 쓴 수열 $t_k$ 는 증가하며 $t^\ast$ 로 수렴한다. 귀납법으로 $\Vert x_{k+1}-x_k\Vert\le t_{k+1}-t_k$ 를 보이면 $x_k$ 는 Cauchy 수열이고 극한까지의 거리가 $t^\ast-t_k$ 이하다. 이 비교에서 $J$ 의 Lipschitz 조건은 $F(x_{k+1})$ 의 크기를 $\frac{L}{2}\Vert x_{k+1}-x_k\Vert^2$ 이하로 누르는 데 쓴다.

$f(x)=x^3-2x-5$ 와 $x_0=2$, $D=(1.5,\thinspace 2.5)$ 에서 $f'(2)=10$, $f(2)=-1$ 이므로 $\beta=\eta=0.1$ 이고, $\lvert f''\rvert=6\lvert x\rvert\le 15$ 이므로 $L=15$ 다. $h=0.15$ 이고 $t^\ast=0.1089$, $t^{\ast\ast}=1.224$ 이다. 그래서 근을 하나도 계산하지 않고도 $\lbrack 1.8911,\thinspace 2.1089\rbrack$ 에 근이 있고 $D$ 에서 유일하다는 것이 증명된다. 실제 근은 $2.0946$ 이고, Newton 걸음의 길이 $0.1$, $5.4\times10^{-3}$, $1.7\times10^{-5}$ 은 $\varphi$ 의 걸음 $0.1$, $8.8\times10^{-3}$, $7.0\times10^{-5}$ 이하다.

$f(x)=x^2-2$ 처럼 $f$ 자신이 이차식이면 $\varphi$ 가 $f$ 를 그대로 옮긴 것이라서 한계가 정확하다. $x_0=1.5$ 이면 $\beta=1/3$, $\eta=1/12$, $L=2$ 이고 $t^\ast=1.5-\sqrt2$ 가 근까지의 거리와 같다.

Lipschitz 상수 대신 초기점 한 곳의 고계 도함수로 같은 결론을 내는 판정이 [Smale α 이론](smale-alpha-theory.md)이다.

## 수렴 실패의 전형

- 중근. $f$ 가 $r$ 에서 중복도 $m$ 의 근을 가지면 $g'(r)=1-1/m$ 이므로 수렴이 선형으로 떨어진다. 예컨대 이중근에서는 오차가 매 단계 절반씩만 준다. 반복식을 $x-mf/f'$ 로 고치면 이차 수렴이 복구된다([중근에서의 Newton 법](newton-method-multiple-roots.md)).
- 접선이 수평. $f'(x_k)$ 가 0에 가까우면 한 단계에서 아주 멀리 튕겨 나간다.
- 주기 궤도. $f(x)=x^3-2x+2$ 에서 $x_0=0$ 으로 시작하면 $0\to1\to0\to1$ 로 2주기 궤도에 갇힌다. 이 궤도는 끌개이므로 근처의 초깃값도 같은 궤도로 들어간다.
- 발산. $f(x)=x^{1/3}$ 은 원점에서만 0이지만 반복식이 $x_{k+1}=-2x_k$ 가 되어 어떤 초깃값에서도 발산한다. 도함수가 해에서 유계가 아닌 경우다.
- 복소 평면에서의 초깃값 민감성. $z^3-1$ 에 Newton 법을 적용하면 세 근의 유인 영역 경계가 프랙탈이 된다. 그 경계가 [정칙함수](holomorphic-functions.md)의 반복 동역학에서 다루는 [Julia 집합](julia-set.md)이다.

실무에서는 [선탐색](line-search.md)(감쇠 Newton, damped Newton), [신뢰영역](trust-region.md), [이분법](bisection-method.md)과의 결합(Brent 류)으로 이 문제들을 막는다. 감쇠 Newton 은 단계 $x_k + t \Delta_k$ 에서 $t$ 를 1부터 줄여 잔차가 실제로 감소하는 값을 고른다.

## 준Newton 법

Jacobi 행렬이나 Hessian 을 계산하고 분해하는 비용이 큰 경우 근사 행렬을 걸음마다 갱신한다. 갱신은 직전 두 점의 기울기 차가 주는 할선 조건(secant condition)을 만족하도록 정하고, 수렴 차수는 이차에서 초선형으로 떨어진다. 한 변수에서는 도함수를 두 점의 차분으로 바꾼 [할선법](secant-method.md)이 되고 수렴 차수가 $(1+\sqrt5)/2$ 다. 다변수의 Broyden 법, BFGS(Broyden–Fletcher–Goldfarb–Shanno) 와 L-BFGS, 최소제곱의 Gauss–Newton 과 Levenberg–Marquardt 가 [준Newton 법](quasi-newton-methods.md)에 있다.

# 활용

## 제곱근과 역수 계산

$f(x)=x^2-a$ 에 Newton 법을 적용하면 고대의 Heron 알고리즘(Heron's method)이 나온다.

$$
x_{k+1} = \frac{1}{2}\left(x_k + \frac{a}{x_k}\right).
$$

산술기하평균 부등식(inequality of arithmetic and geometric means)으로 두 번째 항부터는 언제나 참값 이상이고, 그 다음부터 단조감소하며 아래로 유계이므로 양수 초깃값에서는 항상 수렴한다.

$a=2$ 에서 초깃값 $1$ 로 시작하면 오차가 대략 $0.08$ , $0.002$ , $2\times10^{-6}$ , $10^{-12}$ 순으로 줄어든다. 유효자릿수가 매 단계 두 배가 되는 이차 수렴의 전형이다[^1].

$f(x)=1/x-a$ 에 적용하면 나눗셈이 없는 역수 반복이 나온다.

$$
x_{k+1} = x_k(2 - a x_k).
$$

이 식에서 $1-ax_{k+1}=(1-ax_k)^2$ 이므로 $0 \lt x_0 \lt 2/a$ 이면 수렴한다. 곱셈과 덧셈만 쓰므로 나눗셈 회로가 없는 하드웨어에서 역수를 이 반복으로 계산한다.

## 수치해석에서의 쓰임

- 비선형 [상미분방정식](ordinary-differential-equations.md)의 암시적 시간 적분, 곧 후진 Euler 나 BDF(backward differentiation formula)에서는 매 시간 단계마다 비선형 방정식이 나오고, 이를 Newton 법으로 푼다.
- 유한요소법으로 이산화한 비선형 편미분방정식도 같은 구조다. 이때 선형계는 직접 분해 대신 반복법으로 풀며, Jacobi 행렬과 벡터의 곱만 필요로 하는 [Newton–Krylov 방법](newton-krylov-methods.md)이 쓰인다.
- 통계에서 [최대가능도 추정](maximum-likelihood.md)의 정규방정식을 풀 때 [Fisher 정보](fisher-information.md)행렬을 Hessian 대신 쓰면 Fisher 점수법(Fisher scoring)이 된다. [일반화선형모형](generalized-linear-models.md)의 표준 적합 절차인 IRLS(iteratively reweighted least squares)가 그 구체형이다.
- 다항식의 근을 구할 때는 동반행렬(companion matrix)의 [고윳값](eigenvalues.md)을 쓰는 방법이 더 안정적이지만, 근을 정밀하게 다듬는 마지막 단계는 여전히 Newton 법이다.

## 볼록 최적화

[볼록성](convexity.md)을 가정하면 감쇠 Newton 법의 반복 횟수 상한이 계산된다. 목적함수가 강볼록하고 Hessian 이 Lipschitz 연속일 때 반복은 두 국면을 거친다. 처음에는 각 단계마다 목적함수가 일정량 이상 감소하는 감쇠 국면이고, 기울기의 노름이 임계값 아래로 내려가면 보폭 $1$ 이 항상 받아들여지며 이차 수렴하는 국면이다.

Newton 방향 $-H(x)^{-1}\nabla f(x)$ 는 좌표의 아핀 변환으로 바뀌지 않으므로 이 상한에 Hessian 의 조건수가 들어가지 않는다. 같은 정확도에 이르는 경사하강법의 반복 횟수는 조건수에 비례한다.

[^1]: Wikipedia, "Newton's method", https://en.wikipedia.org/wiki/Newton%27s_method
[^2]: Wikipedia, "Kantorovich theorem", https://en.wikipedia.org/wiki/Kantorovich_theorem

# 연관 문서

## 선수지식

- [미분](derivative.md)
- [축약사상 고정점 정리](banach-fixed-point.md)
- [최적화 개관](optimization-overview.md)

## 더 알아보기

### 최적화

- [신뢰영역 방법](trust-region.md)
- [준Newton 법](quasi-newton-methods.md)
- [순차 이차 계획법](sequential-quadratic-programming.md)

### 방정식과 행렬

- [중근에서의 Newton 법](newton-method-multiple-roots.md)
- [할선법](secant-method.md)
- [Halley 법](halley-method.md)
- [Laguerre 법](laguerre-method.md)
- [Bairstow 법](bairstow-method.md)
- [Durand–Kerner 법](durand-kerner-method.md)
- [Jenkins–Traub 알고리즘](jenkins-traub-algorithm.md)
- [구간 산술](interval-arithmetic.md)
- [Smale α 이론](smale-alpha-theory.md)
- [호모토피 연속법](homotopy-continuation.md)
- [완전 근사 저장](full-approximation-scheme.md)
- [Newton–Krylov 방법](newton-krylov-methods.md)
- [행렬 부호 함수](matrix-sign-function.md)
- [Kepler 방정식](kepler-equation.md)
- [Rosenbrock 방법](rosenbrock-methods.md)

#optimization #analysis #linear_algebra
