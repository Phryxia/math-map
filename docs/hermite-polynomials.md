# Hermite 다항식

# 개요

**Hermite 다항식(Hermite polynomials)** 은 정규분포의 밀도를 가중치로 한 내적에 대해 서로 직교하는 다항식 열이다. 표준정규분포를 따르는 $Z$ 에 대해 $Z^2+Z$ 의 분산을 구하려면 $Z^4$, $Z^3$ 의 기댓값과 교차항을 하나씩 계산해야 한다.

$Z$ 의 다항식을 Hermite 다항식의 합으로 쓰면 기댓값은 상수항이고, 분산은 계수의 제곱에 정해진 상수를 곱해 더한 값이다.

# 직관

$Z$ 가 표준정규분포를 따르면 $\mathbb E\lbrack Z\rbrack=0$, $\mathbb E\lbrack Z^2\rbrack=1$, $\mathbb E\lbrack Z^3\rbrack=0$, $\mathbb E\lbrack Z^4\rbrack=3$ 이다. 두 확률변수의 곱의 기댓값을 내적으로 보면, $1$ 과 $Z^2$ 은 내적 $\mathbb E\lbrack 1\cdot Z^2\rbrack=1$ 이 $0$ 이 아니어서 직교하지 않는다.

$Z^2$ 에서 평균 $1$ 을 빼면 $Z^2-1$ 이고, $\mathbb E\lbrack Z^2-1\rbrack=0$, $\mathbb E\lbrack(Z^2-1)Z\rbrack=\mathbb E\lbrack Z^3\rbrack-\mathbb E\lbrack Z\rbrack=0$ 이다. 같은 방법으로 $Z^3$ 에서 $1$, $Z$, $Z^2-1$ 방향을 뺀다. 각 방향의 계수는 내적을 그 방향의 제곱 노름으로 나눈 값이다. $\mathbb E\lbrack Z^3\rbrack=0$ 이고 $\mathbb E\lbrack Z^3(Z^2-1)\rbrack=\mathbb E\lbrack Z^5\rbrack-\mathbb E\lbrack Z^3\rbrack=0$ 이어서 $1$ 과 $Z^2-1$ 방향은 빼지 않는다. $Z$ 방향의 계수는 $\mathbb E\lbrack Z^4\rbrack/\mathbb E\lbrack Z^2\rbrack=3$ 이어서 $Z^3-3Z$ 가 남는다. $1$, $x$, $x^2-1$, $x^3-3x$ 가 처음 네 Hermite 다항식이다.

$Z^2+Z$ 는 $Z^2-1$, $Z$, $1$ 세 항의 합이다. 세 항이 서로 직교하므로 평균은 상수항 $1$ 이고, 분산은 나머지 두 항의 제곱 노름의 합이다.

$$
\begin{aligned}
\mathbb E\lbrack(Z^2-1)^2\rbrack&=\mathbb E\lbrack Z^4\rbrack-2\mathbb E\lbrack Z^2\rbrack+1=3-2+1=2\cr
\mathrm{Var}(Z^2+Z)&=2+\mathbb E\lbrack Z^2\rbrack=2+1=3
\end{aligned}
$$

# 정의

## 확률론의 Hermite 다항식

$\mathrm{He}\_n$ 은 최고차 계수가 $1$ 인 $n$ 차 다항식이고, 표준정규분포 $Z$ 에 대해 $m\ne n$ 이면 $\mathbb E\lbrack\mathrm{He}\_m(Z)\mathrm{He}\_n(Z)\rbrack=0$ 인 열이다. 다음 식으로도 정의된다.

$$
\mathrm{He}\_n(x)=(-1)^ne^{x^2/2}\frac{d^n}{dx^n}e^{-x^2/2}
$$

$n=1$ 이면 $-e^{x^2/2}\cdot(-xe^{-x^2/2})=x$ 다. 처음 다섯은 $1$, $x$, $x^2-1$, $x^3-3x$, $x^4-6x^2+3$ 이다.

이 식이 직교 조건을 만족하는 까닭은 부분적분이다. 표준정규밀도를 $\varphi$ 라 하면 $\mathrm{He}\_n\varphi=(-1)^n\varphi^{(n)}$ 이므로, 다항식 $p$ 에 대해 부분적분을 $n$ 번 하면 다음이 나온다. 경계항은 $\varphi$ 가 빨리 줄어서 모두 $0$ 이다.

$$
\begin{aligned}
\mathbb E\lbrack p(Z)\mathrm{He}\_n(Z)\rbrack&=(-1)^n\int p(x)\varphi^{(n)}(x)\thinspace dx\cr
&=\int p^{(n)}(x)\varphi(x)\thinspace dx
\end{aligned}
$$

$p$ 의 차수가 $n$ 보다 작으면 $p^{(n)}=0$ 이어서 직교한다. $p=\mathrm{He}\_n$ 이면 최고차 계수가 $1$ 이어서 $p^{(n)}=n!$ 이다. 이것은 [직교다항식](orthogonal-polynomials.md)에서 가중함수를 [정규분포](normal-distribution.md)의 밀도로 둔 경우다.

## 물리학의 Hermite 다항식

가중함수 $e^{-x^2}$ 에 대해 직교하고 최고차 계수가 $2^n$ 인 다항식을 $H_n$ 이라 쓴다. $H_n(x)=2^{n/2}\mathrm{He}\_n(\sqrt2x)$ 이고, 처음 넷은 $1$, $2x$, $4x^2-2$, $8x^3-12x$ 다.

# 성질

## 노름과 전개

$\mathbb E\lbrack\mathrm{He}\_n(Z)^2\rbrack=n!$ 이다. 정의 절의 부분적분에 $p=\mathrm{He}\_n$ 을 넣은 결과다. 그래서 $\mathbb E\lbrack f(Z)^2\rbrack$ 가 유한한 $f$ 를 $f=\sum_nc_n\mathrm{He}\_n$ 으로 쓰면 다음이 성립한다.

$$
\begin{aligned}
c_n&=\frac{\mathbb E\lbrack f(Z)\mathrm{He}\_n(Z)\rbrack}{n!}\cr
\mathrm{Var}\thinspace f(Z)&=\sum_{n\ge 1}c_n^2n!
\end{aligned}
$$

첫 식은 양변에 $\mathrm{He}\_n(Z)$ 를 곱해 기댓값을 취하면 직교성으로 $c_n$ 항만 남아서 나온다. 둘째 식은 평균이 $c_0$ 이고 나머지 항들이 서로 직교해서 나온다.

$x^4=\mathrm{He}\_4+6\mathrm{He}\_2+3$ 이다. 오른쪽을 펼쳐 확인한다.

$$
\begin{aligned}
\mathrm{He}\_4+6\mathrm{He}\_2+3
&=(x^4-6x^2+3)+(6x^2-6)\cr
&\quad+3\cr
&=x^4
\end{aligned}
$$

그래서 $\mathbb E\lbrack Z^4\rbrack=3$ 이고, $\mathrm{Var}\thinspace Z^4=1^2\cdot 4!+6^2\cdot 2!=24+72=96$ 이다. 직접 계산한 $\mathbb E\lbrack Z^8\rbrack-3^2=105-9=96$ 과 같다.

## 점화식과 미분

다음 두 식이 성립한다. 첫째는 삼항 점화식이다.

$$
\begin{aligned}
\mathrm{He}\_{n+1}&=x\mathrm{He}\_n-n\mathrm{He}\_{n-1}\cr
\mathrm{He}\_n'&=n\mathrm{He}\_{n-1}
\end{aligned}
$$

$n=2$ 이면 $x(x^2-1)-2x=x^3-3x$ 다. 두 식은 아래 생성함수를 미분해 계수를 맞추면 나온다. $x$ 로 미분하면 왼쪽에 $t$ 가 곱해지므로 $t^n/n!$ 의 계수에서 $\mathrm{He}\_n'=n\mathrm{He}\_{n-1}$ 이 나온다. $t$ 로 미분하면 왼쪽에 $x-t$ 가 곱해지므로 $t^n/n!$ 의 계수에서 첫 식이 나온다.

## 생성함수

모든 실수 $x$, $t$ 에서 다음이 성립한다.

$$
e^{xt-t^2/2}=\sum_{n=0}^\infty\mathrm{He}\_n(x)\frac{t^n}{n!}
$$

$x=Z$ 를 넣고 기댓값을 취하면 왼쪽은 $e^{-t^2/2}\mathbb E\lbrack e^{tZ}\rbrack=e^{-t^2/2}e^{t^2/2}=1$ 이므로, $t^n$ 의 계수를 맞추면 $n\ge 1$ 에서 $\mathbb E\lbrack\mathrm{He}\_n(Z)\rbrack=0$ 이다.

## 미분방정식

$y=\mathrm{He}\_n$ 은 $y''-xy'+ny=0$ 의 해다. 미분 공식을 두 번 쓰면 $y'=n\mathrm{He}\_{n-1}$, $y''=n(n-1)\mathrm{He}\_{n-2}$ 이고, 점화식을 $n-1$ 에서 쓰면 $\mathrm{He}\_n=x\mathrm{He}\_{n-1}-(n-1)\mathrm{He}\_{n-2}$ 다. 넣으면 다음이 된다.

$$
\begin{aligned}
y''-xy'+ny&=n\bigl((n-1)\mathrm{He}\_{n-2}-x\mathrm{He}\_{n-1}+\mathrm{He}\_n\bigr)\cr
&=0
\end{aligned}
$$

연산자 $L=d^2/dx^2-x\thinspace d/dx$ 는 $dX=-X\thinspace dt+\sqrt2\thinspace dW$ 로 움직이는 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)의 생성작용소이고, $\mathrm{He}\_n$ 은 고윳값 $-n$ 의 고유함수다.

# 활용

- [조화 진동자](harmonic-oscillator.md). 양자 조화 진동자의 $n$ 번째 에너지 고유함수는 $H_n(x)e^{-x^2/2}$ 의 상수배다.
- [Gauss 구적](gaussian-quadrature.md). $H_n$ 의 영점을 절점으로 쓰는 Gauss–Hermite 구적은 $e^{-x^2}$ 가 곱해진 적분을 계산한다.
- 정규분포에 대한 [Poincaré 부등식](poincare-inequality.md). $f$ 를 $\mathrm{He}\_n$ 으로 전개하면 미분 공식에서 $f'=\sum_nc_nn\mathrm{He}\_{n-1}$ 이다. 그래서 직교성에서 다음이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack f'(Z)^2\rbrack
&=\sum_nc_n^2n^2(n-1)!\cr
&=\sum_nc_n^2n\cdot n!
\end{aligned}
$$

$n\ge 1$ 인 각 항이 분산의 같은 항보다 $n$ 배 크므로 분산 $\sum_{n\ge 1}c_n^2n!$ 이상이다.
- 다항식 혼돈 전개(polynomial chaos expansion). 정규분포를 따르는 입력을 받는 모형의 출력을 $\mathrm{He}\_n$ 으로 전개해 평균과 분산을 계수로 읽는다.

# 연관 문서

## 선수지식

- [직교다항식](orthogonal-polynomials.md)
- [정규분포](normal-distribution.md)

## 더 알아보기

- [Breuer–Major 정리](breuer-major-theorem.md)

#probability #analysis
