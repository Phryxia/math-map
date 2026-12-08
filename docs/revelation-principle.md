# 계시 원리

# 개요

**계시 원리(revelation principle, 현시 원리)** 는 참가자마다 자기만 아는 정보가 있는 제도에서, 어떤 규칙의 균형이 내는 결과든 각자 자기 정보를 그대로 말하는 것이 균형인 규칙으로 똑같이 낼 수 있다는 원리다. 두 사람이 값을 적어 내고 높게 적은 사람이 적은 값을 내는 경매에서, 각자 자기가 물건을 얼마로 치는지의 절반을 적는다고 하자. 경매인이 "얼마로 치는지 그대로 말하라. 가장 높게 말한 사람에게 주고 말한 값의 절반을 받겠다" 고 해도 결과가 같고, 이 규칙에서는 정직하게 말하는 것이 최선이다.

제도를 설계하는 사람은 이 원리 덕분에 가능한 모든 규칙을 뒤지지 않고, 정직한 신고가 균형인 규칙만 놓고 가장 좋은 것을 찾는다.

# 직관

[Bayes 게임](bayesian-games.md) 문서의 경매를 그대로 쓴다. 두 사람의 가치 $v$, $w$ 는 $\lbrack 0,1\rbrack$ 에서 독립 균등이고, 높게 적은 사람이 물건을 받고 자기가 적은 값을 낸다. 이 규칙의 균형에서 각자 가치의 절반을 적는다.

새 규칙을 만든다. 각자 가치를 신고하고, 높게 신고한 사람이 물건을 받고 신고한 값의 절반을 낸다. 상대가 정직하게 $w$ 를 신고할 때 사람 1 이 가치 $v$ 를 두고 $r$ 을 신고하면, $r\gt w$ 일 때 이기고 $r/2$ 를 낸다. 이것은 원래 규칙에서 상대가 $w/2$ 를 적을 때 사람 1 이 $r/2$ 를 적는 것과 결과가 같다.

원래 규칙에서 사람 1 에게 최선인 값은 $v/2$ 였다. 그러므로 새 규칙에서 최선인 신고는 $r=v$ 다. 새 규칙에서 거짓으로 신고하는 것은 원래 규칙에서 균형이 아닌 값을 적는 것과 같고, 그런 값은 원래 규칙에서 이미 손해였다.

# 정의

## 메커니즘

참가자 $i=1,\dots,n$ 마다 유형 집합 $T_i$ 가 있고, 유형의 조합 $t=(t_1,\dots,t_n)$ 은 모두가 아는 사전분포 $p$ 를 따른다. 결과의 집합을 $X$, 참가자 $i$ 의 이득을 $u_i(x,t)$ 로 둔다.

**메커니즘(mechanism)** 은 참가자마다 보낼 수 있는 메시지의 집합 $M_i$ 와, 메시지의 조합에 결과를 주는 함수 $g:M_1\times\cdots\times M_n\to X$ 의 짝이다. 참가자 $i$ 의 전략은 유형에서 메시지로 가는 함수 $\sigma_i:T_i\to M_i$ 이므로, 메커니즘 하나가 Bayes 게임 하나를 정한다. 그 Bayes–Nash 균형 $\sigma$ 가 유형 조합 $t$ 마다 내는 결과 $g(\sigma(t))$ 를 메커니즘이 균형에서 내는 결과라 한다.

직관 절의 원래 경매에서 $M_i=\lbrack 0,\infty)$ 는 적는 값이고, $g$ 는 높은 값을 적은 사람에게 물건을 주고 그 값을 받는 결과다.

## 직접 메커니즘과 유인 양립

모든 $i$ 에서 $M_i=T_i$ 인 메커니즘을 **직접 메커니즘(direct mechanism)** 이라 한다. 각자 자기 유형을 신고하는 규칙이다.

직접 메커니즘에서 모두가 정직하게 신고하는 조합 $\sigma_i(t_i)=t_i$ 가 Bayes–Nash 균형이면 그 메커니즘을 **Bayes 유인 양립(Bayesian incentive compatible)** 이라 한다. 남이 어떻게 신고하든 정직한 신고가 최선이면 **지배전략 유인 양립(dominant-strategy incentive compatible)** 또는 **전략 방지(strategy-proof)** 라 한다.

직관 절의 새 규칙은 Bayes 유인 양립이다. [Vickrey 경매](vickrey-auction.md)는 지배전략 유인 양립이다.

# 성질

## Bayes–Nash 판

정리(Myerson)[^2]. 메커니즘 $(M,g)$ 의 Bayes–Nash 균형을 $\sigma$ 라 하자. 직접 메커니즘 $f(t)=g(\sigma(t))$ 는 Bayes 유인 양립이고, 정직한 신고의 균형에서 모든 유형 조합마다 $(M,g)$ 의 균형과 같은 결과를 낸다.

증명의 요지. 다른 사람이 정직하게 신고할 때 유형 $t_i$ 가 $t_i'$ 으로 신고하면 결과는 $g(\sigma_i(t_i'),\sigma_{-i}(t_{-i}))$ 다. 이것은 원래 메커니즘에서 메시지 $\sigma_i(t_i')$ 을 보낸 결과이고, $\sigma$ 가 균형이므로 기대 이득이 $\sigma_i(t_i)$ 를 보낸 것보다 크지 않다.

## 지배전략 판

정리(Gibbard)[^1]. 메커니즘 $(M,g)$ 에서 각자의 $\sigma_i$ 가 남의 메시지가 무엇이든 최선이면, $f(t)=g(\sigma(t))$ 는 지배전략 유인 양립이다.

증명은 Bayes–Nash 판과 같고, 남의 메시지에 대한 기댓값 대신 남의 메시지 하나하나에서 비교한다. 이 판과 [Gibbard–Satterthwaite 정리](gibbard-satterthwaite-theorem.md)를 합치면, 돈을 주고받지 않고 셋 이상의 후보 가운데 하나를 고르고 모든 후보가 뽑힐 수 있는 투표 규칙에서 지배전략 균형으로 결과를 정하는 규칙은 독재뿐이다.

## 한계

- 계시 원리는 원래 메커니즘의 균형 하나를 직접 메커니즘의 정직한 균형 하나로 옮길 뿐이다. 직접 메커니즘에는 정직하지 않은 다른 균형이 있을 수 있고, 그 균형의 결과는 원래 메커니즘의 어느 균형과도 다를 수 있다. 모든 균형이 같은 결과를 내도록 하는 문제를 완전 구현(full implementation)이라 한다. [Nash 균형](nash-equilibrium.md)으로 완전 구현하는 [Nash 구현](nash-implementation.md)이 가능하려면 Maskin 단조성(Maskin monotonicity)이 필요하다[^3].
- 설계자가 신고를 받은 뒤 규칙을 바꾸지 않는다고 약속할 수 있어야 한다. 직관 절의 새 규칙에서 경매인은 신고된 가치를 알고도 그 절반만 받아야 한다.
- 유형 전체를 신고하게 하므로 유형이 크면 신고가 길어진다. [조합 경매](combinatorial-auctions.md)에서 물건 $k$ 개의 모든 묶음에 값을 매기는 유형은 $2^k-1$ 개의 수다.

# 활용

- [수입 동등성 정리](revenue-equivalence-theorem.md). 경매 수입의 계산을 직접 메커니즘에서 하고, 가상 가치로 판매자의 기대 수입을 최대로 하는 Myerson 의 최적 경매를 정한다.
- [Myerson–Satterthwaite 정리](myerson-satterthwaite-theorem.md). 판매자와 구매자가 거래하는 모든 규칙을 Bayes 유인 양립인 직접 메커니즘으로 줄인 뒤, 그 안에서 효율, 개인 합리성, 예산 균형을 함께 만족하는 것이 없음을 보인다.
- [VCG 메커니즘](vcg-mechanism.md). 가치 합을 최대로 하는 결과를 지배전략 유인 양립인 직접 메커니즘으로 낸다.
- 계약 이론. 고용주가 노동자의 능력을 모를 때 능력마다 임금과 업무량의 짝을 적은 계약 목록을 내놓는 것은 직접 메커니즘이고, 계시 원리가 계약 목록을 이 꼴로 제한해도 된다는 근거다.

[^1]: A. Gibbard, "Manipulation of voting schemes: a general result", Econometrica 41 (1973), 587–601, https://doi.org/10.2307/1914083
[^2]: R. B. Myerson, "Incentive compatibility and the bargaining problem", Econometrica 47 (1979), 61–73, https://doi.org/10.2307/1912346
[^3]: E. Maskin, "Nash equilibrium and welfare optimality", The Review of Economic Studies 66 (1999), 23–38, https://doi.org/10.1111/1467-937X.00076

# 연관 문서

## 선수지식

- [Bayes 게임](bayesian-games.md)

## 더 알아보기

- [선별](screening.md)
- [Nash 구현](nash-implementation.md)
- [Myerson–Satterthwaite 정리](myerson-satterthwaite-theorem.md)

#optimization #probability
