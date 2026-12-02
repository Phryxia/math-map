# 턴파이크 성질

# 개요

**턴파이크 성질(turnpike property)** 은 구간이 긴 최적 제어 문제의 최적 궤적이 처음과 끝의 짧은 구간을 빼고는 최적 정상 상태 가까이에 머무는 성질이다. 공장을 20 주 동안 운전해 이윤을 최대로 하는 계획을 세우면, 계획은 처음 몇 주에 가장 좋은 정상 운전으로 옮겨 가고, 그 운전을 이어 가다가, 마지막 몇 주에만 투입을 줄인다. 구간을 40 주로 늘려도 정상 운전에서 벗어난 주의 수는 늘지 않는다.

이 성질이 있으면 긴 구간의 최적 계획을 정상 상태 하나와 양 끝의 짧은 구간으로 나누어 다룰 수 있다. 이름은 두 도시 사이를 갈 때 대부분의 거리를 유료 고속도로(turnpike)로 달린다는 데서 왔다.

# 직관

[경제적 모형 예측 제어](economic-mpc.md)의 공장을 그대로 쓴다. 생산량 $x_k$ 와 투입량 $u_k$ 는 다음을 따른다.

$$
x\_{k+1}=0.5x_k+u_k
$$

매 주의 비용은 투입 비용에서 수입을 뺀 $\ell(x,u)=u^2-x$ 이다. 가장 좋은 정상 운전은 $u=1$, $x=2$ 이고 주당 비용은 $-1$ 이다. 생산량 $3$ 에서 시작해 $N$ 주 동안의 비용 합 $\sum\_{k=0}^{N-1}(u_k^2-x_k)$ 를 최소로 하는 투입을 구한다. 마지막 생산량 $x_N$ 에는 조건을 두지 않는다.

매 주 비용에 $2x_k-2x\_{k+1}$ 을 더하면 그 주의 비용은 $(u_k-1)^2-1$ 이 된다. 더한 값을 $N$ 주에 걸쳐 합하면 $2x_0-2x_N$ 만 남으므로 비용 합은 다음과 같다.

$$
\sum\_{k=0}^{N-1}(u_k^2-x_k)=\sum\_{k=0}^{N-1}(u_k-1)^2-N-2x_0+2x_N
$$

$x_N$ 에서 $u_k$ 의 계수는 $0.5^{N-1-k}$ 이다. 그래서 우변을 $u_k$ 로 미분해 $0$ 으로 두면 최적 투입이 나온다.

$$
u_k=1-0.5^{N-1-k}
$$

마지막 주의 투입 $u\_{N-1}$ 은 $x_N$ 만 바꾸는데 $x_N$ 의 수입은 비용 합에 들어가지 않는다. 그래서 $u\_{N-1}=0$ 이고, 그 앞 주들의 투입도 $0.5$, $0.75$, $0.875$ 로 끝에서부터 줄어든다.

$N=20$ 일 때 생산량은 다음과 같다.

| 주 k | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 |
| ------ | - | - | - | - | - | -- | -- | -- | -- | -- | -- |
| 생산량 | 3.000 | 2.250 | 2.062 | 2.016 | 2.004 | 2.000 | 1.995 | 1.979 | 1.917 | 1.667 | 0.667 |

생산량은 $2$ 로 다가가 한동안 머물다가 끝에서 떨어진다. $2$ 와의 차이가 $0.01$ 을 넘는 주는 처음의 $k=0,\dots,6$ 과 끝의 $k=13,\dots,20$ 으로 15 주다. $N=40$ 에서도 처음 7 주와 끝 8 주로 15 주이고, 늘어난 20 주는 전부 $2$ 가까이에 있다.

# 정의

## 유한 구간 최적 제어 문제

계를 $x\_{k+1}=f(x_k,u_k)$, 상태와 입력의 쌍이 들어갈 집합을 $\mathbb Z$, 매 걸음의 비용을 $\ell(x,u)$ 로 둔다. 처음 상태 $x_0$ 에서 다음 문제의 최적값을 $J_N(x_0)$ 이라 한다.

$$
\begin{aligned}
\text{최소화}\quad &\sum\_{k=0}^{N-1}\ell(x_k,u_k)\cr
\text{조건}\quad &x\_{k+1}=f(x_k,u_k),\quad (x_k,u_k)\in\mathbb Z
\end{aligned}
$$

[경제적 모형 예측 제어](economic-mpc.md)의 예측 문제와 달리 마지막 상태 $x_N$ 에 조건이 없다. $\ell$ 의 부호나 최솟값에 대한 조건도 두지 않는다.

## 턴파이크 성질

최적 정상 상태를 $(x_s,u_s)$ 라 하고, 처음 상태가 들어갈 집합을 $X_0$ 이라 한다. 모든 $\varepsilon\gt 0$ 에 대해 상수 $C(\varepsilon)$ 이 있어, 모든 $N$ 과 모든 $x_0\in X_0$ 에서 최적 궤적이 다음을 만족하면 문제가 **턴파이크 성질(turnpike property)** 을 갖는다고 한다.

$$
\char35{}\bigl\lbrace k\in\lbrace 0,\dots,N\rbrace : \lvert x_k-x_s\rvert\ge\varepsilon\bigr\rbrace\le C(\varepsilon)
$$

좌변은 $x_s$ 에서 $\varepsilon$ 이상 떨어진 시각의 개수다. 직관 절의 공장에서 $x_0=3$, $\varepsilon=0.01$ 이면 $N$ 이 충분히 클 때 이 개수가 15 이다.

## 지수 턴파이크

상수 $C\gt 0$ 과 $0\lt\theta\lt 1$ 이 있어 모든 $N$ 과 $x_0\in X_0$ 에서 최적 궤적이 다음을 만족하면 **지수 턴파이크 성질(exponential turnpike property)** 이라 한다.

$$
\lvert x_k-x_s\rvert\le C\bigl(\theta^k+\theta^{N-k}\bigr)\qquad k=0,\dots,N
$$

공장에서는 직관 절의 투입을 대입해 생산량을 직접 계산할 수 있다.

$$
x_k-2=2^{-k}(x_0-2)-\frac43\cdot 2^{-N}\bigl(2^k-2^{-k}\bigr)
$$

첫째 항은 처음 상태에서 다가가는 구간이고 둘째 항은 끝에서 떠나는 구간이다. 둘째 항의 절댓값은 $\frac43\cdot 2^{-(N-k)}$ 이하이므로 $\theta=0.5$, $C=\max(\lvert x_0-2\rvert,4/3)$ 으로 지수 턴파이크 성질이 성립한다.

# 성질

## 엄격한 소산성과 턴파이크

[경제적 모형 예측 제어](economic-mpc.md)에서 정의한 대로, 저장 함수 $\lambda$ 와 양의 정부호인 $\alpha$ 가 있어 회전한 비용이 다음을 만족한다고 둔다.

$$
L(x,u)=\ell(x,u)-\ell(x_s,u_s)+\lambda(x)-\lambda\bigl(f(x,u)\bigr)\ge\alpha(\lvert x-x_s\rvert)
$$

$\mathbb Z$ 위에서 $\lvert\lambda\rvert\le M$ 이고, 상수 $C_0$ 이 있어 모든 $N$ 과 $x_0\in X_0$ 에서 $J_N(x_0)\le N\ell(x_s,u_s)+C_0$ 이면, 턴파이크 성질이 $C(\varepsilon)=(C_0+2M)/\alpha(\varepsilon)$ 로 성립한다[^1].

증명의 요지. 최적 궤적을 따라 회전한 비용을 더하면 $\lambda$ 의 차가 소거된다.

$$
\sum\_{k=0}^{N-1}L(x_k,u_k)=J_N(x_0)-N\ell(x_s,u_s)+\lambda(x_0)-\lambda(x_N)\le C_0+2M
$$

$\lvert x_k-x_s\rvert\ge\varepsilon$ 인 시각마다 좌변에 $\alpha(\varepsilon)$ 이상이 더해지므로 그런 시각은 $(C_0+2M)/\alpha(\varepsilon)$ 개를 넘지 못한다.

$X_0$ 의 상태를 정해진 걸음 수 안에 정해진 비용 이하로 $x_s$ 로 옮길 수 있으면, 옮긴 뒤 $u_s$ 를 계속 쓸 때 남은 걸음마다 비용이 $\ell(x_s,u_s)$ 이므로 $J_N$ 에 대한 가정이 성립한다. 공장에서는 직관 절의 식에서 $J_N(x_0)-N\ell(x_s,u_s)$ 이 $N$ 이 커질 때 $x_0=3$ 에 대해 $-10/3$ 으로 수렴하므로 유계다.

## 역방향

Grüne 과 Müller 는 정상 상태 근방에서의 제어 가능성 조건 아래에서 턴파이크 성질이 엄격한 소산성을 함의한다는 것을 증명했다[^2]. 그래서 이 조건 아래에서 두 성질은 동치다.

## 지수 턴파이크의 조건

Damm, Grüne, Stieler, Worthmann 은 엄격한 소산성에 지수적 안정화 가능성 조건을 더하면 지수 턴파이크 성질이 성립함을 증명했다[^3]. 공장에서는 정의 절의 식에서 $\theta=0.5$ 가 직접 나온다.

## 연속 시간과 Hamilton 계

연속 시간에서도 같은 현상이 있다. $x'=u$, $x(0)=x(T)=1$ 에서 $\int_0^T(x^2+u^2)\thinspace dt$ 를 최소로 하면 최적 궤적은 $x''=x$ 를 만족한다.

$$
x(t)=\frac{\sinh(T-t)+\sinh t}{\sinh T}
$$

$T=10$ 이면 $x$ 는 $t=0,1,2,5,8,9,10$ 에서 $1$, $0.368$, $0.136$, $0.013$, $0.136$, $0.368$, $1$ 이다. 최적 정상 상태 $0$ 가까이에 머물다 양 끝에서만 $1$ 로 간다.

최적성 조건의 상태와 쌍대 변수 $(x,p)$ 는 선형 Hamilton 계 $x'=-p/2$, $p'=-2x$ 를 따르고, 그 행렬의 고윳값은 $1$ 과 $-1$ 이다. 고윳값이 허수축 위에 없으므로 해는 $e^{-t}$ 로 줄어드는 성분과 $e^{-(T-t)}$ 로 줄어드는 성분의 합이고, 이것이 지수 턴파이크다. Trélat 와 Zuazua 는 비선형 계에서도 정상 상태 문제의 해 근처에서 이 쌍곡성이 성립하면 지수 턴파이크 성질이 성립함을 증명했다[^5].

## 종단 조건 없는 경제적 모형 예측 제어

예측 문제에서 종단 조건 $z_N=x_s$ 를 빼고 유한 구간 최적 제어 문제를 그대로 풀어 첫 입력을 쓰면, 턴파이크 성질과 몇 가지 연속성 조건 아래에서 폐루프 상태는 $x_s$ 의 근방으로 가고, 그 근방의 크기는 $N\to\infty$ 일 때 $0$ 으로 간다[^1].

공장에서 예측 구간이 $N$ 이면 첫 입력은 $u=1-0.5^{N-1}$ 이므로 폐루프는 $x\_{k+1}=0.5x_k+1-0.5^{N-1}$ 이다. 이 폐루프는 $2-2^{-(N-2)}$ 로 수렴한다. $N=10$ 이면 $1.996$ 이다. 예측 궤적의 끝에서 떠나는 구간은 첫 입력에 $0.5^{N-1}$ 만큼만 영향을 준다.

# 활용

- [경제적 모형 예측 제어](economic-mpc.md)에서 종단 조건과 종단 집합을 계산하지 않고 예측 구간을 길게 잡아 안정성과 평균 비용을 보장한다[^1].
- 경제 성장 이론. Dorfman, Samuelson, Solow 가 최적 자본 축적 경로가 긴 계획 기간 동안 균형 성장 경로 가까이에 머문다는 주장에 이 이름을 붙였다[^4].
- 연속 시간 비선형 최적 제어. Trélat 와 Zuazua 는 지수 턴파이크 성질을 증명하고, 긴 구간 문제의 수치 풀이에서 정상 상태 문제의 해로 초기 추정을 만드는 데 썼다[^5].

[^1]: L. Grüne, "Economic receding horizon control without terminal constraints", *Automatica* 49 (2013), 725–734.
[^2]: L. Grüne, M. A. Müller, "On the relation between strict dissipativity and turnpike properties", *Systems & Control Letters* 90 (2016), 45–53.
[^3]: T. Damm, L. Grüne, M. Stieler, K. Worthmann, "An exponential turnpike theorem for dissipative discrete time optimal control problems", *SIAM Journal on Control and Optimization* 52 (2014), 1935–1957.
[^4]: R. Dorfman, P. A. Samuelson, R. M. Solow, *Linear Programming and Economic Analysis*, McGraw-Hill (1958).
[^5]: E. Trélat, E. Zuazua, "The turnpike property in finite-dimensional nonlinear optimal control", *Journal of Differential Equations* 258 (2015), 81–114.

# 연관 문서

## 선수지식

- [경제적 모형 예측 제어](economic-mpc.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
