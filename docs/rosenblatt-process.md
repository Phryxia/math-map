# Rosenblatt 과정

# 개요

**Rosenblatt 과정(Rosenblatt process)** 은 서로 멀리 떨어진 값끼리도 상관이 천천히 줄어드는 Gauss 수열에서 제곱을 더해 만든 합이, 정규분포가 아닌 극한으로 가는 모양을 시간에 따라 적은 확률과정이다. Hurst 지수 $H=0.9$ 인 분수 Brown 운동을 정수 시각마다 관측해 증분을 제곱하고 더하면, 그 합의 요동을 아무리 표본을 늘려도 정규분포로 어림할 수 없다.

Rosenblatt 과정은 그 요동의 극한을 두 번째 Wiener 혼돈의 과정으로 적고, 분포와 자기유사성을 계산해 이런 통계량의 신뢰구간을 낸다.

# 직관

평균 $0$, 분산 $1$ 인 Gauss 수열 $Y_1,Y_2,\dots$ 에서 $S_N=\sum_{j\le N}(Y_j^2-1)$ 의 분포를 본다. $Y_j$ 가 서로 독립이면 [중심극한정리](central-limit-theorem.md)로 $S_N/\sqrt{2N}$ 은 정규분포로 간다.

반대 끝에서 $Y_j$ 가 모두 같은 하나의 표준정규 $\xi$ 이면 $S_N=N(\xi^2-1)$ 이다. $S_N/N$ 의 분포는 카이제곱 분포를 옮긴 것이고, $-1$ 아래로는 내려가지 않고 오른쪽으로 긴 꼬리를 갖는다.

상관 $\rho(k)=\mathbb E\lbrack Y_jY_{j+k}\rbrack$ 이 $k^{-\alpha}$ 처럼 천천히 줄면 그 사이에 있다. 분산은 다음과 같이 $N$ 보다 빨리 자란다.

$$\mathrm{Var}(S_N)=2\sum_{i,j\le N}\rho(i-j)^2\approx C\thinspace N^{2-2\alpha}\qquad(0\lt\alpha\lt\tfrac12)$$

$S_N$ 을 $N^{1-\alpha}$ 로 나눈 값은 $\xi^2-1$ 꼴의 독립인 항들을 무게를 달리해 더한 것으로 쓸 수 있다. 상관이 천천히 줄어 무게가 몇몇 항에 몰린 채 남으므로 극한이 정규분포가 되지 않는다. [Breuer–Major 정리](breuer-major-theorem.md)의 조건 $\sum_k\rho(k)^2\lt\infty$ 가 깨지는 것이 이 경우다.

# 정의

## 장기 의존 수열

정상 Gauss 수열 $(Y_j)$ 의 상관이 어떤 $c\gt 0$ 과 $0\lt\alpha\lt 1/2$ 에 대해 $\rho(k)\sim c\thinspace k^{-\alpha}$ 를 만족한다고 하자. $H=1-\alpha$ 로 두면 $1/2\lt H\lt 1$ 이다.

[자기유사 과정](self-similar-processes.md) 문서의 분수 Brown 운동 $B^{H'}$ 에서 $Y_j=B^{H'}\_{j+1}-B^{H'}\_j$ 로 두면 $\rho(k)\sim H'(2H'-1)k^{2H'-2}$ 이므로 $\alpha=2-2H'$ 이고, $H'\gt 3/4$ 일 때 이 경우에 든다. 개요의 $H'=0.9$ 에서는 $\alpha=0.2$, $H=0.8$ 이다.

## Rosenblatt 과정

다음 극한으로 정해지는 과정 $(Z_H(t))\_{t\ge 0}$ 를 Hurst 지수 $H$ 의 **Rosenblatt 과정** 이라 한다.

$$Z_H(t)=\lim_{N\to\infty}\frac{1}{\kappa N^{H}}\sum_{j=1}^{\lfloor Nt\rfloor}(Y_j^2-1)$$

$\kappa\gt 0$ 은 $\mathbb E\lbrack Z_H(1)^2\rbrack=1$ 이 되게 고른 상수이고, 극한은 유한차원 분포의 수렴이다. 극한이 존재한다는 것이 성질 절의 비중심 극한정리다. $Z_H(1)$ 의 분포를 **Rosenblatt 분포(Rosenblatt distribution)** 라 한다.

# 성질

## 비중심 극한정리

정리(Taqqu, Dobrushin–Major)[^1][^2]. 장기 의존 수열에서 위 정규화한 합은 유한차원 분포의 뜻으로 $Z_H$ 로 수렴한다. 더 일반적으로 Hermite 순위가 $2$ 인 함수 $g$ 에 대해 $\sum_{j\le Nt}g(Y_j)$ 를 같은 방식으로 정규화하면 $Z_H$ 의 상수배로 간다.

[Hermite 다항식](hermite-polynomials.md) $\mathrm{He}\_2(y)=y^2-1$ 이 Hermite 순위가 $2$ 인 가장 단순한 함수다. Rosenblatt 은 이 극한 분포가 정규분포가 아님을 처음 보였다[^3].

## 자기유사성과 공분산

$Z_H$ 는 정상 증분을 갖는 $H$ 자기유사 과정이다. 공분산은 분수 Brown 운동과 같다.

$$\mathbb E\lbrack Z_H(s)Z_H(t)\rbrack=\frac12\bigl(s^{2H}+t^{2H}-\vert t-s\vert^{2H}\bigr)$$

합을 $\lfloor Nct\rfloor$ 까지로 늘리면 정규화가 $c^H$ 배 바뀌므로 자기유사성이 나온다. 공분산은 $\mathbb E\lbrack(Z_H(t)-Z_H(s))^2\rbrack=\vert t-s\vert^{2H}$ 에서 나온다. 2차 적률까지는 분수 Brown 운동과 구별되지 않고, 3차 이상의 적률이 다르다.

## 이중 Wiener 적분 표현

$B$ 를 실수 전체 위의 Brown 운동이라 하면 다음 이중 Wiener–Itô 적분 표현이 있다[^4].

$$Z_H(t)=a(H)\int_{\mathbb R^2}\int_0^t(s-y_1)\_+^{-\frac{2-H}{2}}(s-y_2)\_+^{-\frac{2-H}{2}}\thinspace ds\thinspace dB(y_1)\thinspace dB(y_2)$$

$x_+=\max(x,0)$ 이고, 바깥 적분은 대각선 $y_1=y_2$ 를 뺀 다중 적분이다. 그래서 $Z_H(t)$ 는 두 번째 Wiener 혼돈에 든다. [Malliavin 미적분](malliavin-calculus.md)의 도구가 그대로 적용된다.

## 분포

두 번째 혼돈의 확률변수이므로, 서로 독립인 표준정규 $\xi_n$ 과 제곱의 합이 유한한 실수 $\lambda_n$ 으로 다음과 같이 쓴다.

$$Z_H(1)=\sum_n\lambda_n(\xi_n^2-1)$$

$\lambda_n$ 은 표현의 핵이 정하는 적분 작용소의 고윳값이다. 4차 누율이 양수이므로 정규분포가 아니다. 두 번째 혼돈에서 [4차 적률 정리](fourth-moment-theorem.md)의 판정이 이것이다. 3차 누율도 양수여서 분포가 오른쪽으로 치우친다. 직관 절의 $N(\xi^2-1)$ 은 고윳값이 하나뿐인 극단이다.

## 경로의 성질

$\mathbb E\lbrack(Z_H(t)-Z_H(s))^2\rbrack=\vert t-s\vert^{2H}$ 이고, 고정된 혼돈에서는 $p$ 차 적률이 2차 적률의 거듭제곱으로 눌린다. Kolmogorov 연속성 정리로 경로는 $H$ 보다 작은 모든 지수에서 Hölder 연속이다.

# 활용

- 분수 Brown 운동의 Hurst 지수 추정. 증분 제곱의 합으로 $H'$ 를 추정하면 $H'\lt 3/4$ 에서는 정규 신뢰구간을 쓰지만, $H'\gt 3/4$ 에서는 추정량의 요동이 Rosenblatt 분포를 따르므로 그 분위수로 신뢰구간을 낸다[^5].
- 비Gauss 장기 의존 모형. 정상 증분과 자기유사성을 분수 Brown 운동과 같이 가지면서 치우친 분포를 가진 과정이 필요할 때 Rosenblatt 과정을 쓴다. [재조정 범위 분석](rescaled-range.md)의 Hurst 지수 추정이 같은 지수 $H$ 를 잰다.
- [Hermite 과정](hermite-processes.md). 순위 $q$ 인 함수로 같은 극한을 잡으면 $q$ 번째 혼돈의 Hermite 과정이 나오고, $q=1$ 이 분수 Brown 운동, $q=2$ 가 Rosenblatt 과정이다.

[^1]: M. S. Taqqu, *Weak convergence to fractional Brownian motion and to the Rosenblatt process*, Z. Wahrsch. Verw. Gebiete **31** (1975), 287–302.

[^2]: R. L. Dobrushin, P. Major, *Non-central limit theorems for non-linear functionals of Gaussian fields*, Z. Wahrsch. Verw. Gebiete **50** (1979), 27–52. M. S. Taqqu, *Convergence of integrated processes of arbitrary Hermite rank*, Z. Wahrsch. Verw. Gebiete **50** (1979), 53–83.

[^3]: M. Rosenblatt, *Independence and dependence*, Proc. 4th Berkeley Sympos. Math. Statist. Probab. **2** (1961), 431–443.

[^4]: C. A. Tudor, *Analysis of the Rosenblatt process*, ESAIM Probab. Stat. **12** (2008), 230–257.

[^5]: C. A. Tudor, F. G. Viens, *Variations and estimators for self-similarity parameters via Malliavin calculus*, Ann. Probab. **37** (2009), 2093–2134.

# 연관 문서

## 선수지식

- [Breuer–Major 정리](breuer-major-theorem.md)
- [자기유사 과정](self-similar-processes.md)

## 더 알아보기

- [Hermite 과정](hermite-processes.md)

#probability #statistics #analysis
