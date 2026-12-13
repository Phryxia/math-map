# Black 공식

# 개요

**Black 공식(Black formula)** 은 선물가격이나 선도가격처럼 지금 돈을 내지 않고 정하는 가격을 기초로 한 유럽형 옵션의 가격 공식이다. 1 년 뒤 원유를 배럴당 $100$ 에 사기로 한 선물 계약에 대한 옵션은 기초자산이 현물이 아니어서, 현물 주가를 기초로 한 [Black–Scholes 방정식](black-scholes-equation.md)의 공식을 그대로 쓰면 이자율이 표류로 두 번 들어간다. Black 공식은 선도가격이 표류 없이 움직인다는 데서 출발해, Black–Scholes 공식에서 주가 자리에 할인한 선도가격을 넣은 꼴로 가격을 낸다.

# 직관

1 년 뒤 인도하는 원유 선물의 가격이 오늘 $100$ 이고, 행사가 $100$ 인 1 년 만기 콜이 있다고 하자. 선물 계약은 맺을 때 돈을 주고받지 않으므로, 위험중립 측도 아래에서 선물가격의 기댓값은 지금 가격 그대로다. 기댓값이 지금 가격보다 크다면 공짜로 맺은 계약이 기댓값으로 이익을 내게 되기 때문이다. 그래서 선물가격은 표류가 $0$ 이고 변동성이 $\sigma$ 인 [기하 Brown 운동](geometric-brownian-motion.md)으로 둔다.

만기에 받는 $(F_1-100)^+$ 의 기댓값은 무위험 수익률이 $0$ 인 Black–Scholes 공식과 같다. $\sigma=0.2$ 이면 $7.966$ 이다. 이 돈은 1 년 뒤에 받으므로 연속 복리 이자율 $0.05$ 로 할인하면 $e^{-0.05}\times 7.966=7.577$ 이다.

# 정의

## Black 공식

시각 $T$ 의 선도가격 $F_t$ 가 적절한 측도 아래에서 $dF_t=\sigma F_t\thinspace dW_t$ 를 따른다고 하자. 만기 $T$, 행사가 $K$ 인 콜과 풋의 가격은 다음과 같다.[^1]

$$
\begin{aligned}
C&=D\bigl(F_0\Phi(d_1)-K\Phi(d_2)\bigr)\cr
P&=D\bigl(K\Phi(-d_2)-F_0\Phi(-d_1)\bigr)
\end{aligned}
$$

$D$ 는 보수를 받는 날까지의 할인 인자이고, $d_1$, $d_2$ 는 다음과 같다.

$$
\begin{aligned}
d_1&=\frac{\log(F_0/K)+\sigma^2T/2}{\sigma\sqrt T}\cr
d_2&=d_1-\sigma\sqrt T
\end{aligned}
$$

$\Phi$ 는 [정규분포](normal-distribution.md)의 분포함수다. $\Phi(d_2)$ 는 만기에 $F_T\gt K$ 일 확률이고, 괄호 전체는 만기 보수 $(F_T-K)^+$ 의 기댓값이다. 표류가 없으므로 $d_1$ 의 분자에 이자율 항이 없다. 시장 가격에 맞는 $\sigma$ 를 **Black 내재 변동성(Black implied volatility)** 이라 한다.

직관 절의 예는 $F_0=K=100$, $\sigma=0.2$, $T=1$ 이어서 $d_1=0.1$, $d_2=-0.1$ 이고 $D=e^{-0.05}$ 다.

# 성질

## Black–Scholes 공식과의 관계

배당이 없는 주식의 선도가격은 $F_0=S_0e^{rT}$ 이고 $D=e^{-rT}$ 이다. 이것을 넣으면 $DF_0=S_0$ 이고 $\log(F_0/K)=\log(S_0/K)+rT$ 이어서 $d_1$ 이 Black–Scholes 공식의 $d_+$ 와 같아진다. 그래서 Black 공식은 Black–Scholes 공식과 같다. 거꾸로 Black 공식은 Black–Scholes 공식에서 $S_0$ 를 $DF_0$ 으로 바꾼 것이다.

선물 옵션에 Black–Scholes 공식을 그대로 쓰면 선물가격 $F_0$ 을 주가 자리에 넣게 된다. 그러면 공식이 선물가격에 표류 $r$ 을 다시 붙여, 이미 $F_0$ 에 들어 있는 이자를 한 번 더 센다.

## 측도와 할인 인자

$D$ 와 $F$ 를 함께 다루려면 측도를 맞춰야 한다. 만기 $T$ 에 $1$ 을 주는 할인채의 오늘 가격을 $P(0,T)$ 라 하고, 이 할인채를 기준 자산으로 삼는 측도를 $T$ 선도 측도라 한다. 그 측도의 기댓값을 $\mathbb E^T$ 로 적으면, 선도가격 $F_t$ 가 [Martingale](martingales.md) 이고 옵션 가격은 다음과 같다.

$$
C=P(0,T)\thinspace\mathbb E^T\bigl\lbrack(F_T-K)^+\bigr\rbrack
$$

$F_T$ 가 로그정규이면 이 기댓값이 Black 공식의 괄호이고 $D=P(0,T)$ 다. 할인을 기댓값 밖으로 뺄 수 있는 것은 기준 자산을 할인채로 바꿨기 때문이다. 그래서 금리가 무작위로 움직여도 공식이 그대로 쓰인다.

## 선물과 선도

선물은 날마다 가격 변화를 주고받고 선도는 만기에 한 번 정산한다. 금리가 정해진 함수이면 둘의 가격이 같다. 금리가 무작위이면 선물가격은 위험중립 측도 아래의 Martingale 이고 선도가격은 선도 측도 아래의 Martingale 이어서 둘이 갈린다. Black 은 금리가 정해진 경우에 공식을 유도했다.[^1]

# 활용

- 금리 캡. 기간 $\delta$ 의 금리를 $K$ 로 묶는 캡렛은 선도금리 $F$ 에 대한 콜이고, 가격은 $\delta P(0,T+\delta)$ 에 Black 공식의 괄호를 곱한 것이다. 선도금리와 행사 금리가 $0.03$, $\delta=0.25$, $T=1$, $\sigma=0.2$, $P(0,1.25)=0.963$ 이면 괄호가 $0.03\times 0.0797$ 이고 캡렛 가격은 원금의 약 $0.000575$ 다.
- 스왑션. 스왑 금리는 이표 지급일의 할인채 가격을 더한 연금(annuity)을 기준 자산으로 하는 측도에서 Martingale 이고, 스왑션 가격은 연금 가치에 Black 공식의 괄호를 곱한 것이다.
- 내재 변동성의 호가. 선물 옵션, 캡, 스왑션의 시장은 가격 대신 Black 내재 변동성으로 호가하고, [SABR 모형](sabr-model.md)(stochastic alpha beta rho)은 이 변동성을 근사식으로 낸다. 금리가 $0$ 근처이면 [Bachelier 모형](bachelier-model.md)의 정규 변동성으로 호가한다.

[^1]: Fischer Black, "The pricing of commodity contracts", *Journal of Financial Economics* 3 (1976), 167–179.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

- [Garman–Kohlhagen 모형](garman-kohlhagen-model.md)
- [LIBOR 시장 모형](libor-market-model.md)

#probability #analysis
