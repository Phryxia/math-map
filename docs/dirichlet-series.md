# Dirichlet 급수

# 개요

**Dirichlet 급수(Dirichlet series)** 는 수열 $(a_n)$ 의 항에 $n^{-s}$ 를 곱해 더한 급수 $\sum\_{n\ge 1}a_n n^{-s}$ 다. 약수의 개수 $d(n)$ 은 $1,2,2,3,\dots$ 처럼 들쭉날쭉해서, $n\le x$ 까지 더한 값의 크기를 항을 차례로 더해서는 알 수 없다. $d(n)$ 의 Dirichlet 급수는 [Riemann zeta 함수](riemann-zeta.md) $\zeta(s)=\sum\_{n\ge 1}n^{-s}$ 의 제곱 $\zeta(s)^2$ 이고, 이 함수가 $s=1$ 에서 갖는 이중 극에서 부분합이 $x\log x$ 규모라는 것이 나온다.

# 직관

약수의 개수 $d(n)$ 을 $n=1$ 부터 $x$ 까지 더한 값을 구하려 한다. $d(1)=1$, $d(2)=2$, $d(3)=2$, $d(4)=3$ 처럼 값이 들쭉날쭉해서 항을 차례로 더하는 길로는 크기를 알 수 없다.

$d(n)$ 은 $n=ab$ 로 쓰는 양의 정수 쌍의 개수다. 따라서 합 $\sum\_{n\le x}d(n)$ 은 $ab\le x$ 인 쌍 $(a,b)$ 의 개수다. $a$ 를 고정하면 $b$ 의 개수가 $\lfloor x/a\rfloor$ 이므로 합은 $\sum\_{a\le x}\lfloor x/a\rfloor$ 이고 이것은 $x\log x$ 정도다.

계산이 끝난 것은 $n$ 을 쌍 $(a,b)$ 로 쪼갰기 때문이다. 그 쪼개짐을 식에 남기려면 계수마다 $n^{-s}$ 를 붙여 더한다. $n=ab$ 에서 $n^{-s}=a^{-s}b^{-s}$ 이므로 다음이 성립한다.

$$
\sum\_{n\ge1}\frac{d(n)}{n^{s}}=\sum\_{a\ge1}\sum\_{b\ge1}\frac{1}{a^{s}b^{s}}=\Bigl(\sum\_{a\ge1}\frac{1}{a^{s}}\Bigr)^{2}
$$

오른쪽은 $\zeta(s)^2$ 이고 $s=1$ 에서 $2$ 차 극을 갖는다. 부분합 $x\log x$ 의 $x$ 는 극의 위치 $s=1$ 에서, $\log x$ 의 지수 $1$ 은 극의 차수 $2$ 에서 하나 뺀 것에서 나온다.

# 정의

## Dirichlet 급수

복소수열 $(a_n)\_{n\ge1}$ 의 Dirichlet 급수는 다음 급수이고, $s$ 는 [복소수](complex-numbers.md)이며 $n^{-s}=e^{-s\log n}$ 이다.

$$
D(s)=\sum\_{n=1}^{\infty}\frac{a_n}{n^{s}}
$$

$a_n=1$ 이면 $\zeta(s)$, $a_n=d(n)$ 이면 직관 절의 $\zeta(s)^2$, $a_n=(-1)^{n+1}$ 이면 $1-2^{-s}+3^{-s}-\cdots$ 이다.

## 수렴 가로선

$D(s)$ 가 수렴하는 $s=\sigma+it$ 전체의 실수부 하한을 **수렴 가로선(abscissa of convergence)** $\sigma_c$ 라 하고, 절대수렴에 대한 같은 값을 **절대수렴 가로선(abscissa of absolute convergence)** $\sigma_a$ 라 한다. $\zeta(s)$ 는 $\sigma_c=\sigma_a=1$ 이다. $1-2^{-s}+3^{-s}-\cdots$ 는 실수 $s\gt0$ 에서 교대급수로 수렴하고 $\sum n^{-\sigma}$ 는 $\sigma\le1$ 에서 발산하므로 $\sigma_c=0$, $\sigma_a=1$ 이다.

## Dirichlet 합성곱

산술함수 $a,b$ 의 **Dirichlet 합성곱(Dirichlet convolution)** 은 다음과 같다.

$$
(a\ast b)(n)=\sum\_{d\mid n}a(d)\thinspace b(n/d)
$$

상수함수 $1$ 에 대해 $(1\ast1)(n)$ 은 $n$ 의 약수의 개수이므로 $1\ast1=d$ 다.

# 성질

## 수렴 영역

$D(s)$ 가 $s_0$ 에서 수렴하면 $\mathrm{Re}\thinspace s\gt\mathrm{Re}\thinspace s_0$ 인 모든 $s$ 에서 수렴한다. 그래서 수렴하는 $s$ 의 집합은 $\sigma_c$ 를 경계로 하는 반평면이다. $\vert n^{-s}\vert=n^{-\sigma}$ 이므로 절대수렴은 실수부만으로 정해지고,

$$
\sigma_c\le\sigma_a\le\sigma_c+1
$$

이다. $\sigma\gt\sigma_c$ 에서 $D(s)$ 는 [정칙함수](holomorphic-functions.md)이고 항별 미분이 허용된다.

## 곱과 합성곱

두 급수가 절대수렴하는 영역에서 $D_a(s)D_b(s)=D\_{a\ast b}(s)$ 다. $n=de$ 로 쓰는 방법마다 곱의 한 항이 대응하므로 항을 $n$ 별로 모으면 나온다. 직관 절의 $\zeta(s)^2=\sum d(n)n^{-s}$ 가 $1\ast1=d$ 의 경우다.

## Euler 곱

$a$ 가 곱셈적이면, 곧 $\gcd(m,n)=1$ 에서 $a(mn)=a(m)a(n)$ 이면 절대수렴 영역에서 다음이 성립한다.

$$
D_a(s)=\prod_{p}\Bigl(1+\frac{a(p)}{p^{s}}+\frac{a(p^{2})}{p^{2s}}+\cdots\Bigr)
$$

$a$ 가 완전 곱셈적이면 각 인자가 등비급수여서 $D_a(s)=\prod_p(1-a(p)p^{-s})^{-1}$ 이 된다.

## 계수의 유일성

두 Dirichlet 급수가 어떤 반평면에서 같은 값을 가지면 계수가 모두 같다.

$\sigma\to\infty$ 에서 $D(\sigma)\to a_1$ 이므로 $a_1$ 이 정해진다. $a_1$ 항을 빼고 $2^{s}$ 를 곱한 뒤 같은 극한을 취하면 $a_2$ 가 정해지고, 귀납으로 모든 계수가 정해진다.

## 부분합과 Abel 합

$A(x)=\sum\_{n\le x}a_n$ 이라 하면 $\sigma\gt\max(0,\sigma_c)$ 에서 다음이 성립한다.

$$
D(s)=s\int_{1}^{\infty}\frac{A(x)}{x^{s+1}}\thinspace dx
$$

증명의 요지는 [Abel 합산 공식](abel-summation.md)이다. $a_n=A(n)-A(n-1)$ 을 대입해 합을 재배열하면 $\sum_n A(n)(n^{-s}-(n+1)^{-s})$ 가 되고, $n^{-s}-(n+1)^{-s}=s\int_n^{n+1}x^{-s-1}\thinspace dx$ 를 쓰면 적분이 된다.

이 식에서 $A(x)=O(x^{\theta})$ 이면 $\sigma_c\le\theta$ 가 유도된다.

## Perron 공식

$c\gt\max(0,\sigma_a)$ 이고 $x$ 가 정수가 아니면 다음이 성립한다.

$$
\sum\_{n\le x}a_n=\frac{1}{2\pi i}\int\_{c-i\infty}^{c+i\infty}D(s)\frac{x^{s}}{s}\thinspace ds
$$

적분선을 왼쪽으로 옮기면 지나간 극마다 유수가 주항으로 떨어진다. $s=1$ 의 단순극에서는 $x$ 의 상수배가, $2$ 차 극에서는 $x\log x$ 가 나온다. 선을 옮기려면 $D(s)$ 의 [해석적 연속](analytic-continuation.md)을 알아야 하므로, 이 공식으로 부분합 추정이 $D(s)$ 의 성질에 대한 문제로 바뀐다.

## 절단된 Perron 공식

적분선을 유한한 높이에서 자르면 오차항이 붙는다. $c\gt\max(0,\sigma_a)$ 와 $T\gt 0$ 에 대해

$$
\sum\_{n\le x}a_n=\frac{1}{2\pi i}\int\_{c-iT}^{c+iT}D(s)\frac{x^{s}}{s}\thinspace ds+O\negthinspace\left(\sum\_{n\ge 1}\vert a_n\vert\min\negthinspace\left(1,\frac{(x/n)^{c}}{T\thinspace\vert\log(x/n)\vert}\right)\right)
$$

이 성립한다[^2].

증명의 요지. $y\gt 0$ 에 대해 적분 $\frac{1}{2\pi i}\int\_{c-iT}^{c+iT}\frac{y^{s}}{s}\thinspace ds$ 를 $y\gt 1$ 이면 $1$ 로, $y\lt 1$ 이면 $0$ 으로 근사하고 오차를 잰다. 반원 호를 따라 선을 닫으면 피적분함수의 크기가 $y^{c}/T$ 이고 호의 길이가 $\vert\log y\vert^{-1}$ 규모이므로 오차가 $y^{c}/(T\vert\log y\vert)$ 다. $y$ 가 $1$ 에 가까우면 $\vert\log y\vert$ 가 작아 이 추정이 커지므로, 그 항은 $\vert a_n\vert$ 로 그대로 둔다. $y=x/n$ 을 넣고 $n$ 에 대해 더하면 위 꼴이 나온다.

$n$ 이 소수 $p$ 의 거듭제곱이면 $\log p$ 이고 아니면 $0$ 인 von Mangoldt 함수(von Mangoldt function) $a_n=\Lambda(n)$ 과 $D(s)=-\zeta'/\zeta(s)$ , $c=1+1/\log x$ 를 넣으면 오차항이 $O(x(\log x)^2/T)$ 로 정리된다. [소수 정리](prime-number-theorem.md)의 명시 공식을 높이 $T$ 에서 자른 판본이 이것이고, $T$ 를 $x$ 의 거듭제곱으로 잡아 영점 합의 꼬리와 균형을 맞춘다.

## Wiener–Ikehara 정리

Wiener–Ikehara 정리(Wiener–Ikehara theorem)는 다음과 같다. $a_n\ge0$ 이고 $D(s)$ 가 $\sigma\gt1$ 에서 수렴하며, 어떤 $c$ 에 대해 $D(s)-\dfrac{c}{s-1}$ 이 $\sigma\ge1$ 을 담는 열린집합으로 정칙하게 확장되면 $A(x)\sim cx$ 다[^1].

계수가 음이 아니라는 조건 없이는 $\sigma\ge1$ 에서의 정칙성만으로 부분합의 점근을 얻을 수 없다. $a_n=\Lambda(n)$ 에 적용하면 $\sum\_{n\le x}\Lambda(n)\sim x$ 이고, 이것이 소수 정리와 동치다.

## 표준적인 예

| 계수 | Dirichlet 급수 | 절대수렴 가로선 |
| --- | --- | --- |
| $1$ | $\zeta(s)$ | $1$ |
| Möbius $\mu(n)$ | $1/\zeta(s)$ | $1$ |
| 약수 개수 $d(n)$ | $\zeta(s)^{2}$ | $1$ |
| 약수 합 $\sigma(n)$ | $\zeta(s)\zeta(s-1)$ | $2$ |
| Euler $\varphi(n)$ | $\zeta(s-1)/\zeta(s)$ | $2$ |
| von Mangoldt $\Lambda(n)$ | $-\zeta'(s)/\zeta(s)$ | $1$ |
| Dirichlet 지표 $\chi(n)$ | $L(s,\chi)$ | $1$ |

주지표가 아닌 $\chi$ 에서는 $\sigma_c=0$ 이다. $\mu$ 의 급수가 $\sigma\gt1/2$ 에서 수렴하는 것은 [Riemann 가설](riemann-hypothesis.md)과 동치다.

$\mu\ast 1=\delta$ 와 $1\ast 1=d$ 와 $\Lambda\ast 1=\log$ 가 각각 첫 두 줄, 셋째 줄, 여섯째 줄의 항등식에 대응한다. [Möbius 반전 공식](mobius-inversion.md)이 [합성곱](convolution.md)의 역원을 구하는 것과 같다.

# 활용

- 소수 정리의 증명에서 $-\zeta'(s)/\zeta(s)$ 가 $s=1$ 에서 단순극을 갖고 $\sigma=1$ 에서 $\zeta$ 의 영점이 없다는 것이 Wiener–Ikehara 정리의 조건이다.
- 지표 $\chi$ 의 Dirichlet 급수가 [Dirichlet L 함수](dirichlet-l-functions.md)이고, $L(1,\chi)\ne0$ 이 법 $q$ 의 각 잉여류에 소수가 무한히 많다는 증명에 사용된다.
- $\zeta(s)^2$ 의 $s=1$ 에서의 Laurent 전개가 $\sum\_{n\le x}d(n)=x\log x+(2\gamma-1)x+O(x^{\theta})$ 를 주고, 오차항의 지수 $\theta$ 를 얼마까지 줄일 수 있는지 묻는 것이 [Dirichlet 약수 문제](dirichlet-divisor-problem.md)다.
- [모듈러 형식](modular-forms.md)의 Fourier 계수를 Dirichlet 급수의 계수로 삼으면 함수방정식과 Euler 곱을 갖는 함수가 되고, 계수의 곱셈성이 [Hecke 작용소](hecke-operators.md)의 고유벡터라는 데서 나온다.
- [이차형식](quadratic-forms.md)이 값 $n$ 을 취하는 횟수를 계수로 삼은 급수가 Epstein zeta 함수(Epstein zeta function)이고, 그 극이 격자점 개수의 점근을 준다.

[^1]: S. Ikehara, "An extension of Landau's theorem in the analytical theory of numbers", Journal of Mathematics and Physics 10 (1931), https://doi.org/10.1002/sapm1931101

[^2]: Hugh L. Montgomery and Robert C. Vaughan, *Multiplicative Number Theory I: Classical Theory*, Cambridge University Press (2007), 5.1절. 절단된 Perron 공식과 그 오차항의 표준 꼴이 정리 5.2 와 5.3 이다.

# 연관 문서

## 선수지식

- [급수의 수렴판정](series-convergence.md)

## 더 알아보기

- [Dirichlet 약수 문제](dirichlet-divisor-problem.md)

#number_theory #analysis #complex_analysis
