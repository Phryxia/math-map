# Weibull 분포

# 개요

**Weibull 분포(Weibull distribution)** 는 쓸수록 닳아서 고장 나기 쉬워지는 부품의 수명 분포다. 쇠사슬은 고리 가운데 하나만 끊어져도 끊어지고, 오래 돌린 베어링은 새 베어링보다 다음 한 시간 안에 고장 날 확률이 크다. [지수분포](exponential-distribution.md)는 지난 시간이 앞으로의 고장 확률을 바꾸지 않으므로 이런 수명을 나타내지 못한다. Weibull 분포는 고장 날 확률이 나이의 거듭제곱으로 바뀌는 수명을 다음 꼴 하나로 나타낸다.

$$
P(T\gt t)=\exp\bigl(-(t/\lambda)^k\bigr)
$$

# 직관

고리 $100$ 개로 된 쇠사슬에 무게 $x$ 를 건다. $0\le x\le 1$ 이고, 고리 하나는 무게 $x$ 에서 확률 $x^2$ 로 끊어지며 고리끼리는 서로 영향을 주지 않는다. 쇠사슬은 고리가 전부 버텨야 버티므로, 쇠사슬이 무게 $x$ 를 버틸 확률은 $(1-x^2)^{100}$ 이다.

무게 $0.05$ 에서는 $(1-0.0025)^{100}\approx 0.779$, 무게 $0.1$ 에서는 $0.99^{100}\approx 0.366$, 무게 $0.2$ 에서는 $0.96^{100}\approx 0.017$ 이다. 고리 하나는 무게 $0.2$ 에서 확률 $0.96$ 으로 버티지만 쇠사슬은 거의 버티지 못한다.

$x$ 가 작으면 $\log(1-x^2)\approx -x^2$ 이므로 다음 근사가 성립한다.

$$
(1-x^2)^{100}\approx e^{-100x^2}=\exp\bigl(-(10x)^2\bigr)
$$

$x=0.05$, $0.1$, $0.2$ 에서 이 식은 $e^{-0.25}\approx 0.779$, $e^{-1}\approx 0.368$, $e^{-4}\approx 0.018$ 이다. 고리 하나의 끊어질 확률에 붙은 지수 $2$ 가 그대로 남고, 고리 수 $100$ 은 무게를 재는 단위를 $100^{1/2}=10$ 배로 바꾸기만 한다.

무게 대신 시간을 놓아도 같다. 약한 자리가 많은 부품에서 자리마다 시각 $t$ 까지 고장 날 확률이 $t^k$ 에 비례하면, 부품이 시각 $t$ 까지 버틸 확률은 $\exp\bigl(-(t/\lambda)^k\bigr)$ 꼴이다.

# 정의

$k\gt 0$, $\lambda\gt 0$ 에 대해 다음을 만족하는 [확률변수](random-variables.md) $T\ge 0$ 는 **Weibull 분포** 를 따른다고 하고 $T\sim\mathrm{Weibull}(k,\lambda)$ 로 쓴다.

$$
S(t)=P(T\gt t)=\exp\bigl(-(t/\lambda)^k\bigr)\qquad(t\ge 0)
$$

$k$ 를 **형상 모수(shape parameter)**, $\lambda$ 를 **척도 모수(scale parameter)** 라 한다. 직관 절의 쇠사슬이 버티는 최대 무게는 근사적으로 $\mathrm{Weibull}(2,\thinspace 0.1)$ 을 따른다. $k=1$ 이면 $\mathrm{Exp}(1/\lambda)$ 다.

$S$ 를 미분하면 [확률밀도](probability-density.md)가 나온다.

$$
f(t)=\frac{k}{\lambda}\Bigl(\frac{t}{\lambda}\Bigr)^{k-1}\exp\bigl(-(t/\lambda)^k\bigr)\qquad(t\ge 0)
$$

**위험률(hazard rate)** $\alpha(t)=f(t)/S(t)$ 는 시각 $t$ 까지 버틴 것이 바로 다음 짧은 시간에 고장 나는 비율이다. **누적 위험률(cumulative hazard)** $A(t)$ 는 위험률을 $0$ 부터 $t$ 까지 적분한 값이다. $f=-S'$ 이므로 $\alpha=-(\log S)'$ 이고, 그래서 $S(t)=e^{-A(t)}$ 다. Weibull 분포에서는 다음과 같다.

$$
\begin{aligned}
\alpha(t)&=\frac{k}{\lambda}\Bigl(\frac{t}{\lambda}\Bigr)^{k-1}\cr
A(t)&=\Bigl(\frac{t}{\lambda}\Bigr)^k
\end{aligned}
$$

쇠사슬의 근사식 $\mathrm{Weibull}(2,\thinspace 0.1)$ 에서는 $\alpha(x)=200x$ 다. 무게 $0.1$ 을 버틴 쇠사슬이 무게를 조금 더 받을 때 끊어지는 비율은 무게 $0.05$ 를 버틴 쇠사슬의 두 배다.

# 성질

## 지수분포와의 관계

$T\sim\mathrm{Weibull}(k,\lambda)$ 일 필요충분조건은 $(T/\lambda)^k\sim\mathrm{Exp}(1)$ 이다.

$s\ge 0$ 에서 다음이 성립하므로 앞 방향이 나온다.

$$
\begin{aligned}
P\bigl((T/\lambda)^k\gt s\bigr)&=P(T\gt\lambda s^{1/k})\cr
&=\exp\bigl(-(s^{1/k})^k\bigr)=e^{-s}
\end{aligned}
$$

첫 등호는 $x\mapsto(x/\lambda)^k$ 가 증가함수라서 성립한다. 같은 계산을 거꾸로 하면 뒤 방향이 성립한다. 그래서 $E\sim\mathrm{Exp}(1)$ 이면 $\lambda E^{1/k}$ 가 Weibull 분포를 따르고, 이것으로 표본을 만든다.

## 위험률의 모양

위험률 $\alpha(t)$ 는 $k\lt 1$ 이면 감소하고, $k=1$ 이면 상수 $1/\lambda$ 이고, $k\gt 1$ 이면 증가한다.

$k\lt 1$ 은 초기 불량처럼 오래 버틸수록 고장 날 비율이 줄어드는 수명이고, $k\gt 1$ 은 마모처럼 늘어나는 수명이다. [지수분포](exponential-distribution.md)의 무기억성은 $k=1$ 인 경우다.

## 적률

$r\gt -k$ 이면 다음이 성립한다.

$$
\mathbb E\lbrack T^r\rbrack=\lambda^r\thinspace\Gamma\Bigl(1+\frac{r}{k}\Bigr)
$$

$E\sim\mathrm{Exp}(1)$ 로 $T=\lambda E^{1/k}$ 라 쓰면 다음과 같다.

$$
\begin{aligned}
\mathbb E\lbrack T^r\rbrack&=\lambda^r\thinspace\mathbb E\lbrack E^{r/k}\rbrack\cr
&=\lambda^r\int_0^\infty x^{r/k}e^{-x}\thinspace dx\cr
&=\lambda^r\thinspace\Gamma\Bigl(1+\frac{r}{k}\Bigr)
\end{aligned}
$$

마지막 줄은 [감마 함수](gamma-function.md)의 정의이고, 적분이 수렴하려면 $r/k\gt -1$ 이어야 한다. $r=1,2$ 를 넣으면 평균과 분산이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack T\rbrack&=\lambda\thinspace\Gamma\Bigl(1+\frac1k\Bigr)\cr
\mathrm{Var}(T)&=\lambda^2\Bigl\lbrack\Gamma\Bigl(1+\frac2k\Bigr)-\Gamma\Bigl(1+\frac1k\Bigr)^2\Bigr\rbrack
\end{aligned}
$$

쇠사슬에서는 $\Gamma(3/2)=\sqrt\pi/2$ 이므로 버티는 최대 무게의 평균이 $0.1\cdot\sqrt\pi/2\approx 0.089$ 다.

## 최솟값

$T_1,\dots,T_n$ 이 독립이고 모두 $\mathrm{Weibull}(k,\lambda)$ 를 따르면 $\min_iT_i\sim\mathrm{Weibull}(k,\thinspace\lambda n^{-1/k})$ 이다.

$P(\min_iT_i\gt t)=S(t)^n=\exp\bigl(-n(t/\lambda)^k\bigr)$ 이고, 이것은 척도 모수가 $\lambda n^{-1/k}$ 인 Weibull 분포의 생존함수다. 형상 모수는 바뀌지 않는다.

## 약한 고리 극한

$X_1,X_2,\dots$ 가 독립이고 같은 분포를 따르는 양의 확률변수이고, 분포함수 $F$ 가 $x\to 0^+$ 에서 $F(x)/x^k\to c\gt 0$ 을 만족하면 다음이 성립한다.

$$
P\bigl(n^{1/k}\min_{i\le n}X_i\gt y\bigr)\to\exp(-cy^k)\qquad(y\ge 0)
$$

극한은 $\mathrm{Weibull}(k,\thinspace c^{-1/k})$ 이다. 최솟값이 $yn^{-1/k}$ 보다 크려면 모든 $X_i$ 가 그보다 커야 하므로 왼쪽은 다음과 같다.

$$
\begin{aligned}
P\bigl(n^{1/k}\min_{i\le n}X_i\gt y\bigr)&=\bigl(1-F(yn^{-1/k})\bigr)^n\cr
&=\Bigl(1-\frac{cy^k}{n}+o\bigl(\tfrac1n\bigr)\Bigr)^n\cr
&\to\exp(-cy^k)
\end{aligned}
$$

둘째 줄은 $x=yn^{-1/k}\to 0$ 에서 $F(x)\approx cx^k=cy^k/n$ 을 쓴 것이다. 직관 절의 쇠사슬은 $F(x)=x^2$, $k=2$, $c=1$ 이고 $n=100$ 이다.

## 극값 분포와의 관계

[극값 분포](extreme-value-distributions.md)의 Weibull 꼴은 최댓값의 극한이므로 $x\le 0$ 에 놓인다. $T\sim\mathrm{Weibull}(k,\lambda)$ 이면 $x\le 0$ 에서 다음이 성립한다.

$$
P(-T/\lambda\le x)=P(T\ge -\lambda x)=\exp\bigl(-(-x)^k\bigr)=\Psi_k(x)
$$

최솟값은 부호를 바꾼 것의 최댓값이므로 $\min_iX_i=-\max_i(-X_i)$ 이고, 약한 고리 극한은 $-X_i$ 의 최댓값이 위로 막힌 끝점 $0$ 근처에서 거듭제곱으로 줄어드는 경우의 극값 극한이다.

로그를 취하면 $\log T=\log\lambda+\frac1k\log E$ 이고, $\log E$ 의 분포함수는 $1-\exp(-e^u)$ 다. 이 분포를 최솟값의 Gumbel 분포라 한다. 그래서 $\log T$ 는 위치 $\log\lambda$, 척도 $1/k$ 인 최솟값의 Gumbel 분포를 따른다.

## Weibull 그림

누적 위험률의 로그는 로그 시간의 일차식이다.

$$
\log A(t)=\log\bigl(-\log S(t)\bigr)=k\log t-k\log\lambda
$$

자료에서 추정한 생존함수 $\hat S$ 로 $\log(-\log\hat S(t))$ 를 $\log t$ 에 대해 찍으면 Weibull 분포일 때 기울기 $k$ 인 직선 근처에 놓인다. 이 그림을 **Weibull 그림(Weibull plot)** 이라 한다.

# 활용

- 재료 강도. Weibull 은 취성 재료의 파괴 강도를 가장 약한 결함에서 끊어지는 쇠사슬로 보고 이 분포를 제안했다.[^1] 형상 모수 $k$ 를 Weibull 계수라 하고, $k$ 가 클수록 강도의 흩어짐이 작다. 최솟값 성질에서 부피가 $n$ 배인 시편의 강도 척도는 $n^{-1/k}$ 배가 된다.
- 신뢰성 공학. 부품의 고장 시각 자료에 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)으로 $\hat S$ 를 구해 Weibull 그림을 그리고, 기울기로 초기 불량($k\lt 1$)인지 마모($k\gt 1$)인지 가른다.[^2]
- 생존 분석. [가속 수명 모형](accelerated-failure-time.md)에서 오차를 최솟값의 Gumbel 분포로 두면 수명이 Weibull 분포를 따르고, 이 경우는 [Cox 비례위험 모형](cox-proportional-hazards.md)이기도 하다. 두 모형을 동시에 만족하는 수명 분포는 Weibull 분포뿐이다.[^2]
- 두 독립 표준정규 변수 $(Z_1,Z_2)$ 가 정하는 점의 원점까지 거리 $R$ 는 $P(R\gt r)=e^{-r^2/2}$ 를 만족하므로 $\mathrm{Weibull}(2,\sqrt2)$ 를 따른다. 이 분포를 [Rayleigh 분포](rayleigh-distribution.md)라 한다.
- 꼬리. $k\lt 1$ 인 Weibull 분포는 꼬리가 지수분포보다 두꺼운 [부분지수 분포](subexponential-distributions.md)이고, $k\gt 1$ 이면 꼬리가 지수분포보다 얇다.

[^1]: W. Weibull, "A statistical distribution function of wide applicability", *Journal of Applied Mechanics* 18 (1951), 293–297.
[^2]: J. F. Lawless, *Statistical Models and Methods for Lifetime Data*, 2nd ed., Wiley (2003), §1.3, §6.3. Weibull 분포의 성질, 확률 그림, Weibull 회귀 모형.

# 연관 문서

## 선수지식

- [지수분포](exponential-distribution.md)
- [극값 분포](extreme-value-distributions.md)

## 더 알아보기

- [Rayleigh 분포](rayleigh-distribution.md)

#probability #statistics
