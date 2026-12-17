# Schoenfeld 잔차

# 개요

**Schoenfeld 잔차(Schoenfeld residual)** 는 생존 자료에서 사망이 일어난 시각마다, 실제로 사망한 사람의 공변량과 모형이 예상한 공변량의 차이다. 새 치료가 처음 몇 달은 사망 위험을 크게 줄이다가 나중에는 효과가 없다면, 위험비가 시간에 따라 일정하다는 [Cox 비례위험 모형](cox-proportional-hazards.md)의 가정이 깨진다. 이 차이를 사망 시각 순서로 늘어놓고 시간에 따라 한쪽으로 쏠리는지 보면, 그 가정이 맞는지 판정할 수 있다.

# 직관

Cox 비례위험 모형 문서의 자료를 쓴다. 새 치료 쪽은 3, 7 개월에 사망하고 5, 9 개월에 연락이 끊겼으며, 기존 치료 쪽은 2, 4, 6 개월에 사망하고 8 개월에 연락이 끊겼다. 모형은 새 치료의 위험비를 $\hat r\approx 0.545$ 로 추정했다.

2 개월 직전에는 새 치료 쪽 넷과 기존 치료 쪽 넷이 관찰 중이었다. 위험비 $0.545$ 로 한 명이 사망한다면 사망자가 새 치료 쪽일 확률은 $4\cdot 0.545/(4\cdot 0.545+4)\approx 0.353$ 이다. 실제 사망자는 기존 치료 쪽이므로, 새 치료이면 $1$, 아니면 $0$ 인 공변량으로 보면 관찰값 $0$ 에서 예상값 $0.353$ 을 뺀 $-0.353$ 이 남는다.

다섯 사망 시각에서 같은 계산을 하면 다음 표가 나온다.

| 사망 시각 | 새 치료 쪽 인원 | 기존 치료 쪽 인원 | 사망자 | 새 치료일 확률 | 차이   |
| --------- | --------------- | ----------------- | ------ | -------------- | ------ |
| 2         | 4               | 4                 | 기존   | 0.353          | −0.353 |
| 3         | 4               | 3                 | 새     | 0.421          | 0.579  |
| 4         | 3               | 3                 | 기존   | 0.353          | −0.353 |
| 6         | 2               | 2                 | 기존   | 0.353          | −0.353 |
| 7         | 2               | 1                 | 새     | 0.521          | 0.479  |

차이를 모두 더하면 $0$ 이다. 새 치료의 효과가 시간이 지나며 약해진다면, 앞쪽 시각에서는 기존 치료 쪽이 예상보다 자주 사망해 차이가 음수로, 뒤쪽 시각에서는 새 치료 쪽이 예상보다 자주 사망해 양수로 쏠린다. 이 자료는 다섯 시각뿐이라 그런 쏠림을 가를 수 없다.

# 정의

## Schoenfeld 잔차

Cox 비례위험 모형 문서의 기호를 쓴다. 사망 시각 $t_j$ 에 사망한 사람을 $i_j$, $t_j$ 직전의 위험집합을 $R_j$, 공변량을 $x_i\in\mathbb R^p$ 로 쓴다. 위험집합에서 $e^{\beta^{\mathsf T}x_i}$ 로 가중한 공변량의 평균은 다음 벡터다.

$$
\bar x_j(\beta)=\frac{\sum x_ie^{\beta^{\mathsf T}x_i}}{\sum e^{\beta^{\mathsf T}x_i}}
$$

두 합은 $i\in R_j$ 에 걸친다. 시각 $t_j$ 의 **Schoenfeld 잔차** 는 다음 벡터다[^1].

$$
r_j=x_{i_j}-\bar x_j(\hat\beta)
$$

$\hat\beta$ 는 부분가능도의 최대점이다. 직관 절의 표의 마지막 열이 $p=1$ 인 경우의 $r_j$ 이고, 다섯째 열이 $\bar x_j(\hat\beta)$ 다.

## 위험집합의 공분산

위험집합에서 $e^{\beta^{\mathsf T}x_i}$ 에 비례하는 확률로 한 명을 뽑을 때 그 사람의 공변량의 공분산 행렬을 $V_j(\beta)$ 로 쓴다. 공변량이 $0$ 과 $1$ 만 가지면 $V_j=\bar x_j(1-\bar x_j)$ 다.

## 척도 Schoenfeld 잔차

**척도 Schoenfeld 잔차(scaled Schoenfeld residual)** 는 다음 벡터다[^2].

$$
r_j^{\ast}=\hat\beta+V_j(\hat\beta)^{-1}r_j
$$

예. 직관 절의 2 개월에서 $V_j=0.353\cdot 0.647\approx 0.228$ 이므로 $r_j^{\ast}\approx -0.608-0.353/0.228\approx -2.15$ 이고, 3 개월에서는 $r_j^{\ast}\approx 1.77$ 이다.

# 성질

## 합이 영

Cox 비례위험 모형 문서의 점수 $U(\beta)$ 는 사망 시각마다 $x_{i_j}-\bar x_j(\beta)$ 를 더한 값이다. $\hat\beta$ 에서 $U(\hat\beta)=0$ 이므로 Schoenfeld 잔차의 합은 $0$ 이다.

## 평균이 영

모형이 맞고 $\beta$ 가 참값이면, 시각 $t_j$ 직전까지의 기록과 그 시각에 한 명이 사망한다는 사실을 조건으로 둘 때 사망자가 $i$ 일 확률은 $e^{\beta^{\mathsf T}x_i}$ 를 위험집합 $R_j$ 의 모든 $k$ 에 걸친 $e^{\beta^{\mathsf T}x_k}$ 의 합으로 나눈 값이다. 그러므로 $x_{i_j}$ 의 조건부 기댓값은 $\bar x_j(\beta)$ 이고, $x_{i_j}-\bar x_j(\beta)$ 의 조건부 평균은 $0$, 조건부 공분산은 $V_j(\beta)$ 다.

## 시간에 따라 변하는 계수

정리. 참 모형의 계수가 시각에 따라 $\beta(t)$ 로 변하면 다음 근사가 성립한다[^2].

$$
\mathbb E\big\lbrack r_j^{\ast}\big\rbrack\approx\beta(t_j)
$$

증명은 시각 $t_j$ 의 조건부 기댓값 $\bar x_j(\beta(t_j))$ 를 $\hat\beta$ 근처에서 1 차 Taylor 전개하는 데서 시작한다. 전개한 값은 $\bar x_j(\hat\beta)+V_j(\hat\beta)(\beta(t_j)-\hat\beta)$ 다. 그러면 이를 $r_j$ 의 정의에 넣고 $V_j^{-1}$ 을 곱하면 된다.

그래서 $r_j^{\ast}$ 의 $k$ 번째 성분을 $t_j$ 에 대해 그린 점들을 매끄럽게 이으면 $\beta_k(t)$ 의 모양이 나온다. 비례위험 가정이 맞으면 이 곡선은 수평선이다.

## Grambsch–Therneau 검정

$\beta_k(t)=\beta_k+\theta_kg(t)$ 꼴을 두고 $\theta_k=0$ 을 검정한다. $g$ 는 $t$, $\log t$, [Kaplan–Meier 추정량](kaplan-meier-estimator.md)의 값처럼 미리 정한 시간의 함수다. 척도 잔차 $r_{jk}^{\ast}$ 를 $g(t_j)$ 에 회귀한 기울기로 만든 점수 검정이 Grambsch–Therneau 검정이고, 귀무가설에서 자유도 $1$ 인 [카이제곱 분포](chi-squared-distribution.md)를 근사적으로 따른다[^2]. 공변량 전체에 대해서는 자유도 $p$ 인 판본을 쓴다.

# 활용

- 비례위험 가정의 진단. 임상시험 보고에서 치료 효과의 위험비를 내기 전에 척도 Schoenfeld 잔차의 그림과 Grambsch–Therneau 검정으로 가정을 확인한다. Cox 비례위험 모형 문서의 $\log(-\log S(t))$ 그림이 범주형 공변량에만 쓰이는 것과 달리, 연속 공변량에도 쓴다.
- 가정이 깨졌을 때의 처리. 잔차 그림이 기울어진 공변량은 층으로 나누거나 $x\cdot g(t)$ 꼴의 시간 상호작용 항을 더한다. 그림에서 읽은 $\beta(t)$ 의 모양이 $g$ 를 고르는 근거가 된다.
- 공변량 함수 꼴과 영향점 진단. 사람별 잔차인 martingale 잔차와 점수 잔차가 같은 부분가능도에서 나오고, Schoenfeld 잔차는 그 가운데 시각별 잔차다[^3].

[^1]: D. Schoenfeld, "Partial residuals for the proportional hazards regression model", Biometrika 69 (1982), 239–241.
[^2]: P. M. Grambsch, T. M. Therneau, "Proportional hazards tests and diagnostics based on weighted residuals", Biometrika 81 (1994), 515–526.
[^3]: T. M. Therneau, P. M. Grambsch, *Modeling Survival Data: Extending the Cox Model*, Springer (2000), 4장과 6장.

# 연관 문서

## 선수지식

- [Cox 비례위험 모형](cox-proportional-hazards.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
