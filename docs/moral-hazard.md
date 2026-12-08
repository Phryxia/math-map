# 도덕적 해이

# 개요

**도덕적 해이(moral hazard)** 는 일을 맡긴 쪽이 맡은 쪽의 노력을 볼 수 없어서, 결과에 따라 보수를 달리 주어야만 노력을 끌어낼 수 있는 상황이다. 가게 주인은 점원이 손님을 얼마나 성의 있게 대하는지 볼 수 없고 그날 매출만 본다. 매출은 노력 말고도 날씨와 운에 따라 달라지므로, 매출에 따라 임금을 주면 점원이 운의 위험까지 떠안는다.

이 문서는 노력을 끌어내는 조건과 점원이 참여하는 조건을 함께 만족하는 임금 가운데 기대 임금이 가장 작은 것을 계산하고, 그 임금이 결과의 어떤 정보에 의존하는지를 정한다.

# 직관

점원이 열심히 일하면 매출이 높을 확률이 $0.8$, 대충 일하면 $0.4$ 다. 점원은 임금 $w$ 에서 $\sqrt w$ 만큼 만족하고, 열심히 일하면 그 노고로 만족이 $0.2$ 줄어든다. 다른 가게에 가면 만족 $1$ 을 얻을 수 있다. 주인은 점원이 열심히 일하게 하고 싶다.

주인이 노력을 볼 수 있으면 열심히 일하는 조건으로 고정 임금을 준다. $\sqrt w-0.2=1$ 이면 되므로 $w=1.44$ 다.

노력을 볼 수 없으면 고정 임금을 받는 점원은 대충 일해도 같은 돈을 받으므로 대충 일한다. 그래서 매출이 높을 때 $w_H$, 낮을 때 $w_L$ 을 준다. $u_H=\sqrt{w_H}$, $u_L=\sqrt{w_L}$ 로 쓰면, 열심히 일하는 편이 낫다는 조건과 이 가게에 오는 편이 낫다는 조건은 다음과 같다.

$$
\begin{aligned}
0.8u_H+0.2u_L-0.2&\ge 0.4u_H+0.6u_L\cr
0.8u_H+0.2u_L-0.2&\ge 1
\end{aligned}
$$

첫째 식은 $u_H-u_L\ge 0.5$ 다. 두 식을 등호로 풀면 $u_H=1.3$, $u_L=0.8$ 이고 임금은 $w_H=1.69$, $w_L=0.64$ 다. 기대 임금은 $0.8\cdot 1.69+0.2\cdot 0.64=1.48$ 로, 노력을 볼 때의 $1.44$ 보다 $0.04$ 크다. 점원의 만족은 기댓값으로 같지만 임금이 흔들리므로, 주인은 그 흔들림을 받아들이게 하는 값 $0.04$ 를 더 낸다.

# 정의

## 주인–대리인 모형

**주인–대리인 모형(principal–agent model)** 은 다음으로 이루어진다.

- 대리인이 고르는 행동 $e\in E$ 와 그 비용 $c(e)$. 주인은 $e$ 를 보지 못한다.
- 행동 $e$ 아래 결과 $x$ 의 확률밀도 또는 확률 $f(x\mid e)$. 주인은 $x$ 를 본다.
- 결과에 따른 임금 $w(x)$ 를 정하는 **계약(contract)**.
- 대리인의 이득 $u(w)-c(e)$. $u$ 는 [기대효용](expected-utility.md)의 효용함수이고, 증가하는 오목함수다. 대리인이 다른 곳에서 얻는 이득을 $\bar u$ 로 둔다.
- 주인의 이득 $x-w(x)$ 의 기댓값.

직관 절에서 $E=\lbrace 0,1\rbrace$, $c(1)=0.2$, $c(0)=0$, $x$ 는 높음과 낮음 둘이고, $u(w)=\sqrt w$, $\bar u=1$ 이다.

## 유인 조건과 참여 조건

주인이 행동 $e^\ast$ 를 끌어내는 계약을 찾는 문제는 다음과 같다.

$$
\begin{aligned}
\min_w\thinspace & E\lbrack w(x)\mid e^\ast\rbrack\cr
\text{s.t.}\thinspace & E\lbrack u(w(x))\mid e^\ast\rbrack-c(e^\ast)\ge E\lbrack u(w(x))\mid e\rbrack-c(e)\quad(e\in E)\cr
& E\lbrack u(w(x))\mid e^\ast\rbrack-c(e^\ast)\ge\bar u
\end{aligned}
$$

첫째 줄의 부등식들을 **유인 조건(incentive constraint)**, 둘째 줄을 **참여 조건(participation constraint)** 이라 한다. 주인이 행동을 볼 수 있을 때의 해를 **최선(first best)**, 유인 조건까지 넣은 해를 **차선(second best)** 이라 한다. 직관 절에서 최선의 기대 임금은 $1.44$, 차선은 $1.48$ 이다.

# 성질

## 위험 중립인 대리인

정리. $u(w)=w$ 이고 임금에 아래 한계가 없으면, 주인은 결과 전부를 대리인에게 주고 고정액 $k$ 를 받는 계약 $w(x)=x-k$ 로 최선을 얻는다.

대리인이 결과를 전부 가지면 $E\lbrack x\mid e\rbrack-c(e)$ 를 최대로 하는 행동, 곧 최선의 행동을 고른다. $k$ 를 참여 조건이 등호가 되도록 잡으면 주인의 이득도 최선과 같다. 대리인이 위험을 싫어하거나 임금이 $0$ 아래로 내려갈 수 없으면 이 계약이 막히고, 차선이 최선보다 나빠진다.

## Mirrlees–Holmström 조건

정리(Mirrlees, Holmström)[^1][^2]. 행동이 $e_0\lt e_1$ 둘이고 $e_1$ 을 끌어낼 때, 차선의 계약은 Lagrange 승수 $\lambda\ge 0$, $\mu\ge 0$ 에 대해 다음을 만족한다.

$$
\frac{1}{u'(w(x))}=\lambda+\mu\left(1-\frac{f(x\mid e_0)}{f(x\mid e_1)}\right)
$$

[Lagrange 승수법](lagrange-multipliers.md)으로 참여 조건에 $\lambda$, 유인 조건에 $\mu$ 를 붙이고 $w(x)$ 마다 미분하면 이 식이 나온다. 임금은 결과 $x$ 가 높은 노력에서 나왔을 가능성이 높을수록, 곧 우도비 $f(x\mid e_1)/f(x\mid e_0)$ 이 클수록 크다. 직관 절에서 우도비는 매출이 높으면 $2$, 낮으면 $1/3$ 이다.

임금이 결과에 단조롭게 늘려면 우도비가 $x$ 에 대해 증가해야 한다. 이 조건을 **단조 우도비 성질(monotone likelihood ratio property)** 이라 한다.

## 위험 비용

차선의 기대 임금은 최선보다 작지 않다. 차선의 계약에서 대리인의 기대 만족 $E\lbrack u(w)\rbrack$ 은 최선과 같은데 임금이 흔들리므로, [Jensen 부등식](jensen-inequality.md)에 의해 $u$ 가 오목하면 $E\lbrack w\rbrack\ge u^{-1}(E\lbrack u(w)\rbrack)$ 이다. 직관 절에서 $u^{-1}(1.2)=1.44$ 이고 $E\lbrack w\rbrack=1.48$ 이다.

## 정보성 원리

정리(Holmström)[^2]. 결과 $x$ 말고 신호 $y$ 도 볼 수 있을 때, 차선의 계약이 $y$ 에 의존하는 것과 $y$ 가 $x$ 에 더해 행동에 관한 정보를 주는 것은 동치다. $y$ 가 정보를 주지 않는다는 것은 우도비 $f(x,y\mid e_0)/f(x,y\mid e_1)$ 이 $x$ 만의 함수라는 뜻이다.

같은 시장의 다른 가게 매출이 날씨의 영향을 드러내면 그 매출을 임금에 넣어 점원이 지는 운의 위험을 줄일 수 있다. 이것이 상대 평가의 근거다.

# 활용

- 성과급과 경영자 보수. 주가와 함께 같은 업종의 주가를 넣는 상대 성과 보수가 정보성 원리를 쓴다.
- 보험. 보험에 든 사람은 사고를 막는 노력을 덜 한다. 공제액과 보험료 할증은 사고라는 결과에 따라 부담을 달리 주는 계약이다.
- 소작. 수확을 지주와 소작인이 나누는 계약은 위험의 나눔과 노력의 유인 사이에서 정해진 차선이다.
- 선형 계약. Holmström 과 Milgrom 은 대리인이 시간에 걸쳐 노력을 조절하는 모형에서 결과에 선형인 계약이 최적임을 보였다[^3].
- [선별](screening.md)과의 차이. 선별에서 주인이 모르는 것은 계약 전에 정해진 대리인의 유형이고, 도덕적 해이에서는 계약 뒤에 대리인이 고르는 행동이다.

[^1]: J. A. Mirrlees, "The theory of moral hazard and unobservable behaviour: Part I", The Review of Economic Studies 66 (1999), 3–21, https://doi.org/10.1111/1467-937X.00075
[^2]: B. Holmström, "Moral hazard and observability", The Bell Journal of Economics 10 (1979), 74–91, https://doi.org/10.2307/3003320
[^3]: B. Holmström, P. Milgrom, "Aggregation and linearity in the provision of intertemporal incentives", Econometrica 55 (1987), 303–328, https://doi.org/10.2307/1913238

# 연관 문서

## 선수지식

- [Lagrange 승수법](lagrange-multipliers.md)
- [기대효용](expected-utility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability
