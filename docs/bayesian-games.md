# Bayes 게임

# 개요

**Bayes 게임(Bayesian game)** 은 참가자마다 자기만 아는 정보가 있고 남의 정보는 확률분포로만 아는 게임이다. 두 사람이 물건 하나를 두고 봉투에 값을 적어 내는 경매에서, 각자는 자기가 그 물건을 얼마로 치는지는 알지만 상대가 얼마로 치는지는 모른다. Bayes 게임은 각자의 전략을 "내 정보가 이것이면 이렇게 둔다" 는 함수로 두고, 남의 정보에 대한 기댓값으로 최선을 따져 균형을 정한다.

# 직관

두 사람이 물건 하나를 두고 각자 값을 적어 내고, 높이 적은 사람이 물건을 받고 자기가 적은 값을 낸다. 사람 1 이 물건을 $v$ 로 치고 $b$ 를 적어 이기면 이득이 $v-b$ 이고, 지면 $0$ 이다. 두 사람의 가치는 각자 $0$ 과 $1$ 사이에서 고르게, 서로 독립으로 정해지고, 각자 자기 가치만 안다.

[Nash 균형](nash-equilibrium.md)을 쓰려면 상대가 무엇을 적는지 알아야 하는데, 상대가 적는 값은 상대의 가치에 따라 달라지고 사람 1 은 그 가치를 모른다. 그래서 상대의 전략을 가치에서 입찰액으로 가는 함수로 둔다. 상대는 가치가 $w$ 일 때 $w/2$ 를 적는다고 놓는다.

사람 1 이 $b\le 1/2$ 를 적으면 $w/2\lt b$, 곧 $w\lt 2b$ 일 때 이기고, 그 확률은 $2b$ 다. 기대 이득은 $(v-b)\cdot 2b$ 이고 $b$ 로 미분해 $0$ 으로 두면 $b=v/2$ 다. 사람 1 의 최선도 자기 가치의 절반을 적는 것이다.

두 사람이 모두 "가치의 절반을 적는다" 는 함수를 쓰면, 어느 쪽도 자기가 아는 가치가 무엇이든 혼자 바꿔서 기대 이득을 올릴 수 없다. 정보마다 행동을 정한 함수들의 이런 조합을 Bayes–Nash 균형이라 한다.

# 정의

## Bayes 게임

**Bayes 게임** 은 다음으로 이루어진다.

- 참가자 집합 $N=\lbrace 1,\dots,n\rbrace$ 과 참가자 $i$ 의 행동 집합 $A_i$.
- 참가자 $i$ 의 **유형(type)** 집합 $T_i$. 유형은 $i$ 만 아는 정보다. $T=\prod_i T_i$ 로 둔다.
- 모두가 아는 $T$ 위의 확률분포 $p$. 이것을 **공통 사전분포(common prior)** 라 한다.
- 이득함수 $u_i:A\times T\to\mathbb R$, $A=\prod_i A_i$.

직관 절의 경매에서 $N=\lbrace 1,2\rbrace$, $A_i=\lbrack 0,\infty)$ 는 적는 값, $T_i=\lbrack 0,1\rbrack$ 은 가치이고, $p$ 는 정사각형 $\lbrack 0,1\rbrack^2$ 위의 균등분포다. $a_1\gt a_2$ 이면 $u_1=t_1-a_1$, $a_1\lt a_2$ 이면 $u_1=0$ 이다.

## 전략과 중간 기대 이득

참가자 $i$ 의 순수전략은 함수 $s_i:T_i\to A_i$ 다. 다른 참가자의 전략이 $s\_{-i}$ 일 때, 유형이 $t_i$ 인 $i$ 가 행동 $a_i$ 를 고르면 얻는 **중간 기대 이득(interim expected payoff)** 은 남의 유형에 대한 조건부 기댓값이다.

$$
U_i(a_i,s_{-i}\mid t_i)=E\lbrack u_i(a_i,s_{-i}(t_{-i}),t)\mid t_i\rbrack
$$

경매에서 상대가 $s_2(w)=w/2$ 를 쓰면 $U_1(b,s_2\mid v)=(v-b)\cdot 2b$ 다($b\le 1/2$). 두 가치가 독립이므로 조건을 걸어도 $w$ 의 분포는 균등분포 그대로다.

## Bayes–Nash 균형

전략 조합 $s=(s_1,\dots,s_n)$ 이 **Bayes–Nash 균형(Bayes–Nash equilibrium)** 이라는 것은 모든 $i$ 와 모든 유형 $t_i$ 에 대해 $s_i(t_i)$ 가 $U_i(\cdot,s\_{-i}\mid t_i)$ 를 최대로 한다는 뜻이다. 유형이 연속분포를 따르면 확률 $0$ 인 유형의 집합은 빼고 거의 모든 $t_i$ 에서 성립하면 된다.

경매에서 $s_1(v)=v/2$, $s_2(w)=w/2$ 는 Bayes–Nash 균형이다. 직관 절의 계산이 모든 $v$ 에서 $b=v/2$ 를 최선으로 주었다.

# 성질

## Harsanyi 변환

Harsanyi 는 Bayes 게임을 자연이 먼저 $p$ 에 따라 유형 $t$ 를 뽑고, 각 참가자가 자기 유형만 보고 행동을 고르는 전개형 게임으로 다시 썼다[^1]. 이 게임에서 참가자 $i$ 의 전략이 함수 $s_i:T_i\to A_i$ 이고, 사전 기대 이득은 다음과 같이 유형별로 갈라진다.

$$
E\lbrack u_i(s(t),t)\rbrack=\sum_{t_i\in T_i}p(t_i)\thinspace U_i(s_i(t_i),s_{-i}\mid t_i)
$$

정리. $T$ 가 유한하고 모든 유형의 확률 $p(t_i)$ 가 양수이면, $s$ 가 Bayes–Nash 균형인 것과 $s$ 가 위 사전 기대 이득으로 정한 전략형 게임의 Nash 균형인 것은 동치다.

우변의 각 항은 $s_i(t_i)$ 하나에만 의존하므로, 합을 최대로 하는 함수 $s_i$ 는 각 $t_i$ 에서 따로 항을 최대로 하는 것과 같다.

## 존재

정리. 참가자, 행동, 유형이 모두 유한한 Bayes 게임에는 혼합전략 Bayes–Nash 균형이 존재한다.

Harsanyi 변환으로 얻은 전략형 게임은 순수전략 $s_i$ 가 유한 개($\vert A_i\vert^{\vert T_i\vert}$ 개)이므로 Nash 정리가 균형을 준다. 유형마다 행동을 섞는 행동전략으로 옮겨도 각 유형의 이득이 같다.

## 첫째 가격 경매의 대칭 균형

정리. $n$ 명의 가치가 $\lbrack 0,1\rbrack$ 에서 독립 균등이면 첫째 가격 경매에서 모두가 $s(v)=(n-1)v/n$ 을 적는 조합이 Bayes–Nash 균형이다.

다른 $n-1$ 명이 $cv$ 를 적을 때 $b\le c$ 를 적으면 모두를 이길 확률이 $(b/c)^{n-1}$ 이다. 기대 이득 $(v-b)(b/c)^{n-1}$ 을 $b$ 로 미분해 $0$ 으로 두면 $b=(n-1)(v-b)$, 곧 $b=(n-1)v/n$ 이다. $n=2$ 이면 직관 절의 $v/2$ 다. 사람이 늘수록 적는 값이 가치에 가까워진다.

## 혼합전략의 순화

정리(Harsanyi)[^2]. 유한 전략형 게임의 이득에 각 참가자만 아는 작은 독립 섭동 $\varepsilon t_i$ 를 더한 Bayes 게임은 거의 모든 유형에서 한 행동만 고르는 Bayes–Nash 균형을 갖는다. $\varepsilon\to 0$ 일 때 이 균형이 만드는 행동의 분포가 원래 게임의 혼합전략 Nash 균형으로 수렴하고, 정칙인 혼합전략 균형은 모두 이렇게 얻어진다.

이 정리를 **순화(purification)** 라 한다. 상대가 보기에 확률로 섞인 행동이, 각자에게는 자기 유형에 따라 정해진 행동이다.

# 활용

- 경매. [수입 동등성 정리](revenue-equivalence-theorem.md)는 서로 다른 경매의 Bayes–Nash 균형에서 기대 지불액이 물건을 받을 확률만으로 정해진다는 것을 보이고, 위의 첫째 가격 균형의 기대 수입 $(n-1)/(n+1)$ 이 [Vickrey 경매](vickrey-auction.md)와 같다는 것도 여기서 나온다.
- 메커니즘 설계. 참가자가 유형을 신고하는 규칙에서, 진실한 신고가 Bayes–Nash 균형인 성질을 Bayes 유인 양립(Bayesian incentive compatibility)이라 한다. [Myerson–Satterthwaite 정리](myerson-satterthwaite-theorem.md)는 이 조건 아래에서도 효율적인 거래 규칙이 없다는 것을 보인다.
- 사적 비용의 경쟁. 회사마다 자기 생산 비용만 알고 생산량을 정하는 시장에서, 비용별 생산량 함수의 균형을 같은 방식으로 계산한다.

[^1]: J. C. Harsanyi, "Games with incomplete information played by 'Bayesian' players, I–III", Management Science 14 (1967–1968), https://doi.org/10.1287/mnsc.14.3.159
[^2]: J. C. Harsanyi, "Games with randomly disturbed payoffs: a new rationale for mixed-strategy equilibrium points", International Journal of Game Theory 2 (1973), 1–23, https://doi.org/10.1007/BF01737554

# 연관 문서

## 선수지식

- [Nash 균형](nash-equilibrium.md)
- [Bayes 정리](bayes.md)

## 더 알아보기

- [공통 지식](common-knowledge.md)
- [계시 원리](revelation-principle.md)
- [신호 게임](signaling-games.md)
- [Bayes 설득](bayesian-persuasion.md)
- [전역 게임](global-games.md)

#optimization #probability
