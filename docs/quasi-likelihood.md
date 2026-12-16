# 준가능도

# 개요

**준가능도(quasi-likelihood)** 는 반응의 분포를 정하지 않고 평균과 분산의 관계만 정해서 회귀 계수를 추정하는 방법이다. 밭의 구역마다 벌레 수를 세어 Poisson 회귀를 맞추면, [Poisson 분포](poisson-distribution.md)는 분산이 평균과 같다고 가정하므로 구역 사이의 흩어짐이 평균보다 훨씬 클 때 표준오차가 너무 작게 나온다. 준가능도는 분산을 평균의 상수배로만 두고, 계수는 Poisson 회귀와 같은 방정식으로 구하고, 그 상수를 자료에서 추정해 표준오차를 늘린다.

# 직관

다섯 구역에서 센 벌레 수가 $2, 8, 0, 6, 4$ 다. 구역마다 평균이 같다고 놓고 Poisson 분포의 평균 $\mu$ 를 [최대가능도 추정](maximum-likelihood.md)으로 구하면 표본평균 $\hat\mu=4$ 다. 로그 연결을 쓰면 계수는 $\hat\beta=\log 4\approx 1.386$ 이다.

이 추정값의 표준오차를 Poisson 모형으로 계산한다. 다섯 구역의 평균을 더한 $5\cdot 4=20$ 이 $\beta$ 의 [Fisher 정보](fisher-information.md)이므로 표준오차는 $1/\sqrt{20}\approx 0.224$ 다. 95% [신뢰구간](confidence-intervals.md)은 $\log\mu$ 에서 $1.386\pm 0.438$ 이고, $\mu$ 로 바꾸면 $(2.58,\thinspace 6.20)$ 이다.

이 구간은 자료에 비해 좁다. 평균에서 떨어진 정도는 $-2, 4, -4, 2, 0$ 이고 제곱해 더하면 $40$ 이어서 표본분산이 $40/4=10$ 이다. Poisson 분포는 분산이 평균 $4$ 와 같아야 하는데 실제 흩어짐은 그 $2.5$ 배다. Fisher 정보 $20$ 은 분산이 $4$ 라는 가정에서 나온 값이라 표준오차가 실제보다 작다.

분포가 분산까지 정해 버려서 막혔으니, 분포를 정하지 않고 분산을 평균의 상수배 $\phi\mu$ 로 둔다. 계수를 구하는 방정식은 관측마다 $(y_i-\mu)/\mu$ 를 더해 $0$ 으로 두는 식이고, 양변에 $\phi$ 를 곱해도 해가 같으므로 $\hat\mu=4$ 는 그대로다. $\phi$ 는 관측마다 $(y_i-\hat\mu)^2/\hat\mu$ 를 더한 $40/4=10$ 을 자유도 $4$ 로 나눈 $2.5$ 로 추정한다. 표준오차를 $\sqrt{2.5}$ 배 하면 $0.354$ 이고, 신뢰구간은 $\log\mu$ 에서 $1.386\pm 0.693$, $\mu$ 로 바꾸면 $(2.00,\thinspace 8.00)$ 이다.

# 정의

## 평균과 분산의 모형

관측 $y_1,\dots,y_n$ 이 독립이고, 계수 $\beta\in\mathbb R^p$ 와 설명변수 $x_i$ 에 대해 다음 두 식만 가정한다.

$$
\begin{gathered}
\mathbb E\lbrack y_i\rbrack=\mu_i(\beta)\cr
\mathrm{Var}(y_i)=\phi\thinspace V(\mu_i)
\end{gathered}
$$

$\mu_i(\beta)$ 는 [일반화선형모형](generalized-linear-models.md)처럼 $g(\mu_i)=x_i^{\top}\beta$ 로 정해지는 평균이다. $V$ 는 알려진 양의 함수로 **분산함수(variance function)** 라 하고, $\phi\gt 0$ 은 모르는 상수로 **산포모수(dispersion parameter)** 라 한다. 분포의 다른 성질은 가정하지 않는다. 직관 절의 벌레 수는 $g=\log$, $x_i=1$, $V(\mu)=\mu$ 인 경우다.

$\phi\gt 1$ 이어서 분산이 분산함수가 주는 값보다 큰 것을 **과대산포(overdispersion)**, $\phi\lt 1$ 인 것을 과소산포(underdispersion)라 한다. 직관 절의 자료는 $\phi=2.5$ 로 추정되는 과대산포다.

## 준점수와 준가능도 추정량

$D_i=\partial\mu_i/\partial\beta\in\mathbb R^p$ 라 하자. 다음 함수를 **준점수(quasi-score)** 라 한다.

$$
U(\beta)=\sum D_i\thinspace\frac{y_i-\mu_i(\beta)}{\phi\thinspace V(\mu_i(\beta))}
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. $U(\beta)=0$ 의 해 $\hat\beta$ 를 **준가능도 추정량(quasi-likelihood estimator)** 이라 한다. 준점수를 적분한 다음 함수를 **준로그가능도(quasi-log-likelihood)** 라 한다.

$$
Q(\mu;y)=\int_{y}^{\mu}\frac{y-t}{\phi\thinspace V(t)}\thinspace dt
$$

$\partial Q/\partial\mu=(y-\mu)/(\phi V(\mu))$ 이므로 관측마다 $Q(\mu_i;y_i)$ 를 더한 값을 $\beta$ 로 미분한 것이 $U$ 다. $V(\mu)=\mu$ 이면 준로그가능도는 다음 식이다.

$$
Q(\mu;y)=\frac{1}{\phi}\bigl(y\log\mu-\mu-y\log y+y\bigr)
$$

$\mu$ 를 포함한 항은 Poisson 로그가능도 $y\log\mu-\mu$ 를 $\phi$ 로 나눈 것이다. 직관 절의 방정식은 $D_i=\mu$ 를 곱하고 $\phi$ 로 나눈 준점수다.

## 산포모수의 추정

계수가 $p$ 개일 때 $\phi$ 를 다음 값으로 추정한다.

$$
\hat\phi=\frac{1}{n-p}\sum\frac{(y_i-\hat\mu_i)^2}{V(\hat\mu_i)}
$$

합은 $i=1$ 부터 $n$ 까지 걸치고, [Pearson 카이제곱 검정](pearson-chi-squared-test.md)의 통계량과 같은 꼴이다. 직관 절에서는 $n=5$, $p=1$ 이고 합이 $10$ 이어서 $\hat\phi=2.5$ 다.

# 성질

## 준점수의 두 항등식

$\mathbb E\lbrack y_i\rbrack=\mu_i$ 와 $\mathrm{Var}(y_i)=\phi V(\mu_i)$ 만으로 다음 두 항등식이 나온다.

$$
\begin{gathered}
\mathbb E\lbrack U(\beta)\rbrack=0\cr
\mathrm{Var}\bigl(U(\beta)\bigr)=-\mathbb E\Bigl\lbrack\frac{\partial U}{\partial\beta^{\top}}\Bigr\rbrack=\frac{1}{\phi}\sum\frac{D_iD_i^{\top}}{V(\mu_i)}
\end{gathered}
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 첫 식은 $\mathbb E\lbrack y_i-\mu_i\rbrack=0$ 에서 나온다. 둘째 식의 분산은 관측이 독립이고 $\mathrm{Var}(y_i-\mu_i)=\phi V(\mu_i)$ 이어서 나온다. $U$ 를 미분하면 $y_i-\mu_i$ 가 곱해진 항과 $-D_iD_i^{\top}/(\phi V(\mu_i))$ 가 나오는데, 앞의 것은 기댓값이 $0$ 이다. 이 두 식은 로그가능도의 점수가 만족하는 식과 같으므로, 준점수는 분포를 몰라도 점수처럼 다룬다[^1].

## 계수 추정과 산포모수

$U(\beta)=0$ 의 양변에 $\phi$ 를 곱하면 $\phi$ 가 사라지므로 $\hat\beta$ 는 $\phi$ 와 무관하다. $V$ 가 지수족의 분산함수와 같으면 $\hat\beta$ 는 그 지수족 모형의 최대가능도 추정량과 같다. 그래서 일반화선형모형의 반복 가중최소제곱을 그대로 써서 $\hat\beta$ 를 구한다.

## 점근분포

$D_iD_i^{\top}/V(\mu_i)$ 를 모든 $i$ 에 대해 더하고 $\phi$ 로 나눈 행렬을 $I$ 라 하자. 평균과 분산의 모형이 맞고 정칙 조건이 성립하면 $n\to\infty$ 에서 다음 근사가 성립한다[^2].

$$
\hat\beta\approx N\bigl(\beta,\thinspace I^{-1}\bigr)
$$

증명은 [M-추정량](m-estimators.md)의 점근정규성과 같다. 준점수를 $\beta$ 에서 Taylor 전개하고 [중심극한정리](central-limit-theorem.md)를 쓰면 샌드위치 분산 $A^{-1}BA^{-\mathsf T}$ 가 나오고, 두 항등식에서 $A=B=I$ 이다. 분산 모형이 틀리면 $A\ne B$ 이고 샌드위치 분산을 그대로 쓴다. 직관 절에서 $I=20/\phi$ 이므로 표준오차가 $\sqrt{\phi/20}$ 이고, $\hat\phi=2.5$ 를 넣은 값이 $0.354$ 다.

## 선형 추정방정식 가운데 최적성

$y_i-\mu_i$ 의 일차결합, 곧 $a_i(\beta)(y_i-\mu_i)$ 를 모두 더해 $0$ 으로 두는 꼴의 추정방정식에서 얻은 추정량 가운데, 점근분산이 가장 작은 것은 $a_i=D_i/V(\mu_i)$ 로 잡은 준점수의 해다[^2]. 평균과 분산만 알 때 선형 불편 추정량 가운데 최소제곱이 최소분산이라는 Gauss–Markov 정리(Gauss–Markov theorem)와 같은 꼴의 결과다.

## 과대산포의 원인

구역마다 평균이 다른데 그 차이가 설명변수에 없으면 과대산포가 생긴다. $y\mid\lambda$ 가 평균 $\lambda$ 의 Poisson 분포이고 $\lambda$ 가 평균 $\mu$, 분산 $\tau^2$ 인 확률변수이면 다음 등식이 성립한다.

$$
\mathrm{Var}(y)=\mathbb E\lbrack\mathrm{Var}(y\mid\lambda)\rbrack+\mathrm{Var}(\mathbb E\lbrack y\mid\lambda\rbrack)=\mu+\tau^2
$$

$\tau^2=c\mu$ 이면 분산이 $(1+c)\mu$ 여서 $V(\mu)=\mu$, $\phi=1+c$ 인 준가능도 모형이다. $\lambda$ 가 형상모수 $k$ 의 [감마분포](gamma-distribution.md)를 따르면 $\tau^2=\mu^2/k$ 이고 $y$ 는 음이항분포(negative binomial distribution)를 따른다. 이때 분산 $\mu+\mu^2/k$ 는 $\mu$ 의 상수배가 아니므로 분산함수를 $V(\mu)=\mu+\mu^2/k$ 로 바꾼다.

# 활용

- 준 Poisson 회귀(quasi-Poisson regression). 생태 조사의 개체 수, 사고 건수처럼 Poisson 회귀를 맞춘 계수 자료에서 $\hat\phi$ 가 $1$ 보다 크게 나오면, 계수는 그대로 두고 표준오차에 $\sqrt{\hat\phi}$ 를 곱한다.
- 준이항 회귀(quasi-binomial regression). $m_i$ 개 가운데 성공 수 $y_i$ 를 [로지스틱 회귀](logistic-regression.md)로 맞출 때, 같은 묶음 안의 개체가 서로 닮아 분산이 $m_i\pi_i(1-\pi_i)$ 보다 크면 $\phi\thinspace m_i\pi_i(1-\pi_i)$ 로 둔다.
- 분포가 알려지지 않은 비율 자료. Wedderburn 은 보리 잎의 병반 면적 비율에 분산함수 $V(\mu)=\mu^2(1-\mu)^2$ 를 두었는데, 이 분산함수에 대응하는 지수족이 없어 가능도로는 다룰 수 없는 모형이다[^1].
- 모형 비교. 중첩된 두 모형의 이탈도 차이를 계수 개수 차이와 $\hat\phi$ 로 나누면 근사적으로 [F 분포](f-distribution.md)를 따르고, 이것으로 [가설검정](hypothesis-testing.md)을 한다[^3].
- [일반화 추정방정식](generalized-estimating-equations.md)(generalized estimating equations, GEE). 한 사람을 여러 번 잰 경시 자료처럼 관측이 독립이 아닐 때, 준점수의 $1/V(\mu_i)$ 를 작업 공분산행렬의 역행렬로 바꾼 추정방정식을 풀고 표준오차는 샌드위치 분산으로 구한다[^4].

[^1]: R. W. M. Wedderburn, "Quasi-likelihood functions, generalized linear models, and the Gauss–Newton method", *Biometrika* 61 (1974), 439–447.

[^2]: P. McCullagh, "Quasi-likelihood functions", *The Annals of Statistics* 11 (1983), 59–67.

[^3]: P. McCullagh, J. A. Nelder, *Generalized Linear Models*, 2nd ed., Chapman and Hall, 1989.

[^4]: K.-Y. Liang, S. L. Zeger, "Longitudinal data analysis using generalized linear models", *Biometrika* 73 (1986), 13–22.

# 연관 문서

## 선수지식

- [일반화선형모형](generalized-linear-models.md)
- [M-추정량](m-estimators.md)

## 더 알아보기

- [일반화 추정방정식](generalized-estimating-equations.md)

#statistics #probability #optimization
