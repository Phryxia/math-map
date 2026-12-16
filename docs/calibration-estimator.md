# 교정 추정량

# 개요

**교정 추정량(calibration estimator)** 은 표본의 가중치를 조금씩 고쳐, 가중치를 곱해 더한 보조 변수의 합계가 이미 아는 모집단 합계와 같아지게 한 뒤 그 가중치로 관심 변수의 합계를 내는 방법이다. 가구 조사에서 성별과 연령대별 인구는 인구조사로 알지만, 표본에 젊은 남성이 적게 들면 표본 가중치로 더한 젊은 남성 수가 인구조사의 수보다 작게 나온다. 교정 추정량은 표본이 인구조사의 수를 그대로 다시 내도록 가중치를 맞추고, 같은 가중치로 소득이나 지출의 합계를 더한다.

# 직관

[비 추정량](ratio-estimator.md)의 마을을 다시 쓴다. 농가 다섯의 경작 면적은 $2$, $3$, $4$, $5$, $6$ 이고 합계 $20$ 은 등록부에 있다. 두 농가를 단순무작위로 뽑았더니 면적 $2$ 와 $3$ 인 농가가 뽑혔고, 수확량은 $4$ 와 $7$ 이다.

농가마다 뽑힐 확률이 $2/5$ 이므로 뽑힌 농가 하나는 농가 $2.5$ 개를 대신한다. 이 가중치로 수확량을 더하면 $2.5\times(4+7)=27.5$ 다. 같은 가중치로 면적을 더하면 $2.5\times(2+3)=12.5$ 인데, 등록부의 합계는 $20$ 이다.

이 가중치는 면적을 $7.5$ 만큼 적게 내고, 면적과 함께 늘어나는 수확량도 적게 낸다. 그래서 면적의 합계가 $20$ 이 되도록 가중치를 고친다. 두 가중치를 같은 비율로 키우면 $2.5\times 20/12.5=4$ 이고, 수확량의 합계는 $4\times 11=44$ 로 비 추정량과 같다.

가중치를 고치는 방법은 이것 하나가 아니다. 두 가중치 $w_1$, $w_2$ 가 $2w_1+3w_2=20$ 을 만족하면서 $(w_1-2.5)^2+(w_2-2.5)^2$ 이 가장 작게 되도록 고르면 $w_1\approx 3.65$, $w_2\approx 4.23$ 이고, 수확량의 합계는 $44.23$ 이다. 가중치가 $2.5$ 에서 움직인 정도를 무엇으로 재느냐에 따라 고친 가중치가 달라진다.

# 정의

## 설계 가중치와 교정 방정식

유한 모집단 $U$ 의 개체 $k$ 마다 관심 변수 $y_k$ 와 보조 변수의 벡터 $x_k\in\mathbb R^p$ 가 있고, $x_k$ 를 $U$ 전체에서 더한 모집단 합계 $t_x$ 를 안다. 포함확률이 $\pi_k$ 인 설계로 표본 $S$ 를 뽑을 때 $d_k=1/\pi_k$ 를 **설계 가중치(design weight)** 라 한다. [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)은 다음 합이다.

$$
\hat t_y=\sum d_ky_k
$$

합은 표본 $S$ 의 모든 $k$ 에 걸친다. 보조 변수에서도 같은 식으로 $\hat t_x$ 를 정한다.

표본의 가중치 $w_k$ 가 다음 등식을 만족하면 **교정 방정식(calibration equation)** 을 만족한다고 한다.

$$
\sum w_kx_k=t_x
$$

합은 표본 $S$ 의 모든 $k$ 에 걸친다. 직관 절은 $p=1$, $x_k$ 가 면적, $t_x=20$, $d_k=2.5$ 다. 설계 가중치는 면적 합계를 $12.5$ 로 내므로 교정 방정식을 만족하지 않고, $w_1=w_2=4$ 와 $w_1\approx 3.65$, $w_2\approx 4.23$ 은 만족한다.

## 거리와 교정 추정량

$G_k(w,d)$ 는 $w=d$ 에서 $0$ 이고 $w$ 에 대해 순볼록한 함수다. 교정 방정식을 만족하는 가중치 가운데 다음 합을 가장 작게 하는 $w_k$ 를 **교정 가중치(calibration weight)** 라 한다.

$$
\sum G_k(w_k,d_k)
$$

합은 표본 $S$ 의 모든 $k$ 에 걸친다. 교정 가중치로 $y_k$ 를 더한 $\hat t_{\mathrm{cal}}$ 을 교정 추정량이라 한다.

가장 많이 쓰는 것은 개체마다 양수 $q_k$ 를 정한 다음 **카이제곱 거리(chi-square distance)** 다.

$$
G_k(w,d)=\frac{(w-d)^2}{2q_kd}
$$

직관 절의 두 가중치는 이 거리에서 나온다. $q_k=1$ 이면 $(w_1-2.5)^2+(w_2-2.5)^2$ 을 줄이는 것과 같아 $3.65$, $4.23$ 이 나오고, $q_k=1/x_k$ 이면 두 가중치가 같은 비율로 커져 $4$, $4$ 가 나온다.

# 성질

## 카이제곱 거리의 해

$T$ 가 가역이면 카이제곱 거리의 교정 가중치는 다음 식이다[^1].

$$
\begin{gathered}
w_k=d_k\bigl(1+q_kx_k^\top\lambda\bigr) \cr
\lambda=T^{-1}(t_x-\hat t_x) \cr
T=\sum d_kq_kx_kx_k^\top
\end{gathered}
$$

합은 표본 $S$ 의 모든 $k$ 에 걸친다. 증명에는 [Lagrange 승수법](lagrange-multipliers.md)을 쓴다. 목적함수에서 $\lambda^\top$ 와 교정 방정식 양변의 차를 곱한 항을 빼고 $w_k$ 로 미분하면 $(w_k-d_k)/(q_kd_k)=x_k^\top\lambda$ 다. 이것을 교정 방정식에 넣으면 $\hat t_x+T\lambda=t_x$ 가 나온다.

직관 절에서 $q_k=1$ 이면 $T=2.5\times(2^2+3^2)=32.5$, $\lambda=7.5/32.5\approx 0.231$ 이고 $w_1=2.5\times(1+2\times 0.231)\approx 3.65$ 다. $q_k=1/x_k$ 이면 $q_kx_k=1$ 이므로 모든 $k$ 에서 $w_k=d_k(1+\lambda)$ 이다.

## 일반화 회귀 추정량

카이제곱 거리의 교정 추정량은 다음 식으로 쓸 수 있다.

$$
\begin{gathered}
\hat t_{\mathrm{cal}}=\hat t_y+(t_x-\hat t_x)^\top\hat B \cr
\hat B=T^{-1}\sum d_kq_kx_ky_k
\end{gathered}
$$

합은 표본 $S$ 의 모든 $k$ 에 걸친다. $\hat B$ 는 표본에서 가중치 $d_kq_k$ 로 $y_k$ 를 $x_k$ 에 맞춘 [선형회귀](linear-regression.md)의 가중 최소제곱 계수다. 이 꼴을 **일반화 회귀 추정량(generalized regression estimator, GREG)** 이라 한다.

Horvitz–Thompson 추정량이 보조 변수의 합계를 $t_x-\hat t_x$ 만큼 틀리게 내면, GREG 는 그 차이에 회귀 계수를 곱해 $\hat t_y$ 를 고친다. 직관 절에서 $q_k=1$ 이면 $\hat B=2.5\times 29/32.5=29/13$ 이고 $27.5+7.5\times 29/13\approx 44.23$ 이다.

## 보조 변수와 알려진 추정량

보조 변수와 $q_k$ 를 고르면 표집론의 여러 추정량이 교정 추정량으로 나온다.

| 보조 변수 | 거리의 가중 | 교정 추정량 |
| --- | --- | --- |
| $x_k$ 하나 | $q_k=1/x_k$ | 비 추정량 $t_x\hat t_y/\hat t_x$ |
| 상수 $1$ 과 $x_k$ | $q_k=1$ | 회귀 추정량 |
| 층마다 소속이면 $1$, 아니면 $0$ 인 벡터 | $q_k=1$ | 사후층화 추정량 |
| 상수 $1$ | $q_k=1$ | Hájek 추정량 $N\hat t_y/\hat N$ |

$\hat N$ 은 설계 가중치를 표본 전체에서 더한 값이고, $\hat N_h$ 는 층 $h$ 에 든 개체만 더한 합이다. 셋째 줄은 [층화 표집](stratified-sampling.md)의 사후층화(post-stratification)다. $T$ 가 대각행렬이 되어 층 $h$ 의 개체마다 $w_k=d_kN_h/\hat N_h$ 이고, 층마다 표본 가중치의 합이 층의 크기 $N_h$ 와 같아진다.

## 정확성

모든 $k\in U$ 에서 $y_k=x_k^\top\beta$ 이면 교정 추정량은 어느 표본에서나 $t_y$ 와 같다. 교정 방정식에 따라 $w_ky_k$ 를 표본 전체에서 더한 값은 $t_x^\top\beta=t_y$ 이고, 이 계산은 거리를 고르는 방법과 무관하다. 직관 절에서 수확량이 면적의 정확히 두 배이면 어느 교정 가중치로도 $40$ 이 나온다.

## 점근 동치

$w=d$ 근처에서 $G_k$ 의 이차 근사가 카이제곱 거리와 같으면, 곧 $G_k$ 를 $w$ 로 두 번 미분한 값이 $w=d$ 에서 $1/(q_kd)$ 이면, 그 교정 추정량은 GREG 와 점근적으로 같다[^1]. 정칙 조건 아래에서 두 추정량의 차이를 $N$ 으로 나눈 값은 $1/n$ 차수이고, 추정량 자신의 표준오차를 $N$ 으로 나눈 값은 $1/\sqrt n$ 차수다.

그래서 교정 추정량의 분산은 회귀 잔차 $E_k=y_k-x_k^\top B$ 의 Horvitz–Thompson 추정량의 분산으로 근사한다. $B$ 는 $\hat B$ 의 합을 모집단 전체로 바꾼 계수다. 단순무작위표집이면 $S_E^2$ 를 $E_k$ 의 모집단 분산이라 할 때 다음 근사가 나온다.

$$
\mathrm{Var}(\hat t_{\mathrm{cal}})\approx N^2\Bigl(1-\frac nN\Bigr)\frac{S_E^2}{n}
$$

비 추정량의 선형화 분산은 $q_k=1/x_k$ 인 경우다. 보조 변수가 관심 변수를 잘 설명할수록 $S_E^2$ 가 작아진다.

## 음수 가중치와 raking

카이제곱 거리의 가중치는 음수일 수 있다. 직관 절의 표본을 농가 수 $5$ 와 면적 $20$ 두 합계에 맞추면 $w_1+w_2=5$, $2w_1+3w_2=20$ 에서 $w_1=-5$, $w_2=10$ 이다. 첫 농가가 농가 $-5$ 개를 대신한다는 뜻이 되고, 수확량 합계는 $-20+70=50$ 이다.

이를 막는 거리가 다음 raking 거리다.

$$
G_k(w,d)=\frac{1}{q_k}\Bigl(w\ln\frac wd-w+d\Bigr)
$$

이 거리의 교정 가중치는 $w_k=d_k\exp(q_kx_k^\top\lambda)$ 이므로 언제나 양수이고, $w=d$ 에서 두 번 미분한 값이 $1/(q_kd)$ 라 GREG 와 점근적으로 같다. 대신 해가 없을 수 있다. 위의 표본에서 양의 가중치로 낸 면적의 가중 평균은 $2$ 와 $3$ 사이에만 오는데, 등록부의 평균 면적은 $4$ 다.

보조 변수가 성별과 연령대처럼 두 범주 변수의 소속 표시이면, raking 가중치는 한 변수의 주변 합계에 맞게 가중치를 비례로 늘리고 다음 변수의 주변 합계에 맞게 다시 늘리는 반복으로 구한다. 이 반복을 반복 비례 맞춤(iterative proportional fitting)이라 하고, W. E. Deming 과 F. F. Stephan 이 인구조사 표에 처음 썼다[^2]. 행렬의 행 합과 열 합을 번갈아 맞추는 [Sinkhorn 알고리즘](sinkhorn.md)과 같은 계산이다.

# 활용

- 공식 통계. 국가 통계 기관의 가구 조사와 사업체 조사는 인구조사나 등록부의 합계에 맞춰 가중치를 교정한다. 프랑스 통계청 INSEE(Institut national de la statistique et des études économiques)의 CALMAR(calage sur marges)와 캐나다 통계청의 GES(Generalized Estimation System)가 이 계산을 하는 프로그램이다.
- 무응답 보정. 응답한 개체만으로 교정 방정식을 맞추면, 응답 확률이 보조 변수로 설명되는 만큼 무응답에서 생긴 치우침이 줄어든다.
- 조사 사이의 일관성. 같은 보조 변수 합계에 맞춘 여러 조사의 추정값은 그 보조 변수에서 서로 같은 값을 낸다.
- 관찰 연구의 공변량 균형. J. Hainmueller 의 entropy balancing 은 대조 집단의 가중치를 처리 집단의 공변량 평균에 맞추는 raking 거리의 교정이다[^3]. [성향 점수](propensity-score.md)를 추정해 가중치를 만드는 대신 공변량의 균형을 교정 방정식으로 직접 맞춘다.

[^1]: J.-C. Deville, C.-E. Särndal, "Calibration estimators in survey sampling", *Journal of the American Statistical Association* 87 (1992), 376–382.

[^2]: W. E. Deming, F. F. Stephan, "On a least squares adjustment of a sampled frequency table when the expected marginal totals are known", *Annals of Mathematical Statistics* 11 (1940), 427–444.

[^3]: J. Hainmueller, "Entropy balancing for causal effects: a multivariate reweighting method to produce balanced samples in observational studies", *Political Analysis* 20 (2012), 25–46.

# 연관 문서

## 선수지식

- [비 추정량](ratio-estimator.md)
- [Lagrange 승수법](lagrange-multipliers.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #optimization
