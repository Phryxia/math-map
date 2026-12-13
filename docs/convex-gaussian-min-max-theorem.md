# 볼록 Gauss 최소최대 정리

# 개요

**볼록 Gauss 최소최대 정리(convex Gaussian min-max theorem, CGMT)** 는 표준정규 행렬이 든 볼록 최소최대 문제의 값을, 표준정규 벡터 두 개만 든 더 쉬운 최소최대 문제의 값으로 바꿔 계산하게 해 주는 정리다. 미지수 $100$ 개를 무작위 측정 $200$ 개로 최소제곱 추정할 때 추정 오차의 크기는 측정 행렬의 성분 $20000$ 개가 함께 정한다. CGMT 는 이 문제를 오차의 길이 하나에 대한 일변수 최소화로 줄여, 오차의 제곱이 잡음 분산과 거의 같다는 답을 낸다.

# 직관

미지수 $w_0\in\mathbb R^n$ 을 관측 $y=Xw_0+\sigma z$ 로 추정한다. $X$ 는 성분이 서로 독립인 표준정규분포인 $m\times n$ 행렬이고, $z$ 는 표준정규 벡터다. $m=200$, $n=100$ 일 때 최소제곱 추정량 $\hat w$ 의 오차 $\Vert\hat w-w_0\Vert$ 가 얼마인지 묻는다.

오차 벡터를 $e=w-w_0$ 로 두면 $y-Xw=\sigma z-Xe$ 이므로, 최소제곱은 $\Vert Xe-\sigma z\Vert$ 를 $e$ 에 대해 최소로 하는 문제다. 벡터 $v$ 의 길이는 단위공의 $u$ 와의 내적 $u^\top v$ 의 최댓값이다. 최댓값은 $u$ 가 $v$ 와 같은 방향일 때 나온다. 그래서 최소제곱을 다음 최소최대 문제로 쓸 수 있다.

$$
\min_e\max_{\Vert u\Vert\le 1}\bigl(u^\top Xe-\sigma u^\top z\bigr)
$$

$u^\top Xe$ 에서는 행렬의 성분 $mn$ 개가 $u$ 와 $e$ 를 모든 방향으로 묶는다. CGMT 는 이 항을 다음 항으로 바꾼다. 여기서 $g\in\mathbb R^m$, $h\in\mathbb R^n$ 은 서로 독립인 표준정규 벡터다.

$$
u^\top Xe\quad\leadsto\quad\Vert e\Vert\thinspace g^\top u-\Vert u\Vert\thinspace h^\top e
$$

바뀐 항에서 $u$ 와 $e$ 는 길이를 통해서만 엮이고, 방향은 각자 $g$ 나 $h$ 하고만 만난다. 그래서 문제를 길이 하나로 줄일 수 있다.

오차의 길이를 $\alpha=\Vert e\Vert$ 로 고정하자. 최소화하는 쪽은 $-\Vert u\Vert h^\top e$ 를 가장 작게 하려고 $e$ 를 $h$ 방향으로 잡으므로 $h^\top e=\alpha\Vert h\Vert$ 다. 남은 $u$ 를 길이 $t\in\lbrack 0,1\rbrack$ 와 단위벡터 $v$ 로 $u=tv$ 라 쓰면 목적함수는 다음과 같다.

$$
\begin{aligned}
&\alpha g^\top u-\sigma z^\top u-\Vert u\Vert\alpha\Vert h\Vert\cr
&=t\bigl(v^\top(\alpha g-\sigma z)-\alpha\Vert h\Vert\bigr)
\end{aligned}
$$

$v$ 를 $\alpha g-\sigma z$ 방향으로 잡으면 괄호가 가장 크다. 그 값이 양수이면 $t=1$, 음수이면 $t=0$ 이 최대이므로, $u$ 에 대한 최댓값은 다음과 같다.

$$
\max\Bigl(\Vert\alpha g-\sigma z\Vert-\alpha\Vert h\Vert,\ 0\Bigr)
$$

$\alpha g-\sigma z$ 의 성분은 서로 독립이고 분산이 $\alpha^2+\sigma^2$ 인 정규분포다. 그래서 [큰 수의 법칙](law-of-large-numbers.md)에서 제곱 길이는 $m(\alpha^2+\sigma^2)$ 에 가깝고, 같은 까닭으로 $\Vert h\Vert$ 는 $\sqrt n$ 에 가깝다. $m\gt n$ 이면 괄호 안이 양수이므로 최댓값은 다음에 가깝다.

$$
\sqrt m\sqrt{\alpha^2+\sigma^2}-\alpha\sqrt n
$$

이 식을 $\alpha$ 로 미분해 $0$ 으로 둔다.

$$
\begin{aligned}
\frac{\sqrt m\thinspace\alpha}{\sqrt{\alpha^2+\sigma^2}}&=\sqrt n\cr
m\alpha^2&=n(\alpha^2+\sigma^2)\cr
\alpha^2&=\frac{\sigma^2n}{m-n}
\end{aligned}
$$

$m=200$, $n=100$ 이면 오차의 제곱은 $\sigma^2\cdot 100/100=\sigma^2$ 이다. 정규 측정에서 최소제곱의 평균 제곱 오차를 정확히 계산하면 $\sigma^2n/(m-n-1)=\sigma^2\cdot 100/99$ 이므로, $1$ 퍼센트 차이로 맞는다.

# 정의

$G$ 는 성분이 서로 독립인 표준정규분포인 $m\times n$ 행렬이고, $g\in\mathbb R^m$, $h\in\mathbb R^n$ 은 서로 독립인 표준정규 벡터다. $S_w\subset\mathbb R^n$, $S_u\subset\mathbb R^m$ 은 콤팩트 집합이고 $\psi:S_w\times S_u\to\mathbb R$ 는 연속함수다.

다음 값을 **주 문제(primary optimization)** 의 값이라 한다.

$$
\Phi(G)=\min_{w\in S_w}\max_{u\in S_u}\bigl(u^\top Gw+\psi(w,u)\bigr)
$$

다음 값을 **보조 문제(auxiliary optimization)** 의 값이라 한다.

$$
\phi(g,h)=\min_{w\in S_w}\max_{u\in S_u}\bigl(\Vert w\Vert g^\top u-\Vert u\Vert h^\top w+\psi(w,u)\bigr)
$$

직관 절은 $w$ 가 오차 $e$, $S_u$ 가 단위공, $\psi(e,u)=-\sigma u^\top z$ 인 경우다. $S_w$ 는 해가 들어갈 만큼 큰 공으로 잡는다.

# 성질

## 한쪽 비교

모든 실수 $c$ 에서 다음이 성립한다.

$$
P\bigl(\Phi(G)\lt c\bigr)\le 2P\bigl(\phi(g,h)\le c\bigr)
$$

주 문제의 값이 $c$ 보다 작을 확률은 보조 문제의 값이 $c$ 이하일 확률의 두 배를 넘지 않는다. 이 부등식은 [Gordon 부등식](gordon-inequality.md)에서 나오고, 볼록성을 쓰지 않는다. 다음 두 정규분포 과정을 $(w,u)$ 로 번호 매긴다. 여기서 $\gamma$ 는 따로 뽑은 표준정규 확률변수다.

$$
\begin{aligned}
X_{w,u}&=u^\top Gw+\Vert w\Vert\Vert u\Vert\gamma\cr
Y_{w,u}&=\Vert w\Vert g^\top u-\Vert u\Vert h^\top w
\end{aligned}
$$

$w$ 를 행, $u$ 를 열로 보면 두 과정은 Gordon 부등식의 조건, 곧 같은 행 안에서는 $X$ 의 증분이 $Y$ 의 증분보다 작거나 같고 다른 행 사이에서는 크거나 같다는 조건을 만족한다. 그래서 $\min_w\max_u$ 가 $X$ 쪽에서 더 크기 쉽다. 마지막으로 $X$ 에 붙은 $\gamma$ 항을 떼어 낸다. $\gamma\gt 0$ 일 확률이 $1/2$ 이고 그때는 이 항이 값을 키우기만 하므로, 이 항을 없애는 데서 인수 $2$ 가 생긴다.

## 볼록성이 주는 반대쪽 비교

$S_w$, $S_u$ 가 볼록이고 $\psi$ 가 $w$ 에 대해 볼록, $u$ 에 대해 오목하면 다음도 성립한다[^1].

$$
P\bigl(\Phi(G)\gt c\bigr)\le 2P\bigl(\phi(g,h)\ge c\bigr)
$$

증명에는 최소최대 정리를 쓴다. 주 문제의 $\min$ 과 $\max$ 를 바꾼 뒤 $-G$ 에 한쪽 비교를 쓰면 된다. 두 부등식을 합치면, $\phi(g,h)$ 가 어떤 상수 $\bar c$ 근처에 확률 $1$ 에 가깝게 몰려 있을 때 $\Phi(G)$ 도 $\bar c$ 근처에 몰린다.

## 해의 위치

값만이 아니라 해의 위치도 옮겨진다. 집합 $S\subset S_w$ 를 잡고, 보조 문제를 $S_w\setminus S$ 로 제한한 값이 원래 값보다 높은 확률로 일정량 크다고 하자. 그러면 주 문제의 최소점은 높은 확률로 $S$ 안에 있다[^2]. 직관 절에서는 $S$ 를 $\Vert e\Vert^2$ 이 $\sigma^2n/(m-n)$ 근처인 벡터들로 잡는다.

## 일반화 LASSO 의 오차

볼록함수 $f$ 로 제약한 최소제곱 $\min\lbrace\Vert y-Xw\Vert: f(w)\le f(w_0)\rbrace$ 를 일반화 LASSO(generalized least absolute shrinkage and selection operator)라 한다. 잡음 $\sigma\to 0$ 에서 정규화한 제곱 오차는 다음으로 간다[^3].

$$
\frac{\Vert\hat w-w_0\Vert^2}{\sigma^2}\to\frac{\delta}{m-\delta}
$$

$\delta$ 는 $f$ 의 $w_0$ 에서의 하강 원뿔의 [통계적 차원](statistical-dimension.md)이다. 제약이 없으면 하강 원뿔이 $\mathbb R^n$ 전체이고 $\delta=n$ 이어서 직관 절의 $n/(m-n)$ 이 나온다. 희소한 $w_0$ 에서 $f$ 가 $\ell_1$ 노름이면 $\delta$ 가 $n$ 보다 훨씬 작아 오차가 줄어든다. 예를 들어 $n=100$ 에서 $0$ 아닌 성분이 $5$ 개이면 통계적 차원 문서의 상한으로 $\delta\le 20.4$ 다. $m=200$ 이면 정규화한 제곱 오차가 $20.4/179.6\approx 0.11$ 이하이고, 제약 없는 최소제곱의 $1$ 보다 아홉 배쯤 작다.

# 활용

- 정칙화한 [M-추정량](m-estimators.md)의 정확한 오차. 손실과 정칙화가 볼록이고 측정 행렬이 정규분포이면, 고차원 극한에서 추정 오차를 몇 개의 스칼라 변수에 대한 최소최대 문제의 해로 적는다[^2].
- 정칙화 매개변수 고르기. 직관 절처럼 오차를 매개변수의 함수로 계산하므로, 오차를 가장 작게 하는 정칙화의 세기를 계산으로 정한다.
- 고차원 분류. 자료의 수와 차원이 같은 비율로 커질 때 서포트 벡터 기계와 로지스틱 회귀의 시험 오차를 계산하는 데 쓴다.

[^1]: C. Thrampoulidis, S. Oymak, B. Hassibi, "Regularized linear regression: a precise analysis of the estimation error", *Proceedings of the 28th Conference on Learning Theory* (2015).

[^2]: C. Thrampoulidis, E. Abbasi, B. Hassibi, "Precise error analysis of regularized M-estimators in high dimensions", *IEEE Transactions on Information Theory* 64 (2018), 5592–5628.

[^3]: S. Oymak, C. Thrampoulidis, B. Hassibi, "The squared-error of generalized LASSO: a precise analysis", arXiv:1311.0830 (2013).

# 연관 문서

## 선수지식

- [Gordon 부등식](gordon-inequality.md)
- [통계적 차원](statistical-dimension.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #optimization
