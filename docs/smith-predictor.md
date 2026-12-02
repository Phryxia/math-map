# Smith 예측기

# 개요

**Smith 예측기(Smith predictor)** 는 입력이 출력에 늦게 나타나는 장치를, 지연이 없는 모형의 출력으로 되먹임해 제어하는 방법이다. 긴 관을 지나 물이 섞이는 탱크의 온도를 조절하면 밸브를 돌린 효과가 한참 뒤에야 측정된다. 그동안 오차가 그대로 보이므로 제어기가 입력을 계속 키우고, 효과가 한꺼번에 나타날 때 목표를 크게 지나쳐 진동한다. Smith 예측기는 지연이 없는 모형이 내는 출력을 제어기에 보여 주어, 지연이 없는 장치에 맞춘 제어기를 그대로 쓰고 응답만 지연 시간만큼 늦게 나오게 한다.

# 직관

[PID 제어](pid-control.md)(proportional–integral–derivative control) 문서의 장치 $G\_0(s)=1/(s+1)$ 에 PI(proportional–integral) 제어기 $C(s)=3+4/s$ 를 쓰면 닫힌 고리의 극이 $-2$ 에 겹치고, 계단 목표값에 대한 오차가 $(1-t)e^{-2t}$ 다. 이제 입력이 $1$ 초 늦게 장치에 닿는다고 한다. [전달 함수](transfer-functions.md)는 다음이다.

$$
G(s)=\frac{e^{-s}}{s+1}
$$

같은 제어기를 쓰면 열린 고리의 크기가 $1$ 인 진동수는 $\omega\approx 3.108$ 이고, 지연이 없을 때의 위상 여유는 약 $84.6^\circ$, 곧 $1.477$ 라디안이다. 지연 $1$ 초는 이 진동수에서 위상을 $3.108$ 라디안 늦춘다. 여유보다 크므로 [Nyquist 판정법](nyquist-criterion.md)으로 닫힌 고리가 불안정하다. 이 제어기가 견디는 지연은 $1.477/3.108\approx 0.475$ 초까지다.

지연을 견디려고 이득을 줄이면 응답이 느려진다. 다른 길은 제어기에 지연 전의 출력을 보여 주는 것이다. 입력 $u$ 를 모형 $G\_0$ 에 넣은 값 $G\_0u$ 는 $1$ 초 뒤에 측정될 출력을 미리 계산한 값이다. 이 값으로 되먹임하면 제어기가 보는 고리는 지연이 없는 $CG\_0$ 이다.

장치의 출력은 지연이 없을 때의 출력을 $1$ 초 늦춘 것이 된다. $t\lt 1$ 에서는 $0$ 이고, $t\ge 1$ 에서는 다음이다.

$$
y(t)=1-(2-t)e^{-2(t-1)}
$$

# 정의

지연이 없는 장치의 모형을 $G\_0(s)$, 지연 시간을 $\theta$ 라 하고 장치가 $G(s)=G\_0(s)e^{-s\theta}$ 라 한다. $e^{-s\theta}$ 는 [Laplace 변환](laplace-transform.md)에서 신호를 $\theta$ 만큼 늦추는 것이다. 지연이 없는 장치에 맞춘 제어기 $C(s)$ 가 있을 때, 측정값 $y$ 에 모형 출력의 차를 더한 다음 신호로 되먹임하는 제어기를 Smith 예측기라 한다[^1].

$$
y_f=y+G\_0u-G\_0e^{-s\theta}u
$$

입력은 $u=C(r-y_f)$ 다. 모형이 맞으면 $y=G\_0e^{-s\theta}u$ 이므로 둘째 항과 셋째 항이 지워지고 $y_f=G\_0u$ 다. 직관 절의 예는 $G\_0=1/(s+1)$, $\theta=1$, $C=3+4/s$ 다.

$u=C(r-y_f)$ 를 $u$ 에 대해 풀면, 오차 $r-y$ 를 받는 하나의 제어기로 다음과 같이 쓸 수 있다.

$$
C_\theta(s)=\frac{C(s)}{1+C(s)G\_0(s)\left(1-e^{-s\theta}\right)}
$$

# 성질

## 특성방정식에서 사라지는 지연

모형이 맞으면 목표값에서 출력까지의 전달 함수는 다음이다.

$$
\frac{Y(s)}{R(s)}=\frac{C(s)G\_0(s)}{1+C(s)G\_0(s)}\thinspace e^{-s\theta}
$$

분모 $1+CG\_0$ 에 지연이 없으므로 닫힌 고리의 극은 지연이 없는 고리의 극과 같다. 출력은 지연이 없는 고리의 출력을 $\theta$ 늦춘 것이다. 직관 절에서 분모는 $(s+2)^2$ 이다.

## 지연 오차에 대한 강건성

실제 지연이 $\theta'$ 이고 $G\_0$ 은 맞다고 한다. 지연이 없는 고리의 상보 감도 함수(complementary sensitivity function)를 $T\_0=CG\_0/(1+CG\_0)$ 라 하면, 닫힌 고리의 특성방정식은 다음이다.

$$
1+T\_0(s)\left(e^{-s\theta'}-e^{-s\theta}\right)=0
$$

$T\_0$ 이 안정하고 모든 $\omega$ 에서 다음 부등식이 성립하면 닫힌 고리는 안정하다. [작은 이득 정리](small-gain-theorem.md)의 결론이다[^2].

$$
\vert T\_0(i\omega)\vert\thinspace\left\vert e^{-i\omega(\theta'-\theta)}-1\right\vert\lt 1
$$

$\vert e^{-i\omega(\theta'-\theta)}-1\vert$ 는 $\omega$ 가 작으면 $\omega\vert\theta'-\theta\vert$ 정도로 작고, 어느 $\omega$ 에서나 $2$ 이하다. 그래서 $T\_0$ 이 높은 진동수에서 작게 떨어지도록 $C$ 를 고르면 지연 오차를 견딘다.

## 불안정한 장치

$G\_0$ 이 오른쪽 반평면에 극을 가지면 Smith 예측기는 내부 안정하지 않다. 모형 $G\_0u$ 와 $G\_0e^{-s\theta}u$ 의 차를 만드는 부분이 그 극을 그대로 가져, 목표값에서 출력까지의 전달 함수가 안정해도 제어기 안의 신호가 발산한다. 불안정한 장치에는 $G\_0(1-e^{-s\theta})$ 를 극이 지워진 안정한 전달 함수로 바꾼 변형을 쓴다[^2].

## Youla 매개화와의 관계

$G\_0$ 이 안정하면 장치를 안정화하는 제어기는 [Youla 매개화](youla-parametrization.md)로 안정한 $Q$ 하나에 대해 $Q/(1-QG)$ 의 꼴이다. $Q=C/(1+CG\_0)$ 로 두고 계산하면 다음이 나온다.

$$
\frac{Q}{1-QG\_0e^{-s\theta}}=\frac{C}{1+CG\_0-CG\_0e^{-s\theta}}=C_\theta
$$

Smith 예측기는 지연이 없는 고리에서 정한 $Q$ 를 지연이 있는 장치에 그대로 쓰는 제어기다.

# 활용

- 공정 제어. 관을 지나는 유체, 컨베이어로 옮기는 재료, 분석기의 측정 시간처럼 운반 지연이 장치의 시정수보다 긴 공정에서 PI 제어기와 함께 쓴다[^3].
- 원격 조작과 통신 지연. 명령이 통신망을 거쳐 늦게 닿는 원격 장치에서, 조작 쪽의 모형으로 응답을 미리 계산해 고리에 넣는다.
- 지연이 있는 계의 설계 기준. 지연이 없는 고리 $CG\_0$ 을 먼저 설계하고, 위 절의 강건성 조건으로 모형의 지연 오차가 얼마까지 허용되는지 정한다.

[^1]: O. J. M. Smith, "Closer control of loops with dead time", Chemical Engineering Progress 53 (1957), 217–219.

[^2]: J. E. Normey-Rico, E. F. Camacho, Control of Dead-time Processes, Springer, 2007.

[^3]: K. J. Åström, T. Hägglund, Advanced PID Control, ISA, 2006.

# 연관 문서

## 선수지식

- [PID 제어](pid-control.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis #signal_processing
