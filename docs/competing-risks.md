# 경쟁 위험

# 개요

**경쟁 위험(competing risks)** 은 관찰 대상이 여러 원인 가운데 하나로 끝나고, 한 원인으로 끝나면 다른 원인으로 끝날 수 없는 상황이다. 암 환자 여섯 명을 추적하는데 둘은 암으로, 둘은 심장 질환으로 사망했고, 둘은 도중에 연락이 끊겼다.

6 개월 안에 암으로 사망할 확률을 구하려고 심장 질환 사망을 연락 두절처럼 다루고 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)을 쓰면 값이 너무 크게 나온다. 심장 질환으로 사망한 사람은 그 뒤에 암으로 사망할 수 없는데, 연락 두절로 다루면 계산에서 나중에 암으로 사망할 수 있는 사람으로 남는다. 경쟁 위험 분석은 사망 시각마다 "그 직전까지 어느 원인으로도 끝나지 않았을 확률" 에 "그 시각에 이 원인으로 끝날 비율" 을 곱해 원인별 누적 확률을 더한다.

# 직관

여섯 명의 기록은 아래 표에 있다.

| 시각 | 2 | 3 | 4 | 5 | 6 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| 사건 | 암 사망 | 심장 사망 | 연락 두절 | 암 사망 | 심장 사망 | 연락 두절 |
| 직전 관찰 중 | 6 | 5 | 4 | 3 | 2 | 1 |

심장 사망을 연락 두절로 다루면 암 사망 시각은 2 와 5 이고, Kaplan–Meier 추정량은 $(5/6)\cdot(2/3)=5/9$ 다. 그래서 6 개월 안에 암으로 사망할 확률을 $1-5/9\approx 0.444$ 로 본다. 같은 계산을 심장 사망에 하면 $1-(4/5)\cdot(1/2)=0.6$ 이고, 두 값의 합이 $1.044$ 로 $1$ 을 넘는다.

원인을 가리지 않고 어떤 사망이든 사건으로 세면 Kaplan–Meier 추정량은 2, 3, 5, 6 개월에서 차례로 다음 네 값으로 내려간다.

$$
\begin{gathered}
\frac56 \cr
\frac56\cdot\frac45=\frac23 \cr
\frac23\cdot\frac23=\frac49 \cr
\frac49\cdot\frac12=\frac29
\end{gathered}
$$

2 개월에 암으로 사망할 확률은 2 개월 직전까지 살아 있을 확률 $1$ 에 그 시각의 비율 $1/6$ 을 곱한 $1/6$ 이다. 5 개월에는 5 개월 직전까지 살아 있을 확률 $2/3$ 에 비율 $1/3$ 을 곱한 $2/9$ 다. 6 개월 안에 암으로 사망할 확률은 $1/6+2/9=7/18\approx 0.389$ 다. 같은 계산으로 심장 사망도 $1/6+2/9=7/18$ 이고, 두 값의 합 $7/9$ 는 어떤 원인으로든 사망할 확률 $1-2/9$ 와 같다.

# 정의

## 원인별 위험률

대상의 사망 시각을 $T$, 사망 원인을 $\varepsilon\in\lbrace 1,\dots,K\rbrace$ 라 한다. 원인 $k$ 의 **원인별 위험률(cause-specific hazard)** 은 다음 극한이다.

$$
\alpha_k(t)=\lim_{h\to 0}\frac{P(t\le T\lt t+h,\thinspace\varepsilon=k\mid T\ge t)}{h}
$$

시각 $t$ 까지 어느 원인으로도 사망하지 않은 사람이 바로 다음 짧은 시간에 원인 $k$ 로 사망할 비율이다. 원인 $k$ 의 누적 위험률 $A_k$ 를 다음 적분으로 둔다.

$$
A_k(t)=\int_0^t\alpha_k(s)\thinspace ds
$$

전체 위험률은 모든 $\alpha_k$ 의 합이다. 모든 $A_k(t)$ 의 합을 $A(t)$ 라 하면 생존함수는 $S(t)=e^{-A(t)}$ 다.

## 누적 발생 함수

원인 $k$ 의 **누적 발생 함수(cumulative incidence function)** 는 시각 $t$ 까지 원인 $k$ 로 사망할 확률이다.

$$
F_k(t)=P(T\le t,\thinspace\varepsilon=k)=\int_0^tS(s)\thinspace\alpha_k(s)\thinspace ds
$$

$s$ 직전까지 살아 있을 확률에 그때 원인 $k$ 로 사망할 비율을 곱해 더한 것이다. 모든 원인의 $F_k(t)$ 를 더하면 $1-S(t)$ 다.

## Aalen–Johansen 추정량

사망이 관찰된 시각 $t_j$ 에서 원인 $k$ 의 사망 수를 $d_{kj}$, 직전에 관찰 중인 사람 수를 $Y_j$ 로 쓰고, $\hat S$ 를 원인을 가리지 않은 Kaplan–Meier 추정량이라 한다. 누적 발생 함수의 추정량은 다음 합이다[^1].

$$
\hat F_k(t)=\sum\hat S(t_j-)\thinspace\frac{d_{kj}}{Y_j}
$$

합은 $t_j\le t$ 인 모든 $j$ 에 걸친다. $d_{kj}/Y_j$ 는 원인 $k$ 의 [Nelson–Aalen 추정량](nelson-aalen-estimator.md)의 증분이다. 직관 절의 $7/18$ 이 이 추정량이다.

# 성질

## 원인별 합

모든 원인의 $\hat F_k(t)$ 를 더하면 $1-\hat S(t)$ 다. 시각 $t_j$ 의 모든 원인의 사망 수를 $d_j$ 라 하면 $\hat S(t_j)$ 는 $\hat S(t_j-)$ 에 $1-d_j/Y_j$ 를 곱한 값이다. 그래서 각 사망 시각에서 $\hat S$ 의 낙차가 $\hat S(t_j-)\thinspace d_j/Y_j$ 이고, 이것은 원인별 증분의 합이다. 직관 절에서 $7/18+7/18=1-2/9$ 가 이 등식이다.

## Kaplan–Meier 로 계산한 값의 치우침

다른 원인의 사망을 중도절단으로 다룬 Kaplan–Meier 추정량은 $e^{-A_k(t)}$ 를 추정하고, $1-e^{-A_k(t)}$ 는 $F_k(t)$ 이상이다. $S(s)\le e^{-A_k(s)}$ 이므로 다음 부등식이 성립한다.

$$
F_k(t)=\int_0^tS(s)\thinspace\alpha_k(s)\thinspace ds\le\int_0^te^{-A_k(s)}\alpha_k(s)\thinspace ds=1-e^{-A_k(t)}
$$

$1-e^{-A_k(t)}$ 는 다른 원인이 없는 가상의 상황에서 원인 $k$ 로 사망할 확률이다. 원인들이 서로 독립이라는 가정 없이는 자료로 확인할 수 없는 양이다[^2]. 직관 절의 $0.444$ 와 $0.389$ 의 차이가 이 치우침이다.

## 다중 상태 모형

살아 있음, 원인 1 로 사망, …, 원인 $K$ 로 사망을 상태로 둔 [연속시간 Markov 연쇄](continuous-time-markov-chains.md)를 생각한다. 살아 있음에서 원인 $k$ 로 사망으로 가는 전이 강도가 $\alpha_k$ 이고, 나머지 상태는 흡수 상태다. Aalen 과 Johansen 은 Nelson–Aalen 증분으로 만든 전이 행렬을 사망 시각마다 곱해 전이확률 행렬을 추정했고, 그 첫 행이 $\hat S$ 와 $\hat F_k$ 다[^1].

# 활용

- 원인별 Cox 모형. [Cox 비례위험 모형](cox-proportional-hazards.md)을 원인마다 다른 원인의 사망을 중도절단으로 두고 맞추면 원인별 위험률의 위험비가 나온다. 원인별 위험률은 다른 원인을 중도절단처럼 다뤄도 바르게 추정할 수 있다.
- [Fine–Gray 모형](fine-gray-model.md). 누적 발생 함수 자체에 비례위험 꼴을 두는 회귀로, 공변량이 원인 $k$ 사망 확률을 어떻게 바꾸는지 직접 추정한다[^3].
- Gray 검정. 두 집단의 누적 발생 함수가 같은지 검정한다. [로그순위 검정](log-rank-test.md)의 위험집합 대신 다른 원인으로 사망한 사람도 남겨 둔 가중 집합을 쓴다[^4].
- 고령자 연구, 이식 후 재발과 비재발 사망, 부품의 여러 고장 방식처럼 한 사건이 다른 사건을 막는 자료.

[^1]: O. O. Aalen, S. Johansen, An empirical transition matrix for non-homogeneous Markov chains based on censored observations, Scandinavian Journal of Statistics 5 (1978), 141–150.
[^2]: A. Tsiatis, A nonidentifiability aspect of the problem of competing risks, Proceedings of the National Academy of Sciences 72 (1975), 20–22.
[^3]: J. P. Fine, R. J. Gray, A proportional hazards model for the subdistribution of a competing risk, Journal of the American Statistical Association 94 (1999), 496–509.
[^4]: R. J. Gray, A class of K-sample tests for comparing the cumulative incidence of a competing risk, The Annals of Statistics 16 (1988), 1141–1154.

# 연관 문서

## 선수지식

- [Kaplan–Meier 추정량](kaplan-meier-estimator.md)

## 더 알아보기

- [Fine–Gray 모형](fine-gray-model.md)

#statistics #probability
