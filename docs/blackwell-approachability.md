# Blackwell 접근 가능성 정리

# 개요

**Blackwell 접근 가능성 정리(Blackwell approachability theorem)** 는 같은 게임을 되풀이할 때 매 회의 이득이 수 하나가 아니라 여러 수의 묶음이면, 그 평균을 원하는 영역으로 끌고 갈 수 있는지를 판정하는 정리다. 날마다 단추 두 개 가운데 하나를 누르고 상대가 둘 중 하나에만 상금을 걸 때, 끝에 가서 "늘 단추 1 만 눌렀을 때" 와 "늘 단추 2 만 눌렀을 때" 두 경우 모두보다 덜 받지 않기를 바란다. 이 정리는 상대가 단추를 고르는 확률을 미리 알기만 하면 그 영역에 들게 대응할 수 있는 경우, 확률을 모르고도 매 회 평균이 영역에서 벗어난 방향으로만 최소최대 전략을 쓰면 평균이 그 영역으로 다가간다는 것을 보인다.

# 직관

날마다 단추 1 이나 단추 2 를 누른다. 누른 뒤에 상대가 어느 단추에 상금 $1$ 을 걸었는지 밝히고, 고른 단추가 맞으면 $1$, 틀리면 $0$ 을 받는다. $T$ 일 뒤에 받은 총액을, 단추 1 만 눌렀을 때의 총액과 단추 2 만 눌렀을 때의 총액에 각각 견준다. 두 차이를 날 수로 나눈 값이 둘 다 $0$ 이하에 가깝기를 바란다.

차이 하나만이라면 [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)로 된다. 매일 두 단추를 확률 $1/2$ 씩 누르면 상대가 무엇을 하든 기대 상금이 하루 $1/2$ 이고, 두 단추만 누른 경우의 총액을 평균한 값과 같다. 그러나 상대가 늘 단추 1 에 걸면 단추 1 만 누른 총액은 $T$ 이고 내 기대 총액은 $T/2$ 라서, 첫째 차이가 하루 $1/2$ 씩 쌓인다. 두 차이를 고정된 비율로 섞은 수 하나를 지키는 것으로는 두 차이를 함께 지키지 못한다.

고정된 비율 때문에 막혔으니 비율을 날마다 바꾼다. 그날까지 쌓인 두 차이를 $(S_1,S_2)$ 라 하고, 음수인 차이를 $0$ 으로 바꾼 것을 $a_k=\max(S_k,0)$ 이라 한다. 단추 $k$ 를 $a_k$ 에 비례하는 확률 $p_k$ 로 누른다. 단추 1 쪽 차이만 양수이면 단추 1 을 누른다.

그날 늘어나는 차이를 $(r_1,r_2)$ 라 하면, 상대가 무엇을 하든 $a_1r_1+a_2r_2$ 의 기댓값이 $0$ 이다. 상대가 단추 $j$ 에 걸었으면 $r_k$ 의 기댓값이 $\mathbf 1\lbrace k=j\rbrace-p_j$ 이고, $p$ 가 $a$ 에 비례하므로 두 항이 지워진다.

쌓인 차이가 둘 다 $0$ 이하인 영역까지의 거리의 제곱은 $D=a_1^2+a_2^2$ 다. 하루가 지나면 $D$ 는 많아야 다음만큼 는다.

$$
2(a_1r_1+a_2r_2)+r_1^2+r_2^2
$$

첫 항의 기댓값은 $0$ 이다. 하루의 차이 $(r_1,r_2)$ 는 $(0,\pm 1)$ 이나 $(\pm 1,0)$ 이라 둘째 항은 $1$ 이다. $T$ 일 뒤 $D$ 의 기댓값은 $T$ 이하이고, 날 수로 나눈 차이는 영역에서 평균 $1/\sqrt T$ 이내에 있다.

평균이 영역 밖에 있으면 영역에서 평균 쪽을 향한 방향 하나를 정하고, 그 방향의 성분 하나만 지키는 게임에서 최소최대 전략을 썼다. 날마다 방향이 바뀌므로 상대가 한 방향을 노릴 수 없다.

# 정의

## 벡터 보수 게임

**벡터 보수 게임(game with vector payoffs)** 은 유한 집합 $I=\lbrace 1,\dots,m\rbrace$, $J=\lbrace 1,\dots,n\rbrace$ 와 함수 $u:I\times J\to\mathbb R^d$ 의 세 짝이다. 나는 $I$ 에서, 상대는 $J$ 에서 고르고, 내가 $i$ 를, 상대가 $j$ 를 고르면 보수 벡터 $u(i,j)$ 가 나온다. 혼합전략 $p\in\Delta_m$, $q\in\Delta_n$ 에 대해 다음과 같이 쓴다.

$$
u(p,j)=\sum_{i}p_iu(i,j),\qquad u(p,q)=\sum_{i,j}p_iq_ju(i,j)
$$

이 게임을 되풀이한다. 회 $t$ 에 나는 지난 기록을 보고 $p_t$ 를 정해 $i_t\sim p_t$ 를 뽑고, 상대는 지난 기록을 보고 $i_t$ 는 보지 못한 채 $j_t$ 를 고른다. $T$ 회까지의 **평균 보수(average payoff)** 는 다음 벡터다.

$$
\bar u_T=\frac1T\sum_{t=1}^Tu(i_t,j_t)
$$

직관 절의 단추 게임은 $m=n=d=2$ 이고, $u(i,j)$ 의 $k$ 번째 성분이 $\mathbf 1\lbrace k=j\rbrace-\mathbf 1\lbrace i=j\rbrace$ 이다. 단추 1 을 눌렀는데 상대가 단추 2 에 걸었으면 $u(1,2)=(0,1)$ 이고, 맞혔으면 $u(1,1)=(0,-1)$ 이다. 평균 보수의 두 성분이 직관 절의 두 차이를 날 수로 나눈 값이다.

## 접근 가능 집합

닫힌 집합 $S\subset\mathbb R^d$ 가 **접근 가능(approachable)** 하다는 것은 나의 전략이 하나 있어서, 상대가 어떤 전략을 쓰든 $\mathrm{dist}(\bar u_T,S)\to 0$ 이 거의 확실히 성립하고, 그 수렴 속도가 상대의 전략에 의존하지 않는다는 뜻이다. 상대의 전략이 하나 있어서 내가 무엇을 하든 $\bar u_T$ 가 $S$ 에서 어떤 $\delta\gt 0$ 이상 떨어진 채로 남으면 $S$ 를 **배제 가능(excludable)** 하다고 한다.

직관 절에서는 사분면 $S=\lbrace x\in\mathbb R^2: x_1\le 0,\ x_2\le 0\rbrace$ 가 접근 가능하다.

## Blackwell 조건

$x\notin S$ 에 대해 $\pi(x)$ 를 $S$ 에서 $x$ 에 가장 가까운 점 하나라 하자. $S$ 가 **Blackwell 조건(Blackwell condition)** 을 만족한다는 것은 모든 $x\notin S$ 에 대해 혼합전략 $p$ 가 있어서 모든 $j\in J$ 에서 다음이 성립한다는 뜻이다.

$$
\bigl(x-\pi(x)\bigr)\cdot\bigl(u(p,j)-\pi(x)\bigr)\le 0
$$

$\pi(x)$ 를 지나고 $x-\pi(x)$ 에 수직인 초평면을 그으면, 상대가 무엇을 고르든 $u(p,j)$ 가 $x$ 의 반대편에 놓인다는 것이다.

직관 절의 사분면에서 $\pi(x)$ 는 각 성분을 $\min(x_k,0)$ 으로 바꾼 점이고, $x-\pi(x)$ 는 각 성분을 $\max(x_k,0)$ 으로 바꾼 벡터 $x^{+}$ 다. $p$ 를 $x^{+}$ 를 성분의 합으로 나눈 것으로 두면 $x^{+}\cdot u(p,j)=0$ 이고, $x^{+}$ 와 $\pi(x)$ 는 0 이 아닌 성분의 자리가 겹치지 않아 $x^{+}\cdot\pi(x)=0$ 이다. 그래서 왼쪽 변이 $0$ 이고 조건이 성립한다.

# 성질

## Blackwell 정리

정리(Blackwell)[^1]. 닫힌 집합 $S$ 가 Blackwell 조건을 만족하면 $S$ 는 접근 가능하다. 회 $t+1$ 에 $x=\bar u_t$ 에서 조건이 주는 $p$ 를 쓰고 $\bar u_t\in S$ 이면 아무 $p$ 나 쓰는 전략은 다음을 만족한다.

$$
\mathbb E\bigl\lbrack\mathrm{dist}(\bar u_T,S)^2\bigr\rbrack\le\frac{K^2}{T}
$$

여기서 $K$ 는 보수 벡터 $u(i,j)$ 와 그 볼록 껍질의 점을 $S$ 에 사영한 점 사이 거리의 최댓값이다.

증명의 요지. $d_t=\mathrm{dist}(\bar u_t,S)$, $\pi_t=\pi(\bar u_t)$ 라 하자. $\pi_t\in S$ 이므로 $d\_{t+1}$ 은 $\bar u\_{t+1}$ 과 $\pi_t$ 의 거리 이하다. 평균의 갱신은 다음과 같다.

$$
\bar u_{t+1}=\frac{t}{t+1}\bar u_t+\frac1{t+1}u(i_{t+1},j_{t+1})
$$

이것을 넣어 전개하면 다음이 나온다.

$$
(t+1)^2d_{t+1}^2\le t^2d_t^2+2t\thinspace(\bar u_t-\pi_t)\cdot\bigl(u(i_{t+1},j_{t+1})-\pi_t\bigr)+K^2
$$

상대는 $i\_{t+1}$ 을 보지 못하므로 가운데 항의 조건부 기댓값은 $2t\thinspace(\bar u_t-\pi_t)\cdot(u(p,j\_{t+1})-\pi_t)$ 이고 Blackwell 조건으로 $0$ 이하다. 기댓값을 취해 $t=1,\dots,T-1$ 에 걸쳐 더하면 $T^2\thinspace\mathbb E\lbrack d_T^2\rbrack\le TK^2$ 이다. 거의 확실한 수렴은 가운데 항들의 합이 [martingale](martingales.md)이라는 것에서 나온다.

## 볼록 집합의 특징짓기

정리(Blackwell)[^1]. 닫힌 볼록집합 $S$ 에 대해 다음 셋은 동치다.

1. $S$ 는 접근 가능하다.
2. 모든 $q\in\Delta_n$ 에 대해 $u(p,q)\in S$ 인 $p\in\Delta_m$ 이 존재한다.
3. $S$ 를 포함하는 모든 닫힌 반공간이 접근 가능하다.

그리고 접근 가능하지 않은 닫힌 볼록집합은 배제 가능하다.

2 에서 Blackwell 조건이 나오는 데 최소최대 정리를 쓴다. $x\notin S$ 에서 $\lambda=x-\pi(x)$ 라 하면 $S$ 가 볼록이므로 $S\subset\lbrace y:\lambda\cdot y\le\lambda\cdot\pi(x)\rbrace$ 이다. 보수가 $\lambda\cdot u(p,q)$ 인 행렬 게임에 최소최대 정리를 쓰면 다음이 나온다.

$$
\min_{p}\max_{q}\lambda\cdot u(p,q)=\max_{q}\min_{p}\lambda\cdot u(p,q)\le\lambda\cdot\pi(x)
$$

부등호는 각 $q$ 에 대해 $u(p_q,q)\in S$ 인 $p_q$ 를 넣어 얻는다. 왼쪽 최소를 주는 $p$ 가 조건의 $p$ 다. 거꾸로 2 가 어떤 $q$ 에서 실패하면 상대는 매 회 $q$ 를 독립으로 쓴다. 그러면 $\bar u_T$ 와 $u(\bar p_T,q)$ 의 차이가 $0$ 으로 가고($\bar p_T$ 는 $p_t$ 의 평균), $u(\cdot,q)$ 의 값들은 $S$ 와 떨어진 콤팩트 볼록집합을 이루므로 $S$ 는 배제 가능하다.

직관 절의 단추 게임에서 2 는 상대가 단추에 거는 확률 $q$ 를 미리 알면 $q_j$ 가 큰 쪽 단추를 늘 누르는 것이다. 그때 $u(p,q)$ 의 $k$ 번째 성분은 $q_k-\max_jq_j\le 0$ 이다. 정리는 $q$ 를 모르고도 같은 결과를 얻는다는 것이다.

## 한 차원

$d=1$ 이고 $S=\lbrack v,\infty)$ 이면 2 는 "모든 $q$ 에 대해 $u(p,q)\ge v$ 인 $p$ 가 있다" 이고, 게임의 값이 $v$ 이상이라는 것과 동치다. 그래서 반직선이 접근 가능한 것은 $v$ 가 값 이하일 때뿐이다. von Neumann 최소최대 정리 문서의 행렬 게임은 값이 $1/5$ 라서 $\lbrack 1/5,\infty)$ 는 접근 가능하고 $\lbrack 0.3,\infty)$ 는 배제 가능하다.

## 볼록이 아닌 집합

Blackwell 정리는 볼록이 아닌 닫힌 집합에서도 성립하지만, 동치 2 는 볼록이 아니면 접근 가능성을 판정하지 못한다. 볼록이 아닌 집합 가운데에는 접근 가능하지도 배제 가능하지도 않은 것이 있다[^1].

# 활용

- 후회 최소화. 행동이 $m$ 개인 [반복 게임](repeated-games.md)에서 각 행동만 썼을 때의 이득과 실제 이득의 차이를 성분으로 둔 벡터를 보수로 놓으면, 외부 후회(external regret)가 $o(T)$ 라는 것은 음의 사분면 $\lbrace x\le 0\rbrace\subset\mathbb R^m$ 에 접근하는 것이다. 직관 절의 전략을 $m$ 개 행동으로 넓힌 것이 Hart–Mas-Colell 의 [후회 맞추기](regret-matching.md)(regret matching)이고, 평균 후회가 $O(\sqrt{m/T})$ 로 줄어든다[^2]. [곱셈 가중치 절차](multiplicative-weights.md)와 같은 일을 하는 다른 절차다.
- [상관균형](correlated-equilibrium.md). 행동 $a$ 를 고른 회에만 $b$ 로 바꾸었을 때의 차이를 성분으로 둔 $m(m-1)$ 차원 벡터의 사분면에 접근하면 내부 후회(internal regret)가 $o(T)$ 가 되고, 모든 참가자가 그렇게 하면 경험적 결합분포가 상관균형 집합으로 간다[^2].
- [보정된 예보](calibrated-forecasting.md). 날마다 비 올 확률을 예보할 때, 예보값마다 실제로 비가 온 비율이 그 예보값에 가까워지게 하는 예보 규칙이 존재한다는 Foster–Vohra 정리가 접근 가능성으로 증명된다[^3].
- [온라인 볼록 최적화](online-convex-optimization.md). 후회가 작은 온라인 볼록 최적화 절차에서 접근 가능성 전략을 만들 수 있고 그 반대도 된다[^4]. 접근 가능성 전략의 방향 $x-\pi(x)$ 를 온라인 절차가 고르는 점으로 바꿔 놓는 것이 그 변환이다.
- [반사실적 후회 최소화](counterfactual-regret-minimization.md)(counterfactual regret minimization, CFR). 포커처럼 상대의 패를 모르는 순차 게임에서 정보집합마다 후회 맞추기를 돌려 두 사람 영합 게임의 근사 균형을 계산한다[^5].

[^1]: D. Blackwell, "An analog of the minimax theorem for vector payoffs", Pacific Journal of Mathematics 6 (1956), 1–8, https://doi.org/10.2140/pjm.1956.6.1
[^2]: S. Hart, A. Mas-Colell, "A simple adaptive procedure leading to correlated equilibrium", Econometrica 68 (2000), 1127–1150, https://doi.org/10.1111/1468-0262.00153
[^3]: D. P. Foster, "A proof of calibration via Blackwell's approachability theorem", Games and Economic Behavior 29 (1999), 73–78
[^4]: J. Abernethy, P. L. Bartlett, E. Hazan, "Blackwell approachability and no-regret learning are equivalent", Proceedings of the 24th Annual Conference on Learning Theory, Proceedings of Machine Learning Research 19 (2011), 27–46
[^5]: M. Zinkevich, M. Johanson, M. Bowling, C. Piccione, "Regret minimization in games with incomplete information", Advances in Neural Information Processing Systems 20 (2007), 1729–1736

# 연관 문서

## 선수지식

- [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)

## 더 알아보기

- [후회 맞추기](regret-matching.md)
- [보정된 예보](calibrated-forecasting.md)

#optimization #probability #machine_learning
