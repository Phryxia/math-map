# Hermite 과정

# 개요

**Hermite 과정(Hermite process)** 은 상관이 천천히 줄어드는 Gauss 수열에 비선형 함수를 씌워 더한 합이 시간에 따라 어떻게 요동하는지를 극한에서 적은 확률과정이다. 정규분포 잡음 $Y_j$ 의 세제곱에서 $3Y_j$ 를 뺀 값을 더하면, 상관이 충분히 천천히 줄 때 그 합의 요동은 정규분포로 어림되지 않는다. Hermite 과정은 함수의 Hermite 순위 $q$ 마다 이 극한을 $q$ 번째 Wiener 혼돈의 과정으로 적고, $q=1$ 이면 분수 [Brown 운동](brownian-motion.md), $q=2$ 이면 [Rosenblatt 과정](rosenblatt-process.md)이다.

# 직관

평균 $0$, 분산 $1$ 인 정상 Gauss 수열 $Y_1,Y_2,\dots$ 의 상관이 $\rho(k)\sim c\thinspace k^{-\alpha}$ 로 준다. Rosenblatt 과정에서는 $Y_j^2-1$ 을 더했고, 여기서는 $Y_j^3-3Y_j$ 를 더한다. 두 식은 [Hermite 다항식](hermite-polynomials.md) $He_2$ 와 $He_3$ 이다.

같은 차수의 Hermite 다항식끼리의 공분산은 $\mathbb E\lbrackHe_q(Y_i)He_q(Y_j)\rbrack=q!\thinspace\rho(i-j)^q$ 이다. 그래서 합의 분산은 모든 쌍의 상관을 $q$ 제곱해 더한 것이다.

$$
\mathrm{Var}\Bigl(\sum_{j\le N}He_q(Y_j)\Bigr)=q!\sum_{i,j\le N}\rho(i-j)^q
$$

$\rho^q$ 는 $k^{-q\alpha}$ 처럼 준다. 간격 $k$ 의 쌍이 $N-k$ 개이므로, $q\alpha\lt 1$ 이면 이 합은 $N^{2-q\alpha}$ 처럼 자라고, $q\alpha\gt 1$ 이면 $\rho^q$ 의 합이 유한해 $N$ 처럼 자란다.

- $\alpha=0.2$, $q=3$ 이면 $q\alpha=0.6$ 이다. 분산이 $N^{1.4}$ 처럼 자라므로 합을 표준편차의 규모 $N^{0.7}$ 로 나누어야 하고, 극한은 정규분포가 아니다.
- $\alpha=0.2$, $q=6$ 이면 $q\alpha=1.2$ 이다. [Breuer–Major 정리](breuer-major-theorem.md)대로 $\sqrt N$ 으로 나눈 합이 정규분포로 간다.

순위 $q$ 가 클수록 $\rho^q$ 가 빨리 줄어 정규 극한에 가까워진다. 극한이 정규분포가 아닌 쪽, 곧 $q\alpha\lt 1$ 인 쪽의 극한 과정이 Hermite 과정이다.

# 정의

## Hermite 순위

표준정규 확률변수 $Y$ 에 대해 $\mathbb E\lbrack g(Y)^2\rbrack\lt\infty$, $\mathbb E\lbrack g(Y)\rbrack=0$ 인 함수 $g$ 를 $g=\sum_{k\ge 1}c_kHe_k$ 로 전개한다. $c_k\ne 0$ 인 가장 작은 $k$ 를 $g$ 의 **Hermite 순위(Hermite rank)** 라 한다.

$He_3$ 의 순위는 $3$ 이다. $y^4=He_4(y)+6He_2(y)+3$ 이므로 $y^4-3$ 의 순위는 $2$ 다.

## Hermite 과정

$q\ge 1$ 이고 $1/2\lt H\lt 1$ 이다. $B$ 가 실수 전체 위의 Brown 운동일 때, 다음 $q$ 중 Wiener–Itô 적분으로 정한 과정 $t\mapsto Z_{H}^{(q)}(t)$ 를 순위 $q$, Hurst 지수 $H$ 의 Hermite 과정이라 한다[^1]. 핵의 지수는 $\beta=\frac12+\frac{1-H}q$ 다.

$$
\begin{aligned}
Z_{H}^{(q)}(t)&=c(H,q)\int_{\mathbb R^q}K_t(y_1,\dots,y_q)\thinspace dB(y_1)\cdots dB(y_q)\cr
K_t(y_1,\dots,y_q)&=\int_0^t\prod_{j=1}^q\max(s-y_j,0)^{-\beta}\thinspace ds
\end{aligned}
$$

핵 $K_t$ 는 시각 $s$ 이전의 잡음 $q$ 개에 거리의 거듭제곱으로 줄어드는 무게를 곱해 주고, 그것을 $0$ 부터 $t$ 까지 쌓는다. 바깥 적분은 대각선을 뺀 다중 적분이고, $c(H,q)\gt 0$ 은 $Z_{H}^{(q)}(1)$ 의 제곱 평균이 $1$ 이 되게 고른다.

지수 $\beta$ 를 순위별로 넣어 보면 이미 아는 과정이 나온다.

- $q=1$ 이면 $\beta=\frac32-H$ 이고, 분수 Brown 운동의 Mandelbrot–Van Ness 핵이다.
- $q=2$ 이면 $\beta=\frac{2-H}{2}$ 이고, Rosenblatt 과정의 핵이다.

# 성질

## 비중심 극한정리

$(Y_j)$ 의 상관이 $\rho(k)\sim c\thinspace k^{-\alpha}$ 이고 $g$ 의 Hermite 순위가 $q$ 이며 $q\alpha\lt 1$ 이라 하자. 직관 절의 분산이 $N^{2-q\alpha}$ 이므로 표준편차의 지수를 $H=1-q\alpha/2$ 로 둔다. 그러면 다음이 유한차원 분포의 뜻으로 성립한다[^2][^3].

$$
\frac1{N^H}\sum_{j=1}^{\lfloor Nt\rfloor}g(Y_j)\longrightarrow K\thinspace c_q\thinspace Z_{H}^{(q)}(t)
$$

$K\gt 0$ 은 $c$, $\alpha$, $q$ 로 정해지는 상수다. 합에서 순위보다 높은 항들은 더 빨리 줄어드는 $\rho^k$ 를 가지므로 분산이 $N^{2H}$ 보다 느리게 자라 극한에 남지 않는다. 직관 절의 $q=3$, $\alpha=0.2$ 는 $H=0.7$ 이다.

## 자기유사성과 공분산

$Z_{H}^{(q)}$ 는 정상 증분을 갖는 $H$ [자기유사 과정](self-similar-processes.md)이고, 공분산은 순위와 관계없이 분수 Brown 운동과 같다.

$$
\mathbb E\bigl\lbrack Z_{H}^{(q)}(s)\thinspace Z_{H}^{(q)}(t)\bigr\rbrack=\frac12\bigl(s^{2H}+t^{2H}-\vert t-s\vert^{2H}\bigr)
$$

자기유사성과 정상 증분만으로 이 공분산이 정해진다. 그래서 2차 적률로는 순위를 가를 수 없고, 3차 이상의 적률이나 누율이 순위마다 다르다. 경로는 $H$ 보다 작은 모든 지수에서 Hölder 연속이다.

## 정규성

$q=1$ 이면 [Gauss 과정](gaussian-processes.md)이다. $q\ge 2$ 이면 $Z_{H}^{(q)}(1)$ 은 $q$ 번째 Wiener 혼돈의 $0$ 아닌 원소라서 정규분포가 아니다. 고정된 혼돈에서 4차 누율은 $0$ 이상이고 정규분포일 때만 $0$ 이므로, [4차 적률 정리](fourth-moment-theorem.md)의 판정에서 4차 누율이 양수다.

# 활용

- 장기 의존 자료의 통계량. 장기 의존 수열의 비선형 통계량, 예를 들어 표본 분산이나 경험 분포함수의 극한분포가 순위에 따라 Hermite 과정으로 정해진다. 경험 분포함수에 쓰는 지시함수 $g(y)=1_{y\le x}-P(Y\le x)$ 는 $c_1=-\varphi(x)\ne 0$ 이라 순위가 $1$ 이어서, 극한이 분수 Brown 운동 쪽이다.
- 비Gauss 자기유사 잡음. 분수 Brown 운동과 같은 공분산과 자기유사성을 갖지만 분포가 치우친 잡음이 필요할 때, Hermite 과정을 원천항으로 둔 [확률미분방정식](stochastic-differential-equations.md)을 쓴다[^1].
- Hurst 지수 추정. 증분의 2차 변동으로 $H$ 를 추정할 때 추정량의 극한이 정규분포인지 Rosenblatt 분포인지가 순위와 $H$ 로 갈린다. 높은 순위의 함수로 변동을 재는 추정량에서는 같은 판정이 Hermite 과정으로 넘어간다.

[^1]: C. A. Tudor, *Analysis of Variations for Self-similar Processes*, Springer (2013).

[^2]: R. L. Dobrushin, P. Major, "Non-central limit theorems for non-linear functionals of Gaussian fields", *Zeitschrift für Wahrscheinlichkeitstheorie und Verwandte Gebiete* 50 (1979), 27–52.

[^3]: M. S. Taqqu, "Convergence of integrated processes of arbitrary Hermite rank", *Zeitschrift für Wahrscheinlichkeitstheorie und Verwandte Gebiete* 50 (1979), 53–83.

# 연관 문서

## 선수지식

- [Rosenblatt 과정](rosenblatt-process.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #analysis
