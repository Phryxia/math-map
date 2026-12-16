# 선형 혼합모형

# 개요

**선형 혼합모형(linear mixed model)** 은 자료가 학교나 환자 같은 묶음으로 나뉠 때 묶음마다 다른 수준을 확률변수로 두는 회귀 모형이다. 여러 학교에서 학생 점수를 모으면 학교마다 평균 수준이 다르고, 학생이 두 명뿐인 학교의 평균은 우연에 크게 흔들린다. 선형 혼합모형은 학교별 수준을 하나하나 모수로 두지 않고 그 흩어짐의 크기만 추정한 뒤, 학교마다 자기 평균과 전체 평균 사이의 값을 수준의 예측값으로 준다.

# 직관

세 학교에서 학생 두 명씩의 점수를 받았다. 학교 A 는 $60, 70$, 학교 B 는 $80, 90$, 학교 C 는 $70, 80$ 이다. 학교 평균은 $65, 85, 75$ 이고 전체 평균은 $75$ 다. 학교 A 의 수준을 무엇으로 추정할지 묻는다.

학교 A 의 평균 $65$ 를 그대로 쓰면 학생 두 명의 우연이 그대로 들어간다. 학교 안에서 학생은 학교 평균에서 $\pm 5$ 씩 떨어져 있으므로, 학교 안의 흩어짐은 제곱의 합 $6\cdot 25=150$ 을 자유도 $3$ 으로 나눈 $50$ 이다. 두 명의 평균은 이 흩어짐의 절반인 $25$ 만큼의 분산을 갖는다.

학교 평균 세 개의 분산은 $(100+100+0)/2=100$ 이다. 이 가운데 $25$ 는 학생 두 명을 뽑은 우연에서 오므로, 학교 수준 자체의 흩어짐은 $100-25=75$ 다. 학교 평균이 전체 평균에서 떨어진 정도 가운데 $75/100=0.75$ 만이 학교 수준의 차이이다.

그래서 학교 A 의 수준을 전체 평균에서 $0.75$ 배만 움직인 $75+0.75\cdot(65-75)=67.5$ 로 예측한다. 학교 B 는 $82.5$, 학교 C 는 $75$ 다. 학교 수준을 확률변수로 놓고 그 분산 $75$ 와 학생의 분산 $50$ 을 추정하면 이 계산이 나온다.

# 정의

## 모형

반응 벡터 $y\in\mathbb R^n$ 에 대해 다음 모형을 **선형 혼합모형** 이라 한다.

$$
\begin{gathered}
y=X\beta+Zb+\varepsilon\cr
b\sim N(0,G)\cr
\varepsilon\sim N(0,R)
\end{gathered}
$$

$b$ 와 $\varepsilon$ 은 독립이다. $X$ 와 $Z$ 는 알려진 설계행렬이다. 모르는 상수 벡터 $\beta$ 를 **고정효과(fixed effect)**, 확률변수 $b$ 를 **임의효과(random effect)** 라 한다. 공분산행렬 $G$ 와 $R$ 을 정하는 모수를 **분산성분(variance component)** 이라 한다.

직관 절의 예는 $y_{ij}=\mu+b_i+\varepsilon_{ij}$ 이고 $i$ 는 학교, $j$ 는 학생이다. $X$ 는 모든 성분이 $1$ 인 열이고, $Z$ 는 관측 $(i,j)$ 의 행에서 $i$ 번째 성분만 $1$ 인 행렬이다. $G=\sigma_b^2 I$, $R=\sigma^2 I$ 이고 분산성분은 $\sigma_b^2$ 와 $\sigma^2$ 다. 이 꼴을 임의절편 모형(random intercept model)이라 한다.

## 주변 분포

$b$ 를 적분해 없애면 $y$ 는 다음 분포를 따른다.

$$
\begin{gathered}
y\sim N(X\beta,\thinspace V)\cr
V=ZGZ^{\top}+R
\end{gathered}
$$

임의절편 모형에서 같은 학교의 두 학생은 공분산이 $\sigma_b^2$ 이고 분산이 $\sigma_b^2+\sigma^2$ 다. 그 비 $\sigma_b^2/(\sigma_b^2+\sigma^2)$ 를 **급내 상관계수(intraclass correlation coefficient)** 라 한다. 직관 절에서는 $75/125=0.6$ 이다.

## 예측값

분산성분이 주어졌을 때 $\beta$ 의 추정량과 $b$ 의 예측값을 다음처럼 둔다.

$$
\begin{gathered}
\hat\beta=(X^{\top}V^{-1}X)^{-1}X^{\top}V^{-1}y\cr
\hat b=GZ^{\top}V^{-1}(y-X\hat\beta)
\end{gathered}
$$

$\hat\beta$ 는 일반화 최소제곱 추정량이다. $\hat b$ 를 **최량 선형 불편 예측량(best linear unbiased predictor, BLUP)** 이라 한다. 학교마다 학생 수가 $n$ 으로 같은 임의절편 모형에서는 $\hat b_i$ 가 다음 값이다.

$$
\hat b_i=\frac{\sigma_b^2}{\sigma_b^2+\sigma^2/n}\bigl(\bar y_i-\bar y\bigr)
$$

직관 절의 $0.75=75/(75+50/2)$ 가 이 비율이다.

# 성질

## Henderson 의 혼합모형 방정식

$\hat\beta$ 와 $\hat b$ 는 다음 연립방정식의 해다[^1].

$$
\begin{pmatrix}X^{\top}R^{-1}X & X^{\top}R^{-1}Z\cr Z^{\top}R^{-1}X & Z^{\top}R^{-1}Z+G^{-1}\end{pmatrix}\begin{pmatrix}\beta\cr b\end{pmatrix}=\begin{pmatrix}X^{\top}R^{-1}y\cr Z^{\top}R^{-1}y\end{pmatrix}
$$

이 방정식은 다음 함수를 $\beta$ 와 $b$ 에 대해 최소화하는 조건이다.

$$
(y-X\beta-Zb)^{\top}R^{-1}(y-X\beta-Zb)+b^{\top}G^{-1}b
$$

둘째 항은 $b$ 의 크기에 주는 벌점이다. $R=\sigma^2 I$, $G=\sigma_b^2 I$ 이면 $b$ 에 계수 $\sigma^2/\sigma_b^2$ 의 능형 벌점을 준 [정칙화](regularization.md)와 같다. 방정식의 크기는 $V$ 의 크기 $n$ 이 아니라 고정효과와 임의효과의 개수의 합이어서, $n$ 이 클 때 $V^{-1}$ 을 직접 구하지 않고 풀 수 있다.

## 사후평균과 축소

$(b,y)$ 는 결합 정규분포를 따르고 $\mathrm{Cov}(b,y)=GZ^{\top}$ 이므로 [정규분포](normal-distribution.md)의 조건부 평균 공식에서 다음 등식이 나온다.

$$
\mathbb E\lbrack b\mid y\rbrack=GZ^{\top}V^{-1}(y-X\beta)
$$

BLUP 는 이 식의 $\beta$ 에 $\hat\beta$ 를 넣은 것이다. 사전분포 $N(0,G)$ 의 분산을 자료에서 추정해 쓰므로 [경험 Bayes](empirical-bayes.md)의 사후평균이고, 각 학교의 평균을 전체 평균 쪽으로 줄인다. 학생 수가 적거나 $\sigma_b^2$ 가 작은 학교일수록 많이 줄어든다.

## 최량 선형 불편 예측

$y$ 의 일차식 $a^{\top}y$ 가운데 $\mathbb E\lbrack a^{\top}y-c^{\top}b\rbrack=0$ 을 모든 $\beta$ 에서 만족하는 것들 중에서, $\mathbb E\lbrack(a^{\top}y-c^{\top}b)^2\rbrack$ 을 가장 작게 하는 것이 $c^{\top}\hat b$ 다[^1]. 정규성을 쓰지 않고 $G$ 와 $R$ 의 값만 쓰는 결과다. [선형회귀](linear-regression.md)의 Gauss–Markov 정리(Gauss–Markov theorem)를 임의효과의 예측으로 넓힌 꼴이다.

## 분산성분의 제한 최대가능도

분산성분은 주변 분포 $N(X\beta,V)$ 의 가능도로 추정한다. $\beta$ 와 함께 최대가능도로 추정하면 $\beta$ 를 추정하느라 쓴 자유도를 빼지 않아 분산을 작게 잡는다. 고정효과가 $p$ 개인 선형회귀에서 최대가능도 분산 추정량은 잔차제곱합을 $n$ 으로 나누지만 불편 추정량은 $n-p$ 로 나누는 것과 같은 차이다.

$K^{\top}X=0$ 인 행렬 $K$ 로 $y$ 를 $K^{\top}y\sim N(0,K^{\top}VK)$ 로 옮기면 $\beta$ 가 사라진다. 이 분포의 가능도를 최대화하는 추정을 **제한 최대가능도(restricted maximum likelihood, REML)** 라 한다[^2]. 학교마다 학생 수가 같은 임의절편 모형에서는 추정값이 음이 아닌 한 [분산분석](analysis-of-variance.md)의 평균제곱으로 만든 직관 절의 추정값 $\hat\sigma^2=50$, $\hat\sigma_b^2=75$ 와 같다.

## 주변 계수와 조건부 계수

항등 연결의 선형 혼합모형에서는 $\mathbb E\lbrack y\rbrack=X\beta$ 이므로 고정효과 $\beta$ 가 주변 평균의 계수이기도 하다. 같은 자료에 교환가능 작업 상관을 둔 [일반화 추정방정식](generalized-estimating-equations.md)과 계수의 뜻이 같다. 로짓 연결처럼 연결함수가 비선형이면 임의효과를 적분할 때 계수가 바뀌므로 두 모형의 계수가 다르다.

# 활용

- 다수준 모형(multilevel model). 교육 자료의 학생, 학급, 학교처럼 묶음이 겹으로 있을 때 층마다 임의효과를 둔다.
- 경시 자료. 환자마다 절편과 기울기를 임의효과로 두어 시간에 따른 변화를 환자별로 예측하고, 고정효과로 집단 평균의 변화를 추정한다[^3].
- 동물 육종. Henderson 은 젖소 수컷의 유전적 가치를 임의효과로 두고 BLUP 로 순위를 매겼다. 혈통 관계로 정한 $G$ 를 써서 딸이 적은 개체도 친척의 자료로 예측한다[^1].
- 소지역 추정(small area estimation). 표본이 작은 지역의 평균을 직접 추정값과 회귀 예측값의 가중평균으로 구하는 것이 임의절편 모형의 BLUP 다.
- 평활 스플라인. 벌점을 준 스플라인 계수를 임의효과로 놓으면 평활 모수가 분산성분의 비가 되고, REML 로 평활 정도를 고른다[^4].

[^1]: C. R. Henderson, "Best linear unbiased estimation and prediction under a selection model", *Biometrics* 31 (1975), 423–447.

[^2]: H. D. Patterson, R. Thompson, "Recovery of inter-block information when block sizes are unequal", *Biometrika* 58 (1971), 545–554.

[^3]: N. M. Laird, J. H. Ware, "Random-effects models for longitudinal data", *Biometrics* 38 (1982), 963–974.

[^4]: G. K. Robinson, "That BLUP is a good thing: the estimation of random effects", *Statistical Science* 6 (1991), 15–51.

# 연관 문서

## 선수지식

- [선형회귀](linear-regression.md)
- [경험 Bayes](empirical-bayes.md)

## 더 알아보기

- [일반화 선형 혼합모형](generalized-linear-mixed-models.md)

#statistics #probability #linear_algebra
