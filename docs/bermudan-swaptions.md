# Bermuda 스왑션

# 개요

**Bermuda 스왑션(Bermudan swaption)** 은 미리 정한 여러 날짜 가운데 한 날을 골라, 그날부터 만기까지 고정금리를 내고 변동금리를 받는 계약에 들어갈 수 있는 권리다. 3 년 동안 해마다 그해의 1 년 금리로 이자를 내는 차입자가 있다고 하자. 1 년 뒤나 2 년 뒤 가운데 한 번 남은 기간의 금리를 $0.025$ 로 고정할 권리를 샀다면, 그 권리가 Bermuda 스왑션이다.

금리가 오른 날 바로 고정할지 더 오르기를 기다릴지를 정해야 하므로, 날짜마다 바로 고정한 값과 기다린 값을 비교하는 [최적 정지](optimal-stopping.md) 문제로 가격과 행사 규칙을 함께 정한다.

# 직관

1 년 금리가 지금 $0.03$ 이고, 1 년 뒤에는 $0.04$ 나 $0.02$ 가 되며, 2 년 뒤에는 거기서 $0.01$ 오르거나 내린다. 가격을 낼 때 쓰는 확률은 오르는 쪽과 내리는 쪽이 각각 $1/2$ 이다. 원금은 $1$ 이고, 이자는 해마다 초에 정해진 금리로 그해 말에 낸다.

| 시각 | 가능한 1 년 금리 |
| --- | --- |
| 0 | $0.03$ |
| 1 | $0.04$, $0.02$ |
| 2 | $0.05$, $0.03$, $0.01$ |

2 년 뒤 금리가 $r$ 인 날 마지막 1 년의 금리를 $0.025$ 로 고정하면 3 년 시점에 $r-0.025$ 를 아낀다. 이것을 2 년 시점으로 할인한 $(r-0.025)/(1+r)$ 은 $r$ 이 $0.05$, $0.03$, $0.01$ 일 때 $0.0238$, $0.0049$, $-0.0149$ 다. 마지막 경우는 손해이므로 고정하지 않는다.

1 년 뒤 금리가 $0.04$ 인 날 바로 고정하면 2 년 시점에 $0.04-0.025=0.015$ 를 아낀다. 3 년 시점에는 그해 금리가 $0.05$ 이면 $0.025$, $0.03$ 이면 $0.005$ 를 아낀다. 이것을 1 년 시점으로 할인해 평균하면 다음이 나온다.

$$
\begin{aligned}
&\frac{0.015}{1.04}+\frac{1}{2}\Bigl(\frac{0.025}{1.04\times 1.05}+\frac{0.005}{1.04\times 1.03}\Bigr)\cr
&\approx 0.0144+0.0138=0.0282
\end{aligned}
$$

이날 고정하지 않고 2 년 뒤에 정하면, 2 년 뒤의 두 경우 모두 고정해서 이득이다. 그 값은 $(0.0238+0.0049)/2$ 를 $1.04$ 로 할인한 $0.0138$ 이다. 바로 고정하는 쪽이 크므로 고정한다.

1 년 뒤 금리가 $0.02$ 인 날은 같은 계산으로 바로 고정한 값이 $-0.0098$ 이다. 기다리면 2 년 뒤 금리가 $0.03$ 인 경우에만 고정한다. 그 값은 $0.0049/2$ 를 $1.02$ 로 할인한 $0.0024$ 다. 이날은 기다린다.

오늘의 값은 두 경우의 평균 $(0.0282+0.0024)/2$ 를 $1.03$ 으로 할인한 $0.0148$ 이다. 날짜 하나만 허락한 권리와 비교하면 다음과 같다.

| 권리 | 오늘의 값 | 계산 |
| - | - | - |
| 1 년 뒤에만 고정 | $0.0137$ | $0.0282/2$ 를 할인 |
| 2 년 뒤에만 고정 | $0.0078$ | $(0.0138+0.0024)/2$ 를 할인 |
| 날짜를 고름 | $0.0148$ | 위의 역방향 계산 |

날짜를 고를 수 있는 권리는 둘 가운데 큰 것보다 약 $0.0012$ 비싸다. 그 차이는 금리가 $0.02$ 인 날 기다린 몫 $0.0024/2$ 를 할인한 값이다.

# 정의

## 금리 스왑

시점 $T_0\lt T_1\lt\cdots\lt T_n$, 기간 $\delta_i=T_{i+1}-T_i$, 할인채 가격 $P(t,T)$, 선도금리 $L_i$ 는 [LIBOR 시장 모형](libor-market-model.md)(London interbank offered rate)의 정의를 따른다. 기간 $\lbrack T_k,T_n\rbrack$ 의 **지급자 스왑(payer swap)** 은 $i=k,\dots,n-1$ 마다 $T_{i+1}$ 에 고정금리 $K$ 로 $\delta_iK$ 를 내고 변동금리로 $\delta_iL_i(T_i)$ 를 받는 계약이다.

먼저 연금 $A_k$ 와 스왑 금리 $S_k$ 를 둔다.

$$
\begin{aligned}
A_k(t)&=\sum_{i=k}^{n-1}\delta_iP(t,T_{i+1})\cr
S_k(t)&=\frac{P(t,T_k)-P(t,T_n)}{A_k(t)}
\end{aligned}
$$

$A_k$ 는 각 이표일에 $\delta_i$ 를 주는 묶음의 가격이고, $S_k$ 는 이 스왑의 가치를 $0$ 으로 만드는 고정금리다. 시각 $t\le T_k$ 에서 지급자 스왑의 가치는 다음과 같다.

$$
\begin{aligned}
U_k(t)&=P(t,T_k)-P(t,T_n)-KA_k(t)\cr
&=A_k(t)\bigl(S_k(t)-K\bigr)
\end{aligned}
$$

변동금리를 받는 쪽의 가치가 $P(t,T_k)-P(t,T_n)$ 인 것은, $T_k$ 에 원금 $1$ 을 받아 기간마다 변동금리로 굴리고 $T_n$ 에 돌려주는 것과 같아서다. 내는 쪽과 받는 쪽을 바꾼 계약을 **수취자 스왑(receiver swap)** 이라 한다.

직관 절의 차입자는 변동금리로 이자를 내므로, 지급자 스왑에 들면 변동금리를 받아 이자를 내고 고정금리 $K=0.025$ 를 낸다. 1 년 뒤 금리가 $0.04$ 인 날의 $U_1(T_1)$ 이 직관 절의 $0.0282$ 다.

## Bermuda 스왑션

행사일 $T_1,\dots,T_{n-1}$ 과 행사 금리 $K$ 의 **지급자 Bermuda 스왑션(payer Bermudan swaption)** 은 행사일 가운데 한 날 $T_k$ 를 골라 그날 $\lbrack T_k,T_n\rbrack$ 의 지급자 스왑에 들어갈 권리다. 은행 계좌 $B(t)$ 를 기준 자산으로 삼는 위험 중립 측도 $\mathbb Q$ 에서 그 가격은 다음과 같다.

$$
V_0=\sup_{\tau}\thinspace\mathbb E^{\mathbb Q}\Bigl\lbrack\frac{U_\tau(T_\tau)^+}{B(T_\tau)}\Bigr\rbrack
$$

$\tau$ 는 $\lbrace 1,\dots,n-1\rbrace$ 에 값을 갖고 각 행사일까지의 금리만 보고 정해지는 정지시각이다. 행사하지 않는 경우를 넣기 위해 스왑 가치의 양수 부분을 쓴다. 수취자 스왑에 들어갈 권리는 **수취자 Bermuda 스왑션(receiver Bermudan swaption)** 이다.

직관 절의 권리는 $n=3$, $K=0.025$ 인 지급자 Bermuda 스왑션이다. $B$ 는 해마다 그해 금리로 불어나는 계좌라서 $B(1)=1.03$ 이고, $B(2)$ 는 $1.03\times 1.04$ 나 $1.03\times 1.02$ 다.

## 공동 만기 유럽형 스왑션

$T_k$ 에만 행사할 수 있는 같은 권리를 **공동 만기 유럽형 스왑션(co-terminal European swaption)** 이라 한다. 행사로 들어가는 스왑의 만기가 행사일과 상관없이 모두 $T_n$ 이라서 붙은 이름이다. [기준 자산 변경](change-of-numeraire.md)으로 연금 $A_k$ 를 기준 자산으로 삼은 측도의 기댓값 $\mathbb E^{A_k}$ 를 쓰면 그 가격은 다음과 같다.

$$
\begin{aligned}
E_k&=\mathbb E^{\mathbb Q}\Bigl\lbrack\frac{U_k(T_k)^+}{B(T_k)}\Bigr\rbrack\cr
&=A_k(0)\thinspace\mathbb E^{A_k}\bigl\lbrack(S_k(T_k)-K)^+\bigr\rbrack
\end{aligned}
$$

둘째 줄은 $U_k^+=A_k(S_k-K)^+$ 에서 $A_k$ 를 새 기준 자산으로 삼은 것이다. $S_k$ 가 이 측도에서 로그정규이면 $E_k$ 는 [Black 공식](black-formula.md)의 스왑션 가격이다. 직관 절에서 $E_1\approx 0.0137$, $E_2\approx 0.0078$ 이다.

# 성질

## 역방향 귀납

$V_k$ 를 $T_k$ 까지 행사하지 않았을 때 그 시각에서 권리의 값이라 하면 다음이 성립한다.

$$
\begin{aligned}
V_{n-1}&=U_{n-1}(T_{n-1})^+\cr
V_k&=\max\bigl(U_k(T_k),\thinspace C_k\bigr)
\end{aligned}
$$

$C_k$ 는 **보유 가치(continuation value)** 이고, $k=0,\dots,n-2$ 에 대해 다음으로 정의된다.

$$
C_k=B(T_k)\thinspace\mathbb E^{\mathbb Q}\Bigl\lbrack\frac{V_{k+1}}{B(T_{k+1})}\Bigm\vert\mathcal F_{T_k}\Bigr\rbrack
$$

오늘 행사하지 않고 다음 행사일까지 들고 간 권리의 지금 값이다. 오늘의 가격은 $V_0=C_0$ 이고, 최적 행사일은 $U_k(T_k)\gt C_k$ 인 첫 $k$ 다.

증명의 요지. $V_k/B(T_k)$ 는 할인된 행사값 $U_k(T_k)^+/B(T_k)$ 의 Snell 포락(Snell envelope)이다. 그래서 이산 시각 최적 정지의 역방향 귀납이 그대로 적용된다. 직관 절의 계산이 이 귀납이고, 1 년 뒤 금리가 $0.04$ 인 날 $V_1=\max(0.0282,0.0138)$ 이다.

## 유럽형 스왑션으로 잡는 범위

$$
\max_{1\le k\le n-1}E_k\le V_0\le\sum_{k=1}^{n-1}E_k
$$

증명의 요지. $T_k$ 에만 행사하는 규칙도 정지시각이므로 왼쪽 부등식이 나온다. 어느 규칙을 쓰든 받는 할인된 값 $U_\tau(T_\tau)^+/B(T_\tau)$ 는 합 $\sum_kU_k(T_k)^+/B(T_k)$ 의 한 항이다. 모든 항이 음이 아니므로 오른쪽 부등식이 나온다. 직관 절에서는 $0.0137\le 0.0148\le 0.0215$ 다.

## 행사 경계

직관 절처럼 곡선 전체가 그날의 1 년 금리 하나로 정해지는 모형에서는 행사 여부도 그 금리 하나로 갈린다. 행사하는 금리의 아래 끝을 그날의 **행사 경계(exercise boundary)** 라 한다. 직관 절의 1 년 시점에서는 금리가 $0.04$ 이면 행사하고 $0.02$ 이면 기다리므로, 경계는 두 값 사이에 있다.

잡음이 여럿인 모형에서는 경계가 여러 금리의 함수가 된다. Andersen 은 행사 규칙을 $U_k(T_k)\gt H_k$ 일 때 행사하는 꼴로 두었다. 그리고 모의한 경로에서 얻는 값이 가장 크도록 문턱 $H_{n-1},\dots,H_1$ 을 뒤에서부터 하나씩 정했다.[^1]

## 시장 모형에서의 Monte Carlo

LIBOR 시장 모형에서는 선도금리 $L_k,\dots,L_{n-1}$ 을 한 측도에서 함께 모의한다. 각 행사일 $T_k$ 의 할인채 가격은 모의한 선도금리로 다음과 같이 적히므로 경로마다 $U_k(T_k)$ 가 계산된다.

$$
P(T_k,T_{i+1})=\prod_{j=k}^{i}\frac{1}{1+\delta_jL_j(T_k)}
$$

기간마다 $1+\delta_jL_j$ 로 나누어 할인을 이어 붙인 것이다. 보유 가치 $C_k$ 는 [Longstaff–Schwartz 방법](longstaff-schwartz.md)대로 어림한다. 각 경로가 뒤에서 실제로 받은 할인된 돈을 $1$, $S_k(T_k)$, $S_k(T_k)^2$ 같은 기저함수에 최소제곱으로 회귀한다. 회귀로 정한 행사 규칙을 새 경로에 쓰면 참 가격의 하한이 나온다.

## 쌍대 상한

$Z_k=U_k(T_k)^+/B(T_k)$ 라 하면 $M_0=0$ 인 [Martingale](martingales.md) $M$ 마다 다음이 성립하고, 최적의 $M$ 에서 등호가 된다.

$$
V_0\le\mathbb E^{\mathbb Q}\Bigl\lbrack\max_{1\le k\le n-1}(Z_k-M_k)\Bigr\rbrack
$$

어느 정지시각 $\tau$ 에서든 $E\lbrack M_\tau\rbrack=0$ 이므로 $E\lbrack Z_\tau\rbrack=E\lbrack Z_\tau-M_\tau\rbrack$ 이고, 이것은 오른쪽의 최댓값보다 크지 않다.

Andersen–Broadie 방법(Andersen–Broadie method)은 하한을 준 행사 규칙의 할인된 값 $\hat V_k$ 로 $M$ 을 만든다.[^2]

$$
M_{k+1}-M_k=\hat V_{k+1}-\mathbb E^{\mathbb Q}\lbrack\hat V_{k+1}\mid\mathcal F_{T_k}\rbrack
$$

$\hat V_k$ 는 그 규칙이 $T_k$ 에 행사하면 $Z_k$ 이고, 아니면 그 규칙대로 뒤에서 받을 할인된 값의 조건부 기댓값이다. 각 조건부 기댓값은 그 경로의 $T_k$ 상태에서 다시 출발한 부분 경로로 어림한다. 이렇게 얻은 상한과 하한의 차이가 행사 규칙이 최적에서 떨어진 정도의 상한이다.

## 모형 의존성

공동 만기 유럽형 스왑션의 가격은 각 $S_k(T_k)$ 의 분포만 정한다. Bermuda 스왑션의 가격은 서로 다른 행사일의 스왑 금리가 함께 움직이는 방식에 따라 달라진다. 그래서 같은 유럽형 가격에 맞춘 두 모형이 다른 가격과 다른 행사 규칙을 낼 수 있다. 잡음이 하나인 모형과 여럿인 모형의 이 차이는 Longstaff–Santa-Clara–Schwartz 와 Andersen–Andreasen 이 다루었다.[^3][^4]

# 활용

- 수의상환 채권(callable bond). 이표일마다 발행자가 원금을 갚고 채권을 거둘 수 있는 고정금리 채권은, 신용 위험을 빼면 같은 조건의 일반 고정금리 채권에서 이표율을 행사 금리로 하는 수취자 Bermuda 스왑션을 뺀 것이다. 그 스왑션은 금리가 내려간 날 원금을 갚고 낮은 금리로 다시 빌리는 발행자의 권리다.
- 보정. 범위 부등식의 각 항이 공동 만기 유럽형 스왑션 가격이므로, 모형을 이 스왑션들의 시장 가격에 맞춘 뒤 Bermuda 가격을 낸다.
- 단기 금리 격자. [Vasicek 모형](vasicek-model.md)의 Hull–White 판본처럼 잡음이 하나인 단기 금리 모형에서는 직관 절처럼 금리 격자를 만들어 역방향 귀납으로 가격과 행사 경계를 계산한다.

[^1]: Leif Andersen, "A simple approach to the pricing of Bermudan swaptions in the multi-factor LIBOR market model", *Journal of Computational Finance* 3 (2000), 5–32.
[^2]: Leif Andersen and Mark Broadie, "Primal-dual simulation algorithm for pricing multidimensional American options", *Management Science* 50 (2004), 1222–1234.
[^3]: Francis A. Longstaff, Pedro Santa-Clara, and Eduardo S. Schwartz, "Throwing away a billion dollars: the cost of suboptimal exercise strategies in the swaptions market", *Journal of Financial Economics* 62 (2001), 39–66.
[^4]: Leif Andersen and Jesper Andreasen, "Factor dependence of Bermudan swaption prices: fact or fiction?", *Journal of Financial Economics* 62 (2001), 3–37.

# 연관 문서

## 선수지식

- [LIBOR 시장 모형](libor-market-model.md)
- [Longstaff–Schwartz 방법](longstaff-schwartz.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization
