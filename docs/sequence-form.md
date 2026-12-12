# 열 형식

# 개요

**열 형식(sequence form)** 은 차례로 수를 두는 게임의 전략을, 참가자가 자기 수의 열마다 그 열을 밟을 확률을 적은 벡터로 나타내는 방법이다. 정보집합이 $n$ 개이고 각각 행동이 둘인 참가자의 순수전략은 $2^n$ 개라서, 게임을 표로 바꾸면 표의 크기가 게임 나무보다 지수적으로 크다. 열 형식은 전략을 나무의 크기에 비례하는 일차 제약으로 적고, 두 사람 영합 게임의 균형을 나무 크기의 선형계획 하나로 구한다.

# 직관

[반사실적 후회 최소화](counterfactual-regret-minimization.md) 문서의 작은 포커를 쓴다. 참가자 1 은 높은 패와 낮은 패의 두 자리에서 각각 확인과 베팅 가운데 하나를 고르므로, 순수전략은 $2\times 2=4$ 개다. 참가자 2 는 베팅을 본 한 자리에서 따라가기와 접기를 고른다.

참가자 1 의 혼합전략을 네 순수전략 위의 확률로 적는 대신, "높은 패에서 베팅" 같은 수가 일어날 확률만 적는다. 높은 패에서 확인할 확률과 베팅할 확률의 합은 $1$ 이고, 낮은 패에서도 그렇다. 수가 네 개, 제약이 두 개다.

자리가 $n$ 개로 늘어도 수는 $2n$ 개, 제약은 $n$ 개로 는다. 순수전략의 수 $2^n$ 과 달리 나무의 크기에 비례한다. 결과마다 그 결과에 이르는 두 참가자의 수의 확률을 곱하면 결과의 확률이 되므로, 기대 이득은 두 확률 벡터의 쌍선형식이다.

# 정의

## 열

완전 기억(perfect recall), 곧 참가자가 자기가 앞서 둔 수와 그때 안 것을 잊지 않는다는 가정을 둔 유한 차례 게임에서, 참가자 $i$ 의 **열(sequence)** 은 시작부터 어떤 마디까지 $i$ 가 둔 행동을 차례로 늘어놓은 것이다. 빈 열을 $\varnothing$ 으로 쓴다. 완전 기억이면 정보집합 $I$ 의 모든 마디에서 $i$ 의 열이 같고, 이 열을 $\sigma_I$ 라 한다. $I$ 에서 행동 $a$ 를 두어 늘린 열을 $\sigma_Ia$ 로 쓴다.

직관 절의 참가자 1 의 열은 $\varnothing$, 높은 패의 확인과 베팅, 낮은 패의 확인과 베팅의 다섯 개다. 참가자 2 의 열은 $\varnothing$, 따라가기, 접기의 세 개다.

## 실현 계획

참가자 $i$ 의 열에 음이 아닌 수를 주는 함수 $r_i$ 가 다음을 만족하면 **실현 계획(realization plan)** 이라 한다.

$$
r_i(\varnothing)=1,\qquad\sum_{a\in A(I)}r_i(\sigma_Ia)=r_i(\sigma_I)\quad(I\text{ 는 }i\text{ 의 정보집합})
$$

이 제약을 행렬로 $E r_i=e$, $r_i\ge 0$ 으로 쓴다. 행은 빈 열의 제약과 정보집합마다의 제약이다. [부분게임 완전 균형](subgame-perfect-equilibrium.md) 문서의 행동전략 $\beta_i$ 가 주어지면 $r_i(\sigma)$ 를 $\sigma$ 의 행동들의 확률의 곱으로 두어 실현 계획을 얻는다. 거꾸로 $r_i(\sigma_I)\gt 0$ 이면 $\beta_i(I)(a)=r_i(\sigma_Ia)/r_i(\sigma_I)$ 로 행동전략을 되찾는다.

직관 절의 참가자 1 이 높은 패에서 늘 베팅하고 낮은 패에서 확률 $1/3$ 로 베팅하면, 실현 계획은 높은 패의 확인 $0$, 베팅 $1$, 낮은 패의 확인 $2/3$, 베팅 $1/3$ 이다.

## 열 형식의 이득

끝 마디 $z$ 에 이르는 참가자 1, 2 의 열을 $\sigma_1(z)$, $\sigma_2(z)$, 우연의 수의 확률의 곱을 $c(z)$ 라 하면, 기대 이득은 다음과 같다.

$$
u_i(r_1,r_2)=\sum_zc(z)\thinspace u_i(z)\thinspace r_1(\sigma_1(z))\thinspace r_2(\sigma_2(z))=r_1^{\mathsf T}A_ir_2
$$

행렬 $A_i$ 의 성분은 두 열의 쌍마다 그 쌍으로 끝나는 끝 마디들의 $c(z)u_i(z)$ 의 합이고, $0$ 이 아닌 성분은 끝 마디 수 이하다.

# 성질

## 영합 게임의 선형계획

정리(Koller–Megiddo–von Stengel, von Stengel)[^1][^2]. 두 사람 영합 게임에서 $A=A_1=-A_2$ 이고 참가자 2 의 제약이 $Fr_2=f$, $r_2\ge 0$ 이면, 참가자 1 의 균형 실현 계획은 다음 [선형계획법](linear-programming.md) 문제의 해다.

$$
\max_{r_1,v}\thinspace f^{\mathsf T}v\quad\text{subject to}\quad Er_1=e,\quad r_1\ge 0,\quad F^{\mathsf T}v\le A^{\mathsf T}r_1
$$

증명의 요지. $r_1$ 을 고정하면 참가자 2 의 최선 응답은 $Fr_2=f$, $r_2\ge 0$ 에서 $r_1^{\mathsf T}Ar_2$ 를 최소로 하는 선형계획이다. 이 문제의 쌍대 문제가 $F^{\mathsf T}v\le A^{\mathsf T}r_1$ 에서 $f^{\mathsf T}v$ 를 최대로 하는 것이고, 강쌍대성으로 두 값이 같다. 참가자 1 은 이 값을 $r_1$ 에 대해 최대로 하므로 두 최대화를 합친다. 최적값은 [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)의 게임 값이다.

변수와 제약의 수는 두 참가자의 열과 정보집합의 수이므로 나무의 크기에 비례한다. 그래서 완전 기억 두 사람 영합 게임의 균형은 나무 크기의 다항식 시간에 구해진다.

직관 절의 게임에서 이 선형계획의 최적값은 $1/3$ 이고, 해는 위의 실현 계획과 참가자 2 의 따라가기 $2/3$, 접기 $1/3$ 이다.

## 일반합 게임

두 사람 일반합 게임의 균형은 열 형식에서 선형 상보성 문제(linear complementarity problem)가 되고, Lemke 의 피벗 알고리즘으로 하나를 구한다[^1]. 정규형으로 바꾸어 [Lemke–Howson 알고리즘](lemke-howson.md)을 쓰는 것보다 문제의 크기가 지수적으로 작다.

## 완전 기억 가정

완전 기억이 없으면 한 정보집합의 마디들에서 참가자의 열이 달라 $\sigma_I$ 가 정해지지 않는다. 이때 행동전략과 실현 계획의 대응이 깨지고, 균형을 구하는 문제는 NP 난해(NP-hard, nondeterministic polynomial time hard)다[^3].

# 활용

- 포커와 불완전 정보 게임. 작은 포커 게임의 균형은 열 형식 선형계획으로 정확히 구한다. 큰 게임에서는 같은 실현 계획들의 다면체 위에서 [초과 간격 기법](excessive-gap-technique.md) 같은 1차 최적화 방법이나 반사실적 후회 최소화를 돌린다.
- 보안 게임과 협상. 차례로 정보를 주고받는 두 사람 영합 모형을 표로 바꾸지 않고 나무 크기의 선형계획으로 푼다.
- 균형 정제. [떨리는 손 완전 균형](trembling-hand-perfect-equilibrium.md)과 순차 균형도 열 형식의 제약에 작은 섭동을 더한 선형계획으로 계산할 수 있다.

[^1]: D. Koller, N. Megiddo, B. von Stengel, "Efficient computation of equilibria for extensive two-person games", Games and Economic Behavior 14 (1996), 247–259, https://doi.org/10.1006/game.1996.0051
[^2]: B. von Stengel, "Efficient computation of behavior strategies", Games and Economic Behavior 14 (1996), 220–246, https://doi.org/10.1006/game.1996.0050
[^3]: D. Koller, N. Megiddo, "The complexity of two-person zero-sum games in extensive form", Games and Economic Behavior 4 (1992), 528–552

# 연관 문서

## 선수지식

- [부분게임 완전 균형](subgame-perfect-equilibrium.md)

## 더 알아보기

- [초과 간격 기법](excessive-gap-technique.md)

#optimization #algorithms #complexity
