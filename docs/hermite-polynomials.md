# Hermite 다항식

# 개요

**Hermite 다항식(Hermite polynomials)** 은 정규분포의 밀도를 가중치로 한 내적에 대해 서로 직교하는 다항식 열이다. 표준정규분포를 따르는 $Z$ 에 대해 $Z^2+Z$ 의 분산을 구하려면 $Z^4$, $Z^3$ 의 기댓값과 교차항을 하나씩 계산해야 한다.

$Z$ 의 다항식을 Hermite 다항식의 합으로 쓰면 기댓값은 상수항이고, 분산은 계수의 제곱에 정해진 상수를 곱해 더한 값이다.

# 직관

$Z$ 가 표준정규분포를 따르면 $\mathbb E\lbrack Z\rbrack=0$, $\mathbb E\lbrack Z^2\rbrack=1$, $\mathbb E\lbrack Z^3\rbrack=0$, $\mathbb E\lbrack Z^4\rbrack=3$ 이다. $1$, $Z$, $Z^2$ 은 $\mathbb E\lbrack 1\cdot Z^2\rbrack=1$ 이라 서로 상관이 없지 않다.

$Z^2$ 에서 평균 $1$ 을 빼면 $Z^2-1$ 이고, $\mathbb E\lbrack Z^2-1\rbrack=0$, $\mathbb E\lbrack(Z^2-1)Z\rbrack=0$ 이다. 같은 방법으로 $Z^3$ 에서 $1$, $Z$, $Z^2-1$ 방향을 빼면 $Z^3-3Z$ 가 남는다. $1$, $x$, $x^2-1$, $x^3-3x$ 가 처음 네 Hermite 다항식이다.

$Z^2+Z$ 는 $Z^2-1$, $Z$, $1$ 세 항의 합이다. 세 항이 서로 상관이 없으므로 평균은 $1$, 분산은 $\mathbb E\lbrack(Z^2-1)^2\rbrack+\mathbb E\lbrack Z^2\rbrack=2+1=3$ 이다.

# 정의

## 확률론의 Hermite 다항식

$\mathrm{He}\_n$ 은 최고차 계수가 $1$ 인 $n$ 차 다항식이고, 표준정규분포 $Z$ 에 대해 $m\ne n$ 이면 $\mathbb E\lbrack\mathrm{He}\_m(Z)\mathrm{He}\_n(Z)\rbrack=0$ 인 열이다. 다음 식으로도 정의된다.

$$
\mathrm{He}\_n(x)=(-1)^ne^{x^2/2}\frac{d^n}{dx^n}e^{-x^2/2}
$$

처음 다섯은 $1$, $x$, $x^2-1$, $x^3-3x$, $x^4-6x^2+3$ 이다. 이것은 [직교다항식](orthogonal-polynomials.md)에서 가중함수를 [정규분포](normal-distribution.md)의 밀도로 둔 경우다.

## 물리학의 Hermite 다항식

가중함수 $e^{-x^2}$ 에 대해 직교하고 최고차 계수가 $2^n$ 인 다항식을 $H_n$ 이라 쓴다. $H_n(x)=2^{n/2}\mathrm{He}\_n(\sqrt2x)$ 이고, 처음 넷은 $1$, $2x$, $4x^2-2$, $8x^3-12x$ 다.

# 성질

## 노름과 전개

$\mathbb E\lbrack\mathrm{He}\_n(Z)^2\rbrack=n!$ 이다. 그래서 $\mathbb E\lbrack f(Z)^2\rbrack$ 가 유한한 $f$ 를 $f=\sum_nc_n\mathrm{He}\_n$ 으로 쓰면 다음이 성립한다.

$$
c_n=\frac{\mathbb E\lbrack f(Z)\mathrm{He}\_n(Z)\rbrack}{n!},\qquad\mathrm{Var}\thinspace f(Z)=\sum_{n\ge 1}c_n^2n!
$$

$x^4=\mathrm{He}\_4+6\mathrm{He}\_2+3$ 이므로 $\mathbb E\lbrack Z^4\rbrack=3$ 이고, $\mathrm{Var}\thinspace Z^4=24+36\cdot 2=96$ 이다.

## 점화식과 미분

다음 두 식이 성립한다. 첫째는 삼항 점화식이다.

$$
\mathrm{He}\_{n+1}=x\mathrm{He}\_n-n\mathrm{He}\_{n-1},\qquad\mathrm{He}\_n'=n\mathrm{He}\_{n-1}
$$

$n=2$ 이면 $x(x^2-1)-2x=x^3-3x$ 다.

## 생성함수

모든 실수 $x$, $t$ 에서 다음이 성립한다.

$$
e^{xt-t^2/2}=\sum_{n=0}^\infty\mathrm{He}\_n(x)\frac{t^n}{n!}
$$

$x=Z$ 를 넣고 기댓값을 취하면 왼쪽은 $e^{-t^2/2}\mathbb E\lbrack e^{tZ}\rbrack=1$ 이므로 $n\ge 1$ 에서 $\mathbb E\lbrack\mathrm{He}\_n(Z)\rbrack=0$ 이다.

## 미분방정식

$y=\mathrm{He}\_n$ 은 $y''-xy'+ny=0$ 의 해다. 연산자 $L=d^2/dx^2-x\thinspace d/dx$ 는 $dX=-X\thinspace dt+\sqrt2\thinspace dW$ 로 움직이는 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)의 생성작용소이고, $\mathrm{He}\_n$ 은 고윳값 $-n$ 의 고유함수다.

# 활용

- [조화 진동자](harmonic-oscillator.md). 양자 조화 진동자의 $n$ 번째 에너지 고유함수는 $H_n(x)e^{-x^2/2}$ 의 상수배다.
- [Gauss 구적](gaussian-quadrature.md). $H_n$ 의 영점을 절점으로 쓰는 Gauss–Hermite 구적은 $e^{-x^2}$ 가 곱해진 적분을 계산한다.
- 정규분포에 대한 [Poincaré 부등식](poincare-inequality.md). $f$ 를 $\mathrm{He}\_n$ 으로 전개하면 $\mathbb E\lbrack f'(Z)^2\rbrack=\sum_nc_n^2n\cdot n!$ 이 분산 $\sum_{n\ge 1}c_n^2n!$ 이상이다.
- 다항식 혼돈 전개(polynomial chaos expansion). 정규분포를 따르는 입력을 받는 모형의 출력을 $\mathrm{He}\_n$ 으로 전개해 평균과 분산을 계수로 읽는다.

# 연관 문서

## 선수지식

- [직교다항식](orthogonal-polynomials.md)
- [정규분포](normal-distribution.md)

## 더 알아보기

- [Breuer–Major 정리](breuer-major-theorem.md)

#probability #analysis
