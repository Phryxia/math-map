# 국소 변동성 모형

# 개요

**국소 변동성 모형(local volatility model)** 은 주가의 변동성을 상수 대신 시각과 주가의 함수 $\sigma(t,S)$ 로 두는 옵션 가격 모형이다. 시장에서 같은 주식의 유럽형 콜이 행사가마다 다른 [내재 변동성](implied-volatility.md)으로 거래되면, 변동성이 상수인 [Black–Scholes 방정식](black-scholes-equation.md)으로는 그 가격들을 한꺼번에 맞출 수 없다. 국소 변동성 모형은 시장의 콜 가격들에서 $\sigma(t,S)$ 를 공식 하나로 읽어 내고, 그렇게 정한 모형은 그 콜 가격들을 전부 그대로 다시 내놓는다.

# 직관

주가가 $100$ 이고 무위험 수익률이 $0$ 이라 한다. 변동성이 $0.2$ 로 일정한 세계에서 만기 $T$, 행사가 $K$ 인 콜 가격 $C(T,K)$ 네 개를 Black–Scholes 공식으로 계산하면 다음과 같다.

| 만기 T | 행사가 K | 콜 가격 |
| --- | --- | --- |
| 1 | 95 | 10.520 |
| 1 | 100 | 7.966 |
| 1 | 105 | 5.906 |
| 1.05 | 100 | 8.162 |

먼저 만기 주가가 $100$ 근처에 있을 확률을 읽는다. 만기 1 년, 행사가 $95$ 와 $105$ 의 콜을 하나씩 사고 $100$ 의 콜을 두 개 팔면, 만기에 주가가 $100$ 일 때 $5$ 를 받고 $95$ 아래나 $105$ 위에서는 $0$ 을 받는 삼각형 보수가 된다. 이 포지션의 가격은 $10.520-2\times 7.966+5.906=0.494$ 다. 삼각형의 넓이가 $5\times 5=25$ 이므로 $0.494/25=0.0198$ 이 만기 주가가 $100$ 근처의 길이 $1$ 인 구간에 떨어질 확률의 어림이다.

다음으로 만기를 $0.05$ 년 늘리면 행사가 $100$ 의 콜 가격이 $8.162-7.966=0.196$ 오른다. 늘어난 시간 동안 콜의 값이 오르는 것은 주가가 행사가 $100$ 근처에서 흔들리며 $100$ 을 넘나들 때뿐이다. 그래서 단위 시간당 오름은 $100$ 근처에 있을 확률 $0.0198$ 과 그 자리의 분산 $\sigma^2\times 100^2$ 를 곱한 것의 절반이다.

$$
\frac{0.196}{0.05}=\frac{1}{2}\thinspace\sigma^2\times 100^2\times 0.0198
$$

풀면 $\sigma\approx 0.199$ 이고, 처음의 $0.2$ 가 돌아온다. 시장 가격에 같은 계산을 하면 행사가마다 다른 $\sigma$ 가 나온다. 이렇게 행사가와 만기마다 읽은 $\sigma$ 가 국소 변동성이다.

# 정의

## 국소 변동성 모형

위험중립 측도 아래에서 주가가 다음 [확률미분방정식](stochastic-differential-equations.md)을 따르는 모형을 국소 변동성 모형이라 한다.

$$
dS_t=rS_t\thinspace dt+\sigma(t,S_t)\thinspace S_t\thinspace dW_t
$$

$r$ 은 무위험 수익률이고 함수 $\sigma$ 를 **국소 변동성 함수(local volatility function)** 라 한다. $\sigma$ 가 상수이면 Black–Scholes 모형이다.

## 나비 포지션과 만기 주가의 밀도

$C(T,K)$ 를 만기 $T$, 행사가 $K$ 인 유럽형 콜의 가격이라 하면 $C(T,K)=e^{-rT}E\lbrack(S_T-K)^+\rbrack$ 다. $K$ 로 한 번 미분하면 $-e^{-rT}P(S_T\gt K)$ 이고, 한 번 더 미분하면 밀도가 나온다.

$$
\frac{\partial^2C}{\partial K^2}(T,K)=e^{-rT}p_T(K)
$$

$p_T$ 는 위험중립 측도 아래 $S_T$ 의 밀도다. 이것을 **Breeden–Litzenberger 공식(Breeden–Litzenberger formula)** 이라 한다.[^1] 직관 절의 나비 포지션 가격을 $25$ 로 나눈 것이 이 이계도함수의 차분 근사다.

## Dupire 공식

국소 변동성 모형의 콜 가격은 다음을 만족한다.

$$
\frac{\partial C}{\partial T}=\frac{1}{2}\sigma^2(T,K)\thinspace K^2\frac{\partial^2C}{\partial K^2}-rK\frac{\partial C}{\partial K}
$$

이 방정식을 $\sigma^2$ 에 대해 풀면 다음이 나온다.

$$
\sigma^2(T,K)=\frac{\partial_TC+rK\thinspace\partial_KC}{\frac{1}{2}K^2\thinspace\partial_K^2C}
$$

이것을 **Dupire 공식(Dupire formula)** 이라 한다.[^2] $r=0$ 이면 분자가 $\partial_TC$ 이고, 직관 절의 계산이 이 식의 차분 근사다.

# 성질

## Dupire 방정식의 유도

$S_t$ 의 밀도 $p_t(x)$ 는 [Fokker–Planck 방정식](fokker-planck.md)을 만족한다.

$$
\begin{aligned}
\partial_tp_t(x)&=\frac{1}{2}\partial_x^2\bigl(\sigma^2(t,x)x^2p_t(x)\bigr)\cr
&\quad-\partial_x\bigl(rx\thinspace p_t(x)\bigr)
\end{aligned}
$$

증명의 요지. 할인을 걷어 낸 콜 가격을 밀도의 적분으로 쓰고 $T$ 로 미분한다.

$$
\begin{aligned}
e^{rT}C(T,K)&=\int_K^\infty(x-K)\thinspace p_T(x)\thinspace dx\cr
\partial_T\bigl(e^{rT}C\bigr)&=\int_K^\infty(x-K)\thinspace\partial_Tp_T(x)\thinspace dx
\end{aligned}
$$

$\partial_Tp_T$ 자리에 위의 방정식을 넣고 각 항을 부분적분한다. $(x-K)^+$ 를 두 번 미분하면 $K$ 에 놓인 점질량이므로 첫 항은 $\frac{1}{2}\sigma^2(T,K)K^2p_T(K)$ 가 된다. 둘째 항은 한 번 부분적분해 $r\int_K^\infty x\thinspace p_T(x)\thinspace dx$ 가 된다. Breeden–Litzenberger 공식으로 $p_T$ 를 $C$ 의 도함수로 바꾸면 Dupire 방정식이 나온다.

## 존재와 유일성

콜 가격 곡면 $C(T,K)$ 가 매끄럽고 다음 두 조건을 만족하면 Dupire 공식의 $\sigma^2$ 가 양수로 정해진다.

- $\partial_K^2C\gt 0$. 나비 포지션의 가격이 양수다.
- $\partial_TC+rK\thinspace\partial_KC\gt 0$. 만기가 긴 콜이 할인한 행사가 기준으로 더 비싸다.

두 조건은 콜 가격에 정적 차익거래가 없다는 조건이다. 이렇게 정한 $\sigma$ 로 만든 모형은 모든 $T$ 와 $K$ 에서 콜 가격 $C(T,K)$ 를 그대로 다시 낸다. 만기 분포 $p_T$ 를 전부 맞추는 확산 가운데 표류가 $rS$ 이고 확산 계수가 시각과 현재 주가만의 함수인 것은 이것 하나다.

## 확률적 변동성과의 관계

분산 $v_t$ 가 따로 움직이는 모형 $dS_t=rS_t\thinspace dt+\sqrt{v_t}\thinspace S_t\thinspace dW_t$ 가 주어졌다고 하자. 다음 국소 변동성 함수를 쓰면 모든 $t$ 에서 $S_t$ 의 분포가 원래 모형과 같아진다.

$$
\sigma^2(t,K)=E\lbrack v_t\mid S_t=K\rbrack
$$

이것을 **Gyöngy 정리(Gyöngy's theorem)** 라 한다.[^3] 주가가 $K$ 에 있을 때 그 자리를 지나는 경로들의 분산을 평균한 값이 국소 분산이라는 뜻이다. 유럽형 콜 가격은 $S_T$ 의 분포로만 정해지므로 두 모형의 콜 가격이 같다.

[Heston 모형](heston-model.md)에서 $\kappa=2$, $\theta=v_0=0.04$, $\xi=0.5$, $\rho=-0.7$ 로 콜 가격을 계산하고 직관 절과 같은 차분을 하면, 만기 1 년의 국소 변동성은 $K=90$ 에서 $0.216$, $K=100$ 에서 $0.177$, $K=110$ 에서 $0.146$ 이다. $\rho\lt 0$ 이므로 주가가 낮은 경로에서 분산이 크고, 조건부 기댓값 $E\lbrack v_1\mid S_1=K\rbrack$ 가 $K$ 에 대해 내려간다.

## 내재 변동성과의 관계

만기가 짧으면 행사가 $K$ 의 내재 변동성은 국소 변동성을 현재 주가에서 $K$ 까지 평균한 값에 가깝다. 평균은 끝점의 기울기를 절반만 반영하므로, 현재 주가 근처에서 국소 변동성의 행사가에 대한 기울기는 내재 변동성의 기울기의 약 두 배다.[^4]

## 주가가 움직일 때의 곡선

국소 변동성 모형에서 주가가 오르면 행사가에 대한 내재 변동성 곡선이 왼쪽으로, 곧 주가와 반대 방향으로 옮겨 간다. 시장의 곡선은 주가와 같은 방향으로 움직이는 경우가 많다. 그래서 오늘의 가격은 모두 맞춰도 주가 변화에 대한 헤지 비율이 어긋난다. 이 어긋남이 [SABR 모형](sabr-model.md)(stochastic alpha beta rho)을 만든 동기다.[^5]

# 활용

- 이색 옵션의 가격. [장벽 옵션](barrier-options.md)처럼 경로에 따라 보수가 정해지는 계약의 가격을, 시장의 유럽형 콜 가격을 모두 맞춘 모형에서 계산한다. Dupire 방정식이나 원래의 가격 편미분방정식을 수치로 푼다.
- [확률적 국소 변동성](stochastic-local-volatility.md). 확률적 변동성 모형의 분산에 함수 $L(t,S)$ 를 곱하고, Gyöngy 정리의 조건부 기댓값이 시장의 국소 변동성과 같아지게 $L$ 을 정한다. 콜 가격은 시장과 맞고 곡선의 움직임은 확률적 변동성 쪽을 따른다.
- 모형에 의존하지 않는 범위와의 비교. 두 만기의 주가 분포만 알 때 이색 옵션 가격이 가질 수 있는 범위는 [Martingale 최적 수송](martingale-optimal-transport.md)이 준다. 국소 변동성 모형의 가격은 그 범위 안의 한 값이다.

[^1]: Douglas T. Breeden and Robert H. Litzenberger, "Prices of state-contingent claims implicit in option prices", *Journal of Business* 51 (1978), 621–651.
[^2]: Bruno Dupire, "Pricing with a smile", *Risk* 7 (1994), 18–20.
[^3]: István Gyöngy, "Mimicking the one-dimensional marginal distributions of processes having an Itô differential", *Probability Theory and Related Fields* 71 (1986), 501–516.
[^4]: Jim Gatheral, *The Volatility Surface: A Practitioner's Guide*, Wiley, 2006, Chapter 1 and Chapter 3.
[^5]: Patrick S. Hagan, Deep Kumar, Andrew S. Lesniewski, and Diana E. Woodward, "Managing smile risk", *Wilmott Magazine*, September 2002, 84–108.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)
- [Fokker–Planck 방정식](fokker-planck.md)

## 더 알아보기

- [CEV 모형](cev-model.md)
- [SABR 모형](sabr-model.md)
- [확률적 국소 변동성 모형](stochastic-local-volatility.md)

#probability #analysis
