# 미분대수방정식의 Runge–Kutta 방법

# 개요

**미분대수방정식의 Runge–Kutta 방법(Runge–Kutta methods for differential-algebraic equations)** 은 음함수 [Runge–Kutta 방법](runge-kutta-methods.md)의 단마다 대수 제약식을 함께 풀어, 도함수가 없는 식이 섞인 연립방정식을 한 걸음씩 푸는 방법이다. $x'=y$ 와 $0=x+y-\cos t$ 를 함께 만족하는 $x$, $y$ 를 구할 때, 차수 4 인 2 단 Gauss 방법을 그대로 쓰면 $x$ 는 차수 4 로 맞지만 $y$ 는 차수 2 로만 맞는다. 대수 변수의 값을 걸음 끝에서 어떻게 정하는지와 방법의 단 차수가 이 차이를 정하고, 단 차수가 높고 마지막 단이 걸음 끝인 Radau IIA 방법을 쓰면 두 변수 모두 방법의 차수로 맞는다.

# 직관

다음 계를 푼다.

$$
x'=y,\qquad 0=x+y-\cos t,\qquad x(0)=y(0)=\tfrac12
$$

둘째 식을 $y$ 에 대해 풀면 $x'=\cos t-x$ 라는 [상미분방정식](ordinary-differential-equations.md)이 되고, 해는 $x=\tfrac12(\cos t+\sin t)$, $y=\tfrac12(\cos t-\sin t)$ 다. 둘째 식은 $y$ 로 바로 풀리므로 [미분대수방정식](differential-algebraic-equations.md) 문서의 지표가 $1$ 이다.

[배치 Runge–Kutta 방법](collocation-runge-kutta-methods.md) 문서의 2 단 Gauss 방법을 쓴다. 단마다 $X_i=x_n+h\sum_j a\_{ij}Y_j$ 와 $0=X_i+Y_i-\cos(t_n+c_ih)$ 를 함께 풀고, $x\_{n+1}=x_n+h\sum_ib_iY_i$ 로 나아간다. $y\_{n+1}$ 은 단 값 $Y_i$ 의 일차결합으로 만든다. 그 계수는 정의 절의 직접 방법이 정한다. $t=1$ 에서의 오차는 다음과 같다.

| 걸음 | x 의 오차 | y 의 오차 |
| --- | --- | --- |
| $0.1$ | $3.07\times 10^{-8}$ | $1.28\times 10^{-4}$ |
| $0.05$ | $1.92\times 10^{-9}$ | $3.19\times 10^{-5}$ |

걸음을 반으로 줄이면 $x$ 의 오차는 $1/16$, $y$ 의 오차는 $1/4$ 이 된다. 제약식 $0=x+y-\cos t$ 는 $\varepsilon y'=-(x+y-\cos t)$ 에서 $\varepsilon\to 0$ 으로 보낸 극한이라, 강성이 무한히 큰 방정식에 해당한다. $y$ 가 잃은 차수는 [Runge–Kutta 방법의 차수 감소](runge-kutta-order-reduction.md) 문서의 Prothero–Robinson 시험 방정식에서 $\vert\lambda\vert$ 가 클 때 잃는 차수와 같다.

$y\_{n+1}$ 을 일차결합으로 만들지 않고 걸음 끝 $t\_{n+1}$ 에서 제약식을 풀어 정하면, $y$ 의 오차가 $3.07\times 10^{-8}$ 과 $1.92\times 10^{-9}$ 로 $x$ 와 같은 차수 4 가 된다.

# 정의

## 단의 방정식

미분대수방정식 문서의 반양함수 꼴 $x'=f(x,y)$, $0=g(x,y)$ 에서 $\partial g/\partial y$ 가 가역인 지표 $1$ 계를 생각한다. 계수 $A$ 가 가역인 $s$ 단 Runge–Kutta 방법에서 단 값 $X_i$, $Y_i$ 는 다음 연립방정식의 해다.

$$
\begin{aligned}
&X_i=x_n+h\sum\_{j=1}^s a\_{ij}f(X_j,Y_j)\cr
&0=g(X_i,Y_i),\qquad i=1,\dots,s
\end{aligned}
$$

미분 변수는 $x\_{n+1}=x_n+h\sum_ib_if(X_i,Y_i)$ 로 나아간다.

## 직접 방법과 사영 방법

대수 변수를 다음 식으로 정하는 것을 **직접 방법(direct approach)** 이라 한다. $\omega\_{ij}$ 는 $A^{-1}$ 의 성분이고 $R(\infty)=1-b^{\mathsf T}A^{-1}\mathbf 1$ 이다.

$$
y\_{n+1}=R(\infty)\thinspace y_n+\sum\_{i,j=1}^s b_i\omega\_{ij}Y_j
$$

이 식은 $\varepsilon y'=g(x,y)$ 에 Runge–Kutta 방법을 쓰고 $\varepsilon\to 0$ 으로 보낸 결과다. 대수 변수를 $0=g(x\_{n+1},y\_{n+1})$ 을 풀어 정하는 것을 **사영 방법(state space approach)** 이라 한다. 직관 절의 두 계산이 각각 직접 방법과 사영 방법이다.

## 강성 정확

배치 Runge–Kutta 방법 문서의 강성 정확 방법은 $b_i=a\_{si}$ 이라 $x\_{n+1}=X_s$ 이고, 직접 방법이 $y\_{n+1}=Y_s$ 를 준다. $(X_s,Y_s)$ 는 단의 방정식에서 $g(X_s,Y_s)=0$ 을 만족하므로 두 방법이 같은 값을 준다. Radau IIA 방법이 이런 방법이다.

# 성질

## 수렴 차수

차수 $p$, 단 차수 $q$ 인 방법을 지표 $1$ 계에 직접 방법으로 쓰면, 미분 변수의 전역 오차는 $O(h^p)$ 이고 대수 변수의 전역 오차는 $O(h^r)$ 이다.[^1]

- 강성 정확이면 $r=p$ 다.
- $-1\le R(\infty)\lt 1$ 이면 $r=\min(p,q+1)$ 이다.
- $R(\infty)=1$ 이면 $r=\min(p-1,q)$ 이다.

2 단 Gauss 방법은 $p=4$, $q=2$, $R(\infty)=1$ 이라 $r=2$ 이고, 직관 절의 표가 이것이다. 사영 방법에서는 $y\_{n+1}$ 이 음함수 정리(implicit function theorem)로 $x\_{n+1}$ 의 매끄러운 함수이므로 대수 변수의 오차도 $O(h^p)$ 다.

증명의 요지. 대수 변수의 단 값 오차는 Runge–Kutta 방법의 차수 감소 문서의 단 값 결손 $\Delta$ 에 $A^{-1}$ 을 곱한 꼴이라 $O(h^q)$ 이고, 직접 방법의 점화식이 이 오차를 $R(\infty)$ 배씩 쌓는다. $\vert R(\infty)\vert\lt 1$ 이면 쌓인 합이 기하급수로 줄어 한 차수를 더 얻고, $R(\infty)=1$ 이면 얻지 못한다.

## 지표 2 계

$\partial g/\partial y=0$ 이고 $\frac{\partial g}{\partial x}\frac{\partial f}{\partial y}$ 가 가역인 지표 $2$ 계(Hessenberg 꼴)에서, $s$ 단 Radau IIA 방법은 미분 변수가 차수 $2s-1$, 대수 변수가 차수 $s$ 로 수렴한다.[^1][^2]

# 활용

- 강성 문제와 제약이 섞인 계. 3 단 Radau IIA 방법을 쓰는 RADAU5(Radau IIA method of order 5) 프로그램은 질량 행렬이 특이한 $Mx'=f(t,x)$ 꼴을 받아, 지표 $3$ 까지의 계를 푼다.[^2] [후진 차분 공식](backward-differentiation-formulas.md)을 쓰는 DASSL(differential algebraic system solver)과 함께 미분대수방정식을 푸는 대표적인 프로그램이다.
- 다물체 역학. 관절로 이은 강체의 운동방정식은 지표 $3$ 계이고, 지표를 $2$ 로 낮춘 뒤 Radau IIA 방법이나 [분할 Runge–Kutta 방법](partitioned-runge-kutta-methods.md)의 Lobatto IIIA–IIIB 쌍으로 푼다.
- 특이섭동 문제. 작은 $\varepsilon$ 에 대한 $\varepsilon y'=g(x,y)$ 는 $\varepsilon\to 0$ 에서 지표 $1$ 계가 되고, 수렴 차수 절의 $r$ 이 $\varepsilon$ 과 무관한 대수 변수 오차의 차수가 된다.[^1]

[^1]: E. Hairer, C. Lubich, M. Roche, *The Numerical Solution of Differential-Algebraic Systems by Runge–Kutta Methods*, Lecture Notes in Mathematics 1409, Springer (1989).
[^2]: E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, 2nd ed., Springer (1996), VI.1 절과 VII.4 절. 지표 1 계의 직접 방법과 사영 방법, 지표 2 계의 수렴, RADAU5.

# 연관 문서

## 선수지식

- [미분대수방정식](differential-algebraic-equations.md)
- [배치 Runge–Kutta 방법](collocation-runge-kutta-methods.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #computation #algorithms
