# Left-curtain 결합

# 개요

**Left-curtain 결합(left-curtain coupling)** 은 두 분포 사이의 [martingale](martingales.md) 결합 가운데, 왼쪽에서 출발하는 질량부터 차례로 출발점 가까이에 되도록 좁게 퍼뜨려 만드는 결합이다. 한 달 뒤 주가가 $90$ 이나 $110$ 이고 두 달 뒤 주가가 $70, 90, 110, 130$ 가운데 하나일 때, 평균을 지키며 두 시각을 잇는 방식은 무수히 많고 그 가운데 하나를 골라야 계산을 할 수 있다.

Left-curtain 결합은 $90$ 에서 출발한 질량을 먼저 $90$ 근처에 놓고 남은 자리를 $110$ 에 주는 규칙으로 하나를 정한다. 이렇게 정한 결합은 $(S_2-S_1)^3$ 같은 보상의 기댓값을 가장 작게 하는 결합이다.

# 직관

한 달 뒤 주가 $S_1$ 은 $90$ 과 $110$ 이 각각 확률 $1/2$, 두 달 뒤 주가 $S_2$ 는 $70, 90, 110, 130$ 이 각각 확률 $1/4$ 이다. [Martingale 최적 수송](martingale-optimal-transport.md) 문서처럼 $S_1=x$ 일 때 $S_2$ 의 평균이 $x$ 가 되도록 $S_1$ 의 질량을 $S_2$ 의 자리로 나누어 보낸다.

왼쪽인 $90$ 의 질량 $1/2$ 부터 보낸다. 되도록 움직이지 않게 하려고 $90$ 자리의 질량 $1/4$ 을 먼저 다 쓴다. 남은 $1/4$ 은 평균이 $90$ 이어야 하므로 $90$ 에서 같은 거리 $20$ 에 있는 가장 가까운 두 자리 $70$ 과 $110$ 에 $1/8$ 씩 보낸다.

$110$ 의 질량 $1/2$ 은 남은 자리로 간다. $70$ 에 $1/8$, $110$ 에 $1/8$, $130$ 에 $1/4$ 이 남아 있다. 이 셋의 평균을 확인하면 다음과 같다.

$$
\begin{aligned}
\frac{70\cdot\frac18+110\cdot\frac18+130\cdot\frac14}{1/2}
&=\frac{8.75+13.75+32.5}{1/2}\cr
&=110
\end{aligned}
$$

그래서 평균 조건이 저절로 맞는다. 출발점마다 조건부 확률로 쓰면 다음 표다. 이것이 left-curtain 결합이다.

| 도착 | $70$ | $90$ | $110$ | $130$ |
| - | - | - | - | - |
| $90$ 에서 | $1/4$ | $1/2$ | $1/4$ | $0$ |
| $110$ 에서 | $1/4$ | $0$ | $1/4$ | $1/2$ |

# 정의

## 볼록 순서와 그림자

질량이 같은 유한측도 $\alpha,\beta$ 가 모든 볼록함수 $\varphi$ 에 대해 $\int\varphi\thinspace d\alpha\le\int\varphi\thinspace d\beta$ 를 만족하면 $\alpha\le_{\mathrm{cx}}\beta$ 로 쓴다. 확률측도의 경우가 [확률 지배](stochastic-dominance.md)의 볼록 순서다.

$\mu\le_{\mathrm{cx}}\nu$ 이고 $\mu'\le\mu$ 가 부분측도일 때, 다음 두 조건을 만족하는 $\eta$ 가운데 볼록 순서에서 가장 작은 것이 하나 존재한다[^1].

$$
\begin{aligned}
&\eta\le\nu\cr
&\mu'\le_{\mathrm{cx}}\eta
\end{aligned}
$$

첫째는 $\eta$ 가 $\nu$ 의 질량 일부만 쓴다는 조건이고, 둘째는 $\mu'$ 에서 $\eta$ 로 평균을 지키며 퍼뜨릴 수 있다는 조건이다. 이 $\eta$ 를 $\mu'$ 의 $\nu$ 안의 **그림자(shadow)** 라 하고 $S^\nu(\mu')$ 로 쓴다. $\delta_a$ 를 점 $a$ 에 질량 $1$ 을 둔 측도라 하면, 직관 절에서 $\mu'=\delta_{90}/2$ 의 그림자는 다음이다.

$$
S^\nu(\mu')=\tfrac18\delta_{70}+\tfrac14\delta_{90}+\tfrac18\delta_{110}
$$

$\nu$ 의 질량을 $90$ 에서 가까운 것부터 쓰므로 퍼짐이 가장 작다.

## Left-curtain 결합

$\mu\le_{\mathrm{cx}}\nu$ 인 실수 위의 확률측도에 대해, 모든 $x$ 에서 다음을 만족하는 martingale 결합 $\pi\in\mathcal M(\mu,\nu)$ 가 하나 존재한다[^1].

$$
\pi\big((-\infty,x\rbrack\times\cdot\big)=S^\nu\big(\mu\vert_{(-\infty,x\rbrack}\big)
$$

왼쪽은 출발점이 $x$ 이하인 질량이 도착하는 분포이고, 오른쪽의 $\mu\vert_{(-\infty,x\rbrack}$ 는 $\mu$ 를 $x$ 이하로 제한한 부분측도다. 이 $\pi$ 를 left-curtain 결합이라 하고 $\pi_{\mathrm{lc}}$ 로 쓴다. $x$ 이하에서 출발한 질량 전체가 $\nu$ 안에서 가장 좁게 퍼지도록 왼쪽부터 자리를 채운다는 뜻이다. 직관 절의 결합에서 $x=90$ 이면 양쪽이 $\delta_{90}/2$ 의 그림자이고, $x=110$ 이면 양쪽이 모두 $\nu$ 다.

# 성질

## 왼쪽 단조성

Martingale 결합 $\pi$ 가 left-curtain 결합인 것과, 다음 꼴의 세 점을 포함하지 않는 집합 $\Gamma$ 에 $\pi$ 가 실려 있는 것이 동치다[^1].

$$
\begin{aligned}
&(x,y^-),\thinspace(x,y^+),\thinspace(x',y')\in\Gamma\cr
&x\lt x'\cr
&y^-\lt y'\lt y^+
\end{aligned}
$$

말로 하면, 왼쪽 출발점 $x$ 가 $y^-$ 와 $y^+$ 로 퍼질 때 오른쪽 출발점 $x'$ 이 그 사이 $y'$ 에 떨어지는 배치다.

이 성질을 **왼쪽 단조성(left-monotonicity)** 이라 한다. 오른쪽에서 출발한 질량은 왼쪽 출발점이 퍼진 구간의 안쪽에 떨어지지 않는다. 직관 절에서 $90$ 은 $\lbrack 70,110\rbrack$ 으로 퍼지고 $110$ 은 $70, 110, 130$ 으로 가므로 그 구간의 안쪽 $90$ 에 떨어지지 않는다.

$\mu$ 에 원자가 없으면 $T_d(x)\le x\le T_u(x)$ 인 두 함수가 있어 $\pi_{\mathrm{lc}}$ 가 두 그래프 위에 실린다. 각 출발점 $x$ 의 질량은 $T_d(x)$ 와 $T_u(x)$ 두 점으로만 나뉜다.

## 최적성

$h$ 가 미분가능하고 $h'$ 이 순볼록이며 $c(x,y)=h(y-x)$ 가 적분 조건을 만족하면, $\pi_{\mathrm{lc}}$ 는 $\int c\thinspace d\pi$ 를 $\mathcal M(\mu,\nu)$ 위에서 최소로 하는 유일한 결합이다(Beiglböck–Juillet)[^1]. $c(x,y)=(y-x)^3$ 과 $c(x,y)=e^{y-x}$ 가 이 꼴이다.

직관 절의 예에서 $c(x,y)=(y-x)^3$ 의 기댓값은 다음과 같다.

$$
\begin{aligned}
&\tfrac12\Big(\tfrac14(-20)^3+\tfrac14\cdot 20^3\Big)\cr
&\quad+\tfrac12\Big(\tfrac14(-40)^3+\tfrac12\cdot 20^3\Big)\cr
&=\tfrac12\cdot 0+\tfrac12(-16000+4000)\cr
&=-6000
\end{aligned}
$$

첫 줄은 $90$ 에서 출발한 질량, 둘째 줄은 $110$ 에서 출발한 질량의 몫이다. 이 예의 martingale 결합은 자유도가 둘이고, 그 전체에서 최솟값을 구해도 $-6000$ 이다. [Martingale 최적 수송](martingale-optimal-transport.md) 문서의 두 결합, 곧 모든 이동이 $20$ 인 결합과 $\vert S_2-S_1\vert$ 의 기댓값이 $40/3$ 인 결합에서는 이 값이 둘 다 $0$ 이다.

Henry-Labordère 와 Touzi 는 $c$ 의 편도함수가 $c_{xyy}\lt 0$ 을 만족하는 비용으로 최적성을 넓혔다[^2]. $c=h(y-x)$ 이면 $x$ 로 한 번, $y$ 로 두 번 미분해 $c_{xyy}=-h'''(y-x)$ 이다. $h'$ 이 순볼록이면 $h'''\gt 0$ 이므로 이 조건과 맞는다.

## 단조 결합과의 대응

[최적 수송](optimal-transport.md)에서 $h$ 가 순볼록인 비용 $h(y-x)$ 의 유일한 최소화 결합은 $x\lt x'$ 이면 $y\le y'$ 로 짝짓는 단조 결합이고, 단조성은 받침의 조건으로 특징지어진다. Left-curtain 결합은 같은 역할을 martingale 결합 사이에서 한다. 단조성 대신 왼쪽 단조성이 받침의 조건이고, 비용 조건은 $h$ 대신 $h'$ 의 볼록성이다. 축을 뒤집으면 오른쪽부터 채우는 right-curtain 결합이 나온다.

# 활용

- Strassen 정리의 구성. 그림자를 왼쪽부터 쌓는 정의가 $\mu\le_{\mathrm{cx}}\nu$ 일 때 martingale 결합 하나를 직접 만든다.
- 옵션 가격의 한계. 두 만기의 콜옵션 가격으로 정한 주변분포 아래에서, $c_{xyy}\lt 0$ 인 보상의 모형에 의존하지 않는 가격 하한이 left-curtain 결합의 기댓값이고 그 결합이 극값을 주는 모형이다[^2].
- Martingale 최적 수송의 수치 계산. 해의 받침이 두 함수의 그래프라는 성질로, 이산 근사의 해를 검사하거나 $T_d$, $T_u$ 를 직접 구하는 방법이 나온다.

[^1]: M. Beiglböck, N. Juillet, "On a problem of optimal transport under marginal martingale constraints", The Annals of Probability 44 (2016), 42–106.
[^2]: P. Henry-Labordère, N. Touzi, "An explicit martingale version of the one-dimensional Brenier theorem", Finance and Stochastics 20 (2016), 635–668.

# 연관 문서

## 선수지식

- [Martingale 최적 수송](martingale-optimal-transport.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization #measure_theory
