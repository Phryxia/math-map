# GARCH 모형

# 개요

**GARCH 모형(generalized autoregressive conditional heteroskedasticity model)** 은 오늘 수익률의 분산을 어제의 수익률 제곱과 어제의 분산으로 정하는 시계열 모형이다. 주가의 하루 수익률을 늘어놓으면 크게 움직이는 날이 몰려 나오는 기간과 잠잠한 날이 이어지는 기간이 번갈아 나타나는데, 분산이 늘 같은 정규분포로는 이 모양이 나오지 않는다. GARCH 모형은 어제 크게 움직였으면 오늘의 분산을 키우는 점화식 하나로 이 몰림을 적고, 그 점화식으로 내일의 분산을 오늘 계산한다.

# 직관

아래 그림의 위쪽은 날마다 평균 $0$, 분산 $1$ 인 정규분포에서 따로 뽑은 300 일의 수익률이다. 큰 값이 아무 날에나 흩어져 나온다. 아래쪽은 이 문서의 점화식으로 만든 300 일이다. 평균 분산은 똑같이 $1$ 인데 처음 100 일 남짓은 $\pm 3$ 을 넘는 날이 몰려 있고 그 뒤는 잠잠하다.

![위는 고르게 흔들리는 수익률, 아래는 앞쪽에 큰 흔들림이 몰리고 뒤쪽이 잠잠한 수익률](figures/garch-models-returns.svg)

아래쪽은 이렇게 만들었다. 오늘의 분산 $\sigma_t^2$ 를 정하고, 평균 $0$, 분산 $\sigma_t^2$ 인 정규분포에서 오늘 수익률 $y_t$ 를 뽑는다. 분산은 어제의 값으로 정하는 다음 식을 따른다.

$$
\sigma_t^2=0.02+0.1\thinspace y_{t-1}^2+0.88\thinspace\sigma_{t-1}^2
$$

어제 분산이 $1$ 이었고 어제 수익률이 $3$ 이었다면 오늘 분산은 $0.02+0.9+0.88=1.8$ 이다. 큰 수익률 하나가 다음 날 분산을 키우고, 커진 분산에서는 다시 큰 수익률이 나오기 쉽다. 그래서 큰 값이 몰린다.

그 뒤로 수익률이 평범하게 나오면 분산은 $1$ 로 돌아간다. 평균으로 보면 $1$ 을 넘는 부분이 하루에 $0.98$ 배씩 줄어, 1.8 에서 넘친 $0.8$ 이 절반이 되는 데 34 일쯤 걸린다. 그림 아래쪽의 몰린 구간이 수십 일 이어지는 것이 이 느린 감소다.

# 정의

## ARCH 모형

$\varepsilon_t$ 를 서로 독립이고 평균 $0$, 분산 $1$ 인 확률변수의 열이라 한다. 다음 두 등식을 따르는 $y_t$ 를 차수 $q$ 의 **ARCH 모형(autoregressive conditional heteroskedasticity model)** 이라 하고 ARCH($q$) 로 쓴다[^1].

$$
\begin{gathered}
y_t=\sigma_t\varepsilon_t\cr
\sigma_t^2=\omega+\alpha_1y_{t-1}^2+\cdots+\alpha_qy_{t-q}^2
\end{gathered}
$$

$\omega\gt 0$, $\alpha_i\ge 0$ 이다. $\sigma_t$ 는 어제까지의 관측으로 정해지고 $\varepsilon_t$ 는 그와 독립이므로, 어제까지가 주어졌을 때 $y_t$ 의 조건부 분산이 $\sigma_t^2$ 다. 조건부 분산이 날마다 다른 것을 **조건부 이분산(conditional heteroskedasticity)** 이라 한다.

## GARCH(p, q) 모형

분산 식에 지난 분산 $p$ 개를 더한 다음 식을 **GARCH($p,q$) 모형** 이라 한다[^2].

$$
\sigma_t^2=\omega+\sum\alpha_iy_{t-i}^2+\sum\beta_j\sigma_{t-j}^2
$$

첫 합은 $i=1$ 부터 $q$ 까지, 둘째 합은 $j=1$ 부터 $p$ 까지 걸친다. $\beta_j\ge 0$ 이다. 직관 절의 규칙은 $\varepsilon_t$ 가 표준정규분포이고 $\omega=0.02$, $\alpha_1=0.1$, $\beta_1=0.88$ 인 GARCH(1,1) 모형이다.

ARCH 모형으로 직관 절과 같은 느린 감소를 적으려면 지난 제곱이 수십 개 필요하다. GARCH(1,1) 의 분산 식을 거듭 대입하면 $\sigma_t^2$ 가 지난 제곱 전부에 $\alpha_1\beta_1^{k-1}$ 의 무게를 준 합이 되므로, 계수 셋으로 같은 일을 한다. 이 관계는 [ARMA 모형](arma-models.md)(autoregressive moving average)이 지난 잡음 항으로 [자기회귀 모형](autoregressive-models.md)의 긴 꼬리를 줄이는 것과 같다.

# 성질

이 절의 $\alpha$, $\beta$ 는 GARCH(1,1) 의 $\alpha_1$, $\beta_1$ 이다.

## 정상성과 평균 분산

GARCH(1,1) 모형이 약정상 해를 가질 필요충분조건은 $\alpha+\beta\lt 1$ 이고, 그때 분산은 다음 값이다.

$$
\mathbb E\lbrack y_t^2\rbrack=\frac{\omega}{1-\alpha-\beta}
$$

증명은 $\mathbb E\lbrack y_t^2\rbrack=\mathbb E\lbrack\sigma_t^2\rbrack$ 인 데서 시작한다. 그러면 분산 식의 기댓값을 취해 $\mathbb E\lbrack\sigma_t^2\rbrack=\omega+(\alpha+\beta)\mathbb E\lbrack\sigma_{t-1}^2\rbrack$ 을 얻는다. 이 점화식이 유한한 고정점을 가질 조건이 $\alpha+\beta\lt 1$ 이다. 직관 절의 계수에서는 $0.02/(1-0.98)=1$ 이다.

$\alpha+\beta=1$ 이면 분산이 무한대지만 엄밀 정상 해는 있다. GARCH(1,1) 의 엄밀 정상 해가 있을 필요충분조건은 $\mathbb E\lbrack\log(\alpha\varepsilon_t^2+\beta)\rbrack\lt 0$ 이다[^3]. [Jensen 부등식](jensen-inequality.md)에서 $\alpha\gt 0$ 이면 이 값은 $\log(\alpha+\beta)$ 보다 작으므로, $\alpha+\beta=1$ 인 모형도 이 조건을 만족한다.

## 제곱 수익률의 ARMA 표현

$\varepsilon_t$ 가 과거와 독립이고 평균이 $0$ 이므로 $y_t$ 와 $y_s$ ($t\ne s$) 는 상관이 없다. 상관은 제곱에 있다. $\nu_t=y_t^2-\sigma_t^2$ 로 두면 어제까지가 주어졌을 때 $\nu_t$ 의 조건부 기댓값이 $0$ 이고, 분산 식은 다음 식으로 바뀐다.

$$
y_t^2=\omega+(\alpha+\beta)\thinspace y_{t-1}^2+\nu_t-\beta\thinspace\nu_{t-1}
$$

따라서 $y_t^2$ 가 자기회귀 계수 $\alpha+\beta$, 이동평균 계수 $-\beta$ 인 ARMA(1,1) 꼴을 따른다. 그래서 $y_t^2$ 의 자기상관은 첫째 시차 다음부터 시차가 하나 늘 때마다 $\alpha+\beta$ 배로 줄어든다. 직관 절에서 넘친 분산이 하루에 $0.98$ 배씩 줄던 것이 이 비율이다.

## 두꺼운 꼬리

$\varepsilon_t$ 가 표준정규분포이고 $(\alpha+\beta)^2+2\alpha^2\lt 1$ 이면 $y_t$ 의 4 차 모멘트가 유한하고, 첨도(kurtosis)는 다음 값이다[^2].

$$
\frac{\mathbb E\lbrack y_t^4\rbrack}{\mathbb E\lbrack y_t^2\rbrack^2}=\frac{3\left(1-(\alpha+\beta)^2\right)}{1-(\alpha+\beta)^2-2\alpha^2}
$$

분모가 분자의 괄호보다 작으므로 첨도는 정규분포의 $3$ 보다 크다. 직관 절의 계수에서는 $3\times 0.0396/0.0196\approx 6.1$ 이다. 조건부 분포는 정규인데, 분산이 큰 날과 작은 날이 섞이면서 꼬리가 두꺼워진다.

## 가능도

$\sigma_1^2$ 를 정해 두면 관측 $y_1,\dots,y_T$ 와 모수 $\theta=(\omega,\alpha,\beta)$ 로 $\sigma_2^2,\dots,\sigma_T^2$ 가 점화식에서 차례로 계산된다. $\varepsilon_t$ 를 표준정규로 두면 로그가능도는 다음 함수다.

$$
\ell(\theta)=-\frac{1}{2}\sum\left(\log 2\pi+\log\sigma_t^2(\theta)+\frac{y_t^2}{\sigma_t^2(\theta)}\right)
$$

합은 $t=1$ 부터 $T$ 까지 걸친다. [최대가능도 추정](maximum-likelihood.md)은 이 식을 수치적으로 최대화한다. 숨은 상태를 적분할 일이 없으므로 계산이 $T$ 에 비례한다.

$\varepsilon_t$ 가 정규분포가 아니어도 이 식을 최대화한 값은 일치추정량이고 점근 정규분포를 따른다. 이것을 **준최대가능도 추정량(quasi-maximum likelihood estimator, QMLE)** 이라 한다. 점근 분산은 정규 가정의 [Fisher 정보](fisher-information.md) 하나로는 나오지 않고, 기울기의 분산과 헤세 행렬을 함께 쓴 샌드위치 꼴이다[^4].

## 예측

$\alpha+\beta\lt 1$ 이고 $\bar\sigma^2=\omega/(1-\alpha-\beta)$ 라 하면, 오늘까지 관측했을 때 $h$ 일 뒤 분산의 조건부 기댓값은 다음 값이다.

$$
\mathbb E\lbrack\sigma_{t+h}^2\mid y_t,y_{t-1},\dots\rbrack=\bar\sigma^2+(\alpha+\beta)^{h-1}\left(\sigma_{t+1}^2-\bar\sigma^2\right)
$$

여기서 $\sigma_{t+1}^2$ 는 오늘의 관측으로 이미 정해진 값이다. 먼 날의 예측일수록 평균 분산으로 다가간다.

# 활용

- 위험 측정. 내일 수익률의 조건부 분포가 $\sigma_{t+1}^2$ 로 정해지므로, 손실의 분위수인 위험가치(value at risk)를 날마다 다시 계산한다. 분위수 너머 손실의 평균인 [기대 결손](expected-shortfall.md)도 같은 조건부 분포에서 계산된다.
- 비대칭 변형. 주가는 떨어진 다음 날 분산이 더 커지는 경향이 있다. [EGARCH 모형](egarch-models.md)(exponential GARCH)은 $\log\sigma_t^2$ 를 $\varepsilon_{t-1}$ 의 부호에 따라 다른 기울기로 움직여 이 비대칭을 적는다[^5].
- [확률적 변동성 모형](stochastic-volatility.md)과 비교. 확률적 변동성 모형은 로그 분산에 따로 잡음을 넣어 분산을 숨은 상태로 둔다. 가능도를 [입자 필터](particle-filter.md)로 어림해야 하는 대신 분산이 관측과 따로 흔들리는 자료를 맞춘다. GARCH 모형은 분산이 관측의 결정적 함수라 가능도가 위의 닫힌 꼴로 나온다.
- 평균 식과 함께 쓰기. 수익률에 자기상관이 있으면 $y_t$ 대신 ARMA 모형의 잔차를 넣어 평균은 ARMA 모형으로, 분산은 GARCH 모형으로 적는다.

[^1]: Robert F. Engle, "Autoregressive conditional heteroscedasticity with estimates of the variance of United Kingdom inflation", *Econometrica* 50 (1982), 987–1007.
[^2]: Tim Bollerslev, "Generalized autoregressive conditional heteroskedasticity", *Journal of Econometrics* 31 (1986), 307–327.
[^3]: Daniel B. Nelson, "Stationarity and persistence in the GARCH(1,1) model", *Econometric Theory* 6 (1990), 318–334.
[^4]: Christian Francq and Jean-Michel Zakoïan, *GARCH Models: Structure, Statistical Inference and Financial Applications*, Wiley, 2010, Chapter 7.
[^5]: Daniel B. Nelson, "Conditional heteroskedasticity in asset returns: a new approach", *Econometrica* 59 (1991), 347–370.

# 연관 문서

## 선수지식

- [ARMA 모형](arma-models.md)
- [최대가능도 추정](maximum-likelihood.md)

## 더 알아보기

- [EGARCH 모형](egarch-models.md)

#statistics #probability
