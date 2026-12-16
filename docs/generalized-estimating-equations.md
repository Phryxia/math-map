# 일반화 추정방정식

# 개요

**일반화 추정방정식(generalized estimating equations, GEE)** 은 한 대상을 여러 번 잰 자료에서, 같은 대상의 관측끼리 얼마나 닮았는지 모르는 채로 회귀 계수와 그 표준오차를 구하는 방법이다. 아이들의 천식 발작 여부를 네 해 동안 해마다 기록하고 어머니의 흡연이 발작 확률을 얼마나 바꾸는지 물으면, 같은 아이의 네 기록은 서로 닮아 있어 관측을 독립으로 놓은 표준오차가 틀린다. 일반화 추정방정식은 관측끼리의 상관을 가정한 작업 행렬로 계수를 구하고, 그 가정이 틀려도 맞는 표준오차를 대상마다 더한 잔차로 계산한다.

# 직관

세 아이의 키 증가량을 두 해씩 재어 $(1,1)$, $(4,6)$, $(7,5)$ 를 얻었다. 평균 증가량 $\mu$ 를 여섯 값의 평균으로 추정하면 $\hat\mu=24/6=4$ 다.

여섯 값을 독립으로 놓고 표준오차를 구한다. 평균에서 떨어진 정도는 $-3,-3,0,2,3,1$ 이고 제곱의 합이 $32$ 이므로 분산 추정값이 $32/5=6.4$ 다. 평균의 분산은 $6.4/6\approx 1.07$ 이고 표준오차는 $1.03$ 이다.

같은 아이의 두 값은 함께 크거나 함께 작다. 첫째 아이는 두 값이 모두 평균보다 $3$ 작고, 셋째 아이는 두 값이 모두 평균보다 크다. 독립을 가정한 계산은 이런 같은 방향의 치우침이 서로 상쇄된다고 보아 평균의 분산을 작게 잡는다.

관측끼리는 닮았어도 아이끼리는 독립이니, 아이 하나를 한 단위로 놓는다. $\hat\mu$ 는 여섯 값의 합을 $6$ 으로 나눈 것이고, 합은 아이마다의 합 세 개를 더한 것이다. 아이마다 떨어진 정도를 더하면 $-6, 2, 4$ 이고, 그 제곱 $36, 4, 16$ 을 아이마다의 합의 분산 추정값으로 쓴다.

평균의 분산은 $(36+4+16)/36\approx 1.56$ 이고 표준오차는 $1.25$ 로 독립 가정의 값보다 크다. 이 계산에는 두 해의 상관이 얼마인지가 들어가지 않는다.

# 정의

## 주변 평균 모형

대상 $i=1,\dots,m$ 에서 $n_i$ 번 잰 반응을 $y_i=(y_{i1},\dots,y_{in_i})^{\top}$ 라 하자. 대상끼리는 독립이고, 각 관측의 평균과 분산만 다음처럼 가정한다.

$$
\begin{gathered}
g(\mu_{ij})=x_{ij}^{\top}\beta\cr
\mathrm{Var}(y_{ij})=\phi\thinspace V(\mu_{ij})
\end{gathered}
$$

$g$ 는 [일반화선형모형](generalized-linear-models.md)의 연결함수이고, $V$ 와 $\phi$ 는 [준가능도](quasi-likelihood.md)의 분산함수와 산포모수다. 같은 대상 안의 관측 사이의 상관은 모형에 넣지 않는다. 이 $\beta$ 는 설명변수가 같은 대상 전체의 평균 반응을 설명하는 계수여서 **주변 모형(marginal model)** 의 계수라 한다. 직관 절의 예는 $g$ 가 항등함수, $x_{ij}=1$, $V\equiv 1$ 이고 $\beta=\mu$ 인 경우다.

## 작업 상관행렬

$n_i\times n_i$ 상관행렬 $R(\alpha)$ 를 고르고 다음 행렬을 **작업 공분산행렬(working covariance matrix)** 이라 한다.

$$
\begin{gathered}
V_i=\phi\thinspace A_i^{1/2}R(\alpha)A_i^{1/2}\cr
A_i=\mathrm{diag}\bigl(V(\mu_{i1}),\dots,V(\mu_{in_i})\bigr)
\end{gathered}
$$

$R(\alpha)$ 를 **작업 상관행렬(working correlation matrix)** 이라 한다. 실제 상관과 같을 필요는 없다. 흔히 쓰는 꼴은 셋이다.

- 독립(independence). $R=I$.
- 교환가능(exchangeable). 대각 밖의 성분이 모두 $\alpha$ 다. 같은 아이의 어느 두 해도 같은 정도로 닮았다고 보는 꼴이다.
- 1차 자기회귀(first-order autoregressive). $(j,k)$ 성분이 $\alpha^{\lvert j-k\rvert}$ 다. 시점이 멀수록 덜 닮는다고 보는 꼴이다.

## 추정방정식

$D_i=\partial\mu_i/\partial\beta^{\top}$ 를 $n_i\times p$ 행렬이라 하자. 다음 방정식의 해 $\hat\beta$ 를 **일반화 추정방정식 추정량** 이라 한다.

$$
\sum D_i^{\top}V_i^{-1}\bigl(y_i-\mu_i(\beta)\bigr)=0
$$

합은 $i=1$ 부터 $m$ 까지 걸친다. $n_i=1$ 이면 준가능도의 준점수 방정식과 같다. 직관 절에서 작업 상관을 독립으로 두면 $D_i=(1,1)^{\top}$, $V_i=\phi I$ 이고, 방정식은 여섯 값 모두에서 $y_{ij}-\mu$ 를 더해 $0$ 으로 두는 식이어서 해가 여섯 값의 평균 $4$ 다.

## 샌드위치 분산

다음 두 행렬을 둔다.

$$
\begin{gathered}
B=\sum D_i^{\top}V_i^{-1}D_i\cr
M=\sum D_i^{\top}V_i^{-1}(y_i-\hat\mu_i)(y_i-\hat\mu_i)^{\top}V_i^{-1}D_i
\end{gathered}
$$

두 합은 $i=1$ 부터 $m$ 까지 걸친다. $B^{-1}MB^{-1}$ 을 $\hat\beta$ 의 **강건 분산 추정량(robust variance estimator)** 또는 샌드위치 분산이라 하고, $B^{-1}$ 을 모형 기반 분산이라 한다. 직관 절에서 $\phi=1$ 로 두면 $B=6$ 이고, $M$ 은 아이마다 잔차를 더한 값의 제곱을 더한 $56$ 이다. 샌드위치 분산은 $56/36\approx 1.56$ 이다.

## 상관 모수의 추정

$\phi$ 와 $\alpha$ 는 Pearson 잔차 $r_{ij}=(y_{ij}-\hat\mu_{ij})/\sqrt{V(\hat\mu_{ij})}$ 의 적률로 추정한다. $n_i$ 를 모두 더한 관측 수를 $N$ 이라 하면, $\hat\phi$ 는 모든 $r_{ij}^2$ 의 합을 $N-p$ 로 나눈 값이다. 교환가능 상관에서는 한 대상 안의 서로 다른 두 잔차의 곱을 평균한 값을 $\hat\phi$ 로 나누어 $\hat\alpha$ 로 쓴다. 추정 절차는 $\hat\beta$ 와 $(\hat\phi,\hat\alpha)$ 를 번갈아 갱신한다.

# 성질

## 작업 상관과 무관한 일치성

평균 모형 $g(\mu_{ij})=x_{ij}^{\top}\beta$ 가 맞으면 $\mathbb E\lbrack y_i-\mu_i(\beta)\rbrack=0$ 이므로 추정방정식의 각 항은 어떤 $V_i$ 에서도 기댓값이 $0$ 이다. 그래서 $\alpha$ 와 $\phi$ 의 추정량이 정칙 조건을 만족하면 $m\to\infty$ 에서 $\hat\beta$ 는 $\beta$ 로 수렴하고, 작업 상관이 틀려도 이 결론은 바뀌지 않는다[^1]. 반응의 분산 모형이나 상관 구조가 틀리면 바뀌는 것은 추정량의 분산이다.

## 샌드위치 분산의 일치성

같은 조건에서 $\sqrt m(\hat\beta-\beta)$ 는 정규분포로 수렴하고, 그 분산을 $m$ 으로 나눈 것을 $B^{-1}MB^{-1}$ 이 일치적으로 추정한다[^1]. 증명은 [M-추정량](m-estimators.md)의 점근정규성과 같다. 추정방정식을 $\beta$ 에서 Taylor 전개하면 기울기의 기댓값이 $-B$ 이고, 대상끼리 독립이므로 [중심극한정리](central-limit-theorem.md)를 대상 단위의 합에 쓰면 방정식 값의 분산이 다음 합이다.

$$
\sum D_i^{\top}V_i^{-1}\mathrm{Cov}(y_i)V_i^{-1}D_i
$$

합은 $i=1$ 부터 $m$ 까지 걸친다. $M$ 은 $\mathrm{Cov}(y_i)$ 를 대상 하나의 잔차 외적으로 바꾼 것이다.

## 작업 상관이 맞을 때의 효율

$V_i$ 가 참 공분산 $\mathrm{Cov}(y_i)$ 와 같으면 $M$ 의 기댓값이 $B$ 이고 샌드위치 분산이 $B^{-1}$ 로 줄어든다. 이때 $\hat\beta$ 는 $y_i-\mu_i$ 의 일차결합으로 된 추정방정식 가운데 점근분산이 가장 작은 것이다. 작업 상관이 틀리면 추정량은 여전히 일치적이지만 분산이 커진다. 시점마다 설명변수가 바뀌는 자료에서 독립 작업 상관을 쓰면 이 손실이 크다[^1].

## 주변 계수와 대상별 계수

로그 연결이나 로짓 연결에서 주변 모형의 $\beta$ 는 대상마다 다른 절편 $b_i$ 를 넣은 다음 모형의 $\beta^{\ast}$ 와 다르다.

$$
g(\mathbb E\lbrack y_{ij}\mid b_i\rbrack)=x_{ij}^{\top}\beta^{\ast}+b_i
$$

로짓 연결에서는 $b_i$ 의 분산이 클수록 $\lvert\beta\rvert$ 가 $\lvert\beta^{\ast}\rvert$ 보다 작다[^3]. 일반화 추정방정식의 계수는 "흡연하는 어머니를 둔 아이 전체의 발작 확률" 을 비교하고, 대상별 모형의 계수는 "같은 아이에서 흡연 여부만 바꾼 발작 확률" 을 비교한다.

## 결측과 대상 수

일치성은 대상 수 $m$ 이 커질 때의 결과다. 대상이 수십 개 이하이면 샌드위치 분산이 실제 분산보다 작게 나오는 경향이 있다. 관측이 빠질 확률이 반응과 설명변수에 의존하지 않는 완전 무작위 결측(missing completely at random)이면 빠진 관측을 뺀 $n_i$ 로 그대로 쓸 수 있다. 결측이 관측된 반응에 의존하면 추정방정식의 기댓값이 $0$ 이 아니게 되어 일치성이 깨진다.

# 활용

- 역학의 경시 연구(longitudinal study). 개요의 천식 기록처럼 해마다 잰 이진 반응에 [로지스틱 회귀](logistic-regression.md)의 연결을 쓰고, 교환가능 작업 상관과 샌드위치 표준오차로 노출 변수의 오즈비를 보고한다[^2].
- 군집 무작위 시험(cluster randomized trial). 학교나 병원 단위로 처치를 배정하면 같은 군집의 개인이 닮으므로, 군집을 대상 $i$ 로 놓고 처치 효과의 [신뢰구간](confidence-intervals.md)을 샌드위치 분산으로 구한다.
- 계량경제학의 군집 강건 표준오차. [선형회귀](linear-regression.md)의 최소제곱 추정에 같은 샌드위치 분산을 쓰는 것은 항등 연결과 독립 작업 상관을 둔 일반화 추정방정식이다.

[^1]: K.-Y. Liang, S. L. Zeger, "Longitudinal data analysis using generalized linear models", *Biometrika* 73 (1986), 13–22.

[^2]: S. L. Zeger, K.-Y. Liang, "Longitudinal data analysis for discrete and continuous outcomes", *Biometrics* 42 (1986), 121–130.

[^3]: S. L. Zeger, K.-Y. Liang, P. S. Albert, "Models for longitudinal data: a generalized estimating equation approach", *Biometrics* 44 (1988), 1049–1060.

# 연관 문서

## 선수지식

- [준가능도](quasi-likelihood.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
