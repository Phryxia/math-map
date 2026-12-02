# 미끄럼 모드 제어

# 개요

**미끄럼 모드 제어(sliding mode control)** 는 상태가 정해 둔 곡면의 어느 쪽에 있는지에 따라 입력을 큰 값 두 개 사이에서 바꾸어, 유한 시간 안에 상태를 그 곡면 위로 끌어오고 그 위에 머물게 하는 제어 방법이다. 크기만 아는 외란이 수레를 밀 때, 위치에 비례하는 되먹임은 외란과 힘이 맞서는 자리에서 멈춰 목표에 닿지 못한다. 이 방법은 외란의 상한보다 큰 힘을 부호만 바꿔 가며 주어, 외란이 무엇이든 상태를 목표에 정확히 보낸다.

# 직관

위치 $x$ 를 입력 $u$ 와 외란 $d$ 가 함께 바꾼다.

$$
x'=u+d
$$

외란은 $\lvert d\rvert\le 1$ 이라는 것만 알고, 실제로는 $d=0.5$ 로 일정하다. 처음 위치는 $x(0)=3$ 이다.

위치에 비례하는 되먹임 $u=-2x$ 를 쓰면 $x'=-2x+0.5$ 이고, $x$ 는 $0$ 이 아니라 $0.25$ 로 간다. $x=0.25$ 에서 되먹임의 힘 $-0.5$ 가 외란과 맞서 움직임이 멈춘다. 이득을 키우면 멈추는 자리가 $0$ 에 가까워지지만 $0$ 이 되지는 않는다.

멈추는 원인은 $x$ 가 $0$ 에 가까워지면 되먹임의 힘도 $0$ 에 가까워진다는 것이다. 그래서 힘의 크기를 위치와 상관없이 외란의 상한보다 큰 $2$ 로 두고 방향만 위치의 부호로 정한다.

$$
u=-2\thinspace\mathrm{sign}(x)
$$

$x\gt 0$ 이면 $x'=-2+0.5=-1.5$ 이므로 $x$ 는 시각 $t=2$ 에 정확히 $0$ 에 닿는다. 그 뒤 $x$ 가 조금이라도 양수가 되면 $x'\lt 0$ 이고 음수가 되면 $x'\gt 0$ 이므로 $x$ 는 $0$ 을 떠나지 못한다. 외란이 $\lvert d\rvert\le 1$ 안에서 어떻게 바뀌어도 $x\thinspace x'\le -\lvert x\rvert$ 이므로 같은 일이 일어난다.

# 정의

## 미끄럼 곡면

상태 $x\in\mathbb R^n$ 의 계 $x'=f(x)+g(x)(u+d)$ 에서 함수 $s:\mathbb R^n\to\mathbb R$ 를 고르고, 집합 $\lbrace x:s(x)=0\rbrace$ 를 **미끄럼 곡면(sliding surface)** 이라 한다. 상태가 이 곡면에 닿은 뒤 곡면 위에서만 움직이는 것을 **미끄럼 모드(sliding mode)** 라 한다.

직관 절은 $n=1$, $s(x)=x$ 이고 곡면은 점 $0$ 이다.

## 도달 조건

상수 $\eta\gt 0$ 에 대해 다음 부등식을 **도달 조건(reaching condition)** 이라 한다.

$$
s\thinspace s'\le-\eta\lvert s\rvert
$$

미끄럼 모드 제어는 도달 조건이 성립하도록 입력을 정한 제어다. 보통 $s$ 의 부호에 따라 입력을 바꾸는 꼴 $u=u_0(x)-k\thinspace\mathrm{sign}(s)$ 를 쓴다. 직관 절에서 $u_0=0$, $k=2$, $\eta=1$ 이다.

## 해의 뜻

입력이 $s=0$ 에서 불연속이므로 곡면 위의 움직임은 보통의 미분방정식의 해로 정해지지 않는다. [Filippov 해](filippov-solutions.md)는 불연속점에서 우변을 그 근방의 극한값들의 볼록 껍질로 바꾼 미분 포함식(differential inclusion)의 해로 이 움직임을 정한다[^1]. 곡면 위에서 $s'=0$ 이 되는 입력을 **등가 입력(equivalent control)** 이라 하고, 미끄럼 모드의 움직임은 이 입력을 넣은 계의 해와 같다. 직관 절의 등가 입력은 $u\_{\mathrm{eq}}=-d=-0.5$ 다.

# 성질

## 유한 시간 도달

도달 조건이 성립하면 상태는 시각 $\lvert s(0)\rvert/\eta$ 안에 곡면에 닿는다.

증명의 요지. $s\ne 0$ 에서 $\frac{d}{dt}\lvert s\rvert=\mathrm{sign}(s)\thinspace s'\le-\eta$ 이므로 $\lvert s\rvert$ 가 단위 시간마다 $\eta$ 이상 준다. $V=s^2/2$ 로 두면 $V'\le-\eta\sqrt{2V}$ 이고, 이것이 [Lyapunov 안정성](lyapunov-stability.md)의 Lyapunov 함수보다 강한 유한 시간 판정이다. 직관 절에서 도달 시각은 $3/1=3$ 이하이고 실제로는 $2$ 다.

## 2 차 계의 곡면

위치 $x_1$, 속도 $x_2$ 의 계 $x_1'=x_2$, $x_2'=u+d$ 에서 $c\gt 0$ 으로 곡면 $s=x_2+cx_1$ 을 둔다. 곡면 위에서는 $x_1'=-cx_1$ 이므로 $x_1$ 은 $e^{-ct}$ 로 $0$ 에 간다. 입력을 다음으로 두면 $\lvert d\rvert\le D$ 와 $k\gt D$ 에서 도달 조건이 $\eta=k-D$ 로 성립한다.

$$
u=-cx_2-k\thinspace\mathrm{sign}(s)
$$

증명의 요지. $s'=x_2'+cx_1'=-k\thinspace\mathrm{sign}(s)+d$ 이고, 여기에 $s$ 를 곱하면 $s\thinspace s'\le-(k-D)\lvert s\rvert$ 다. 곡면에 닿은 뒤의 움직임 $x_1'=-cx_1$ 에는 $d$ 가 나타나지 않는다.

## 정합 외란에 대한 불변성

외란이 입력과 같은 통로 $g(x)$ 로 들어오면, 등가 입력에 외란의 부호를 바꾼 항이 들어 있어 외란을 정확히 지우므로, 미끄럼 모드의 움직임은 외란과 상관없이 곡면과 $f$ 만으로 정해진다[^2]. 이 조건을 정합 조건(matching condition)이라 한다. 외란이 입력이 닿지 않는 방향으로 들어오면 곡면 위의 움직임에도 외란이 남는다.

## 떨림과 경계층

실제 장치는 입력을 무한히 빠르게 바꾸지 못하므로, 상태는 곡면을 사이에 두고 빠르게 오가며 진동한다. 이것을 떨림(chattering)이라 한다. 직관 절에서 입력을 $0.1$ 초마다만 바꾸면 $x$ 는 한 번에 $-0.15$ 나 $+0.25$ 씩 움직여 $0$ 근처에서 오르내린다.

$\mathrm{sign}(s)$ 를 폭 $\phi$ 의 포화 함수 $\mathrm{sat}(s/\phi)$ 로 바꾸면 입력이 연속이 되고, 상태는 곡면 대신 띠 $\lvert s\rvert\le\phi$ 에 들어가 머문다[^3]. 떨림이 사라지는 대신 정확도가 $\phi$ 만큼 떨어진다.

## 고차 미끄럼 모드

Levant 의 초꼬임 알고리즘(super-twisting algorithm)은 연속인 입력으로 $s$ 와 $s'$ 을 유한 시간에 함께 $0$ 으로 만든다[^4]. 입력은 다음과 같다.

$$
u=-\lambda\lvert s\rvert^{1/2}\mathrm{sign}(s)+v,\qquad v'=-\alpha\thinspace\mathrm{sign}(s)
$$

불연속인 $\mathrm{sign}(s)$ 는 적분을 거쳐서만 입력에 들어가므로 입력 자체는 연속이다. 외란의 도함수에 상한이 있으면 $\lambda$, $\alpha$ 를 충분히 크게 잡아 수렴시킨다. $s$ 와 그 도함수 여럿을 함께 $0$ 으로 만드는 이런 제어를 [고차 미끄럼 모드 제어](higher-order-sliding-mode-control.md)라 한다.

# 활용

- 전동기와 로봇 팔. 마찰과 하중처럼 크기만 아는 외란이 입력 통로로 들어오므로 정합 조건이 성립한다.
- 전력 변환기. 스위치가 켜짐과 꺼짐 두 상태만 가지므로, 스위치 신호를 곡면의 부호로 정하는 미끄럼 모드 제어가 장치의 구조와 맞는다.
- [미끄럼 모드 관측기](sliding-mode-observer.md). 측정한 출력과 추정한 출력의 차이를 곡면으로 두고 부호 입력을 넣으면, 등가 입력이 모르는 외란의 추정값이 된다.
- [역진 설계](backstepping.md)와 결합. 엄격 되먹임 꼴의 마지막 단계에서 Lyapunov 함수를 줄이는 입력 대신 부호 입력을 써서 정합 외란을 지운다.

[^1]: A. F. Filippov, *Differential Equations with Discontinuous Righthand Sides*, Kluwer (1988).
[^2]: B. Draženović, "The invariance conditions in variable structure systems", *Automatica* 5 (1969), 287–295.
[^3]: J.-J. E. Slotine, W. Li, *Applied Nonlinear Control*, Prentice Hall (1991), 7 장.
[^4]: A. Levant, "Sliding order and sliding accuracy in sliding mode control", *International Journal of Control* 58 (1993), 1247–1263.

# 연관 문서

## 선수지식

- [Lyapunov 안정성](lyapunov-stability.md)

## 더 알아보기

- [미끄럼 모드 관측기](sliding-mode-observer.md)
- [고차 미끄럼 모드 제어](higher-order-sliding-mode-control.md)

#optimization #analysis
