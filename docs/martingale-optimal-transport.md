# Martingale 최적 수송

# 개요

**Martingale 최적 수송(martingale optimal transport)** 은 두 시각의 가격 분포만 알 때, 그 사이에 가격이 공정한 내기처럼 움직인다는 조건 아래에서 어떤 값의 기댓값이 가질 수 있는 가장 작은 값과 가장 큰 값을 구하는 문제다. 주가가 한 달 뒤 $90$ 이나 $110$, 두 달 뒤 $70, 90, 110, 130$ 가운데 하나이고, 각 확률은 옵션 가격에서 읽는다. 두 시각 가격 차의 절댓값을 주는 계약의 값은 두 가격이 어떻게 함께 움직이는지에 달려 있고, 분포 둘만으로는 정해지지 않는다.

Martingale 최적 수송은 두 분포를 주변분포로 갖고 둘째 가격의 조건부 평균이 첫째 가격인 결합 가운데서 기댓값을 최소화하고 최대화한다. 그 두 값이 어떤 가격 모형을 쓰더라도 차익 없이 매길 수 있는 계약 가격의 범위다.

# 직관

한 달 뒤 주가 $S_1$ 은 $90$ 과 $110$ 이 각각 확률 $1/2$, 두 달 뒤 주가 $S_2$ 는 $70, 90, 110, 130$ 이 각각 확률 $1/4$ 이다. 계약은 두 달 뒤 $\vert S_2-S_1\vert$ 를 준다. [최적 수송](optimal-transport.md)처럼 $S_1$ 의 질량을 $S_2$ 의 자리로 옮기는 방식만 정하면, $90$ 을 $70$ 과 $90$ 으로, $110$ 을 $110$ 과 $130$ 으로 반씩 보낼 때 가장 작다. 이때 이동 거리는 확률 $1/2$ 로 $20$, 확률 $1/2$ 로 $0$ 이어서 기댓값이 $10$ 이다. 반대로 $90$ 을 $110$ 과 $130$ 으로, $110$ 을 $70$ 과 $90$ 으로 보내면 이동 거리가 $20$ 과 $40$ 이 반씩이어서 기댓값이 $30$ 으로 가장 크다.

첫 방식에서 $S_1=90$ 이었던 주가는 두 달 뒤 평균 $80$ 이 된다. 이자를 $0$ 으로 두면, 이런 모형에서는 한 달 뒤 가격이 $90$ 일 때 주식을 팔고 두 달 뒤 되사면 평균 $10$ 을 번다. 차익이 없으려면 $S_1=x$ 일 때 $S_2$ 의 조건부 평균이 $x$ 여야 한다.

이 조건을 더하면 $90$ 에서 출발한 질량은 평균이 $90$ 이 되게 나뉘어야 한다. $90$ 을 $70$ 과 $110$ 으로, $110$ 을 $90$ 과 $130$ 으로 반씩 보내면 모든 이동이 $20$ 이어서 기댓값이 $20$ 이다.

다른 방식으로, $S_1=90$ 에서 출발한 질량은 다음 비율로 나누고, $S_1=110$ 에서 출발한 질량은 좌우를 뒤집은 비율로 나눈다.

| 도착 | $70$ | $90$ | $110$ | $130$ |
| - | - | - | - | - |
| $90$ 에서 | $1/3$ | $1/2$ | $0$ | $1/6$ |
| $110$ 에서 | $1/6$ | $0$ | $1/2$ | $1/3$ |

$90$ 에서 출발한 쪽의 평균은 $70/3+45+130/6=90$ 이고, 도착 자리마다 받는 질량은 두 줄의 평균이라 모두 $1/4$ 이다. 출발점마다 기대 이동 거리는 $20/3+40/6=40/3$ 이므로 전체 기댓값도 $40/3$ 이다.

조건을 만족하는 방식은 자유도가 둘인 유한 선형계획이고, 그 최솟값이 $40/3$, 최댓값이 $20$ 이다. 최댓값이 $20$ 인 이유는 아래 쌍대성 절에서 헤지로 보인다. 그래서 계약 가격의 범위가 $\lbrack 10,30\rbrack$ 에서 $\lbrack 40/3,20\rbrack$ 으로 좁아진다.

# 정의

## Martingale 결합

$\mu,\nu$ 를 평균이 유한한 실수 위의 확률측도라 하고 $\Pi(\mu,\nu)$ 를 주변분포가 $\mu,\nu$ 인 [결합](coupling.md)의 집합이라 한다. $(X,Y)\sim\pi\in\Pi(\mu,\nu)$ 가 다음을 만족하면 $\pi$ 를 **martingale 결합(martingale coupling)** 이라 한다.

$$
E_\pi\lbrack Y\mid X\rbrack=X
$$

곧 두 시각 과정 $(X,Y)$ 가 [Martingale](martingales.md)이다. 모든 유계 연속함수 $h$ 에 대해 $E_\pi\lbrack h(X)(Y-X)\rbrack=0$ 인 것과 동치다. Martingale 결합 전체의 집합을 $\mathcal M(\mu,\nu)$ 로 쓴다.

직관 절의 예에서 두 분포는 다음과 같다.

$$
\begin{aligned}
\mu&=\tfrac12(\delta_{90}+\delta_{110})\cr
\nu&=\tfrac14(\delta_{70}+\delta_{90}+\delta_{110}+\delta_{130})
\end{aligned}
$$

$\delta_a$ 는 점 $a$ 에 질량 $1$ 을 둔 측도다.

$90$ 을 $70$ 과 $110$ 으로 반씩 보내는 결합은 $X=90$ 일 때 $Y$ 의 평균이 $90$ 이므로 $\mathcal M(\mu,\nu)$ 에 속하고, $90$ 을 $70$ 과 $90$ 으로 보내는 결합은 속하지 않는다.

## Martingale 최적 수송 문제

측정 가능한 함수 $c\colon\mathbb R^2\to\mathbb R$ 에 대해 다음 두 값을 구하는 문제를 **martingale 최적 수송 문제(martingale optimal transport problem)** 라 한다.

$$
\begin{aligned}
\underline P(c)&=\inf_{\pi\in\mathcal M(\mu,\nu)}\int c\thinspace d\pi\cr
\overline P(c)&=\sup_{\pi\in\mathcal M(\mu,\nu)}\int c\thinspace d\pi
\end{aligned}
$$

$c(x,y)$ 는 첫 가격이 $x$, 둘째 가격이 $y$ 일 때 계약이 주는 돈이다. 직관 절의 예에서 $c(x,y)=\vert y-x\vert$ 이고 $\underline P(c)=40/3$, $\overline P(c)=20$ 이다.

최적 수송의 Kantorovich 문제와 다른 점은 제약 $E_\pi\lbrack Y\mid X\rbrack=X$ 하나다. 이 제약도 $\pi$ 에 대해 선형이므로 문제는 여전히 [선형계획법](linear-programming.md)이고, 주변분포가 유한 개의 점에 놓이면 유한한 선형계획이다.

# 성질

## Strassen 정리

$\mathcal M(\mu,\nu)$ 가 비어 있지 않은 것과 $\mu$ 가 $\nu$ 보다 [볼록 순서](stochastic-dominance.md)(convex order)에서 작은 것, 곧 모든 볼록함수 $\varphi$ 에 대해 $\int\varphi\thinspace d\mu\le\int\varphi\thinspace d\nu$ 인 것이 동치다[^1].

한쪽은 조건부 [Jensen 부등식](jensen-inequality.md)이다. $E\lbrack Y\mid X\rbrack=X$ 이면 볼록함수 $\varphi$ 에 대해 다음이 성립한다.

$$
\begin{aligned}
E\varphi(Y)&=E\bigl\lbrack E\lbrack\varphi(Y)\mid X\rbrack\bigr\rbrack\cr
&\ge E\bigl\lbrack\varphi(E\lbrack Y\mid X\rbrack)\bigr\rbrack\cr
&=E\varphi(X)
\end{aligned}
$$

둘째 줄이 조건부 Jensen 부등식이고, 셋째 줄은 martingale 조건을 넣은 것이다. 반대쪽, 곧 볼록 순서에서 martingale 결합을 만드는 쪽이 Strassen 의 정리다.

실수 위에서는 평균이 같고 모든 $K$ 에서 $\int(x-K)^+d\mu\le\int(y-K)^+d\nu$ 이면 볼록 순서가 성립한다. 직관 절의 예에서 $K=100$ 이면 왼쪽이 $5$, 오른쪽이 $10$ 이다. 금융에서는 행사가격 $K$ 인 콜옵션의 가격이 만기가 늦을수록 크다는 조건이다.

## 일반 수송과의 비교

$\mathcal M(\mu,\nu)\subseteq\Pi(\mu,\nu)$ 이므로 다음이 성립한다.

$$
\inf_{\pi\in\Pi(\mu,\nu)}\int c\thinspace d\pi\le\underline P(c)\le\overline P(c)\le\sup_{\pi\in\Pi(\mu,\nu)}\int c\thinspace d\pi
$$

직관 절의 예에서 네 값은 $10\le 40/3\le 20\le 30$ 이다. 일반 수송의 최소 비용 결합인 단조 결합은 $X$ 가 작을수록 $Y$ 도 작게 짝짓고, 조건부 평균을 맞추지 않으므로 보통 $\mathcal M(\mu,\nu)$ 에 속하지 않는다. 단조 결합에 대응하는 martingale 결합으로 Beiglböck–Juillet 의 [left-curtain 결합](left-curtain-coupling.md)이 있다[^2].

## 쌍대성과 헤지 전략

$\overline P(c)$ 의 쌍대 문제는 다음이다.

$$
\begin{aligned}
\overline D(c)=\inf\Big\lbrace&\int\varphi\thinspace d\mu+\int\psi\thinspace d\nu\thinspace :\cr
&\varphi(x)+\psi(y)+h(x)(y-x)\ge c(x,y)\ \text{모든 }x,y\Big\rbrace
\end{aligned}
$$

하한은 $\varphi,\psi,h$ 세 함수 전체에 걸쳐 잡는다.

일반 수송의 쌍대에 항 $h(x)(y-x)$ 가 더해졌다. 금융에서 $\varphi(S_1)$, $\psi(S_2)$ 는 처음에 사 두는 옵션의 보상이고, $h(S_1)(S_2-S_1)$ 은 첫 시각에 주식 $h(S_1)$ 주를 사서 둘째 시각까지 들고 있는 손익이다. 제약은 이 묶음이 어떤 가격 경로에서도 계약의 보상 이상을 준다는 뜻이다.

$\pi\in\mathcal M(\mu,\nu)$ 에 대해 제약식을 적분하면 $h$ 항의 기댓값이 $0$ 이므로 $\overline P(c)\le\overline D(c)$ 다. $c$ 가 상반연속이고 $\vert c(x,y)\vert\le a(x)+b(y)$ 인 적분가능한 $a,b$ 가 있으면 등호가 성립한다(Beiglböck–Henry-Labordère–Penkner)[^3]. 쌍대 문제의 최솟값은 일반 수송과 달리 달성되지 않을 수 있다[^4].

직관 절의 예에서 $d=S_2-S_1$ 로 두면 $(\vert d\vert-20)^2\ge 0$ 에서 $\vert d\vert\le\frac{d^2}{40}+10$ 이다. $d^2=S_2^2-S_1^2-2S_1(S_2-S_1)$ 을 넣으면 다음 헤지가 나온다.

$$
\vert S_2-S_1\vert\le 10-\frac{S_1^2}{40}+\frac{S_2^2}{40}-\frac{S_1}{20}(S_2-S_1)
$$

주식 거래 항의 기댓값은 $0$ 이고 $E S_1^2=10100$, $E S_2^2=10500$ 이므로 이 묶음의 가격은 다음과 같다.

$$
10+\frac{E S_2^2-E S_1^2}{40}=10+\frac{400}{40}=20
$$

등호는 $\vert d\vert=20$ 일 때 성립한다. 직관 절에서 모든 이동이 $20$ 인 결합에서 등호가 성립하므로 $\overline P(c)=\overline D(c)=20$ 이다.

# 활용

- 모형에 의존하지 않는 가격 한계. 만기가 다른 콜옵션 가격들로 각 만기의 주가 분포를 정하고, 그 분포들 사이의 martingale 결합 전체에 걸쳐 이색 옵션 가격의 범위와 그 끝값을 주는 헤지를 구한다. 콜옵션 가격 $C(K)=E(S-K)^+$ 를 행사가격 $K$ 로 두 번 미분하면 $S$ 의 밀도가 나온다는 Breeden–Litzenberger 공식(Breeden–Litzenberger formula)이 주변분포를 준다[^5].
- [Skorokhod 매장](skorokhod-embedding.md). 연속시간에서 martingale 결합은 [Brown 운동](brownian-motion.md)을 정지시간에 멈춘 값으로 실현된다. Hobson 은 Azéma–Yor 매장(Azéma–Yor embedding)으로 lookback 옵션의 가격 상한과 그 헤지를 구했다[^6]. [Root 매장](root-embedding.md)은 실현 분산에 대한 옵션의 가격 하한을 준다[^7].
- 모형 위험. [Black–Scholes 방정식](black-scholes-equation.md) 같은 특정 모형의 가격이 $\lbrack\underline P(c),\overline P(c)\rbrack$ 안의 어디에 있는지로, 같은 옵션 가격에 맞춘 다른 모형들이 줄 수 있는 가격의 폭을 잰다.

[^1]: V. Strassen, "The existence of probability measures with given marginals", The Annals of Mathematical Statistics 36 (1965), 423–439, https://doi.org/10.1214/aoms/1177700153
[^2]: M. Beiglböck, N. Juillet, "On a problem of optimal transport under marginal martingale constraints", The Annals of Probability 44 (2016), 42–106.
[^3]: M. Beiglböck, P. Henry-Labordère, F. Penkner, "Model-independent bounds for option prices — a mass transport approach", Finance and Stochastics 17 (2013), 477–501.
[^4]: M. Beiglböck, M. Nutz, N. Touzi, "Complete duality for martingale optimal transport on the line", The Annals of Probability 45 (2017), 3038–3074.
[^5]: D. T. Breeden, R. H. Litzenberger, "Prices of state-contingent claims implicit in option prices", The Journal of Business 51 (1978), 621–651.
[^6]: D. G. Hobson, "Robust hedging of the lookback option", Finance and Stochastics 2 (1998), 329–347.
[^7]: A. M. G. Cox, J. Wang, "Root's barrier: construction, optimality and applications to variance options", The Annals of Applied Probability 23 (2013), 859–894.

# 연관 문서

## 선수지식

- [최적 수송](optimal-transport.md)
- [확률 지배](stochastic-dominance.md)
- [Martingale](martingales.md)

## 더 알아보기

- [Left-curtain 결합](left-curtain-coupling.md)

#probability #optimization #measure_theory
