# Pareto 분포

# 개요

**Pareto 분포(Pareto distribution)** 는 어떤 문턱 위에서 값이 $x$ 를 넘을 확률이 $x$ 의 거듭제곱에 반비례해 줄어드는 분포다. 소득이 1 억을 넘는 사람 가운데 2 억을 넘는 사람의 비율과, 10 억을 넘는 사람 가운데 20 억을 넘는 사람의 비율이 거의 같다는 관찰이 이 꼴이다.

Pareto 분포는 이 비율이 문턱과 무관하게 일정한 분포이고, 그 비율을 정하는 지수 하나로 평균과 분산이 있는지가 정해진다.

# 직관

$P(X\gt x)=x^{-2}$ ($x\ge 1$) 인 $X$ 를 본다. $P(X\gt 10)=0.01$ 이고 $P(X\gt 20)=0.0025$ 이므로, $10$ 을 넘은 값이 $20$ 도 넘을 확률은 $1/4$ 이다. 문턱을 $100$ 으로 바꿔도 $P(X\gt 200)/P(X\gt 100)=1/4$ 이다.

[지수분포](exponential-distribution.md) $P(Y\gt y)=e^{-y}$ 에서는 $P(Y\gt 2y)/P(Y\gt y)=e^{-2y}/e^{-y}=e^{-y}$ 라 문턱이 높을수록 두 배를 넘기기가 어려워진다. Pareto 분포에서는 문턱 $u$ 의 두 배를 넘을 확률이 $(2u)^{-2}/u^{-2}$ 이고, $u$ 가 지워져 늘 $2^{-2}$ 이다.

$\log X$ 를 보면 $P(\log X\gt t)=e^{-2t}$ 이므로 $\log X$ 가 지수분포를 따른다. 값의 비율에 대해 말하던 성질이 로그를 취하면 지수분포의 차이에 대한 성질이 된다.

# 정의

$x_m\gt 0$, $\alpha\gt 0$ 에 대해 다음 꼬리를 갖는 분포를 **Pareto 분포** 라 한다. $x_m$ 을 **척도 모수(scale parameter)**, $\alpha$ 를 **꼬리 지수(tail index)** 라 한다.

$$
P(X\gt x)=\left(\frac{x_m}{x}\right)^\alpha,\qquad x\ge x_m
$$

밀도는 분포함수 $1-(x_m/x)^\alpha$ 를 미분한 것으로, $x\ge x_m$ 에서 $\alpha x_m^\alpha/x^{\alpha+1}$ 이다. 직관 절은 $x_m=1$, $\alpha=2$ 다.

# 성질

## 로그와 지수분포

$\log(X/x_m)$ 은 모수 $\alpha$ 인 지수분포를 따른다. $P(\log(X/x_m)\gt t)=P(X\gt x_me^t)=e^{-\alpha t}$ 이다.

## 문턱 위의 분포

$u\ge x_m$ 이면 $X\gt u$ 라는 조건 아래 $X$ 는 척도 $u$, 꼬리 지수 $\alpha$ 인 Pareto 분포를 따른다. $x\ge u$ 에서 두 꼬리를 나누면 $x_m$ 이 지워진다.

$$
P(X\gt x\mid X\gt u)=\frac{(x_m/x)^\alpha}{(x_m/u)^\alpha}=\Bigl(\frac ux\Bigr)^\alpha
$$

그래서 문턱을 올려도 꼴이 바뀌지 않는다. 문턱을 넘은 양 $X-u$ 는 [일반화 Pareto 분포](generalized-pareto-distribution.md)의 $\xi=1/\alpha$ 인 경우다.

## 적률

$\mathbb E\lbrack X^k\rbrack$ 는 $k\lt\alpha$ 일 때만 유한하다. 밀도를 곱해 적분하면 피적분함수가 $x^{k-\alpha-1}$ 이고, 이것은 $k-\alpha-1\lt-1$ 일 때만 무한대까지 적분된다.

$$
\begin{aligned}
\mathbb E\lbrack X^k\rbrack&=\int_{x_m}^\infty x^k\frac{\alpha x_m^\alpha}{x^{\alpha+1}}\thinspace dx=\alpha x_m^\alpha\int_{x_m}^\infty x^{k-\alpha-1}\thinspace dx\cr
&=\alpha x_m^\alpha\cdot\frac{x_m^{k-\alpha}}{\alpha-k}=\frac{\alpha x_m^k}{\alpha-k}
\end{aligned}
$$

$k=1$ 을 넣으면 평균은 $\alpha\gt 1$ 에서 $\alpha x_m/(\alpha-1)$ 이다. 분산은 $k=2$ 의 값에서 평균의 제곱을 뺀 것이므로 $\alpha\gt 2$ 에서만 유한하다. 직관 절의 $\alpha=2$ 는 평균이 $2\cdot1/(2-1)=2$ 이고 분산이 무한하다.

## 상위 비율의 몫

$\alpha\gt 1$ 이면 값이 큰 쪽 비율 $p$ 의 표본이 전체 합에서 차지하는 몫은 $p^{1-1/\alpha}$ 이다. 표본이 많을 때 이 몫은 상위 비율 $p$ 를 가르는 문턱 $t$ 위의 기댓값 기여를 전체 평균으로 나눈 것이다. $(x_m/t)^\alpha=p$ 에서 $t=x_mp^{-1/\alpha}$ 이고, 문턱 위의 기여는 적률 절과 같은 적분으로 다음이다.

$$
\begin{aligned}
\int_t^\infty x\frac{\alpha x_m^\alpha}{x^{\alpha+1}}\thinspace dx&=\frac{\alpha x_m^\alpha t^{1-\alpha}}{\alpha-1}\cr
&=\frac{\alpha x_m}{\alpha-1}\Bigl(\frac t{x_m}\Bigr)^{1-\alpha}
\end{aligned}
$$

평균 $\alpha x_m/(\alpha-1)$ 로 나누면 $(t/x_m)^{1-\alpha}=p^{(\alpha-1)/\alpha}=p^{1-1/\alpha}$ 이다.

상위 $20$ % 가 $80$ % 를 차지하려면 $0.2^{1-1/\alpha}=0.8$ 이어야 한다. 양변에 로그를 취하면 $1-1/\alpha=\log0.8/\log0.2=(\log5-\log4)/\log5$ 이므로 $1/\alpha=\log4/\log5$ 이고, $\alpha=\log 5/\log 4\approx 1.161$ 이다.

## 최댓값과 꼬리 지수의 추정

독립인 $n$ 개의 최댓값을 $M_n$ 이라 하면, $x\gt0$ 이고 $n$ 이 클 때 다음이 성립한다.

$$
\begin{aligned}
P\bigl(M_n\le x_mn^{1/\alpha}x\bigr)&=\Bigl(1-\frac{x^{-\alpha}}n\Bigr)^n\cr
&\to\exp(-x^{-\alpha})
\end{aligned}
$$

즉 최댓값을 $x_mn^{1/\alpha}$ 로 나누면 Fréchet 분포로 수렴한다. 이것은 [극값 분포](extreme-value-distributions.md)의 한 갈래다.

$x_m$ 을 알 때 표본 $X_1,\dots,X_n$ 의 로그가능도는 밀도의 로그를 더한 것이다.

$$
\ell(\alpha)=n\log\alpha+n\alpha\log x_m-(\alpha+1)\sum_i\log X_i
$$

$\alpha$ 로 미분하면 $n/\alpha-\sum_i\log(X_i/x_m)$ 이고, 이것을 $0$ 으로 두면 최대가능도 추정값 $n/\sum_i\log(X_i/x_m)$ 을 얻는다. 로그와 지수분포 절에서 $\log(X_i/x_m)$ 은 평균 $1/\alpha$ 인 지수분포를 따르므로, 이 추정값은 그 평균의 역수를 표본에서 잰 것이다. 이것을 큰 순서통계량에만 적용한 것이 [Hill 추정량](hill-estimator.md)이다.

# 활용

- 소득과 재산의 분포. Pareto 가 소득 자료에서 상위 소득자 수가 문턱의 거듭제곱으로 줄어드는 것을 관찰했다.
- 보험의 큰 손해. 손해액 꼬리가 거듭제곱으로 줄어드는 분포는 [부분지수 분포](subexponential-distributions.md)이고, Pareto 분포가 그 기본 예다.
- 도시 크기와 파일 크기. 크기 순위와 크기의 로그가 직선을 이루는 자료에 꼬리 지수를 맞춘다.
- [정칙 변동](regular-variation.md). 꼬리가 $x^{-\alpha}$ 에 느리게 변하는 함수를 곱한 꼴인 분포들이 큰 값에서 Pareto 분포처럼 행동한다.

# 연관 문서

## 선수지식

- [지수분포](exponential-distribution.md)

## 더 알아보기

- [Zipf 법칙](zipf-law.md)

#probability #statistics
