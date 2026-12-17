# Cox 비례위험 모형

# 개요

**Cox 비례위험 모형(Cox proportional hazards model)** 은 나이, 치료, 병기 같은 변수가 사망 위험을 몇 배로 바꾸는지 추정하는 회귀 모형이다. 새 치료를 받은 환자 넷과 기존 치료를 받은 환자 넷을 추적했는데 일부는 도중에 연락이 끊겼다. [로그순위 검정](log-rank-test.md)은 두 집단의 위험이 같은지만 판정하고, 새 치료가 위험을 몇 배로 줄이는지, 나이를 함께 고려하면 그 배율이 어떻게 되는지는 답하지 않는다. Cox 모형은 시각마다 바뀌는 기준 위험은 그대로 두고 변수가 그 위험에 곱하는 배율만 모수로 두어, 사망 시각마다 "사망한 사람이 위험집합에서 뽑힐 확률" 로 그 배율을 추정한다.

# 직관

로그순위 검정의 자료를 쓴다. 새 치료 쪽은 3, 7 개월에 사망하고 5, 9 개월에 연락이 끊겼으며, 기존 치료 쪽은 2, 4, 6 개월에 사망하고 8 개월에 연락이 끊겼다. 새 치료를 받은 사람의 위험이 기존 치료를 받은 사람의 $r$ 배라고 둔다.

2 개월 직전에 새 치료 쪽 넷과 기존 치료 쪽 넷이 관찰 중이었다. 각 사람의 위험에 비례해 한 명이 사망한다면, 사망자가 기존 치료 쪽의 특정 한 사람일 확률은 $1/(4r+4)$ 다. 그 시각의 기준 위험이 얼마이든 분자와 분모에 똑같이 곱해져 지워진다.

다섯 사망 시각마다 같은 확률을 곱하면 다음 함수가 나온다.

$$
L(r)=\frac{1}{4r+4}\cdot\frac{r}{4r+3}\cdot\frac{1}{3r+3}\cdot\frac{1}{2r+2}\cdot\frac{r}{2r+1}
$$

이 값을 가장 크게 하는 $r$ 은 약 $0.545$ 다. 새 치료가 사망 위험을 약 $0.55$ 배로 줄인다는 추정이다.

# 정의

## 모형

대상 $i$ 의 공변량을 $x_i\in\mathbb R^p$ 라 한다. 위험률이 다음 꼴이라고 두는 것이 Cox 비례위험 모형이다[^1].

$$
\alpha(t\mid x_i)=\alpha_0(t)\thinspace e^{\beta^{\mathsf T}x_i}
$$

$\alpha_0$ 는 모든 공변량이 $0$ 인 사람의 위험률이고 **기준 위험률(baseline hazard)** 이라 한다. 형태를 정하지 않는다. $e^{\beta_k}$ 는 $k$ 번째 공변량이 $1$ 늘 때 위험률에 곱해지는 배율이고 **위험비(hazard ratio)** 라 한다. 직관 절에서는 $x_i$ 가 새 치료이면 $1$, 아니면 $0$ 이고 $r=e^\beta$ 다.

## 부분가능도

사망이 관찰된 시각을 $t_1\lt t_2\lt\cdots$, 시각 $t_j$ 에 사망한 사람을 $i_j$, 시각 $t_j$ 직전의 위험집합을 $R_j$ 로 쓴다. 동시 사망이 없을 때 다음 함수를 **부분가능도(partial likelihood)** 라 한다.

$$
L(\beta)=\prod\frac{e^{\beta^{\mathsf T}x_{i_j}}}{\sum e^{\beta^{\mathsf T}x_i}}
$$

곱은 사망이 관찰된 모든 시각 $t_j$ 에 걸치고, 분모의 합은 $i\in R_j$ 에 걸친다. 각 인수는 $t_j$ 에 한 명이 사망한다는 조건에서 그 사람이 $i_j$ 일 조건부 확률이고, $\alpha_0(t_j)$ 가 분자와 분모에서 지워진다. $L$ 을 최대로 하는 $\hat\beta$ 가 $\beta$ 의 추정량이다. 직관 절의 $L(r)$ 이 이 식이다.

# 성질

## 점수와 로그순위 검정

$\log L$ 을 $\beta$ 로 미분한 점수는 다음 값이다.

$$
U(\beta)=\sum\Big(x_{i_j}-\bar x_j(\beta)\Big)
$$

합은 사망이 관찰된 모든 시각 $t_j$ 에 걸친다. 여기서 $\bar x_j(\beta)$ 는 위험집합 $R_j$ 에 속한 사람들의 $x_i$ 를 $e^{\beta^{\mathsf T}x_i}$ 로 가중해 평균한 값이다. 사망 시각마다 사망한 사람의 공변량에서 위험집합의 가중 평균을 뺀 것이다. 공변량이 집단 표시 하나이고 $\beta=0$ 이면 $\bar x_j(0)$ 은 위험집합에서 집단 A 가 차지하는 비율이고, $U(0)$ 은 로그순위 검정의 $U$ 와 같다. 직관 절의 자료에서 $U(0)=-0.738$ 이다.

## 점근정규성

$\hat\beta$ 는 근사적으로 평균 $\beta$, 공분산 $I(\hat\beta)^{-1}$ 인 정규분포를 따른다. $I$ 는 $-\log L$ 의 2계 도함수다. 부분가능도는 보통의 가능도가 아니어서 [최대가능도 추정](maximum-likelihood.md)의 증명을 그대로 쓸 수 없다. Andersen 과 Gill 은 $U$ 가 계수과정의 martingale 적분임을 써서 이 결과를 증명했다[^2].

직관 절의 자료에서 $\hat\beta=\log 0.545\approx -0.61$ 이다. 사망 시각마다 위험집합에서 새 치료 쪽이 뽑힐 확률을 $p_j$ 로 두면 $I(\hat\beta)$ 는 $p_j(1-p_j)$ 들의 합인 약 $1.18$ 이고 표준오차는 약 $0.92$ 다. 표본이 작아 위험비 $0.55$ 와 $1$ 을 가를 수 없다.

## Breslow 추정량

기준 누적 위험률 $A_0(t)=\int_0^t\alpha_0(s)\thinspace ds$ 의 추정량은 다음 함수다[^3].

$$
\hat A_0(t)=\sum\frac{d_j}{\sum e^{\hat\beta^{\mathsf T}x_i}}
$$

바깥 합은 $t_j\le t$ 인 사망 시각에 걸치고, 분모의 합은 $i\in R_j$ 에 걸친다. $d_j$ 는 시각 $t_j$ 의 사망 수다. 이 추정량은 [Nelson–Aalen 추정량](nelson-aalen-estimator.md)의 분모 $Y(t_j)$ 를 위험비로 가중한 합으로 바꾼 것이고, $\hat\beta=0$ 이면 Nelson–Aalen 추정량이다. 공변량 $x$ 인 사람의 생존함수는 $e^{-\hat A_0(t)e^{\hat\beta^{\mathsf T}x}}$ 로 추정한다.

## 비례위험 가정

모형에서 공변량 $x$ 인 사람의 생존함수는 $S_0(t)^{e^{\beta^{\mathsf T}x}}$ 이므로 $\log(-\log S(t))$ 는 집단마다 상수만큼 평행이동한 곡선이다. 집단별 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)으로 이 곡선을 그려 평행에서 벗어나면 가정이 맞지 않는다. 그런 변수는 층으로 나눠 층마다 다른 $\alpha_0$ 를 두거나 시간에 따라 바뀌는 계수를 둔다.

# 활용

- 임상시험과 역학. 치료 효과를 나이, 성별, 병기를 보정한 위험비와 신뢰구간으로 보고한다.
- 동시 사망의 처리. 같은 시각에 여럿이 사망하면 Breslow 근사나 Efron 근사로 부분가능도의 분모를 고친다.
- 시간에 따라 바뀌는 공변량. $x_i$ 를 $x_i(t)$ 로 바꿔도 부분가능도의 꼴이 그대로이므로, 치료 도중 바뀐 투여량이나 측정값을 공변량으로 쓴다[^2].
- 신뢰성 공학(reliability engineering). 온도나 부하가 부품의 고장 위험을 몇 배로 바꾸는지 추정한다.

[^1]: D. R. Cox, Regression models and life-tables, Journal of the Royal Statistical Society, Series B 34 (1972), 187–220.
[^2]: P. K. Andersen, R. D. Gill, Cox's regression model for counting processes: a large sample study, The Annals of Statistics 10 (1982), 1100–1120.
[^3]: P. K. Andersen, Ø. Borgan, R. D. Gill, N. Keiding, Statistical Models Based on Counting Processes, Springer (1993), Chapter VII.

# 연관 문서

## 선수지식

- [로그순위 검정](log-rank-test.md)

## 더 알아보기

- [가속 수명 모형](accelerated-failure-time.md)
- [취약성 모형](frailty-models.md)
- [Fine–Gray 모형](fine-gray-model.md)
- [Schoenfeld 잔차](schoenfeld-residuals.md)

#statistics #probability
