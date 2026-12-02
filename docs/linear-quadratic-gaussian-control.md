# 선형 이차 Gauss 제어

# 개요

**선형 이차 Gauss 제어(linear–quadratic–Gaussian control, LQG 제어)** 는 상태를 직접 보지 못하고 잡음 섞인 측정값만 받는 선형계에서, 이차 비용의 기댓값을 최소로 하는 입력을 정하는 방법이다. 바람에 흔들리는 수레의 위치를 흐린 센서로만 읽으면서 수레를 원점 근처에 두려 할 때, 측정값을 그대로 위치로 믿고 되먹임하면 센서 잡음까지 입력에 들어간다. 이 방법은 [Kalman 필터](kalman-filter.md)로 위치를 추정하고, 그 추정값에 [선형 이차 조절기](linear-quadratic-regulator.md)의 이득을 곱해 입력으로 쓴다.

# 직관

수레의 위치 $x_k$ 가 입력 $u_k$ 와 바람 $w_k$ 로 다음과 같이 바뀌고, 센서는 위치에 잡음 $v_k$ 를 더한 값 $y_k$ 를 준다.

$$
x\_{k+1}=x_k+u_k+w_k,\qquad y_k=x_k+v_k
$$

$w_k$ 와 $v_k$ 는 서로 독립이고 평균 $0$, 분산 $1$ 인 [정규분포](normal-distribution.md)를 따른다. 매 걸음 $x_k^2+u_k^2$ 의 비용을 치르고, 오래 운전했을 때 한 걸음당 평균 비용을 줄이려 한다.

위치를 정확히 본다면, Riccati 방정식 $s=s-s^2/(s+1)+1$ 의 해가 황금비 $s=1.618$ 이고 이득이 $s/(s+1)=0.618$ 이므로 선형 이차 조절기의 답은 $u_k=-0.618x_k$ 다. 이때 한 걸음당 평균 비용은 바람이 만드는 몫 $s\cdot 1=1.618$ 이다.

실제로는 $y_k$ 만 보인다. 위치를 Kalman 필터로 추정하면, 측정 전 오차 분산 $p$ 가 $p=p-p^2/(p+1)+1$ 을 만족해 역시 $p=1.618$ 이다. 측정으로 고친 추정값의 오차 분산은 $p/(p+1)=0.618$ 이다. 추정값 $\hat x_k$ 에 같은 이득을 곱한 $u_k=-0.618\hat x_k$ 를 쓰면, 한 걸음당 평균 비용은 다음과 같다.

$$
1.618+0.618=2.236=\sqrt5
$$

더해진 $0.618$ 은 추정 오차의 분산에 이득으로 정해지는 계수 $1$ 을 곱한 값이다. 측정값만 보고 정하는 입력 가운데 이보다 평균 비용이 작은 것은 없다.

# 정의

다음 계에서 $w_k$, $v_k$, 처음 상태는 서로 독립인 정규분포를 따르고, $w_k$ 의 공분산은 $\Sigma_w$, $v_k$ 의 공분산은 $\Sigma_v$ 다.

$$
x\_{k+1}=Ax_k+Bu_k+w_k,\qquad y_k=Cx_k+v_k
$$

입력 $u_k$ 는 $y_0,\dots,y_k$ 와 지난 입력의 함수여야 한다. 양의 준정부호 $W$ 와 양의 정부호 $V$ 에 대해 다음 평균 비용을 최소로 하는 입력 규칙을 찾는 문제를 **선형 이차 Gauss 문제(LQG problem)** 라 한다.

$$
J=\lim\_{T\to\infty}\frac1T\mathbb E\Bigl\lbrack\sum\_{k=0}^{T-1}\bigl(x_k^{\mathsf T}Wx_k+u_k^{\mathsf T}Vu_k\bigr)\Bigr\rbrack
$$

$S$ 를 $(A,B,W,V)$ 의 [대수 Riccati 방정식](algebraic-riccati-equation.md)의 안정화 해, $K=(B^{\mathsf T}SB+V)^{-1}B^{\mathsf T}SA$ 를 조절기 이득이라 한다. $\hat x\_{k\mid k}$ 를 $y_0,\dots,y_k$ 로 구한 Kalman 필터 추정값, $\Sigma$ 를 그 오차 공분산의 정상값이라 한다. 직관 절은 모든 행렬이 $1$ 인 경우이고 $S=1.618$, $K=0.618$, $\Sigma=0.618$ 이다.

# 성질

## 분리 원리

$(A,B)$ 가 안정화 가능하고 $(A,C)$ 가 검출 가능하면, 최적 입력은 다음이다[^1].

$$
u_k=-K\hat x\_{k\mid k}
$$

조절기 이득 $K$ 는 잡음과 상관없이 $(A,B,W,V)$ 만으로, 필터는 비용과 상관없이 $(A,C,\Sigma_w,\Sigma_v)$ 만으로 정해진다. 두 설계를 따로 해도 되는 이 결과를 **분리 원리(separation principle)** 라 한다.

증명의 요지. 측정값이 주어졌을 때 $x_k$ 의 조건부 분포는 평균 $\hat x\_{k\mid k}$, 공분산 $\Sigma_k$ 인 정규분포다. 선형계에서 오차 $x_k-\hat x\_{k\mid k}$ 는 입력과 상관없이 정해지므로 $\Sigma_k$ 도 입력과 상관없다. 그래서 다음 분해에서 둘째 항은 입력으로 바꿀 수 없다.

$$
\mathbb E\lbrack x_k^{\mathsf T}Sx_k\mid y\rbrack=\hat x\_{k\mid k}^{\mathsf T}S\hat x\_{k\mid k}+\mathrm{tr}(S\Sigma_k)
$$

남는 문제는 추정값 $\hat x\_{k\mid k}$ 를 상태로 둔 선형 이차 조절기 문제이고, [동적 계획법](dynamic-programming.md)의 같은 계산이 $u_k=-K\hat x\_{k\mid k}$ 를 준다.

## 최소 평균 비용

최소 평균 비용은 다음과 같다.

$$
J^\ast=\mathrm{tr}(S\Sigma_w)+\mathrm{tr}\bigl(\Sigma K^{\mathsf T}(B^{\mathsf T}SB+V)K\bigr)
$$

첫 항은 상태를 정확히 볼 때의 비용이고, 둘째 항은 추정 오차가 만드는 비용이다. 직관 절에서 $B^{\mathsf T}SB+V=2.618$, $K^2\cdot 2.618=1$ 이므로 $J^\ast=1.618+0.618$ 이다.

## 닫힌 계의 고윳값

닫힌 계의 고윳값은 $A-BK$ 의 고윳값과 필터 오차 행렬의 고윳값을 합친 것이다. [Luenberger 관측기](luenberger-observer.md)의 분리 원리와 같은 계산이고, 직관 절에서 둘 다 $1-0.618=0.382$ 다.

## 안정 여유

상태를 정확히 보는 연속시간 선형 이차 조절기는 이득을 몇 배로 키워도, 위상을 $60$ 도까지 늦춰도 안정하다. 선형 이차 Gauss 제어기에는 이런 보장이 없다. Doyle 은 장치의 이득이 $1$ 에서 조금만 벗어나도 불안정해지는 예를 들었다[^2]. 그래서 모형 오차에 대한 강건성은 [H∞ 제어](h-infinity-control.md)나 [구조 특이값](structured-singular-value.md)으로 따로 확인한다.

장치가 최소 위상이면, 입력 통로의 잡음을 크게 가정해 필터를 설계할수록 여유가 조절기의 여유로 돌아온다. 이 설계가 [루프 전달 회복](loop-transfer-recovery.md)이다.

# 활용

- 항법과 자세 제어. 관성 측정 장치와 위성 측위의 잡음 섞인 측정으로 상태를 추정하고 그 추정값으로 조종한다.
- 공정 제어. 일부 농도나 온도만 재는 공정에서 재지 않는 상태를 추정해 되먹임한다.
- [H∞ 제어](h-infinity-control.md). 두 Riccati 방정식으로 된 H∞ 출력 되먹임 제어기는 $\gamma\to\infty$ 에서 선형 이차 Gauss 제어기가 된다.
- 연속시간판. [Kalman–Bucy 필터](kalman-bucy-filter.md)와 연속시간 Riccati 방정식으로 같은 분리 원리가 성립한다.

[^1]: W. M. Wonham, "On the separation theorem of stochastic control", *SIAM Journal on Control* 6 (1968), 312–326.
[^2]: J. C. Doyle, "Guaranteed margins for LQG regulators", *IEEE Transactions on Automatic Control* 23 (1978), 756–757.

# 연관 문서

## 선수지식

- [선형 이차 조절기](linear-quadratic-regulator.md)
- [Kalman 필터](kalman-filter.md)

## 더 알아보기

- [루프 전달 회복](loop-transfer-recovery.md)

#optimization #statistics #linear_algebra
