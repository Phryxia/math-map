# 할당 게임

# 개요

**할당 게임(assignment game)** 은 사는 사람과 파는 사람이 한 사람씩 짝을 지어 거래하고, 짝마다 생기는 이득을 돈으로 나누는 협력 게임이다. 집 두 채와 집을 사려는 사람 둘이 있으면, 누가 어느 집을 사고 각 집이 얼마에 팔릴지를 함께 정해야 한다. 할당 게임은 어떤 무리도 따로 거래해 더 벌 수 없는 이득의 나눔이 [할당 문제](assignment-problem.md)의 쌍대 선형계획의 최적해와 같다는 것을 보이고, 그 나눔들 가운데 사는 쪽에 가장 유리한 것과 파는 쪽에 가장 유리한 것을 계산한다.

# 직관

사는 사람 $b_1,b_2$ 와 집 $h_1,h_2$ 가 있다. 사는 사람이 집에 두는 가치에서 집주인이 받아야 하는 최소 가격을 뺀 거래 이득은 다음 표와 같다.

|      | h₁  | h₂  |
| ---- | --- | --- |
| b₁   | 5   | 3   |
| b₂   | 4   | 1   |

$b_1h_1$, $b_2h_2$ 로 짝지으면 이득의 합이 $6$, $b_1h_2$, $b_2h_1$ 로 짝지으면 $7$ 이다. 그래서 $b_1$ 이 $h_2$ 를, $b_2$ 가 $h_1$ 을 산다. $b_1$ 이 가장 높게 치는 집은 $h_1$ 인데도 그렇다.

이제 $7$ 을 네 사람에게 나눈다. 사는 사람의 몫을 $u_1,u_2$, 집주인의 몫을 $v_1,v_2$ 라 하면, 짝마다 $u_1+v_2=3$, $u_2+v_1=4$ 다. $b_1$ 과 $h_1$ 의 주인이 따로 거래하면 $5$ 를 나눌 수 있으므로 $u_1+v_1\ge 5$ 여야 하고, 같은 이유로 $u_2+v_2\ge 1$ 이어야 한다. 두 짝의 식을 넣으면 이 조건은 $1\le u_1-u_2\le 2$ 다.

사는 사람에게 가장 유리한 나눔은 $(u_1,u_2)=(3,2)$, $(v_1,v_2)=(2,0)$ 이고, 파는 사람에게 가장 유리한 나눔은 $(u_1,u_2)=(1,0)$, $(v_1,v_2)=(4,2)$ 다. $b_1$ 의 몫 $3$ 은 $b_1$ 이 없을 때의 최대 이득 $4$ 를 $7$ 에서 뺀 값이고, $b_2$ 의 몫 $2$ 는 $b_2$ 가 없을 때의 최대 이득 $5$ 를 뺀 값이다.

# 정의

## 할당 게임

사는 사람의 집합 $B$, 파는 사람의 집합 $S$ 와 짝마다 음이 아닌 이득 $a_{ij}$ ($i\in B$, $j\in S$) 가 주어진다. 참가자의 무리 $T\subseteq B\cup S$ 의 가치 $w(T)$ 는 $T$ 안에서 사는 사람과 파는 사람을 한 사람씩 짝지어 얻는 이득의 합의 최댓값이다. 이 협력 게임을 **할당 게임** 이라 한다. Shapley 와 Shubik 이 1971 년에 정의했다[^1].

$w(B\cup S)$ 는 [할당 문제](assignment-problem.md)의 최적값이다. 직관 절에서 $w(B\cup S)=7$, $w(\lbrace b_1,h_1\rbrace)=5$, $w(\lbrace b_2,h_1,h_2\rbrace)=4$ 다.

## 핵

몫 $(u,v)\in\mathbb R^B\times\mathbb R^S$ 가 다음을 만족하면 할당 게임의 핵(core)에 속한다. 핵은 [Shapley 값](shapley-value.md) 문서에서 정의한 것과 같다.

$$
\begin{aligned}
&u_i\ge 0,\quad v_j\ge 0,\quad u_i+v_j\ge a_{ij}\quad(i\in B,\thinspace j\in S)\cr
&\textstyle\sum_{i\in B}u_i+\sum_{j\in S}v_j=w(B\cup S)
\end{aligned}
$$

모든 무리의 조건 가운데 사는 사람 하나와 파는 사람 하나로 된 무리의 조건만 남겨도 같은 집합이다. 큰 무리의 가치는 짝들의 이득의 합이고, 짝마다 조건이 성립하면 더한 것도 성립한다.

# 성질

## 핵과 쌍대 선형계획

정리(Shapley–Shubik)[^1]. 할당 게임의 핵은 할당 문제의 쌍대 선형계획의 최적해 집합과 같다. 그래서 핵은 비어 있지 않다.

할당 문제를 짝마다 변수 $x_{ij}\ge 0$ 을 두고 행과 열의 합이 $1$ 이하인 조건에서 $\sum a_{ij}x_{ij}$ 를 최대로 하는 선형계획으로 쓰면, 쌍대는 $u_i+v_j\ge a_{ij}$, $u,v\ge 0$ 에서 $\sum u_i+\sum v_j$ 를 최소로 하는 문제다. 할당 문제의 제약 행렬은 완전 단모듈이라 원 문제의 최적값이 $w(B\cup S)$ 이고, 쌍대성에 의해 쌍대의 최적값도 같다. 핵의 조건은 쌍대의 허용해이면서 목적값이 최적값인 것이다.

## 격자 구조

정리(Shapley–Shubik)[^1]. 핵의 두 점 $(u,v)$, $(u',v')$ 에 대해 사는 사람의 몫을 성분마다 큰 쪽으로 잡고 파는 사람의 몫을 성분마다 작은 쪽으로 잡은 점도 핵에 속한다. 그래서 핵에는 모든 사는 사람에게 가장 유리한 점과 모든 파는 사람에게 가장 유리한 점이 있다.

직관 절의 $(3,2;2,0)$ 과 $(1,0;4,2)$ 가 이 두 점이다.

## 사는 쪽에 가장 유리한 점

정리(Demange, Leonard)[^2][^3]. 핵에서 사는 사람에게 가장 유리한 점은 각 사는 사람 $i$ 에게 한계 기여 $w(B\cup S)-w(B\cup S\setminus\lbrace i\rbrace)$ 를 준다.

이 몫은 [VCG 메커니즘](vcg-mechanism.md)이 사는 사람에게 남기는 이득과 같다. 그래서 이 점을 주는 가격으로 거래하면 사는 사람이 자기 가치를 정직하게 밝히는 것이 지배전략이다. Demange, Gale, Sotomayor 의 오름 경매는 가격을 조금씩 올려 이 점의 가격에서 멈춘다[^4].

## 경쟁 균형

파는 사람 $j$ 가 받는 가격을 $v_j$ 에 최소 가격을 더한 값으로 놓으면, 핵의 점은 각 사는 사람이 그 가격에서 가장 큰 이득을 주는 집을 사고 팔리지 않은 집의 가격이 최소 가격인 경쟁 균형과 같다. 핵이 격자이므로 경쟁 균형 가격에도 가장 낮은 것과 가장 높은 것이 있다.

# 활용

- 주택과 노동 시장. 집과 사는 사람, 일자리와 노동자를 한 사람씩 짝짓고 가격이나 임금을 정하는 시장을 할당 게임으로 놓고, 안정한 가격의 범위를 쌍대 선형계획으로 계산한다.
- 경매 설계. 물건마다 단위 수요인 사는 사람들에게 여러 물건을 파는 경매에서, 사는 쪽에 가장 유리한 핵의 점이 VCG 결과이고 오름 경매로 얻어진다.
- [안정 결혼 문제](stable-matching.md)와의 비교. 돈을 주고받지 않는 짝짓기에서는 Gale–Shapley 알고리즘이 한쪽에 가장 유리한 안정 짝짓기를 주고, 할당 게임에서는 격자 구조가 같은 역할을 한다.

[^1]: L. S. Shapley, M. Shubik, "The assignment game I: the core", International Journal of Game Theory 1 (1971), 111–130, https://doi.org/10.1007/BF01753437
[^2]: G. Demange, "Strategyproofness in the assignment market game", Laboratoire d'Économétrie de l'École Polytechnique, Paris (1982)
[^3]: H. B. Leonard, "Elicitation of honest preferences for the assignment of individuals to positions", Journal of Political Economy 91 (1983), 461–479, https://doi.org/10.1086/261158
[^4]: G. Demange, D. Gale, M. Sotomayor, "Multi-item auctions", Journal of Political Economy 94 (1986), 863–872, https://doi.org/10.1086/261411

# 연관 문서

## 선수지식

- [할당 문제](assignment-problem.md)
- [Shapley 값](shapley-value.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics #graph_theory
