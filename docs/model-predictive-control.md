# 모형 예측 제어

# 개요

**모형 예측 제어(model predictive control, MPC)** 는 매 시각 앞으로 몇 걸음 동안의 움직임을 모형으로 예측해 가장 좋은 입력열을 구하고, 그 가운데 첫 입력만 쓴 뒤 다음 시각에 다시 구하는 제어 방법이다. 벽을 향해 굴러가는 수레를 벽에 닿지 않게 세우려 할 때, 미는 힘에 상한이 있고 위치에도 넘지 말아야 할 선이 있다. 이 방법은 그런 상한을 조건으로 넣은 유한 구간 최적화를 시각마다 [이차 계획법](quadratic-programming.md) 문제로 풀어 입력을 정한다.

# 직관

수레의 위치를 $p_k$, 속도를 $v_k$ 라 하고, 1초마다 속도를 $u_k$ 만큼 바꿀 수 있어 $p\_{k+1}=p_k+v_k$, $v\_{k+1}=v_k+u_k$ 다. 매초 $p_k^2+u_k^2$ 의 비용을 치르고, 미는 힘은 $\lvert u_k\rvert\le 1$ 이며, 위치 $0$ 에 벽이 있어 $p_k\le 0$ 이어야 한다. 수레는 $p_0=-6$ 에 멈춰 있다.

제약이 없으면 [선형 이차 조절기](linear-quadratic-regulator.md)의 답은 $u_k=-(0.481p_k+1.250v_k)$ 다. 이 값이 $1$ 을 넘으면 $1$ 로, $-1$ 보다 작으면 $-1$ 로 잘라 쓰면 다음 표의 왼쪽이 나온다. 시각 $6$ 에 위치가 $0.156$ 이 되어 벽을 넘는다. 조절기의 식에 위치 조건이 들어 있지 않으므로 넘을지 말지를 알 수 없다.

시각마다 지금 상태에서 앞으로 세 걸음의 입력 $w_0,w_1,w_2$ 를 미지수로 두고, 세 걸음의 비용에 마지막 상태의 비용을 더한 값을 $\lvert w_i\rvert\le 1$ 과 예측한 위치 $\le 0$ 의 조건 아래 최소로 한다. 예측한 위치는 $w_i$ 의 일차식이므로 조건은 일차부등식이고 비용은 이차식이다. 그 해의 $w_0$ 만 쓰고, 다음 시각에 새 상태에서 다시 푼다. 표의 오른쪽이 그 결과다.

| 시각 | 잘라 쓴 조절기의 위치 | 속도 | 입력 | 모형 예측 제어의 위치 | 속도 | 입력 |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | -6.000 | 0.000 | 1.000 | -6.000 | 0.000 | 1.000 |
| 1 | -6.000 | 1.000 | 1.000 | -6.000 | 1.000 | 1.000 |
| 2 | -5.000 | 2.000 | -0.097 | -5.000 | 2.000 | -0.097 |
| 3 | -3.000 | 1.903 | -0.937 | -3.000 | 1.903 | -0.985 |
| 4 | -1.097 | 0.966 | -0.681 | -1.097 | 0.919 | -0.790 |
| 5 | -0.130 | 0.286 | -0.294 | -0.178 | 0.128 | -0.093 |
| 6 | 0.156 | -0.009 | -0.064 | -0.050 | 0.036 | -0.025 |

시각 $3$ 에서 세 걸음 앞의 위치를 예측하면 잘라 쓴 조절기의 입력으로는 벽을 넘으므로, 모형 예측 제어는 $-0.985$ 로 더 세게 멈춘다. 그 뒤 수레는 벽 앞에서 속도를 줄이며 $0$ 에 다가간다.

# 정의

계를 $x\_{k+1}=Ax_k+Bu_k$ 로 두고, 입력이 들어갈 집합 $\mathcal U$ 와 상태가 들어갈 집합 $\mathcal X$ 를 일차부등식으로 정한다. $W$ 는 양의 준정부호(positive semidefinite), $V$ 와 $P$ 는 양의 정부호(positive definite) 대칭행렬이고, $N$ 은 예측 구간(prediction horizon)의 길이다.

시각 $k$ 의 상태 $x_k$ 에서 다음 문제를 푼다. 미지수는 예측 입력 $w_0,\dots,w\_{N-1}$ 이고 $z_i$ 는 예측 상태다.

$$
\begin{aligned}
\text{최소화}\quad &\sum_{i=0}^{N-1}\bigl(z_i^{\mathsf T}Wz_i+w_i^{\mathsf T}Vw_i\bigr)+z_N^{\mathsf T}Pz_N\cr
\text{조건}\quad &z_0=x_k,\quad z\_{i+1}=Az_i+Bw_i,\quad w_i\in\mathcal U,\quad z_i\in\mathcal X
\end{aligned}
$$

해의 첫 입력 $w_0$ 을 $u_k$ 로 쓰고, 시각 $k+1$ 에 측정한 $x\_{k+1}$ 로 같은 문제를 다시 푼다. 이 되먹임 규칙을 **모형 예측 제어** 라 하고, 구간이 시각과 함께 앞으로 밀려 가므로 **후퇴 구간 제어(receding horizon control)** 라고도 한다. 마지막 항의 $P$ 를 **종단 비용(terminal cost)** 이라 한다.

$z_i$ 는 $x_k$ 와 $w_0,\dots,w\_{i-1}$ 의 일차식이므로 비용은 $w$ 의 이차식이고 조건은 일차부등식이다. 시각마다 푸는 문제가 [이차 계획](quadratic-programming.md) 문제다. 직관 절은 $N=3$, $W=\mathrm{diag}(1,0)$, $V=1$ 이고, $P$ 는 제약이 없을 때의 무한 구간 비용 행렬이다.

# 성질

## 제약이 없는 경우

$\mathcal U$ 와 $\mathcal X$ 가 전체 공간이고 $P$ 가 이산시간 [대수 Riccati 방정식](algebraic-riccati-equation.md)의 해 $S$ 이면, 모형 예측 제어는 구간 길이 $N$ 과 상관없이 무한 구간 선형 이차 조절기와 같다. 유한 구간 문제의 Riccati 재귀를 $S_N=S$ 에서 시작하면 $S$ 가 재귀의 고정점이므로 모든 단계에서 $S_i=S$ 이고, 첫 입력의 이득이 무한 구간의 이득과 같다.

## 재귀적 가능성과 안정성

종단 조건 $z_N\in\mathcal X_f$ 를 더한다. 다음 세 조건을 두는 것이 표준이다[^1].

1. $\mathcal X_f\subseteq\mathcal X$ 이고, $\mathcal X_f$ 안에서 국소 되먹임 $u=-Kx$ 가 $\mathcal U$ 에 들어가며 다음 상태도 $\mathcal X_f$ 에 남는다.
2. $\mathcal X_f$ 위에서 $x^{\mathsf T}Px$ 가 그 되먹임을 따라 한 걸음에 적어도 $x^{\mathsf T}Wx+x^{\mathsf T}K^{\mathsf T}VKx$ 만큼 줄어든다.
3. 처음 상태에서 문제의 해가 존재한다.

이 조건 아래 모든 시각에서 문제의 해가 존재하고, $W$ 가 양의 정부호이면 상태는 $0$ 으로 수렴한다.

증명의 요지. 시각 $k$ 의 해 $w_0,\dots,w\_{N-1}$ 에서 첫 입력을 떼고 끝에 $-Kz_N$ 을 붙인 입력열은 조건 1 로 시각 $k+1$ 의 문제를 만족한다. 그래서 해가 존재한다. 이 입력열의 비용은 조건 2 로 시각 $k$ 의 최적값에서 $x_k^{\mathsf T}Wx_k$ 이상 작으므로, 최적값이 [Lyapunov 함수](lyapunov-stability.md) 구실을 한다.

## 명시적 해

$\mathcal U$, $\mathcal X$, $\mathcal X_f$ 가 다면체이면 첫 입력 $w_0$ 은 $x_k$ 의 연속인 조각별 일차함수다. 상태 공간이 유한 개의 다면체로 나뉘고, 각 조각에서 해가 $Fx_k+g$ 꼴이다[^2]. 조각마다 이차 계획의 활성 제약(active constraint)이 같으므로, 활성 제약을 등식으로 둔 연립방정식의 해가 그 조각의 일차식이다.

# 활용

- 공정 제어. 화학 공장과 정유 공장에서 밸브 개도와 온도의 상한을 지키며 여러 입출력을 함께 다루는 데 쓰인다[^3].
- 차량과 로봇. 조향각, 가속도, 차선 경계를 조건으로 두고 경로를 따라가게 한다. 시각마다 푸는 이차 계획은 [내점법](interior-point-method.md)이나 활성 집합법(active set method)으로 푼다.
- [내부 모형 제어](internal-model-control.md)와의 관계. 측정값과 모형 출력의 차이를 외란으로 보고 예측에 더하는 처리가 두 방법에 같이 들어 있다.
- 유계 외란. 외란이 상태를 계속 밀면 예측대로 제약 경계에 둔 상태가 경계를 넘는다. [관 기반 모형 예측 제어](tube-based-mpc.md)는 외란이 만들 수 있는 어긋남만큼 제약을 조여 이 문제를 푼다. 외란을 확률분포로 두면 [확률적 모형 예측 제어](stochastic-mpc.md)가 제약을 정해 둔 확률 이상으로 지키게 한다.
- 상태 추정. 측정한 상태 대신 추정값을 쓸 때, 지난 $N$ 걸음의 측정값으로 같은 꼴의 이차 계획을 푸는 [이동 구간 추정](moving-horizon-estimation.md)을 짝으로 쓴다.
- 실제 운전 비용. 목표와의 거리 대신 이윤이나 에너지 비용을 그대로 목적함수에 넣으면 최적값이 Lyapunov 함수가 되지 않는다. [경제적 모형 예측 제어](economic-mpc.md)는 비용을 저장 함수로 회전시켜 안정성을 증명한다.
- 명시적 해는 조각과 이득을 미리 계산해 표로 저장하므로, 계산 자원이 적은 장치에서 최적화 없이 표를 찾아 입력을 낸다.

[^1]: D. Q. Mayne, J. B. Rawlings, C. V. Rao, P. O. M. Scokaert, "Constrained model predictive control: stability and optimality", *Automatica* 36 (2000), 789–814.
[^2]: A. Bemporad, M. Morari, V. Dua, E. N. Pistikopoulos, "The explicit linear quadratic regulator for constrained systems", *Automatica* 38 (2002), 3–20.
[^3]: S. J. Qin, T. A. Badgwell, "A survey of industrial model predictive control technology", *Control Engineering Practice* 11 (2003), 733–764.

# 연관 문서

## 선수지식

- [선형 이차 조절기](linear-quadratic-regulator.md)
- [이차 계획법](quadratic-programming.md)

## 더 알아보기

- [관 기반 모형 예측 제어](tube-based-mpc.md)
- [경제적 모형 예측 제어](economic-mpc.md)
- [확률적 모형 예측 제어](stochastic-mpc.md)

#optimization #linear_algebra #signal_processing
