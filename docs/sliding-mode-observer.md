# 미끄럼 모드 관측기

# 개요

**미끄럼 모드 관측기(sliding mode observer)** 는 잰 출력과 추정한 출력의 차이의 부호만으로 추정값을 고쳐, 유한 시간 안에 두 출력을 정확히 맞추는 상태 추정 장치다. 전동기의 회전 속도는 재지만 축에 걸린 하중은 재지 못하고, 그 하중이 시간에 따라 바뀐다고 하자. 차이에 비례해 고치는 관측기는 바뀌는 하중을 늘 늦게, 작게 따라간다.

미끄럼 모드 관측기는 하중의 상한보다 큰 고정 크기의 고침을 부호만 바꿔 가며 넣는다. 두 출력이 맞은 뒤 그 고침을 짧은 시간에 걸쳐 평균하면 모르는 하중의 값이 나온다.

# 직관

위치 $x$ 를 아는 입력 $u$ 와 모르는 외란 $d$ 가 함께 바꾼다.

$$
x'=u+d
$$

위치는 재지만 외란은 재지 못한다. 외란에 대해서는 $\lvert d\rvert\le 1$ 이라는 것만 알고, 실제로는 $d(t)=0.5\sin t$ 다. 목표는 시각마다 $d(t)$ 의 값을 아는 것이다.

[Luenberger 관측기](luenberger-observer.md)처럼 모형을 돌리면서 잰 위치와 추정 위치의 차이에 비례해 고친다.

$$
\hat x'=u+2(x-\hat x)
$$

차이 $e=x-\hat x$ 는 $e'=d-2e$ 를 따르고, 고침 $2e$ 가 외란의 추정값이다. 충분히 시간이 지나면 다음이 된다.

$$
2e=0.447\sin(t-0.464)
$$

추정값은 실제 외란보다 크기가 $11$ 퍼센트 작고 $0.464$ 초 늦다. 이득 $2$ 를 키우면 늦음이 줄지만 $0$ 이 되지는 않는다.

늦는 원인은 고침이 차이 $e$ 에 비례해서, 외란을 밀어내려면 차이가 먼저 생겨야 한다는 것이다. 그래서 고침의 크기를 외란의 상한보다 큰 $2$ 로 고정하고 방향만 차이의 부호로 정한다.

$$
\hat x'=u+2\thinspace\mathrm{sign}(x-\hat x)
$$

이제 $e'=d-2\thinspace\mathrm{sign}(e)$ 이다. $e\gt 0$ 이면 $e'\le 0.5-2=-1.5$ 이므로, $x(0)=3$, $\hat x(0)=0$ 에서 출발한 $e$ 는 시각 $t=1.81$ 무렵 정확히 $0$ 에 닿는다. 그 뒤 $e$ 가 양수가 되면 줄고 음수가 되면 늘어나므로 $e$ 는 $0$ 에 머문다. [미끄럼 모드 제어](sliding-mode-control.md)의 직관 절과 같은 움직임이다.

$e$ 가 $0$ 에 머무는 동안 $e'=0$ 이므로 고침 $2\thinspace\mathrm{sign}(e)$ 는 평균으로 $d(t)$ 와 같아야 한다. 고침은 $+2$ 와 $-2$ 사이를 빠르게 오가고, $+2$ 에 머무는 시간의 비율을 $p$ 라 하면 $2p-2(1-p)=d(t)$ 다. 외란이 $0.5$ 인 시각에는 $p=0.625$ 다.

고침을 짧은 창으로 평균하면 늦음 없이 $d(t)$ 가 나오고, 창을 짧게 잡을수록 $d(t)$ 에 가까워진다. 이 평균값을 등가 출력 주입이라 부른다.

# 정의

## 미끄럼 모드 관측기

상태 $x\in\mathbb R^n$, 출력 $y\in\mathbb R^q$ 인 계가 모르는 입력 $d$ 를 받는다고 하자.

$$
x'=Ax+Bu+Dd,\qquad y=Cx
$$

출력 오차 $e\_y=y-C\hat x$ 를 두고 다음 식으로 추정값 $\hat x$ 를 만드는 장치를 **미끄럼 모드 관측기** 라 한다[^1].

$$
\hat x'=A\hat x+Bu+L e\_y+G\nu,\qquad\nu=\rho\frac{e\_y}{\Vert e\_y\Vert}
$$

$L$ 과 $G$ 는 $n\times q$ 행렬이고 $\rho\gt 0$ 이다. $e\_y=0$ 에서는 $\nu$ 를 [Filippov 해](filippov-solutions.md)의 뜻으로 정한다. 출력이 하나이면 $\nu=\rho\thinspace\mathrm{sign}(e\_y)$ 다. 직관 절에서 $n=q=1$, $A=0$, $B=D=C=G=1$, $L=0$, $\rho=2$ 다.

곡면 $e\_y=0$ 이 미끄럼 곡면이고, 출력 오차가 유한 시간에 $0$ 이 되어 그 뒤로 $0$ 에 머무는 것이 이 관측기의 미끄럼 모드다.

## 등가 출력 주입

미끄럼 모드에서 $e\_y'=0$ 이 되게 하는 $\nu$ 의 값을 **등가 출력 주입(equivalent output injection)** 이라 하고 $\nu\_{\mathrm{eq}}$ 로 적는다. Filippov 해에서 곡면 위의 속도가 두 쪽 속도의 볼록 결합으로 정해지듯, $\nu\_{\mathrm{eq}}$ 는 $\nu$ 가 오가는 두 값의 볼록 결합이다. 실제로는 $\nu$ 를 저역 통과 필터로 평균해 얻는다.

직관 절에서 $\nu\_{\mathrm{eq}}=d(t)$ 이고, $+2$ 쪽의 가중치가 직관 절의 비율 $p$ 다.

# 성질

## 유한 시간 도달

출력이 하나이고 출력 오차가 다음을 따른다고 하자.

$$
e'=\delta(t)-\rho\thinspace\mathrm{sign}(e),\qquad\lvert\delta(t)\rvert\le\Delta\lt\rho
$$

그러면 $e$ 는 시각 $\lvert e(0)\rvert/(\rho-\Delta)$ 안에 $0$ 에 닿고 그 뒤로 $0$ 에 머문다.

증명의 요지. $e\ne 0$ 에서 $\lvert e\rvert'=\mathrm{sign}(e)\thinspace\delta-\rho\le-(\rho-\Delta)$ 다. 직관 절에서 $\delta=d$, $\Delta=0.5$ 이고 상한은 $3/1.5=2$, 실제 도달 시각은 $1.81$ 무렵이다.

## 모르는 입력의 복원

추정 오차 $e=x-\hat x$ 는 다음을 따른다.

$$
e'=(A-LC)e+Dd-G\nu
$$

미끄럼 모드에서 $e\_y=Ce$ 의 도함수가 $0$ 이고 $CG$ 가 가역이면 다음이 나온다.

$$
\nu\_{\mathrm{eq}}=(CG)^{-1}\bigl(C(A-LC)e+CDd\bigr)
$$

그래서 $e\to 0$ 이면 $\nu\_{\mathrm{eq}}$ 는 $(CG)^{-1}CDd$ 로 간다. $G=D$ 이고 $CD$ 가 가역이면 $\nu\_{\mathrm{eq}}$ 가 $d$ 자체로 간다. 고장을 모르는 입력 $d$ 로 두고 이 값으로 고장 신호의 모양을 되살리는 것이 Edwards, Spurgeon, Patton 의 방법이다[^2].

## 존재 조건

$d$ 가 유계라는 것만 알 때, 출력 오차를 유한 시간에 $0$ 으로 만들고 추정 오차 $e$ 를 $0$ 으로 보내는 미끄럼 모드 관측기를 Edwards 와 Spurgeon 의 방법으로 설계할 수 있는 조건은 다음 둘이다[^1].

- $\mathrm{rank}(CD)=\mathrm{rank}(D)$ 이다.
- $(A,D,C)$ 의 불변 영점(invariant zero)이 모두 복소평면의 열린 왼쪽 반평면에 있다.

불변 영점은 다음 행렬의 계수가 떨어지는 복소수 $s$ 다.

$$
\begin{pmatrix}sI-A&D\cr C&0\end{pmatrix}
$$

첫째 조건은 모르는 입력이 출력에 바로 나타나야 한다는 것이다. 직관 절에서 $CD=1$ 이고 행렬식이 $-1$ 이라 불변 영점이 없으므로 두 조건이 성립한다.

## 두 상태 관측기

위치 $x\_1$, 속도 $x\_2$ 의 계 $x\_1'=x\_2$, $x\_2'=u+d$ 에서 위치만 잰다. $e\_1=x\_1-\hat x\_1$, $e\_2=x\_2-\hat x\_2$ 로 두고 다음 관측기를 쓴다[^3].

$$
\hat x\_1'=\hat x\_2+k\_1\mathrm{sign}(e\_1),\qquad\hat x\_2'=u+k\_2\mathrm{sign}(e\_1)
$$

오차는 다음을 따른다.

$$
e\_1'=e\_2-k\_1\mathrm{sign}(e\_1),\qquad e\_2'=d-k\_2\mathrm{sign}(e\_1)
$$

$\lvert e\_2\rvert\lt k\_1$ 이 유지되면 $e\_1$ 은 유한 시간에 $0$ 에 닿는다. 미끄럼 모드에서 $e\_1'=0$ 이므로 $\mathrm{sign}(e\_1)$ 의 등가값은 $e\_2/k\_1$ 이고, 남은 오차는 다음 일차식을 따른다.

$$
e\_2'=-\frac{k\_2}{k\_1}e\_2+d
$$

$d=0$ 이면 $e\_2$ 는 $e^{-(k\_2/k\_1)t}$ 의 빠르기로 $0$ 에 간다. 곡면에 닿으면 오차의 차원이 하나 줄고, 남은 오차가 Luenberger 관측기의 오차와 같은 꼴의 선형 식을 따른다. $d$ 가 상수이면 $e\_2$ 는 $0$ 대신 $k\_1d/k\_2$ 로 간다.

## 초꼬임 관측기

두 상태 관측기의 고침을 다음으로 바꾼 것이 초꼬임 관측기(super-twisting observer)다[^4].

$$
\hat x\_1'=\hat x\_2+\lambda\lvert e\_1\rvert^{1/2}\mathrm{sign}(e\_1),\qquad\hat x\_2'=u+\alpha\thinspace\mathrm{sign}(e\_1)
$$

$\lvert d\rvert\le\Delta$ 이면 $\alpha\gt\Delta$ 이고 $\lambda$ 가 $\alpha$ 와 $\Delta$ 로 정해지는 값보다 클 때 $e\_1$ 과 $e\_2$ 가 함께 유한 시간에 $0$ 이 된다. 그 뒤 $e\_2'=0$ 이므로 $\alpha\thinspace\mathrm{sign}(e\_1)$ 의 등가값은 $d$ 다. 상수 외란에서도 속도 추정에 치우침이 남지 않는다.

# 활용

- 고장 검출과 복원. 구동기나 센서의 고장을 모르는 입력으로 두면, 모르는 입력의 복원 절의 $\nu\_{\mathrm{eq}}$ 가 고장 신호의 모양을 준다[^2].
- 미분기. 신호 $f$ 를 위치 $x\_1$ 로 두면 초꼬임 관측기는 $\lvert f''\rvert$ 의 상한만 알 때 $f'$ 을 유한 시간에 정확히 내놓는다. 이것이 Levant 의 [견고한 정확 미분기](robust-exact-differentiator.md)다[^5].
- 센서 없는 전동기 제어. 전류만 재고 회전 속도와 역기전력을 추정한다. 하중 토크는 모르는 입력으로 다룬다.
- 출력 되먹임. 추정한 상태와 외란을 [미끄럼 모드 제어](sliding-mode-control.md)의 입력에 넣는다. 정합 외란의 추정값을 빼면 부호 입력의 크기를 줄일 수 있다.

[^1]: C. Edwards, S. K. Spurgeon, *Sliding Mode Control: Theory and Applications*, Taylor & Francis (1998), 6 장.
[^2]: C. Edwards, S. K. Spurgeon, R. J. Patton, "Sliding mode observers for fault detection and isolation", *Automatica* 36 (2000), 541–553.
[^3]: J.-J. E. Slotine, J. K. Hedrick, E. A. Misawa, "On sliding observers for nonlinear systems", *Journal of Dynamic Systems, Measurement, and Control* 109 (1987), 245–252.
[^4]: J. Davila, L. Fridman, A. Levant, "Second-order sliding-mode observer for mechanical systems", *IEEE Transactions on Automatic Control* 50 (2005), 1785–1789.
[^5]: A. Levant, "Robust exact differentiation via sliding mode technique", *Automatica* 34 (1998), 379–384.

# 연관 문서

## 선수지식

- [미끄럼 모드 제어](sliding-mode-control.md)
- [Luenberger 관측기](luenberger-observer.md)

## 더 알아보기

- [견고한 정확 미분기](robust-exact-differentiator.md)

#optimization #analysis #linear_algebra
