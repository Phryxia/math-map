# 이동 구간 추정

# 개요

**이동 구간 추정(moving horizon estimation, MHE)** 은 최근 몇 걸음의 측정값만 모아 상태의 궤적을 최소제곱으로 다시 맞추고, 그 끝점을 지금 상태의 추정값으로 쓰는 방법이다. 탱크 안 약품의 농도는 음수일 수 없는데, 잡음 섞인 센서가 $-0.5$ 를 읽으면 [Kalman 필터](kalman-filter.md)의 추정값이 음수로 내려갈 수 있다. 이동 구간 추정은 농도가 $0$ 이상이라는 조건을 최소제곱 문제에 넣어 풀므로 추정값이 조건을 어기지 않는다.

# 직관

탱크의 농도 $x$ 를 측정 직전에 평균 $0.1$, 분산 $1$ 로 예측했고, 센서는 분산 $1$ 의 잡음을 더해 $z=-0.5$ 를 읽었다. Kalman 필터의 갱신은 이득 $1/(1+1)=0.5$ 로 다음 값을 낸다.

$$
\hat x=0.1+0.5\bigl(-0.5-0.1\bigr)=-0.2
$$

이 값은 다음 비용을 가장 작게 하는 $x$ 와 같다. 비용을 $x$ 로 미분해 $0$ 으로 두면 $2x=-0.4$ 이다.

$$
J(x)=(x-0.1)^2+(-0.5-x)^2
$$

농도가 $0$ 이상이라는 조건을 넣고 같은 비용을 최소로 한다. $J$ 는 $x=-0.2$ 에서 가장 작은 포물선이므로, $x\ge 0$ 위에서는 경계 $x=0$ 에서 가장 작다. 추정값은 $0$ 이다.

측정이 여러 번 쌓이면 지난 측정값들도 같은 비용에 넣고 궤적 전체를 맞춘다. 비용과 조건이 커지지 않게 최근 $N$ 걸음만 남기고, 그보다 앞의 정보는 시작점에 대한 비용 한 항으로 줄인다.

# 정의

상태와 관측이 다음 식을 따른다.

$$
\begin{gathered}
x_k=Fx_{k-1}+w_k\cr
z_k=Hx_k+v_k
\end{gathered}
$$

$w_k$ 와 $v_k$ 는 공분산이 $Q$, $R$ 인 잡음이고, 상태는 집합 $\mathcal X$ 에, 잡음 $w_k$ 는 집합 $\mathcal W$ 에 든다고 안다.

시각 $k$ 에 구간 길이 $N$ 의 **이동 구간 추정** 은 구간의 시작 상태 $\chi_{k-N}$ 과 잡음 $\omega_{k-N+1},\dots,\omega_k$ 를 미지수로 두고, $\chi_i=F\chi_{i-1}+\omega_i$ 로 구간의 상태를 정한 뒤 다음 비용을 최소화한다.

$$
\Gamma_{k-N}(\chi_{k-N})+\sum\Bigl(\omega_i^{\mathsf T}Q^{-1}\omega_i+(z_i-H\chi_i)^{\mathsf T}R^{-1}(z_i-H\chi_i)\Bigr)
$$

합은 $i=k-N+1$ 부터 $k$ 까지 걸친다. 조건은 구간의 모든 $i$ 에서 $\chi_i\in\mathcal X$ 이고 $\omega_i\in\mathcal W$ 인 것이다.

해의 끝점 $\chi_k$ 를 추정값 $\hat x_k$ 로 쓰고, 다음 시각에 구간을 한 칸 밀어 다시 푼다. 첫 항 $\Gamma_{k-N}$ 을 **도착 비용(arrival cost)** 이라 하고, 구간 밖으로 밀려난 측정값들의 정보를 시작 상태에 대한 비용으로 줄인 것이다. 흔히 $\Gamma_{k-N}(\chi)=(\chi-\bar x)^{\mathsf T}\Pi^{-1}(\chi-\bar x)$ 의 이차식을 쓰고, $\bar x$ 와 $\Pi$ 는 앞선 추정에서 가져온다.

직관 절은 측정 직전의 예측을 도착 비용 $(x-0.1)^2$ 으로, 측정 한 번을 측정 항 $(-0.5-x)^2$ 으로 두고 $\mathcal X=\lbrack 0,\infty)$ 로 둔 경우다.

# 성질

## Kalman 필터와 맺는 관계

$\mathcal X$ 와 $\mathcal W$ 가 전체 공간이고 잡음이 Gauss 분포이며, 도착 비용의 $\bar x$, $\Pi$ 를 Kalman 필터의 예측 평균과 공분산 $\hat x_{k-N\mid k-N-1}$, $P_{k-N\mid k-N-1}$ 로 두면, 이동 구간 추정의 $\hat x_k$ 는 Kalman 필터의 $\hat x_{k\mid k}$ 와 같다.

증명은 비용이 구간의 상태들에 대한 사후 밀도의 음의 로그에 상수를 더한 것이라는 데서 시작한다. 사후 분포가 Gauss 분포이므로 최솟점은 사후 평균이고, 그 끝점이 [조건부 기댓값](conditional-expectation.md) $\mathbb E\lbrack x_k\mid z_1,\dots,z_k\rbrack$ 이다.

## 도착 비용의 갱신

도착 비용은 보통 이차식 $\Gamma_{k-N}(x)=(x-\bar x)^{\mathsf T}\Pi^{-1}(x-\bar x)$ 로 두고, 구간을 밀 때마다 $\bar x$ 와 $\Pi$ 를 갱신한다. 두 방식이 쓰인다[^2].

**필터 갱신(filtering update)** 은 $\Pi$ 를 Kalman 필터의 예측 공분산과 같은 다음 점화식으로 갱신한다.

$$
\Pi_{+}=F\bigl(\Pi-\Pi H^{\mathsf T}(H\Pi H^{\mathsf T}+R)^{-1}H\Pi\bigr)F^{\mathsf T}+Q
$$

$\bar x$ 는 구간에서 막 빠져나간 측정 하나로 Kalman 갱신과 예측을 한 값이다. 스칼라 $F=H=Q=R=1$ 에서 $\Pi=1$ 로 시작하면 $\Pi$ 는 $1.5$, $1.6$, $1.615$ 로 가고, 극한은 $\Pi^2=\Pi+1$ 의 양의 근 $1.618$ 이다.

**평활 갱신(smoothing update)** 은 한 시각 앞의 구간 문제에서 이미 구한 $x_{k-N}$ 의 추정값을 $\bar x$ 로 쓴다. 이 추정값은 구간에 남아 있는 측정값까지 써서 구한 것이므로, 그 측정값들이 도착 비용과 측정 항에 두 번 들어간다. 평활 갱신은 그 측정값들의 몫을 도착 비용에서 빼는 항을 더해 이 중복을 지운다[^2]. 조건이 있을 때는 평활 갱신이 조건으로 잘린 지난 추정값을 그대로 이어 쓰므로, 필터 갱신보다 조건의 정보를 더 많이 남긴다.

## 이차 계획

$\mathcal X$ 와 $\mathcal W$ 가 일차부등식으로 정해지면 시각마다 푸는 문제는 [이차 계획법](quadratic-programming.md) 문제다. 비용은 미지수의 이차식이고 조건은 일차식이다. 미지수의 수는 구간 길이 $N$ 에 비례하므로 $N$ 을 고정하면 시각마다 같은 크기의 문제를 푼다.

## 안정성

도착 비용이 구간 밖 정보의 참값을 넘지 않게 잡고 계가 관측 가능하면, 잡음이 없을 때 추정 오차는 $0$ 으로 수렴한다[^1]. 도착 비용을 $0$ 으로 두면 구간 밖 정보를 버리는 것이다. 잡음이 없는 선형 계가 관측 가능하고 $N$ 이 상태의 차원 이상이면, 이때도 비용이 $0$ 인 궤적은 참 궤적 하나뿐이어서 추정값이 참값과 같다.

# 활용

- 조건이 있는 추정. 농도, 유량, 개체 수처럼 음수가 될 수 없는 양과 물리적 상한이 있는 양을 추정할 때 쓴다. Kalman 필터 추정값을 조건 안으로 잘라 넣는 것과 달리 지난 추정까지 함께 다시 맞춘다.
- [모형 예측 제어](model-predictive-control.md)와 짝. 모형 예측 제어가 앞으로 $N$ 걸음의 입력을 구하는 문제라면, 이동 구간 추정은 지난 $N$ 걸음의 잡음을 구하는 문제다. 공정 제어에서 두 문제를 같은 풀이기로 시각마다 함께 푼다.
- 비선형 계. 전이와 관측이 비선형이면 시각마다 비선형 최소제곱 문제를 푼다. [확장 Kalman 필터](extended-kalman-filter.md)가 한 번의 일차 근사로 갱신하는 것과 달리 구간 안에서 여러 번 다시 일차 근사한다.

[^1]: C. V. Rao, J. B. Rawlings, D. Q. Mayne, "Constrained state estimation for nonlinear discrete-time systems: stability and moving horizon approximations", *IEEE Transactions on Automatic Control* 48 (2003), 246–258.
[^2]: C. V. Rao, J. B. Rawlings, J. H. Lee, "Constrained linear state estimation—a moving horizon approach", *Automatica* 37 (2001), 1619–1628.

# 연관 문서

## 선수지식

- [Kalman 필터](kalman-filter.md)
- [이차 계획법](quadratic-programming.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #optimization #probability
