# 확률적 모형 예측 제어

# 개요

**확률적 모형 예측 제어(stochastic model predictive control, stochastic MPC)** 는 외란을 확률분포로 놓고, 제약을 반드시 지키는 대신 정해 둔 확률 이상으로 지키게 하는 [모형 예측 제어](model-predictive-control.md)다. 수레를 벽 바로 앞에 세워 두려 하는데 바람이 매 초 정규분포를 따르는 거리만큼 수레를 민다. 정규분포에는 최대 폭이 없어서, 바람이 만들 수 있는 최대 어긋남만큼 벽을 당기는 방법은 쓸 수 없다.

이 방법은 벽을 넘을 확률이 5% 이하이기만 하면 되도록 조건을 바꾸고, 예측한 어긋남의 표준편차에 정규분포의 [분위수](quantiles.md)(quantile)를 곱한 만큼만 벽을 당긴다.

# 직관

수레의 위치를 $x_k$, 입력을 $u_k$, 바람이 미는 거리를 $w_k$ 라 하면 위치는 다음을 따른다.

$$
x\_{k+1}=x_k+u_k+w_k
$$

[관 기반 모형 예측 제어](tube-based-mpc.md)는 $\lvert w_k\rvert\le 0.1$ 을 알 때 벽 $x_k\le 1$ 을 $0.2$ 만큼 당겼다. 이번에는 $w_k$ 가 서로 독립이고 평균 $0$, 표준편차 $0.1$ 인 [정규분포](normal-distribution.md)를 따른다는 것만 안다. 이 바람은 드물게라도 $0.5$ 나 $1$ 만큼 밀 수 있으므로, 어떤 크기로 벽을 당겨도 넘을 확률이 $0$ 이 되지 않는다.

그래서 조건을 "위치가 $1$ 을 넘을 확률이 5% 이하" 로 바꾼다. 계획 궤적 $z\_{i+1}=z_i+v_i$ 를 지금 위치 $z_0=x_k$ 에서 시작하고, 실제 입력은 $u=v-0.5(x-z)$ 로 둔다. 어긋남 $e_i=x\_{k+i}-z_i$ 는 $e_0=0$ 에서 시작해 다음을 따른다.

$$
e\_{i+1}=0.5e_i+w\_{k+i}
$$

$e_i$ 는 평균 $0$ 인 정규분포를 따르고 분산은 $0.01$, $0.0125$, $0.013125$ 로 늘어난다. 표준편차는 $0.1$, $0.112$, $0.115$ 이다.

정규분포를 따르는 값이 평균보다 표준편차의 $1.645$ 배 넘게 클 확률이 5% 다. 그래서 $x\_{k+i}=z_i+e_i\le 1$ 일 확률이 95% 이상이려면 다음이면 된다.

$$
z_i\le 1-1.645\sigma_i
$$

한 걸음 뒤, 두 걸음 뒤, 세 걸음 뒤의 벽은 $0.836$, $0.816$, $0.812$ 로 당겨진다. 수레는 다음 위치의 예측이 $0.836$ 이 되도록 움직이고, 실제 다음 위치는 평균 $0.836$, 표준편차 $0.1$ 인 정규분포를 따르므로 $1$ 을 넘을 확률이 5% 다.

# 정의

## 기회 제약

다음 계에서 외란 $w_k$ 는 서로 독립이고 같은 분포를 따른다.

$$
x\_{k+1}=Ax_k+Bu_k+w_k
$$

상태 제약 $\mathcal X$ 와 위반 확률 $\varepsilon\in(0,1)$ 에 대해 다음 조건을 **기회 제약(chance constraint)** 이라 한다.

$$
\Pr\bigl(x\_{k+i}\in\mathcal X\bigr)\ge 1-\varepsilon
$$

직관 절에서 $\mathcal X=(-\infty,1\rbrack$, $\varepsilon=0.05$ 이다. 이 조건을 제약으로 두는 최적화 일반이 [기회 제약 계획법](chance-constrained-programming.md)이다.

## 확률적 모형 예측 제어

$A+BK$ 의 고윳값이 단위원 안에 있는 행렬 $K$ 를 고른다. 외란을 $0$ 으로 놓은 계획 상태를 $z_i$, 계획 입력을 $v_i$ 라 하고, 앞으로 쓸 입력을 다음으로 둔다.

$$
u\_{k+i}=v_i+K(x\_{k+i}-z_i)
$$

시각 $k$ 에 $z_0=x_k$ 에서 시작해, 비용의 기댓값을 기회 제약 아래 최소로 하는 $v_0,\dots,v\_{N-1}$ 을 구한다.

$$
\begin{aligned}
\text{최소화}\quad &\mathbb E\Bigl\lbrack\sum\_{i=0}^{N-1}\ell(x\_{k+i},u\_{k+i})\Bigr\rbrack\cr
\text{조건}\quad &z_0=x_k,\quad z\_{i+1}=Az_i+Bv_i,\quad \Pr\bigl(x\_{k+i}\in\mathcal X\bigr)\ge 1-\varepsilon
\end{aligned}
$$

해의 $v_0$ 을 $u_k$ 로 쓰고 다음 시각에 다시 푼다. 직관 절은 $A=B=1$, $K=-0.5$ 다.

# 성질

## 확정적 등가식

외란이 평균 $0$, 공분산 $\Sigma_w$ 인 정규분포를 따르면 어긋남 $e_i$ 는 평균 $0$ 인 정규분포를 따르고, 공분산은 다음 재귀로 정해진다.

$$
\Sigma\_{i+1}=(A+BK)\Sigma_i(A+BK)^{\mathsf T}+\Sigma_w,\qquad\Sigma_0=0
$$

반공간 제약 $a^{\mathsf T}x\le b$ 의 기회 제약은 다음 확정적 부등식과 동치다. $\Phi$ 는 표준정규분포의 누적분포함수다.

$$
a^{\mathsf T}z_i+\Phi^{-1}(1-\varepsilon)\sqrt{a^{\mathsf T}\Sigma_ia}\le b
$$

증명의 요지. $a^{\mathsf T}x\_{k+i}=a^{\mathsf T}z_i+a^{\mathsf T}e_i$ 이고 $a^{\mathsf T}e_i$ 는 평균 $0$, 분산 $a^{\mathsf T}\Sigma_ia$ 인 정규분포를 따른다. 표준화하면 위반 확률이 $\varepsilon$ 이하인 조건이 위 부등식이 된다.

$\Sigma_i$ 는 측정값과 상관없이 미리 계산되므로, 비용이 이차식이면 시각마다 푸는 문제는 조인 제약 위의 [이차 계획법](quadratic-programming.md) 문제다. 직관 절에서 $\Phi^{-1}(0.95)=1.645$ 이다.

## 분포에 의존하지 않는 계수

외란의 평균과 공분산만 알면 [Cantelli 부등식](cantelli-inequality.md)이 정규분포의 분위수 대신 쓰인다. 평균 $0$, 분산 $s^2$ 인 확률변수가 $ts$ 를 넘을 확률은 $1/(1+t^2)$ 이하이므로, 다음 계수를 쓰면 어떤 분포에서도 위반 확률이 $\varepsilon$ 이하다.

$$
\sqrt{\frac{1-\varepsilon}{\varepsilon}}
$$

$\varepsilon=0.05$ 에서 이 값은 $\sqrt{19}=4.36$ 이고, 정규분포의 $1.645$ 보다 크다. 직관 절의 수레에 쓰면 세 걸음 뒤의 벽은 $0.812$ 대신 약 $0.50$ 으로 당겨진다.

## 결합 기회 제약

제약이 여러 개이고 모두를 함께 확률 $1-\varepsilon$ 이상으로 지켜야 하면, 위반 확률을 제약마다 $\varepsilon_j$ 로 나누어 $\sum_j\varepsilon_j\le\varepsilon$ 이 되게 한다. 합사건의 확률은 확률의 합 이하이므로 각 제약의 기회 제약이 결합 기회 제약을 함의한다.

## 재귀적 가능성

외란에 상한이 없으면 측정한 $x_k$ 가 어떤 입력으로도 다음 기회 제약을 만족할 수 없는 곳에 떨어질 확률이 $0$ 이 아니다. 그러면 그 시각의 문제는 해가 없다. 계획의 시작점 $z_0$ 을 측정값 $x_k$ 와 앞 시각 계획의 $z_1$ 가운데서 고르게 하거나, 제약 위반에 벌점을 주는 방식으로 이 문제를 피한다[^1][^2].

## 외란 되먹임 매개화

고정한 $K$ 대신 지난 외란에 대한 일차식을 입력으로 쓸 수 있다.

$$
u\_{k+i}=v_i+\sum\_{j\lt i}M\_{ij}w\_{k+j}
$$

이것을 **외란 되먹임 매개화(disturbance feedback parametrization)** 라 한다. 선형계에서 예측 상태는 $w$ 에 대한 일차식이고 그 계수가 $(M,v)$ 에 대해 일차이므로, 정규 외란의 기회 제약은 $(M,v)$ 에 대한 이차 원뿔 제약이 되어 $M$ 과 $v$ 를 함께 볼록 최적화로 고른다. 지난 상태에 대한 일차 되먹임의 집합과 이 매개화가 만드는 입력 규칙의 집합은 같다[^3]. 상태 되먹임 그대로 이득을 미지수로 두면 문제가 볼록이 아니고, 이 매개화로 바꾸면 볼록이 된다.

직관 절의 수레에서 둘째 걸음의 입력을 $u\_{k+1}=v_1+M\_{10}w_k$ 로 두면 둘째 위치의 어긋남은 $(1+M\_{10})w_k+w\_{k+1}$ 이다. $M\_{10}=-1$ 이면 표준편차가 $0.1$ 이 되어, 고정한 $K=-0.5$ 의 $0.112$ 보다 작다. 두 걸음 뒤의 벽은 $0.816$ 대신 $1-1.645\cdot 0.1=0.836$ 까지만 당겨진다. 그 대신 입력이 바람을 그대로 되받아 입력의 분산이 커지므로, 목적함수의 입력 비용과 함께 $M$ 을 정한다.

# 활용

- 공정 제어. 제약을 거의 항상 지키면 되는 품질 사양과 온도 상한에서, 최악의 외란에 맞춘 여유보다 작은 여유로 운전한다.
- 건물 냉난방과 전력 저장. 날씨와 수요의 예측 오차를 확률분포로 두고, 실내 온도나 저장량이 범위를 벗어나는 확률을 제한한다.
- 분포를 모르는 외란. 외란 궤적의 표본을 모두 만족하는 입력을 구하는 [시나리오 방법](scenario-approach.md)은 위반 확률을 표본 수만으로 보장한다.
- 차량. 다른 차량의 위치 예측 오차를 정규분포로 두고 충돌 확률을 제한하는 조건으로 경로를 정한다.
- [관 기반 모형 예측 제어](tube-based-mpc.md)와는 되먹임 $K$ 로 어긋남을 줄이고 그만큼 제약을 조인다는 구조가 같다. 조이는 양이 외란의 최대 폭 대신 분위수와 표준편차로 정해진다.

[^1]: A. Mesbah, "Stochastic model predictive control: an overview and perspectives for future research", *IEEE Control Systems Magazine* 36(6) (2016), 30–44.
[^2]: M. Farina, L. Giulioni, R. Scattolini, "Stochastic linear model predictive control with chance constraints – a review", *Journal of Process Control* 44 (2016), 53–67.
[^3]: P. J. Goulart, E. C. Kerrigan, J. M. Maciejowski, "Optimization over state feedback policies for robust control with constraints", *Automatica* 42 (2006), 523–533.

# 연관 문서

## 선수지식

- [모형 예측 제어](model-predictive-control.md)
- [기회 제약 계획법](chance-constrained-programming.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability
