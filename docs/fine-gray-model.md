# Fine–Gray 모형

# 개요

**Fine–Gray 모형(Fine–Gray model)** 은 여러 원인 가운데 하나로 끝나는 생존 자료에서, 공변량이 한 원인으로 사망할 확률 자체를 어떻게 바꾸는지를 비례위험 꼴로 적는 회귀 모형이다. 두 치료군에서 암으로 사망하는 순간 비율이 같아도, 한 군에서 다른 원인의 사망이 잦으면 그 군에서는 암으로 사망하기 전에 다른 원인으로 먼저 사망하는 사람이 많아 암으로 사망할 확률이 낮다.

Fine–Gray 모형은 다른 원인으로 사망한 사람도 계속 위험 집합에 남겨 둔 위험률을 정의하고, 그 위험률에 비례위험을 두어 원인별 사망 확률에 대한 공변량의 효과를 직접 추정한다.

# 직관

[경쟁 위험](competing-risks.md)의 두 원인, 암 사망(원인 1)과 그 밖의 사망(원인 2)을 본다. 군 A 의 원인별 위험률은 $\alpha_1=0.1$, $\alpha_2=0.1$ 이고 군 B 는 $\alpha_1=0.1$, $\alpha_2=0.3$ 이며 모두 시각에 상관없는 상수라 하자. 원인 1 의 위험률은 두 군이 같으므로, 원인 1 의 위험률에 [Cox 비례위험 모형](cox-proportional-hazards.md)을 두면 위험률 비가 $1$ 이다.

누적 발생 함수 $F_1(t)=\int_0^tS(s)\alpha_1\thinspace ds$ 를 계산하면 다음 함수가 나온다.

$$
F_1(t)=\frac{\alpha_1}{\alpha_1+\alpha_2}\bigl(1-e^{-(\alpha_1+\alpha_2)t}\bigr)
$$

$t=5$ 에서 군 A 는 $0.5(1-e^{-1})\approx 0.316$, 군 B 는 $0.25(1-e^{-2})\approx 0.216$ 이다. 위험률 비가 $1$ 이어도 5 년 안에 암으로 사망할 확률은 군 B 가 낮다. 군 B 에서는 다른 원인으로 먼저 사망하는 사람이 많기 때문이다.

암으로 사망할 확률에 대한 군의 효과를 하나의 수로 적으려면 $F_1$ 과 일대일로 대응하는 위험률이 필요하다. 다른 원인으로 사망한 사람을 위험 집합에서 빼지 않고 남겨 두면 그런 위험률이 나온다.

# 정의

## 부분분포 위험률

사망 시각을 $T$, 원인을 $\varepsilon$ 이라 하고 원인 1 의 누적 발생 함수를 $F_1$ 이라 한다. 원인 1 의 **부분분포 위험률(subdistribution hazard)** 은 다음 함수다.

$$
\tilde\alpha_1(t)=\lim_{h\to 0}\frac{P(t\le T\lt t+h,\thinspace\varepsilon=1\mid T\ge t\thinspace\lor\thinspace\varepsilon\ne 1)}{h}=-\frac{d}{dt}\log\bigl(1-F_1(t)\bigr)
$$

조건의 사건은 $T\ge t$ 이거나 $\varepsilon\ne 1$ 인 사건이다. 여기에는 시각 $t$ 까지 살아 있는 사람과 이미 다른 원인으로 사망한 사람이 함께 든다. 그래서 $1-F_1(t)=\exp(-\int_0^t\tilde\alpha_1)$ 이고, $\tilde\alpha_1$ 이 정해지면 $F_1$ 이 정해진다.

직관 절의 예에서 군 A 의 $1-F_1(t)$ 는 $0.5+0.5e^{-0.2t}$ 이므로 부분분포 위험률은 다음 함수다.

$$
\tilde\alpha_1(t)=\frac{0.1e^{-0.2t}}{0.5+0.5e^{-0.2t}}
$$

$t=0$ 에서 $0.1$ 이고 시간이 지나면 $0$ 으로 간다.

## Fine–Gray 모형

공변량 $Z$ 에 대해 다음 식을 두는 모형을 **Fine–Gray 모형** 이라 한다.

$$
\tilde\alpha_1(t\mid Z)=\tilde\alpha_{10}(t)\thinspace e^{\beta^{\top}Z}
$$

$\tilde\alpha_{10}$ 은 기준 부분분포 위험률이다. 이 모형은 다음 등식과 같다.

$$
1-F_1(t\mid Z)=\bigl(1-F_{10}(t)\bigr)^{e^{\beta^{\top}Z}}
$$

$\beta\gt 0$ 이면 모든 시각에서 원인 1 로 사망할 확률이 크다.

# 성질

## 추정

중도절단이 없으면 Cox 모형의 부분 우도를 위험 집합만 바꾸어 쓴다. 시각 $t$ 의 위험 집합은 $t$ 직전까지 살아 있는 사람과 $t$ 이전에 다른 원인으로 사망한 사람이다.

중도절단이 있으면 다른 원인으로 사망한 사람이 언제까지 위험 집합에 남는지 알 수 없다. Fine 과 Gray 는 중도절단 시각의 분포 $G$ 를 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)으로 추정하고, 시각 $T_i$ 에 다른 원인으로 사망한 사람 $i$ 에게 시각 $t\gt T_i$ 에서 무게 $\hat G(t)/\hat G(T_i)$ 를 주었다[^1]. 이 무게를 넣은 점수 방정식의 해 $\hat\beta$ 는 일치추정량이고 점근적으로 정규분포를 따른다[^1].

## 원인별 위험률 모형과 맺는 관계

원인별 위험률 $\alpha_1$ 에 두는 Cox 모형의 계수는 살아 있는 사람 가운데 원인 1 로 사망하는 비율에 대한 효과다. Fine–Gray 모형의 계수는 원인 1 로 사망할 확률에 대한 효과다. 직관 절의 예에서 앞의 효과는 없고 뒤의 효과는 음수다.

두 원인의 원인별 위험률이 각각 비례위험을 따르면 부분분포 위험률은 일반적으로 비례위험을 따르지 않는다. 그래서 두 모형은 보통 동시에 맞지 않고, 하나를 골라 그 계수가 무엇에 대한 효과인지 밝혀 쓴다.

# 활용

- 임상시험의 원인별 사망 확률 비교. 고령 환자처럼 다른 원인의 사망이 잦은 집단에서, 치료가 관심 원인의 사망 확률을 얼마나 바꾸는지를 하나의 위험률 비로 보고한다.
- 예측 모형. 개인의 공변량으로 $F_1(t\mid Z)$ 를 바로 계산하므로, 일정 기간 안의 원인별 발생 확률을 예측하는 점수표를 만든다.
- 검정. 공변량이 하나의 군 표시이면 점수 검정이 누적 발생 함수를 비교하는 Gray 검정과 같은 꼴이 된다[^2]. [로그순위 검정](log-rank-test.md)이 원인별 위험률을 비교하는 것과 대응한다.

[^1]: J. P. Fine, R. J. Gray, *A proportional hazards model for the subdistribution of a competing risk*, J. Amer. Statist. Assoc. **94** (1999), 496–509.

[^2]: R. J. Gray, *A class of K-sample tests for comparing the cumulative incidence of a competing risk*, Ann. Statist. **16** (1988), 1141–1154.

# 연관 문서

## 선수지식

- [경쟁 위험](competing-risks.md)
- [Cox 비례위험 모형](cox-proportional-hazards.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
