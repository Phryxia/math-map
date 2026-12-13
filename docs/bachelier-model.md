# Bachelier 모형

# 개요

**Bachelier 모형(Bachelier model)** 은 가격이 일정한 크기의 정규 잡음을 더해 가며 움직인다고 두는 옵션 가격 모형이다. 선도금리가 1 퍼센트인 금리 옵션처럼 기초 가격이 $0$ 에 가까우면, 가격이 비율로 움직인다고 보는 [Black–Scholes 방정식](black-scholes-equation.md)은 금리가 $0$ 아래로 내려가는 경우를 다루지 못하고, 금리가 $0$ 에 가까울수록 비율로 잰 변동성이 커진다. Bachelier 모형은 가격의 변화를 비율 대신 절대 크기로 재고, 옵션 가격을 정규분포의 분포함수와 밀도로 닫힌 꼴로 낸다.

# 직관

1 년 뒤의 선도금리 $F_1$ 이 오늘의 $0.01$ 을 중심으로 표준편차 $0.008$ 인 정규분포를 따른다고 하자. 이 금리가 행사 금리 $K$ 를 넘는 만큼을 받는 계약의 가격은 $\mathbb E\lbrack(F_1-K)^+\rbrack$ 다. 할인은 생략한다.

- $K=0.01$ 이면 넘는 만큼의 기댓값은 표준편차에 $1/\sqrt{2\pi}\approx 0.399$ 를 곱한 $0.00319$ 다.
- $K=0.015$ 이면 $0.00130$ 이다. 넘으려면 표준편차의 $0.625$ 배만큼 올라야 해서 기댓값이 작다.
- $K=0.005$ 이면 $0.00630$ 이다. 이미 $0.005$ 만큼 넘어 있는 몫이 더해진다.

금리가 $0$ 보다 작을 확률은 $0$ 이 평균에서 표준편차의 $0.01/0.008=1.25$ 배 아래에 있으므로 표준정규분포에서 $-1.25$ 아래일 확률인 약 $0.106$ 이다. 이 모형은 그 경우도 그대로 계산에 넣는다.

같은 금리를 Black–Scholes 식으로 다루면 금리가 $0.005$ 로 내려가도 $0.01$ 일 때와 같은 비율로 흔들려야 한다. 실제 금리 시장에서는 금리 수준이 낮아져도 하루 변화의 크기가 비율만큼 줄지 않아, 비율로 잰 변동성이 금리 수준에 따라 크게 달라진다.

# 정의

## 모형

선도가격 $F_t$ 가 다음을 따르는 모형을 Bachelier 모형이라 한다.[^1]

$$
dF_t=\sigma_N\thinspace dW_t
$$

$W_t$ 는 [Brown 운동](brownian-motion.md)이고 $\sigma_N\gt 0$ 을 **정규 변동성(normal volatility)** 이라 한다. 잡음의 크기가 가격 수준에 곱해지지 않으므로, $F_T$ 는 평균 $F_0$, 분산 $\sigma_N^2T$ 인 정규분포를 따른다.

직관 절의 예는 $F_0=0.01$, $\sigma_N=0.008$, $T=1$ 이다. 금리 시장에서는 $\sigma_N$ 을 베이시스 포인트(basis point, 만분의 1) 단위로 적어 $80$ 이라 쓴다.

# 성질

## 가격 공식

만기 $T$, 행사가 $K$ 인 콜의 할인 전 가격은 다음과 같다. $d$ 는 선도가격이 행사가보다 표준편차의 몇 배만큼 위에 있는지를 잰다.

$$
\begin{aligned}
d&=\frac{F_0-K}{\sigma_N\sqrt T}\cr
C&=(F_0-K)\thinspace\Phi(d)+\sigma_N\sqrt T\thinspace\varphi(d)
\end{aligned}
$$

$\Phi$ 와 $\varphi$ 는 [정규분포](normal-distribution.md)의 분포함수와 밀도다.

증명의 요지. 표준정규 $Z$ 로 $F_T=F_0+\sigma_N\sqrt T\thinspace Z$ 라 두면 $F_T\gt K$ 는 $Z\gt -d$ 와 같다. 그 범위에서 보수를 상수 부분과 $Z$ 에 비례하는 부분으로 나눠 적분한다.

$$
\begin{aligned}
C&=\int_{-d}^\infty\bigl(F_0-K+\sigma_N\sqrt T\thinspace z\bigr)\varphi(z)\thinspace dz\cr
&=(F_0-K)\Phi(d)+\sigma_N\sqrt T\int_{-d}^\infty z\varphi(z)\thinspace dz
\end{aligned}
$$

$\varphi'(z)=-z\varphi(z)$ 이므로 마지막 적분은 $\varphi(-d)=\varphi(d)$ 다.

풋 가격은 $P=C-(F_0-K)$ 다. 보수의 차 $(F_T-K)^+-(K-F_T)^+$ 가 $F_T-K$ 이고 그 기댓값이 $F_0-K$ 이기 때문이다. $K=F_0$ 이면 $d=0$ 이고 콜 가격은 다음이다.

$$
C_{\mathrm{ATM}}=\sigma_N\sqrt{\frac{T}{2\pi}}\approx 0.399\thinspace\sigma_N\sqrt T
$$

## Black–Scholes 모형과의 관계

행사가가 선도가격과 같은 콜의 Black–Scholes 가격은 변동성이 작을 때 $0.399\thinspace\sigma F_0\sqrt T$ 로 근사된다. 비율 변동성 $\sigma$ 에 가격 수준 $F_0$ 을 곱한 것이 한 해 동안 가격이 흔들리는 절대 크기이므로, 그 근처에서 두 모형의 변동성은 $\sigma_N\approx\sigma F_0$ 로 대응한다. $F_0=100$, $\sigma=0.2$, $T=1$ 이면 Black–Scholes 가격 $7.966$ 에 대해 $\sigma_N=20$ 인 Bachelier 가격은 $7.979$ 다.

두 모형의 차이는 행사가가 멀 때 나타난다. Black–Scholes 모형의 가격 분포는 오른쪽 꼬리가 두꺼운 로그정규분포이고 Bachelier 모형의 분포는 좌우 대칭이다. 그래서 같은 시장 가격을 Black–Scholes [내재 변동성](implied-volatility.md)으로 바꾸면, Bachelier 모형에서 나온 가격은 낮은 행사가에서 더 큰 변동성을 준다.

## 음수 가격

$F_T\lt 0$ 일 확률은 다음과 같고 항상 양수다.

$$
\Pr(F_T\lt 0)=\Phi\Bigl(-\frac{F_0}{\sigma_N\sqrt T}\Bigr)
$$

주가에는 맞지 않는 성질이지만, 금리처럼 음수가 될 수 있는 대상에서는 가격 공식이 $F_0\le 0$ 이나 $K\le 0$ 에서도 그대로 쓰인다.

# 활용

- 금리 옵션의 호가. 유럽과 일본의 금리가 음수로 내려간 뒤 스왑션과 캡의 변동성은 정규 변동성으로 호가되는 것이 표준이 되었다.
- [SABR 모형](sabr-model.md)(stochastic alpha beta rho)의 $\beta=0$. 이 경우 SABR 모형의 선도가격은 변동성이 무작위로 움직이는 Bachelier 모형이다.
- 스프레드 옵션. 두 가격의 차이처럼 음수가 될 수 있는 대상의 옵션에 쓴다.
- 역사. Bachelier 는 1900 년 학위논문에서 파리 증권거래소의 국채 가격을 이 모형으로 다루었고, 이것이 Brown 운동을 수학적으로 다룬 첫 연구 가운데 하나다.[^1]

[^1]: Louis Bachelier, "Théorie de la spéculation", *Annales scientifiques de l'École Normale Supérieure* 17 (1900), 21–86.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
