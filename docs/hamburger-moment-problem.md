# Hamburger 적률 문제

# 개요

**Hamburger 적률 문제(Hamburger moment problem)** 는 실수 위의 확률분포를 적률 $s_n=\mathbb E\lbrack X^n\rbrack$ 의 수열만으로 되찾는 문제다. 평균이 $1$ 이고 제곱의 평균이 $0$ 인 확률변수는 없다. 이처럼 아무 수열이나 적률이 되지는 못하고, 적률이 같아도 분포가 다를 수 있다.

Hamburger 정리는 수열이 적률 수열인 것을 수열로 만든 행렬들이 양의 준정부호인 것으로 판정하고, Carleman 조건은 적률이 너무 빨리 커지지 않으면 분포가 하나로 정해진다는 것을 보인다.

# 직관

확률변수 $X$ 와 실수 $c_0,c_1$ 에 대해 $(c_0+c_1X)^2$ 은 음이 아니므로 그 평균도 음이 아니다. 평균을 적률로 쓰면 다음이 나온다.

$$
\mathbb E\lbrack(c_0+c_1X)^2\rbrack=c_0^2s_0+2c_0c_1s_1+c_1^2s_2\ge 0
$$

$s_0=1$, $s_1=1$, $s_2=0$ 이면 $c_0=1$, $c_1=-1$ 에서 좌변이 $1-2+0=-1$ 이다. 그러므로 $(1,1,0)$ 으로 시작하는 수열은 적률 수열이 아니다. 일차식 대신 계수가 $c_0,\dots,c_n$ 인 $n$ 차 다항식 $p(x)=\sum_k c_kx^k$ 을 넣어도 같다. $p(X)^2$ 을 전개하면 $c_ic_jX^{i+j}$ 꼴의 항이 나오므로 다음이 된다.

$$
\begin{aligned}
\mathbb E\lbrack p(X)^2\rbrack
&=\sum_{i,j=0}^{n}c_ic_j\thinspace s_{i+j}\ge 0
\end{aligned}
$$

그래서 수열마다 같은 검사를 모든 차수에서 할 수 있다.

[Hausdorff 적률 문제](hausdorff-moment-problem.md)에서는 분포가 $\lbrack 0,1\rbrack$ 에 있어 적률이 분포를 하나로 정했다. 실수 전체로 넓히면 [로그정규분포](lognormal-distribution.md)처럼 적률이 모두 같은 다른 분포가 생긴다. $Y$ 가 표준정규분포일 때 $X=e^Y$ 의 적률은 $\mathbb E\lbrack e^{nY}\rbrack$ 이므로 정규분포의 적률생성함수에서 $s_n=e^{n^2/2}$ 이다. 이 적률은 매우 빨리 커지고, 이 증가 속도가 유일성을 깨는 자리다.

# 정의

실수 위의 확률측도 $\mu$ 의 모든 적률 $s_n=\int x^n\thinspace d\mu(x)$ 이 유한할 때 $(s_n)$ 을 $\mu$ 의 **적률 수열(moment sequence)** 이라 한다.

수열 $(s_n)$ 에서 $(i,j)$ 성분이 $s_{i+j}$ 인 $(n+1)\times(n+1)$ 행렬 $H_n$ 을 [Hankel 행렬](hankel-matrices.md)이라 한다. $n=1$ 에서는 다음과 같다.

$$
H_1=\begin{pmatrix}s_0&s_1\cr s_1&s_2\end{pmatrix}
$$

직관 절의 합 $\sum c_ic_js_{i+j}$ 는 벡터 $c=(c_0,\dots,c_n)$ 에 대한 이차형식 $c^{\top}H_nc$ 이다. 그래서 직관 절의 부등식은 $H_n$ 이 양의 준정부호라는 조건이다. 수열 $(1,1,0)$ 에서 $H_1$ 의 행렬식은 $s_0s_2-s_1^2=0-1=-1$ 이다. 양의 준정부호 행렬의 행렬식은 음이 아니므로 $H_1$ 은 양의 준정부호가 아니다.

적률 수열 $(s_n)$ 을 갖는 확률측도가 하나뿐이면 적률 문제가 **결정적(determinate)** 이라 하고, 둘 이상이면 **비결정적(indeterminate)** 이라 한다. 로그정규분포의 적률 수열은 비결정적이다.

# 성질

## Hamburger 정리

*정리.* $s_0=1$ 인 수열 $(s_n)$ 이 실수 위의 확률측도의 적률 수열인 것은 모든 $n$ 에서 $H_n$ 이 양의 준정부호인 것과 동치다[^1].

*증명의 요지.* 필요조건은 직관 절의 계산을 $n$ 차 다항식으로 넓힌 것이다. 충분조건은 다항식 위의 선형범함수 $L(x^n)=s_n$ 에서 출발한다. $H_n$ 이 양의 준정부호이면 모든 다항식 $p$ 에서 $L(p^2)=c^{\top}H_nc\ge 0$ 이다.

실수 위에서 음이 아닌 다항식 $r$ 은 두 다항식의 제곱의 합이다. $r$ 의 실근은 부호가 바뀌지 않아야 하므로 짝수 중복도로 나오고, 허근은 켤레 쌍으로 나온다. 각 쌍에서 근 하나씩과 실근의 절반을 모아 복소계수 다항식 $q$ 를 만들면 $r=a\thinspace q\bar q$ ($a\gt 0$) 이고, $q=u+iv$ 로 실수부와 허수부를 나누면 $r=a(u^2+v^2)$ 이다. 그래서 $L$ 은 음이 아닌 다항식에서 음이 아니다.

이런 범함수를 M. Riesz 확장 정리로 다항식으로 눌리는 연속함수까지 양의 범함수로 넓히고 측도로 표현하면 원하는 $\mu$ 가 나온다. ∎

## Carleman 조건

*정리.* 적률 수열 $(s_n)$ 이 다음을 만족하면 적률 문제는 결정적이다[^1].

$$
\sum_{n=1}^{\infty}s_{2n}^{-1/(2n)}=\infty
$$

이 합의 항은 $2n$ 차 적률의 $2n$ 제곱근의 역수다. 적률이 빨리 커질수록 항이 빨리 작아져 합이 수렴하기 쉽다.

표준정규분포는 $s_{2n}=(2n-1)!!$ 이다. 이것은 $2n$ 보다 작은 홀수 $n$ 개의 곱이라 $(2n)^n$ 이하이고, 그래서 $s_{2n}^{-1/(2n)}\ge 1/\sqrt{2n}$ 이며 합이 발산한다. 그러므로 정규분포는 적률로 정해진다. 로그정규분포는 $s_{2n}=e^{(2n)^2/2}=e^{2n^2}$ 이라 $s_{2n}^{-1/(2n)}=e^{-n}$ 이어서 합이 수렴하고, 조건이 성립하지 않는다. 조건은 충분조건이므로 성립하지 않는다는 사실만으로 비결정적이라고 할 수는 없고, 로그정규분포의 비결정성은 [Hausdorff 적률 문제](hausdorff-moment-problem.md) 문서의 반례로 따로 보인다.

## 적률생성함수와의 관계

[적률생성함수](moment-generating-function.md) $\mathbb E\lbrack e^{tX}\rbrack$ 가 $0$ 의 근방에서 유한하면 Carleman 조건이 성립한다. $\vert t\vert\le\delta$ 에서 유한하다고 하자. $e^{\delta\vert x\vert}$ 의 급수에서 한 항만 남기면 $e^{\delta\vert x\vert}\ge(\delta x)^{2n}/(2n)!$ 이므로 다음이 나온다. $C$ 는 $e^{\delta X}$ 와 $e^{-\delta X}$ 의 평균의 합이다.

$$
\begin{aligned}
s_{2n}
&\le\frac{(2n)!}{\delta^{2n}}\thinspace\mathbb E\lbrack e^{\delta\vert X\vert}\rbrack\cr
&\le\frac{(2n)!}{\delta^{2n}}\thinspace C
\end{aligned}
$$

$(2n)!\le(2n)^{2n}$ 이므로 $s_{2n}^{-1/(2n)}$ 은 $\delta C^{-1/(2n)}/(2n)$ 이상이고, 조화급수처럼 합이 발산한다. 로그정규분포는 모든 $t\gt 0$ 에서 적률생성함수가 발산하므로 이 판정을 쓸 수 없다.

# 활용

- [직교다항식](orthogonal-polynomials.md)은 $L(p\thinspace q)$ 를 내적으로 한 다항식 공간의 Gram–Schmidt 결과다. Hankel 행렬이 양의 정부호이면 이 내적이 정의되고, 삼항 점화식의 계수로 측도를 되찾는 Favard 정리(Favard's theorem)가 Hamburger 정리의 다른 형태다.
- 적률법(method of moments)으로 분포의 수렴을 보일 때, 극한 분포가 결정적이면 적률의 수렴이 분포의 수렴을 함의한다. [Wigner 반원법칙](wigner-semicircle.md)의 증명은 반원분포가 유계 구간에 있어 결정적이라는 것을 쓴다.

[^1]: K. Schmüdgen, *The Moment Problem*, Springer, 2017, Chapter 3 과 Chapter 4 — Hamburger 정리와 Carleman 조건.

# 연관 문서

## 선수지식

- [Hausdorff 적률 문제](hausdorff-moment-problem.md)
- [직교다항식](orthogonal-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #measure_theory
