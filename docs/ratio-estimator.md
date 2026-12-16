# 비 추정량

# 개요

**비 추정량(ratio estimator)** 은 표본에서 관심 변수와 함께 잰 보조 변수의 모집단 합계를 알 때, 표본에서 본 두 변수의 비에 그 합계를 곱해 관심 변수의 합계를 어림하는 방법이다. 농가의 경작 면적은 등록부에서 모두 알고 수확량은 조사해야 알 때, 넓은 농가만 표본에 들면 수확량 합계를 크게 어림하고 좁은 농가만 들면 작게 어림한다. 비 추정량은 표본 농가의 면적당 수확량을 등록부의 전체 면적에 곱하므로, 표본이 넓은 쪽이나 좁은 쪽으로 치우친 만큼을 스스로 바로잡는다.

# 직관

마을에 농가가 다섯 있고 경작 면적은 $2$, $3$, $4$, $5$, $6$ 으로 합계가 $20$ 이다. 수확량은 차례로 $4$, $7$, $8$, $11$, $13$ 이고 합계 $43$ 을 두 농가만 조사해서 어림한다.

[Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)대로 두 농가의 평균 수확량에 $5$ 를 곱하면 추정값의 평균은 $43$ 이다. 그러나 가장 좁은 두 농가가 뽑히면 $27.5$, 가장 넓은 두 농가가 뽑히면 $60$ 이다. 두 농가를 고르는 열 가지 방법에서 $43$ 에서 떨어진 거리 제곱의 평균은 $92.25$ 다.

추정값이 크게 갈린 것은 뽑힌 농가의 면적이 마을 평균과 달라서다. 가장 좁은 두 농가는 면적 합이 $5$ 이고 수확량 합이 $11$ 이므로 면적 $1$ 당 수확량은 $2.2$ 다. 마을 전체 면적 $20$ 을 알고 있으니 $20\times 2.2=44$ 로 어림한다. 가장 넓은 두 농가에서는 $20\times 24/11\approx 43.6$ 이다.

열 가지 방법 모두에서 이렇게 계산하면 추정값은 $40$ 에서 $45$ 사이이고, 거리 제곱의 평균은 $1.84$ 로 줄어든다. 수확량이 면적에 거의 비례하므로 면적당 수확량은 어느 농가를 뽑아도 비슷하고, 흔들림은 그 비가 농가마다 다른 만큼만 남는다.

# 정의

## 비와 비 추정량

유한 모집단 $U$ 의 개체 $k$ 마다 관심 변수 $y_k$ 와 보조 변수 $x_k\ge 0$ 이 있다. 모든 개체의 $x_k$ 를 더한 보조 변수의 합계 $t_x\gt 0$ 은 알고, 관심 변수의 합계 $t_y$ 를 추정한다. $R=t_y/t_x$ 를 모집단 **비(ratio)** 라 한다. 포함확률 $\pi_k$ 인 설계에서 두 변수의 Horvitz–Thompson 추정량을 $\hat t_y$, $\hat t_x$ 라 할 때 다음 두 값을 비 추정량이라 한다.

$$
\begin{gathered}
\hat R=\frac{\hat t_y}{\hat t_x}\cr
\hat t_R=t_x\hat R
\end{gathered}
$$

크기 $N$ 에서 $n$ 개를 단순무작위로 뽑으면 $\hat R=\bar y/\bar x$ 이고 $\hat t_R=t_x\bar y/\bar x$ 다. 직관 절은 $N=5$, $n=2$, $t_x=20$, $R=43/20=2.15$ 이고, 가장 좁은 두 농가가 뽑히면 $\hat R=2.2$, $\hat t_R=44$ 다.

## 잔차

$d_k=y_k-Rx_k$ 를 개체 $k$ 의 비 잔차라 하고, 그 모집단 분산을 다음 $S_d^2$ 라 한다. 합은 모집단 $U$ 의 모든 개체에 걸친다.

$$
S_d^2=\frac{1}{N-1}\sum(y_k-Rx_k)^2
$$

직관 절의 잔차는 $-0.3$, $0.55$, $-0.6$, $0.25$, $0.1$ 이고 $S_d^2=0.825/4\approx 0.206$ 이다. 수확량의 모집단 분산은 $S_y^2=12.3$ 이다.

# 성질

## 치우침

$\hat R$ 은 두 확률변수의 비이므로 $\hat t_R$ 은 불편이 아니다. 직관 절에서 열 추정값의 평균은 $42.95$ 이고 치우침은 $-0.05$ 다. 치우침을 다음 등식으로 적는다.

$$
E\lbrack\hat R\rbrack-R=-\frac{\mathrm{Cov}(\hat R,\hat t_x)}{t_x}
$$

증명은 $\hat t_y=\hat R\hat t_x$ 의 양변의 기댓값을 비교하는 것이다. 여기에 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 쓰면 치우침을 $\hat R$ 의 표준편차로 나눈 값의 절댓값은 $\hat t_x$ 의 변동계수 이하다[^1]. 단순무작위표집에서 이 변동계수는 $1/\sqrt n$ 차수이므로, 표본이 크면 치우침은 표준오차에 비해 무시할 만하다.

## 선형화 분산

$\hat t_R-t_y=t_x(\hat t_y-R\hat t_x)/\hat t_x$ 에서 분모의 $\hat t_x$ 를 $t_x$ 로 바꾸면 $\hat t_R-t_y\approx\hat t_d$ 이다. 여기서 $\hat t_d$ 는 잔차 $d_k$ 의 Horvitz–Thompson 추정량이고 $t_d=0$ 이다. 이 근사는 [델타 방법](delta-method.md)을 함수 $(u,v)\mapsto t_xu/v$ 에 쓴 것과 같다. 단순무작위표집이면 다음 근사식이 나온다.

$$
\mathrm{Var}(\hat t_R)\approx N^2\Bigl(1-\frac nN\Bigr)\frac{S_d^2}{n}
$$

직관 절에서 이 값은 $25\cdot(3/5)\cdot(0.206/2)\approx 1.55$ 이고, 정확한 평균제곱오차 $1.84$ 와 같은 크기다. Horvitz–Thompson 추정량의 분산은 같은 식에서 $S_d^2$ 대신 $S_y^2$ 를 넣은 $92.25$ 다.

## Horvitz–Thompson 추정량과 견주기

$S_d^2=S_y^2-2RS_{xy}+R^2S_x^2$ 이므로 $S_d^2\lt S_y^2$ 는 $R^2S_x^2\lt 2RS_{xy}$ 와 같다. 상관계수 $\rho=S_{xy}/(S_xS_y)$ 와 변동계수 $C_x=S_x/\bar X$, $C_y=S_y/\bar Y$ 로 쓰면 다음 조건이 된다.

$$
\rho\gt\frac12\cdot\frac{C_x}{C_y}
$$

직관 절은 $\rho\approx 0.99$, $C_x/C_y\approx 0.97$ 이므로 조건을 넉넉히 만족한다. 두 변수의 상관이 약하거나 보조 변수가 관심 변수보다 많이 흩어져 있으면 비 추정량이 더 나쁘다.

## 모형 아래의 최적성

모집단 값이 다음 모형을 따른다고 하자.

$$
\begin{gathered}
y_k=\beta x_k+\varepsilon_k\cr
E\lbrack\varepsilon_k\rbrack=0\cr
\mathrm{Var}(\varepsilon_k)=\sigma^2x_k
\end{gathered}
$$

$\varepsilon_k$ 가 서로 상관이 없으면, 표본 $S$ 를 고정했을 때 $t_y$ 의 모형 불편 선형 예측량 가운데 예측 오차 분산이 가장 작은 것은 표본의 $y_k$ 합을 표본의 $x_k$ 합으로 나눠 $t_x$ 를 곱한 값이다[^2]. 이 값은 단순무작위표집의 비 추정량과 같다. 오차 분산이 $x_k$ 에 비례한다는 가정은 큰 농가일수록 수확량의 흔들림도 큰 상황에 맞는다.

## Hájek 추정량과 회귀 추정량

$x_k=1$ 로 두면 $t_x=N$ 이고 비 추정량은 $N\hat t_y/\hat N$ 이 된다. 이것을 $N$ 으로 나눈 평균 추정값이 Hájek 추정량(Hájek estimator)이다. 비 추정량은 원점을 지나는 직선으로 $y$ 를 $x$ 에 맞추는 것이고, 절편을 허용하면 다음 회귀 추정량이 된다. 여기서 $b$ 는 표본에서 구한 최소제곱 기울기다.

$$
\hat t_{\mathrm{reg}}=N\bigl(\bar y+b(\bar X-\bar x)\bigr)
$$

선형화 분산에서는 회귀 추정량이 비 추정량보다 나쁘지 않다. 모형이 원점을 지나고 오차 분산이 $x_k$ 에 비례하면 비 추정량이 더 단순하고 같은 정도로 정밀하다.

# 활용

- 농업과 사업체 조사. 경작 면적, 종업원 수, 전년도 매출처럼 등록부에 있는 보조 변수로 수확량과 매출 합계를 추정한다. 전년도 값을 보조 변수로 쓰면 올해 합계의 추정은 전년 대비 변화율의 추정이 된다.
- 크기가 다른 집락. [집락 표집](cluster-sampling.md)에서 집락 크기 $N_i$ 가 다르면 표본 집락의 합계 $t_i$ 를 모두 더해 표본 집락 크기 $N_i$ 의 합으로 나눈 값으로 개체당 평균을 추정한다. 집락 크기를 보조 변수로 한 비 추정량이다.
- 사후층화. [층화 표집](stratified-sampling.md)의 사후층화는 층마다 개체 수를 보조 변수로 한 비 추정량을 내고 더한 것이다. 층마다 비를 따로 추정하는 분리 비 추정량(separate ratio estimator)과 전체 비 하나를 쓰는 결합 비 추정량(combined ratio estimator)이 있고, 층마다 표본이 작으면 결합 쪽의 치우침이 작다.
- 치우침 보정. 비 추정량의 $1/n$ 차수 치우침을 줄이려고 M. H. Quenouille 이 [Jackknife](jackknife.md)를 제안했다.
- 부분 모집단의 평균. 여성 가구주 가구의 평균 소득처럼 표본에 드는 개수가 무작위인 부분 모집단의 평균은 해당 여부를 $x_k$ 로 둔 비 추정량이다.

[^1]: H. O. Hartley, A. Ross, "Unbiased ratio estimators", *Nature* 174 (1954), 270–271.

[^2]: K. R. W. Brewer, "Ratio estimation and finite populations: some results deducible from the assumption of an underlying stochastic process", *Australian Journal of Statistics* 5 (1963), 93–105.

# 연관 문서

## 선수지식

- [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)

## 더 알아보기

- [교정 추정량](calibration-estimator.md)
- [이중 표집](double-sampling.md)

#statistics #probability
