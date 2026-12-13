# CEV 모형

# 개요

**CEV 모형(constant elasticity of variance model)** 은 주가의 흔들림 크기를 주가의 거듭제곱 $\delta S^\beta$ 로 두는 옵션 가격 모형이다. 주가가 떨어질수록 변동성이 커지는 주식에서는 낮은 행사가의 옵션이 비싸고, 행사가마다 [내재 변동성](implied-volatility.md)이 다르다. 변동성이 상수인 [Black–Scholes 방정식](black-scholes-equation.md)은 이 기울기를 만들지 못한다.

CEV 모형은 지수 $\beta$ 하나로 그 기울기를 만들고, $\beta=1$ 이면 Black–Scholes 모형, $\beta=0$ 이면 [Bachelier 모형](bachelier-model.md)이 된다.

# 직관

이자가 없고 주가가 $100$ 이다. 하루하루 주가가 움직이는 폭의 크기를 $2\sqrt S$ 로 두면, 주가가 $100$ 일 때 흔들림이 $20$ 이어서 변동성, 곧 흔들림을 주가로 나눈 비율이 $0.2$ 다. 주가가 $64$ 로 떨어지면 흔들림은 $16$ 이고 변동성은 $16/64=0.25$ 로 커진다. 주가가 $144$ 로 오르면 흔들림은 $24$ 이고 변동성은 $24/144\approx 0.167$ 로 작아진다.

1 년 만기 옵션의 내재 변동성은 주가가 오늘부터 행사가까지 지나가는 구간의 변동성에 가깝다. 행사가 $80$ 에서는 약 $0.211$, $100$ 에서는 $0.200$, $120$ 에서는 약 $0.191$ 이다. 행사가가 낮을수록 내재 변동성이 크다.

# 정의

## CEV 모형

위험 중립 측도 아래에서 주가가 다음을 따르는 모형을 CEV 모형이라 한다.[^1]

$$
dS_t=rS_t\thinspace dt+\delta S_t^\beta\thinspace dW_t
$$

$\delta\gt 0$ 과 $\beta$ 는 상수다. 흔들림을 주가로 나눈 국소 변동성은 $\sigma(S)=\delta S^{\beta-1}$ 이다.

순간 분산 $\delta^2S^{2\beta}$ 가 주가의 변화율에 몇 배로 반응하는지를 탄력성이라 하고, 로그끼리의 미분으로 잰다. 그 값이 $S$ 에 무관한 상수라서 이 이름이 붙었다.

$$
\frac{d\log(\delta^2S^{2\beta})}{d\log S}=2\beta
$$

직관 절의 예는 $\delta=2$, $\beta=1/2$, $r=0$ 이다. 이 모형은 [국소 변동성 모형](local-volatility.md)에서 국소 변동성 함수를 주가의 거듭제곱으로 정한 경우다.

# 성질

## 특수한 경우

- $\beta=1$ 이면 변동성이 상수 $\delta$ 인 Black–Scholes 모형이다.
- $\beta=0$ 이면 흔들림의 크기가 상수 $\delta$ 인 Bachelier 모형이다.
- $\beta=1/2$ 이고 $r=0$ 이면 $S_t$ 는 차원 $0$ 인 제곱 [Bessel 과정](bessel-processes.md)을 시간 척도만 바꾼 것이다. 직관 절의 예는 $\delta=2$ 여서 제곱 Bessel 과정 그 자체다.
- $\beta\lt 1$ 이면 주가가 떨어질수록 변동성이 커지고, $\beta\gt 1$ 이면 오를수록 커진다.

## 내재 변동성의 근사

선도가격 $F$ 와 행사가 $K$ 의 평균을 $f=(F+K)/2$ 로 두면, 만기 $T$ 의 Black 내재 변동성은 다음과 같이 근사된다.[^2]

$$
\begin{aligned}
\sigma_{\mathrm{imp}}(K)\approx\frac{\delta}{f^{1-\beta}}\Bigl(1&+\frac{(1-\beta)(2+\beta)}{24}\Bigl(\frac{F-K}{f}\Bigr)^2\cr
&+\frac{(1-\beta)^2}{24}\frac{\delta^2T}{f^{2-2\beta}}\Bigr)
\end{aligned}
$$

괄호 안의 두 보정 항은 직관 절의 예에서 합쳐도 $0.003$ 이하다. 그래서 첫 인자 $\delta/f^{1-\beta}$ 가 주된 값이다. 직관 절의 예에서 이 인자는 행사가 $80$ 에서 $2/\sqrt{90}\approx 0.211$ 이다.

주된 값의 로그를 취하면 $\log\sigma_{\mathrm{imp}}\approx\log\delta-(1-\beta)\log f$ 이므로, $\log f$ 에 대한 기울기가 약 $\beta-1$ 이다. 시장의 내재 변동성 곡선에서 이 기울기로 $\beta$ 를 정한다.

## 0 에 닿는 확률

$\beta\lt 1$ 이면 주가가 양의 확률로 $0$ 에 닿는다. $0$ 에 닿은 주가를 거기 머물게 하면 할인한 주가가 [Martingale](martingales.md) 이고, 이것은 회사의 파산에 해당한다.

직관 절의 예는 차원 $0$ 인 제곱 Bessel 과정이다. $x$ 에서 출발한 이 과정이 시각 $t$ 까지 $0$ 에 닿을 확률은 $e^{-x/(2t)}$ 이므로, 1 년 안에 $0$ 에 닿을 확률이 $e^{-100/2}=e^{-50}$ 이다. 주가가 작거나 $\delta$ 가 크면 이 확률이 커진다.

## 가격 공식

$\beta\lt 1$ 인 CEV 모형에서 유럽형 콜의 가격은 비중심 카이제곱 분포(noncentral chi-squared distribution)의 분포함수 둘로 적힌다.[^3] $r=0$ 일 때 $S^{2(1-\beta)}$ 에 상수를 곱하면 제곱 Bessel 과정이 되고, 그 전이분포가 비중심 카이제곱이다. [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)의 금리 분포도 같은 분포다.

# 활용

- 변동성의 기울기. 주가가 떨어질 때 변동성이 커지는 주식 옵션 시장의 내재 변동성 기울기를 모수 하나로 맞춘다.
- [SABR 모형](sabr-model.md)(stochastic alpha beta rho). 변동성의 변동성을 $0$ 으로 두면 SABR 모형은 CEV 모형이 되고, SABR 의 $\beta$ 는 CEV 의 지수다.
- 금리 모형. 금리 선도가격에 $\beta=1/2$ 근처의 CEV 꼴을 쓰면 로그정규와 정규 사이의 분포가 나온다.
- 신용과 주식의 연결. 주가가 $0$ 에 닿는 사건을 파산으로 읽어, 주가가 낮을수록 파산 확률과 변동성이 함께 커지는 모형을 만든다.

[^1]: John C. Cox, "The constant elasticity of variance option pricing model", *Journal of Portfolio Management* 23 (1996), 15–17.
[^2]: Patrick S. Hagan and Diana E. Woodward, "Equivalent Black volatilities", *Applied Mathematical Finance* 6 (1999), 147–157.
[^3]: Mark Schroder, "Computing the constant elasticity of variance option pricing formula", *Journal of Finance* 44 (1989), 211–219.

# 연관 문서

## 선수지식

- [국소 변동성 모형](local-volatility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
