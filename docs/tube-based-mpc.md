# 관 기반 모형 예측 제어

# 개요

**관 기반 모형 예측 제어(tube-based model predictive control, tube MPC)** 는 크기에 상한이 있는 외란이 들어오는 계에서, 외란이 없다고 놓은 계획 궤적 둘레에 실제 상태가 머무는 띠를 정해 두고 제약을 지키는 [모형 예측 제어](model-predictive-control.md)다. 수레를 벽 바로 앞에 세워 두려 하는데 바람이 매 초 수레를 조금씩 민다. 외란을 무시한 계획은 수레를 벽 위치에 그대로 두고, 바람이 한 번 불면 수레가 벽을 넘는다.

이 방법은 바람이 만들 수 있는 어긋남의 최대 폭을 미리 계산하고, 그 폭만큼 벽을 안쪽으로 옮긴 문제를 푼다. 계획 궤적이 옮긴 벽 안에 있으면 실제 상태는 원래 벽 안에 있다.

# 직관

수레의 위치를 $x_k$ 라 하고, 1초마다 위치를 입력 $u_k$ 만큼 옮길 수 있으며 바람이 $w_k$ 만큼 더 민다. 위치는 다음을 따른다.

$$
x_{k+1}=x_k+u_k+w_k
$$

바람은 $\lvert w_k\rvert\le 0.1$ 이라는 것만 안다. 벽 때문에 $x_k\le 1$ 이어야 하고 입력은 $\lvert u_k\rvert\le 1$ 이다. 수레를 벽에 되도록 가깝게 두고 싶다.

바람을 $0$ 으로 놓고 모형 예측 제어를 쓰면, 예측 모형에서 가장 좋은 상태는 $x=1$, $u=0$ 이다. 수레가 $x=1$ 에 있을 때 바람이 $0.1$ 불면 다음 위치는 $1.1$ 이다. 측정한 뒤 다시 계획해도 이미 벽을 넘었다.

계획과 실제를 나눠 적는다. 바람이 없는 계획 궤적을 $z_{k+1}=z_k+v_k$ 로 두고, 실제 입력은 계획 입력에 어긋남을 줄이는 보정을 더한 $u_k=v_k-0.5(x_k-z_k)$ 로 둔다. 어긋남 $e_k=x_k-z_k$ 는 다음을 따른다.

$$
e_{k+1}=(x_k+u_k+w_k)-(z_k+v_k)=0.5e_k+w_k
$$

$\lvert e_k\rvert\le 0.2$ 이면 $\lvert e_{k+1}\rvert\le 0.1+0.1=0.2$ 다. 어긋남은 한 번 폭 $0.2$ 안에 들어오면 계속 그 안에 있다.

그래서 계획 궤적에는 벽을 $0.2$ 만큼 당긴 $z_k\le 0.8$ 을, 계획 입력에는 보정 몫 $0.5\cdot 0.2=0.1$ 을 남긴 $\lvert v_k\rvert\le 0.9$ 를 조건으로 준다. 계획은 $z=0.8$ 에 머문다. 바람이 매 초 $0.1$ 씩 밀어도 어긋남은 $0$, $0.1$, $0.15$, $0.175$ 로 $0.2$ 에 다가가기만 하므로 실제 위치는 $0.8$, $0.9$, $0.95$, $0.975$ 로 $1$ 을 넘지 않는다.

# 정의

## 집합 연산

$\mathbb R^n$ 의 두 집합 $X$, $Z$ 에 대해, $X$ 의 원소와 $Z$ 의 원소를 더한 점 전체를 **Minkowski 합(Minkowski sum)** 이라 하고 $X\oplus Z$ 로 쓴다. $Z$ 를 평행이동한 $x+Z$ 가 $X$ 에 포함되는 점 $x$ 전체를 **Pontryagin 차(Pontryagin difference)** 라 하고 $X\ominus Z$ 로 쓴다. 직관 절에서 $X=(-\infty,1\rbrack$, $Z=\lbrack -0.2,0.2\rbrack$ 이면 $X\ominus Z=(-\infty,0.8\rbrack$ 이다.

## 강건 불변집합

다음 계에서 외란 $w_k$ 는 유계 집합 $\mathcal W$ 에 든다.

$$
x_{k+1}=Ax_k+Bu_k+w_k
$$

행렬 $K$ 를 $A+BK$ 의 고윳값이 단위원 안에 있게 고른다. 집합 $Z$ 가 다음을 만족하면 $Z$ 를 **강건 양의 불변집합(robust positively invariant set)** 이라 한다.

$$
(A+BK)Z\oplus\mathcal W\subseteq Z
$$

직관 절에서 $A=B=1$, $K=-0.5$, $\mathcal W=\lbrack -0.1,0.1\rbrack$ 이고 $Z=\lbrack -0.2,0.2\rbrack$ 가 이 조건을 만족한다.

## 관 기반 모형 예측 제어

상태 제약 $\mathcal X$ 와 입력 제약 $\mathcal U$ 를 다음으로 조인다.

$$
\bar{\mathcal X}=\mathcal X\ominus Z
$$

$$
\bar{\mathcal U}=\mathcal U\ominus KZ
$$

종단 집합 $\mathcal T\subseteq\bar{\mathcal X}$ 를 하나 정한다. 시각 $k$ 에 실제 상태 $x_k$ 를 측정하면, 계획의 시작점 $z_0$ 과 계획 입력 $v_0,\dots,v_{N-1}$ 을 함께 미지수로 두고 모형 예측 제어와 같은 비용을 최소로 한다. 조건은 $x_k-z_0\in Z$, $z_N\in\mathcal T$ 와 다음 세 가지다.

$$
z_{i+1}=Az_i+Bv_i
$$

$$
z_i\in\bar{\mathcal X}
$$

$$
v_i\in\bar{\mathcal U}
$$

해에서 입력을 $u_k=v_0+K(x_k-z_0)$ 로 정한다. 계획 궤적 $z_i$ 둘레의 집합 $z_i\oplus Z$ 들을 이은 것을 **관(tube)** 이라 한다.

# 성질

## 제약 만족과 재귀적 가능성

종단 집합 $\mathcal T$ 가 외란 없는 계에 대해 모형 예측 제어의 종단 조건을 조인 집합 $\bar{\mathcal X}$, $\bar{\mathcal U}$ 로 만족한다고 하자. 처음 시각에 해가 있으면, $\mathcal W$ 안의 어떤 외란열에 대해서도 모든 시각에 해가 있고 $x_k\in\mathcal X$, $u_k\in\mathcal U$ 다[^1].

증명의 요지. 시각 $k$ 의 해에서 $e=x_k-z_0\in Z$ 이고, 다음 상태와 계획의 차는 $(A+BK)e+w_k$ 이므로 강건 불변성으로 $Z$ 에 든다. 그래서 시각 $k$ 의 계획을 한 칸 민 $z_1$ 과 입력열이 시각 $k+1$ 의 조건을 만족한다. 실제 상태는 $z_0+e\in\bar{\mathcal X}\oplus Z\subseteq\mathcal X$ 이고 실제 입력도 같은 이유로 $\mathcal U$ 에 든다.

## 수렴

모형 예측 제어의 비용 조건을 함께 두면 계획의 시작점 $z_0$ 은 $0$ 으로 수렴하고, 실제 상태는 집합 $Z$ 로 수렴한다[^1]. 외란이 계속 들어오므로 상태가 $0$ 에 멎지는 않는다. 직관 절에서 바람이 매 초 $0.1$ 씩 불면 실제 위치는 $z+0.2$ 로 다가간다.

## 가장 작은 불변집합

$A+BK$ 의 고윳값이 단위원 안에 있으면 다음 집합이 포함관계로 가장 작은 강건 양의 불변집합이다.

$$
Z_\infty=\bigoplus_{i=0}^{\infty}(A+BK)^i\mathcal W
$$

직관 절에서는 어긋남의 최대 폭이 다음과 같으므로 $Z_\infty=\lbrack -0.2,0.2\rbrack$ 이다.

$$
0.1\bigl(1+0.5+0.25+\cdots\bigr)=0.2
$$

일반적으로 $Z_\infty$ 는 다면체가 아니므로 유한 개의 합에 작은 배율을 곱한 다면체로 바깥에서 근사한다[^2].

## 보수성

$K$ 를 크게 잡으면 $Z$ 는 작아지지만 $KZ$ 가 커져 $\bar{\mathcal U}$ 가 작아질 수 있다. 직관 절에서 $K=-1$ 이면 $e_{k+1}=w_k$ 라 $Z=\lbrack -0.1,0.1\rbrack$ 이고 $\bar{\mathcal U}=\lbrack -0.9,0.9\rbrack$ 로, 이 예에서는 $K=-0.5$ 일 때와 같다. $\mathcal W$ 가 너무 크면 $\bar{\mathcal X}$ 나 $\bar{\mathcal U}$ 가 비어 문제가 풀리지 않는다.

$K$ 를 미리 고정하지 않고 지난 외란의 일차식으로 입력을 두는 외란 되먹임 매개화를 쓰면, 되먹임도 예측 문제의 미지수가 되어 볼록 최적화로 함께 고른다. 이 매개화는 [확률적 모형 예측 제어](stochastic-mpc.md)의 외란 되먹임 매개화 절에서 정의한다.

# 활용

- 제약이 빡빡한 공정과 차량. 모형 오차와 측정 잡음을 유계 외란으로 보고 안전 여유를 계산한다. 조인 제약의 여유가 곧 외란이 만들 수 있는 최대 어긋남이다.
- 계산량. 시각마다 푸는 문제는 조인 집합 위의 이차 계획 하나이고, 외란의 모든 경우를 나열하는 min-max 모형 예측 제어보다 미지수가 적다. 집합 $Z$ 와 조인 집합은 미리 한 번 계산한다.
- 비선형 계. 계획 궤적은 비선형 모형으로 구하고 보정 되먹임은 궤적을 따라 일차 근사한 모형으로 설계하는 방식으로 넓혀 쓴다.

[^1]: D. Q. Mayne, M. M. Seron, S. V. Raković, "Robust model predictive control of constrained linear systems with bounded disturbances", *Automatica* 41 (2005), 219–224.
[^2]: S. V. Raković, E. C. Kerrigan, K. I. Kouramas, D. Q. Mayne, "Invariant approximations of the minimal robust positively invariant set", *IEEE Transactions on Automatic Control* 50 (2005), 406–410.

# 연관 문서

## 선수지식

- [모형 예측 제어](model-predictive-control.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #linear_algebra
