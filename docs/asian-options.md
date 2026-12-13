# Asian 옵션

# 개요

**Asian 옵션(Asian option)** 은 만기의 주가 대신 만기까지의 주가 평균으로 보수를 정하는 옵션이다. 항공사가 1 년 동안 매일 연료를 사면, 걱정하는 것은 만기 하루의 연료 가격이 아니라 1 년 평균 가격이다. 평균 가격이 $100$ 을 넘은 만큼을 받는 콜이 그 위험을 막는다.

평균은 만기 주가보다 덜 흔들려서 이 옵션은 보통 콜보다 싸다. 다만 산술평균의 분포가 닫힌 꼴이 아니어서, 닫힌 꼴이 있는 기하평균을 기준으로 삼아 근사하거나 모의로 가격을 낸다.

# 직관

이자가 없고 변동성이 20 퍼센트인 주식이 오늘 $100$ 이다. 1 년 만기, 행사가 $100$ 인 보통 콜은 [Black–Scholes 방정식](black-scholes-equation.md)의 공식으로 $7.97$ 이다. 같은 행사가로 1 년 동안 매일 종가 252 개의 산술평균을 보수로 쓰는 콜은 경로 20 만 개를 모의하면 약 $4.62$ 다.

가격이 크게 줄어든 것은 평균의 흔들림이 작아서다. 주가의 로그가 [Brown 운동](brownian-motion.md)을 따라 움직이면, 끝값의 분산은 시간 $T$ 에 비례하고 시간 평균의 분산은 $T/3$ 에 비례한다. 앞쪽 시각의 값은 아직 덜 흩어진 상태라 평균을 끌어당기기 때문이다. 그래서 평균은 변동성 $0.2/\sqrt3\approx 0.115$ 인 자산처럼 움직인다.

모의로 낸 $4.62$ 는 표준오차가 $0.016$ 이다. 같은 경로에서 기하평균의 콜도 함께 계산하면 두 보수의 상관이 $0.9997$ 이다. 기하평균 콜의 정확한 가격 $4.45$ 를 알고 있으므로, 모의한 기하평균 콜의 오차만큼 산술평균 콜의 모의값을 고치면 표준오차가 $0.0004$ 로 줄고 가격은 $4.616$ 이다.

# 정의

## 평균과 보수

주가 $S_t$ 를 관측 시각 $t_1\lt\cdots\lt t_n=T$ 에서 본다. 산술평균과 기하평균은 다음과 같다.

$$
\begin{aligned}
A_T&=\frac{1}{n}\sum_{i=1}^nS(t_i)\cr
G_T&=\Bigl(\prod_{i=1}^nS(t_i)\Bigr)^{1/n}
\end{aligned}
$$

연속으로 관측하면 합이 적분이 된다.

$$
\begin{aligned}
A_T&=\frac1T\int_0^TS_t\thinspace dt\cr
G_T&=\exp\Bigl(\frac1T\int_0^T\log S_t\thinspace dt\Bigr)
\end{aligned}
$$

만기에 $(A_T-K)^+$ 를 주는 계약을 **산술평균 Asian 콜(arithmetic Asian call)**, $(G_T-K)^+$ 를 주는 계약을 **기하평균 Asian 콜(geometric Asian call)** 이라 한다. 직관 절의 예는 $n=252$, $K=100$ 이다.

# 성질

## 기하평균 콜의 닫힌 꼴

주가가 위험 중립 측도 아래에서 [기하 Brown 운동](geometric-brownian-motion.md)이면 $\log S_t=\log S_0+(r-\sigma^2/2)t+\sigma W_t$ 다. 이것을 시간 평균하면 $\log G_T$ 가 되고, 일차항 $t$ 의 평균은 $T/2$ 다.

$$
\log G_T=\log S_0+\Bigl(r-\frac{\sigma^2}{2}\Bigr)\frac{T}{2}+\frac{\sigma}{T}\int_0^TW_t\thinspace dt
$$

마지막 항만 무작위이고 정규분포를 따르므로 $\log G_T$ 도 정규분포다. 평균과 분산은 다음과 같다.[^1]

$$
\begin{aligned}
\mathbb E\lbrack\log G_T\rbrack&=\log S_0+\Bigl(r-\frac{\sigma^2}{2}\Bigr)\frac{T}{2}\cr
\mathrm{Var}(\log G_T)&=\frac{\sigma^2T}{3}
\end{aligned}
$$

분산의 근거. $\int_0^TW_t\thinspace dt$ 의 분산은 두 시각의 공분산 $\min(s,t)$ 를 정사각형 위에서 적분한 값이다.

$$
\int_0^T\int_0^T\min(s,t)\thinspace ds\thinspace dt=\frac{T^3}{3}
$$

여기에 $(\sigma/T)^2$ 을 곱하면 $\sigma^2T/3$ 이다.

그래서 기하평균 콜의 가격은 선도가격 $\mathbb E\lbrack G_T\rbrack$ 와 변동성 $\sigma/\sqrt3$ 를 넣은 [Black 공식](black-formula.md)에 할인 $e^{-rT}$ 를 곱한 것이다. 로그정규분포의 평균은 $\exp(\text{평균}+\text{분산}/2)$ 이므로 직관 절의 주식으로는 $\mathbb E\lbrack G_T\rbrack=100\thinspace e^{-0.01+0.0067}\approx 99.67$ 이고 가격은 $4.43$ 이다. 관측이 매일이면 분산이 조금 커져 $4.45$ 다.

## 산술평균과 기하평균의 비교

산술평균과 기하평균의 부등식으로 $A_T\ge G_T$ 이므로 산술평균 콜은 기하평균 콜보다 비싸다. 직관 절의 예에서 차이는 $4.62-4.45=0.17$ 이다. 변동성이 작거나 만기가 짧으면 두 평균이 가까워 차이가 작다.

## 대조 변수

기하평균 콜의 정확한 가격 $g$ 를 안다고 하자. 모의한 경로마다 산술평균 보수 $Y$ 와 기하평균 보수 $X$ 를 함께 계산하고, 표본평균 $\bar Y$, $\bar X$ 로 다음 추정량을 만든다.[^1]

$$
\hat Y=\bar Y-b(\bar X-g)
$$

$\bar X$ 가 참값 $g$ 보다 크게 나온 경로 묶음에서는 $\bar Y$ 도 크게 나왔을 가능성이 높으므로 그만큼 깎는 것이다. $b$ 는 $Y$ 를 $X$ 에 회귀한 기울기다. 이 $b$ 에서 추정량의 분산은 $\bar Y$ 의 분산의 $1-\rho^2$ 배가 되고 $\rho$ 는 두 보수의 상관이다.

직관 절의 예는 $\rho=0.9997$ 이어서 $1-\rho^2\approx 0.0006$ 이고, 표준오차는 그 제곱근인 약 $0.025$ 배, 곧 40 분의 1 로 줄었다. 이렇게 정확한 기댓값을 아는 상관된 변수로 Monte Carlo 오차를 줄이는 방법을 **대조 변수(control variate)** 라 한다.

## 편미분방정식

산술평균 콜의 가격은 주가와 지금까지의 적분 $\int_0^tS_u\thinspace du$ 의 함수로, 변수가 둘인 편미분방정식을 만족한다. 두 변수를 다음 비율 하나로 묶으면 공간 변수가 하나인 방정식이 된다.[^2]

$$
x=\frac{K-\frac{1}{T}\int_0^tS_u\thinspace du}{S_t}
$$

$x$ 는 남은 기간에 평균을 행사가까지 끌어올리려면 지금 주가의 몇 배가 더 필요한지를 잰다. 산술평균의 분포는 [Bessel 과정](bessel-processes.md)의 적분으로 적히고, 가격의 만기에 대한 [Laplace 변환](laplace-transform.md)이 닫힌 꼴로 나온다.[^3]

# 활용

- 원자재와 연료의 위험 관리. 일정 기간 꾸준히 사거나 파는 기업은 평균 가격에 대한 옵션으로 그 기간의 가격 위험을 막는다.
- 조작 방지. 만기 하루의 가격은 큰 거래 하나로 움직일 수 있지만, 평균은 그 영향을 관측 수만큼 나눈다.
- 외환. 수출 대금을 여러 번 나눠 받는 회사는 평균 환율에 대한 옵션을 산다.
- 모의 기법의 시험대. 정확한 값이 있는 기하평균과 없는 산술평균의 짝이 대조 변수와 준 Monte Carlo(quasi-Monte Carlo) 같은 분산 감소 방법을 비교하는 표준 예다.

[^1]: A. G. Z. Kemna and A. C. F. Vorst, "A pricing method for options based on average asset values", *Journal of Banking and Finance* 14 (1990), 113–129.
[^2]: L. C. G. Rogers and Z. Shi, "The value of an Asian option", *Journal of Applied Probability* 32 (1995), 1077–1088.
[^3]: Hélyette Geman and Marc Yor, "Bessel processes, Asian options, and perpetuities", *Mathematical Finance* 3 (1993), 349–375.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
