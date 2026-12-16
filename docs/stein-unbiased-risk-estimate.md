# Stein 비편향 위험 추정

# 개요

**Stein 비편향 위험 추정(Stein's unbiased risk estimate, SURE)** 은 정규분포 관측으로 만든 추정량의 평균제곱오차를 참값을 모르는 채 관측만으로 불편추정하는 식이다. 측정값 세 개 $X=(1,2,2)$ 를 $0$ 쪽으로 줄여 쓰려 할 때 얼마나 줄일지 정하려면 줄인 추정의 오차를 알아야 하는데, 그 오차는 모르는 참값에 달려 있다. Stein 비편향 위험 추정은 오차의 기댓값을 관측의 함수로 바꾸어 주므로, 줄이는 정도처럼 추정량에 딸린 조절값을 그 함수가 가장 작은 곳으로 고른다.

# 직관

$X_1,X_2,X_3$ 이 서로 독립이고 각각 평균 $\theta_i$, 분산 $1$ 인 [정규분포](normal-distribution.md)를 따른다. $X$ 를 $c$ 배로 줄인 $cX$ 의 제곱오차 기댓값은 [James–Stein 추정량](james-stein-estimator.md)의 직관 절에서 계산한 대로 $3c^2+(1-c)^2\Vert\theta\Vert^2$ 이다. $\Vert\theta\Vert^2$ 을 모르니 이 식으로는 $c$ 를 고를 수 없다.

$\Vert X\Vert^2$ 의 기댓값이 $\Vert\theta\Vert^2+3$ 이므로 $\Vert\theta\Vert^2$ 대신 $\Vert X\Vert^2-3$ 을 넣으면 기댓값이 같은 다음 식이 된다.

$$
\mathrm{SURE}(c)=3c^2+(1-c)^2(\Vert X\Vert^2-3)=3+6(c-1)+(1-c)^2\Vert X\Vert^2
$$

$X=(1,2,2)$ 이면 $\Vert X\Vert^2=9$ 이다. $c=1$ 에서 값은 $3$ 이고, $c$ 로 미분해 $0$ 으로 두면 $1-c=3/9$ 이므로 $c=2/3$ 에서 가장 작은 값 $2$ 가 나온다. 이 $c=1-3/\Vert X\Vert^2$ 는 James–Stein 추정량의 배수 $1-1/\Vert X\Vert^2$ 와 분자만 다르다.

# 정의

$X\sim N(\theta,\sigma^2I_p)$ 이고 $\sigma^2$ 을 안다고 둔다. 추정량을 $\hat\theta=X+g(X)$ 로 쓰고 $g:\mathbb R^p\to\mathbb R^p$ 가 약미분가능하다고 할 때 다음 값을 **Stein 비편향 위험 추정** 이라 한다.

$$
\mathrm{SURE}(X)=p\sigma^2+2\sigma^2\thinspace\nabla\cdot g(X)+\Vert g(X)\Vert^2
$$

$\nabla\cdot g$ 는 모든 $i$ 에 대해 $\partial g_i/\partial x_i$ 를 더한 값이다. 직관 절의 $cX$ 는 $g(x)=(c-1)x$, $\nabla\cdot g=3(c-1)$, $\sigma=1$ 이고, 위 식에 넣으면 $3+6(c-1)+(1-c)^2\Vert X\Vert^2$ 이 나온다.

# 성질

## 비편향성

$\mathbb E_\theta\lbrack\Vert g(X)\Vert^2\rbrack$ 과 $\mathbb E_\theta\vert\partial g_i/\partial x_i(X)\vert$ 가 유한하면 모든 $\theta$ 에서 $\mathbb E_\theta\lbrack\mathrm{SURE}(X)\rbrack=\mathbb E_\theta\Vert\hat\theta-\theta\Vert^2$ 이다[^1].

증명은 James–Stein 추정량의 위험 공식과 같다. 제곱을 전개하면 다음 등식을 얻는다.

$$
\Vert X+g(X)-\theta\Vert^2=\Vert X-\theta\Vert^2+2(X-\theta)\cdot g(X)+\Vert g(X)\Vert^2
$$

첫 항의 기댓값은 $p\sigma^2$ 이다. 둘째 항은 Stein 항등식으로 $2\sigma^2\thinspace\mathbb E\lbrack\nabla\cdot g(X)\rbrack$ 이 되고, 셋째 항은 그대로 남는다. 참값 $\theta$ 가 들어간 유일한 항인 $(X-\theta)\cdot g(X)$ 를 Stein 항등식이 관측만의 식으로 바꾼다.

## 연성 문턱 처리

문턱 $t\ge 0$ 의 **연성 문턱 처리(soft thresholding)** 는 좌표마다 절댓값을 $t$ 만큼 깎고, $t$ 보다 작은 좌표는 $0$ 으로 만든다.

$$
\hat\theta_i=\mathrm{sign}(X_i)\thinspace\max(\vert X_i\vert-t,\thinspace 0)
$$

$\vert X_i\vert\lt t$ 이면 $g_i=-X_i$ 이고 $\partial g_i/\partial x_i=-1$ 이며, $\vert X_i\vert\gt t$ 이면 $g_i=-t\thinspace\mathrm{sign}(X_i)$ 이고 미분이 $0$ 이다. $\sigma=1$ 이면 다음 식이 나온다.

$$
\mathrm{SURE}(t)=p-2\thinspace\char35{}\lbrace i:\vert X_i\vert\le t\rbrace+\sum\min(X_i^2,t^2)
$$

합은 $i=1$ 부터 $p$ 까지 걸친다. $X=(0.3,-0.8,2.5,0.1,-3.0)$ 에서 $t=0$, $0.1$, $0.3$, $0.8$, $2.5$ 의 값은 $5$, $3.05$, $1.37$, $1.02$, $10.24$ 다. 이웃한 두 $\vert X_i\vert$ 사이에서는 개수가 그대로이고 $\min$ 의 합만 늘어나므로, 가장 작은 값은 $t=0$ 이나 어떤 $\vert X_i\vert$ 에서 나온다. 이 예에서는 $t=0.8$ 이고, 작은 세 좌표를 $0$ 으로 만들고 큰 두 좌표를 $0.8$ 씩 깎는다.

[웨이블릿 변환](wavelet-transform.md) 계수마다 이 방법으로 문턱을 고르는 것을 SureShrink 라 한다[^2].

## 선형 추정량

$\hat\theta=AX$ 이면 $g(x)=(A-I)x$ 이고 $\nabla\cdot g=\mathrm{tr}A-p$ 이므로 다음 식이 나온다.

$$
\mathrm{SURE}=\Vert X-AX\Vert^2+2\sigma^2\thinspace\mathrm{tr}A-p\sigma^2
$$

첫 항은 적합의 잔차제곱합이고, $\mathrm{tr}A$ 는 적합이 쓴 자유도다. 최소제곱 사영이면 $\mathrm{tr}A$ 는 설명변수의 개수이고, 이 식을 $\sigma^2$ 으로 나눈 것이 Mallows 의 $C_p$ 통계량(Mallows' Cp)이다. 능형회귀처럼 $A$ 가 사영이 아니면 $\mathrm{tr}A$ 를 유효 자유도(effective degrees of freedom)라 한다.

## 조건과 한계

$\sigma^2$ 을 알아야 하고, 관측이 정규분포여야 Stein 항등식이 성립한다. $g$ 가 약미분가능하지 않으면 식이 맞지 않는다. 문턱 아래를 $0$ 으로, 위를 그대로 두는 경성 문턱 처리(hard thresholding)는 $\vert x_i\vert=t$ 에서 값이 뛰므로 위 식을 쓸 수 없다.

# 활용

- 축소 추정. [James–Stein 추정량](james-stein-estimator.md)의 위험 공식은 $g(x)=-(p-2)x/\Vert x\Vert^2$ 의 Stein 비편향 위험 추정의 기댓값이다. 직관 절처럼 배수 $c$ 를 이 추정을 가장 작게 하는 값으로 고르면 James–Stein 꼴의 추정량이 나온다.
- 조절 모수의 선택. [정칙화](regularization.md)의 벌점 크기와 평활의 띠폭을 Stein 비편향 위험 추정이 가장 작은 값으로 고른다. [교차검증](cross-validation.md)과 달리 자료를 나누지 않지만 $\sigma^2$ 을 알아야 한다.
- 잡음 제거. 영상과 신호의 웨이블릿 계수에 연성 문턱 처리를 하고 문턱을 연성 문턱 처리 절의 식으로 고른다[^2].
- 자유도의 정의. 비선형 적합에서도 모든 $i$ 에 대해 $\mathrm{Cov}(\hat\theta_i,X_i)$ 를 더해 $\sigma^2$ 으로 나눈 값을 자유도로 정의한다. 이 값은 $\mathbb E\lbrack\nabla\cdot\hat\theta(X)\rbrack$ 와 같고, 라소(lasso)의 자유도가 0 이 아닌 계수의 개수의 기댓값인 것을 이 식으로 보인다[^3].

[^1]: C. M. Stein, "Estimation of the mean of a multivariate normal distribution", *Annals of Statistics* 9 (1981), 1135–1151.
[^2]: D. L. Donoho, I. M. Johnstone, "Adapting to unknown smoothness via wavelet shrinkage", *Journal of the American Statistical Association* 90 (1995), 1200–1224.
[^3]: H. Zou, T. Hastie, R. Tibshirani, "On the degrees of freedom of the lasso", *Annals of Statistics* 35 (2007), 2173–2192.

# 연관 문서

## 선수지식

- [James–Stein 추정량](james-stein-estimator.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
