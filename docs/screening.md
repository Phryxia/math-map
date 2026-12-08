# 선별

# 개요

**선별(screening)** 은 상대의 사적 정보를 모르는 쪽이 여러 선택지의 목록을 내놓아, 상대가 고르는 선택지로 정보를 가려내는 방법이다. 통신사는 손님이 데이터를 얼마나 쓰는지 모르므로 싸고 작은 요금제와 비싸고 큰 요금제를 함께 내놓는다. 많이 쓰는 손님이 작은 요금제로 옮겨 가지 않도록 목록을 짜는 것이 선별의 문제이고, 이 문서는 그 목록의 최선이 어떤 꼴인지를 계산한다.

# 직관

판매자가 품질 $q\ge 0$ 인 물건을 $q^2/2$ 의 비용으로 만들어 값 $t$ 에 판다. 손님의 유형 $\theta$ 는 $1$ 이거나 $2$ 이고, 유형 $\theta$ 인 손님이 품질 $q$ 를 값 $t$ 에 사면 이득이 $\theta q-t$, 사지 않으면 $0$ 이다. 유형 $1$ 이 손님의 $2/3$, 유형 $2$ 가 $1/3$ 이다.

판매자가 유형을 안다면 유형마다 $\theta q-q^2/2$ 를 최대로 하는 $q=\theta$ 를 만들고 손님의 이득을 전부 값으로 받는다. 유형 $1$ 에게 $(q,t)=(1,1)$, 유형 $2$ 에게 $(2,4)$ 를 판다. 판매자의 기대 이윤은 다음과 같다.

$$
\tfrac23\left(1-\tfrac12\right)+\tfrac13\left(4-2\right)=1
$$

유형을 모르는 판매자가 이 두 상품을 목록으로 내놓으면 유형 $2$ 는 $(2,4)$ 에서 이득 $0$, $(1,1)$ 에서 이득 $2-1=1$ 을 얻으므로 싼 쪽을 산다. 유형 $2$ 가 비싼 상품을 사게 하려면, 싼 상품을 샀을 때의 이득 $2q_1-t_1$ 만큼을 비싼 상품의 값에서 깎아 주어야 한다. 이 깎아 준 몫을 줄이려고 판매자는 싼 상품의 품질 $q_1$ 을 낮춘다.

유형 $1$ 의 값은 $t_1=q_1$ 로 이득을 $0$ 으로 하고, 유형 $2$ 의 값은 $t_2=2q_2-q_1$ 로 두 상품이 유형 $2$ 에게 같은 이득을 주게 한다. 기대 이윤은 다음과 같다.

$$
\tfrac23\left(q_1-\tfrac{q_1^2}{2}\right)+\tfrac13\left(2q_2-q_1-\tfrac{q_2^2}{2}\right)
$$

$q_2$ 로 미분하면 $q_2=2$ 이고, $q_1$ 로 미분하면 $\tfrac23(1-q_1)-\tfrac13=0$ 에서 $q_1=1/2$ 이다. 목록은 $(1/2,1/2)$ 와 $(2,7/2)$ 이고 기대 이윤은 $3/4$ 다. 많이 쓰는 손님의 품질은 그대로이고, 적게 쓰는 손님의 품질이 $1$ 에서 $1/2$ 로 깎인다. 유형 $2$ 는 이득 $1/2$ 을 남긴다.

# 정의

## 선별 문제

유형 $\theta$ 는 집합 $\Theta$ 에서 분포 $F$ 를 따르고, 정보가 없는 쪽(주인, principal)은 분포만 안다. 정보가 있는 쪽(대리인, agent)이 배분 $q$ 를 받고 $t$ 를 내면 이득은 $u(q,\theta)-t$ 이고, 주인의 이득은 $t-c(q)$ 다.

**메뉴(menu)** 는 유형마다 배분과 지불의 짝을 정하는 함수 $\theta\mapsto(q(\theta),t(\theta))$ 다. [계시 원리](revelation-principle.md)에 의해, 대리인이 고를 수 있는 어떤 선택지 목록도 유형을 신고받는 메뉴로 바꿔 쓸 수 있다. 메뉴가 만족해야 하는 조건은 둘이다.

- **유인 양립(incentive compatibility)**. 모든 $\theta,\theta'$ 에 대해 유형 $\theta$ 가 자기 짝을 고른 이득이 $\theta'$ 의 짝을 고른 이득 이상이다.
- **참여 조건(participation constraint)**. 모든 $\theta$ 에 대해 유형 $\theta$ 가 자기 짝을 고른 이득이 $0$ 이상이다. 사지 않는 것보다 나쁘지 않다.

두 조건을 식으로 쓰면 다음과 같다.

$$
\begin{aligned}
u(q(\theta),\theta)-t(\theta)&\ge u(q(\theta'),\theta)-t(\theta')\cr
u(q(\theta),\theta)-t(\theta)&\ge 0
\end{aligned}
$$

**선별 문제** 는 이 두 조건 아래에서 주인의 기대 이득 $E\lbrack t(\theta)-c(q(\theta))\rbrack$ 을 최대로 하는 메뉴를 찾는 문제다.

## 정보 지대

메뉴에서 유형 $\theta$ 가 얻는 이득 $U(\theta)=u(q(\theta),\theta)-t(\theta)$ 를 **정보 지대(information rent)** 라 한다. 직관 절에서 유형 $1$ 의 정보 지대는 $0$, 유형 $2$ 의 정보 지대는 $1/2$ 이다.

## 단일 교차 조건

$u(q,\theta)$ 의 $q$ 에 대한 편미분이 $\theta$ 에 대해 증가하면 $u$ 가 **단일 교차 조건(single-crossing condition, Spence–Mirrlees 조건)** 을 만족한다고 한다. 유형이 높을수록 배분을 하나 더 받는 데 더 많이 내려 한다는 뜻이다. 직관 절의 $u=\theta q$ 는 편미분이 $\theta$ 이므로 이 조건을 만족한다.

# 성질

## 단조성과 포락선 식

정리. $\Theta=\lbrack a,b\rbrack$, $u=\theta q$ 라 하자. 메뉴가 유인 양립인 것은 $q$ 가 증가함수이고 다음이 성립하는 것과 동치다.

$$
U(\theta)=U(a)+\int_a^\theta q(s)\thinspace ds
$$

유형 $\theta$ 가 $\theta'$ 의 짝을 고르면 $U(\theta')+(\theta-\theta')q(\theta')$ 를 얻는다. 두 유형이 서로의 짝을 고르지 않는 조건을 더하면 $(\theta-\theta')(q(\theta)-q(\theta'))\ge 0$ 이 나오고, $U$ 의 기울기가 $q$ 라는 식이 나온다. [수입 동등성 정리](revenue-equivalence-theorem.md)의 기대 지불액 식과 같은 계산이다.

## 최적 메뉴

정리(Mussa–Rosen, Maskin–Riley)[^1][^2]. $\theta$ 가 $\lbrack a,b\rbrack$ 위의 밀도 $f$ 를 가지고 가상 유형

$$
\varphi(\theta)=\theta-\frac{1-F(\theta)}{f(\theta)}
$$

이 증가하며 $c$ 가 볼록이라 하자. 최적 메뉴는 $\varphi(\theta)\gt c'(0)$ 인 유형에게 $c'(q(\theta))=\varphi(\theta)$ 인 배분을, 나머지 유형에게 $q=0$ 을 준다. 지불은 $U(a)=0$ 으로 둔 포락선 식에서 $t(\theta)=\theta q(\theta)-U(\theta)$ 로 정해진다.

증명의 요지. 포락선 식을 넣고 적분 순서를 바꾸면 주인의 기대 이득은 $E\lbrack\varphi(\theta)q(\theta)-c(q(\theta))\rbrack-U(a)$ 다. 이것을 유형마다 따로 최대로 하면 위의 $q$ 가 나오고, $\varphi$ 가 증가하므로 $q$ 도 증가해 단조성이 맞는다.

예. $\theta$ 가 $\lbrack 0,1\rbrack$ 에서 균등이고 $c(q)=q^2/2$ 이면 $\varphi(\theta)=2\theta-1$ 이고 $q(\theta)=\max(2\theta-1,0)$ 이다. 유형 $1/2$ 이하는 사지 않는다.

## 위쪽 무왜곡과 아래쪽 왜곡

- 가장 높은 유형 $b$ 에서는 $\varphi(b)=b$ 이므로 배분이 유형을 알 때와 같다. 직관 절의 $q_2=2$ 가 이것이다.
- 그 밖의 유형에서는 $\varphi(\theta)\lt\theta$ 이므로 배분이 유형을 알 때보다 작다. 높은 유형의 정보 지대가 낮은 유형의 배분에 비례해 늘므로, 주인은 낮은 유형의 배분을 줄여 정보 지대를 줄인다.

## 경쟁 선별

정리(Rothschild–Stiglitz)[^3]. 위험이 높은 손님과 낮은 손님을 구별하지 못하는 보험회사들이 계약 목록으로 경쟁하는 시장에서, 두 유형에게 같은 계약을 파는 균형은 없다. 두 유형에게 다른 계약을 파는 균형은 위험이 낮은 손님의 비율이 충분히 작을 때만 존재한다.

# 활용

- 가격 차별. 항공권의 등급, 소프트웨어의 기본판과 전문판, 요금제의 데이터 한도는 품질과 값의 메뉴이고, 아래 등급의 품질을 일부러 낮추는 것이 아래쪽 왜곡이다.
- 보험. 공제액이 큰 싼 보험과 공제액이 작은 비싼 보험을 함께 팔아 사고 위험이 낮은 사람이 앞의 것을 고르게 한다.
- 최적 과세. Mirrlees 는 정부가 사람의 생산성을 모르고 소득만 볼 때 소득에 매기는 세금표를 선별 문제로 풀었다[^4]. 생산성 분포에 위끝이 있으면 그 위끝에서 한계세율이 $0$ 이라는 결과는 위쪽 무왜곡과 같은 계산에서 나온다.
- 규제. 규제 기관이 독점 기업의 비용을 모를 때 가격과 보조금의 메뉴를 정하는 Baron–Myerson 모형이 같은 계산을 쓴다[^5].
- [신호 게임](signaling-games.md)과의 차이. 신호 게임에서는 정보가 있는 쪽이 먼저 행동하고, 선별에서는 정보가 없는 쪽이 먼저 목록을 내놓는다.

[^1]: M. Mussa, S. Rosen, "Monopoly and product quality", Journal of Economic Theory 18 (1978), 301–317, https://doi.org/10.1016/0022-0531(78)90085-6
[^2]: E. Maskin, J. Riley, "Monopoly with incomplete information", The RAND Journal of Economics 15 (1984), 171–196, https://doi.org/10.2307/2555674
[^3]: M. Rothschild, J. Stiglitz, "Equilibrium in competitive insurance markets: an essay on the economics of imperfect information", The Quarterly Journal of Economics 90 (1976), 629–649, https://doi.org/10.2307/1885326
[^4]: J. A. Mirrlees, "An exploration in the theory of optimum income taxation", The Review of Economic Studies 38 (1971), 175–208, https://doi.org/10.2307/2296779
[^5]: D. P. Baron, R. B. Myerson, "Regulating a monopolist with unknown costs", Econometrica 50 (1982), 911–930, https://doi.org/10.2307/1912769

# 연관 문서

## 선수지식

- [계시 원리](revelation-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability
