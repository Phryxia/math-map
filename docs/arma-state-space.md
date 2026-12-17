# ARMA 모형의 상태공간 표현

# 개요

**ARMA 모형의 상태공간 표현(state-space representation of ARMA models)** 은 [ARMA 모형](arma-models.md)(autoregressive moving average)을 보이지 않는 상태 벡터가 한 걸음씩 옮겨 가는 꼴로 다시 쓴 것이다. 하루 측정값이 빠진 기록에 ARMA 모형을 맞추려 하면, 지난 값의 일차결합으로 오늘 값을 적는 식에 빈칸이 생겨 가능도를 계산할 수 없다. 상태공간 표현으로 바꾸면 [Kalman 필터](kalman-filter.md)가 값이 있는 날에는 상태를 고치고 빠진 날에는 예측만 하며, 가능도를 관측 수에 비례하는 계산으로 얻는다.

# 직관

오늘 측정값이 오늘 충격과 어제 충격의 $0.4$ 배의 합이라 한다. 충격 $\varepsilon_n$ 은 평균 $0$, 분산 $1$ 인 Gauss 잡음이다. 곧 측정값은 다음 식을 따른다.

$$
x_n=\varepsilon_n+0.4\thinspace\varepsilon_{n-1}
$$

첫날 $x_1=1$ 이고 둘째 날 $x_2=0.5$ 를 얻었다. 둘째 날 값을 예측하려면 어제 충격 $\varepsilon_1$ 을 알아야 하는데, 관측한 것은 $x_1=\varepsilon_1+0.4\varepsilon_0$ 뿐이라 $\varepsilon_1$ 이 하나로 정해지지 않는다.

그래서 오늘 값과 내일로 넘어갈 몫 $0.4\varepsilon_n$ 을 한 벡터로 묶어 상태 $s_n$ 이라 부른다. 상태와 관측은 다음 두 등식을 따른다.

$$
\begin{gathered}
s_n=\begin{pmatrix}x_n\cr 0.4\thinspace\varepsilon_n\end{pmatrix}=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}s_{n-1}+\begin{pmatrix}1\cr 0.4\end{pmatrix}\varepsilon_n\cr
x_n=\begin{pmatrix}1&0\end{pmatrix}s_n
\end{gathered}
$$

첫 성분은 어제 넘어온 몫 $0.4\varepsilon_{n-1}$ 에 오늘 충격을 더한 $x_n$ 이고, 둘째 성분은 오늘 충격의 $0.4$ 배다. 이것은 Kalman 필터가 다루는 꼴이다. 상태는 보이지 않고, 매일 상태의 첫 성분만 잡음 없이 관측된다.

Kalman 필터를 돌리면 첫날 관측 뒤 $0.4\varepsilon_1$ 의 추정값이 $0.4/1.16=0.345$ 로 나온다. 이것이 둘째 날 값의 예측이고, 예측오차 분산은 $1.022$ 다. 실제 값 $0.5$ 에서 예측을 뺀 $0.155$ 가 둘째 날의 예측오차다. 둘째 날 값이 빠졌다면 상태를 고치지 않고 예측만 한 걸음 더 하면 된다.

# 정의

## 상태공간 표현

ARMA($p,q$) 모형 $\phi(B)x_n=\theta(B)\varepsilon_n$ 에서 $r=\max(p,q+1)$ 로 두고, 없는 계수는 $0$ 으로 채운다. 다음 두 등식을 이 모형의 **상태공간 표현** 이라 한다[^1].

$$
\begin{gathered}
s_n=Ts_{n-1}+R\thinspace\varepsilon_n\cr
x_n=Zs_n
\end{gathered}
$$

세 행렬은 다음 세 식으로 정한다.

$$
\begin{gathered}
T=\begin{pmatrix}\phi_1&1&&\cr \vdots&&\ddots&\cr \phi_{r-1}&&&1\cr \phi_r&0&\cdots&0\end{pmatrix}\cr
R=\begin{pmatrix}1\cr\theta_1\cr\vdots\cr\theta_{r-1}\end{pmatrix},\thinspace Z=\begin{pmatrix}1&0&\cdots&0\end{pmatrix}
\end{gathered}
$$

$s_n$ 은 $r$ 차원 **상태 벡터(state vector)** 이고, 첫 성분이 $x_n$ 이다. 직관 절은 $p=0$, $q=1$, $r=2$, $\theta_1=0.4$ 인 경우다.

## 예측오차 분해

관측 $x_1,\dots,x_{t-1}$ 을 조건으로 준 $x_t$ 의 예측을 $\hat x_{t\mid t-1}$ 이라 하고 $v_t=x_t-\hat x_{t\mid t-1}$, $F_t=\mathrm{Var}(v_t)$ 로 둔다. 충격이 Gauss 이면 가능도는 예측오차의 밀도의 곱으로 쓰이고, 그 로그는 다음 값이다.

$$
\log L=-\frac12\sum\Bigl(\log(2\pi F_t)+\frac{v_t^2}{F_t}\Bigr)
$$

합은 $t=1$ 부터 $n$ 까지 걸친다. 이 식을 **예측오차 분해(prediction error decomposition)** 라 한다[^1]. 직관 절에서 $v_1=1$, $F_1=1.16$ 이고 $v_2=0.155$, $F_2=1.022$ 다.

# 성질

## 표현의 정당성

상태공간 표현의 $x_n$ 은 원래의 ARMA 식을 만족한다. $\theta_0=1$ 로 두고, 상태의 $r+1$ 번째 성분은 $0$ 으로 둔다. 그러면 상태의 $i$ 번째 성분은 다음 점화식을 따른다.

$$
s_{n,i}=\phi_is_{n-1,1}+s_{n-1,i+1}+\theta_{i-1}\varepsilon_n
$$

마지막 성분부터 거꾸로 첫 성분에 대입하면, $x_n$ 이 $\phi_ix_{n-i}$ 들의 합과 $\theta_j\varepsilon_{n-j}$ 들의 합을 더한 값이라는 ARMA 식이 나온다.

같은 ARMA 모형의 상태공간 표현은 하나가 아니다. 가역행렬 $M$ 으로 상태를 $Ms_n$ 으로 바꾸어도 관측 $x_n$ 의 분포는 같다.

## 초기 상태

과정이 인과적이면 첫 상태의 분포로 정상분포를 쓴다. 그 공분산 $P_0$ 은 다음 [Stein 방정식](stein-equation.md)의 해다.

$$
P_0=TP_0T^{\mathsf T}+\sigma^2RR^{\mathsf T}
$$

직관 절에서 $P_0$ 의 성분은 $\mathrm{Var}(x_n)=1.16$, $\mathrm{Cov}(x_n,0.4\varepsilon_n)=0.4$, $\mathrm{Var}(0.4\varepsilon_n)=0.16$ 이다. $F_1=1.16$ 은 $P_0$ 의 첫 성분이다.

## 예측오차 분산의 수렴

모형이 가역이면 $F_t$ 는 $t\to\infty$ 에서 $\sigma^2$ 로 수렴한다[^2]. 관측이 쌓일수록 지난 충격이 지난 값으로 정확히 복원된다. 직관 절의 모형에서 $F_t$ 는 아래 표와 같다.

| t | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| $F_t$ | 1.16 | 1.0221 | 1.0035 | 1.0006 |

$\theta_1=2.5$ 처럼 가역이 아닌 이동평균(moving average, MA) 모형 MA($1$) 에서는 $F_t$ 가 $\theta_1^2\sigma^2=6.25$ 로 수렴한다[^2].

## 계산량

$n$ 개 관측의 Gauss 가능도를 공분산행렬로 직접 계산하면 $n\times n$ [Toeplitz 행렬](toeplitz-matrices.md)의 행렬식과 역행렬이 필요하다. Kalman 필터는 한 걸음마다 $r\times r$ 행렬 연산만 하므로 계산량이 $O(nr^3)$ 이다.

## 결측값

$x_t$ 가 빠지면 갱신 단계를 건너뛰고 $\hat s_{t\mid t}=\hat s_{t\mid t-1}$ 로 둔다. 가능도의 합에서는 그 항을 뺀다. 직관 절에서 둘째 날 값이 빠지면 셋째 날 예측은 $0$, 예측오차 분산은 $1.16$ 이다. 이틀 떨어진 값끼리 상관이 없으므로 첫날 관측이 셋째 날 예측을 바꾸지 않는다.

# 활용

- 정확한 최대가능도 추정. 예측오차 분해의 $\log L$ 을 계수 $\phi,\theta$ 에 대해 수치 최적화해 [최대가능도 추정](maximum-likelihood.md)을 얻는다. 통계 소프트웨어의 ARMA 추정이 이 방식을 쓴다[^3].
- 결측값과 불규칙한 간격. 빠진 날은 예측만 하고 넘어간다. 빠진 값의 추정은 [Rauch–Tung–Striebel 평활기](rauch-tung-striebel-smoother.md)로 얻는다.
- [ARIMA 모형](arima-models.md)(autoregressive integrated moving average). 차분 전의 수준을 상태에 더해 넣으면 정상이 아닌 계열도 같은 필터로 다룬다. 이때 첫 상태의 분산을 무한대로 두는 산만한 초기화(diffuse initialization)를 쓴다[^1].
- 예측. $h$ 걸음 예측과 그 분산은 갱신 없이 예측 단계를 $h$ 번 돌려 얻는다.

[^1]: A. C. Harvey, *Forecasting, Structural Time Series Models and the Kalman Filter*, Cambridge University Press (1989), 3 장.

[^2]: P. J. Brockwell, R. A. Davis, *Time Series: Theory and Methods*, 2nd ed., Springer (1991), 5.5 절과 12.2 절.

[^3]: G. Gardner, A. C. Harvey, G. D. A. Phillips, "Algorithm AS 154: An algorithm for exact maximum likelihood estimation of autoregressive-moving average models by means of Kalman filtering", *Journal of the Royal Statistical Society, Series C* 29 (1980), 311–322.

# 연관 문서

## 선수지식

- [ARMA 모형](arma-models.md)
- [Kalman 필터](kalman-filter.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #linear_algebra
