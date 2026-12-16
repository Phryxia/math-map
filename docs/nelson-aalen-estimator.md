# Nelson–Aalen 추정량

# 개요

**Nelson–Aalen 추정량(Nelson–Aalen estimator)** 은 관찰 도중 일부 대상이 빠져나간 자료에서 시간에 따라 쌓이는 사망 위험을 추정하는 방법이다. 환자 다섯 명을 추적했는데 셋은 2, 5, 6 개월에 사망했고 둘은 3 개월과 8 개월에 연락이 끊겼다. 연락이 끊긴 두 사람의 사망 시각을 모르므로 "다섯 명 가운데 몇 명이 몇 개월 안에 사망했는가" 를 셀 수 없다. Nelson–Aalen 추정량은 사망이 일어난 각 시각에 사망자 수를 그 직전까지 관찰 중이던 사람 수로 나누고, 그 값을 시간 순서로 더한다.

# 직관

연락이 끊긴 두 사람을 빼고 세면 셋 중 셋이 8 개월 안에 사망해 비율이 $1$ 이다. 이 값은 너무 크다. 3 개월에 연락이 끊긴 사람은 적어도 3 개월은 살았고, 그 정보를 버렸기 때문이다.

정보를 버리지 않으려고 시각마다 따로 센다. 2 개월에는 다섯 명이 관찰 중이었고 한 명이 사망했으므로, 그 시각까지 살아 있던 사람이 그 시각에 사망할 비율을 $1/5$ 로 본다. 3 개월에 한 명이 빠져서 5 개월 직전에는 세 명이 관찰 중이었고 한 명이 사망했으므로 비율은 $1/3$ 이다. 6 개월 직전에는 두 명 가운데 한 명이 사망해 $1/2$ 이다.

이 비율들을 더한 값 $\hat A(t)$ 는 시각에 따라 다음 계단함수다.

$$
\hat A(t)=\begin{cases}0 & t\lt 2\cr 1/5=0.2 & 2\le t\lt 5\cr 1/5+1/3\approx 0.533 & 5\le t\lt 6\cr 1/5+1/3+1/2\approx 1.033 & 6\le t\le 8\end{cases}
$$

연락이 끊긴 사람은 끊기기 전까지 분모에 들어가고, 끊긴 뒤에는 분모에서 빠진다. 이렇게 각 사람의 정보를 관찰한 기간만큼 쓴다.

# 정의

## 중도절단 자료

대상 $i=1,\dots,n$ 의 사망 시각을 $T_i$, 관찰이 끝나는 시각을 $C_i$ 라 한다. 실제로 얻는 값은 $X_i=\min(T_i,C_i)$ 와, $T_i\le C_i$ 이면 $1$ 이고 아니면 $0$ 인 $\delta_i$ 다. $\delta_i$ 는 사망을 관찰했는지를 나타낸다. 이런 자료를 **중도절단 자료(censored data)** 라 한다.

개요의 환자는 $(X_i,\delta_i)$ 가 $(2,1)$, $(3,0)$, $(5,1)$, $(6,1)$, $(8,0)$ 이다. $T_i$ 와 $C_i$ 는 서로 독립이라고 둔다.

## 위험률과 누적 위험률

$T$ 가 밀도 $f$ 를 갖고 생존함수가 $S(t)=P(T\gt t)$ 일 때 다음 $\alpha(t)$ 를 **위험률(hazard rate)** 이라 한다.

$$
\alpha(t)=\lim_{h\to 0}\frac{P(t\le T\lt t+h\mid T\ge t)}{h}=\frac{f(t)}{S(t)}
$$

시각 $t$ 까지 살아 있던 사람이 바로 다음 짧은 시간에 사망할 비율이다. 다음 적분 $A(t)$ 를 **누적 위험률(cumulative hazard)** 이라 한다.

$$
A(t)=\int_0^t\alpha(s)\thinspace ds
$$

$S(t)=e^{-A(t)}$ 가 성립한다. [지수분포](exponential-distribution.md)는 위험률이 상수 $\lambda$ 이고 $A(t)=\lambda t$ 다.

## 계수과정과 위험집합

시각 $t$ 까지 관찰된 사망 수 $N(t)$ 와 시각 $t$ 직전에 관찰 중인 사람 수 $Y(t)$ 를 다음 두 합으로 둔다. 두 합은 $i=1$ 부터 $n$ 까지 걸친다.

$$
\begin{gathered}
N(t)=\sum\mathbf 1\lbrace X_i\le t,\thinspace\delta_i=1\rbrace \cr
Y(t)=\sum\mathbf 1\lbrace X_i\ge t\rbrace
\end{gathered}
$$

$N$ 을 **계수과정(counting process)**, $Y(t)$ 를 **위험집합(risk set)** 의 크기라 한다. 개요의 자료에서 $Y(2)=5$, $Y(5)=3$, $Y(6)=2$ 다.

## 추정량

사망이 관찰된 시각을 $t_1\lt t_2\lt\cdots$ 로, 시각 $t_j$ 의 사망 수를 $d_j$ 로 쓴다. 누적 위험률의 Nelson–Aalen 추정량은 다음 식이다[^1][^2].

$$
\hat A(t)=\sum\frac{d_j}{Y(t_j)}=\int_0^t\frac{J(s)}{Y(s)}\thinspace dN(s)
$$

합은 $t_j\le t$ 인 모든 $j$ 에 걸친다. $J(s)$ 는 $Y(s)\gt 0$ 이면 $1$, 아니면 $0$ 이고 $0/0=0$ 으로 둔다. 직관 절의 계단함수가 이 추정량이다.

# 성질

## 보정항과 martingale

중도절단이 독립이면 [Doob–Meyer 분해](doob-meyer-decomposition.md)에서 계수과정 $N$ 의 보정항은 $Y(s)\alpha(s)$ 를 $0$ 부터 $t$ 까지 적분한 값이다. 시각 $s$ 직전에 관찰 중인 $Y(s)$ 명이 각자 위험률 $\alpha(s)$ 로 사망하기 때문이다. 그래서 다음 $M$ 은 [martingale](martingales.md) 이다.

$$
M(t)=N(t)-\int_0^tY(s)\alpha(s)\thinspace ds
$$

$dN=Y\alpha\thinspace ds+dM$ 을 추정량에 넣으면 다음 등식을 얻는다. 둘째 줄은 $A^\ast$ 의 정의다.

$$
\begin{gathered}
\hat A(t)-A^\ast(t)=\int_0^t\frac{J(s)}{Y(s)}\thinspace dM(s) \cr
A^\ast(t)=\int_0^tJ(s)\alpha(s)\thinspace ds
\end{gathered}
$$

우변은 예측 가능한 과정을 martingale 에 대해 적분한 것이므로 다시 martingale 이고 평균이 $0$ 이다. $\hat A(t)$ 는 $A^\ast(t)$ 의 불편추정량이다. $A^\ast$ 와 $A$ 는 위험집합이 빈 뒤에만 다르다[^3].

## 분산

앞 절의 martingale 의 예측 가능 2차 변동은 $J(s)\alpha(s)/Y(s)$ 를 $0$ 부터 $t$ 까지 적분한 값이다. $\alpha(s)\thinspace ds$ 대신 $dN(s)/Y(s)$ 를 넣으면 다음 분산 추정량을 얻는다.

$$
\hat\sigma^2(t)=\sum\frac{d_j}{Y(t_j)^2}
$$

합은 $t_j\le t$ 인 모든 $j$ 에 걸친다. 개요의 자료에서 $t=6$ 이면 $\hat\sigma^2$ 은 $1/25$, $1/9$, $1/4$ 를 더한 값이라 약 $0.401$ 이다.

## 점근정규성

$n\to\infty$ 에서 $Y(s)/n$ 이 양수 함수 $y(s)$ 로 확률수렴하면 $\sqrt n(\hat A-A)$ 는 평균 $0$ 의 Gauss martingale 로 분포수렴한다[^3]. 그 분산은 $\alpha(s)/y(s)$ 를 $0$ 부터 $t$ 까지 적분한 값이다. 증명은 앞 절의 martingale 에 Rebolledo 의 martingale [중심극한정리](central-limit-theorem.md)를 쓴다. 이 결과로 $\hat A(t)$ 에서 $1.96\thinspace\hat\sigma(t)$ 를 빼고 더한 구간이 $A(t)$ 의 근사 95% 신뢰구간이 된다.

## Kaplan–Meier 추정량

생존함수 $S(t)$ 의 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)은 다음 곱이다[^4].

$$
\hat S(t)=\prod\Bigl(1-\frac{d_j}{Y(t_j)}\Bigr)
$$

곱은 $t_j\le t$ 인 모든 $j$ 에 걸친다. $\hat A$ 의 증분 $d_j/Y(t_j)$ 마다 $1-x$ 를 곱한 것이므로 $\hat S$ 는 $\hat A$ 의 곱적분(product integral)이다. $1-x\le e^{-x}$ 이므로 $\hat S(t)\le e^{-\hat A(t)}$ 다. 개요의 자료에서 $t=6$ 이면 $\hat S$ 는 $0.8$, $2/3$, $0.5$ 를 곱한 값이라 약 $0.267$ 이고, $e^{-\hat A}$ 는 $e^{-1.033}$ 이라 약 $0.356$ 이다.

# 활용

- 생존분석(survival analysis). 누적 위험률 그림은 위험률이 상수인지(직선), 시간에 따라 커지는지(아래로 볼록)를 보는 데 쓴다. Nelson 이 고장 자료의 위험률 그림으로 처음 제안했다[^1].
- [로그순위 검정](log-rank-test.md). 두 집단의 위험률이 같다는 가설에서, 각 사망 시각의 집단 1 사망 수에서 위험집합 크기 비율로 기대한 수를 뺀 값을 더한다. 이 합은 같은 꼴의 martingale 적분이어서 앞의 점근정규성으로 분포가 정해진다.
- [Cox 비례위험 모형](cox-proportional-hazards.md). 회귀계수를 추정한 뒤 기준 누적 위험률을 추정하는 Breslow 추정량은 $Y(t_j)$ 를 공변량 가중합으로 바꾼 Nelson–Aalen 추정량이다[^3].
- [Poisson 과정](poisson-process.md)의 강도 추정. 도착률이 시각에 따라 바뀌는 계수과정에서 $Y\equiv 1$ 로 두면 $\hat A(t)=N(t)$ 가 누적 강도의 추정량이다.

[^1]: W. Nelson, Hazard plotting for incomplete failure data, Journal of Quality Technology 1 (1969), 27–52.
[^2]: O. Aalen, Nonparametric inference for a family of counting processes, The Annals of Statistics 6 (1978), 701–726.
[^3]: P. K. Andersen, Ø. Borgan, R. D. Gill, N. Keiding, Statistical Models Based on Counting Processes, Springer (1993), Chapter IV.
[^4]: E. L. Kaplan, P. Meier, Nonparametric estimation from incomplete observations, Journal of the American Statistical Association 53 (1958), 457–481.

# 연관 문서

## 선수지식

- [Doob–Meyer 분해](doob-meyer-decomposition.md)

## 더 알아보기

- [Kaplan–Meier 추정량](kaplan-meier-estimator.md)
- [로그순위 검정](log-rank-test.md)

#statistics #probability #measure_theory
