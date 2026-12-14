# 후회 맞추기

# 개요

**후회 맞추기(regret matching)** 는 같은 선택을 되풀이할 때, 지금까지 "그 행동만 했더라면" 하고 아쉬운 만큼에 비례하는 확률로 다음 행동을 고르는 규칙이다. 가위바위보를 되풀이하는데 상대가 늘 바위를 낸다면, 가위를 낸 회차마다 보를 냈더라면 하는 아쉬움이 쌓인다. 후회 맞추기는 그 아쉬움을 그대로 확률로 바꾸어, 상대가 어떻게 내든 회차당 아쉬움이 $0$ 으로 줄어들게 한다.

# 직관

이기면 $1$, 비기면 $0$, 지면 $-1$ 을 받는 가위바위보를 되풀이한다. 매 회차가 끝나면 행동마다 "이번에 그것을 냈더라면 받았을 것" 에서 "실제로 받은 것" 을 뺀 값을 그 행동의 아쉬움에 더한다. 상대는 늘 바위를 낸다.

첫 회에는 쌓인 것이 없으니 셋을 같은 확률로 고르고, 가위를 내서 $-1$ 을 받았다고 하자. 바위였다면 $0$, 보였다면 $1$ 이므로 아쉬움은 바위 $1$, 보 $2$, 가위 $0$ 이다. 둘째 회에는 아쉬움에 비례해 바위를 $1/3$, 보를 $2/3$ 로 고른다.

둘째 회에 보를 내서 $1$ 을 받았다고 하자. 바위였다면 $0$, 가위였다면 $-1$ 이므로 아쉬움에 $-1$, $0$, $-2$ 가 더해져 바위 $0$, 보 $2$, 가위 $-2$ 가 된다. 양수인 것은 보뿐이라 셋째 회부터는 보만 낸다. 보를 내는 회차마다 바위와 가위의 아쉬움은 줄고 보의 아쉬움은 $2$ 에 머문다. 늘 보를 낸 경우보다 덜 받은 양이 $2$ 에서 더 늘지 않는다.

상대가 내 규칙을 알고 매 회 나를 골탕먹이려 해도 결과는 같다. 아쉬움을 행동마다 한 성분으로 둔 벡터가 "모든 성분이 $0$ 이하" 인 영역으로 다가가게 하는 문제로 보면, 양수인 성분에 비례해 고르는 것이 [Blackwell 접근 가능성 정리](blackwell-approachability.md)가 주는 전략이다.

# 정의

## 외부 후회

유한 행동집합 $A=\lbrace 1,\dots,m\rbrace$ 에서 회 $t$ 마다 행동 $a_t$ 를 고르고, 상대의 행동 $b_t$ 가 정하는 보수 $u(\cdot,b_t)\in\lbrack 0,1\rbrack$ 을 받는다. 행동 $k$ 의 **누적 후회(cumulative regret)** 는 다음이다.

$$
R_T(k)=\sum_{t=1}^T\bigl(u(k,b_t)-u(a_t,b_t)\bigr)
$$

$\max_kR_T(k)$ 를 **외부 후회(external regret)** 라 한다. 고정된 한 행동만 썼을 때 가장 많이 받았을 양과 실제로 받은 양의 차이다. 직관 절의 셋째 회 뒤 누적 후회는 바위 $-1$, 보 $2$, 가위 $-4$ 이고 외부 후회는 $2$ 다.

## 후회 맞추기 규칙

$R_t(k)^{+}=\max(R_t(k),0)$ 이라 하자. **후회 맞추기** 는 회 $t+1$ 에 행동 $k$ 를 다음 확률로 고르는 규칙이다.

$$
p_{t+1}(k)=\frac{R_t(k)^{+}}{\sum_{l}R_t(l)^{+}}
$$

분모가 $0$ 이면 아무 분포나 쓴다. 직관 절의 둘째 회가 $R_1=(1,2,0)$ 에서 $p_2=(1/3,2/3,0)$ 이다.

## 내부 후회

행동 $a$ 를 고른 회차에만 $b$ 로 바꾸었을 때의 차이를 다음과 같이 둔다.

$$
R_T(a,b)=\sum_{t\le T,\ a_t=a}\bigl(u(b,b_t)-u(a,b_t)\bigr)
$$

$\max_{a\ne b}R_T(a,b)$ 를 **내부 후회(internal regret)** 라 한다. 직관 절에서 셋째 회까지 가위를 낸 회차는 첫 회뿐이므로, $a$ 가 가위이고 $b$ 가 보일 때 $R_3(a,b)=2$ 다.

**Hart–Mas-Colell 절차(Hart–Mas-Colell procedure)** 는 내부 후회에 쓰는 후회 맞추기다. 회 $t$ 의 행동이 $a$ 이면 회 $t+1$ 에는 $b\ne a$ 로 확률 $R_t(a,b)^{+}/(\mu t)$ 로 바꾸고, 나머지 확률로 $a$ 에 머문다. $\mu$ 는 바꾸는 확률의 합이 $1$ 을 넘지 않을 만큼 큰 상수다[^1].

# 성질

## 외부 후회의 상한

정리. 후회 맞추기를 쓰면 상대가 어떤 행동열을 고르든 다음이 성립한다.

$$
\mathbb E\Bigl\lbrack\max_kR_T(k)\Bigr\rbrack\le\sqrt{(m-1)T}
$$

증명의 요지. $D_t=\sum_k(R_t(k)^{+})^2$ 이라 하고 회 $t+1$ 의 후회 증분을 $r_k$ 라 하면 다음이 나온다.

$$
\begin{aligned}
r_k&=u(k,b_{t+1})-u(a_{t+1},b_{t+1})\cr
D_{t+1}&\le D_t+2\sum_kR_t(k)^{+}r_k+\sum_kr_k^2
\end{aligned}
$$

$a_{t+1}$ 을 $p_{t+1}$ 로 뽑으면 $r_k$ 의 기댓값은 행동 $k$ 의 보수에서 $p_{t+1}$ 로 평균한 보수를 뺀 것이다. $p_{t+1}$ 이 $R_t^{+}$ 에 비례하므로 가운데 합의 기댓값이 $0$ 이다. $r$ 의 성분은 $\lbrack -1,1\rbrack$ 에 있고 실제로 고른 행동 $a_{t+1}$ 의 성분은 $0$ 이라 마지막 합은 $m-1$ 이하다. 그래서 $\mathbb E D_T\le(m-1)T$ 이고, $\max_kR_T(k)\le\sqrt{D_T}$ 에 [Jensen 부등식](jensen-inequality.md)을 쓰면 상한이 나온다.

회차당 외부 후회는 $\sqrt{(m-1)/T}$ 이하로 $0$ 으로 간다. 걸음 크기 같은 매개변수가 없다. 행동 수에 대한 의존은 $\sqrt m$ 으로, [곱셈 가중치 절차](multiplicative-weights.md)의 $\sqrt{\log m}$ 보다 나쁘다.

## 상관균형에 수렴

정리(Hart–Mas-Colell)[^1]. 유한 게임의 모든 참가자가 Hart–Mas-Colell 절차를 쓰면, 회 $T$ 까지 나온 행동 조합의 경험적 분포가 [상관균형](correlated-equilibrium.md) 집합으로 거의 확실히 다가간다.

증명의 요지. 경험적 분포 $z_T$ 에서 참가자 $i$ 의 상관균형 부등식의 좌변은 $R_T^i(a,b)/T$ 와 같다. 그래서 모든 참가자의 내부 후회가 $o(T)$ 이면 $z_T$ 와 상관균형 집합의 거리가 $0$ 으로 간다. 각 참가자에게 이것은 $a\ne b$ 인 쌍마다 $R_T(a,b)$ 를 한 성분으로 둔 $m(m-1)$ 차원 벡터를 음의 사분면에 접근시키는 문제이고, 절차가 Blackwell 조건을 근사적으로 만족한다는 것을 보인다.

Blackwell 조건을 정확히 만족하는 혼합전략 $p$ 는 모든 $b$ 에서 다음 식을 푼다.

$$
p(b)\sum_{c}R(b,c)^{+}=\sum_{a}p(a)R(a,b)^{+}
$$

이 $p$ 는 $R(a,b)^{+}$ 를 전이율로 둔 [Markov 연쇄](markov-chains.md)의 정상분포다. Hart–Mas-Colell 절차는 이 정상분포를 계산하는 대신 지난 행동에서 한 걸음 옮겨 같은 결과를 얻는다.

## 후회 맞추기+

누적 후회를 매 회 $0$ 아래로 내려가지 않게 자른 $Q_t(k)=\max\bigl(Q_{t-1}(k)+r_k,0\bigr)$ 에 비례해 고르는 판본을 **후회 맞추기+(regret matching+)** 라 한다[^2]. 외부 후회의 상한은 후회 맞추기와 같은 $O(\sqrt{mT})$ 다.

직관 절에서 바위와 가위의 아쉬움은 음수로 깊이 쌓인다. 상대가 바꾸어도 그 행동으로 돌아오려면 음수가 다시 양수가 될 만큼 기다려야 하는데, 자르면 그 기다림이 없다.

# 활용

- [반사실적 후회 최소화](counterfactual-regret-minimization.md)(counterfactual regret minimization, CFR). 순차 게임의 정보집합마다 후회 맞추기를 돌리고 반사실적 후회를 더하면 전체 후회가 정보집합별 후회의 합으로 묶여, 두 사람 영합 게임의 평균 전략이 근사 균형으로 간다. Bowling 등은 후회 맞추기+를 쓴 CFR+ 로 두 사람 고정 베팅 텍사스 홀덤의 근사 균형을 계산했다[^3].
- 상관균형의 분산 계산. 참가자들이 서로의 보수를 모르고 자기 보수만 보면서 Hart–Mas-Colell 절차를 돌리면 상관균형이 나온다. [선형계획법](linear-programming.md)으로 푸는 것과 달리 행동 조합 전체의 표를 만들지 않는다.
- [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md). 영합 게임에서 두 참가자가 후회 맞추기를 쓰면 평균 전략의 쌍이 $O(\sqrt{m/T})$ 근사 안장점이다.

[^1]: S. Hart, A. Mas-Colell, "A simple adaptive procedure leading to correlated equilibrium", Econometrica 68 (2000), 1127–1150, https://doi.org/10.1111/1468-0262.00153
[^2]: O. Tammelin, "Solving large imperfect information games using CFR+", arXiv:1407.5042 (2014)
[^3]: M. Bowling, N. Burch, M. Johanson, O. Tammelin, "Heads-up limit hold'em poker is solved", Science 347 (2015), 145–149, https://doi.org/10.1126/science.1259433

# 연관 문서

## 선수지식

- [Blackwell 접근 가능성 정리](blackwell-approachability.md)
- [상관균형](correlated-equilibrium.md)

## 더 알아보기

- [반사실적 후회 최소화](counterfactual-regret-minimization.md)

#optimization #machine_learning #probability
