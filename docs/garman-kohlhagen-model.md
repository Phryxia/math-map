# Garman–Kohlhagen 모형

# 개요

**Garman–Kohlhagen 모형(Garman–Kohlhagen model)** 은 환율을 기초로 한 유럽형 옵션의 가격 모형이다. 1 유로가 $1.10$ 달러일 때 1 년 뒤 1 유로를 $1.10$ 달러에 살 권리를 산 수출입 회사는, 그 사이 환율의 흔들림만큼 이 권리의 값을 계산해야 한다. 주식과 달리 유로는 들고 있는 동안 유로 금리만큼 이자가 붙는다.

이 모형은 외국 통화를 외국 금리만큼 배당을 주는 주식으로 보고 [Black–Scholes 방정식](black-scholes-equation.md)의 공식에 두 나라의 금리를 넣어 가격을 낸다.

# 직관

달러 금리가 연 5%, 유로 금리가 연 3%, 환율 변동성이 10% 다. 오늘 달러로 1 유로를 사서 1 년 들고 있으면 유로 이자가 붙어 $e^{0.03}$ 유로가 된다. 그래서 1 년 뒤 1 유로를 받으려면 오늘 $e^{-0.03}$ 유로만 사 두면 되고, 그 값은 $1.10e^{-0.03}\approx 1.0675$ 달러다.

달러로 잰 유로는 달러 금리로 자라는 대신 두 금리의 차이로 자란다. 1 년 선도 환율은 $1.10e^{0.05-0.03}\approx 1.1222$ 다. 행사가 $1.10$ 달러인 유로 콜은 이 선도 환율을 Black–Scholes 공식에 넣어 $0.0536$ 달러이고, 같은 행사가의 유로 풋은 $0.0324$ 달러다.

# 정의

## 환율과 두 금리

환율 $S\_t$ 를 외국 통화 1 단위의 국내 통화 가격이라 한다. 국내 금리는 $r\_d$, 외국 금리는 $r\_f$ 다. 국내 위험 중립 측도 아래에서 환율은 다음을 따른다.

$$
dS_t=(r_d-r_f)S_t\thinspace dt+\sigma S_t\thinspace dW_t
$$

외국 통화를 들면 외국 금리로 이자가 붙으므로, 이자를 포함한 외국 통화의 국내 가치 $e^{r\_ft}S\_t$ 를 국내 금리로 할인한 값이 [Martingale](martingales.md) 이다. 그 조건에서 표류가 $r\_d-r\_f$ 다. 직관 절의 예는 $S\_0=1.10$, $r\_d=0.05$, $r\_f=0.03$, $\sigma=0.1$ 이다.

## Garman–Kohlhagen 공식

만기 $T$ 에 외국 통화 1 단위를 국내 통화 $K$ 에 살 권리인 콜과 팔 권리인 풋의 가격은 다음과 같다.[^1]

$$
\begin{aligned}
C&=S_0e^{-r_fT}\Phi(d_1)-Ke^{-r_dT}\Phi(d_2)\cr
P&=Ke^{-r_dT}\Phi(-d_2)-S_0e^{-r_fT}\Phi(-d_1)
\end{aligned}
$$

$\Phi$ 는 표준 [정규분포](normal-distribution.md)의 분포함수이고 $d\_1$, $d\_2$ 는 다음과 같다.

$$
d_1=\frac{\log(S_0/K)+(r_d-r_f+\sigma^2/2)T}{\sigma\sqrt T},\qquad d_2=d_1-\sigma\sqrt T
$$

직관 절의 예는 $d\_1=0.25$, $d\_2=0.15$ 이고 $C\approx 0.0536$, $P\approx 0.0324$ 다.

# 성질

## 선도 환율과 Black 공식

선도 환율은 $F=S\_0e^{(r\_d-r\_f)T}$ 이다. 두 나라 금리로 돈을 빌리고 맡기는 거래로 복제되므로 차익 거래가 없으면 이 값이어야 하고, 이것을 금리 평형(interest rate parity)이라 한다. $F$ 를 넣으면 공식은 할인 인자 $e^{-r\_dT}$ 를 곱한 [Black 공식](black-formula.md)이다.

## 콜과 풋의 관계

같은 행사가와 만기의 콜과 풋은 다음을 만족한다.

$$
C-P=S_0e^{-r_fT}-Ke^{-r_dT}
$$

직관 절의 예는 좌변이 $0.0536-0.0324$, 우변이 $1.0675-1.0464$ 이고 둘 다 약 $0.0211$ 이다.

## 국내와 외국의 대칭

1 유로를 $K$ 달러에 살 권리는 $K$ 달러를 1 유로에 팔 권리와 같다. 유로로 재면 달러 $K$ 단위에 대한 행사가 $1/K$ 유로의 풋이다. 그래서 국내 통화로 잰 콜 가격과 외국 통화로 잰 풋 가격 사이에 다음이 성립한다.

$$
C_d(S_0,K)=S_0K\thinspace P_f\Bigl(\frac{1}{S_0},\frac{1}{K}\Bigr)
$$

$P\_f$ 는 두 금리의 자리를 바꾼 Garman–Kohlhagen 공식이다. $1/S\_t$ 도 같은 변동성 $\sigma$ 의 [기하 Brown 운동](geometric-brownian-motion.md)이므로 두 공식이 서로 맞는다.

## 현물 델타와 선도 델타

콜의 가격을 환율로 미분한 값은 $e^{-r\_fT}\Phi(d\_1)$ 이다. 직관 절의 예는 $0.581$ 이다. 외국 금리의 할인 인자 때문에 이 값은 $\Phi(d\_1)$ 보다 작고, 시장은 할인 인자를 뺀 선도 델타 $\Phi(d\_1)$ 와 함께 두 값을 구별해 쓴다.

# 활용

- 환위험 관리. 외화 대금을 받거나 내야 하는 회사는 콜이나 풋으로 환율의 한쪽 방향 위험을 막는다.
- 델타로 쓰는 호가. 외환 옵션 시장은 행사가 대신 델타로 옵션을 부른다. 델타 25% 의 콜과 풋의 [내재 변동성](implied-volatility.md) 차이인 위험 반전(risk reversal)과 평균인 나비(butterfly)로 변동성 미소의 기울기와 휨을 호가한다.
- 미소 모형. 이 공식의 상수 변동성 대신 [확률적 국소 변동성 모형](stochastic-local-volatility.md)을 써서 [장벽 옵션](barrier-options.md) 같은 외환 이색 옵션의 가격을 낸다.
- 두 통화 사이의 교환. 국내 통화로 잰 두 외국 통화의 환율 $S\_1$, $S\_2$ 에 대해 보수 $(S\_1-KS\_2)^+$ 는 교환 옵션이고, 두 외국 금리를 배당률로 넣은 [Margrabe 공식](margrabe-formula.md)으로 가격이 나온다.

[^1]: Mark B. Garman and Steven W. Kohlhagen, "Foreign currency option values", *Journal of International Money and Finance* 2 (1983), 231–237.

# 연관 문서

## 선수지식

- [Black 공식](black-formula.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
