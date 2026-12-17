# 로그순위 검정

# 개요

**로그순위 검정(log-rank test)** 은 관찰 도중 일부 대상이 빠져나간 자료에서 두 집단의 사망 위험이 같은지 판정하는 검정이다. 새 치료를 받은 환자 넷과 기존 치료를 받은 환자 넷을 추적했는데, 새 치료 쪽은 3, 7 개월에 사망하고 5, 9 개월에 연락이 끊겼으며, 기존 치료 쪽은 2, 4, 6 개월에 사망하고 8 개월에 연락이 끊겼다. 연락이 끊긴 사람 때문에 "몇 개월 안에 몇 명이 사망했는가" 로 두 집단을 비교할 수 없다. 로그순위 검정은 사망이 일어난 각 시각에 그 직전까지 관찰 중이던 사람만 놓고, 두 집단의 위험이 같다면 새 치료 쪽 사망이 몇 명이어야 하는지 계산해 실제 수와 비교한다.

# 직관

2 개월에는 새 치료 쪽 넷과 기존 치료 쪽 넷, 모두 여덟 명이 관찰 중이었고 한 명이 사망했다. 위험이 같다면 그 한 명이 새 치료 쪽일 확률은 $4/8$ 이므로 새 치료 쪽의 기대 사망 수는 $0.5$ 이고, 실제 사망 수는 $0$ 이다.

3 개월 직전에는 새 치료 쪽 넷, 기존 치료 쪽 셋이 관찰 중이었고 새 치료 쪽 한 명이 사망했다. 기대 사망 수는 $4/7\approx 0.571$, 실제는 $1$ 이다. 사망 시각마다 같은 계산을 하면 다음 표가 나온다.

| 시각 | 새 치료 관찰 중 | 기존 치료 관찰 중 | 새 치료 사망 | 새 치료 기대 사망 |
| --- | --- | --- | --- | --- |
| 2 | 4 | 4 | 0 | 0.500 |
| 3 | 4 | 3 | 1 | 0.571 |
| 4 | 3 | 3 | 0 | 0.500 |
| 6 | 2 | 2 | 0 | 0.500 |
| 7 | 2 | 1 | 1 | 0.667 |

5 개월에 연락이 끊긴 사람은 4 개월까지 분모에 들어가고 6 개월부터 빠진다. 새 치료 쪽의 실제 사망 수 합은 $2$, 기대 사망 수 합은 $2.738$ 이다. 실제가 기대보다 $0.738$ 작으므로 새 치료 쪽 위험이 낮아 보인다. 이 차이가 우연으로 생길 만한 크기인지는 차이의 분산과 비교해 판정한다.

# 정의

두 집단 A, B 의 중도절단 자료에서 사망이 관찰된 시각을 $t_1\lt t_2\lt\cdots$ 로 쓴다. 시각 $t_j$ 직전에 관찰 중인 사람 수를 $Y_{Aj}$, $Y_{Bj}$, 그 합을 $Y_j$ 로, 시각 $t_j$ 의 사망 수를 $d_{Aj}$, $d_{Bj}$, 그 합을 $d_j$ 로 쓴다. 위험집합의 뜻은 [Nelson–Aalen 추정량](nelson-aalen-estimator.md)과 같다.

귀무가설은 두 집단의 위험률이 모든 시각에서 같다는 것이다. 집단 A 의 관찰 사망 수에서 기대 사망 수를 뺀 값을 모두 더한 다음 합을 $U$ 라 한다.

$$
U=\sum\Big(d_{Aj}-\frac{Y_{Aj}d_j}{Y_j}\Big)
$$

$U$ 의 분산 추정량은 다음 값이다.

$$
V=\sum\frac{Y_{Aj}Y_{Bj}d_j(Y_j-d_j)}{Y_j^2(Y_j-1)}
$$

두 합은 사망이 관찰된 모든 시각 $t_j$ 에 걸친다. 로그순위 통계량은 $Z=U/\sqrt V$ 이고, 귀무가설에서 $Z$ 는 근사적으로 표준정규분포를, $Z^2$ 은 자유도 $1$ 의 [카이제곱 분포](chi-squared-distribution.md)를 따른다[^1][^2]. 직관 절의 자료에서는 $U=-0.738$ 이다. 시각마다 $d_j=1$ 이므로 $V$ 의 각 항은 $Y_{Aj}Y_{Bj}/Y_j^2$ 이고 합이 $1.217$ 이다. $Z\approx -0.669$ 이고 양측 p 값은 약 $0.50$ 이어서 귀무가설을 기각하지 않는다.

# 성질

## 시각별 2×2 표

시각 $t_j$ 마다 행이 집단, 열이 사망과 생존인 2×2 표가 하나씩 있다. 표의 가장자리 합 $Y_{Aj}$, $Y_{Bj}$, $d_j$ 를 고정하면 귀무가설에서 $d_{Aj}$ 는 [초기하분포](hypergeometric-distribution.md)를 따른다. 그 평균이 $Y_{Aj}d_j/Y_j$ 이고 분산이 $V$ 의 $j$ 번째 항이다. 그래서 로그순위 검정은 시각별 표를 [Fisher 정확 검정](fisher-exact-test.md)의 방식으로 하나씩 보고 그 편차를 더한 것이고, 여러 2×2 표를 합치는 Mantel–Haenszel 검정(Mantel–Haenszel test)의 한 경우다[^1].

## martingale 표현

집단별 계수과정을 $N_A$, $N_B$, 위험집합 크기를 $Y_A$, $Y_B$ 로 쓰면 $U$ 는 다음 적분이다.

$$
U(t)=\int_0^t\frac{Y_B(s)}{Y(s)}\thinspace dN_A(s)-\int_0^t\frac{Y_A(s)}{Y(s)}\thinspace dN_B(s)
$$

귀무가설에서 두 집단의 공통 위험률을 $\alpha$ 라 하면 $dN_A=Y_A\alpha\thinspace ds+dM_A$, $dN_B=Y_B\alpha\thinspace ds+dM_B$ 이고 $ds$ 항이 서로 지워진다. 그래서 $U(t)$ 는 [martingale](martingales.md) 적분이고 평균이 $0$ 이다. martingale [중심극한정리](central-limit-theorem.md)로 $U/\sqrt V$ 의 점근정규성이 증명된다[^3].

## 가중 판본과 검정력

각 시각의 편차에 가중치 $W_j$ 를 곱해 더하는 검정을 가중 로그순위 검정이라 한다. $W_j=1$ 이 로그순위 검정이고, $W_j=Y_j$ 이면 위험집합이 큰 이른 시각에 무게를 두는 Gehan 의 일반화 Wilcoxon 검정(generalized Wilcoxon test)이다. 가중 판본의 분산은 $V$ 의 $j$ 번째 항에 $W_j^2$ 을 곱해 더한 값이다.

두 집단을 합친 자료의 [Kaplan–Meier 추정량](kaplan-meier-estimator.md)을 $\hat S$ 로 두고 다음 가중치를 쓰는 검정들을 Fleming–Harrington 검정족(Fleming–Harrington class)이라 한다[^5].

$$
W_j=\hat S(t_j-)^{\rho}\thinspace\big(1-\hat S(t_j-)\big)^{\gamma}
$$

두 지수 $\rho$, $\gamma$ 는 $0$ 이상이다. $\rho=\gamma=0$ 이면 로그순위 검정이다. $\rho\gt 0$, $\gamma=0$ 이면 생존자가 많은 이른 시각의 차이에, $\rho=0$, $\gamma\gt 0$ 이면 생존자가 줄어든 늦은 시각의 차이에 무게를 둔다. 치료 효과가 늦게 나타나리라 예상되면 $\gamma\gt 0$ 인 판본을 미리 정해 쓴다.

두 집단의 위험률 비가 시간에 상관없이 일정한 비례위험(proportional hazards) 대립가설에서, 로그순위 검정은 국소적으로 가장 검정력이 큰 순위 검정이다[^2]. 위험률 곡선이 교차하면 편차의 부호가 시각에 따라 바뀌어 서로 지워지고 검정력이 떨어진다.

## Cox 모형과 맺는 관계

동시 사망이 없으면 로그순위 통계량은 집단을 나타내는 이진 공변량 하나를 둔 [Cox 비례위험 모형](cox-proportional-hazards.md)에서 회귀계수가 $0$ 이라는 가설의 점수 검정(score test)과 같다[^3].

# 활용

- 임상시험의 일차 분석. 두 치료군의 Kaplan–Meier 추정량 곡선을 그리고 그 차이를 로그순위 검정의 p 값으로 보고한다.
- 층화 로그순위 검정. 병원이나 병기처럼 위험률을 바꾸는 변수가 있으면 층마다 $U$ 와 $V$ 를 따로 구해 더한다. 층 사이의 위험률 차이가 $U$ 에 섞이지 않는다.
- 표본 크기 설계. 비례위험에서 위험률 비가 $\theta$ 일 때 필요한 사망 수는 Schoenfeld 공식 $4(z_{\alpha/2}+z_\beta)^2/(\log\theta)^2$ 으로 근사한다[^4]. 검정력은 등록 환자 수가 아니라 관찰된 사망 수로 정해진다.

[^1]: N. Mantel, Evaluation of survival data and two new rank order statistics arising in its consideration, Cancer Chemotherapy Reports 50 (1966), 163–170.
[^2]: R. Peto, J. Peto, Asymptotically efficient rank invariant test procedures, Journal of the Royal Statistical Society, Series A 135 (1972), 185–207.
[^3]: P. K. Andersen, Ø. Borgan, R. D. Gill, N. Keiding, Statistical Models Based on Counting Processes, Springer (1993), Chapter V.
[^4]: D. Schoenfeld, The asymptotic properties of nonparametric tests for comparing survival distributions, Biometrika 68 (1981), 316–319.
[^5]: T. R. Fleming, D. P. Harrington, Counting Processes and Survival Analysis, Wiley (1991), Chapter 7.

# 연관 문서

## 선수지식

- [Nelson–Aalen 추정량](nelson-aalen-estimator.md)
- [가설검정](hypothesis-testing.md)

## 더 알아보기

- [Cox 비례위험 모형](cox-proportional-hazards.md)

#statistics #probability
