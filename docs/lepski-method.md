# Lepski 방법

# 개요

**Lepski 방법(Lepski's method)** 은 띠폭이 다른 추정값 여러 개를 서로 비교해, 편향을 모르는 채로 띠폭을 고르는 규칙이다. [핵밀도추정](kernel-density-estimation.md)의 최적 띠폭에는 밀도의 이계도함수처럼 추정하려는 대상의 모르는 성질이 들어 있어, 공식대로는 띠폭을 정할 수 없다. Lepski 방법은 넓은 띠폭의 추정값이 좁은 띠폭의 추정값들과 잡음의 크기 안에서 일치하는지를 보고, 일치하는 가장 넓은 띠폭을 고른다. 그러면 최적 띠폭을 알았을 때의 오차에 상수와 로그 인자만 곱한 오차를 얻는다.

# 직관

한 점 $x$ 에서 밀도를 띠폭 $1$, $0.5$, $0.25$ 로 추정했더니 $0.20$, $0.36$, $0.40$ 이 나왔다. 띠폭이 좁을수록 창에 드는 표본이 적어 추정값이 많이 흔들린다. 잡음의 표준편차를 차례로 $0.05$, $0.07$, $0.10$ 이라 둔다. 편향은 반대로 띠폭이 좁을수록 작지만, 그 크기는 모른다.

띠폭 $1$ 의 값 $0.20$ 과 띠폭 $0.5$ 의 값 $0.36$ 은 $0.16$ 차이 난다. 띠폭 $0.5$ 의 잡음 $0.07$ 의 두 배 $0.14$ 보다 크다. 둘 다 편향이 작다면 이 차이는 잡음만으로 생겨야 하는데 그러기에는 크다. 그래서 띠폭 $1$ 의 편향이 크다고 판단하고 버린다.

띠폭 $0.5$ 의 값 $0.36$ 과 띠폭 $0.25$ 의 값 $0.40$ 은 $0.04$ 차이 나고, 이것은 $0.10$ 의 두 배 안이다. 더 좁은 띠폭과 어긋나지 않으므로 띠폭 $0.5$ 를 고른다. 띠폭 $0.25$ 는 편향이 더 작을 수 있지만 잡음이 더 크다.

# 정의

## 추정값의 열

띠폭 $h_1\gt h_2\gt\dots\gt h_K$ 에서 얻은 추정값을 $\hat f_1,\dots,\hat f_K$ 라 한다. 참값 $f$ 에 대한 오차를 다음 등식처럼 나눈다.

$$
\hat f_k-f=b_k+\xi_k
$$

$b_k$ 는 편향이고 $\xi_k$ 는 평균이 $0$ 인 잡음이다. 잡음의 크기 $\sigma_k$ 는 알고 $k$ 에 대해 증가한다. 편향의 크기 $\vert b_k\vert$ 는 모르지만 $k$ 에 대해 증가하지 않는다고 놓는다. 핵밀도추정에서는 $\sigma_k$ 가 $1/\sqrt{nh_k}$ 에 비례하고, $f$ 가 두 번 미분가능하면 $\vert b_k\vert$ 가 $h_k^2$ 에 비례한다.

## 선택 규칙

상수 $c\gt 0$ 를 정하고, $j\gt k$ 인 모든 $j$ 에서 다음 부등식이 성립하는 가장 작은 $k$ 를 $\hat k$ 로 고른다.

$$
\vert\hat f_k-\hat f_j\vert\le c\thinspace\sigma_j
$$

그리고 $\hat f_{\hat k}$ 를 추정값으로 쓴다. 이것을 **Lepski 방법** 이라 한다[^1]. 직관 절은 $K=3$, $c=2$ 인 경우다. $k=1$ 은 $j=2$ 에서 $0.16\gt 0.14$ 로 어긋나고, $k=2$ 는 $j=3$ 에서 $0.04\le 0.20$ 이므로 $\hat k=2$ 다.

# 성질

## 신탁 부등식

$\vert b_{k}\vert\le\sigma_{k}$ 를 만족하는 가장 작은 $k$ 를 $k^\ast$ 라 한다. 편향과 잡음이 맞먹는 띠폭이고, 편향을 알았다면 골랐을 띠폭이다.

정리. 모든 $j$ 에서 $\vert\xi_j\vert\le\kappa\sigma_j$ 이고 $c\ge 2+2\kappa$ 이면 다음 부등식이 성립한다.

$$
\vert\hat f_{\hat k}-f\vert\le(c+1+\kappa)\thinspace\sigma_{k^\ast}
$$

증명. $j\gt k^\ast$ 이면 $\vert b_j\vert\le\vert b_{k^\ast}\vert\le\sigma_{k^\ast}\le\sigma_j$ 이므로 다음 부등식이 성립한다.

$$
\vert\hat f_{k^\ast}-\hat f_j\vert\le\vert b_{k^\ast}\vert+\vert b_j\vert+\kappa\sigma_{k^\ast}+\kappa\sigma_j\le(2+2\kappa)\sigma_j
$$

그래서 $k^\ast$ 가 조건을 만족하고 $\hat k\le k^\ast$ 다. $\hat k\lt k^\ast$ 이면 $\hat k$ 의 조건을 $j=k^\ast$ 에 쓴 $\vert\hat f_{\hat k}-\hat f_{k^\ast}\vert\le c\sigma_{k^\ast}$ 와 $\vert\hat f_{k^\ast}-f\vert\le(1+\kappa)\sigma_{k^\ast}$ 를 더하면 된다.

편향을 알고 띠폭 $h_{k^\ast}$ 를 골랐다면 오차는 $(1+\kappa)\sigma_{k^\ast}$ 이하다. 이 정리는 편향을 모르고도 그 오차의 상수배를 얻는다는 한계다.

## 적응의 대가

잡음이 정규분포이면 $K$ 개의 잡음이 모두 $\kappa\sigma_j$ 안에 들 확률은 $\kappa$ 가 $\sqrt{2\log K}$ 보다 클 때 $1$ 에 가깝다. 기대 오차에 대한 한계를 얻으려면 어긋날 확률이 오차보다 작아야 하고, 그러려면 $\kappa$ 를 $\sqrt{\log n}$ 규모로 잡는다. 두 번 미분가능한 밀도들의 모임에서 한 점의 추정 오차의 차수는 $n^{-2/5}$ 대신 $(n/\log n)^{-2/5}$ 가 된다.

Lepski 는 매끄러움의 차수를 모르는 채 한 점에서 추정할 때 이 로그 인자를 어떤 추정량으로도 없앨 수 없음을 보였다[^1]. 적분한 오차로 재면 로그 인자 없이 적응할 수 있다.

## 차수 적응

$f$ 가 $\beta$ 번 미분가능하면 $\vert b_k\vert$ 가 $h_k^\beta$ 에 비례하고 $k^\ast$ 가 $\beta$ 에 따라 달라진다. 선택 규칙은 $\beta$ 를 쓰지 않으므로, 같은 규칙이 모든 $\beta$ 에서 그 $\beta$ 의 최적 띠폭과 같은 차수의 오차를 낸다. 띠폭을 기하수열 $h_k=2^{-k}$ 로 잡으면 $K$ 는 $\log n$ 정도면 충분하다.

# 활용

- 핵 추정량의 띠폭 선택. 핵밀도추정과 [Nadaraya–Watson 추정량](nadaraya-watson-estimator.md)에서 점마다 띠폭을 따로 고르는 데 쓴다. 규칙은 매끄러운 곳에서 넓은 띠폭을, 꺾인 곳 근처에서 좁은 띠폭을 고른다.
- 역문제의 정칙화 매개변수. 정칙화 세기가 다른 해들을 같은 방식으로 비교해, 잡음 수준만 알고 해의 매끄러움을 모를 때 정칙화 세기를 고른다. 이 쓰임에서는 균형 원리(balancing principle)라 부른다.
- 모형 선택. 차원이 다른 모형들을 편향이 작아지는 순서로 늘어놓으면 같은 비교로 모형을 고를 수 있고, [최소최대 하한](minimax-lower-bounds.md)과 맞먹는 적응 오차를 얻는다.

[^1]: O. V. Lepski, "On a problem of adaptive estimation in Gaussian white noise", Theory of Probability and Its Applications 35 (1990), 454–466, https://doi.org/10.1137/1135065

# 연관 문서

## 선수지식

- [핵밀도추정](kernel-density-estimation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
