# 교환 후회

# 개요

**교환 후회(swap regret)** 는 반복해서 행동을 고른 기록을 돌아보며 "X 를 고른 회차마다 대신 Y 를 골랐더라면" 하는 바꾸기를 행동마다 따로 정해 얻었을 이득 가운데 가장 큰 것이다. 가위바위보에서 상대가 매번 나와 같은 것을 내서 모두 비겼다면, 늘 바위만 낸 경우와 견주어 아쉬울 것이 없지만, "바위 대신 보, 보 대신 가위, 가위 대신 바위" 로 바꾸었다면 매번 이겼다. 교환 후회를 회차 수보다 느리게 늘리는 절차는 이런 아쉬움까지 없애고, 모든 참가자가 그런 절차를 쓰면 행동의 기록이 [상관균형](correlated-equilibrium.md)으로 간다.

# 직관

가위바위보를 세 번 했다. 나는 바위, 보, 가위를 차례로 냈고 상대도 같은 것을 내서 세 번 다 비겼다. 받은 점수의 합은 $0$ 이다.

[곱셈 가중치 절차](multiplicative-weights.md)가 줄이는 후회는 한 행동만 끝까지 낸 경우와의 비교다. 늘 바위를 냈다면 바위, 보, 가위를 상대로 $0$, $-1$, $1$ 을 받아 합이 $0$ 이고, 늘 보나 늘 가위도 합이 $0$ 이다. 고정된 한 행동과 견준 후회는 $0$ 이다.

그런데 바위를 낸 첫 회에는 보가, 보를 낸 둘째 회에는 가위가, 가위를 낸 셋째 회에는 바위가 이겼다. 내가 낸 행동마다 바꿀 행동을 따로 정하는 규칙 "바위 대신 보, 보 대신 가위, 가위 대신 바위" 를 쓰면 세 번 다 이겨 $3$ 을 받는다. 이 차이 $3$ 이 교환 후회다.

이 기록이 무한히 되풀이되면 한 행동과 견준 후회는 $0$ 에 머물고 교환 후회는 회차 수만큼 자란다. 상대가 내 행동을 따라 한다는 규칙성이 남아 있는데, 한 행동과 견주는 후회는 그것을 잡지 못한다.

# 정의

## 교환 후회

행동집합이 $A=\lbrace 1,\dots,m\rbrace$ 이고, 회 $t$ 마다 분포 $p_t$ 를 정한 뒤 손실벡터 $\ell_t\in\lbrack 0,1\rbrack^m$ 이 공개된다. 함수 $\varphi:A\to A$ 를 **교환 함수(swap function)** 라 하고, $\varphi$ 에 대한 후회를 다음과 같이 둔다.

$$
R_T(\varphi)=\sum_{t=1}^T\sum_{a\in A}p_t(a)\bigl(\ell_t(a)-\ell_t(\varphi(a))\bigr)
$$

**교환 후회** 는 $\max_\varphi R_T(\varphi)$ 다. $\varphi$ 를 상수함수로 제한하면 [온라인 볼록 최적화](online-convex-optimization.md)의 후회, 곧 **외부 후회(external regret)** 이고, 한 행동 $a$ 만 $b$ 로 보내고 나머지는 그대로 두는 $\varphi$ 로 제한하면 **내부 후회(internal regret)** 다.

직관 절에서 손실을 $1$ 에서 받은 점수를 뺀 것의 절반으로 두면 $\lbrack 0,1\rbrack$ 에 들고 후회는 $1/2$ 배가 된다. 그 기록의 외부 후회는 $0$, 내부 후회는 $1/2$, 교환 후회는 $3/2$ 이다.

## 내부 후회와의 관계

교환 후회는 행동마다 가장 좋은 바꿀 곳을 따로 고른 것이므로 다음이 성립한다.

$$
\max_{a\ne b}R_T(a\to b)\le\max_\varphi R_T(\varphi)\le m\max_{a\ne b}R_T(a\to b)^{+}
$$

여기서 $a\to b$ 는 $a$ 만 $b$ 로 보내는 교환 함수다. 행동 수 $m$ 이 고정이면 둘 중 하나가 $o(T)$ 인 것과 다른 하나가 $o(T)$ 인 것은 동치다.

# 성질

## 상관균형과의 관계

정리. 유한 게임의 모든 참가자의 교환 후회가 $o(T)$ 이면, 회 $T$ 까지의 결합 분포 $\frac1T\sum_tp^1_t\times\dots\times p^n_t$ 와 상관균형 집합의 거리가 $0$ 으로 간다.

참가자 $i$ 가 추천 $a$ 를 받았을 때 $\varphi(a)$ 로 바꾸는 이탈은 상관균형의 정의가 막는 이탈과 같다. 결합 분포에서 그 이탈의 이득이 $R^i_T(\varphi)/T$ 이므로, 모든 $\varphi$ 에서 이것이 $0$ 이하로 가면 상관균형 조건이 극한에서 성립한다. 외부 후회만 $o(T)$ 이면 조상관균형(coarse correlated equilibrium)까지만 간다.

## Blum–Mansour 환원

정리(Blum–Mansour)[^1]. 외부 후회가 $R$ 이하인 절차가 있으면 교환 후회가 $mR$ 이하인 절차를 만들 수 있다. 곱셈 가중치 절차로 만들면 교환 후회가 $O(\sqrt{Tm\log m})$ 이다.

외부 후회 절차를 $m$ 개 복사해 둔다. 복사본 $a$ 는 "내가 $a$ 를 고를 회차에 대신 무엇을 고를지" 를 맡는다.

1. 회 $t$ 에 복사본 $a$ 가 분포 $q^a_t$ 를 내놓는다. $q^a_t$ 를 $a$ 번째 행으로 둔 확률행렬을 $Q_t$ 라 한다.
2. $p_t=p_tQ_t$ 인 분포 $p_t$, 곧 $Q_t$ 를 전이행렬로 둔 [Markov 연쇄](markov-chains.md)의 정상분포를 쓴다.
3. 손실 $\ell_t$ 가 공개되면 복사본 $a$ 에는 $p_t(a)\ell_t$ 를 손실로 준다.

증명의 요지. 2 단계 덕분에 복사본들의 손실을 더한 것이 실제 손실과 같다.

$$
\sum_ap_t(a)\langle q^a_t,\ell_t\rangle=\langle p_tQ_t,\ell_t\rangle=\langle p_t,\ell_t\rangle
$$

복사본 $a$ 의 외부 후회를 고정된 행동 $\varphi(a)$ 에 대해 쓰고 $a$ 에 걸쳐 더하면, 왼쪽은 $R_T(\varphi)$ 이고 오른쪽은 복사본들의 후회 합 $mR$ 이하다. 곱셈 가중치 절차는 손실 합 $L$ 에 대해 $O(\sqrt{L\log m})$ 후회를 주고, 복사본 $a$ 의 손실 합은 $\sum_tp_t(a)$ 이하이므로 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 합이 $O(\sqrt{Tm\log m})$ 이다.

## 후회 맞추기와의 비교

[후회 맞추기](regret-matching.md)의 Hart–Mas-Colell 절차는 내부 후회를 직접 줄여 $O(\sqrt T)$ 의 내부 후회를 준다. Blum–Mansour 환원은 아무 외부 후회 절차에서 시작할 수 있다는 점이 다르고, 2 단계의 정상분포가 Blackwell 조건을 정확히 만족하는 혼합전략과 같은 꼴이다.

# 활용

- 상관균형의 분산 계산. 모든 참가자가 Blum–Mansour 환원으로 만든 절차를 돌리면 자기 손실만 보고도 근사 상관균형에 간다. 상관균형을 [선형계획법](linear-programming.md)으로 풀 때 필요한 결합 행동 표가 없어도 된다.
- [보정된 예보](calibrated-forecasting.md). 예보값을 $\lbrack 0,1\rbrack$ 에서 고르는 행동으로, 제곱 오차를 손실로 보면 가장 좋은 교환 함수는 각 예보값을 그 값을 낸 날들의 실제 빈도로 보내는 것이다. 그래서 교환 후회가 Brier 점수 분해의 보정 항에 $T$ 를 곱한 것과 같다.
- 순차 게임. 정보집합마다 교환 후회를 줄이는 절차를 두어 광범위 형태 상관균형(extensive-form correlated equilibrium)을 근사한다.

[^1]: A. Blum, Y. Mansour, "From external to internal regret", Journal of Machine Learning Research 8 (2007), 1307–1324

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #algorithms
