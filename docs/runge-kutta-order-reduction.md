# Runge–Kutta 방법의 차수 감소

# 개요

**Runge–Kutta 방법의 차수 감소(order reduction)** 는 음함수 [Runge–Kutta 방법](runge-kutta-methods.md)을 강성 문제에 쓸 때, 걸음을 줄여도 오차가 그 방법의 차수만큼 빨리 줄지 않는 현상이다. 해가 $\cos t$ 인 방정식을 차수 4 인 방법으로 풀면, 빨리 줄어드는 성분이 없을 때는 걸음을 반으로 줄이면 오차가 $1/16$ 이 되지만, 그런 성분이 강하게 섞이면 오차가 $1/4$ 로만 준다. 이 현상은 한 걸음 안의 중간값이 해를 얼마나 정확히 따라가는지를 나타내는 단 차수로 설명되고, 강성 문제에서 기대할 수 있는 차수도 단 차수로 정해진다.

# 직관

다음 방정식을 생각한다. $\lambda$ 는 음수다.

$$
x'=\lambda(x-\cos t)-\sin t,\qquad x(0)=1
$$

$x=\cos t$ 를 넣으면 양변이 $-\sin t$ 로 같으므로 참해는 $\lambda$ 와 상관없이 $\cos t$ 다. $\lambda=-10^6$ 이면 $\cos t$ 에서 벗어난 성분이 $e^{\lambda t}$ 로 순식간에 사라지는 [강성 방정식](stiff-equations.md)이다.

이 방정식을 2 단 Gauss 방법으로 $t=1$ 까지 푼다. 이 방법은 차수가 4 이고 A-안정이라 큰 걸음에서도 터지지 않는다.

$\lambda=-1$ 이면 오차가 걸음 $0.1$ 에서 $1.28\times 10^{-7}$, 걸음 $0.05$ 에서 $8.02\times 10^{-9}$ 로 $1/16$ 이 된다. $\lambda=-10^6$ 이면 오차가 걸음 $0.1$ 에서 $1.28\times 10^{-4}$, 걸음 $0.05$ 에서 $3.19\times 10^{-5}$ 로 $1/4$ 만 된다. 참해는 같은데 오차는 천 배 크고, 걸음에 대해 차수 2 로 줄어든다.

차이는 한 걸음 안에서 계산하는 중간값에서 나온다. 2 단 Gauss 방법은 걸음 안의 두 시각에서 해를 어림한 중간값 두 개를 쓰고, 이 중간값은 걸음 끝의 값보다 덜 정확하다.

$\lambda$ 가 작으면 중간값의 오차는 $h\lambda$ 배로 작아져서 걸음 끝에 거의 남지 않는다. $\lambda=-10^6$ 이면 $h\lambda$ 가 $-10^5$ 라 중간값의 오차가 줄지 않고 그대로 걸음 끝의 오차가 된다. 그래서 오차가 줄어드는 속도는 방법의 차수가 아니라 중간값의 정확도를 따른다. 이 현상이 차수 감소다.

# 정의

## Prothero–Robinson 시험 방정식

매끄러운 함수 $g$ 와 $\mathrm{Re}\thinspace\lambda\le 0$ 인 복소수 $\lambda$ 에 대해 다음을 **Prothero–Robinson 시험 방정식(Prothero–Robinson test equation)** 이라 한다.[^1]

$$
x'=\lambda\bigl(x-g(t)\bigr)+g'(t),\qquad x(0)=g(0)
$$

참해는 $x=g(t)$ 이고 $\lambda$ 와 무관하다. 직관 절의 방정식은 $g(t)=\cos t$ 인 경우다. 해가 매끄러운 채로 $\vert\lambda\vert$ 만 키울 수 있어서, 오차가 강성에 따라 어떻게 바뀌는지 따로 볼 수 있다. [Runge–Kutta 방법](runge-kutta-methods.md) 문서의 시험 방정식 $x'=\lambda x$ 는 $g=0$ 인 경우라 해가 매끄러운 부분을 갖지 않는다.

## 단 차수

Runge–Kutta 방법 문서의 $s$ 단 방법에서 단 $k_i$ 를 계산할 때 쓰는 값 $x_n+h\sum_j a\_{ij}k_j$ 를 **단 값(stage value)** $Y_i$ 라 한다. $Y_i$ 는 시각 $t_n+c_ih$ 의 해를 어림한 값이다. 계수가 다음을 만족하는 가장 큰 $q$ 를 방법의 **단 차수(stage order)** 라 한다.

$$
\sum\_{j=1}^s a\_{ij}c_j^{k-1}=\frac{c_i^k}{k},\qquad i=1,\dots,s,\quad k=1,\dots,q
$$

이 조건을 $C(q)$ 라 쓴다. $C(q)$ 는 해가 차수 $q$ 이하의 다항식이면 단 값 $Y_i$ 가 시각 $t_n+c_ih$ 의 해와 정확히 같다는 조건이다. 일반적인 매끄러운 해에서는 $Y_i$ 의 한 걸음 오차가 $O(h^{q+1})$ 이다.

음함수 [Euler 방법](euler-method.md)은 $A=(1)$, $c=(1)$ 이라 $C(1)$ 을 만족하고 $C(2)$ 에서 $1\ne\tfrac12$ 라 단 차수가 1 이다. 음함수 중점 방법은 $A=(\tfrac12)$, $c=(\tfrac12)$ 이고 $C(2)$ 에서 $\tfrac14\ne\tfrac18$ 이라 단 차수가 1 이다. 양함수 방법은 $c_1=0$ 이라 둘째 단에서 $a\_{21}c_1=0\ne c_2^2/2$ 이므로, $c_2\ne 0$ 이면 단 차수가 1 이하다.

직관 절의 2 단 Gauss 방법의 Butcher 표는 다음과 같다.

$$
\begin{array}{c|cc}
\tfrac12-\tfrac{\sqrt3}{6} & \tfrac14 & \tfrac14-\tfrac{\sqrt3}{6}\cr
\tfrac12+\tfrac{\sqrt3}{6} & \tfrac14+\tfrac{\sqrt3}{6} & \tfrac14\cr
\hline
& \tfrac12 & \tfrac12
\end{array}
$$

이 표는 $C(2)$ 를 만족하고 $C(3)$ 을 만족하지 않는다. 차수는 4 이고 단 차수는 2 다. [배치 Runge–Kutta 방법](collocation-runge-kutta-methods.md)인 $s$ 단 Gauss 방법과 $s$ 단 Radau IIA 방법은 단 차수가 $s$ 다.[^2]

## 차수 감소

고전적 차수가 $p$ 인 방법을 Prothero–Robinson 시험 방정식에 쓸 때, $z=h\lambda$ 가 커져도 성립하는 전역 오차의 상계가 $O(h^r)$ 이고 $r\lt p$ 이면 그 방법에 **차수 감소(order reduction)** 가 있다고 한다. 직관 절의 2 단 Gauss 방법은 $p=4$, $r=2$ 다.

# 성질

## 한 걸음 오차의 극한

$x_n=g(t_n)$ 에서 한 걸음 간 값과 $g(t\_{n+1})$ 의 차를 한 걸음 오차 $\delta_n$ 이라 한다. $G_i=g(t_n+c_ih)$, $G'\_i=g'(t_n+c_ih)$ 로 두고, 단 값의 결손을 다음과 같이 둔다.

$$
\Delta_i=g(t_n+c_ih)-g(t_n)-h\sum\_{j=1}^s a\_{ij}G'\_j
$$

$C(q)$ 가 성립하면 $\Delta_i=O(h^{q+1})$ 이다. 단 값의 오차 $E=Y-G$ 는 $(I-zA)E=-\Delta$ 를 만족하고, 걸음 끝의 값은 다음과 같다.

$$
x\_{n+1}=g(t_n)+h\thinspace b^{\mathsf T}(\lambda E+G')
$$

그러므로 한 걸음 오차는 다음과 같다.

$$
\delta_n=\Bigl(g(t_n)+h\sum\_{i=1}^s b_iG'\_i-g(t\_{n+1})\Bigr)-z\thinspace b^{\mathsf T}(I-zA)^{-1}\Delta
$$

첫 항은 구적 오차라 $O(h^{p+1})$ 이다. $A$ 가 가역이면 $z\to\infty$ 에서 $z(I-zA)^{-1}\to -A^{-1}$ 이므로 둘째 항은 $b^{\mathsf T}A^{-1}\Delta=O(h^{q+1})$ 로 간다. $\lambda$ 를 고정하고 $h\to 0$ 으로 보내면 둘째 항에 $z=h\lambda$ 가 곱해져 작아지고, 두 항을 함께 전개하면 고전적 차수 $p$ 가 나온다.

## Prothero–Robinson 정리

이 방정식은 선형이라 전역 오차 $e_n=x_n-g(t_n)$ 이 다음을 만족한다. $R$ 은 Runge–Kutta 방법 문서의 안정성 함수다.

$$
e\_{n+1}=R(z)\thinspace e_n+\delta_n
$$

$A$ 가 가역이면 $R(\infty)=1-b^{\mathsf T}A^{-1}\mathbf 1$ 이다. 단 차수 $q$ 인 방법에서 $z\to\infty$ 일 때 다음이 성립한다.[^1][^3]

- $\vert R(\infty)\vert\lt 1$ 이면 $\delta_n$ 이 기하급수적으로 줄어든 합이 되어 $e_n=O(h^{q+1})$ 이다.
- $R(\infty)=1$ 이면 $\delta_n$ 이 $1/h$ 개 쌓여 $e_n=O(h^q)$ 이다.

| 방법 | 차수 p | 단 차수 q | R(∞) | 강성일 때의 차수 |
| --- | --- | --- | --- | --- |
| 2 단 Gauss | 4 | 2 | $1$ | 2 |
| 2 단 Radau IIA | 3 | 2 | $0$ | 3 |
| 2 단 대각 음함수 방법(차수 3) | 3 | 1 | $1-\sqrt3$ | 2 |

2 단 Gauss 방법은 안정성 함수가 다음과 같아 $R(\infty)=1$ 이고, 직관 절에서 차수가 4 에서 2 로 떨어졌다.

$$
R(z)=\frac{1+z/2+z^2/12}{1-z/2+z^2/12}
$$

2 단 Radau IIA 방법은 $q+1=p$ 라 차수 감소가 없다. [대각 음함수 Runge–Kutta 방법](diagonally-implicit-runge-kutta-methods.md) 가운데 대각 성분이 모두 같은 SDIRK(singly diagonally implicit Runge–Kutta) 방법은 첫 단이 $a\_{11}\ne 0$, $c_1=a\_{11}$ 이라 $C(2)$ 의 첫 식 $a\_{11}c_1=c_1^2/2$ 를 만족하지 못해 단 차수가 1 이다.

## B-수렴

[강성 방정식](stiff-equations.md) 문서의 단조 조건을 만족하는 비선형 문제 전체에서, 오차의 상계가 [Jacobi 행렬](jacobian-matrix.md)의 크기와 무관한 상수와 $h^r$ 의 곱이면 방법이 차수 $r$ 로 **B-수렴(B-convergent)** 한다고 한다.[^4] 대수적 안정이고 $A$ 가 가역인 방법은 단 차수를 $q$ 라 할 때 차수 $q$ 로 B-수렴한다.[^3] Prothero–Robinson 시험 방정식은 단조 조건을 만족하는 문제이므로, B-수렴 차수는 위 표의 강성일 때의 차수를 넘지 못한다.

# 활용

- [미분대수방정식](differential-algebraic-equations.md). 작은 $\varepsilon$ 에 대한 $\varepsilon z'=h(y,z)$ 꼴의 특이섭동 문제는 $\varepsilon\to 0$ 에서 지표 1 미분대수방정식이 되고, 대수 변수 $z$ 의 오차 차수는 Prothero–Robinson 정리와 같은 꼴로 단 차수와 $R(\infty)$ 가 정한다.[^3] 그래서 미분대수방정식에는 단 차수가 높고 $R(\infty)=0$ 인 Radau IIA 방법을 쓴다.
- [선의 방법](method-of-lines.md). [열방정식](heat-equation.md)의 경계값이 시간에 따라 바뀌면, 공간을 이산화한 연립 방정식의 경계 근처 성분이 Prothero–Robinson 꼴의 강성 성분이 되어 차수 감소가 나타난다. 단 값에 넣는 경계값을 수정하면 차수를 되찾는다.
- 방법 고르기. 대각 음함수 방법은 단마다 같은 계수행렬 $I-h\gamma J$ 를 써서 [Rosenbrock 방법](rosenbrock-methods.md)처럼 계산이 싸지만, 단 차수가 1 이라 강성이 큰 문제에서 차수가 2 이하로 떨어진다. 높은 정확도가 필요한 강성 문제에는 단 차수가 $s$ 인 Radau IIA 방법을 쓴다.

[^1]: A. Prothero, A. Robinson, "On the stability and accuracy of one-step methods for solving stiff systems of ordinary differential equations", *Mathematics of Computation* 28 (1974), 145–162.
[^2]: J. C. Butcher, "Implicit Runge–Kutta processes", *Mathematics of Computation* 18 (1964), 50–64. 단 차수 조건 C(q) 와 Gauss 방법.
[^3]: E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, 2nd ed., Springer (1996), IV.15 절과 VI.1 절. Prothero–Robinson 방정식의 오차, B-수렴, 특이섭동 문제의 수렴.
[^4]: R. Frank, J. Schneid, C. W. Ueberhuber, "The concept of B-convergence", *SIAM Journal on Numerical Analysis* 18 (1981), 753–780.

# 연관 문서

## 선수지식

- [강성 방정식](stiff-equations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #computation #algorithms
