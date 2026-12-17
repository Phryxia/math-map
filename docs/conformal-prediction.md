# 등각 예측

# 개요

**등각 예측(conformal prediction)** 은 예측 모형이 내놓은 값 하나에 참값이 들어갈 구간을 덧붙이는 방법이다. 집값을 예측하는 모형이 새 집에 $50$ 을 내놓았을 때, 실제 집값이 $50\pm 3$ 안에 드는지 $50\pm 12$ 안에 드는지는 모형의 출력만으로 알 수 없다. 등각 예측은 모형을 맞추는 데 쓰지 않은 집들에서 모형이 틀린 크기를 모아 두고, 새 집의 틀린 크기가 그 가운데 몇 번째일지를 세어 구간의 폭을 정한다.

# 직관

집값을 예측하는 모형이 이미 있다. 모형을 맞추는 데 쓰지 않은 집 아홉 채에서 실제 값과 예측값의 차이의 절댓값을 재니 작은 순서로 $1$, $2$, $2$, $3$, $4$, $5$, $6$, $8$, $12$ 였다. 새 집 한 채의 예측값이 $50$ 이다.

새 집도 아홉 채와 같은 방식으로 시장에 나온 집이면, 새 집의 오차는 열 번째 값일 뿐이다. 열 개의 값에 순위를 매길 때 어느 집이 가장 큰 값을 가질지에 특별한 이유가 없으므로, 새 집의 오차가 열 개 가운데 가장 클 확률은 $1/10$ 이다. 새 집의 오차가 아홉 값의 최댓값 $12$ 보다 크려면 열 개 가운데 가장 커야 하므로, 구간 $\lbrack 38,62\rbrack$ 가 새 집의 실제 값을 놓칠 확률은 $1/10$ 이하다.

같은 논법으로 새 집의 오차가 열 개 가운데 위에서 셋째 안에 들 확률은 $3/10$ 이하다. 아홉 값 가운데 작은 쪽에서 여덟째인 $8$ 을 폭으로 쓰면 구간 $\lbrack 42,58\rbrack$ 은 확률 $0.8$ 이상으로 실제 값을 담는다. 이 계산은 오차의 분포가 정규분포인지, 모형이 맞는지를 묻지 않는다. 쓴 것은 열 채의 집이 순서를 바꿔도 같은 분포라는 것뿐이다.

# 정의

## 비순응 점수

자료 $Z_i=(X_i,Y_i)$ 는 입력 $X_i$ 와 출력 $Y_i$ 의 쌍이다. 쌍 $(x,y)$ 가 다른 자료와 얼마나 어긋나는지를 재는 실숫값 함수 $s(x,y)$ 를 **비순응 점수(nonconformity score)** 라 한다. 예측 모형 $\hat\mu$ 가 있으면 $s(x,y)=\vert y-\hat\mu(x)\vert$ 가 기본 꼴이다. 직관 절의 아홉 오차가 이 점수다.

## 분할 등각 예측

자료를 둘로 나누어 한쪽으로 $\hat\mu$ 를 맞추고, 다른 쪽 $n$ 개로 점수 $S_1,\dots,S_n$ 을 계산한다. 나중 쪽을 보정 자료(calibration set)라 한다.

수준 $\alpha\in(0,1)$ 에 대해 $k=\lceil(n+1)(1-\alpha)\rceil$ 로 두고, $S_1,\dots,S_n$ 가운데 작은 쪽에서 $k$ 번째 값을 $\hat q$ 라 한다. $k\gt n$ 이면 $\hat q=\infty$ 다. 새 입력 $x$ 에 대한 다음 집합을 **분할 등각 예측 집합(split conformal prediction set)** 이라 한다.

$$
C(x)=\lbrace y: s(x,y)\le\hat q\rbrace
$$

$s(x,y)=\vert y-\hat\mu(x)\vert$ 이면 $C(x)=\lbrack\hat\mu(x)-\hat q,\ \hat\mu(x)+\hat q\rbrack$ 다. 직관 절은 $n=9$ 이고, $\alpha=0.1$ 이면 $k=9$, $\hat q=12$ 이며, $\alpha=0.2$ 이면 $k=8$, $\hat q=8$ 이다.

## 등각 p-값과 완전 등각 예측

자료를 나누지 않는 판에서는 후보값 $y$ 마다 새 쌍 $(x,y)$ 를 덧붙인 $n+1$ 개로 모형을 다시 맞추고 점수 $S_1^y,\dots,S_{n+1}^y$ 를 계산한다. 다음 값을 **등각 p-값(conformal p-value)** 이라 한다.

$$
p(y)=\frac{\char35{}\lbrace i\le n+1: S_i^y\ge S_{n+1}^y\rbrace}{n+1}
$$

$\lbrace y:p(y)\gt\alpha\rbrace$ 를 **완전 등각 예측 집합(full conformal prediction set)** 이라 한다. $p(y)$ 는 "새 쌍의 출력이 $y$ 다" 를 귀무가설로 둔 [순열 검정](permutation-test.md)의 p-값이고, 예측 집합은 기각되지 않은 $y$ 의 모임이다. 분할 판의 $C(x)$ 도 $\hat\mu$ 를 고정한 채 같은 p-값으로 쓴 것과 같다.

# 성질

## 포함 보장

$Z_1,\dots,Z_{n+1}$ 이 교환가능하면 분할 등각 예측 집합은 다음 부등식을 만족한다[^1].

$$
P\bigl(Y_{n+1}\in C(X_{n+1})\bigr)\ge 1-\alpha
$$

증명은 $\hat\mu$ 가 보정 자료와 새 자료를 보지 않았다는 데서 시작한다. 그래서 $S_1,\dots,S_{n+1}$ 도 교환가능하다. 그러면 $S_{n+1}$ 이 $n+1$ 개 가운데 작은 쪽에서 $k$ 번째 이내일 확률은 $k/(n+1)$ 이상이다. $S_{n+1}\le\hat q$ 는 이 사건을 포함하고, $k/(n+1)\ge 1-\alpha$ 다.

완전 판에서는 $p(Y_{n+1})\le\alpha$ 일 확률이 $\alpha$ 이하라는 순열 검정의 크기 정확성이 같은 결론을 준다.

## 보장의 상한

점수가 확률 $1$ 로 서로 다르면 포함 확률은 정확히 $k/(n+1)$ 이므로 다음 부등식이 성립한다.

$$
1-\alpha\le P\bigl(Y_{n+1}\in C(X_{n+1})\bigr)\le 1-\alpha+\frac1{n+1}
$$

직관 절의 $\alpha=0.1$ 은 $k/(n+1)=9/10$ 이어서 포함 확률이 정확히 $0.9$ 다. 보정 자료를 늘리면 구간이 필요 이상으로 넓어지는 정도가 $1/(n+1)$ 이하로 줄어든다.

## 주변 보장과 조건부 보장

위 보장은 $X_{n+1}$ 에 대해 평균 낸 주변 포함 확률이다. 비싼 집에서는 오차가 크고 싼 집에서는 작으면, 한 폭 $\hat q$ 의 구간은 비싼 집을 자주 놓치고 싼 집에서는 지나치게 넓어도 평균으로는 $1-\alpha$ 를 지킨다. 분포에 아무 가정 없이 모든 $x$ 에서 $P(Y\in C(x)\mid X=x)\ge 1-\alpha$ 를 지키는 방법은, $X$ 의 분포가 어느 한 점에도 양의 확률을 주지 않으면 평균 길이가 무한인 구간을 내놓는 것밖에 없다[^2]. 실제로는 $\vert y-\hat\mu(x)\vert$ 를 오차 크기의 추정값 $\hat\sigma(x)$ 로 나눈 점수를 써서 구간의 폭이 $x$ 에 따라 달라지게 한다.

## Jackknife+

자료를 나누면 모형을 맞추는 자료가 줄어든다. 자료 $n$ 개를 모두 쓰려면 $i$ 번째를 뺀 자료로 맞춘 모형 $\hat\mu_{-i}$ 와 한 점 뺀 잔차 $R_i=\vert Y_i-\hat\mu_{-i}(X_i)\vert$ 를 계산한다. 이것은 [Jackknife](jackknife.md)의 한 점 뺀 계산과 같은 구조다.

값들 $\hat\mu_{-i}(x)-R_i$ 의 작은 쪽에서 $\lfloor\alpha(n+1)\rfloor$ 번째 값부터 값들 $\hat\mu_{-i}(x)+R_i$ 의 작은 쪽에서 $\lceil(1-\alpha)(n+1)\rceil$ 번째 값까지의 구간을 **jackknife+ 구간** 이라 한다. 자료가 교환가능하면 이 구간의 포함 확률은 모형에 관계없이 $1-2\alpha$ 이상이다[^3]. 한 점 뺀 잔차를 $\hat\mu(x)$ 에 더하는 단순한 jackknife 구간에는 이런 보장이 없다.

# 활용

- 분위수 회귀와 결합. [분위수 회귀](quantile-regression.md)로 조건부 $\alpha/2$ 와 $1-\alpha/2$ 분위수 $\hat q_{\mathrm{lo}}(x)$, $\hat q_{\mathrm{hi}}(x)$ 를 맞추고, 점수 $\max(\hat q_{\mathrm{lo}}(x)-y,\ y-\hat q_{\mathrm{hi}}(x))$ 로 보정한다. 폭이 $x$ 에 따라 달라지면서 주변 보장이 유지된다.
- 분류의 예측 집합. 부류마다 모형이 준 확률 $\hat\pi_c(x)$ 로 점수 $1-\hat\pi_y(x)$ 를 쓰면 예측 집합은 부류 몇 개의 모임이 된다. 집합에 부류가 여럿 들어가는 입력은 모형이 헷갈리는 입력이다.
- 모형 비교와 [교차검증](cross-validation.md). 보정 자료에서 계산한 $\hat q$ 는 같은 포함 확률을 지키는 데 필요한 구간 폭이므로, 같은 $\alpha$ 에서 $\hat q$ 가 작은 모형이 더 정밀하다. 교차검증 판의 등각 예측은 자료를 $K$ 조각으로 나누어 jackknife+ 와 같은 구성을 한다.
- 공변량 이동. 새 자료의 입력 분포가 보정 자료와 다르고 두 밀도의 비 $w(x)$ 를 알면, 보정 점수에 $w(X_i)$ 를 가중치로 준 분위수를 써서 보장을 되살린다[^4].
- 이상 탐지. 새 관측값 하나의 등각 p-값이 작으면 그 관측값은 보정 자료와 교환가능하지 않다는 증거다. p-값이 귀무가설 아래 균등분포보다 작지 않으므로 여러 관측값을 검사할 때 다중검정 보정을 그대로 쓴다.

[^1]: V. Vovk, A. Gammerman, G. Shafer, *Algorithmic Learning in a Random World*, Springer (2005).

[^2]: R. Foygel Barber, E. J. Candès, A. Ramdas, R. J. Tibshirani, "The limits of distribution-free conditional predictive inference", *Information and Inference* 10 (2021), 455–482.

[^3]: R. Foygel Barber, E. J. Candès, A. Ramdas, R. J. Tibshirani, "Predictive inference with the jackknife+", *Annals of Statistics* 49 (2021), 486–507.

[^4]: R. J. Tibshirani, R. Foygel Barber, E. J. Candès, A. Ramdas, "Conformal prediction under covariate shift", *Advances in Neural Information Processing Systems* 32 (2019).

# 연관 문서

## 선수지식

- [순열 검정](permutation-test.md)

## 더 알아보기

- [Mondrian 등각 예측](mondrian-conformal-prediction.md)
- [등각 위험 통제](conformal-risk-control.md)

#statistics #machine_learning #probability
