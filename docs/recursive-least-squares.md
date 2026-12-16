# 재귀 최소제곱

# 개요

**재귀 최소제곱(recursive least squares, RLS, 순차 최소제곱)** 은 관측이 하나씩 들어올 때마다 직전의 최소제곱 추정값을 고쳐 새 추정값을 내는 계산법이다. 원점을 지나는 직선 $y=\theta t$ 를 $(1,2.1)$, $(2,3.9)$, $(3,6.0)$ 에 맞출 때, 셋째 관측이 오면 세 점 전부로 기울기를 다시 구할 수 있다. 관측이 매초 들어오고 계수가 여럿이면 이 계산이 점점 무거워진다.

재귀 최소제곱은 직전 추정값과 새 관측의 예측 오차만으로, 모든 관측으로 다시 푼 것과 같은 값을 낸다.

# 직관

세 점으로 [선형회귀](linear-regression.md)의 기울기를 구하면 다음 값이 나온다.

$$
\theta=\frac{\sum t_iy_i}{\sum t_i^2}=\frac{2.1+7.8+18.0}{1+4+9}=\frac{27.9}{14}=1.99286
$$

첫 점만 있으면 $\theta_1=2.1$ 이고, 두 점이면 $\theta_2=9.9/5=1.98$ 이다. $\theta_2$ 를 $\theta_1$ 에서 얻으려고 둘째 점에서 $\theta_1$ 이 낸 예측 $2\cdot 2.1=4.2$ 와 관측 $3.9$ 의 차이 $-0.3$ 을 본다. 분모의 합이 $1$ 에서 $5$ 로 늘었으므로 $\theta_2=2.1+(2/5)(-0.3)=1.98$ 로 맞는다.

셋째 점에서 $\theta_2$ 의 예측은 $5.94$ 이고 오차는 $0.06$ 이다. 분모의 합은 $14$ 가 되어 $\theta_3=1.98+(3/14)(0.06)=1.99286$ 이고, 세 점으로 다시 푼 값과 같다.

고친 양은 예측 오차에 $t_k$ 를 곱하고, 지금까지의 $t_i^2$ 를 모두 더한 값으로 나눈 것이다. 지난 관측은 그 제곱합 하나로만 남고, 관측 자체를 저장할 필요가 없다.

# 정의

## 갱신식

관측 $y_k\in\mathbb R$ 와 회귀 벡터 $\varphi_k\in\mathbb R^p$ 로 모형 $y_k\approx\varphi_k^{\mathsf T}\theta$ 를 맞춘다. $\theta_0$ 과 양의 정부호 대칭 행렬 $P_0$ 에서 시작해 다음 세 값을 차례로 계산하는 절차가 **재귀 최소제곱** 이다.

$$
\begin{gathered}
K_k=\frac{P_{k-1}\varphi_k}{\lambda+\varphi_k^{\mathsf T}P_{k-1}\varphi_k}\cr
\theta_k=\theta_{k-1}+K_k\left(y_k-\varphi_k^{\mathsf T}\theta_{k-1}\right)\cr
P_k=\frac{1}{\lambda}\left(P_{k-1}-K_k\varphi_k^{\mathsf T}P_{k-1}\right)
\end{gathered}
$$

$K_k$ 를 **이득(gain)**, $y_k-\varphi_k^{\mathsf T}\theta_{k-1}$ 을 **예측 오차(prediction error)** 라 한다. 직관 절은 $p=1$, $\varphi_k=t_k$, $\lambda=1$ 이고, $P_0^{-1}=0$ 으로 보면 $P_k$ 는 지금까지의 $t_i^2$ 를 모두 더한 값의 역수다.

## 망각 인자

$0\lt\lambda\le 1$ 을 **망각 인자(forgetting factor)** 라 한다. 이 절차는 다음 가중 제곱합을 최소화한다.

$$
J_k(\theta)=\sum\lambda^{k-i}\left(y_i-\varphi_i^{\mathsf T}\theta\right)^2+\lambda^k(\theta-\theta_0)^{\mathsf T}P_0^{-1}(\theta-\theta_0)
$$

합은 $i=1$ 부터 $k$ 까지 걸친다. $\lambda\lt 1$ 이면 오래된 관측일수록 가볍게 친다. $\varphi_k=1$ 로 평균을 추정하면 $P_k$ 는 $1-\lambda$ 로 가고 갱신식은 $\theta_k=\theta_{k-1}+(1-\lambda)(y_k-\theta_{k-1})$ 이 된다.

# 성질

## 일괄 최소제곱과 같은 해

$\theta_k$ 는 $J_k$ 의 최소점이고 $P_k^{-1}$ 은 다음 식을 만족한다.

$$
P_k^{-1}=\lambda P_{k-1}^{-1}+\varphi_k\varphi_k^{\mathsf T}=\lambda^kP_0^{-1}+\sum\lambda^{k-i}\varphi_i\varphi_i^{\mathsf T}
$$

합은 $i=1$ 부터 $k$ 까지 걸친다. 귀납법으로 보인다. $J_k$ 의 정규방정식은 $P_k^{-1}\theta_k=\lambda P_{k-1}^{-1}\theta_{k-1}+\varphi_ky_k$ 다. $\lambda P_{k-1}^{-1}=P_k^{-1}-\varphi_k\varphi_k^{\mathsf T}$ 를 넣으면 $\theta_k=\theta_{k-1}+P_k\varphi_k(y_k-\varphi_k^{\mathsf T}\theta_{k-1})$ 이다. $P_k$ 를 [Sherman–Morrison 공식](sherman-morrison.md)으로 $P_{k-1}$ 에서 구하면 정의 절의 $P_k$ 가 나오고, $P_k\varphi_k=K_k$ 다.

## 초기값과 정칙화

$\theta_0=0$, $P_0=\delta^{-1}I$ 로 시작하면 $\lambda=1$ 에서 $\theta_k$ 는 다음 함수의 최소점, 곧 능형회귀의 추정값과 정확히 같다.

$$
\sum\left(y_i-\varphi_i^{\mathsf T}\theta\right)^2+\delta\Vert\theta\Vert^2
$$

합은 $i=1$ 부터 $k$ 까지 걸친다. $\delta$ 를 작게 잡으면 일괄 최소제곱에 가까워지고, 관측이 $p$ 개 모이기 전에도 $P_k$ 가 정의된다.

## 계산량

한 단계는 행렬-벡터 곱과 외적 몇 번이라 $O(p^2)$ 이다. 관측마다 정규방정식을 새로 풀면 $O(p^3)$ 이다. 회귀 벡터가 $(x_k,x_{k-1},\dots,x_{k-p+1})$ 처럼 한 칸씩 밀리는 꼴이면 [격자 필터](lattice-filter.md) 구조로 한 단계를 $O(p)$ 에 하는 구현이 있다[^1].

## 오차 공분산

관측이 $y_k=\varphi_k^{\mathsf T}\theta^\ast+v_k$ 이고 $v_k$ 가 서로 독립, 평균 $0$, 분산 $\sigma^2$ 이며 $\varphi_k$ 가 정해진 값이라 하자. $\lambda=1$, $P_0^{-1}=0$ 이면 $\theta_k$ 는 불편이고 공분산은 $\sigma^2P_k$ 다. 이 경우는 [Kalman 필터](kalman-filter.md)에서 상태 전이를 $I$, 상태 잡음을 $0$ 으로 둔 것과 같고, $P_k$ 가 Kalman 필터의 오차 공분산을 $\sigma^2$ 으로 나눈 것이다.

## 망각 인자와 추적

평균 추정에서 값이 $1$ 인 관측 $100$ 개 뒤에 값이 $2$ 로 바뀌었다고 하자. $\lambda=1$ 이면 $10$ 개를 더 받은 뒤의 추정값은 $(100+20)/110=1.091$ 이다. $\lambda=0.9$ 이면 추정 오차가 단계마다 $0.9$ 배가 되어 $10$ 개 뒤에 $2-0.9^{10}=1.651$ 이다.

## 공분산 폭주

$\lambda\lt 1$ 이고 $\varphi_k=0$ 인 구간이 이어지면 갱신식은 $P_k=P_{k-1}/\lambda$ 라 $P_k$ 가 $\lambda^{-k}$ 배로 커진다. 그 뒤 들어온 관측 하나가 추정값을 크게 흔든다. 이 현상을 **공분산 폭주(covariance windup)** 라 한다. 정보가 들어온 방향만 잊는 방향성 망각이나 $P_k$ 의 고윳값 상한으로 막는다[^2].

# 활용

- 적응 필터. 반향 제거와 채널 등화에서 필터 계수를 표본마다 고친다. [LMS 알고리즘](lms-algorithm.md)(least mean squares)보다 표본당 계산이 $p$ 배 많지만, 입력의 상관행렬 고윳값이 크게 벌어져 있어도 수렴 속도가 거의 그대로다[^1].
- 계통 식별. 과거 입력과 출력을 회귀 벡터로 쓰는 차분방정식의 계수를 운전 중에 추정한다. 추정한 계수로 되먹임 이득을 다시 정하는 [자기 동조 조절기](self-tuning-regulator.md)가 이 추정기를 쓴다[^2].
- 바뀌는 계수의 추정. 계수가 무작위로 걷는다고 보고 상태 잡음을 더하면 Kalman 필터의 갱신식이 되고, 망각 인자 대신 그 잡음의 공분산으로 추적 속도를 정한다.

[^1]: S. Haykin, *Adaptive Filter Theory*, 4th ed., Prentice Hall, 2002.
[^2]: K. J. Åström, B. Wittenmark, *Adaptive Control*, 2nd ed., Addison-Wesley, 1995.

# 연관 문서

## 선수지식

- [선형회귀](linear-regression.md)
- [Sherman–Morrison 공식](sherman-morrison.md)

## 더 알아보기

- [자기 동조 조절기](self-tuning-regulator.md)

#statistics #linear_algebra #signal_processing
