# 4차 적률 정리

# 개요

**4차 적률 정리(fourth moment theorem)** 는 Gauss 확률변수의 다항식으로 만든 확률변수열이 정규분포로 가는지를 4차 적률 하나로 판정하는 정리다. 독립인 표준정규 확률변수 $X_1,\dots,X_k$ 의 제곱을 더한 $\sum_i(X_i^2-1)$ 을 표준화하면 $k$ 가 클 때 정규분포에 가까운가, 그리고 제곱마다 다른 가중치를 붙이면 어떻게 되는가가 그런 물음이다. 이 정리는 분산을 $1$ 로 맞춘 뒤 4차 적률이 정규분포의 값 $3$ 으로 가는지만 보면 된다고 답한다.

# 직관

제곱에서 평균 $1$ 을 뺀 $X_i^2-1$ 은 분산이 $2$ 이므로, $k$ 개를 더하고 $\sqrt{2k}$ 로 나누면 평균 $0$, 분산 $1$ 이 된다.

$$
F_k=\frac{1}{\sqrt{2k}}\sum_{i=1}^k(X_i^2-1)
$$

[중심극한정리](central-limit-theorem.md)로 $F_k$ 는 정규분포로 간다. 4차 적률을 계산하면 다음이 나온다.

$$
\mathbb E F_k^4=3+\frac{12}{k}
$$

$k=1$ 이면 $\mathbb E F_1^4=15$ 이고 $F_1=(X_1^2-1)/\sqrt2$ 는 $-1/\sqrt2$ 아래로 내려가지 않으므로 정규분포와 멀다. $k=100$ 이면 $3.12$ 이고, $k$ 가 커지면 4차 적률이 $3$ 으로 간다.

이번에는 제곱마다 가중치 $\lambda_i$ 를 붙인다. 분산이 $2\sum_i\lambda_i^2$ 이므로 이것을 $1$ 로 맞추면 4차 적률은 다음과 같다.

$$
\begin{aligned}
G&=\sum_i\lambda_i(X_i^2-1)\cr
\mathbb E G^4&=3+48\sum_i\lambda_i^4
\end{aligned}
$$

가중치가 모두 $1/\sqrt{2k}$ 이면 $48\cdot k/(4k^2)=12/k$ 로 앞의 $F_k$ 와 같다. 네제곱의 합은 가장 큰 가중치의 제곱과 제곱합 $1/2$ 의 곱 이하이므로, 가장 큰 가중치가 $0$ 으로 가면 4차 적률이 $3$ 으로 가고 정규분포에 가까워진다.

가중치 하나가 큰 값으로 남으면 사정이 다르다. $\lambda_1=1/2$ 로 두고 나머지 분산 $1/2$ 을 아주 많은 항에 고르게 나누면, 네제곱의 합은 $1/16$ 으로 가고 4차 적률은 $6$ 으로 간다. 이때 $G$ 는 $\lambda_1(X_1^2-1)$ 의 비대칭을 물려받아 정규분포로 가지 않는다. 두 경우를 4차 적률이 가른다.

# 정의

## Wiener 혼돈

[Malliavin 미적분](malliavin-calculus.md)의 기호를 쓴다. $B$ 는 $\lbrack 0,T\rbrack$ 위의 [Brown 운동](brownian-motion.md)이고, 대칭함수 $f\in L^2(\lbrack 0,T\rbrack^n)$ 의 $n$ 겹 Wiener 적분 $I_n(f)$ 전체를 $n$ 번째 **Wiener 혼돈(Wiener chaos)** 이라 한다. $n$ 겹 적분은 Brown 운동의 증분 $n$ 개를 서로 다른 시각에서 곱해 더한 것이다. 단위벡터 $h$ 로 $W(h)=\int_0^Th(t)\thinspace dB_t$ 를 두면 이것은 표준정규분포를 따르고, $h$ 를 $n$ 번 곱한 함수의 적분이 [Hermite 다항식](hermite-polynomials.md) $He_n$ 에 $W(h)$ 를 넣은 것과 같다.

$$
I_n(h^{\otimes n})=He_n\bigl(W(h)\bigr)
$$

직관 절의 확률변수는 모두 두 번째 혼돈에 든다. 정규직교인 $h_1,\dots,h_k$ 로 $X_i=W(h_i)$ 를 두면 $X_i^2-1=He_2(X_i)=I_2(h_i\otimes h_i)$ 이다.

## 4차 누율

평균이 $0$ 이고 분산이 $1$ 인 확률변수 $F$ 의 **4차 누율(fourth cumulant)** 은 $\kappa_4(F)=\mathbb E F^4-3$ 이다. 표준정규분포는 $\kappa_4=0$ 이다. 독립인 확률변수의 합에서 4차 누율은 더해지고, $c$ 배 하면 $c^4$ 배가 된다. 직관 절의 $12/k$ 는 이 두 성질로 나온다. $X^2-1$ 의 4차 누율은 $48$ 이고, 이것이 $k$ 번 더해진 뒤 $1/\sqrt{2k}$ 의 네제곱 $1/(4k^2)$ 이 곱해진다. $48\cdot k/(4k^2)=12/k$ 다.

# 성질

## 정리의 진술

$n\ge 2$ 를 고정한다. $F_k$ 가 $n$ 번째 혼돈에 들고 $\mathbb E F_k^2\to 1$ 이면 다음 셋이 동치다[^1].

- $F_k$ 가 표준정규분포로 분포수렴한다.
- $\mathbb E F_k^4\to 3$ 이다.
- $\int_0^T(D_tF_k)^2\thinspace dt$ 가 $L^2$ 에서 상수 $n$ 으로 수렴한다.

$n=1$ 에서는 $F_k$ 가 처음부터 정규분포를 따른다. 혼돈의 차수를 고정해야 한다. 차수가 다른 성분이 섞이면 4차 적률만으로 정해지지 않는다.

## 거리의 상한

$\mathbb E F^2=1$ 이고 $F$ 가 $n$ 번째 혼돈에 들면 $F$ 와 표준정규분포 $Z$ 의 [전변동거리](total-variation-distance.md)는 다음을 만족한다[^2].

$$
d_{TV}(F,Z)\le 2\sqrt{\frac{n-1}{3n}}\thinspace\sqrt{\mathbb E F^4-3}
$$

고정된 혼돈에 들고 분산이 $1$ 인 $F$ 에서는 $\mathbb E F^4\ge 3$ 이 늘 성립하므로 우변은 실수다. 직관 절의 $F_k$ 에서는 $n=2$ 이고 우변이 $2\sqrt{2/k}$ 이다. $k=100$ 이면 전변동거리가 $0.28$ 이하다.

## 증명의 요지

[Stein 방법](stein-method.md)의 Stein 방정식에서 $\mathbb E\lbrack f^\prime(F)-Ff(F)\rbrack$ 을 누르면 된다. 정규분포에서는 이 값이 $0$ 이므로, $F$ 에서 이 값이 얼마나 큰지가 정규분포와의 거리다.

$\mathbb E\lbrack Ff(F)\rbrack$ 를 Malliavin 미분 $D$ 로 바꿔 쓴다. Ornstein–Uhlenbeck 작용소 $L=-\delta D$ 는 $n$ 번째 혼돈의 원소에 $-n$ 을 곱하므로, $\delta(DF)=nF$ 다. 여기서 $\delta$ 는 $D$ 의 쌍대 작용소인 Skorokhod 적분이다. 쌍대식 $\mathbb E\lbrack\delta(u)G\rbrack=\mathbb E\langle u,DG\rangle$ 과 [연쇄법칙](chain-rule.md) $Df(F)=f^\prime(F)DF$ 를 차례로 쓰면 다음과 같다.

$$
\begin{aligned}
\mathbb E\lbrack Ff(F)\rbrack
&=\frac1n\mathbb E\bigl\lbrack\delta(DF)\thinspace f(F)\bigr\rbrack\cr
&=\frac1n\mathbb E\bigl\langle DF,Df(F)\bigr\rangle\cr
&=\frac1n\mathbb E\Bigl\lbrack f^\prime(F)\int_0^T(D_tF)^2\thinspace dt\Bigr\rbrack
\end{aligned}
$$

$\Gamma=\frac1n\int_0^T(D_tF)^2\thinspace dt$ 로 두면 Stein 방정식의 좌변이 다음처럼 한 항으로 묶인다.

$$
\mathbb E\lbrack f^\prime(F)-Ff(F)\rbrack=\mathbb E\lbrack f^\prime(F)(1-\Gamma)\rbrack
$$

$\Gamma$ 가 상수 $1$ 이면 이 값이 $0$ 이어서 $F$ 는 정규분포다. 전변동거리에 쓰는 Stein 방정식의 해는 $\vert f^\prime\vert\le 2$ 이므로 거리가 $2\mathbb E\vert 1-\Gamma\vert$ 이하다. 위 식에 $f(x)=x$ 를 넣으면 $\mathbb E\Gamma=\mathbb E F^2=1$ 이므로, Cauchy–Schwarz 부등식으로 이것은 $2\sqrt{\mathrm{Var}\thinspace\Gamma}$ 이하다.

남은 단계는 $\mathrm{Var}\thinspace\Gamma\le\frac{n-1}{3n}(\mathbb E F^4-3)$ 이다. $\Gamma$ 와 $F^4$ 을 혼돈 전개의 곱셈 공식으로 적고 성분마다 비교해 증명한다. 직관 절의 $F_1$ 에서 확인하면 등호가 성립한다. $F_1=(X_1^2-1)/\sqrt2$ 를 미분하면 $D_tF_1=\sqrt2X_1h_1(t)$ 이고, $h_1$ 이 단위벡터이므로 $\Gamma=\frac12\cdot 2X_1^2=X_1^2$ 이다. $\mathrm{Var}\thinspace\Gamma=\mathbb EX_1^4-1=2$ 이고, 우변도 $\frac16\cdot 12=2$ 다.

## 여러 성분

$F_k=(F_k^1,\dots,F_k^d)$ 의 각 성분이 고정된 차수의 혼돈에 들고 공분산 행렬이 $C$ 로 가면, 성분마다 정규분포로 가는 것만으로 결합분포가 공분산 $C$ 인 다변량 정규분포로 간다. Peccati 와 Tudor 가 증명했다[^3]. 성분마다 4차 적률을 확인하면 된다.

# 활용

- [Breuer–Major 정리](breuer-major-theorem.md). 상관이 $\rho(j)$ 인 정상 Gauss 수열 $Y_1,Y_2,\dots$ 와 Hermite 계수 가운데 처음으로 $0$ 이 아닌 것의 차수가 $q$ 인 함수 $g$ 에 대해, $\sum_j\vert\rho(j)\vert^q\lt\infty$ 이면 $\frac{1}{\sqrt N}\sum_{j\le N}g(Y_j)$ 가 정규분포로 간다. 혼돈마다 4차 적률 정리를 쓰고 합친다.
- 분수 Brown 운동의 2차 변동. Hurst 지수 $H$ 인 분수 Brown 운동의 증분은 $\rho(j)\sim H(2H-1)j^{2H-2}$ 인 정상 Gauss 수열이다. 증분 제곱의 합은 $q=2$ 이므로 $\sum_j\rho(j)^2\lt\infty$, 곧 $H\lt 3/4$ 일 때 정규분포로 가는 요동을 갖는다. 이 결과로 $H$ 의 추정량의 극한분포를 구한다.
- 무작위 장의 영점 집합. 무작위 구면조화함수의 영점 집합 길이처럼 Gauss 장의 범함수를 혼돈 전개하면 지배적인 혼돈 하나의 4차 적률로 정규 극한을 얻는다.

[^1]: D. Nualart, G. Peccati, "Central limit theorems for sequences of multiple stochastic integrals", Annals of Probability 33 (2005), 177–193.
[^2]: I. Nourdin, G. Peccati, *Normal Approximations with Malliavin Calculus*, Cambridge University Press (2012), 5장.
[^3]: G. Peccati, C. A. Tudor, "Gaussian limits for vector-valued multiple stochastic integrals", Séminaire de Probabilités XXXVIII, Lecture Notes in Mathematics 1857 (2005), 247–262.

# 연관 문서

## 선수지식

- [Malliavin 미적분](malliavin-calculus.md)
- [Stein 방법](stein-method.md)

## 더 알아보기

- [Breuer–Major 정리](breuer-major-theorem.md)

#probability #analysis
