# 대각 음함수 Runge–Kutta 방법

# 개요

**대각 음함수 Runge–Kutta 방법(diagonally implicit Runge–Kutta method, DIRK)** 은 계수 행렬이 하삼각인 음함수 [Runge–Kutta 방법](runge-kutta-methods.md)이다. 미지수가 $1000$ 개인 강성 연립방정식을 2 단 완전 음함수 방법으로 풀면 걸음마다 미지수 $2000$ 개가 얽힌 방정식을 풀어야 한다. 하삼각 계수를 쓰면 단을 하나씩 차례로 풀어 크기 $1000$ 인 방정식 두 개로 나뉘고, 대각 성분을 모두 같게 하면 두 방정식의 계수 행렬도 같아진다.

# 직관

[강성 방정식](stiff-equations.md)은 음함수 방법으로 풀고, 음함수 방법은 걸음마다 단 값에 대한 방정식을 [Newton 법](newton-method.md)으로 푼다. 미지수가 $n$ 개이고 [Jacobi 행렬](jacobian-matrix.md)이 $J$ 일 때, $s$ 단 방법의 단 값은 $sn$ 개의 미지수이고 Newton 법의 계수 행렬은 $sn\times sn$ 이다. 2 단 Radau IIA 방법이면 단 두 개가 서로의 값에 기대므로 이 큰 행렬을 피할 수 없다.

계수 $a\_{ij}$ 가 $j\gt i$ 에서 $0$ 이면 첫째 단은 자기 자신만 포함한다. 첫째 단을 먼저 풀고, 그 값을 넣으면 둘째 단도 자기 자신만 포함한다. 그러면 크기 $n$ 인 방정식 $s$ 개를 차례로 풀고, $i$ 번째 방정식의 계수 행렬은 $I-ha\_{ii}J$ 다. $a\_{ii}$ 를 모두 $\gamma$ 로 같게 두면 행렬 $I-h\gamma J$ 를 한 번 분해해 모든 단에 쓴다.

$x'=-x$, $x(0)=1$ 을 걸음 $1$ 로 한 번 간다. $\gamma=1-1/\sqrt2\approx 0.2929$ 로 두고 첫째 단 $Y_1=1-\gamma Y_1$ 을 풀면 $Y_1=1/(1+\gamma)=0.7735$ 다. 둘째 단 $Y_2=1-(1-\gamma)Y_1-\gamma Y_2$ 를 풀면 $Y_2=0.3504$ 이고, 이것이 $x_1$ 이다. 참값 $e^{-1}=0.3679$ 와의 차는 $0.017$ 로, 같은 계수 행렬 $1+\gamma$ 를 두 번 쓴 계산이 단 하나인 음함수 [Euler 방법](euler-method.md)의 $0.5$ 보다 참값에 훨씬 가깝다.

# 정의

## DIRK 와 SDIRK

Runge–Kutta 방법 문서의 Butcher 표에서 $j\gt i$ 이면 $a\_{ij}=0$ 이고 대각 성분 $a\_{ii}$ 가운데 $0$ 이 아닌 것이 있는 방법을 **대각 음함수 Runge–Kutta 방법** 이라 한다. 단 값은 다음 식을 $i=1,\dots,s$ 의 순서로 풀어 얻는다.

$$
Y_i=x_n+h\sum\_{j\lt i}a\_{ij}f(t_n+c_jh,Y_j)+ha\_{ii}f(t_n+c_ih,Y_i)
$$

대각 성분이 모두 같은 $\gamma\ne 0$ 이면 **SDIRK(singly diagonally implicit Runge–Kutta)** 방법이라 한다.[^1] 첫 단만 $a\_{11}=0$ 이고 나머지 대각 성분이 $\gamma$ 인 방법은 **ESDIRK(explicit first stage SDIRK)** 방법이라 한다.

## 2 단 L-안정 SDIRK

직관 절의 방법은 다음 Butcher 표를 갖는다.

$$
\begin{array}{c|cc}
\gamma & \gamma & 0\cr
1 & 1-\gamma & \gamma\cr
\hline
& 1-\gamma & \gamma
\end{array}
\qquad \gamma=1-\frac{1}{\sqrt2}
$$

$\sum_ib_i=1$ 이고, 차수 2 조건 $\sum_ib_ic_i=\tfrac12$ 는 $2\gamma-\gamma^2=\tfrac12$ 이라 $\gamma=1\pm 1/\sqrt2$ 를 준다. 마지막 행이 $b^{\mathsf T}$ 와 같아 $x\_{n+1}=Y_2$ 다.[^2]

# 성질

## 안정성 함수

시험 방정식 $x'=\lambda x$ 에서 $z=h\lambda$ 로 두면 직관 절의 계산을 그대로 따라 $Y_1=x_n/(1-\gamma z)$ 이고, 2 단 L-안정 SDIRK 방법의 안정성 함수는 다음과 같다.

$$
R(z)=\frac{1+(1-2\gamma)z}{(1-\gamma z)^2}
$$

$\gamma=1-1/\sqrt2$ 이면 A-안정이고, 분자의 차수가 분모보다 낮아 $R(\infty)=0$ 이므로 L-안정이다.[^2] $z=-1$ 을 넣으면 직관 절의 $0.3504$ 가 나온다. 일반적으로 SDIRK 방법의 안정성 함수는 분모가 $(1-\gamma z)^s$ 인 유리함수다.

## 차수와 단 차수의 한계

$s$ 단 SDIRK 방법의 차수는 $s+1$ 을 넘지 못한다.[^3] 안정성 함수가 실수 극 하나만 갖는 유리함수라, $e^z$ 를 근사하는 차수가 $s+1$ 에서 막힌다. 첫 단에서 $a\_{11}c_1=\gamma^2\ne\gamma^2/2$ 이므로 [Runge–Kutta 방법의 차수 감소](runge-kutta-order-reduction.md) 문서의 단 차수가 1 이다. ESDIRK 방법은 첫 단이 $Y_1=x_n$ 이라 단 차수 2 까지 얻는다.

## 계산 비용

미지수 $n$ 개인 계에서 $s$ 단 완전 음함수 방법의 Newton 계수 행렬 $I-hA\otimes J$ 는 크기 $sn$ 이라, 밀집 행렬이면 LU 분해(lower–upper factorization)에 약 $\tfrac23(sn)^3$ 번의 연산이 든다. SDIRK 방법은 크기 $n$ 인 $I-h\gamma J$ 를 한 번 분해해 $\tfrac23n^3$ 번이고, 단마다 삼각 방정식 풀이만 더한다.

# 활용

- 큰 강성 계. 공간을 이산화한 확산 방정식처럼 미지수가 많고 Jacobi 행렬이 성긴 계에서, 행렬 $I-h\gamma J$ 하나만 분해하거나 전처리해 반복법으로 푼다. 단 차수가 1 이라 경계값이 시간에 따라 바뀌는 문제에서는 차수 감소가 나타난다.
- 양함수–음함수 결합. 강성인 항은 ESDIRK 방법으로, 강성이 아닌 항은 같은 $c_i$ 의 양함수 방법으로 처리하는 [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md)(implicit–explicit)이 대류–확산 방정식에 쓰인다.
- 걸음 크기 조절. 같은 단 값으로 차수가 다른 해를 하나 더 만드는 내장 쌍을 붙여 [적응 걸음 크기 조절](adaptive-step-size-control.md)에 쓴다.
- [Rosenbrock 방법](rosenbrock-methods.md)은 SDIRK 방법의 단마다 Newton 반복을 한 번에서 멈춘 것이라 같은 계수 행렬 $I-h\gamma J$ 를 쓴다.

[^1]: R. Alexander, "Diagonally implicit Runge–Kutta methods for stiff O.D.E.'s", *SIAM Journal on Numerical Analysis* 14 (1977), 1006–1021.
[^2]: E. Hairer, G. Wanner, *Solving Ordinary Differential Equations II: Stiff and Differential-Algebraic Problems*, 2nd ed., Springer (1996), IV.6 절. SDIRK 방법과 그 안정성 함수.
[^3]: S. P. Nørsett, A. Wolfbrandt, "Attainable order of rational approximations to the exponential function with only real poles", *BIT* 17 (1977), 200–208.

# 연관 문서

## 선수지식

- [강성 방정식](stiff-equations.md)

## 더 알아보기

- [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md)

#analysis #computation #algorithms
