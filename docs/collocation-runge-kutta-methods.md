# 배치 Runge–Kutta 방법

# 개요

**배치 Runge–Kutta 방법(collocation Runge–Kutta method)** 은 한 걸음마다 다항식 하나를 골라, 걸음 안의 정해 둔 몇 점에서만 그 다항식이 미분방정식을 정확히 만족하게 하는 수치해법이다. $x'=-x$, $x(0)=1$ 을 걸음 $1$ 로 풀 때, 2 차 다항식 $u$ 가 $u(0)=1$ 이고 $t=\tfrac13$ 과 $t=1$ 에서 $u'=-u$ 를 만족하게 하면 $u(1)=4/11\approx 0.3636$ 이 참값 $e^{-1}\approx 0.3679$ 에 가깝다. 이 조건은 [Runge–Kutta 방법](runge-kutta-methods.md)의 계수를 하나로 정하고, 방법의 차수와 안정성은 점을 어디에 두는지로 정해진다.

# 직관

$x'=-x$, $x(0)=1$ 을 $t=0$ 에서 $t=1$ 까지 한 걸음에 간다. 1 차 다항식 $u(t)=1+at$ 를 쓰고 $t=1$ 에서 $u'(1)=-u(1)$ 을 요구하면 $a=-(1+a)$ 라 $a=-\tfrac12$, $u(1)=0.5$ 다. 이것은 음함수 [Euler 방법](euler-method.md)이다.

요구하는 점을 $t=\tfrac12$ 로 옮기면 $a=-(1+a/2)$ 라 $u(1)=\tfrac13$ 이고, 이것은 음함수 중점 방법이다. 참값 $0.3679$ 와의 차는 각각 $0.132$ 와 $0.035$ 다.

점 하나로는 직선밖에 맞출 수 없으니 2 차 다항식 $u(t)=1+\alpha t+\beta t^2$ 을 쓰고 점 둘 $t=\tfrac13$, $t=1$ 에서 $u'=-u$ 를 요구한다. 두 조건은 다음 연립방정식이다.

$$
\begin{aligned}
\alpha+\tfrac23\beta&=-\bigl(1+\tfrac13\alpha+\tfrac19\beta\bigr)\cr
\alpha+2\beta&=-(1+\alpha+\beta)
\end{aligned}
$$

풀면 $\alpha=-\tfrac{10}{11}$, $\beta=\tfrac3{11}$ 이고 $u(1)=\tfrac4{11}=0.3636$ 이다. 참값과의 차가 $0.0042$ 로 줄었다.

두 점을 $\tfrac12\mp\tfrac{\sqrt3}{6}$ 에 두면 $u(1)=\tfrac7{19}=0.3684$ 이고 차는 $0.0005$ 다. 같은 2 차 다항식인데 점의 위치만으로 오차가 여덟 배 차이 난다. 점을 고르는 기준은 [Gauss 구적](gaussian-quadrature.md)에서 나온다.

# 정의

## 배치 다항식

$x'=f(t,x)$ 를 걸음 $h$ 로 푼다. 서로 다른 수 $c_1,\dots,c_s\in\lbrack 0,1\rbrack$ 를 정하고, 다음 조건을 만족하는 차수 $s$ 이하의 다항식 $u$ 를 **배치 다항식(collocation polynomial)** 이라 한다.

$$
\begin{aligned}
&u(t_n)=x_n\cr
&u'(t_n+c_ih)=f\bigl(t_n+c_ih,\thinspace u(t_n+c_ih)\bigr),\qquad i=1,\dots,s
\end{aligned}
$$

$x\_{n+1}=u(t_n+h)$ 로 나아가는 방법을 **배치 방법(collocation method)** 이라 하고, $c_i$ 를 **배치점(collocation point)** 이라 한다. 직관 절의 세 계산은 $c=(1)$, $c=(\tfrac12)$, $c=(\tfrac13,1)$ 인 배치 방법이다.

## Runge–Kutta 계수

$\ell_j$ 를 $c_1,\dots,c_s$ 에서의 Lagrange 기저다항식, 곧 $\ell_j(c_i)$ 가 $i=j$ 일 때 $1$ 이고 아닐 때 $0$ 인 차수 $s-1$ 다항식이라 하자. 배치 방법은 다음 계수의 $s$ 단 Runge–Kutta 방법과 같다.[^1]

$$
a\_{ij}=\int_0^{c_i}\ell_j(\tau)\thinspace d\tau,\qquad b_j=\int_0^1\ell_j(\tau)\thinspace d\tau
$$

$u'$ 는 차수 $s-1$ 이하라 $u'(t_n+\tau h)=\sum_j k_j\ell_j(\tau)$ 이고 $k_j=u'(t_n+c_jh)$ 다. 이것을 $0$ 에서 $c_i$ 와 $1$ 까지 적분하면 위 계수가 나온다. $c=(\tfrac13,1)$ 이면 $\ell_1(\tau)=-\tfrac32(\tau-1)$, $\ell_2(\tau)=\tfrac32(\tau-\tfrac13)$ 이고, 적분하면 다음 Butcher 표가 나온다.

$$
\begin{array}{c|cc}
\tfrac13 & \tfrac5{12} & -\tfrac1{12}\cr
1 & \tfrac34 & \tfrac14\cr
\hline
& \tfrac34 & \tfrac14
\end{array}
$$

## Gauss, Radau IIA, Lobatto IIIA 방법

배치점이 구간 $\lbrack 0,1\rbrack$ 로 옮긴 [Legendre 다항식](legendre-polynomials.md) $P_s(2\tau-1)$ 의 근이면 **$s$ 단 Gauss 방법(Gauss method)** 이다. 이 점들은 $s$ 점 Gauss 구적의 마디다. $s=1$ 이면 $c=(\tfrac12)$ 라 음함수 중점 방법이고, $s=2$ 이면 $c=(\tfrac12-\tfrac{\sqrt3}{6},\thinspace\tfrac12+\tfrac{\sqrt3}{6})$ 이다.

배치점이 $P_s(2\tau-1)-P\_{s-1}(2\tau-1)$ 의 근이면 **$s$ 단 Radau IIA 방법(Radau IIA method)** 이다. 이 점들은 오른쪽 끝점 $1$ 을 마디로 포함하는 Radau 구적의 마디이고, $c_s=1$ 이다. $s=1$ 이면 음함수 Euler 방법이고, $s=2$ 이면 $c=(\tfrac13,1)$ 이라 직관 절과 위 Butcher 표의 방법이다.

배치점이 $0$ 과 $1$ 을 포함하고 나머지가 $P'\_{s-1}(2\tau-1)$ 의 근이면 **$s$ 단 Lobatto IIIA 방법(Lobatto IIIA method)** 이다. $s=2$ 이면 $c=(0,1)$ 이라 사다리꼴 규칙이다.

# 성질

## 단 차수

배치 방법은 단 차수가 $s$ 다. [Runge–Kutta 방법의 차수 감소](runge-kutta-order-reduction.md) 문서의 조건 $C(s)$ 는 $\tau^{k-1}$ $(k\le s)$ 를 $\ell_j$ 로 보간하면 그 다항식 자신이 나온다는 사실에서 바로 나온다.

$$
\sum\_{j=1}^s a\_{ij}c_j^{k-1}=\int_0^{c_i}\sum\_{j=1}^s c_j^{k-1}\ell_j(\tau)\thinspace d\tau=\int_0^{c_i}\tau^{k-1}d\tau=\frac{c_i^k}{k}
$$

거꾸로, $c_i$ 가 서로 다르고 $C(s)$ 를 만족하는 $s$ 단 방법은 배치 방법이다.

## 차수와 구적

배치점과 가중치 $b_j$ 로 만든 구적 공식 $\int_0^1\varphi\approx\sum_jb_j\varphi(c_j)$ 가 차수 $p-1$ 이하의 다항식에서 정확하면, 배치 방법의 차수는 $p$ 다.[^1][^2] 그래서 Gauss 방법은 차수 $2s$, Radau IIA 방법은 차수 $2s-1$, Lobatto IIIA 방법은 차수 $2s-2$ 다.

증명의 요지. 배치 다항식은 $u'=f(t,u)+r(t)$ 를 만족하고, 결손 $r$ 은 배치점에서 $0$ 이다. 비선형 상수변화 공식(Alekseev–Gröbner formula)으로 걸음 끝의 오차를 $r$ 에 대한 적분으로 쓰면, 그 적분을 배치점에서 계산한 구적값이 $0$ 이므로 오차는 구적 오차와 같은 $O(h^{p+1})$ 이다.

직관 절의 2 점 계산이 이것이다. $c=(\tfrac13,1)$ 은 차수 3, Gauss 점은 차수 4 다.

## 안정성 함수

$s$ 단 Gauss 방법의 안정성 함수는 $e^z$ 의 $(s,s)$ [Padé 근사](pade-approximants.md)이고, $s$ 단 Radau IIA 방법의 안정성 함수는 $(s-1,s)$ Padé 근사다.[^2] 2 단이면 다음과 같다.

$$
R\_{\mathrm{Gauss}}(z)=\frac{1+z/2+z^2/12}{1-z/2+z^2/12},\qquad R\_{\mathrm{Radau}}(z)=\frac{1+z/3}{1-2z/3+z^2/6}
$$

$z=-1$ 을 넣으면 $7/19$ 와 $4/11$ 로 직관 절의 값이 나온다. 두 방법 모두 A-안정이다. Gauss 방법은 $R(\infty)=(-1)^s$ 이고, Radau IIA 방법은 분모의 차수가 더 높아 $R(\infty)=0$ 이므로 [강성 방정식](stiff-equations.md) 문서의 L-안정이다.

## 끝점 일치

Radau IIA 방법은 $c_s=1$ 이라 마지막 단 값이 $u(t_n+h)$ 이고, Butcher 표의 마지막 행이 $b^{\mathsf T}$ 와 같다. 이런 방법을 **강성 정확(stiffly accurate)** 이라 한다. 걸음 끝의 값이 단의 방정식을 그대로 만족하므로, 대수 제약식이 섞인 방정식에서 수치해가 제약식을 만족한다.

# 활용

- 강성 문제와 [미분대수방정식](differential-algebraic-equations.md). 3 단 Radau IIA 방법은 차수 5, 단 차수 3, L-안정, 강성 정확이라 강성 방정식과 지표 1 미분대수방정식의 표준 해법이다. Hairer 와 Wanner 의 RADAU5(Radau IIA method of order 5) 프로그램이 이 방법이다.[^2]
- 기하 적분. Gauss 방법은 대수적 안정이고 [심플렉틱 Runge–Kutta 방법](symplectic-runge-kutta-methods.md)이라, 해밀턴 계를 오래 적분할 때 쓴다.
- 경계값 문제. 구간 전체를 나눈 조각마다 배치 조건을 세우고 이음 조건과 경계 조건을 더해 한 번에 푸는 방법이 [사격법](shooting-method.md)의 대안이다. 배치점을 Gauss 점으로 두면 조각 끝점에서 차수 $2s$ 의 정확도가 나온다.[^3]
- 차수 감소. 단 차수가 $s$ 로 높아, 대각 음함수 방법보다 강성일 때의 차수가 덜 떨어진다.

[^1]: A. Guillou, J. L. Soulé, "La résolution numérique des problèmes différentiels aux conditions initiales par des méthodes de collocation", *RAIRO* R-3 (1969), 17–44. K. Wright, "Some relationships between implicit Runge–Kutta, collocation and Lanczos τ methods, and their stability properties", *BIT* 10 (1970), 217–227.
[^2]: E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, 2nd ed., Springer (1996), IV.5 절과 IV.8 절. 배치 방법의 차수, Padé 근사인 안정성 함수, RADAU5.
[^3]: U. M. Ascher, R. M. M. Mattheij, R. D. Russell, *Numerical Solution of Boundary Value Problems for Ordinary Differential Equations*, SIAM (1995), 5 장.

# 연관 문서

## 선수지식

- [Runge–Kutta 방법](runge-kutta-methods.md)
- [Gauss 구적](gaussian-quadrature.md)

## 더 알아보기

- [미분대수방정식의 Runge–Kutta 방법](runge-kutta-methods-for-daes.md)

#analysis #computation #algorithms
