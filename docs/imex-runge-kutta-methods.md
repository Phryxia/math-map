# IMEX Runge–Kutta 방법

# 개요

**IMEX Runge–Kutta 방법(implicit–explicit Runge–Kutta method)** 은 미분방정식의 우변을 강성인 항과 강성이 아닌 항으로 나누어, 강성인 항만 음함수로, 나머지는 양함수로 처리하는 [Runge–Kutta 방법](runge-kutta-methods.md)이다. 막대를 따라 열이 퍼지면서 각 점에서 화학 반응이 일어나면, 열 확산 항은 격자가 촘촘할수록 강성이 커지고 반응 항은 비선형이다. 확산 항만 음함수로 풀면 걸음마다 선형 연립방정식 하나를 풀 뿐 Newton 반복이 필요 없고, 걸음 크기도 확산의 강성에 묶이지 않는다.

# 직관

$x'=-100x+x$ 를 걸음 $h=0.1$ 로 푼다. 참해는 걸음마다 $e^{-9.9}\approx 5\times 10^{-5}$ 배로 준다. 양함수 [Euler 방법](euler-method.md)은 걸음마다 $1+h(-100+1)=-8.9$ 배라 터진다. 음함수 Euler 방법은 $1/(1+9.9)=0.092$ 배라 줄지만, 둘째 항이 $x$ 가 아니라 반응 속도 같은 비선형 함수이면 걸음마다 비선형 방정식을 풀어야 한다.

강성은 $-100x$ 에서만 나오므로 그 항만 걸음 끝 값으로 쓰고 둘째 항은 걸음 처음 값으로 쓴다.

$$
x\_{n+1}=x_n+h\thinspace x_n-100h\thinspace x\_{n+1}
$$

$x\_{n+1}$ 에 대한 일차방정식이라 배율 $(1+h)/(1+100h)=0.1$ 을 곱하고 줄어든다. 둘째 항이 비선형이어도 걸음 처음 값에서 계산하므로 풀어야 할 식은 여전히 일차방정식이다. 이것이 IMEX Euler 방법이고, 이 생각을 여러 단으로 넓힌 것이 IMEX Runge–Kutta 방법이다.

# 정의

## 가법 분할

우변이 두 항의 합인 다음 방정식을 생각한다. $f$ 는 강성이 아닌 항, $g$ 는 강성인 항이다.

$$
x'=f(t,x)+g(t,x)
$$

$f$ 에는 양함수 Runge–Kutta 방법 $(A,b,c)$ 를, $g$ 에는 [대각 음함수 Runge–Kutta 방법](diagonally-implicit-runge-kutta-methods.md) $(\tilde A,\tilde b,\tilde c)$ 를 쓴다. $j\ge i$ 이면 $a\_{ij}=0$ 이고, $j\gt i$ 이면 $\tilde a\_{ij}=0$ 이다. 단 값과 다음 값은 다음과 같다.

$$
\begin{aligned}
&Y_i=x_n+h\sum\_{j\lt i}a\_{ij}f(t_n+c_jh,Y_j)+h\sum\_{j\le i}\tilde a\_{ij}g(t_n+\tilde c_jh,Y_j)\cr
&x\_{n+1}=x_n+h\sum\_{i=1}^s b_if(t_n+c_ih,Y_i)+h\sum\_{i=1}^s\tilde b_ig(t_n+\tilde c_ih,Y_i)
\end{aligned}
$$

이 두 Butcher 표의 짝을 **IMEX Runge–Kutta 방법** 이라 한다.[^1] 단마다 $Y_i-h\tilde a\_{ii}g(Y_i)$ 를 앞 단에서 이미 구한 값과 같게 하는 방정식만 풀면 되고, $g$ 가 선형이면 선형 연립방정식이다. 직관 절의 IMEX Euler 방법은 양함수 Euler 방법과 음함수 Euler 방법의 짝이다.

## 2 차 IMEX 방법

$\gamma=1-1/\sqrt2$, $\delta=-1/\sqrt2$ 로 두면 다음 짝은 차수 2 다.[^1] 왼쪽이 $f$ 에 쓰는 양함수 표, 오른쪽이 $g$ 에 쓰는 음함수 표다.

$$
\begin{array}{c|ccc}
0 & 0 & 0 & 0\cr
\gamma & \gamma & 0 & 0\cr
1 & \delta & 1-\delta & 0\cr
\hline
& \delta & 1-\delta & 0
\end{array}
\qquad
\begin{array}{c|ccc}
0 & 0 & 0 & 0\cr
\gamma & 0 & \gamma & 0\cr
1 & 0 & 1-\gamma & \gamma\cr
\hline
& 0 & 1-\gamma & \gamma
\end{array}
$$

오른쪽 표는 대각 음함수 Runge–Kutta 방법 문서의 2 단 L-안정 방법 앞에 양함수 단 하나를 붙인 것이다.

# 성질

## 차수 조건

IMEX 방법이 차수 $p$ 이려면 두 표가 각각 차수 $p$ 여야 하고, 두 표의 계수가 섞인 결합 조건도 성립해야 한다. 차수 2 의 결합 조건은 다음 둘이다.

$$
\sum_ib_i\tilde c_i=\frac12,\qquad \sum_i\tilde b_ic_i=\frac12
$$

$c=\tilde c$ 이면 이 조건은 각 표의 조건 $\sum_ib_ic_i=\tfrac12$, $\sum_i\tilde b_i\tilde c_i=\tfrac12$ 와 같아진다. 위의 2 차 방법은 $c=\tilde c=(0,\gamma,1)$ 이고, $(1-\delta)\gamma=\tfrac12$ 와 $2\gamma-\gamma^2=\tfrac12$ 가 $\delta$ 와 $\gamma$ 를 정한다. 차수 3 부터는 $c=\tilde c$ 여도 따로 성립시켜야 하는 결합 조건이 생긴다.[^2]

## 선형 안정성

$f=\mu x$, $g=\lambda x$ 로 두고 $z_E=h\mu$, $z_I=h\lambda$ 라 하면, IMEX Euler 방법은 걸음마다 다음 배율을 곱한다.

$$
R(z_E,z_I)=\frac{1+z_E}{1-z_I}
$$

$\mathrm{Re}\thinspace z_I\le 0$ 이면 분모의 절댓값이 $1$ 이상이므로, $\vert 1+z_E\vert\le 1$ 이기만 하면 $z_I$ 가 아무리 커도 $\vert R\vert\le 1$ 이다. 걸음 크기는 양함수 부분의 안정 영역으로만 묶인다. 단, $g$ 의 [Jacobi 행렬](jacobian-matrix.md)과 $f$ 의 Jacobi 행렬이 교환하지 않는 계에서는 이 스칼라 분석이 그대로 성립하지 않는다.

# 활용

- 반응–확산 방정식. [선의 방법](method-of-lines.md)으로 [열방정식](heat-equation.md)에 반응 항이 붙은 식을 이산화하면 확산 행렬은 선형이고 강성이며 반응 항은 비선형이고 강성이 아니다. 확산을 음함수로 풀어 걸음마다 성긴 선형 연립방정식 하나만 푼다.
- 대류–확산과 유체. [Navier–Stokes 방정식](navier-stokes-equations.md)의 점성 항을 음함수로, 비선형 대류 항을 양함수로 처리한다. 걸음 크기는 대류의 Courant–Friedrichs–Lewy 조건(Courant–Friedrichs–Lewy condition)으로만 정해진다.
- 완화 계와 점근 보존. 이완 시간 $\varepsilon$ 이 작은 운동 방정식에서 이완 항을 음함수로 두면, $\varepsilon\to 0$ 에서 수치 방법이 극한 방정식의 수치 방법이 된다. 이 성질을 가진 방법을 [점근 보존 방법](asymptotic-preserving-schemes.md)이라 한다.[^2]

[^1]: U. M. Ascher, S. J. Ruuth, R. J. Spiteri, "Implicit-explicit Runge–Kutta methods for time-dependent partial differential equations", *Applied Numerical Mathematics* 25 (1997), 151–167.
[^2]: L. Pareschi, G. Russo, "Implicit-explicit Runge–Kutta schemes and applications to hyperbolic systems with relaxation", *Journal of Scientific Computing* 25 (2005), 129–155.

# 연관 문서

## 선수지식

- [대각 음함수 Runge–Kutta 방법](diagonally-implicit-runge-kutta-methods.md)

## 더 알아보기

- [점근 보존 방법](asymptotic-preserving-schemes.md)

#analysis #computation #algorithms
