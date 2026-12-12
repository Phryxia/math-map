# Nash 협상 해

# 개요

**Nash 협상 해(Nash bargaining solution)** 는 두 사람이 합의하면 나눌 몫이 생기고 합의하지 못하면 각자 정해진 몫으로 돌아갈 때, 합의안을 하나로 정하는 규칙이다. $100$ 만 원을 두 사람이 나누는데 합의가 깨지면 갑은 $0$ 원, 을은 다른 곳에서 $20$ 만 원을 받는다. 을은 $20$ 만 원 아래로는 합의하지 않으므로 반반 나누기는 이 차이를 반영하지 못한다.

Nash 협상 해는 각자 합의로 더 얻는 몫의 곱을 가장 크게 하는 안을 고른다.

# 직관

갑이 $x$ 만 원, 을이 $100-x$ 만 원을 받는 안을 본다. 합의가 깨질 때보다 갑은 $x$, 을은 $100-x-20=80-x$ 만큼 더 받는다. 두 값의 곱 $x(80-x)$ 는 $x=40$ 에서 가장 크다. 갑은 $40$ 만 원, 을은 $60$ 만 원을 받고, 합의로 생긴 $80$ 만 원의 여분을 둘이 똑같이 나눈 것이 된다.

갑에게 돈 $x$ 의 가치가 $\sqrt x$ 라고 하자. 금액이 클수록 같은 $1$ 만 원의 가치가 작은 사람이다. 합의가 깨지면 둘 다 $0$ 을 받는다고 하면 곱 $\sqrt x\thinspace(100-x)$ 를 최대로 해야 한다. 미분해 $0$ 으로 두면 $100-x=2x$ 이므로 갑은 $100/3$ 만 원을 받는다. 같은 돈을 나누어도 가치가 덜 늘어나는 사람이 적게 받는다.

# 정의

## 협상 문제

**협상 문제(bargaining problem)** 는 쌍 $(S,d)$ 다. $S\subseteq\mathbb R^2$ 는 합의로 얻을 수 있는 이득 쌍 $(u_1,u_2)$ 의 집합이고 콤팩트하고 [볼록](convexity.md)이다. $d\in S$ 는 합의가 깨질 때의 이득 쌍이고 결렬점(disagreement point)이라 한다. $u\gt d$ 인 $u\in S$ 가 존재한다고 둔다.

직관 절의 첫 예에서 $S=\lbrace (u_1,u_2): u_1,u_2\ge 0,\thinspace u_1+u_2\le 100\rbrace$ 이고 $d=(0,20)$ 이다.

협상 문제마다 $S$ 의 점 하나를 주는 규칙 $F$ 를 협상 해(bargaining solution)라 한다.

## Nash 협상 해

$S$ 에서 $u\ge d$ 인 점 가운데 다음을 최대로 하는 점을 $(S,d)$ 의 **Nash 협상 해** 라 한다.

$$
(u_1-d_1)(u_2-d_2)
$$

이 곱을 Nash 곱(Nash product)이라 한다. $S$ 가 볼록이고 $\log(u_1-d_1)+\log(u_2-d_2)$ 가 엄밀히 오목(strictly concave)하므로 최대점은 하나다.

# 성질

## 공리에 의한 특징

협상 해 $F$ 가 다음 네 조건을 만족한다고 하자.

- Pareto 효율성(Pareto efficiency). $F(S,d)$ 보다 두 사람 모두 같거나 크고 한 사람은 엄밀히 큰 점이 $S$ 에 없다.
- 대칭성(symmetry). $S$ 가 두 좌표를 맞바꾸어도 같고 $d_1=d_2$ 이면 $F(S,d)$ 의 두 좌표가 같다.
- 아핀 변환 불변성. 각 좌표에 $u_i\mapsto a_iu_i+b_i$ ($a_i\gt 0$) 를 적용하면 해도 같은 변환을 따른다.
- 무관한 대안의 독립성(independence of irrelevant alternatives). $T\subseteq S$ 이고 $F(S,d)\in T$ 이면 $F(T,d)=F(S,d)$ 다.

정리(Nash)[^1]. 네 조건을 만족하는 협상 해는 Nash 협상 해 하나뿐이다.

Nash 협상 해가 네 조건을 만족하는 것은 곱의 꼴에서 바로 나온다.

유일성은 다음과 같다. Nash 협상 해를 $z$ 라 하고, 아핀 변환으로 $d=(0,0)$, $z=(1,1)$ 로 옮긴다. 곡선 $u_1u_2=1$ 의 $(1,1)$ 에서의 접선이 $u_1+u_2=2$ 이고 $S$ 가 볼록이므로 $S$ 는 반평면 $u_1+u_2\le 2$ 안에 있다. 이 반평면 안에서 $S$ 를 포함하고 대칭인 콤팩트 볼록 집합 $T$ 를 잡으면, 대칭성과 효율성으로 $F(T,d)=(1,1)$ 이고, 무관한 대안의 독립성으로 $F(S,d)=(1,1)$ 이다.

## 여분의 반분

$S=\lbrace u: u_1+u_2\le c\rbrace$ 꼴이고 $d_1+d_2\le c$ 이면 Nash 협상 해는 각자 $d_i$ 에 여분 $c-d_1-d_2$ 의 절반을 더한 점이다. 직관 절의 첫 예가 $c=100$, $d=(0,20)$ 인 경우다. 이득이 돈과 같은 단위로 재어지는 협상에서 Nash 협상 해는 결렬점에서 출발해 여분을 반씩 나누는 규칙이다.

## Kalai–Smorodinsky 해

무관한 대안의 독립성 대신 단조성을 쓰면 다른 해가 나온다. 각자 $S$ 에서 얻을 수 있는 최대 이득을 $m_i$ 라 할 때, $d$ 와 $(m_1,m_2)$ 를 잇는 선분이 $S$ 의 경계와 만나는 점이 Kalai–Smorodinsky 해다[^2]. 이 해는 $S$ 를 넓혀도 사람 $1$ 의 최대 이득 $m_1$ 이 그대로이면 사람 $2$ 의 이득이 줄지 않는다는 단조성을 만족하고, Nash 협상 해는 이 단조성을 만족하지 않는다.

## 번갈아 제안하기

두 사람이 크기 $1$ 인 몫을 두고 번갈아 제안하고, 상대가 받아들이면 끝나고 거절하면 상대가 다음 차례에 제안한다. 한 차례가 지날 때마다 사람 $i$ 에게 몫의 가치가 $\delta_i$ 배($0\lt\delta_i\lt 1$)로 준다.

정리(Rubinstein)[^3]. 이 게임의 [부분게임 완전 균형](subgame-perfect-equilibrium.md)은 하나이고, 첫 제안에서 바로 합의하며 먼저 제안하는 사람 $1$ 이 받는 몫은 다음과 같다.

$$
\frac{1-\delta_2}{1-\delta_1\delta_2}
$$

$\delta_1=\delta_2=\delta$ 이면 이 몫은 $1/(1+\delta)$ 이고, 한 차례의 시간이 $0$ 으로 가서 $\delta\to 1$ 이면 $1/2$ 로 간다. 결렬점이 $(0,0)$ 인 대칭 협상의 Nash 협상 해와 같다. 두 사람의 할인 속도가 다르면 극한은 Nash 곱의 두 인수에 서로 다른 지수를 붙인 가중 Nash 협상 해다[^4].

# 활용

- 임금 협상. 노동 시장 모형에서 기업과 노동자가 일자리에서 생긴 여분을 가중 Nash 곱으로 나눈다고 두고 임금을 정한다.
- 통신망의 자원 배분. 사용자 $n$ 명의 전송률 $x_i$ 에 대해 $\sum_i\log x_i$ 를 최대로 하는 배분을 비례 공정(proportional fairness)이라 하고, 결렬점이 $0$ 인 $n$ 명 Nash 곱의 최대화와 같다.
- 협력 게임과의 비교. 두 사람 협력 게임에서 [Shapley 값](shapley-value.md)은 각자 $v(\lbrace i\rbrace)$ 에 여분 $v(N)-v(\lbrace 1\rbrace)-v(\lbrace 2\rbrace)$ 의 절반을 더한 것이고, $d=(v(\lbrace 1\rbrace),v(\lbrace 2\rbrace))$ 로 둔 Nash 협상 해와 같다.

[^1]: J. F. Nash, "The bargaining problem", Econometrica 18 (1950), 155–162, https://doi.org/10.2307/1907266
[^2]: E. Kalai, M. Smorodinsky, "Other solutions to Nash's bargaining problem", Econometrica 43 (1975), 513–518, https://doi.org/10.2307/1914280
[^3]: A. Rubinstein, "Perfect equilibrium in a bargaining model", Econometrica 50 (1982), 97–109, https://doi.org/10.2307/1912531
[^4]: K. Binmore, A. Rubinstein, A. Wolinsky, "The Nash bargaining solution in economic modelling", RAND Journal of Economics 17 (1986), 176–188, https://doi.org/10.2307/2555382

# 연관 문서

## 선수지식

- [볼록성](convexity.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
