# Legendre 다항식

# 개요

**Legendre 다항식(Legendre polynomials)** 은 구간 $\lbrack -1,1\rbrack$ 에서 가중치 없이 서로 직교하고 $x=1$ 에서 값이 $1$ 인 다항식 열 $P_0,P_1,P_2,\dots$ 이다. $\lbrack -1,1\rbrack$ 에서 $x^3$ 을 일차식으로 근사하려 할 때, 넓이로 잰 오차를 가장 작게 하는 일차식을 구하려면 $1$ 과 $x$ 에 대한 연립방정식을 풀어야 한다.

Legendre 다항식을 기저로 쓰면 근사식의 계수가 적분 하나씩으로 따로 나온다.

# 직관

$\lbrack -1,1\rbrack$ 에서 $x^3$ 에 가장 가까운 일차식 $a+bx$ 를 찾는다. 거리는 차이의 제곱을 적분한 $\int_{-1}^1(x^3-a-bx)^2\thinspace dx$ 로 잰다.

$1$ 과 $x$ 는 $\int_{-1}^1 1\cdot x\thinspace dx=0$ 이라 서로 직교한다. 그래서 $a$ 와 $b$ 를 따로 구할 수 있다. $a$ 는 $x^3$ 과 $1$ 의 내적을 $1$ 의 제곱 노름으로 나눈 $0$ 이다. $b$ 는 $\int x^4\thinspace dx=2/5$ 를 $\int x^2\thinspace dx=2/3$ 으로 나눈 $3/5$ 다.

남은 오차 $x^3-\tfrac35x$ 는 $1$ 과도 $x$ 와도 직교하고, 다음 다항식의 $2/5$ 배다.

$$
P_3(x)=\frac{5x^3-3x}{2}
$$

오차의 제곱 노름은 다음과 같다.

$$
\left(\frac25\right)^2\int_{-1}^1P_3^2\thinspace dx=\frac{4}{25}\cdot\frac27=\frac{8}{175}
$$

$1$, $x$, $x^2$, $x^3$ 에 차례로 앞의 것들과 직교하게 만드는 일을 하면 $P_0,P_1,P_2,P_3$ 이 나온다.

# 정의

$P_n$ 은 차수가 $n$ 이고, $m\ne n$ 이면 $\int_{-1}^1P_mP_n\thinspace dx=0$ 이고, $P_n(1)=1$ 인 다항식이다. 이 조건이 $P_n$ 을 하나로 정한다. [직교다항식](orthogonal-polynomials.md)에서 구간 $(-1,1)$ 과 가중함수 $1$ 로 만든 열을 $P_n(1)=1$ 로 맞춘 것이다.

처음 넷은 다음과 같다.

$$
P_0=1,\qquad P_1=x,\qquad P_2=\frac{3x^2-1}{2},\qquad P_3=\frac{5x^3-3x}{2}
$$

$P_n$ 을 $1/(2^nn!)$ 배한 $(x^2-1)^n$ 의 $n$ 계 도함수로 쓰는 식을 **Rodrigues 공식(Rodrigues' formula)** 이라 한다.

$$
P_n(x)=\frac{1}{2^nn!}\frac{d^n}{dx^n}\left(x^2-1\right)^n
$$

# 성질

## 노름

$\int_{-1}^1P_n^2\thinspace dx=2/(2n+1)$ 이다. Rodrigues 공식에 부분적분을 $n$ 번 하면 $\int(1-x^2)^n\thinspace dx$ 의 상수배가 남고, 이 적분은 베타 적분으로 계산된다. $n=1$ 이면 $\int x^2\thinspace dx=2/3$ 이다.

그래서 $\lbrack -1,1\rbrack$ 에서 $f$ 에 가장 가까운 $n$ 차 이하 다항식은 다음 계수 $c_m$ 으로 $\sum_{m\le n}c_mP_m$ 이다.

$$
c_m=\frac{2m+1}{2}\int_{-1}^1fP_m\thinspace dx
$$

직관 절에서 $c_1=\tfrac32\cdot\tfrac25=\tfrac35$ 이다.

## 점화식

다음 식을 **Bonnet 점화식(Bonnet's recursion)** 이라 한다.

$$
(n+1)P_{n+1}=(2n+1)xP_n-nP_{n-1}
$$

$n=1$ 이면 $2P_2=3x^2-1$ 이다. 직교다항식의 삼항 점화식을 $P_n(1)=1$ 로 맞춘 꼴이다.

## 생성함수

$\vert t\vert\lt 1$ 이고 $x\in\lbrack -1,1\rbrack$ 이면 다음이 성립한다.

$$
\frac{1}{\sqrt{1-2xt+t^2}}=\sum_{n=0}^\infty P_n(x)t^n
$$

$x=1$ 을 넣으면 왼쪽이 $1/(1-t)$ 라 모든 $n$ 에서 $P_n(1)=1$ 이다. $x=-1$ 이면 $1/(1+t)$ 라 $P_n(-1)=(-1)^n$ 이다.

## 미분방정식

$y=P_n$ 은 다음 **Legendre 방정식(Legendre's equation)** 의 해다.

$$
\left((1-x^2)y'\right)'+n(n+1)y=0
$$

이것은 [Sturm–Liouville 이론](sturm-liouville.md)의 고윳값 문제이고, 고윳값 $n(n+1)$ 의 고유함수가 서로 직교한다는 데서도 직교성이 나온다.

## 크기와 영점

$-1\le x\le 1$ 에서 $\vert P_n(x)\vert\le 1$ 이다. $P_n$ 의 영점 $n$ 개는 모두 서로 다른 실수이고 $(-1,1)$ 안에 있다.

# 활용

- [Gauss 구적](gaussian-quadrature.md). $P_n$ 의 영점을 절점으로 쓰는 Gauss–Legendre 구적은 차수 $2n-1$ 이하의 다항식을 정확히 적분한다.
- 다중극 전개. 두 점 $r$, $r'$ 에서 $\vert r'\vert\lt\vert r\vert$ 이면, 생성함수에 $t=\vert r'\vert/\vert r\vert$ 와 두 벡터 사이 각의 코사인을 넣으면 $1/\vert r-r'\vert$ 가 $P_n$ 의 급수로 전개된다. 3 차원 [빠른 다중극 방법](fast-multipole-method.md)이 이 전개를 쓴다.
- [구면조화함수](spherical-harmonics.md). 축에 대해 대칭인 구면조화함수가 $P_n(\cos\theta)$ 이고, 나머지는 연관 Legendre 함수로 적힌다.
- [불연속 Galerkin 방법](discontinuous-galerkin-method.md). 칸마다 $P_n$ 을 기저로 쓰면 질량 행렬이 대각 행렬이다.

# 연관 문서

## 선수지식

- [직교다항식](orthogonal-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #linear_algebra #algorithms
