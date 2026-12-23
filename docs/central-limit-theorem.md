# 중심극한정리

# 개요

**중심극한정리(central limit theorem)** 는 작은 무작위 값을 많이 더하면 그 합의 분포가 종 모양 곡선에 가까워진다는 정리다. 주사위를 $100$ 번 던진 눈의 합은 $100$ 부터 $600$ 까지 될 수 있지만 대부분 $350$ 근처에 몰리고, 그 히스토그램은 종 모양이 된다. 중심극한정리는 합에서 평균을 빼고 표준편차로 나누면 처음 분포와 관계없이 [정규분포](normal-distribution.md)에 수렴함을 보여, 합이 어느 범위에 들어갈 확률을 정규분포로 계산한다.

# 직관

동전 던지기 $n$ 번의 앞면 개수에서 $n=1$ 이면 분포는 두 점뿐이다. $n$ 이 커지면 이항계수가 만드는 종 모양이 나타나고, 평균으로 중심을 옮기고 표준편차로 척도를 맞추면 하나의 고정된 곡선에 붙는다. 출발 분포를 주사위나 [지수분포](exponential-distribution.md)로 바꿔도 같은 곡선이 나온다.

척도를 바꾸면 극한이 달라진다. 합을 $n$ 으로 나누면 요동이 사라져 상수만 남는다. 이것이 [큰 수의 법칙](law-of-large-numbers.md)이다.

합을 나누지 않으면 요동이 무한히 커진다. 독립인 값 $n$ 개의 합은 분산이 한 개의 $n$ 배이므로 표준편차가 $\sqrt n$ 배로 자란다. 그래서 $n$ 의 제곱근으로 나누면 요동이 남은 채로 분포가 수렴한다.

# 정의

## 정규분포

평균 $m$ , 분산 $v$ 를 가진 정규분포의 밀도와 표준정규분포의 누적분포함수는 다음과 같다.

$$
\begin{aligned}
f(t)&=\frac{1}{\sqrt{2\pi v}}\exp\negthinspace\left(-\frac{(t-m)^2}{2v}\right)\cr
\Phi(x)&=\int_{-\infty}^{x}\frac{1}{\sqrt{2\pi}}e^{-u^2/2}\thinspace du
\end{aligned}
$$

## 분포수렴

[확률변수](random-variables.md)열 $Y_n$ 이 $Y$ 로 **분포수렴(convergence in distribution)** 한다는 것은 누적분포함수가 극한의 연속점마다 수렴한다는 뜻이다.

$$
F_{Y_n}(x)\to F_Y(x)\qquad(F_Y\text{가 }x\text{에서 연속인 모든 }x)
$$

## 특성함수

확률변수 $X$ 의 [특성함수](characteristic-functions.md)는 다음으로 정의한다.

$$
\varphi_X(t)=\mathbb E\negthinspace\left[e^{itX}\right]
$$

## Lindeberg–Lévy 중심극한정리

$X_1,X_2,\dots$ 를 독립 동일분포(independent and identically distributed, i.i.d.) 확률변수열이라 하고 기댓값 $\mu$ 와 분산 $v$ 가 존재하며 $v$ 가 0 보다 크고 유한하다고 하자. 표준편차를 $\sigma$ 라 쓰면 다음이 성립한다[^1].

$$
\begin{aligned}
\frac{1}{\sigma\sqrt n}\sum_{i=1}^{n}(X_i-\mu)
&=\frac{\sqrt n\thinspace(\overline X_n-\mu)}{\sigma}\cr
&\xrightarrow{d}N(0,1)
\end{aligned}
$$

$\overline X_n$ 은 표본평균 $(X_1+\cdots+X_n)/n$ 이다. 첫 줄의 두 식은 합을 $n$ 으로 나눠 평균으로 적은 것이라 같은 값이다.

곧 모든 [실수](real-numbers.md) $x$ 에 대해 좌변이 $x$ 이하일 확률이 $\Phi(x)$ 로 수렴한다. 요구되는 조건은 독립, 동일분포, 유한하고 0 이 아닌 분산뿐이고 분포의 모양이나 고차 모멘트의 존재는 필요하지 않다.

개요의 주사위 $100$ 번에서 $\mu=3.5$, $v=35/12$ 이고 합의 표준편차는 $\sqrt{100\cdot35/12}\approx17.1$ 이다. 합이 $350\pm34$ 안에 들 확률은, $34$ 가 표준편차의 $34/17.1\approx1.99$ 배이므로 $\Phi(1.99)-\Phi(-1.99)\approx0.953$ 으로 근사된다. 합의 분포를 정확히 계산하면 $316$ 이상 $384$ 이하일 확률은 $0.957$ 이다.

# 성질

## 특성함수를 쓴 증명

$Z_i$ 를 $X_i$ 에서 평균을 빼고 표준편차로 나눈 변수라 하자. 평균 0, 분산 1 이다. 2 차 모멘트가 존재하므로 특성함수가 0 근방에서 2 차까지 Taylor 전개된다.

$$
\varphi_Z(t)=1-\frac{t^2}{2}+o(t^2)\qquad(t\to0)
$$

$S_n=Z_1+\cdots+Z_n$ 이라 하자. 독립인 변수의 합은 $e^{it(Z_1+\cdots+Z_n)}$ 의 기댓값이 각 $e^{itZ_i}$ 의 기댓값의 곱으로 갈리므로, 특성함수가 곱이 된다. $S_n/\sqrt n$ 의 특성함수는 $\varphi_Z$ 를 $t/\sqrt n$ 에서 잰 값의 $n$ 제곱이고, 위의 전개에 $t/\sqrt n$ 을 넣는다.

$$
\begin{aligned}
\varphi_{S_n/\sqrt n}(t)&=\left[\varphi_Z\negthinspace\left(\frac{t}{\sqrt n}\right)\right]^{n}\cr
&=\left[1-\frac{t^2}{2n}+o\negthinspace\left(\frac1n\right)\right]^{n}\cr
&\xrightarrow[n\to\infty]{}e^{-t^2/2}
\end{aligned}
$$

마지막 줄은 $(1+a/n)^n\to e^a$ 에 $a=-t^2/2$ 를 넣은 것이다. 고정된 $t$ 에서 나머지항이 $o(1/n)$ 이라 $n$ 을 곱해도 $0$ 으로 가므로 극한을 바꾸지 않는다. 극한이 표준정규분포의 특성함수다. 특성함수가 각 점에서 수렴하고 극한이 $0$ 에서 연속이면 분포수렴한다는 Lévy 연속성 정리(Lévy continuity theorem)를 적용하면 결론이 나온다.

## Lindeberg 조건

동일분포를 가정하지 않는 독립열에서도 어느 한 항이 합을 지배하지 않으면 결론이 유지된다. 개별 분산의 합을 $s_n$ 의 제곱이라 할 때 Lindeberg 조건(Lindeberg condition)은 다음이다[^2].

$$
\forall \varepsilon\gt 0:\quad
\lim_{n\to\infty}\frac{1}{s_n^2}\sum_{i=1}^{n}
\mathbb E\negthinspace\left[(X_i-\mu_i)^2\thinspace\mathbf 1\lbrace|X_i-\mu_i|\gt\varepsilon s_n\rbrace\right]=0
$$

$\mu_i$ 는 $X_i$ 의 평균이다. 합 안의 각 항은 $X_i$ 가 평균에서 전체 표준편차 $s_n$ 의 $\varepsilon$ 배 넘게 벗어날 때만 센 분산이다. 조건은 그런 큰 벗어남이 전체 분산에서 차지하는 몫이 $0$ 으로 간다는 뜻이다. 이 조건 아래 표준화한 합 $\sum_i(X_i-\mu_i)/s_n$ 은 표준정규분포로 분포수렴한다. 이것이 Lindeberg–Feller 정리(Lindeberg–Feller theorem)다. $X_1$ 이 거대한 분산을 갖고 나머지가 작으면 조건이 깨지고 합의 분포가 $X_1$ 의 분포를 닮은 채 남는다.

## Berry–Esseen 부등식

3 차 절대적률(third absolute moment)이 유한하면 수렴 속도에 상한이 있다. $F_n$ 을 표준화한 합의 누적분포함수, $\rho$ 를 중심화한 $X$ 의 3 차 절대적률이라 하면 절대상수 $C$ 가 존재해 다음이 성립한다.

$$
\sup_{x\in\mathbb R}\left|F_n(x)-\Phi(x)\right|\le\frac{C\thinspace\rho}{\sigma^3\sqrt n}
$$

i.i.d. 인 경우 알려진 최선의 상한은 $C\le0.4690$ 이고(Shevtsova, 2011) Esseen 이 준 하한은 약 0.4097 이다[^3]. 오차는 $n$ 의 제곱근의 역수에 비례하고 비대칭이 심한 분포일수록 더 큰 $n$ 이 필요하다.

## 무한 분산과 안정 분포

분산이 무한하면 정규분포 극한이 사라진다. 꼬리가 무겁게 감소하는 분포(안정지수(stability index) $\alpha\lt 2$)에서는 $n^{1/\alpha}$ 으로 나누어야 수렴하고 극한은 $\alpha$ [안정 분포](stable-distributions.md)다. [Cauchy 분포](cauchy-distribution.md)가 $\alpha=1$ 의 예로, 표본평균이 다시 Cauchy 분포라 집중조차 하지 않는다. 독립성이 심하게 깨진 경우도 결론이 달라지며, 약한 의존 아래에서는 극한 분산에 자기상관 항이 더해진다.

중심극한정리는 중심 근방의 근사만 보장한다. 표준편차의 몇 배를 넘어가는 꼬리 확률은 정규근사가 상대오차 기준으로 크게 틀릴 수 있고 그 영역의 확률은 [대편차 원리](large-deviations.md)로 계산한다.

# 활용

## 정규근사와 신뢰구간

모평균 $\mu$ 의 95% [신뢰구간](confidence-intervals.md)은 중심극한정리에 표본표준편차 $s$ 를 대입해 얻는다. 1.96 은 $\Phi$ 의 0.975 분위수다.

$$
\left\lbrack\overline X_n-1.96\frac{s}{\sqrt n},\quad\overline X_n+1.96\frac{s}{\sqrt n}\right\rbrack
$$

$s$ 가 $\sigma$ 로 확률수렴하므로 Slutsky 정리(Slutsky's theorem)에 따라 $\sigma$ 를 $s$ 로 바꿔도 극한분포가 같다. 같은 구조가 [가설검정](hypothesis-testing.md)의 z-검정과 [최대가능도 추정](maximum-likelihood.md)의 점근정규성에 쓰인다.

## 이항분포의 정규근사

$n$ 번 시행에서 성공 확률 $p$ 인 [이항분포](binomial-distribution.md)는 평균 $np$ , 분산 $np(1-p)$ 이므로 다음 근사를 쓴다. 이것을 de Moivre–Laplace 정리(de Moivre–Laplace theorem)라 한다.

$$
P(S_n\le k)\approx\Phi\negthinspace\left(\frac{k+\tfrac12-np}{\sqrt{np(1-p)}}\right)
$$

0.5 를 더하는 연속성 보정(continuity correction)은 이산 분포를 연속 분포로 바꾸는 데서 오는 체계적 편향을 줄인다. 정수 $k$ 의 확률 질량을 구간 $\lbrack k-\frac12,k+\frac12\rbrack$ 의 넓이로 옮기기 때문이다. 공정한 동전 $100$ 번에서 앞면이 $55$ 번 이하일 확률은 $\Phi((55.5-50)/5)=\Phi(1.1)\approx0.8643$ 으로, 정확한 값 $0.8644$ 와 거의 같다. 보정 없이 $\Phi(1.0)$ 을 쓰면 $0.841$ 이다.

$p$ 가 0 이나 1 에 가까우면 Berry–Esseen 부등식의 비 $\rho/\sigma^3$ 이 커져 정규근사가 나빠지고, 그때는 Poisson 근사가 낫다. 성공 확률 $p$ 인 한 번의 시행에서 이 비는 $(p^2+(1-p)^2)/\sqrt{p(1-p)}$ 이라 $p\to0$ 에서 $1/\sqrt p$ 처럼 커진다.

## Monte Carlo 오차 막대

Monte Carlo 추정의 표준오차는 표본표준편차를 $n$ 의 제곱근으로 나눈 값이다. 오차를 10 분의 1 로 줄이려면 표본을 100 배로 늘려야 한다.

## 오차 모형

측정오차가 여러 작은 독립 요인의 합이라는 모형은 오차의 정규성을 설명한다. 요인들이 곱으로 쌓이면 로그를 취해 중심극한정리를 적용하고 극한은 [로그정규분포](lognormal-distribution.md)가 된다. [그래프](graphs.md)나 조합 구조에서 세는 양의 극한분포에도 같은 정리가 쓰인다.

[^1]: F. W. Scholz, "Central Limit Theorems and Proofs", Math/Stat 394 lecture notes, University of Washington (Lindeberg–Lévy 진술과 특성함수 증명). https://faculty.washington.edu/fscholz/DATAFILES394_2019/CLT.pdf
[^2]: "Lindeberg-Feller Central Limit Theorem", Wolfram MathWorld. https://mathworld.wolfram.com/Lindeberg-FellerCentralLimitTheorem.html
[^3]: I. G. Shevtsova, "On the absolute constants in the Berry–Esseen type inequalities for identically distributed summands" (2011); 동일분포 경우 상한 0.4690. 2026년 9월 13일 확인. https://www.semanticscholar.org/paper/c215cdc4ebd6a814d98254c18dbc58a7cd9befe9

# 연관 문서

## 선수지식

- [큰 수의 법칙](law-of-large-numbers.md)
- [약수렴](weak-convergence.md)

## 더 알아보기

### 통계에서의 쓰임

- [가설검정](hypothesis-testing.md)
- [신뢰구간](confidence-intervals.md)
- [델타 방법](delta-method.md)

### 다른 극한과 수렴 속도

- [Brown 운동](brownian-motion.md)
- [안정 분포](stable-distributions.md)
- [Wigner 반원법칙](wigner-semicircle.md)
- [Stein 방법](stein-method.md)

### 다른 분야

- [Erdős–Kac 정리](erdos-kac-theorem.md)

#probability #statistics #measure_theory #theorem
