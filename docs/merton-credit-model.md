# Merton 신용 위험 모형

# 개요

**Merton 신용 위험 모형(Merton model of credit risk)** 은 회사가 빚을 갚지 못하는 사건을 만기에 회사 자산의 가치가 빚보다 작아지는 사건으로 두고, 주식과 회사채의 가격을 옵션 가격으로 계산하는 모형이다. 자산이 $100$ 인 회사가 1 년 뒤 $80$ 을 갚아야 하면, 주주는 1 년 뒤 자산에서 $80$ 을 뺀 나머지를 갖고 자산이 $80$ 보다 작으면 아무것도 갖지 못한다. 이 보수는 자산을 기초로 한 행사가 $80$ 의 콜과 같으므로, [Black–Scholes 방정식](black-scholes-equation.md)의 공식으로 주식의 값과 회사채의 값, 그리고 회사채가 무위험 채권보다 얼마나 높은 이자를 줘야 하는지가 정해진다.

# 직관

회사의 자산 가치가 $100$ 이고 1 년 수익률의 표준편차인 변동성이 $0.25$ 다. 1 년 뒤 액면 $80$ 을 갚는 회사채가 있고 무위험 금리는 연속 복리 연 $0.05$ 다. 주식은 자산에 대한 행사가 $80$ 의 콜이므로 Black–Scholes 공식으로 $25.41$ 이다. 자산은 주식과 회사채로 나뉘므로 회사채의 값은 $100-25.41=74.59$ 다.

같은 액면의 무위험 채권은 $80e^{-0.05}=76.10$ 이다. 차이 $1.51$ 은 회사가 빚을 다 갚지 못할 때 채권자가 잃는 몫의 값이고, 자산에 대한 행사가 $80$ 의 풋 가격과 같다. 회사채의 연 수익률은 $\log(80/74.59)\approx 0.070$ 이므로 무위험 금리보다 $0.020$ 높다.

자산이 1 년 뒤 $80$ 아래로 떨어질 위험 중립 확률은 약 $0.167$ 이다. 채권자는 그 경우에 남은 자산 전부를 받는다.

# 정의

## 자산과 부채

회사 자산의 가치 $V_t$ 가 위험 중립 측도 아래에서 다음 [기하 Brown 운동](geometric-brownian-motion.md)을 따른다.

$$
dV_t=rV_t\thinspace dt+\sigma V_t\thinspace dW_t
$$

회사의 빚은 만기 $T$ 에 액면 $F$ 를 갚는 할인채 하나다. 만기에 $V_T\lt F$ 이면 회사가 **부도(default)** 나고 채권자가 자산 전부를 갖는다. 만기의 주식 값 $E_T$ 와 회사채 값 $D_T$ 는 다음과 같다.

$$
\begin{aligned}
E_T&=(V_T-F)^+\cr
D_T&=\min(V_T,F)\cr
&=F-(F-V_T)^+
\end{aligned}
$$

주식은 자산에 대한 콜이고, 회사채는 무위험 채권에서 자산에 대한 풋을 뺀 것이다. 직관 절의 예는 $V_0=100$, $F=80$, $\sigma=0.25$, $r=0.05$, $T=1$ 이다.

## 신용 스프레드

회사채의 오늘 값 $D_0$ 에서 정한 수익률과 무위험 금리의 차이를 **신용 스프레드(credit spread)** 라 한다. 무위험 채권의 값 $Fe^{-rT}$ 에 견줘 회사채가 얼마나 싼지를 연 이율로 바꾼 값이다.

$$
s(T)=-\frac{1}{T}\log\frac{D_0}{Fe^{-rT}}
$$

직관 절의 예는 $s(1)=-\log(74.59/76.10)\approx 0.020$ 이다.

# 성질

## 주식과 회사채의 가격

Black–Scholes 공식에서 다음이 나온다.[^1] 회사채는 자산에서 주식을 뺀 $D_0=V_0-E_0$ 이다.

$$
\begin{aligned}
E_0&=V_0\Phi(d_1)-Fe^{-rT}\Phi(d_2)\cr
D_0&=V_0\Phi(-d_1)+Fe^{-rT}\Phi(d_2)
\end{aligned}
$$

$\Phi$ 는 표준 [정규분포](normal-distribution.md)의 분포함수이고 $d_1$, $d_2$ 는 다음과 같다.

$$
\begin{aligned}
d_1&=\frac{\log(V_0/F)+(r+\sigma^2/2)T}{\sigma\sqrt T}\cr
d_2&=d_1-\sigma\sqrt T
\end{aligned}
$$

위험 중립 측도 아래에서 부도 확률은 $P(V_T\lt F)=\Phi(-d_2)$ 다. 직관 절의 예는 $d_1\approx 1.218$, $d_2\approx 0.968$ 이고 부도 확률은 $\Phi(-0.968)\approx 0.167$ 이다.

## 스프레드의 만기 구조

$D_0$ 의 식을 $Fe^{-rT}$ 로 나눠 스프레드의 정의에 넣으면 다음이 나온다.

$$
s(T)=-\frac{1}{T}\log\Bigl(\Phi(d_2)+\frac{V_0}{Fe^{-rT}}\Phi(-d_1)\Bigr)
$$

직관 절의 회사에 만기만 바꾸어 넣으면 다음 값이 나온다. 스프레드는 연 이율을 퍼센트포인트로 적었다.

| 만기(년) | 0.25 | 1 | 5 | 10 |
| --- | --- | --- | --- | --- |
| 스프레드(퍼센트포인트) | 0.65 | 2.01 | 1.59 | 1.12 |
| 부도 확률 | 0.034 | 0.167 | 0.285 | 0.302 |

스프레드는 만기 1 년 근처에서 가장 크고 양쪽으로 줄어든다. 만기가 길면 부도 확률은 커지지만, 그 손실을 $T$ 로 나눠 연 이율로 바꾸므로 스프레드는 줄어든다.

$V_0\gt F$ 이면 $T\to 0$ 일 때 $s(T)\to 0$ 이다. 자산이 연속으로 움직이므로 짧은 시간에 빚보다 작아질 확률이 지수적으로 작아진다. 실제 회사채는 만기가 짧아도 양의 스프레드를 가지므로, 이 차이는 모형에 갑작스러운 부도가 없다는 데서 생긴다.

## 주식 변동성과 자산 변동성

회사의 자산 가치와 자산 변동성은 시장에서 보이지 않는다. 주식 가격 $E_0$ 과 주식 변동성 $\sigma_E$ 는 보인다. 주식 값은 자산의 함수 $E(t,V)$ 이고, [Itô 적분](ito-integral.md)의 공식으로 $dE_t$ 를 계산하면 $dW_t$ 항은 $\partial_VE\cdot\sigma V_t\thinspace dW_t$ 다. Black–Scholes 공식에서 $\partial_VE=\Phi(d_1)$ 이므로, $dW_t$ 의 계수를 $\sigma_EE_t$ 로 적은 것과 맞추면 다음 관계가 나온다.

$$
\sigma_EE_0=\Phi(d_1)\thinspace\sigma V_0
$$

이 식과 주식 가격 공식을 연립해 $V_0$ 과 $\sigma$ 를 푼다. 직관 절의 예는 $\Phi(d_1)\approx 0.888$ 이므로 주식 변동성은 다음과 같다.

$$
\sigma_E\approx\frac{0.888\times 0.25\times 100}{25.41}\approx 0.87
$$

빚이 많을수록 $V_0/E_0$ 이 커져 주식 변동성이 자산 변동성보다 커진다.

## 만기 전 부도

빚의 계약이 자산 가치가 만기 전에 한 값 $B$ 아래로 떨어지면 부도로 정하면, 부도 시각은 자산이 $B$ 에 처음 닿는 시각이다. 이 확장을 Black–Cox 모형(Black–Cox model)이라 한다.[^2] 회사채의 가격은 [장벽 옵션](barrier-options.md)의 반사원리로 닫힌 꼴로 계산된다.

# 활용

- 부도 거리. 자산과 빚의 차이를 자산 변동성의 몇 배인지로 잰 다음 값을 부도 거리(distance to default)라 하고, 실세계 부도 확률의 순위를 매기는 데 쓴다. $\mu$ 는 자산의 실세계 수익률이다.

$$
\frac{\log(V_0/F)+(\mu-\sigma^2/2)T}{\sigma\sqrt T}
$$

- 주식과 회사채의 연결. 주가가 떨어지면 $V_0$ 이 줄어 스프레드가 커지므로, 주식 시장의 움직임에서 회사채 가격의 변화를 어림한다.
- 자본 구조. 빚의 액면과 만기를 바꿀 때 주식과 회사채의 값이 어떻게 나뉘는지 계산한다.
- 상관된 부도. 여러 회사의 자산을 상관된 [Brown 운동](brownian-motion.md)으로 두면 부도가 함께 일어날 확률이 나온다. 정규분포의 [코퓰라](copulas.md)로 부도 시각을 묶는 모형도 같은 상관 구조를 쓴다.

[^1]: Robert C. Merton, "On the pricing of corporate debt: the risk structure of interest rates", *Journal of Finance* 29 (1974), 449–470.
[^2]: Fischer Black and John C. Cox, "Valuing corporate securities: some effects of bond indenture provisions", *Journal of Finance* 31 (1976), 351–367.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

- [부도 강도 모형](reduced-form-credit-models.md)
- [신용 가치 조정](credit-valuation-adjustment.md)

#probability #statistics
