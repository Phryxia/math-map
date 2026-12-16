# 로지스틱 회귀

# 개요

**로지스틱 회귀(logistic regression)** 는 예와 아니오로 갈리는 결과의 확률을 설명변수의 일차식으로 계산하는 회귀 모형이다. 공부 시간으로 합격 확률을 예측할 때, 공부 시간의 일차식은 $0$ 과 $1$ 사이를 벗어나므로 그대로 확률로 쓸 수 없다. 로지스틱 회귀는 일차식의 값을 S 자 모양의 함수에 넣어 $0$ 과 $1$ 사이의 확률로 바꾸고, 관측한 합격과 불합격이 나올 확률이 가장 크도록 계수를 정한다.

# 직관

공부 시간 $x$ 와 합격 여부 $y\in\lbrace 0,1\rbrace$ 를 모은 자료에 [일반화선형모형](generalized-linear-models.md) 문서의 발병 모형과 같은 꼴을 맞춘다. 계수가 $\beta_0=-4$, $\beta_1=1$ 로 나왔다고 하자. 합격 확률 $p$ 는 다음 식이다.

$$
p=\frac{1}{1+e^{-(-4+x)}}
$$

$x=4$ 이면 $p=0.5$, $x=5$ 이면 $p\approx 0.73$, $x=6$ 이면 $p\approx 0.88$ 이다. 한 시간이 늘 때마다 확률이 늘어나는 폭은 일정하지 않다.

늘어나는 폭이 일정한 양은 합격 확률을 불합격 확률로 나눈 비 $p/(1-p)$ 다. $x=4,5,6$ 에서 이 비는 $1$, $e\approx 2.72$, $e^2\approx 7.39$ 로, 한 시간마다 $e^{\beta_1}=e$ 배가 된다. 그래서 $\beta_1$ 은 "한 시간 더 공부하면 합격 대 불합격의 비가 몇 배가 되는가" 의 로그다.

계수는 자료로 정한다. $x=6$ 인 학생이 합격했으면 그 관측의 확률은 $0.88$, 불합격했으면 $0.12$ 다. 학생마다 이 확률을 곱한 값이 가장 크도록 $\beta_0,\beta_1$ 을 고른다.

# 정의

다음 함수를 **로지스틱 함수(logistic function)** 또는 시그모이드 함수(sigmoid function)라 한다.

$$
\sigma(t)=\frac{1}{1+e^{-t}}
$$

$\sigma$ 는 실수 전체를 $(0,1)$ 로 보내는 증가함수다. 직관 절의 $p$ 는 $\sigma(-4+x)$ 다.

설명변수 $x\in\mathbb R^d$ 와 계수 $\beta\in\mathbb R^d$ 에 대해 다음 모형을 **로지스틱 회귀** 라 한다. 절편은 $x$ 의 첫 성분을 $1$ 로 두어 $\beta$ 에 넣는다.

$$
P(y=1\mid x)=\sigma(x^{\top}\beta)
$$

확률 $p$ 에 대해 $p/(1-p)$ 를 **오즈(odds)**, $\log\bigl(p/(1-p)\bigr)$ 를 **로그 오즈(log odds)** 또는 로짓(logit)이라 한다. 모형은 로그 오즈가 $x^{\top}\beta$ 라는 것과 같다. 두 확률의 오즈의 비를 **오즈비(odds ratio)** 라 한다. 직관 절에서 한 시간 차이의 오즈비가 $e$ 다.

자료 $(x_i,y_i)$ $(i=1,\dots,n)$ 의 음의 로그가능도를 **로지스틱 손실(logistic loss)** 이라 한다. $p_i=\sigma(x_i^{\top}\beta)$ 라 하면 로지스틱 손실은 다음 합이다.

$$
L(\beta)=-\sum\Bigl(y_i\log p_i+(1-y_i)\log(1-p_i)\Bigr)
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 각 항은 관측 분포와 모형 분포의 교차 엔트로피(cross-entropy)이므로 교차 엔트로피 손실이라고도 한다. $\hat\beta$ 는 $L$ 을 최소로 하는 값이다.

# 성질

## 로지스틱 함수의 항등식

$\sigma(-t)=1-\sigma(t)$ 이고 $\sigma'(t)=\sigma(t)\bigl(1-\sigma(t)\bigr)$ 다. 첫째 식에서 $s_i=2y_i-1\in\lbrace -1,1\rbrace$ 로 두면 손실을 다음 합으로 적을 수 있다.

$$
L(\beta)=\sum\log\bigl(1+e^{-s_ix_i^{\top}\beta}\bigr)
$$

합은 $i=1$ 부터 $n$ 까지 걸친다.

## 기울기와 볼록성

둘째 식으로 미분하면 다음 기울기와 Hessian 이 나온다.

$$
\begin{gathered}
\nabla L(\beta)=X^{\top}(p-y)\cr
\nabla^2L(\beta)=X^{\top}WX
\end{gathered}
$$

$X$ 는 $x_i^{\top}$ 를 행으로 쌓은 행렬이고 $W=\mathrm{diag}\bigl(p_i(1-p_i)\bigr)$ 다. $W$ 의 대각 성분이 양수이므로 [Hessian 행렬](hessian.md)이 양의 준정부호이고 $L$ 은 볼록이다. 그래서 [경사하강법](gradient-descent.md)과 [Newton 법](newton-method.md)이 국소 최소에 갇히지 않는다. Newton 법의 각 단계는 일반화선형모형 문서의 반복 가중최소제곱 한 번이다.

## 결정 경계

$\sigma(t)\ge 1/2$ 은 $t\ge 0$ 과 동치다. 그래서 확률 $1/2$ 을 기준으로 분류하면 $x^{\top}\beta\ge 0$ 인 쪽을 $1$ 로 가르고, 두 부류의 경계는 초평면 $x^{\top}\beta=0$ 이다. 직관 절에서 경계는 $x=4$ 다.

## 잠재변수 표현

$\varepsilon$ 이 표준 [로지스틱 분포](logistic-distribution.md)를 따르면 그 누적분포함수가 $\sigma$ 다. 그래서 $y=1$ 을 $x^{\top}\beta+\varepsilon\gt 0$ 인 사건으로 두면 $P(y=1\mid x)=\sigma(x^{\top}\beta)$ 가 나온다. $\varepsilon$ 을 표준정규로 바꾼 모형을 프로빗 모형(probit model)이라 한다.

## 완전 분리와 정칙화

어떤 $\beta$ 가 모든 $i$ 에서 $s_ix_i^{\top}\beta\gt 0$ 을 만족하면 그 자료를 **완전 분리(complete separation)** 된 자료라 한다. 이때 $t\to\infty$ 에서 $L(t\beta)\to 0$ 이고 $L$ 은 양수이므로 최소점이 없다. 직관 절에서 $4$ 시간 미만은 모두 불합격, 초과는 모두 합격이면 $\beta_1$ 이 한없이 커진다.

$L$ 에 $\lambda\Vert\beta\Vert^2/2$ $(\lambda\gt 0)$ 를 더하면 함수가 엄격볼록이고 무한대에서 발산하므로 최소점이 하나 존재한다. 이것이 로지스틱 회귀의 [정칙화](regularization.md)다.

## 다항 로지스틱 회귀

부류가 $K$ 개이면 부류마다 계수 $\beta_k$ 를 두고 다음 확률을 쓴다.

$$
P(y=k\mid x)=\frac{e^{x^{\top}\beta_k}}{\sum e^{x^{\top}\beta_j}}
$$

분모의 합은 $j=1$ 부터 $K$ 까지 걸친다. 우변의 함수를 **softmax 함수(softmax function)** 라 하고, 이 모형을 다항 로지스틱 회귀(multinomial logistic regression)라 한다. $K=2$ 이면 $\beta=\beta_1-\beta_0$ 인 로지스틱 회귀와 같다. 반응이 [다항분포](multinomial-distribution.md)인 일반화선형모형의 정준연결이 이 모형을 준다.

## 사례 대조 표집의 불변성

$y=1$ 인 개체와 $y=0$ 인 개체를 서로 다른 비율로 뽑아도 절편을 뺀 계수의 최대가능도 추정은 그대로이고 절편만 표집 비율의 로그만큼 바뀐다[^1]. 드문 질병의 환자와 비환자를 따로 모은 사례 대조 연구(case-control study)에서도 오즈비를 추정할 수 있는 근거다.

# 활용

- 의학과 역학의 위험 요인 분석. 사례 대조 연구에서 노출 변수의 계수 $\beta_j$ 로 오즈비 $e^{\beta_j}$ 를 보고한다.
- [Bradley–Terry 모형](bradley-terry-model.md). 두 대상의 승패를 대상마다 $1$ 과 $-1$ 을 놓은 설계로 적으면 절편 없는 로지스틱 회귀다.
- 신경망의 출력층. 이진 분류 신경망은 마지막 층의 출력을 로지스틱 회귀의 $x$ 로 쓰고 로지스틱 손실로 학습하며, 다중 분류는 softmax 와 교차 엔트로피를 쓴다.
- [온라인 Newton 단계](online-newton-step.md). 로지스틱 손실은 유계인 정의역에서 지수 오목(exp-concave)이므로 온라인 로지스틱 회귀에 로그 후회 한계가 성립한다. 지수 오목의 상수가 정의역의 지름에 지수적으로 작아 한계의 상수는 크다.

[^1]: R. L. Prentice, R. Pyke, "Logistic disease incidence models and case-control studies", *Biometrika* 66 (1979), 403–411.

# 연관 문서

## 선수지식

- [일반화선형모형](generalized-linear-models.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #machine_learning #optimization
