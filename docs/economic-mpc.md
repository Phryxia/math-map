# 경제적 모형 예측 제어

# 개요

**경제적 모형 예측 제어(economic model predictive control, economic MPC)** 는 목표 상태와의 거리 대신 이윤이나 에너지 비용 같은 실제 운전 비용을 그대로 최소화하는 [모형 예측 제어](model-predictive-control.md)다. 공장의 생산량을 정할 때, 많이 만들수록 수입이 늘고 기계를 세게 돌릴수록 전기 요금이 늘어난다. 이 비용을 그대로 목적함수에 넣으면 비용이 목표 상태에서 가장 작다는 보장이 없어서, 모형 예측 제어의 안정성 증명이 쓰던 최적값을 Lyapunov 함수로 쓸 수 없다.

이 방법은 시각마다 더하는 비용에 상태의 함수 하나의 차이를 더해 비용을 회전시킨다. 회전한 비용은 최적해를 바꾸지 않고 목표 상태에서 가장 작아지므로, 그 최적값이 [Lyapunov 안정성](lyapunov-stability.md)의 Lyapunov 함수가 된다.

# 직관

공장의 생산량을 $x_k$, 투입량을 $u_k$ 라 하고 생산량은 다음을 따른다.

$$
x\_{k+1}=0.5x_k+u_k
$$

매 시각 투입에 $u_k^2$ 의 비용이 들고 생산량 $x_k$ 만큼 수입이 생겨, 그 시각의 비용은 $\ell(x,u)=u^2-x$ 다. 생산량이 변하지 않는 운전은 $x=2u$ 이고 그때 비용은 $u^2-2u$ 이므로, 가장 좋은 정상 운전은 $u=1$, $x=2$ 이고 비용은 $-1$ 이다.

이 비용을 그대로 써서 시각마다 앞으로 세 걸음의 비용 $\sum\_{i=0}^{2}\ell(z_i,w_i)$ 를 최소로 하고, 세 걸음 뒤의 예측 생산량은 $z_3=2$ 로 정한다. 정상 운전의 비용 $-1$ 을 매 걸음 빼서 비교하면, 지금 생산량이 $x$ 일 때의 최적값은 다음과 같다.

$$
V(x)=\frac{(2-x)^2}{84}+4-2x
$$

모형 예측 제어의 안정성 증명은 최적값이 매 시각 줄어든다는 것을 쓴다. 그런데 $V(3)=-1.988$ 은 정상 운전의 값 $V(2)=0$ 보다 작다. 생산량 $3$ 에서 시작한 폐루프는 $3$, $2.476$, $2.227$, $2.108$ 로 $2$ 에 다가가고, 그동안 $V$ 는 $-1.988$, $-0.950$, $-0.453$, $-0.216$ 으로 늘어난다. 매 걸음의 비용 $\ell(x,u)+1$ 이 $(x,u)=(3,1)$ 에서 $-1$ 처럼 음수가 될 수 있어서 증명이 막힌다.

음수가 되는 원인은 $-x$ 항이다. 매 걸음 비용에 $2z_i-2z\_{i+1}$ 을 더하면 세 걸음의 합은 $2z_0-2z_3=2x-4$ 만큼 바뀌는데, 이 값은 지금 생산량만으로 정해지므로 최적의 입력열은 그대로다. 더한 뒤의 비용은 다음과 같다.

$$
u^2-x+1+2x-2(0.5x+u)=(u-1)^2
$$

이 비용은 음수가 되지 않고 정상 운전에서 $0$ 이다. 바뀐 최적값은 $V(x)+2x-4=(2-x)^2/84$ 이고 $x=2$ 에서만 $0$ 이므로, 이 값이 Lyapunov 함수다. 실제로 폐루프 입력은 $u_k=1+(2-x_k)/42$ 이고 $2-x_k$ 는 매 걸음 $0.476$ 배로 줄어든다.

# 정의

## 최적 정상 상태

계를 $x\_{k+1}=f(x_k,u_k)$ 로 두고, 상태와 입력의 쌍이 들어갈 집합을 $\mathbb Z$ 로 둔다. 매 걸음의 비용 $\ell(x,u)$ 에는 부호나 최솟값에 대한 조건을 두지 않는다. 다음 문제의 해 $(x_s,u_s)$ 를 **최적 정상 상태(optimal steady state)** 라 한다.

$$
\min\_{(x,u)\in\mathbb Z}\ \ell(x,u)\qquad\text{조건}\quad x=f(x,u)
$$

직관 절에서 $f(x,u)=0.5x+u$, $\ell(x,u)=u^2-x$ 이고 $(x_s,u_s)=(2,1)$ 이다.

## 경제적 모형 예측 제어

시각 $k$ 의 상태 $x_k$ 에서 예측 입력 $w_0,\dots,w\_{N-1}$ 을 미지수로 두고 다음을 푼다.

$$
\begin{aligned}
\text{최소화}\quad &\sum\_{i=0}^{N-1}\ell(z_i,w_i)\cr
\text{조건}\quad &z_0=x_k,\quad z\_{i+1}=f(z_i,w_i),\quad (z_i,w_i)\in\mathbb Z,\quad z_N=x_s
\end{aligned}
$$

해의 첫 입력 $w_0$ 을 $u_k$ 로 쓰고 다음 시각에 다시 푼다. 마지막 조건 $z_N=x_s$ 를 **종단 등식 조건(terminal equality constraint)** 이라 한다. 비용이 $\ell$ 이 아니라 목표와의 거리이면 [모형 예측 제어](model-predictive-control.md)의 정의와 같다.

## 회전한 비용과 소산성

함수 $\lambda$ 에 대해 다음을 **회전한 비용(rotated cost)** 이라 한다.

$$
L(x,u)=\ell(x,u)-\ell(x_s,u_s)+\lambda(x)-\lambda\bigl(f(x,u)\bigr)
$$

$\mathbb Z$ 위에서 $L\ge 0$ 이면 계가 공급률(supply rate) $\ell-\ell(x_s,u_s)$ 에 대해 **소산적(dissipative)** 이라 하고, $\lambda$ 를 **저장 함수(storage function)** 라 한다. 양의 정부호인 함수 $\alpha$ 가 있어 $L(x,u)\ge\alpha(\lvert x-x_s\rvert)$ 이면 **엄격하게 소산적(strictly dissipative)** 이라 한다.

직관 절의 $\lambda(x)=2x$ 는 $L=(u-1)^2$ 을 주므로 소산적이지만, $u=1$ 이면 $x$ 와 상관없이 $L=0$ 이라 엄격하지 않다. 저장 함수를 $\lambda(x)=2x+0.5(x-2)^2$ 로 바꾸고 $e=x-2$, $d=u-1$ 로 쓰면 다음이 나온다.

$$
L=0.375e^2-0.5ed+0.5d^2
$$

이 이차식의 행렬식은 $0.375\cdot 0.5-0.25^2=0.125\gt 0$ 이므로 양의 정부호이고, 계는 엄격하게 소산적이다.

# 성질

## 최적해의 보존

종단 등식 조건 아래에서 회전한 비용으로 푼 문제와 $\ell$ 로 푼 문제는 최적의 입력열이 같다.

증명의 요지. 예측 궤적을 따라 더하면 $\lambda$ 의 차가 소거된다.

$$
\sum\_{i=0}^{N-1}L(z_i,w_i)=\sum\_{i=0}^{N-1}\ell(z_i,w_i)-N\ell(x_s,u_s)+\lambda(x_k)-\lambda(x_s)
$$

우변의 $\ell$ 의 합을 뺀 나머지는 $x_k$ 만으로 정해지는 상수다.

## 안정성

계가 엄격하게 소산적이고, $\ell$, $f$, $\lambda$ 가 연속이며, 처음 상태에서 문제의 해가 존재하면, 폐루프에서 모든 시각에 해가 존재하고 $x_s$ 는 점근 안정이다[^1][^2].

증명의 요지. 회전한 비용으로 쓴 최적값을 $V_L$ 이라 한다. 시각 $k$ 의 해에서 첫 입력을 떼고 끝에 $u_s$ 를 붙이면, $z_N=x_s$ 에서 $f(x_s,u_s)=x_s$ 이므로 시각 $k+1$ 의 조건을 만족한다. 붙인 걸음의 회전한 비용은 $L(x_s,u_s)=0$ 이므로 다음이 나온다.

$$
V_L(x\_{k+1})\le V_L(x_k)-L(x_k,u_k)\le V_L(x_k)-\alpha(\lvert x_k-x_s\rvert)
$$

그래서 $V_L$ 이 Lyapunov 함수가 된다. Diehl, Amrit, Rawlings 는 정상 상태 문제가 볼록이고 [Lagrange 쌍대성](lagrange-duality.md)의 강한 쌍대성이 성립할 때, 등식 $x=f(x,u)$ 의 Lagrange 승수 $\mu$ 로 만든 일차 저장 함수 $\lambda(x)=\mu^{\mathsf T}x$ 를 써서 이 정리를 처음 증명했다[^1]. 직관 절의 $\lambda(x)=2x$ 가 그 꼴이다.

## 평균 비용

소산성이 없어도 종단 등식 조건과 처음 해의 존재만으로 폐루프의 평균 비용은 최적 정상 상태의 비용을 넘지 않는다[^2].

$$
\limsup\_{T\to\infty}\frac1T\sum\_{k=0}^{T-1}\ell(x_k,u_k)\le\ell(x_s,u_s)
$$

증명의 요지. 안정성 절과 같이 입력열을 밀어 붙이면 $\ell$ 로 쓴 최적값 $V$ 가 다음을 만족한다.

$$
V(x\_{k+1})\le V(x_k)-\ell(x_k,u_k)+\ell(x_s,u_s)
$$

이것을 $k=0,\dots,T-1$ 에 대해 더하고 $T$ 로 나눈다. $\mathbb Z$ 가 콤팩트이면 $V$ 가 유계이므로 $V$ 의 차를 $T$ 로 나눈 항이 $0$ 으로 간다.

## 정상 운전의 최적성

계가 소산적이고 $\lambda$ 가 유계이면, 제약을 지키는 어떤 궤적의 평균 비용도 $\ell(x_s,u_s)$ 보다 작지 않다[^2].

증명의 요지. 궤적을 따라 더하면 다음이 나온다.

$$
\sum\_{k=0}^{T-1}\bigl(\ell(x_k,u_k)-\ell(x_s,u_s)\bigr)=\sum\_{k=0}^{T-1}L(x_k,u_k)-\lambda(x_0)+\lambda(x_T)\ge\lambda(x_T)-\lambda(x_0)
$$

우변을 $T$ 로 나누면 $0$ 으로 간다.

소산적이지 않은 계에서는 정상 상태 대신 주기적으로 오르내리는 운전의 평균 비용이 더 작을 수 있다[^2].

## 최적 주기 운전

계 $x\_{k+1}=u_k$, 제약 $\lvert x\rvert\le 1$, $\lvert u\rvert\le 1$, 비용 $\ell(x,u)=xu$ 를 둔다. 정상 운전은 $u=x$ 이고 비용이 $x^2$ 이므로 최적 정상 상태는 $(0,0)$, 비용은 $0$ 이다. 그런데 $x$ 가 $1,-1,1,-1,\dots$ 로 오가는 운전은 매 걸음 비용이 $1\cdot(-1)=-1$ 이라 평균 비용이 $-1$ 이다. 정상 운전의 최적성 절에 따라 이 계는 유계인 저장 함수로 소산적일 수 없다.

이런 계에서는 종단 조건을 최적 주기 궤적의 점으로 바꾼다. 주기 $p$ 의 최적 궤적 $x^p_0,\dots,x^p\_{p-1}$ 을 미리 구하고, 시각 $k$ 의 예측 문제에서 $z_N=x^p\_{(k+N)\bmod p}$ 를 조건으로 둔다. 그러면 평균 비용 절과 같은 밀어 붙이기 논증으로 폐루프의 평균 비용이 주기 궤적의 평균 비용을 넘지 않는다[^2]. 예에서는 $p=2$ 이고 평균 비용의 상한이 $-1$ 이다. 주기 궤적에 대한 소산성을 가정하면 폐루프가 주기 궤적으로 수렴함도 증명된다[^4].

# 활용

- 화학 공정. 목표 설정점을 따로 계산해 추종하는 대신, 생산 수입과 원료·에너지 비용으로 된 이윤을 목적함수에 직접 넣는다. 설정점으로 가는 과도 구간의 비용까지 최적화된다.
- 전력 가격이 시각마다 바뀌는 건물 냉난방과 배터리 운전. 이때는 비용이 시각에 따라 달라져 최적 정상 상태가 없으므로, 종단 조건을 최적 주기 궤적으로 바꾼 꼴로 쓴다.
- 종단 조건 없는 경제적 모형 예측 제어. 엄격한 소산성 아래 구간이 긴 최적 궤적은 대부분의 시간을 최적 정상 상태 가까이에서 보내는데, 이 [턴파이크 성질](turnpike-property.md)을 써서 종단 조건 없이도 구간이 길면 폐루프가 정상 상태 근방에 머문다는 것이 증명된다[^3].
- [관 기반 모형 예측 제어](tube-based-mpc.md)의 제약 조이기와 함께 써서 유계 외란 아래에서 이윤을 최적화한다.

[^1]: M. Diehl, R. Amrit, J. B. Rawlings, "A Lyapunov function for economic optimizing model predictive control", *IEEE Transactions on Automatic Control* 56 (2011), 703–707.
[^2]: D. Angeli, R. Amrit, J. B. Rawlings, "On average performance and stability of economic model predictive control", *IEEE Transactions on Automatic Control* 57 (2012), 1615–1626.
[^3]: L. Grüne, "Economic receding horizon control without terminal constraints", *Automatica* 49 (2013), 725–734.
[^4]: M. Zanon, L. Grüne, M. Diehl, "Periodic optimal control, dissipativity and MPC", *IEEE Transactions on Automatic Control* 62 (2017), 2943–2949.

# 연관 문서

## 선수지식

- [모형 예측 제어](model-predictive-control.md)

## 더 알아보기

- [턴파이크 성질](turnpike-property.md)

#optimization #analysis
