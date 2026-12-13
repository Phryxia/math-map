# 특수 semimartingale

# 개요

**특수 semimartingale(special semimartingale)** 은 [Semimartingale](semimartingales.md) 가운데, 공정한 부분과 미리 알 수 있는 추세 부분으로 나누는 방법이 하나로 정해지는 과정이다. 시간당 평균 $\lambda$ 번 오는 손님의 누적 수 $N_t$ 는 "추세 $0$ 에 잡음 $N_t$" 로도, "추세 $\lambda t$ 에 잡음 $N_t-\lambda t$" 로도 나뉘어 어느 쪽이 추세인지 정해지지 않는다. 추세는 바로 전까지의 정보로 미리 알 수 있는 것이어야 한다고 요구하면 $\lambda t$ 하나만 남고, 이 요구를 만족하는 나누기가 있는 과정이 특수 semimartingale 이다.

# 직관

[Poisson 과정](poisson-process.md) $N_t$ 는 손님이 올 때마다 $1$ 씩 뛰는 계단 함수다. $N_t$ 자체는 경로가 유계변동이므로 $0+N_t$ 가 semimartingale 의 분해이고, $N_t-\lambda t$ 가 [martingale](martingales.md) 이므로 $(N_t-\lambda t)+\lambda t$ 도 분해다. 경로가 연속이면 분해가 하나뿐이지만, 도약이 있으면 이렇게 여럿이 된다.

두 분해의 추세 $N_t$ 와 $\lambda t$ 를 견준다. 시각 $t$ 직전까지 본 사람은 $\lambda t$ 의 다음 값을 알지만, $N_t$ 가 시각 $t$ 에 뛸지는 모른다. 예를 들어 $\lambda=6$ 이면 오후 2 시 직전에 본 사람은 추세 $\lambda t$ 가 그 시각에 $12$ 라는 것을 알지만, 손님이 정확히 2 시에 올지는 모른다. 추세가 바로 전까지의 정보로 정해져야 한다고 하면 $\lambda t$ 만 남는다.

이 요구를 만족하는 추세가 없는 과정도 있다. 손님 $k$ 가 쓰는 돈을 $Y_k$ 라 하면 시각 $t$ 까지의 누적 매출은 다음과 같다.

$$
X_t=\sum_{k=1}^{N_t}Y_k
$$

시간당 손님이 $\lambda$ 명이고 한 명이 평균 $E\lbrack Y_1\rbrack$ 를 쓰므로 평균 증가율은 $\lambda E\lbrack Y_1\rbrack$ 다. $Y_k$ 의 평균이 무한이면 이 증가율이 무한이라, 미리 알 수 있는 유한한 추세로 빼 줄 수 없다.

# 정의

## 예측 가능 과정

$\lbrack 0,\infty)\times\Omega$ 위의 함수로 본 왼쪽 연속 적합 과정들이 생성하는 $\sigma$-대수에 대해 가측인 과정을 **예측 가능(predictable)** 하다고 한다. 왼쪽 연속인 적합 과정과 연속인 적합 과정은 예측 가능하다. 왼쪽 연속이면 시각 $t$ 의 값이 $t$ 직전 값들의 극한이라, 바로 전까지의 정보로 정해진다는 직관을 옮긴 정의다.

예. $\lambda t$ 는 연속이라 예측 가능하고, $N_t$ 는 예측 가능하지 않다. 직전 값의 극한인 $N_{t-}$ 는 왼쪽 연속이라 예측 가능하지만, 손님이 오는 시각에는 $N_t$ 가 그보다 $1$ 크다.

## 특수 semimartingale

semimartingale $X$ 가 다음 꼴로 쓰이면 **특수 semimartingale** 이라 한다.

$$
X_t=X_0+M_t+A_t
$$

$M$ 은 $M_0=0$ 인 국소 martingale, $A$ 는 $A_0=0$ 이고 예측 가능한 유계변동 과정이다. 이 분해를 $X$ 의 **표준 분해(canonical decomposition)** 라 한다.

예. Poisson 과정의 표준 분해는 $M_t=N_t-\lambda t$, $A_t=\lambda t$ 다. 경로가 연속인 semimartingale 은 Semimartingale 문서의 연속 분해가 표준 분해다.

## 보정자

적합 증가 과정 $V$ 가 국소적으로 적분 가능하면 $V-V^p$ 가 국소 martingale 인 예측 가능 증가 과정 $V^p$ 가 하나 있다. 이것을 $V$ 의 **보정자(compensator)** 라 한다. [Doob–Meyer 분해](doob-meyer-decomposition.md)를 국소화한 것이다.

예. $N_t$ 의 보정자는 $\lambda t$ 다.

# 성질

## 표준 분해의 유일성

정리. 예측 가능한 유계변동 국소 martingale 이 시각 $0$ 에서 $0$ 이면 확률 $1$ 로 늘 $0$ 이다. 따라서 표준 분해는 하나뿐이다[^1].

증명의 요지. 두 표준 분해 $X_0+M+A$ 와 $X_0+M^\prime+A^\prime$ 을 같다고 놓으면 $M-M^\prime=A^\prime-A$ 다. 왼쪽은 국소 martingale 이고 오른쪽은 예측 가능한 유계변동 과정이므로, 이 차는 둘을 다 갖춘 과정이다. 예측 가능한 과정의 도약은 예측 가능한 시각에서만 일어나고, 그런 시각에서 국소 martingale 의 도약은 직전 정보로 조건을 걸면 평균이 $0$ 이다. 그런데 예측 가능하면 도약 자체가 직전 정보로 정해지므로 도약이 그 평균인 $0$ 과 같아 도약이 없다. 연속인 유계변동 국소 martingale 은 Semimartingale 문서의 연속 분해의 유일성으로 $0$ 이다.

## 특수성의 판정

정리. semimartingale $X$ 에 대해 다음은 동치다[^1].

- $X$ 는 특수 semimartingale 이다.
- $\sup_{s\le t}\vert X_s-X_0\vert$ 가 국소적으로 적분 가능하다.
- $X$ 의 어떤 분해 $X=X_0+M+A$ 에서 $A$ 의 전변동 과정이 국소적으로 적분 가능하다.

셋째 조건이 성립하면 $A$ 를 그 보정자로 바꾸어 표준 분해를 얻는다. 그러므로 도약의 크기가 유계인 semimartingale, 특히 연속 semimartingale 은 특수 semimartingale 이다.

## Lévy 과정

[Lévy 과정](levy-processes.md) $X$ 의 도약 측도를 $\nu$ 라 하면, $X$ 가 특수 semimartingale 인 것은 다음과 동치다[^1].

$$
\int_{\vert x\vert\gt 1}\vert x\vert\thinspace\nu(dx)\lt\infty
$$

이것은 $E\vert X_1\vert\lt\infty$ 와 같다. 이때 표준 분해의 추세는 $A_t=tE\lbrack X_1\rbrack$ 다. 직관 절의 누적 매출은 [복합 Poisson 과정](compound-poisson-process.md)이고 도약 측도는 $Y_1$ 의 분포에 $\lambda$ 를 곱한 것이므로, $E\lbrack Y_1\rbrack=\infty$ 이면 특수 semimartingale 이 아니다.

## 예측 가능 2차 변동

국소적으로 제곱 적분 가능한 국소 martingale $M$ 의 2차 변동은 연속 부분의 2차 변동에 도약의 제곱을 더한 것이다. $M^c$ 는 $M$ 의 연속 부분이고, $\Delta M_s$ 는 시각 $s$ 의 도약이다.

$$
\lbrack M\rbrack_t=\langle M^c\rangle_t+\sum_{s\le t}(\Delta M_s)^2
$$

이 증가 과정의 보정자를 **예측 가능 2차 변동(predictable quadratic variation)** 이라 하고 $\langle M\rangle$ 로 쓴다. $M^2-\langle M\rangle$ 은 국소 martingale 이고, 따라서 $M^2$ 은 특수 semimartingale 이며 $\langle M\rangle$ 이 그 표준 분해의 추세다.

예. $M_t=N_t-\lambda t$ 는 연속 부분이 없고 도약이 모두 $1$ 이라, 도약 제곱의 합이 도약 횟수 $N_t$ 다. 그래서 $\lbrack M\rbrack_t=N_t$ 이고, 그 보정자는 직관 절에서 본 대로 $\langle M\rangle_t=\lambda t$ 다. 경로가 연속이면 $\lbrack M\rbrack$ 이 이미 연속이고 적합이라 예측 가능하므로, 두 2차 변동이 같다.

# 활용

- 측도변환. [Girsanov 정리](girsanov.md)의 일반 판본은 새 측도에서 국소 martingale $M$ 이 특수 semimartingale 이 되고, 그 표준 분해의 추세가 밀도 과정과 $M$ 의 예측 가능 2차 공변동으로 적힌다는 정리다.
- 가격 과정의 구조 조건. 위험 자산의 가격 $S$ 가 특수 semimartingale 이고 추세가 $\int\lambda\thinspace d\langle M\rangle$ 꼴이라는 구조 조건(structure condition)은 차익거래가 없는 것과 연결되고, 평균-분산 헤지의 해가 $\lambda$ 로 적힌다[^2].
- [Semimartingale 의 특성](semimartingale-characteristics.md). 도약의 크기가 유계가 되게 큰 도약을 떼어 낸 과정은 특수 semimartingale 이고, 그 표준 분해의 추세와 연속 부분의 2차 변동과 도약의 보정자를 원래 과정의 특성(characteristics)이라 한다. Lévy 과정의 Lévy–Khintchine 삼중쌍이 그 경우다[^1].

[^1]: J. Jacod, A. N. Shiryaev, *Limit Theorems for Stochastic Processes*, 2판, Springer (2003), 1장과 2장.
[^2]: M. Schweizer, "On the minimal martingale measure and the Föllmer–Schweizer decomposition", Stochastic Analysis and Applications 13 (1995), 573–599.

# 연관 문서

## 선수지식

- [Semimartingale](semimartingales.md)

## 더 알아보기

- [Semimartingale 의 특성](semimartingale-characteristics.md)

#probability #analysis
