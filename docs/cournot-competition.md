# Cournot 경쟁

# 개요

**Cournot 경쟁(Cournot competition)** 은 여러 회사가 같은 물건을 얼마나 만들지 동시에 정하고, 시장 가격이 모두가 만든 양의 합으로 정해지는 게임이다. 가격이 $12-Q$ 이고 비용이 없는 시장에서 두 회사가 $3$ 씩 만들기로 약속하면 둘의 이윤 합이 가장 크다. 그런데 상대가 $3$ 을 만들 때 내가 $4.5$ 를 만들면 내 이윤이 더 늘어나므로 약속은 지켜지지 않는다.

Cournot 경쟁은 각자 상대의 생산량에 최선으로 맞추는 생산량의 조합, 곧 [Nash 균형](nash-equilibrium.md)을 찾아 이 시장의 생산량과 가격을 정한다.

# 직관

두 회사가 같은 물건을 만든다. 회사 1 이 $q_1$, 회사 2 가 $q_2$ 를 만들면 물건값은 $12-q_1-q_2$ 이고 만드는 비용은 없다. 회사 1 의 이윤은 다음과 같다.

$$
q_1(12-q_1-q_2)
$$

둘이 한 회사처럼 움직이면 합계 $Q$ 에 대한 이윤 $Q(12-Q)$ 가 $Q=6$ 에서 최대 $36$ 이다. 반씩 나누면 각자 $3$ 을 만들어 $18$ 을 번다.

회사 2 가 $3$ 을 만든다고 놓으면 회사 1 의 이윤은 $q_1(9-q_1)$ 이고 $q_1=4.5$ 에서 최대 $20.25$ 다. 약속을 어기면 $18$ 보다 더 버니 회사 1 은 $4.5$ 를 만든다. 같은 계산으로 상대가 $q$ 를 만들 때 이윤이 가장 큰 생산량은 $(12-q)/2$ 다.

이번에는 회사 2 가 $4.5$ 에 맞춰 $(12-4.5)/2=3.75$ 를 만들고, 회사 1 이 다시 $3.75$ 에 맞춰 $4.125$ 를 만든다. $4$ 와의 차이가 $0.5$, $-0.25$, $0.125$ 로 매번 부호를 바꾸며 반으로 준다.

둘 다 $4$ 를 만들면 각자의 최선이 $(12-4)/2=4$ 라서 누구도 바꾸지 않는다. 이때 값은 $4$, 각자의 이윤은 $16$ 으로 약속했을 때의 $18$ 보다 작다. 누구도 혼자 바꿀 이유가 없는 이 생산량 조합을 Cournot 균형이라 한다[^1].

# 정의

## Cournot 게임

**Cournot 게임(Cournot game)** 은 회사의 집합 $N=\lbrace 1,\dots,n\rbrace$, **역수요함수(inverse demand function)** $P:\lbrack 0,\infty)\to\lbrack 0,\infty)$, 회사마다의 비용함수 $C_i:\lbrack 0,\infty)\to\lbrack 0,\infty)$ 로 정해지는 게임이다. 회사 $i$ 의 전략은 생산량 $q_i\ge 0$ 이고, 생산량 조합 $q=(q_1,\dots,q_n)$ 에서 회사 $i$ 의 이윤은 다음과 같다.

$$
\pi_i(q)=q_iP(Q)-C_i(q_i),\qquad Q=\sum_{j=1}^{n}q_j
$$

$P$ 는 감소함수로 둔다. 많이 만들수록 값이 떨어진다는 뜻이다. 직관 절의 시장은 $n=2$, $Q\le 12$ 에서 $P(Q)=12-Q$, $Q\gt 12$ 에서 $P(Q)=0$, $C_1=C_2=0$ 인 Cournot 게임이다.

전략의 집합이 유한하지 않다는 점만 빼면 Nash 균형 문서의 전략형 게임과 같은 꼴이다. $q\_{-i}$ 는 $q$ 에서 $i$ 번째 성분을 뺀 것이다.

## 최적반응과 Cournot 균형

회사 $i$ 의 **최적반응(best response)** 은 다른 회사들의 생산량이 $q\_{-i}$ 일 때 이윤을 최대로 하는 생산량의 집합이다.

$$
r_i(q\_{-i})=\mathop{\mathrm{argmax}}\_{x\ge 0}\thinspace\bigl(xP(x+Q\_{-i})-C_i(x)\bigr),\qquad Q\_{-i}=\sum_{j\ne i}q_j
$$

직관 절의 시장에서 $0\le q_2\le 12$ 이면 $r_1(q_2)=\lbrace (12-q_2)/2\rbrace$ 다.

생산량 조합 $q^\ast$ 가 모든 $i$ 에 대해 $q_i^\ast\in r_i(q^\ast\_{-i})$ 를 만족하면 $q^\ast$ 를 **Cournot 균형(Cournot equilibrium)** 이라 한다. 이 게임의 순수전략 Nash 균형이다. 직관 절의 시장에서 $q^\ast=(4,4)$ 가 Cournot 균형이고, 두 식 $q_1=(12-q_2)/2$ 와 $q_2=(12-q_1)/2$ 를 함께 풀면 이것 하나만 나온다.

# 성질

## 선형 수요의 균형

정리. $P(Q)=\max(a-bQ,0)$ 이고 모든 회사의 비용이 $C_i(q_i)=cq_i$ 이며 $0\le c\lt a$, $b\gt 0$ 이면 Cournot 균형은 하나뿐이고 다음과 같다.

$$
q_i^\ast=\frac{a-c}{(n+1)b},\qquad P(Q^\ast)=\frac{a+nc}{n+1},\qquad \pi_i(q^\ast)=\frac{(a-c)^2}{(n+1)^2b}
$$

증명의 요지. 가격이 양인 범위에서 $\pi_i$ 는 $q_i$ 의 오목한 이차식이므로, 양의 생산량 $q_i$ 가 최적반응이려면 미분이 $0$ 이어야 한다.

$$
a-bQ-bq_i-c=0
$$

이 식에서 $q_i=(a-c-bQ)/b$ 이므로 양의 생산량은 모두 같다. 어느 회사가 $0$ 을 만들면 그 회사의 미분 $a-bQ-c$ 가 양이어야 하는데, 생산하는 회사의 식에서 $a-bQ-c=bq_i\gt 0$ 이므로 $0$ 이 최선이 아니다. 그래서 모든 $q_i$ 가 같고, 위 식을 $n$ 개 더하면 $n(a-c)=(n+1)bQ$ 가 나온다.

회사 수에 따라 균형 가격은 독점 가격 $(a+c)/2$ 에서 비용 $c$ 로 내려간다. 가격과 비용의 차는 $(a-c)/(n+1)$ 이다. 직관 절의 시장($a=12$, $b=1$, $c=0$)에서는 다음과 같다.

| 회사 수 $n$ | 각자의 생산량 | 가격 | 각자의 이윤 |
| --- | --- | --- | --- |
| $1$ | $6$ | $6$ | $36$ |
| $2$ | $4$ | $4$ | $16$ |
| $3$ | $3$ | $3$ | $9$ |
| $11$ | $1$ | $1$ | $1$ |

## 가격과 비용의 차

$P$ 와 $C_i$ 가 미분가능하고 균형에서 $q_i^\ast\gt 0$ 이면 미분이 $0$ 이라는 조건에서 다음이 나온다.

$$
P(Q)+q_iP'(Q)=C_i'(q_i)
$$

시장 점유율을 $s_i=q_i/Q$, 수요의 **가격탄력성(price elasticity of demand)** 을 $\varepsilon=-P(Q)/(QP'(Q))$ 로 두면 위 식은 다음과 같다.

$$
\frac{P-C_i'}{P}=\frac{s_i}{\varepsilon}
$$

좌변은 **Lerner 지수(Lerner index)** 라 부른다. 점유율로 가중평균하면 $\sum_i s_i(P-C_i')/P=H/\varepsilon$ 이고, $H=\sum_i s_i^2$ 은 **Herfindahl–Hirschman 지수(Herfindahl–Hirschman index, HHI)** 다[^2]. 시장이 몇 회사에 몰릴수록 $H$ 가 커지고 가격이 비용보다 많이 높아진다. 직관 절의 균형에서는 $P=4$, $Q=8$, $P'=-1$ 이므로 $\varepsilon=1/2$ 이고, 양변이 모두 $1$ 이다.

## 존재

정리. 각 회사의 생산량을 어떤 $\bar q$ 이하로 제한해도 최적반응이 바뀌지 않고, $\pi_i$ 가 연속이며 $q_i$ 에 대해 오목하면 Cournot 균형이 존재한다.

증명의 요지. 전략 집합의 곱 $\lbrack 0,\bar q\rbrack^n$ 은 콤팩트 볼록집합이다. 오목성 때문에 최적반응 집합은 볼록이고, 연속성 때문에 대응 $q\mapsto\prod_i r_i(q\_{-i})$ 의 그래프는 닫혀 있다. [Kakutani 고정점 정리](kakutani-fixed-point.md)가 주는 고정점이 Cournot 균형이다.

$P$ 가 감소하는 오목함수이고 $C_i$ 가 볼록함수이면 $q_i\mapsto q_iP(q_i+Q\_{-i})$ 의 이계도함수 $2P'+q_iP''$ 가 $0$ 이하이므로 오목성 조건이 성립한다.

## 잠재 함수

정리. 역수요함수가 $P(Q)=a-bQ$ 이면 비용함수가 무엇이든 다음 $\Phi$ 는 Cournot 게임의 정확한 잠재 함수다[^3].

$$
\Phi(q)=aQ-b\sum_{i}q_i^2-b\sum_{i\lt j}q_iq_j-\sum_{i}C_i(q_i)
$$

$\Phi$ 와 $\pi_i$ 를 $q_i$ 로 미분하면 둘 다 $a-bQ-bq_i-C_i'(q_i)$ 이므로 $\Phi-\pi_i$ 는 $q_i$ 에 의존하지 않는다. 그래서 이 게임은 [잠재 게임](potential-games.md)이고, $\Phi$ 의 최대점이 Cournot 균형이다. 직관 절의 시장에서 $\Phi=12(q_1+q_2)-q_1^2-q_2^2-q_1q_2$ 이고, 기울기가 $0$ 인 점은 $(4,4)$ 다.

## 최적반응 조정의 안정성

선형 수요와 공통 비용 $c$ 에서 모든 회사가 매 시각 직전 생산량에 동시에 최적반응으로 맞춘다고 하자.

$$
q_i(t+1)=\frac{a-c-b\sum_{j\ne i}q_j(t)}{2b}
$$

균형과의 차 $e(t)=q(t)-q^\ast$ 는 $e(t+1)=-\tfrac12(J-I)e(t)$ 를 따른다. $J$ 는 성분이 모두 $1$ 인 $n\times n$ 행렬이다. 모든 성분이 같은 방향에서 $-\tfrac12(J-I)$ 의 고윳값은 $-(n-1)/2$ 이고, 성분의 합이 $0$ 인 방향에서는 $1/2$ 이다.

그래서 $n=2$ 이면 조정이 균형으로 수렴하고, $n=3$ 이면 총생산량의 진동이 줄지 않으며, $n\ge 4$ 이면 진동이 커진다[^4]. 직관 절의 차이 $0.5$, $-0.25$, $0.125$ 는 회사 둘이 번갈아 맞추는 경우다.

## 담합, Stackelberg, Bertrand 와의 비교

선형 수요와 공통 비용 $c$ 에서 총생산량을 견주면 다음과 같다.

| 시장 | 총생산량 | 직관 절의 시장 |
| --- | --- | --- |
| 담합(collusion) | $(a-c)/(2b)$ | $6$ |
| Cournot 균형 | $n(a-c)/((n+1)b)$ | $8$ |
| Stackelberg 경쟁(Stackelberg competition) | $3(a-c)/(4b)$ | $9$ |
| 가격이 비용과 같은 시장 | $(a-c)/b$ | $12$ |

Stackelberg 경쟁은 회사 1 이 먼저 정하고 회사 2 가 보고 정하는 경우이고, 그 균형 $(6,3)$ 은 [부분게임 완전 균형](subgame-perfect-equilibrium.md) 문서에서 계산한다. 생산량 대신 가격을 동시에 정하는 [Bertrand 경쟁](bertrand-competition.md)에서는 비용이 같은 회사 둘만 있어도 균형 가격이 $c$ 다.

담합 $(3,3)$ 은 한 번의 게임에서 균형이 아니다. 같은 시장이 할인율 $\delta$ 로 무한히 되풀이되는 [반복 게임](repeated-games.md)에서는, 한 번 어기면 그 뒤로 영원히 Cournot 생산량 $4$ 로 돌아가는 전략으로 담합이 유지된다. 그 조건은 다음과 같다.

$$
18\ge(1-\delta)\cdot 20.25+\delta\cdot 16\iff\delta\ge\frac{9}{17}
$$

# 활용

- 산업조직론에서 과점(oligopoly) 시장의 기본 모형이다. 가격과 비용의 차를 HHI 와 탄력성으로 적는 식은 합병 심사에서 시장 집중도를 HHI 로 재는 근거로 쓰인다.
- 전력 도매시장처럼 공급자가 발전량을 정하고 가격이 총공급으로 정해지는 시장의 모형으로 쓰인다.
- 부분게임 완전 균형 문서의 Stackelberg 경쟁은 이 게임의 순서를 바꾼 것이고, 반복 게임 문서의 담합 조건은 이 게임을 되풀이한 것이다.
- 선형 수요의 Cournot 게임은 잠재 게임 문서의 연속 전략 예다. 잠재 함수의 최대화로 균형을 계산한다.
- 회사 수 $n$ 을 키우면 가격이 비용으로 수렴하므로, 많은 회사가 경쟁하는 시장의 가격을 과점 균형의 극한으로 얻는다.

[^1]: A. Cournot, *Recherches sur les principes mathématiques de la théorie des richesses*, Hachette, 1838.
[^2]: K. Cowling, M. Waterson, "Price-cost margins and market structure", *Economica* 43 (1976), 267–274.
[^3]: D. Monderer, L. S. Shapley, "Potential games", *Games and Economic Behavior* 14 (1996), 124–143.
[^4]: R. D. Theocharis, "On the stability of the Cournot solution on the oligopoly problem", *The Review of Economic Studies* 27 (1960), 133–134.

# 연관 문서

## 선수지식

- [Nash 균형](nash-equilibrium.md)

## 더 알아보기

- [Bertrand 경쟁](bertrand-competition.md)

#optimization #analysis
