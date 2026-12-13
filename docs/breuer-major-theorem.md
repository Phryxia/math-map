# Breuer–Major 정리

# 개요

**Breuer–Major 정리(Breuer–Major theorem)** 는 서로 상관된 Gauss 수열에 함수를 씌워 더한 합이 [중심극한정리](central-limit-theorem.md)를 따르는 조건을 상관이 줄어드는 속도로 주는 정리다. 이웃한 측정값끼리 상관된 잡음 $Y_1,\dots,Y_N$ 으로 분산을 추정하려고 $\sum_j(Y_j^2-1)$ 을 계산하면, 합의 요동이 독립일 때처럼 $\sqrt N$ 크기인지가 물음이다. 이 정리는 상관의 제곱을 모두 더한 값이 유한하면 그렇고 극한이 정규분포라고 답한다.

# 직관

$Y_1,Y_2,\dots$ 가 평균 $0$, 분산 $1$ 인 [Gauss 과정](gaussian-processes.md)이고 $\mathbb E\lbrack Y_iY_j\rbrack=\rho(i-j)$ 라 하자. 상관계수가 $\rho$ 인 표준정규 확률변수 둘에서 $\mathbb E\lbrack(X^2-1)(Y^2-1)\rbrack=2\rho^2$ 이다. 그래서 제곱에서 $1$ 을 뺀 값의 합 $S_N=\sum_{j\le N}(Y_j^2-1)$ 의 분산은 모든 쌍의 공분산을 더한 것이다.

$$
\mathrm{Var}\thinspace S_N=2\sum_{i,j\le N}\rho(i-j)^2
$$

간격이 $k$ 인 쌍은 $N-\vert k\vert$ 개이므로, 상관의 제곱의 합 $\sum_{k\in\mathbb Z}\rho(k)^2$ 이 유한하면 이 값은 $2N\sum_k\rho(k)^2$ 에 가깝다. 그러면 $S_N/\sqrt N$ 의 분산이 수렴한다. 독립인 경우는 $k\ne 0$ 에서 $\rho(k)=0$ 이어서 분산이 $2N$ 이다. 이웃 상관이 $\rho(k)=0.5^{\vert k\vert}$ 이면 제곱의 합이 $1+2\cdot\frac{0.25}{0.75}=\frac53$ 이고, $S_N/\sqrt N$ 의 분산은 $10/3$ 으로 독립일 때의 $2$ 보다 크지만 유한하다.

상관이 $\rho(k)\approx c\thinspace k^{-1/4}$ 처럼 천천히 줄면 $\rho(k)^2\approx c^2k^{-1/2}$ 의 합이 발산한다. 간격 $k$ 의 쌍 $N-k$ 개에 $k^{-1/2}$ 을 곱해 $k\le N$ 까지 더하면 $N^{3/2}$ 의 상수배가 되므로, 분산이 $N^{3/2}$ 처럼 자라 $\sqrt N$ 으로 나눈 값이 수렴하지 않는다.

합이 유한한 경우에 극한이 정규분포라는 것이 이 정리의 내용이다. 극한이 정규분포인 것은 분산 계산만으로는 나오지 않고 [4차 적률 정리](fourth-moment-theorem.md)로 증명한다.

# 정의

## Hermite 순위

표준정규 확률변수 $Z$ 에 대해 $\mathbb E g(Z)^2\lt\infty$ 인 함수 $g$ 는 [Hermite 다항식](hermite-polynomials.md)으로 다음과 같이 전개된다. 계수 $c_m$ 은 $g$ 를 $m$ 차 Hermite 다항식에 사영한 크기다.

$$
\begin{aligned}
g&=\sum_{m\ge 0}c_mHe_m\cr
c_m&=\frac{1}{m!}\mathbb E\bigl\lbrack g(Z)He_m(Z)\bigr\rbrack
\end{aligned}
$$

$\mathbb E g(Z)=0$ 일 때 $c_m\ne 0$ 인 가장 작은 $m\ge 1$ 을 $g$ 의 **Hermite 순위(Hermite rank)** 라 한다. 순위는 $g$ 가 정규분포의 선형 성분, 제곱 성분 가운데 몇 차부터 반응하는지를 센다.

- $g(y)=y^2-1=He_2(y)$ 의 순위는 $2$ 다.
- $g(y)=y^3=He_3(y)+3He_1(y)$ 의 순위는 $1$ 이다.
- $g(y)=\vert y\vert-\sqrt{2/\pi}$ 는 짝함수라 홀수 차수의 계수가 $0$ 이고, $c_2=\sqrt{2/\pi}/2\ne 0$ 이어서 순위가 $2$ 다.

## 정상 Gauss 수열

평균이 $0$, 분산이 $1$ 이고 $\mathbb E\lbrack Y_iY_j\rbrack$ 가 $i-j$ 에만 의존하는 Gauss 수열을 **정상 Gauss 수열(stationary Gaussian sequence)** 이라 하고, $\rho(k)=\mathbb E\lbrack Y_0Y_k\rbrack$ 을 상관함수라 한다.

# 성질

## Hermite 다항식의 공분산

$(X,Y)$ 가 상관계수 $\rho$ 인 표준정규 쌍이면 다음이 성립한다. 차수가 다른 Hermite 다항식끼리는 상관이 없고, 같은 차수 $m$ 끼리는 상관이 $\rho^m$ 에 비례한다.

$$
\mathbb E\bigl\lbrackHe_m(X)He_n(Y)\bigr\rbrack=\delta_{mn}\thinspace m!\thinspace\rho^m
$$

Hermite 다항식의 생성함수 $e^{xt-t^2/2}=\sum_mHe_m(x)t^m/m!$ 을 쓴다. $X$ 와 $Y$ 의 생성함수를 곱해 기댓값을 취하면 정규분포의 적률생성함수에서 다음이 나온다.

$$
\mathbb E\bigl\lbrack e^{Xs-s^2/2}e^{Yt-t^2/2}\bigr\rbrack=e^{\rho st}
$$

오른쪽을 전개하면 $s^mt^n$ 의 계수는 $m=n$ 일 때만 $\rho^m/m!$ 이다. 왼쪽의 계수는 $\mathbb E\lbrackHe_m(X)He_n(Y)\rbrack/(m!\thinspace n!)$ 이므로 위 식이 나온다. 직관 절의 $2\rho^2$ 은 $m=n=2$ 인 경우다.

## 정리의 진술

$g$ 의 Hermite 순위가 $q$ 이고 $\sum_{k\in\mathbb Z}\vert\rho(k)\vert^q\lt\infty$ 이면 다음이 분포수렴한다[^1].

$$
\begin{aligned}
\frac1{\sqrt N}\sum_{j=1}^Ng(Y_j)&\to N(0,\sigma^2)\cr
\sigma^2&=\sum_{m\ge q}m!\thinspace c_m^2\sum_{k\in\mathbb Z}\rho(k)^m
\end{aligned}
$$

순위 $q$ 의 성분에서 상관의 $q$ 제곱 합만 유한하면 된다. $\vert\rho\vert\le 1$ 이므로 $m\ge q$ 인 모든 $m$ 에서 $\sum_k\vert\rho(k)\vert^m$ 도 유한하다. $\sigma^2$ 은 위 공분산 공식으로 차수마다 분산을 계산해 더한 값이다. $g=He_2$ 이면 $c_2=1$ 이어서 $\sigma^2=2\sum_k\rho(k)^2$ 이고 직관 절의 값과 같다.

## 증명의 요지

$g$ 를 Hermite 전개의 각 항으로 나누면 $m$ 번째 항의 합은 Wiener 혼돈의 $m$ 번째 성분에 든다. 성분마다 4차 누율을 계산하면 $\sum_k\vert\rho(k)\vert^q\lt\infty$ 에서 $0$ 으로 가므로, 4차 적률 정리로 각 성분이 정규분포로 간다.

여러 성분을 함께 다루는 4차 적률 정리의 다변량 판으로 유한 개 성분의 합이 정규분포로 간다. 차수가 높은 나머지 성분은 $N$ 에 대해 고르게 분산이 작아 무시된다[^2].

## 장기 의존

$\rho(k)\sim c\thinspace k^{-\alpha}$ 이고 $0\lt\alpha q\lt 1$ 이면 조건이 깨진다. 직관 절과 같은 계산으로 합의 분산이 $N^{2-\alpha q}$ 처럼 자란다. 그래서 $\sqrt N$ 대신 표준편차의 규모 $N^{1-\alpha q/2}$ 로 나눈 합이 수렴한다. 극한은 $q=1$ 이면 정규분포이고, $q\ge 2$ 이면 정규분포가 아닌 $q$ 번째 혼돈의 분포다. 이것을 비중심 극한정리(non-central limit theorem)라 한다. Dobrushin–Major 와 Taqqu 가 증명했다[^3].

$q=2$ 의 극한 분포를 Rosenblatt 분포(Rosenblatt distribution)라 하고, 시간에 따른 극한이 [Rosenblatt 과정](rosenblatt-process.md)이다. $\alpha q=1$ 이면 극한은 정규분포이지만, 분산이 $N\log N$ 처럼 자라 정규화에 $\sqrt{N\log N}$ 이 필요하다.

# 활용

- 분수 Brown 운동의 2차 변동. [자기유사 과정](self-similar-processes.md) 문서의 분수 Brown 운동은 [Brown 운동](brownian-motion.md)의 공분산에서 지수 $1$ 을 $2H$ 로 바꾼 Gauss 과정이다. Hurst 지수 $H$ 인 분수 Brown 운동에서 간격 $1$ 의 증분은 아래 상관함수를 갖는 정상 Gauss 수열이다.

$$
\begin{aligned}
\rho(k)&=\frac12\bigl(\vert k+1\vert^{2H}-2\vert k\vert^{2H}+\vert k-1\vert^{2H}\bigr)\cr
&\sim H(2H-1)\thinspace k^{2H-2}
\end{aligned}
$$

증분 제곱의 합은 $g=He_2$ 이므로 $q=2$, $\alpha=2-2H$ 이다. $\alpha q=4-4H$ 이 $1$ 보다 큰 $H\lt 3/4$ 이면 $\sum_k\rho(k)^2\lt\infty$ 이어서 정규 요동을 갖고, $H\gt 3/4$ 이면 Rosenblatt 극한을 갖는다. 2차 변동으로 $H$ 를 추정하는 방법의 신뢰구간이 여기서 나온다.

- 표본 분산. 정상 Gauss 시계열의 표본 분산은 직관 절의 $S_N/N$ 에 $1$ 을 더한 것이다. $\sum_k\rho(k)^2\lt\infty$ 이면 표본 분산이 $\sqrt N$ 속도로 정규분포를 따라 참값에 다가간다.
- 수렴 속도. 4차 적률 정리의 거리 상한을 혼돈마다 쓰면 정규 근사의 전변동거리를 $\rho$ 의 부분합으로 위에서 누른다[^2].

[^1]: P. Breuer, P. Major, "Central limit theorems for non-linear functionals of Gaussian fields", Journal of Multivariate Analysis 13 (1983), 425–441.
[^2]: I. Nourdin, G. Peccati, *Normal Approximations with Malliavin Calculus*, Cambridge University Press (2012), 7장.
[^3]: R. L. Dobrushin, P. Major, "Non-central limit theorems for non-linear functionals of Gaussian fields", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 50 (1979), 27–52. M. S. Taqqu, "Convergence of integrated processes of arbitrary Hermite rank", 같은 권 53–83.

# 연관 문서

## 선수지식

- [4차 적률 정리](fourth-moment-theorem.md)
- [Hermite 다항식](hermite-polynomials.md)

## 더 알아보기

- [Rosenblatt 과정](rosenblatt-process.md)

#probability #statistics #analysis
