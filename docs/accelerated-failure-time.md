# 가속 수명 모형

# 개요

**가속 수명 모형(accelerated failure time model)** 은 치료, 온도, 부하 같은 변수가 수명을 몇 배로 늘이거나 줄이는지 추정하는 회귀 모형이다. 새 치료를 받은 환자 넷과 기존 치료를 받은 환자 넷을 추적했는데 일부는 도중에 연락이 끊겼다. [Cox 비례위험 모형](cox-proportional-hazards.md)은 새 치료가 매 순간의 사망 위험을 몇 배로 바꾸는지 답하지만, 환자에게 필요한 답은 "새 치료로 수명이 얼마나 늘어나는가" 인 경우가 많다. 가속 수명 모형은 새 치료를 받은 사람의 생존 곡선이 기존 치료 쪽 곡선을 가로로 일정한 배율만큼 늘인 것이라고 두고, 그 배율을 추정한다.

# 직관

두 집단의 사망 위험이 시간에 따라 변하지 않는다고 둔다. 기존 치료 쪽은 2, 4, 6 개월에 사망하고 8 개월에 연락이 끊겼다. 네 사람이 관찰된 시간을 모두 더하면 $20$ 개월이고 그 동안 3 명이 사망했으므로, 한 달에 사망하는 비율을 $3/20=0.15$ 로 추정한다. 새 치료 쪽은 3, 7 개월에 사망하고 5, 9 개월에 연락이 끊겼으며, 관찰 시간 $24$ 개월 동안 2 명이 사망해 비율이 $2/24\approx 0.083$ 이다.

위험이 일정하면 평균 수명은 비율의 역수다. 기존 치료 쪽은 약 $6.7$ 개월, 새 치료 쪽은 $12$ 개월이므로 새 치료가 수명을 약 $1.8$ 배로 늘인다고 추정한다. 이 배율이 시각에 상관없이 같다면, 기존 치료 쪽 환자의 절반이 사망하는 시각과 새 치료 쪽 환자의 절반이 사망하는 시각의 비도 $1.8$ 이다. 위험의 비 $0.083/0.15\approx 0.56$ 은 배율의 역수이고, Cox 모형으로 같은 자료에서 얻은 위험비 약 $0.545$ 와 가깝다.

# 정의

## 모형

대상 $i$ 의 공변량을 $x_i$ 라 할 때 수명 $T_i$ 가 다음 등식을 만족한다고 두는 것이 가속 수명 모형이다.

$$
\log T_i=\mu+\gamma^{\mathsf T}x_i+\sigma\varepsilon_i
$$

$\varepsilon_i$ 는 분포가 정해진 독립 오차이고, $\mu$, $\gamma$, $\sigma\gt 0$ 이 모수다. $e^{\gamma_k}$ 를 **시간비(time ratio)** 또는 가속 인자라 하고, $k$ 번째 공변량이 $1$ 늘 때 수명에 곱해지는 배율이다. 직관 절에서는 $x_i$ 가 새 치료이면 $1$, 아니면 $0$ 이고 $e^\gamma\approx 1.8$ 이다.

생존함수로 쓰면 $S(t\mid x)=S_0(te^{-\gamma^{\mathsf T}x})$ 다. $S_0$ 는 공변량이 $0$ 인 사람의 생존함수이고, 공변량은 시간 축의 척도만 바꾼다.

## 오차 분포

$\varepsilon$ 의 분포를 정하면 $T$ 의 분포가 정해진다.

| 오차의 분포 | 수명의 분포 | 위험률의 모양 |
| --- | --- | --- |
| 최솟값의 [극값 분포](extreme-value-distributions.md) | [Weibull 분포](weibull-distribution.md) | 단조 증가, 단조 감소, 또는 상수 |
| 표준정규분포 | [로그정규분포](lognormal-distribution.md) | 올랐다가 내려감 |
| [로지스틱 분포](logistic-distribution.md) | 로그로지스틱 분포 | $\sigma$ 에 따라 단조 감소 또는 올랐다 내려감 |

극값 분포에서 $\sigma=1$ 이면 $T$ 는 [지수분포](exponential-distribution.md)이고 위험률이 상수다. 직관 절이 이 경우다.

## 중도절단 가능도

대상 $i$ 의 관찰 $(X_i,\delta_i)$ 에서 사망이 관찰되면 밀도 $f(X_i\mid x_i)$ 를, 중도절단되면 생존확률 $S(X_i\mid x_i)$ 를 곱해 다음 가능도를 얻는다.

$$
L=\prod f(X_i\mid x_i)^{\delta_i}\thinspace S(X_i\mid x_i)^{1-\delta_i}
$$

곱은 모든 대상 $i$ 에 걸친다. 이 가능도를 최대로 하는 모수가 추정량이다. 관찰 시간 $X_i$ 들의 합을 $\tau$, 관찰된 사망 수를 $d$ 라 하자. 지수분포에서 한 집단의 위험률이 $\lambda$ 이면 $\log L=d\log\lambda-\lambda\tau$ 이고, 최댓값은 $\hat\lambda=d/\tau$ 다. 직관 절의 $3/20$ 과 $2/24$ 가 이 추정량이다.

# 성질

## 위험률로 쓴 모형

$S(t\mid x)=S_0(te^{-\gamma^{\mathsf T}x})$ 를 미분하면 위험률은 다음 함수다.

$$
\alpha(t\mid x)=e^{-\gamma^{\mathsf T}x}\thinspace\alpha_0\big(te^{-\gamma^{\mathsf T}x}\big)
$$

공변량은 위험률에 배율을 곱할 뿐 아니라 위험률을 읽는 시각도 바꾼다. 그래서 일반적으로 두 집단의 위험비가 시각에 따라 달라지고, 비례위험 가정이 성립하지 않는다.

## Weibull 분포의 특별한 위치

Weibull 분포 $S_0(t)=\exp(-(\lambda t)^\rho)$ 에서 시간비 $e^\gamma$ 를 적용하면 다음 등식이 나온다.

$$
S_0(te^{-\gamma})=\exp\big(-(\lambda t)^\rho e^{-\rho\gamma}\big)=S_0(t)^{e^{-\rho\gamma}}
$$

이것은 위험비 $e^{-\rho\gamma}$ 인 비례위험 모형이기도 하다. 거꾸로 가속 수명 모형이면서 비례위험 모형인 것은 Weibull 분포뿐이다[^1]. 모든 배율 $c$ 에서 $S_0(ct)=S_0(t)^{k(c)}$ 이면 누적 위험률 $H_0=-\log S_0$ 가 $H_0(ct)=k(c)H_0(t)$ 를 만족하고, 이 방정식의 단조인 해는 거듭제곱 함수 $at^\rho$ 뿐이다. 이 마지막 단계는 [Cauchy 함수방정식](cauchy-functional-equation.md)의 곱셈 꼴이다.

## Cox 모형과 비교

Cox 모형은 기준 위험률의 모양을 정하지 않고 위험비만 추정한다. 가속 수명 모형은 $\varepsilon$ 의 분포를 정해야 하지만, 추정한 모수로 중앙 수명과 분위수를 바로 계산한다. 두 집단의 생존 곡선을 $\log t$ 축에 그렸을 때 가로로 평행이동한 꼴이면 가속 수명 모형이, 집단별 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)으로 그린 $\log(-\log S)$ 곡선이 세로로 평행이동한 꼴이면 비례위험 모형이 맞는다.

# 활용

- 가속 수명 시험(accelerated life testing). 부품을 사용 조건보다 높은 온도나 전압에서 시험해 빨리 고장 나게 하고, 시간비로 사용 조건의 수명을 외삽한다. 온도의 시간비는 Arrhenius 법칙(Arrhenius law)에 따라 다음 값으로 둔다.

$$
\exp\Big(\frac{E_a}{k}\Big(\frac{1}{T_{\mathrm{use}}}-\frac{1}{T_{\mathrm{stress}}}\Big)\Big)
$$

$E_a$ 는 활성화 에너지, $k$ 는 Boltzmann 상수, $T$ 는 절대온도다.
- 임상 연구. 치료 효과를 "생존 시간을 몇 배로 늘인다" 는 시간비로 보고한다. 비례위험 가정이 맞지 않는 자료에서 Cox 모형 대신 쓴다.
- 경제학의 지속 기간 분석. 실업 기간, 기업의 존속 기간처럼 중도절단된 기간 자료의 회귀에 쓰인다.

[^1]: D. R. Cox, D. Oakes, Analysis of Survival Data, Chapman and Hall (1984), Chapter 5.

# 연관 문서

## 선수지식

- [Kaplan–Meier 추정량](kaplan-meier-estimator.md)
- [Cox 비례위험 모형](cox-proportional-hazards.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
