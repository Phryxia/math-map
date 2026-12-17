# 영과잉 모형

# 개요

**영과잉 모형(zero-inflated model)** 은 개수를 세는 자료에 0 이 보통의 분포가 내놓는 것보다 많을 때, 0 이 나오는 길을 둘로 나누어 적는 확률 모형이다. 공원에 온 열 사람에게 잡은 물고기 수를 물으면 낚시를 아예 하지 않은 사람도 0 이라 답하므로, 평균이 같은 [Poisson 분포](poisson-distribution.md)가 예측하는 것보다 0 이 훨씬 많다. 영과잉 모형은 "낚시를 하지 않아서 0" 과 "낚시를 했지만 못 잡아서 0" 을 따로 두어 이 자료를 설명한다.

# 직관

열 사람이 잡은 물고기 수가 $0$, $0$, $0$, $0$, $0$, $0$, $1$, $2$, $3$, $4$ 다. 평균은 $1$ 이다.

평균이 $1$ 인 Poisson 분포에서 $0$ 이 나올 확률은 $e^{-1}\approx 0.37$ 이므로 열 사람 가운데 $0$ 은 $3.7$ 명쯤이어야 한다. 실제로는 $6$ 명이다. 반대로 $4$ 마리를 잡을 확률은 $e^{-1}/24\approx 0.015$ 여서 열 명에서 $0.15$ 명쯤이어야 하는데 실제로는 $1$ 명이다.

평균이 $1$ 로 묶여 있어서 Poisson 분포 하나로는 $0$ 을 늘리면서 큰 값도 늘릴 수 없다. 그래서 열 사람 가운데 절반은 낚시를 하지 않았고, 낚시를 한 사람은 평균 $2$ 마리인 Poisson 분포를 따른다고 놓는다. 전체 평균은 $2/2=1$ 로 그대로다.

이 모형에서 $0$ 이 나올 확률은 낚시를 하지 않았을 확률 $1/2$ 에 낚시를 했지만 못 잡았을 확률 $e^{-2}/2\approx 0.07$ 을 더한 $0.57$ 이고, 열 명이면 $5.7$ 명이다. $4$ 마리를 잡을 확률은 $e^{-2}\cdot 2^4/48\approx 0.045$ 로 Poisson 분포 하나일 때의 세 배다. 이렇게 $0$ 에 확률을 따로 더한 분포를 영과잉 Poisson 분포라 한다.

# 정의

## 영과잉 Poisson 분포

$0\le\pi\lt 1$, $\lambda\gt 0$ 일 때 다음 확률질량함수를 갖는 분포를 **영과잉 Poisson 분포(zero-inflated Poisson distribution)** 라 한다.

$$
\begin{gathered}
P(Y=0)=\pi+(1-\pi)e^{-\lambda}\cr
P(Y=y)=(1-\pi)\frac{e^{-\lambda}\lambda^y}{y!}
\end{gathered}
$$

둘째 식은 $y\ge 1$ 에서 성립한다. $\pi$ 는 언제나 $0$ 을 내는 쪽에 속할 확률이고, 이쪽에서 나온 $0$ 을 **구조적 영(structural zero)** 이라 한다. 직관 절의 모형은 $\pi=1/2$, $\lambda=2$ 다. 낚시를 하지 않은 사람의 $0$ 이 구조적 영이고, 낚시를 했지만 못 잡은 사람의 $0$ 은 Poisson 쪽에서 나온 $0$ 이다.

$Y$ 는 숨은 지시변수 $Z$ 로 적을 수 있다. $Z$ 가 확률 $\pi$ 로 $1$ 이면 $Y=0$ 이고, $Z=0$ 이면 $Y$ 는 평균 $\lambda$ 인 Poisson 분포를 따른다.

## 영과잉 Poisson 회귀

관측 $i$ 마다 설명변수 $x_i$, $z_i$ 가 있을 때 다음 두 식으로 두는 모형을 **영과잉 Poisson 회귀(zero-inflated Poisson regression)** 라 한다[^1].

$$
\begin{gathered}
\log\lambda_i=x_i^{\top}\beta\cr
\log\frac{\pi_i}{1-\pi_i}=z_i^{\top}\gamma
\end{gathered}
$$

Poisson 쪽은 로그 연결의 [일반화선형모형](generalized-linear-models.md)이고, 구조적 영의 확률은 [로지스틱 회귀](logistic-regression.md)다. 직관 절에서 $z_i$ 를 "낚싯대를 가져왔는가" 로, $x_i$ 를 "머문 시간" 으로 잡으면 낚싯대가 구조적 영을, 머문 시간이 잡은 수를 설명한다.

## 장애물 모형

다음 확률질량함수를 갖는 분포를 **장애물 모형(hurdle model)** 이라 한다.

$$
\begin{gathered}
P(Y=0)=\pi\cr
P(Y=y)=(1-\pi)\frac{e^{-\lambda}\lambda^y}{y!\thinspace(1-e^{-\lambda})}
\end{gathered}
$$

둘째 식은 $y\ge 1$ 에서 성립한다. $0$ 은 한 길로만 나오고, $0$ 을 넘은 관측은 $0$ 을 뺀 Poisson 분포를 따른다. 직관 절의 자료로는 "물고기를 한 마리라도 잡았는가" 를 먼저 정하고, 잡은 사람의 마리 수를 따로 정하는 모형이다.

# 성질

## 평균과 분산

$Z$ 에 대한 조건부 기댓값으로 계산하면 영과잉 Poisson 분포의 평균과 분산은 다음 두 식이다.

$$
\begin{gathered}
\mathbb E\lbrack Y\rbrack=(1-\pi)\lambda\cr
\mathrm{Var}(Y)=(1-\pi)\lambda(1+\pi\lambda)
\end{gathered}
$$

$\pi\gt 0$ 이면 분산이 평균보다 크다. Poisson 분포는 분산과 평균이 같으므로, 자료의 분산이 평균보다 크면 영과잉이 그 원인 가운데 하나일 수 있다. 직관 절의 모형은 평균 $1$, 분산 $1\cdot(1+1)=2$ 이고, 자료의 분산도 $30/10-1^2=2$ 다. 분산이 평균보다 큰 계수 자료를 분포 없이 다루는 방법은 [준가능도](quasi-likelihood.md)의 과대산포다.

## 최대가능도 추정

설명변수가 없으면 $n$ 개 관측 가운데 $0$ 의 수를 $n_0$, 표본평균을 $\bar y$ 라 할 때 [최대가능도 추정](maximum-likelihood.md)값은 다음 두 식을 푼다.

$$
\begin{gathered}
\frac{\hat\lambda}{1-e^{-\hat\lambda}}=\frac{n\bar y}{n-n_0}\cr
(1-\hat\pi)\hat\lambda=\bar y
\end{gathered}
$$

첫 식의 오른쪽은 $0$ 이 아닌 관측의 평균이고, 왼쪽은 $0$ 을 뺀 Poisson 분포의 평균이다. 직관 절의 자료에서 오른쪽은 $10/4=2.5$ 이고 $\hat\lambda\approx 2.23$, $\hat\pi\approx 0.55$ 다.

## 기댓값 최대화 알고리즘

숨은 지시변수 $Z_i$ 를 결측 자료로 보면 [기댓값 최대화 알고리즘](em-algorithm.md)이 바로 적용된다. $y_i\ge 1$ 이면 $Z_i=0$ 이 확실하고, $y_i=0$ 이면 E 단계에서 구조적 영일 확률을 다음 값으로 계산한다.

$$
w_i=\frac{\pi_i}{\pi_i+(1-\pi_i)e^{-\lambda_i}}
$$

M 단계는 둘로 나뉜다. $w_i$ 를 반응으로 한 로지스틱 회귀로 $\gamma$ 를 고치고, 가중치 $1-w_i$ 를 준 Poisson 회귀로 $\beta$ 를 고친다. 설명변수가 없으면 $\pi$ 는 $w_i$ 의 평균이 되고, $\lambda$ 는 $y_i$ 들의 합을 $1-w_i$ 들의 합으로 나눈 값이 된다.

## 장애물 모형의 가능도 분리

장애물 모형의 가능도는 $0$ 인지 아닌지의 Bernoulli 가능도와, $0$ 이 아닌 관측만의 $0$ 을 뺀 Poisson 가능도의 곱이다. 두 부분이 모수를 공유하지 않으면 로지스틱 회귀와 $0$ 을 뺀 Poisson 회귀를 따로 맞추면 된다. 설명변수가 없으면 두 모형은 $P(Y=0)$ 을 $\pi+(1-\pi)e^{-\lambda}$ 로 바꿔 쓰는 것으로 같은 분포족이 된다. 설명변수가 있으면 두 모형은 다르다.

## 영과잉의 검정

$\pi=0$ 이면 보통의 Poisson 모형이다. 이 귀무가설은 모수 공간의 경계에 있으므로 [가능도비 검정](likelihood-ratio-test.md) 통계량의 귀무분포는 자유도 $1$ 인 [카이제곱 분포](chi-squared-distribution.md)가 아니라, $0$ 에 놓인 점질량과 그 카이제곱 분포를 반씩 섞은 분포다[^2].

# 활용

- 제조 공정의 결함 수. Lambert 는 회로 기판의 납땜 결함 수를 공정이 완전한 상태와 결함이 생길 수 있는 상태의 혼합으로 보고 이 모형을 세웠다.
- 생태 조사의 개체 수. 어떤 지점에 종이 아예 살지 않아서 $0$ 인 경우와 살지만 관찰되지 않아서 $0$ 인 경우를 나눈다.
- 보험 청구 건수와 병원 방문 횟수. 한 번도 청구하거나 방문하지 않는 사람들의 무리를 구조적 영으로 둔다. 방문 여부와 방문 횟수를 따로 결정한다고 보면 장애물 모형을 쓴다.
- 단일세포 유전자 발현 자료. 측정에서 빠진 $0$ 과 발현이 없어서 생긴 $0$ 을 나누는 데 영과잉 음이항 모형(zero-inflated negative binomial model)을 쓴다.

[^1]: D. Lambert, "Zero-inflated Poisson regression, with an application to defects in manufacturing", *Technometrics* 34 (1992), 1–14.

[^2]: S. G. Self, K.-Y. Liang, "Asymptotic properties of maximum likelihood estimators and likelihood ratio tests under nonstandard conditions", *Journal of the American Statistical Association* 82 (1987), 605–610.

# 연관 문서

## 선수지식

- [Poisson 분포](poisson-distribution.md)
- [일반화선형모형](generalized-linear-models.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
