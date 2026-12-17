# 확률적 변동성 모형

# 개요

**확률적 변동성 모형(stochastic volatility model)** 은 시계열의 흔들림의 크기 자체가 보이지 않게 무작위로 변한다고 보는 모형이다. 주가의 하루 수익률을 늘어놓으면 크게 움직이는 날이 몰려 나오는 기간과 잠잠한 날이 이어지는 기간이 번갈아 나타나는데, 분산이 늘 같은 모형으로는 이 모양이 나오지 않는다. 이 모형은 로그 분산을 [자기회귀 모형](autoregressive-models.md)을 따르는 숨은 상태로 두고, 관측된 수익률에서 그 상태와 모수를 [입자 필터](particle-filter.md)로 추정한다.

# 직관

수익률 $y_t$ 를 평균 $0$ 인 정규분포에서 뽑되, 분산이 날마다 같다고 하면 큰 값이 나오는 날은 아무 때나 흩어져 나온다. 실제 수익률에서는 큰 값 다음 날에 다시 큰 값이 나올 확률이 높다.

분산을 날마다 다르게 두고, 오늘의 분산이 어제의 분산과 가깝게 한다. 분산은 양수여야 하므로 로그 분산 $h_t$ 를 자기회귀 모형으로 움직인다. 어제 $h_{t-1}$ 이 컸으면 오늘 $h_t$ 도 클 가능성이 높고, 큰 수익률이 몰려 나온다.

$h_t$ 는 관측되지 않는다. 관측된 $y_1,\dots,y_T$ 가 나올 확률은 $h_1,\dots,h_T$ 전체에 대한 $T$ 차원 적분이고 닫힌 꼴로 계산되지 않는다.

# 정의

다음 두 식을 따르는 $(y_t,h_t)$ 를 확률적 변동성 모형이라 한다[^1].

$$
\begin{gathered}
y_t=e^{h_t/2}\varepsilon_t\cr
h_t=\mu+\phi\thinspace(h_{t-1}-\mu)+\sigma_\eta\eta_t
\end{gathered}
$$

여기서 $\varepsilon_t$ 와 $\eta_t$ 는 서로 독립인 표준정규분포 열이고 $\vert\phi\vert\lt 1$ 이다. $y_t$ 가 관측이고 $h_t$ 가 숨은 상태다.

$h_t$ 의 정상분포는 평균 $\mu$, 분산 $\sigma_h^2=\sigma_\eta^2/(1-\phi^2)$ 인 정규분포다. $\phi$ 가 $1$ 에 가까울수록 분산이 높은 기간과 낮은 기간이 길게 이어진다. 일별 주가 수익률에 맞추면 $\phi$ 는 보통 $0.95$ 이상이다.

# 성질

## 상관과 두꺼운 꼬리

$y_t$ 와 $y_s$ ($t\ne s$) 는 상관이 없지만 $y_t^2$ 와 $y_s^2$ 는 양의 상관을 갖는다. $\varepsilon_t$ 가 평균 $0$ 이고 독립이므로 앞의 공분산은 $0$ 이고, 뒤의 것은 $e^{h_t}$ 와 $e^{h_s}$ 의 공분산이라 양수다.

$y_t$ 의 첨도는 정규분포의 $3$ 보다 크다. $\mathbb E\lbrack y_t^2\rbrack=\mathbb E\lbrack e^{h_t}\rbrack$ 이고 $\mathbb E\lbrack y_t^4\rbrack=3\mathbb E\lbrack e^{2h_t}\rbrack$ 이므로 다음 등식이 나온다.

$$
\frac{\mathbb E\lbrack y_t^4\rbrack}{\mathbb E\lbrack y_t^2\rbrack^2}=3e^{\sigma_h^2}
$$

## 선형 상태공간 꼴

$y_t$ 를 제곱하고 로그를 취하면 $\log y_t^2=h_t+\log\varepsilon_t^2$ 이다. $h_t$ 에 대해 선형인 관측식이 되지만 잡음 $\log\varepsilon_t^2$ 는 정규분포가 아니고 평균이 약 $-1.27$, 분산이 $\pi^2/2$ 다. 이 잡음을 같은 평균과 분산의 정규분포로 바꾸면 [Kalman 필터](kalman-filter.md)를 쓸 수 있고, 그 가능도를 최대화한 값을 준최대가능도(quasi-maximum likelihood) 추정값으로 쓴다[^2].

## 가능도의 추정

정확한 가능도는 입자 필터로 어림한다. 전이가 정규 자기회귀이고 관측밀도가 $y_t$ 가 주어진 $h_t$ 에서 평균 $0$, 분산 $e^{h_t}$ 인 정규밀도이므로 부트스트랩 입자 필터를 그대로 쓴다. 그 추정값을 [입자 MCMC](particle-mcmc.md)(particle Markov chain Monte Carlo)에 넣으면 $(\mu,\phi,\sigma_\eta)$ 의 사후분포를 뽑는다. 입자 필터 이전에는 $\log\varepsilon_t^2$ 의 분포를 정규분포 일곱 개의 혼합으로 근사하고 $h_t$ 를 Gibbs 걸음으로 뽑는 방법을 썼다[^3].

# 활용

- 옵션 가격. 연속시간 판본에서 주가의 분산이 별도의 [확률미분방정식](stochastic-differential-equations.md)을 따르게 두면, 만기와 행사가에 따라 옵션의 [내재 변동성](implied-volatility.md)이 달라지는 모양이 나온다. [Heston 모형](heston-model.md)이 그런 예다.
- 위험 측정. 내일 수익률의 분포가 오늘까지의 관측에서 추정한 $h_t$ 에 따라 정해지므로, 손실의 분위수를 날마다 다시 계산한다.
- 변동성을 관측의 함수로 두는 모형과 비교. [GARCH 모형](garch-models.md)(generalized autoregressive conditional heteroskedasticity)은 오늘의 분산을 어제의 관측과 분산의 결정적인 함수로 두어 가능도가 닫힌 꼴로 나온다. 확률적 변동성 모형은 분산에 따로 잡음을 넣어 가능도를 어림해야 한다. Kim, Shephard, Chib 는 환율 자료에서 두 모형을 비교해 확률적 변동성 모형이 더 잘 맞는다고 보고했다[^3].

[^1]: Stephen J. Taylor, *Modelling Financial Time Series*, Wiley, 1986.
[^2]: Andrew Harvey, Esther Ruiz, and Neil Shephard, "Multivariate stochastic variance models", *Review of Economic Studies* 61 (1994), 247–264.
[^3]: Sangjoon Kim, Neil Shephard, and Siddhartha Chib, "Stochastic volatility: likelihood inference and comparison with ARCH models", *Review of Economic Studies* 65 (1998), 361–393.

# 연관 문서

## 선수지식

- [자기회귀 모형](autoregressive-models.md)
- [입자 필터](particle-filter.md)

## 더 알아보기

- [Heston 모형](heston-model.md)

#statistics #probability
