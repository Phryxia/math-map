# Riemann 재배열 정리

# 개요

**Riemann 재배열 정리(Riemann rearrangement theorem)** 는 조건수렴하는 급수의 항 순서를 바꾸면 합을 원하는 어떤 실수로도 만들 수 있다는 정리다. 유한 개의 수는 어떤 순서로 더해도 합이 같지만, $1-1/2+1/3-1/4+\cdots$ 의 항을 양수 하나, 음수 둘의 순서로 다시 늘어놓으면 합이 절반이 된다. 이 정리에 따라 순서를 바꿔도 합이 그대로인 실수 급수는 절대수렴하는 급수뿐이므로, 무한합의 순서를 바꾸는 계산은 먼저 절대수렴을 확인한다.

# 직관

[조화급수](harmonic-series.md)의 부호를 번갈아 바꾼 교대 조화급수는 $\ln 2$ 로 수렴한다.

$$
1-\frac12+\frac13-\frac14+\frac15-\frac16+\cdots=\ln 2
$$

같은 항을 양수 하나 다음에 음수 둘을 쓰는 순서로 다시 늘어놓는다. 양수는 $1, 1/3, 1/5, \dots$ 을 차례로, 음수는 $-1/2, -1/4, -1/6, \dots$ 을 차례로 쓰므로 원래 급수의 항이 모두 한 번씩 나온다.

$$
1-\frac12-\frac14+\frac13-\frac16-\frac18+\frac15-\frac1{10}-\frac1{12}+\cdots
$$

세 항씩 끊은 묶음마다 앞의 두 항을 먼저 더한다. $1-1/2=1/2$, $1/3-1/6=1/6$, $1/5-1/10=1/10$ 이다. 항이 $0$ 으로 가고 묶음의 길이가 3 으로 정해져 있으므로 이렇게 묶어 더해도 극한은 같다.

$$
\frac12-\frac14+\frac16-\frac18+\frac1{10}-\frac1{12}+\cdots=\frac12\left(1-\frac12+\frac13-\frac14+\cdots\right)=\frac12\ln 2
$$

더한 수는 같은데 합이 $\ln 2$ 에서 $\frac12\ln 2$ 로 바뀌었다. 양의 항만 모은 급수와 음의 항만 모은 급수가 둘 다 발산하기 때문이다. 새 순서는 음의 항을 두 배 빨리 써서 합을 아래로 끌어내렸고, 양쪽이 모두 끝없이 남아 있으므로 쓰는 빠르기를 조절하면 합을 어느 값으로든 옮길 수 있다.

# 정의

급수 $\sum a_n$ 의 **재배열(rearrangement)** 은 자연수 집합에서 자기 자신으로 가는 전단사 [함수](functions.md) $\sigma$ 로 만든 급수 $\sum_k a_{\sigma(k)}$ 다. 각 항이 정확히 한 번씩 나오고 순서만 바뀐다. 직관 절의 재배열은 $m=1,2,3,\dots$ 에 대해 다음과 같다.

$$
\sigma(3m-2)=2m-1,\qquad \sigma(3m-1)=4m-2,\qquad \sigma(3m)=4m
$$

$a_n=(-1)^{n+1}/n$ 이므로 $\sigma(3m-2)$ 는 양의 항 $1/(2m-1)$ 을, 나머지 둘은 음의 항 $-1/(4m-2)$ 와 $-1/(4m)$ 을 가리킨다.

급수의 **양의 부분(positive part)** 과 **음의 부분(negative part)** 은 각각 $a_n^{+}=\max(a_n,0)$ 과 $a_n^{-}=\max(-a_n,0)$ 을 항으로 하는 급수다. $a_n=a_n^{+}-a_n^{-}$ 이고 $\vert a_n\vert=a_n^{+}+a_n^{-}$ 이다. 교대 조화급수의 양의 부분과 음의 부분은 다음과 같다.

$$
\sum a_n^{+}=1+0+\frac13+0+\frac15+\cdots,\qquad \sum a_n^{-}=0+\frac12+0+\frac14+\cdots
$$

모든 재배열이 수렴하고 그 합이 모두 같으면 급수가 **무조건 수렴(unconditionally convergent)** 한다고 한다. 절대수렴과 조건수렴은 [급수의 수렴판정](series-convergence.md)의 정의를 따른다. 직관 절의 계산에 따라 교대 조화급수는 무조건 수렴하지 않는다.

# 성질

## 양의 부분과 음의 부분의 수렴

$\sum a_n$ 이 절대수렴하면 양의 부분과 음의 부분이 둘 다 수렴하고, 조건수렴하면 둘 다 발산한다.

증명의 요지. $0\le a_n^{+}\le\vert a_n\vert$ 이므로 절대수렴이면 비교판정으로 양의 부분이 수렴하고, 음의 부분도 같다. 조건수렴할 때 양의 부분이 수렴한다고 하면 음의 부분은 $\sum a_n^{+}-\sum a_n$ 으로 수렴하고, 두 부분의 합인 $\sum\vert a_n\vert$ 도 수렴해 가정과 어긋난다.

## 절대수렴 급수의 재배열

절대수렴하는 급수는 무조건 수렴한다. 모든 재배열이 같은 합 $s=\sum a_n$ 으로 수렴한다[^1].

증명의 요지. $\varepsilon\gt 0$ 에 대해 $\sum_{n\gt N}\vert a_n\vert\lt\varepsilon$ 인 $N$ 을 잡는다. $\sigma(1),\dots,\sigma(M)$ 이 $1,\dots,N$ 을 모두 포함하도록 $M$ 을 잡으면, $m\ge M$ 일 때 재배열의 $m$ 번째 부분합과 원래 급수의 $N$ 번째 부분합의 차는 번호가 $N$ 보다 큰 항 몇 개의 합이다. 그 절댓값은 $\varepsilon$ 보다 작으므로 두 부분합의 극한이 같다.

## Riemann 재배열 정리

$\sum a_n$ 이 조건수렴하는 실수 급수이고 $-\infty\le\alpha\le\beta\le\infty$ 이면, 부분합의 하극한이 $\alpha$ 이고 상극한이 $\beta$ 인 재배열이 존재한다[^2]. $\alpha=\beta=c$ 로 잡으면 합이 $c$ 인 재배열이, $\alpha=\beta=\infty$ 로 잡으면 $\infty$ 로 발산하는 재배열이 나온다.

증명의 요지. 목표가 실수 $c$ 인 경우를 보인다. 양의 항을 원래 순서대로 $P_1,P_2,\dots$, 음의 항의 절댓값을 원래 순서대로 $Q_1,Q_2,\dots$ 로 둔다. 앞 절에 따라 $\sum P_k$ 와 $\sum Q_k$ 가 둘 다 발산하므로, 부분합이 $c$ 를 넘을 때까지 $P$ 를 쓰고 $c$ 아래로 내려갈 때까지 $-Q$ 를 쓰는 일을 끝없이 되풀이할 수 있다. 방향을 바꾸는 순간의 부분합과 $c$ 의 차는 마지막에 쓴 항 하나를 넘지 않고, 항은 $0$ 으로 가므로 부분합이 $c$ 로 수렴한다.

$\alpha\lt\beta$ 이면 $\beta$ 로 가는 수열 $\beta_k$ 를 넘을 때까지 올라가고 $\alpha$ 로 가는 수열 $\alpha_k$ 아래로 내려갈 때까지 내려가기를 번갈아 한다.

교대 조화급수에서 목표를 $c=1$ 로 잡으면 재배열은 다음으로 시작한다.

$$
1+\frac13-\frac12+\frac15-\frac14+\frac17+\frac19-\frac16+\cdots
$$

방향을 바꾸는 순간의 부분합은 1.333, 0.833, 1.033, 0.783, 1.037, 0.871 이고, $1$ 과의 차가 마지막에 쓴 항 크기 안으로 줄어든다.

## 교대 조화급수의 규칙적 재배열

교대 조화급수를 양의 항 $p$ 개, 음의 항 $q$ 개씩 번갈아 쓰는 순서로 재배열하면 합은 다음과 같다[^3].

$$
\ln 2+\frac12\ln\frac{p}{q}
$$

증명의 요지. $H_n=\sum_{k=1}^{n}1/k$ 로 둔다. 묶음 $m$ 개를 쓴 뒤의 부분합은 홀수 역수 $pm$ 개의 합에서 짝수 역수 $qm$ 개의 합을 뺀 것이다.

$$
\sum_{j=1}^{pm}\frac{1}{2j-1}-\sum_{j=1}^{qm}\frac{1}{2j}=H_{2pm}-\frac12H_{pm}-\frac12H_{qm}
$$

[Euler–Mascheroni 상수](euler-mascheroni-constant.md) $\gamma$ 에 대해 $H_n=\ln n+\gamma+o(1)$ 이므로 상수 $\gamma$ 가 상쇄되고 위 식은 $\ln 2+\frac12\ln p-\frac12\ln q$ 로 간다. 묶음 안의 부분합은 이 값과 묶음 하나의 항 합만큼만 다르고 그 차는 $0$ 으로 간다.

$p=q=1$ 이면 원래 급수의 합 $\ln 2$ 이고, $p=1$, $q=2$ 이면 직관 절의 $\frac12\ln 2$ 다. $p=4$, $q=1$ 이면 합은 $2\ln 2=\ln 4$ 이다.

## Lévy–Steinitz 정리

$\mathbb R^d$ 의 벡터를 항으로 하는 급수에서 재배열로 얻을 수 있는 합 전체의 집합은 공집합이거나, 한 벡터에 부분공간(subspace)을 더한 집합이다[^4]. 이것을 Lévy–Steinitz 정리(Lévy–Steinitz theorem)라 한다. $d=1$ 일 때 부분공간은 $\lbrace 0\rbrace$ 이거나 $\mathbb R$ 이고, 각각 절대수렴과 조건수렴의 경우다.

평면에서 $a_n=((-1)^{n+1}/n,\ 0)$ 이면 첫 좌표만 Riemann 재배열 정리대로 움직이므로 합의 집합은 가로축이다. $a_n=((-1)^{n+1}/n)(1,1)$ 이면 합의 집합은 직선 $y=x$ 이다. 합의 집합이 원판이나 반직선처럼 부분공간을 옮긴 꼴이 아닌 모양이 되는 급수는 없다.

## 무한차원에서의 무조건 수렴

$\mathbb R^d$ 에서는 무조건 수렴과 절대수렴이 같지만, 무한차원 [Banach 공간](banach-spaces.md)에서는 다르다. Dvoretzky–Rogers 정리(Dvoretzky–Rogers theorem)에 따라 모든 무한차원 Banach 공간에는 무조건 수렴하지만 노름의 급수 $\sum\Vert a_n\Vert$ 이 발산하는 급수가 있다[^5]. 수열 공간 $\ell^2$ 에서 $n$ 번째 단위벡터를 $e_n$ 으로 두면 $\sum e_n/n$ 이 그 예다. 어떤 순서로 더해도 합의 노름의 제곱은 $\sum 1/n^2$ 이 되지만 $\sum\Vert e_n/n\Vert=\sum 1/n$ 은 발산한다.

# 활용

- 이중급수의 합 순서. 이중급수 $\sum_{i,j}a_{ij}$ 를 행부터 더한 값과 열부터 더한 값이 같으려면 절대수렴이 필요하다. 셈측도(counting measure)에 대한 [Fubini–Tonelli 정리](fubini-tonelli.md)가 그 조건을 준다.
- 급수의 곱. 두 급수의 곱에서 나오는 $a_ib_j$ 를 더하는 순서는 정해져 있지 않으므로, [Cauchy 곱](cauchy-product.md)이 정한 순서의 합이 곱과 같다는 Mertens 의 곱 정리에 한쪽의 절대수렴이 필요하다.
- 이산 확률변수의 기댓값. 값 $x_k$ 를 확률 $p_k$ 로 갖는 [확률변수](random-variables.md)의 기댓값 $\sum x_kp_k$ 는 값을 늘어놓는 순서가 정해져 있지 않으므로, 기댓값의 정의에 $\sum\vert x_k\vert p_k\lt\infty$ 를 요구한다.
- 격자합. 이온 결정의 정전기 에너지를 주는 Madelung 상수(Madelung constant)의 격자합은 조건수렴하므로, 결정을 키워 가는 모양(구, 정육면체)에 따라 수렴 여부와 값이 달라진다.

[^1]: W. Rudin, *Principles of Mathematical Analysis*, 3rd ed., McGraw-Hill, 1976, Theorem 3.55.
[^2]: B. Riemann, "Über die Darstellbarkeit einer Function durch eine trigonometrische Reihe", Abhandlungen der Königlichen Gesellschaft der Wissenschaften zu Göttingen 13 (1867). 하극한과 상극한을 정하는 판본은 W. Rudin, 같은 책, Theorem 3.54.
[^3]: A. Pringsheim, "Über die Werthveränderungen bedingt convergenter Reihen und Producte", Mathematische Annalen 22 (1883), 455–503.
[^4]: E. Steinitz, "Bedingt konvergente Reihen und konvexe Systeme", Journal für die reine und angewandte Mathematik 143 (1913), 128–175. M. I. Kadets, V. M. Kadets, *Series in Banach Spaces: Conditional and Unconditional Convergence*, Birkhäuser, 1997, 2장.
[^5]: A. Dvoretzky, C. A. Rogers, "Absolute and unconditional convergence in normed linear spaces", Proceedings of the National Academy of Sciences 36 (1950), 192–197.

# 연관 문서

## 선수지식

- [급수의 수렴판정](series-convergence.md)

## 더 알아보기

- [Sierpiński 재배열 정리](sierpinski-rearrangement-theorem.md)

#analysis #functional_analysis #probability
