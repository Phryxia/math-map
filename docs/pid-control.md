# PID 제어

# 개요

**PID 제어(proportional–integral–derivative control, PID control)** 는 목표값과 측정값의 차이인 오차에, 오차 자체와 오차의 누적과 오차의 변화율을 각각 상수배해 더한 값을 입력으로 쓰는 되먹임 제어다. 난로의 온도를 목표값에 맞추려고 오차에 비례해 불을 세게 하면, 온도는 목표 근처에서 멈추지만 목표보다 조금 낮은 곳에 머문다.

PID 제어는 오차의 누적을 입력에 더해 이 남는 오차를 없애고, 오차의 변화율을 더해 목표를 지나치는 진동을 줄인다.

# 직관

장치의 [전달 함수](transfer-functions.md)가 $G(s)=1/(s+1)$ 이고 목표값이 $1$ 이다. 오차 $e=1-y$ 에 $4$ 를 곱한 입력 $u=4e$ 를 쓰면 정상 상태에서 $\dot y=0$ 이라 $y=u=4(1-y)$ 이고, $y=0.8$ 에서 멈춘다. 오차 $0.2$ 가 남는다.

이득을 키우면 남는 오차가 $1/(1+K)$ 로 줄지만 $0$ 이 되지는 않는다. $y=1$ 을 유지하려면 입력이 $1$ 이어야 하는데, 오차가 $0$ 이면 비례 입력도 $0$ 이다.

오차를 적분한 값을 입력에 더하면, 오차가 남아 있는 동안 적분값이 계속 자라 입력을 키운다. 적분값은 오차가 $0$ 이 된 뒤에도 남아 필요한 입력 $1$ 을 유지한다. $u=3e+4\int e$ 로 두면 오차는 다음과 같다.

$$
e(t)=(1-t)e^{-2t}
$$

오차는 $t=1$ 에서 $0$ 을 지나 잠시 음수가 된 뒤 $0$ 으로 간다. 목표를 조금 지나쳤다가 돌아오는 것이다.

# 정의

오차 $e(t)=r(t)-y(t)$ 에 대해 다음 입력을 쓰는 제어기를 **PID 제어기(PID controller)** 라 하고, $K\_p$, $K\_i$, $K\_d$ 를 각각 비례 이득, 적분 이득, 미분 이득이라 한다[^1].

$$
u(t)=K\_pe(t)+K\_i\int\_0^te(\tau)\thinspace d\tau+K\_d\dot e(t)
$$

[Laplace 변환](laplace-transform.md)으로 쓰면 제어기의 전달 함수는 $C(s)=K\_p+K\_i/s+K\_ds$ 다. $K\_d=0$ 이면 PI 제어기, $K\_i=0$ 이면 PD 제어기라 한다. 직관 절의 두 번째 제어기는 $K\_p=3$, $K\_i=4$, $K\_d=0$ 인 PI 제어기다.

# 성질

## 적분 동작과 정상 상태 오차

닫힌 고리가 안정하고 목표값이 계단 함수이면, 적분 이득이 있을 때 정상 상태 오차는 $0$ 이다. 오차의 변환은 $E(s)=R(s)/(1+C(s)G(s))$ 이고, 끝값 정리(final value theorem)로 다음이 나온다.

$$
\lim\_{t\to\infty}e(t)=\lim\_{s\to 0}\frac{1}{1+C(s)G(s)}
$$

$C$ 에 $K\_i/s$ 가 있으면 $s\to 0$ 에서 $CG\to\infty$ 이므로 극한이 $0$ 이다. 비례 제어만 쓰면 극한이 $1/(1+K\_pG(0))$ 이고, 직관 절에서 $1/(1+4)=0.2$ 다. 장치 입력에 더해지는 일정한 외란도 같은 계산으로 정상 상태에서 사라진다.

## 이득과 닫힌 고리의 극

$G=1/(s+1)$ 에 PI 제어기를 쓰면 닫힌 고리의 극은 다음 방정식의 근이다.

$$
s^2+(1+K\_p)s+K\_i=0
$$

[Routh–Hurwitz 판정법](routh-hurwitz-criterion.md)으로 $K\_p\gt-1$, $K\_i\gt 0$ 이면 안정하다. $K\_p=3$, $K\_i=4$ 는 $(s+2)^2$ 을 주어 극이 $-2$ 에 겹치고, 직관 절의 오차 $(1-t)e^{-2t}$ 가 이 이중극에서 나온다. 극 두 개를 이득 두 개로 원하는 곳에 둘 수 있다.

## 미분 동작의 실제 꼴

미분 항 $K\_ds$ 는 $s\to\infty$ 에서 커지므로 측정 잡음의 높은 진동수 성분을 키운다. 실제로는 $K\_ds/(1+T\_fs)$ 처럼 거른 미분을 쓴다. 목표값이 계단으로 바뀔 때 미분 항이 순간적으로 커지는 것을 막으려고 오차 대신 측정값 $-y$ 를 미분하기도 한다.

## 적분 포화

구동기에 최댓값이 있으면 입력이 포화된 동안에도 오차가 적분되어 적분값이 지나치게 커지고, 목표에 닿은 뒤 크게 지나친다. 이것을 적분 포화(integrator windup)라 한다. 포화된 동안 적분을 멈추거나, 제어기 출력과 실제 입력의 차이를 적분기에 되먹여 적분값을 줄이는 방법(anti-windup)으로 막는다.

## Ziegler–Nichols 조율

비례 제어만 쓰고 이득을 키워 닫힌 고리가 지속 진동을 시작하는 이득 $K\_u$ 와 그 진동의 주기 $T\_u$ 를 잰다. Ziegler 와 Nichols 는 PID 이득을 $K\_p=0.6K\_u$, $K\_i=K\_p/(0.5T\_u)$, $K\_d=0.125K\_pT\_u$ 로 두기를 권했다[^2].

[Nyquist 판정법](nyquist-criterion.md) 문서의 장치 $1/(s+1)^3$ 에서는 $K\_u=8$ 이고 진동의 각진동수가 $\sqrt3$ 이라 $T\_u=2\pi/\sqrt3\approx 3.63$ 이다. 공식은 $K\_p=4.8$, $K\_i\approx 2.65$, $K\_d\approx 2.18$ 을 준다.

# 활용

- 공정 제어. 온도, 압력, 유량, 액위를 맞추는 산업 공정의 되먹임 고리 대부분이 PI 또는 PID 제어기다[^1].
- 모터와 로봇 관절. 위치 고리와 속도 고리를 겹쳐 놓고 각 고리에 PI 또는 PD 제어기를 둔다.
- [근궤적](root-locus.md)을 쓴 설계. PI 제어기는 원점에 극 하나와 $-K\_i/K\_p$ 에 영점 하나를 더하므로, 영점의 위치로 가지가 휘는 모양을 정해 이득을 고른다.

[^1]: K. J. Åström, T. Hägglund, *PID Controllers: Theory, Design, and Tuning*, 2nd ed., Instrument Society of America, 1995.
[^2]: J. G. Ziegler, N. B. Nichols, "Optimum settings for automatic controllers", *Transactions of the ASME* 64 (1942), 759–768.

# 연관 문서

## 선수지식

- [Nyquist 판정법](nyquist-criterion.md)

## 더 알아보기

- [내부 모형 원리](internal-model-principle.md)
- [Smith 예측기](smith-predictor.md)
- [반복 학습 제어](iterative-learning-control.md)
- [적분기 와인드업 방지](anti-windup.md)

#optimization #analysis
