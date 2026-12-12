# Nash 균형

# 개요

**Nash 균형(Nash equilibrium)** 은 여럿이 동시에 전략을 고르는 게임에서, 어느 참가자도 혼자 전략을 바꿔서는 자기 이득을 늘릴 수 없는 전략의 조합이다. 두 사람이 동시에 동전의 앞뒤를 내고 둘이 같으면 A 가, 다르면 B 가 $1$ 을 받는 게임에서는 어느 조합이든 한 사람이 바꾸면 이득이 늘어 안정한 조합이 없다. 전략을 확률로 섞는 것을 허용하면 둘 다 앞뒤를 반씩 내는 조합이 안정하고, 유한 게임에는 이런 균형이 [Kakutani 고정점 정리](kakutani-fixed-point.md)에 따라 언제나 존재한다.

# 직관

두 사람이 동전 맞추기를 한다. 각자 앞뒤 가운데 하나를 동시에 내고, 둘이 같으면 A 가 B 에게서 $1$ 을 받고 다르면 B 가 A 에게서 $1$ 을 받는다. 어느 선택 조합이 안정한지 묻는다.

네 조합을 모두 따진다. 둘이 앞을 냈으면 B 가 뒤로 바꿔 $-1$ 에서 $1$ 로 올린다. A 가 앞, B 가 뒤이면 A 가 뒤로 바꿔 올린다.

나머지 둘도 같다. 네 조합 전부 한쪽이 혼자 바꿔 이득을 올릴 수 있으므로 안정한 조합이 없다.

상대의 선택을 알면 거기에 맞춰 바꿀 수 있었으므로, 선택을 확률로 정한다. A 가 앞을 확률 $p$ 로 낸다고 하자. B 가 앞을 내면 B 의 이득은 $-p+(1-p)=1-2p$ 이고 뒤를 내면 $p-(1-p)=2p-1$ 이다. $p=1/2$ 에서 두 값이 모두 $0$ 이라 B 는 무엇을 내도 이득이 같다.

같은 계산으로 B 가 앞을 확률 $1/2$ 로 내면 A 도 무엇을 내도 이득이 $0$ 이다. 둘이 모두 절반씩 섞으면 어느 쪽도 혼자 바꿔서 이득을 올릴 수 없다. 확률로 섞은 선택을 혼합전략, 아무도 혼자 바꿔 이득을 올릴 수 없는 조합을 Nash 균형이라 한다.

# 정의

## 전략형 게임

유한 **전략형 게임(strategic-form game)** 은 삼중 $(N,(S_i)\_{i\in N},(u_i)\_{i\in N})$ 이다.

- $N=\lbrace 1,\dots,n\rbrace$ 은 참가자의 집합
- $S_i$ 는 참가자 $i$ 의 유한한 **순수전략(pure strategy)** 집합
- $u_i:S\to\mathbb R$ 은 이득함수(payoff function)이고 $S=S_1\times\cdots\times S_n$

직관 절의 동전 맞추기는 $N=\lbrace A,B\rbrace$, $S_A=S_B=\lbrace\text{앞},\text{뒤}\rbrace$ 이고, 두 선택이 같으면 $u_A=1$, $u_B=-1$, 다르면 $u_A=-1$, $u_B=1$ 인 게임이다.

## 혼합전략

참가자 $i$ 의 **혼합전략(mixed strategy)** 은 $S_i$ 위의 확률분포이고, 그 전체는 단체(simplex) $\Delta(S_i)$ 를 이룬다. $S_i$ 의 원소가 $m$ 개이면 $\Delta(S_i)$ 는 합이 $1$ 인 음이 아닌 $m$ 개 수의 묶음 전체다. 혼합전략 조합 $x=(x_1,\dots,x_n)\in K=\prod\_{i}\Delta(S_i)$ 에서 참가자들이 서로 독립으로 뽑는다고 보면 기대이득은 다음과 같다.

$$
U_i(x)=\sum\_{s\in S}u_i(s)\prod\_{j=1}^{n}x_j(s_j)
$$

$x\_{-i}$ 는 $x$ 에서 $i$ 번째 성분을 뺀 것이고 $(y_i,x\_{-i})$ 는 $i$ 의 전략만 $y_i$ 로 바꾼 조합이다. 동전 맞추기에서 A 가 앞을 확률 $p$ 로 내면 $x_A=(p,1-p)$ 이고, B 가 앞을 낼 때 $U_B=1-2p$, 뒤를 낼 때 $U_B=2p-1$ 이다.

## 최적반응과 Nash 균형

참가자 $i$ 의 **최적반응(best response)** 집합은 상대의 전략이 $x\_{-i}$ 일 때 기대이득을 최대로 하는 혼합전략의 집합이다.

$$
B_i(x\_{-i})=\lbrace y_i\in\Delta(S_i):U_i(y_i,x\_{-i})\ge U_i(z_i,x\_{-i})\thinspace\text{ for all }z_i\in\Delta(S_i)\rbrace
$$

동전 맞추기에서 $p\lt 1/2$ 이면 B 의 최적반응은 앞만 내는 전략이고, $p\gt 1/2$ 이면 뒤만 내는 전략이며, $p=1/2$ 이면 $\Delta(S_B)$ 전체다.

$x^\ast\in K$ 가 Nash 균형이라는 것은 모든 $i\in N$ 에 대해 $x_i^\ast\in B_i(x^\ast\_{-i})$ 라는 뜻이다. 모든 $x_i^\ast$ 가 한 순수전략에 질량을 모으면 **순수전략 균형(pure strategy equilibrium)** 이라 한다. 동전 맞추기에서는 두 참가자가 모두 $(1/2,1/2)$ 를 쓰는 조합이 Nash 균형이고, 순수전략 균형은 없다.

# 성질

## Nash 정리

정리(Nash, 1951). 유한 전략형 게임에는 혼합전략 Nash 균형이 적어도 하나 존재한다[^1].

증명의 요지는 대응 $F(x)=\prod\_{i}B_i(x\_{-i})$ 에 [Kakutani 고정점 정리](kakutani-fixed-point.md)를 적용하는 것이다. $K$ 는 단체의 곱이므로 콤팩트 볼록집합이다. $U_i(x)$ 가 $x_i$ 에 대해 아핀이므로 $B_i(x\_{-i})$ 는 선형 목적함수의 최대점 집합이고, 비어 있지 않은 볼록집합이다.

$U_i$ 가 연속이므로 $F$ 의 그래프가 닫혀 있다. 고정점 $x^\ast\in F(x^\ast)$ 가 균형의 정의를 그대로 만족한다.

## 지지집합의 무차별

정리. $x^\ast$ 가 Nash 균형이면 각 $i$ 에 대해 지지집합(support), 곧 $x_i^\ast(s)\gt 0$ 인 모든 $s\in S_i$ 의 집합에서 $U_i(s,x^\ast\_{-i})$ 가 같은 값을 갖고 그 값이 $U_i(x^\ast)$ 다. $x_i^\ast(s)=0$ 인 $s$ 에서는 그 값 이하다.

증명의 요지는 $U_i(x_i,x^\ast\_{-i})$ 가 순수전략 이득 $U_i(s,x^\ast\_{-i})$ 의 $x_i$ 가중 평균이라는 것이다. 평균이 최대가 되려면 양의 가중치를 받는 항이 모두 최댓값이어야 한다.

이 조건이 균형 계산의 방법을 준다. 각 참가자의 지지집합을 정해 놓고 무차별 등식과 확률의 합 조건을 연립일차방정식으로 풀어 해가 단체 안에 드는지 본다. 동전 맞추기에서 두 전략이 모두 지지집합에 들면 $1-2p=2p-1$ 에서 $p=1/2$ 이 나온다.

## 영합 게임의 minimax 값

두 참가자 게임에서 $u_1=-u_2$ 이면 **영합 게임(zero-sum game)** 이라 하고, 이득을 [행렬](matrices.md) $A$ 로 적어 $U_1(x,y)=x^\top Ay$ 로 쓴다.

정리([von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)). 영합 게임에서 다음이 성립하고 그 값이 모든 Nash 균형의 이득이다.

$$
\max\_{x\in\Delta(S_1)}\min\_{y\in\Delta(S_2)}x^\top Ay=\min\_{y\in\Delta(S_2)}\max\_{x\in\Delta(S_1)}x^\top Ay
$$

균형 $(x^\ast,y^\ast)$ 에서 $x^\ast$ 가 $y^\ast$ 에 대한 최적반응이고 그 역도 성립하므로 좌변과 우변이 모두 $x^{\ast\top}Ay^\ast$ 와 같다. 각 변은 [선형계획법](linear-programming.md) 문제의 값이고 두 문제가 서로 쌍대이므로 쌍대성 정리로도 같은 결론이 나온다.

## 균형 계산의 복잡도

정리(Daskalakis–Goldberg–Papadimitriou, Chen–Deng). 두 참가자 유한 게임에서 Nash 균형 하나를 찾는 문제는 PPAD(polynomial parity argument, directed) 완전이다[^2].

PPAD 는 고정점 정리처럼 해의 존재가 보장된 탐색 문제들의 모임이다. 이 모임의 문제는 [NP(nondeterministic polynomial time)-완전](np-completeness.md) 문제와 달리 해가 언제나 있으므로 판정 문제가 자명하고, 어려움은 해를 내놓는 데 있다. [Lemke–Howson 알고리즘](lemke-howson.md)은 두 참가자 게임의 균형을 지지집합을 바꿔 가며 찾지만 최악의 경우 지수 시간이 걸린다.

$\varepsilon$ 오차를 허용한 근사 균형도 상수 $\varepsilon$ 에서 PPAD-난해다. 두 참가자 영합 게임은 선형계획법으로 다항 시간에 풀린다.

## 균형의 비효율

죄수의 딜레마(prisoner's dilemma). 두 참가자가 협력과 배신 가운데 하나를 고르고 이득이 아래와 같다. 배신 조합이 유일한 Nash 균형이지만 협력 조합이 두 참가자 모두에게 더 큰 이득을 준다.

| u₁,u₂ | 협력 | 배신 |
| --- | --- | --- |
| 협력 | $3,3$ | $0,5$ |
| 배신 | $5,0$ | $1,1$ |

균형의 사회적 비용을 최적의 사회적 비용으로 나눈 값의 최댓값을 [가격 무정부](price-of-anarchy.md)라 한다. 아핀 지연 함수를 둔 이기적 경로배정(selfish routing)에서 이 값이 $4/3$ 이다.

# 활용

- 경제의 일반균형(general equilibrium). 가격 단체 위에서 초과수요 대응에 같은 고정점 논증을 적용하면 모든 시장이 청산되는 가격이 존재한다.
- 경매 설계. 입찰자의 전략 집합과 이득을 게임으로 적고 균형에서의 수익과 배분을 계산한다. 진실 신고가 균형이 되도록 규칙을 정하는 것이 설계의 목표다.
- 영합 게임의 학습. 두 참가자가 각자 [후회 최소화](correlated-equilibrium.md) 절차를 돌리면 평균 전략이 minimax 값으로 간다. 생성적 적대 신경망(generative adversarial network)의 목적함수가 같은 꼴의 minimax 문제다.
- 진화 동역학. 전략의 비율이 이득에 비례해 바뀌는 [복제자 방정식](replicator-equation.md)의 고정점이 Nash 균형을 포함한다.
- 혼잡 게임(congestion game). 도로망이나 통신망에서 각 이용자가 최단 경로를 고를 때의 균형 흐름과 전체 지연의 최솟값을 가격 무정부로 견준다.

[^1]: J. Nash, "Non-cooperative games", Annals of Mathematics 54 (1951), https://doi.org/10.2307/1969529
[^2]: X. Chen, X. Deng, S. Teng, "Settling the complexity of computing two-player Nash equilibria", Journal of the ACM 56 (2009), https://doi.org/10.1145/1516512.1516516

# 연관 문서

## 선수지식

- [Kakutani 고정점 정리](kakutani-fixed-point.md)

## 더 알아보기

### 다른 균형 개념과 동역학

- [부분게임 완전 균형](subgame-perfect-equilibrium.md)
- [Bayes 게임](bayesian-games.md)
- [상관균형](correlated-equilibrium.md)
- [복제자 방정식](replicator-equation.md)
- [가상 플레이](fictitious-play.md)
- [잠재 게임](potential-games.md)
- [평균장 게임](mean-field-games.md)

### 계산과 분석

- [Lemke–Howson 알고리즘](lemke-howson.md)
- [가격 무정부](price-of-anarchy.md)
- [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)
- [Vickrey 경매](vickrey-auction.md)
- [Cournot 경쟁](cournot-competition.md)
- [Bala–Goyal 망 형성 모형](bala-goyal-model.md)

#optimization #probability #complexity
