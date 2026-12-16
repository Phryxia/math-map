# Kaplan–Meier 추정량

# 개요

**Kaplan–Meier 추정량(Kaplan–Meier estimator)** 은 관찰 도중 일부 대상이 빠져나간 자료에서 어느 시각까지 살아 있을 확률을 추정하는 방법이다. 환자 다섯 명을 추적했는데 셋은 2, 5, 6 개월에 사망했고 둘은 3 개월과 8 개월에 연락이 끊겼다. 6 개월 넘게 살 확률을 알고 싶은데, 연락이 끊긴 사람이 그 뒤에 언제 사망했는지 모른다. Kaplan–Meier 추정량은 사망이 일어난 각 시각에 "그 직전까지 살아 있던 사람이 그 시각을 넘길 비율" 을 구해 시간 순서로 곱한다.

# 직관

연락이 끊긴 두 사람을 빼고 세면 셋 중 아무도 6 개월을 넘기지 못해 확률이 $0$ 이다. 3 개월에 연락이 끊긴 사람이 적어도 3 개월은 살았다는 정보를 버렸으므로 이 값은 너무 작다.

6 개월을 넘기려면 2 개월을 넘기고, 5 개월을 넘기고, 6 개월을 넘겨야 한다. 그래서 확률을 조건부 확률의 곱으로 쪼갠다.

2 개월 직전에 다섯 명이 관찰 중이었고 한 명이 사망했으므로 2 개월을 넘길 비율은 $4/5$ 다. 3 개월에 한 명이 빠져서 5 개월 직전에는 세 명이 관찰 중이었고 한 명이 사망해 비율이 $2/3$ 다. 6 개월 직전에는 두 명 가운데 한 명이 사망해 $1/2$ 이다.

세 비율을 곱하면 다음 값이 나온다.

$$
\frac45\cdot\frac23\cdot\frac12=\frac{4}{15}\approx 0.267
$$

연락이 끊긴 사람은 끊기기 전의 비율에서만 분모에 들어간다. 3 개월에 끊긴 사람은 2 개월의 비율 $4/5$ 의 분모와 분자에 들어 있고, 그 뒤의 비율에는 들어 있지 않다.

# 정의

[Nelson–Aalen 추정량](nelson-aalen-estimator.md)의 중도절단 자료 $(X_i,\delta_i)$ 에서 사망이 관찰된 시각을 $t_1\lt t_2\lt\cdots$, 시각 $t_j$ 의 사망 수를 $d_j$, 시각 $t_j$ 직전에 관찰 중인 사람 수를 $Y_j$ 로 쓴다. 생존함수 $S(t)=P(T\gt t)$ 의 Kaplan–Meier 추정량은 다음 곱이다[^1].

$$
\hat S(t)=\prod\Bigl(1-\frac{d_j}{Y_j}\Bigr)
$$

곱은 $t_j\le t$ 인 모든 $j$ 에 걸친다. 첫 사망 시각보다 앞에서는 빈 곱이므로 $\hat S(t)=1$ 이다. 개요의 자료에서는 다음 계단함수가 나온다.

| 구간 | 곱한 비율 | 추정값 |
| --- | --- | --- |
| $0\le t\lt 2$ | 없음 | $1$ |
| $2\le t\lt 5$ | $4/5$ | $0.8$ |
| $5\le t\lt 6$ | $4/5\cdot 2/3$ | $0.533$ |
| $6\le t\le 8$ | $4/5\cdot 2/3\cdot 1/2$ | $0.267$ |

마지막 관찰인 8 개월이 중도절단이므로 $\hat S$ 는 $0.267$ 에서 멈추고, 8 개월 뒤의 값은 자료로 정해지지 않는다.

# 성질

## 중도절단이 없는 경우

모든 사망이 관찰되면 $\hat S(t)$ 는 경험 생존함수, 곧 $t$ 보다 오래 산 사람의 비율과 같다. 중도절단이 없으면 $Y_{j+1}=Y_j-d_j$ 이므로 곱이 다음 값으로 줄어든다.

$$
\prod\frac{Y_j-d_j}{Y_j}=\frac{Y_1-d_1}{Y_1}\cdot\frac{Y_2-d_2}{Y_1-d_1}\cdots=\frac{\char35\lbrace i:X_i\gt t\rbrace}{n}
$$

곱은 $t_j\le t$ 인 모든 $j$ 에 걸치고, 오른쪽 분자는 $X_i\gt t$ 인 사람 수다.

## 오른쪽으로 재분배

Efron 은 $\hat S$ 를 다음 절차로 얻을 수 있음을 보였다[^2]. 처음에 각 사람에게 확률 $1/n$ 을 준다. 시간 순서로 보다가 중도절단된 사람을 만나면 그 사람의 확률을 그보다 늦게 관찰이 끝나는 사람들에게 똑같이 나눠 준다. 마지막에 사망 시각들이 받은 확률이 $\hat S$ 의 낙차다.

개요의 자료에서 3 개월에 끊긴 사람의 $1/5$ 을 나머지 세 사람이 $1/15$ 씩 받아 각자 $4/15$ 가 된다. 5 개월과 6 개월의 낙차가 표의 $0.8-0.533$ 과 $0.533-0.267$ 로 둘 다 $4/15$ 다. 8 개월에 끊긴 사람의 $4/15$ 는 줄 사람이 없어 남고, 이것이 $\hat S(8)=0.267$ 이다.

## 최대가능도

$\hat S$ 는 생존함수 전체를 모수로 둔 비모수 [최대가능도 추정](maximum-likelihood.md)이다[^1]. 사망한 사람은 그 시각의 낙차 $S(t_j-)-S(t_j)$ 를, 중도절단된 사람은 그 시각의 생존확률 $S(X_i)$ 를 가능도에 곱한다. 낙차를 사망 시각에만 두고 각 시각의 조건부 사망 비율을 $h_j$ 로 두면 가능도가 다음 곱으로 나뉜다. 곱은 모든 $j$ 에 걸친다.

$$
\prod h_j^{d_j}(1-h_j)^{Y_j-d_j}
$$

이 곱을 최대로 하는 값이 $h_j=d_j/Y_j$ 다.

## Greenwood 공식

$\hat S(t)$ 의 분산 추정량은 다음 식이다. 이 식을 **Greenwood 공식(Greenwood's formula)** 이라 한다.

$$
\widehat{\mathrm{Var}}\thinspace\hat S(t)=\hat S(t)^2\sum\frac{d_j}{Y_j(Y_j-d_j)}
$$

합은 $t_j\le t$ 인 모든 $j$ 에 걸친다. 개요의 자료에서 $t=6$ 이면 분산은 다음 값이고 표준오차는 약 $0.226$ 이다.

$$
0.267^2\Bigl(\frac{1}{5\cdot 4}+\frac{1}{3\cdot 2}+\frac{1}{2\cdot 1}\Bigr)\approx 0.051
$$

로그를 취하면 $\log\hat S$ 는 조각마다 $\log(1-d_j/Y_j)$ 의 합이고, 각 조각의 분산을 이항분포로 근사해 [델타 방법](delta-method.md)으로 더하면 이 식이 나온다.

## martingale 표현

Nelson–Aalen 추정량 $\hat A$ 와 그 martingale $M$ 을 쓰면, $S$ 가 연속일 때 다음 등식이 성립한다[^3].

$$
\frac{\hat S(t)}{S(t)}-1=-\int_0^t\frac{\hat S(s-)}{S(s)}\cdot\frac{J(s)}{Y(s)}\thinspace dM(s)
$$

우변은 예측 가능한 과정의 martingale 적분이므로 위험집합이 비지 않는 동안 $\hat S(t)/S(t)$ 의 평균은 $1$ 이다. 이 표현에 martingale [중심극한정리](central-limit-theorem.md)를 쓰면 $\sqrt n(\hat S-S)$ 의 점근정규성이 나오고, 극한 분산의 추정량이 Greenwood 공식과 점근적으로 같다.

# 활용

- 생존 곡선과 중앙 생존시간. 임상시험은 $\hat S$ 의 계단 그림을 보고하고, $\hat S(t)\le 1/2$ 인 가장 작은 $t$ 를 중앙 생존시간으로 쓴다. 개요의 자료에서는 $\hat S(5)=0.533$, $\hat S(6)=0.267$ 이므로 6 개월이다.
- 두 집단 비교. [로그순위 검정](log-rank-test.md)은 두 집단의 Kaplan–Meier 곡선이 같다는 가설을 각 사망 시각의 위험집합으로 검정한다.
- 신뢰성 공학(reliability engineering). 시험이 끝날 때 고장 나지 않은 부품을 중도절단으로 두고 부품의 수명 분포를 추정한다.

[^1]: E. L. Kaplan, P. Meier, Nonparametric estimation from incomplete observations, Journal of the American Statistical Association 53 (1958), 457–481.
[^2]: B. Efron, The two sample problem with censored data, Proceedings of the Fifth Berkeley Symposium on Mathematical Statistics and Probability 4 (1967), 831–853.
[^3]: P. K. Andersen, Ø. Borgan, R. D. Gill, N. Keiding, Statistical Models Based on Counting Processes, Springer (1993), Chapter IV.

# 연관 문서

## 선수지식

- [Nelson–Aalen 추정량](nelson-aalen-estimator.md)

## 더 알아보기

- [경쟁 위험](competing-risks.md)
- [가속 수명 모형](accelerated-failure-time.md)

#statistics #probability
