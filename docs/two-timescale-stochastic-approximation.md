# 두 시간 스케일 확률근사

# 개요

**두 시간 스케일 확률근사(two-timescale stochastic approximation)** 는 서로의 값을 쓰는 두 [확률근사](stochastic-approximation.md) 반복에 크기 차이가 커지는 보폭을 주어, 빠른 쪽이 느린 쪽의 현재 값에 맞춰 먼저 수렴하게 하는 방법이다. 가격을 바꿔 가며 평균 수요의 제곱이 $1$ 이 되는 가격을 찾을 때, 수요 관측 하나를 제곱해 쓰면 잡음의 분산만큼 치우친 가격으로 간다. 평균 수요를 빠른 반복으로 추정하고 그 추정값으로 가격을 느리게 고치면, 두 반복을 따로 떼어 [확률근사의 상미분방정식 방법](ode-method.md)으로 분석해 바른 가격으로 가는 것을 보인다.

# 직관

가격이 $y$ 일 때 수요 $Z$ 는 평균이 $3-y$ 이고 분산이 $1/4$ 이다. 평균 수요의 제곱이 $1$ 이 되는 가격, 곧 $(3-y)^2=1$ 이고 $y\lt 3$ 인 $y=2$ 를 찾는다. 수요를 하나 볼 때마다 $Z^2-1$ 만큼 가격을 올리는 반복은 $\mathbb E\lbrack Z^2\rbrack=(3-y)^2+1/4$ 의 근으로 가므로 $(3-y)^2=3/4$, $y=3-\sqrt3/2\approx 2.13$ 에 멈춘다. 관측의 제곱은 평균의 제곱이 아니라서 치우친다.

평균 수요를 따로 추정하는 반복 $x$ 를 둔다. $x$ 는 관측 $Z$ 쪽으로 보폭 $a_n$ 만큼 옮기고, 가격은 $x^2-1$ 쪽으로 보폭 $b_n$ 만큼 옮긴다.

$$x_{n+1}=x_n+a_n(Z_n-x_n),\qquad y_{n+1}=y_n+b_n(x_n^2-1)$$

$b_n/a_n\to 0$ 이면 가격이 조금 움직이는 동안 $x$ 는 여러 걸음을 걷는다. $x$ 의 눈으로 보면 가격이 멈춰 있으므로 $x$ 는 현재 가격의 평균 수요 $3-y_n$ 에 붙는다. 가격의 눈으로 보면 $x$ 가 이미 $3-y_n$ 이므로 가격은 $\dot y=(3-y)^2-1$ 을 따라 $2$ 로 간다.

# 정의

다음 두 반복을 **두 시간 스케일 확률근사** 라 한다[^1].

$$\begin{aligned}x_{n+1}&=x_n+a_n\bigl(h(x_n,y_n)+M_{n+1}\bigr)\cr y_{n+1}&=y_n+b_n\bigl(g(x_n,y_n)+N_{n+1}\bigr)\end{aligned}$$

$M_{n+1}$, $N_{n+1}$ 은 martingale 차분이고, 보폭은 다음을 만족한다.

$$\sum_n a_n=\sum_n b_n=\infty,\qquad \sum_n(a_n^2+b_n^2)\lt\infty,\qquad \frac{b_n}{a_n}\to 0$$

$x$ 를 **빠른 반복(fast iterate)**, $y$ 를 **느린 반복(slow iterate)** 이라 한다. 직관 절에서는 $h(x,y)=3-y-x$, $M_{n+1}=Z_n-(3-y_n)$, $g(x,y)=x^2-1$, $N_{n+1}=0$ 이다. $a_n=n^{-0.6}$, $b_n=1/n$ 이 보폭 조건을 만족한다.

# 성질

## Borkar 정리

정리(Borkar)[^1]. $h$, $g$ 가 [Lipschitz 사상](lipschitz-maps.md)이고 잡음이 확률근사의 상미분방정식 방법의 Benaïm 정리와 같은 분산 조건을 만족하며 $\sup_n(\Vert x_n\Vert+\Vert y_n\Vert)\lt\infty$ 가 거의 확실하게 성립한다고 하자. 다음 두 조건 아래 $(x_n,y_n)\to(\lambda(y^\ast),y^\ast)$ 가 거의 확실하게 성립한다.

- 각 $y$ 에서 $\dot x=h(x,y)$ 가 전역 점근 안정인 평형점 $\lambda(y)$ 를 갖고, $\lambda$ 는 Lipschitz 사상이다.
- $\dot y=g(\lambda(y),y)$ 가 전역 점근 안정인 평형점 $y^\ast$ 를 갖는다.

직관 절에서는 $\lambda(y)=3-y$ 이고 느린 방정식이 $\dot y=(3-y)^2-1$ 이다. 이 방정식은 $y\lt 3$ 에서 평형점 $2$ 로 모이므로, 가격을 $3$ 보다 작은 구간에 묶어 두는 사영을 더하면 $(x_n,y_n)\to(1,2)$ 다.

증명의 요지. 빠른 시간 $s_n=\sum_{k\lt n}a_k$ 로 보면 $y$ 의 걸음은 $b_n=(b_n/a_n)a_n$ 이라 $0$ 으로 가는 몫이 곱해진 것이고, $(x,y)$ 의 보간 경로는 $\dot x=h(x,y)$, $\dot y=0$ 의 점근 유사 궤적이다. 그래서 $\Vert x_n-\lambda(y_n)\Vert\to 0$ 이다. 느린 시간 $t_n=\sum_{k\lt n}b_k$ 로 보면 $y$ 의 반복은 $g(\lambda(y_n),y_n)$ 에 $0$ 으로 가는 오차를 더한 확률근사이고, 같은 방법을 다시 쓰면 $y_n\to y^\ast$ 다.

## 한 시간 스케일과의 차이

$a_n=b_n$ 이면 $(x,y)$ 는 결합된 방정식 $\dot x=h(x,y)$, $\dot y=g(x,y)$ 를 따른다. 이 방정식이 평형점으로 모이는지를 보이려면 두 변수를 함께 다루는 Lyapunov 함수가 있어야 한다. 보폭을 갈라 두면 $y$ 를 고정한 방정식과 $x=\lambda(y)$ 를 넣은 방정식을 하나씩 보면 된다.

# 활용

- [행위자–비평자](actor-critic.md). 비평자가 빠른 반복으로 현재 정책의 가치를 추정하고, 행위자가 느린 반복으로 그 추정값을 쓴 정책 경사를 따른다. 수렴 증명이 Borkar 정리를 쓴다.
- 이중 수준 최적화. 안쪽 문제의 해 $\lambda(y)$ 를 빠른 반복으로 따라가며 바깥 변수 $y$ 를 느리게 고치는 확률적 방법의 분석에 같은 분리를 쓴다.
- 직관 절처럼 평균의 비선형 함수를 목표로 하는 반복. 관측 하나로는 불편 추정이 되지 않는 $f(\mathbb E\lbrack Z\rbrack)$ 를 빠른 평균으로 대신한다.

[^1]: V. S. Borkar, *Stochastic approximation with two time scales*, Systems Control Lett. **29** (1997), 291–294.

# 연관 문서

## 선수지식

- [확률근사의 상미분방정식 방법](ode-method.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #optimization #machine_learning
