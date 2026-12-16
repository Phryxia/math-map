# 일반화 선형 혼합모형

# 개요

**일반화 선형 혼합모형(generalized linear mixed model, GLMM)** 은 반응이 성공과 실패나 사건 횟수이고 자료가 병원이나 학교 같은 묶음으로 나뉠 때, 묶음마다 다른 수준을 확률변수로 넣은 회귀 모형이다. 여러 병원에서 환자의 회복 여부를 모으면 병원마다 회복률이 다르고, 같은 병원의 환자는 서로 닮는다. 이 모형은 [일반화선형모형](generalized-linear-models.md)의 선형예측자에 병원별 임의효과를 더하고, 임의효과를 적분한 가능도를 근사해 계수와 임의효과의 분산을 추정한다.

# 직관

치료 여부 하나로 회복 여부를 예측하는 로지스틱 모형에서, 병원마다 로그 오즈가 $b$ 만큼 다르다고 놓는다. 치료받은 환자의 로그 오즈를 $1+b$ 로 두고, 계산을 쉽게 하려고 병원의 절반은 $b=2$, 절반은 $b=-2$ 라고 하자. 앞쪽 병원의 회복 확률은 $1/(1+e^{-3})\approx 0.953$, 뒤쪽 병원은 $1/(1+e^{1})\approx 0.269$ 다.

$b=0$ 인 병원이라면 회복 확률이 $1/(1+e^{-1})\approx 0.731$ 이다. 그런데 모든 병원의 치료받은 환자를 합친 회복 확률은 두 값의 평균 $0.611$ 이고, 로그 오즈로 바꾸면 $\log(0.611/0.389)\approx 0.45$ 다. 병원 안에서 본 로그 오즈 $1$ 과 병원을 합친 로그 오즈 $0.45$ 가 다르다.

로지스틱 함수가 직선이 아니어서 평균을 낸 뒤의 값과 평균을 내기 전의 값이 다르다. 그래서 병원을 합친 자료의 가능도에는 $b$ 의 분포에 대한 평균, 곧 적분이 들어간다. $b$ 가 정규분포를 따르면 이 적분은 닫힌 꼴이 없고, 계산은 이 적분을 어떻게 근사하느냐에 달려 있다.

# 정의

## 모형

묶음 $i=1,\dots,m$ 의 관측 $y_{ij}$ $(j=1,\dots,n_i)$ 에 대해 다음 모형을 가정한다.

$$
\begin{gathered}
g\bigl(\mathbb E\lbrack y_{ij}\mid b_i\rbrack\bigr)=x_{ij}^{\top}\beta+z_{ij}^{\top}b_i\cr
b_i\sim N(0,G)
\end{gathered}
$$

$b_i$ 가 주어지면 $y_{i1},\dots,y_{in_i}$ 는 독립이고 각각 [지수족](exponential-families.md)의 분포를 따른다. $b_1,\dots,b_m$ 은 독립이다. $g$ 가 항등이고 반응이 정규분포이면 [선형 혼합모형](linear-mixed-models.md)이다. 직관 절은 $g$ 가 로짓, 치료 여부를 $t_{ij}$ 라 할 때 $x_{ij}=(1,t_{ij})$, $z_{ij}=1$ 인 임의절편 모형이고, $b_i$ 의 분포만 정규 대신 $\pm 2$ 두 점으로 바꾼 것이다.

## 주변 가능도

$b_i$ 를 적분해 없앤 가능도를 **주변 가능도(marginal likelihood)** 라 한다. $\varphi_G$ 를 $N(0,G)$ 의 밀도라 하면 주변 가능도는 다음 식이다.

$$
L(\beta,G)=\prod\int\prod p\bigl(y_{ij}\mid b\bigr)\thinspace\varphi_G(b)\thinspace db
$$

바깥 곱은 묶음 $i=1,\dots,m$ 에, 안쪽 곱은 $j=1,\dots,n_i$ 에 걸친다. $\beta$ 와 $G$ 는 이 가능도를 최대로 하는 값으로 추정한다. 직관 절에서 치료받은 환자 한 명이 회복할 확률이 $0.953$ 과 $0.269$ 의 평균인 것이 이 적분의 두 점 판이다.

# 성질

## 주변 계수의 감쇠

$b_i$ 에 대해 평균을 낸 회복 확률의 로그 오즈는 $x^{\top}\beta$ 보다 $0$ 쪽에 가깝다. 연결함수가 프로빗(probit), 곧 표준정규 분포함수 $\Phi$ 의 역함수이고 $b\sim N(0,\sigma^2)$ 이면 다음 등식이 정확히 성립한다.

$$
\mathbb E\bigl\lbrack\Phi(x^{\top}\beta+b)\bigr\rbrack=\Phi\Bigl(\frac{x^{\top}\beta}{\sqrt{1+\sigma^2}}\Bigr)
$$

$\Phi(x^{\top}\beta+b)=P(Z\le x^{\top}\beta+b)$ 이고 $Z-b$ 가 $N(0,1+\sigma^2)$ 을 따르기 때문이다. 로짓 연결에서는 근사적으로 계수가 $1/\sqrt{1+c^2\sigma^2}$ 배가 되고 $c=16\sqrt 3/(15\pi)\approx 0.588$ 이다[^1]. [일반화 추정방정식](generalized-estimating-equations.md)이 추정하는 것은 이 줄어든 주변 계수이고, 일반화 선형 혼합모형의 $\beta$ 는 묶음 안의 계수다.

## Laplace 근사

묶음 $i$ 의 적분을 $\int e^{h_i(b)}\thinspace db$ 로 쓴다. $h_i(b)$ 는 $\log p(y_{ij}\mid b)$ 를 $j$ 에 대해 더하고 $\log\varphi_G(b)$ 를 더한 값이다. $q$ 를 $b_i$ 의 차원이라 하자. $h_i$ 의 최댓점 $\hat b_i$ 에서 이차까지 전개하면 [Laplace 방법](laplace-method.md)으로 다음 근사가 나온다.

$$
\int e^{h_i(b)}\thinspace db\approx e^{h_i(\hat b_i)}(2\pi)^{q/2}\det\bigl(-h_i''(\hat b_i)\bigr)^{-1/2}
$$

선형 혼합모형에서는 $h_i$ 가 정확히 이차식이므로 이 근사가 정확하다. 이진 반응이고 묶음마다 관측이 몇 개뿐이면 $h_i$ 가 이차식에서 멀어 분산성분을 작게 추정한다.

## 적응 Gauss–Hermite 구적

$b_i$ 가 일차원이면 적분을 [Gauss 구적](gaussian-quadrature.md)의 Gauss–Hermite 판으로 계산한다. 구적점을 $0$ 이 아니라 $\hat b_i$ 에 두고 간격을 $(-h_i''(\hat b_i))^{-1/2}$ 로 맞추는 것을 적응 Gauss–Hermite 구적(adaptive Gauss–Hermite quadrature)이라 한다[^2]. 구적점이 하나이면 Laplace 근사와 같고, 구적점을 늘리면 정확한 주변 가능도로 수렴한다. 임의효과의 차원이 $q$ 이면 구적점이 $k^q$ 개로 늘어나므로 $q$ 가 작을 때 쓴다.

## 벌점 준가능도

선형예측자를 현재 추정값 둘레에서 일차로 펴면, 일반화선형모형의 작업반응 $z_{ij}=\eta_{ij}+(y_{ij}-\mu_{ij})g'(\mu_{ij})$ 에 대한 선형 혼합모형이 된다. 이 선형 혼합모형을 풀고 작업반응을 다시 계산하는 반복을 **벌점 준가능도(penalized quasi-likelihood, PQL)** 라 한다[^3]. 계산은 선형 혼합모형의 Henderson 방정식을 되풀이하는 것뿐이어서 빠르지만, 묶음이 작은 이진 자료에서 분산성분과 계수를 $0$ 쪽으로 치우치게 추정한다.

# 활용

- 다기관 임상시험. 병원을 임의절편으로 두고 치료 효과를 병원 안의 오즈비로 추정한다.
- [Rasch 모형](rasch-model.md)과 [문항 반응 이론](item-response-theory.md). 응답자의 능력을 정규분포를 따르는 임의효과, 문항의 난이도를 고정효과로 두면 Rasch 모형은 로짓 연결의 일반화 선형 혼합모형이다. 주변 최대가능도의 Bock–Aitkin 방법은 위의 구적으로 능력을 적분한다.
- 과대산포한 계수 자료. Poisson 회귀의 관측마다 정규 임의효과를 하나씩 넣으면 분산이 평균보다 커진 Poisson–로그정규 모형이 되고, [준가능도](quasi-likelihood.md)의 과대산포를 분포로 적은 판이 된다.
- 생태학의 구획 자료. 조사 구획과 연도를 교차된 임의효과로 두고 종의 출현 여부를 로지스틱 모형으로 맞춘다.

[^1]: S. L. Zeger, K.-Y. Liang, P. S. Albert, "Models for longitudinal data: a generalized estimating equation approach", *Biometrics* 44 (1988), 1049–1060.

[^2]: Q. Liu, D. A. Pierce, "A note on Gauss–Hermite quadrature", *Biometrika* 81 (1994), 624–629.

[^3]: N. E. Breslow, D. G. Clayton, "Approximate inference in generalized linear mixed models", *Journal of the American Statistical Association* 88 (1993), 9–25.

# 연관 문서

## 선수지식

- [일반화선형모형](generalized-linear-models.md)
- [선형 혼합모형](linear-mixed-models.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
