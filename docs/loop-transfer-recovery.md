# 루프 전달 회복

# 개요

**루프 전달 회복(loop transfer recovery, LTR)** 은 [선형 이차 Gauss 제어](linear-quadratic-gaussian-control.md)기의 Kalman 필터를 일부러 큰 이득으로 설계해, 추정값으로 되먹임하는 고리가 상태를 정확히 볼 때의 고리와 같아지게 하는 설계 방법이다. 상태를 모두 재는 조절기는 장치의 이득이 몇 배로 바뀌어도 안정한데, 위치만 재고 속도를 추정해 같은 조절기를 쓰면 장치의 이득이 $3$ 배만 되어도 불안정해질 수 있다. 루프 전달 회복은 입력 쪽 잡음이 크다고 가정해 필터를 설계하고, 그 가정을 키울수록 잃었던 안정 여유를 되찾는다.

# 직관

위치 $x_1$ 과 속도 $x_2$ 의 수레가 $x_1'=x_2$, $x_2'=u$ 를 따른다. [선형 이차 조절기](linear-quadratic-regulator.md)를 비용 $\int(x_1^2+u^2)\thinspace dt$ 로 설계하면 이득은 $K=(1,\sqrt2)$ 이고 입력은 $u=-x_1-\sqrt2\thinspace x_2$ 다. 장치의 입력에 모르는 배율 $\beta$ 가 곱해져 $x_2'=\beta u$ 가 되어도, 닫힌 계의 특성다항식 $s^2+\sqrt2\beta s+\beta$ 는 모든 $\beta\gt 0$ 에서 안정하다.

위치 $y=x_1$ 만 재면 속도를 [Kalman 필터](kalman-filter.md)로 추정한다. 측정 잡음의 세기를 $1$, 입력 통로로 들어오는 잡음의 세기를 $q$ 로 두면 필터 이득은 $L=(\sqrt2\thinspace q^{1/4},q^{1/2})$ 이다. 추정값 $\hat x$ 로 $u=-K\hat x$ 를 쓰면, 닫힌 계가 안정한 배율 $\beta$ 의 범위가 다음처럼 줄어든다.

| q | 1 | 10² | 10⁴ | 10⁶ |
| --- | --- | --- | --- | --- |
| 안정한 β 의 상한 | 3.00 | 4.48 | 11.1 | 32.7 |

$q=1$ 이면 장치의 이득이 $3$ 배가 되는 순간 불안정하다. $q$ 를 키워 필터를 빠르게 만들수록 상한이 커져, 모든 $\beta\gt 0$ 에서 안정한 조절기의 성질로 다가간다.

# 정의

장치 $x'=Ax+Bu$, $y=Cx$ 의 [전달 함수](transfer-functions.md)를 $G(s)=C\Phi(s)B$, $\Phi(s)=(sI-A)^{-1}$ 로 적는다. 상태 되먹임 이득 $K$ 와 관측기 이득 $L$ 로 만든 출력 되먹임 제어기의 전달 함수는 다음과 같다.

$$
K\_c(s)=K\bigl(sI-A+BK+LC\bigr)^{-1}L
$$

고리를 장치 입력에서 끊었을 때의 전달 함수를 **장치 입력의 고리 전달 함수(loop transfer function at the plant input)** 라 한다. 상태 되먹임에서는 $K\Phi(s)B$ 이고, 출력 되먹임에서는 $K\_c(s)G(s)$ 다.

관측기 이득을 매개변수 $q$ 에 따라 바꾸어, $q\to\infty$ 에서 $K\_c(s)G(s)$ 가 $K\Phi(s)B$ 로 가게 하는 설계를 **루프 전달 회복** 이라 한다. 직관 절은 $A$ 의 첫 행이 $(0,1)$, 둘째 행이 $(0,0)$ 이고 $B=(0,1)^{\mathsf T}$, $C=(1,0)$ 이다.

# 성질

## Doyle–Stein 정리

$G$ 가 정사각이고 최소 위상, 곧 영점이 모두 왼쪽 반평면에 있다고 하자. Kalman 필터를 과정 잡음 공분산 $W+q^2BVB^{\mathsf T}$ 와 고정된 측정 잡음 공분산으로 설계해 이득 $L_q$ 를 얻으면, $\Phi$ 의 극이 아닌 모든 $s$ 에서 다음이 성립한다[^1].

$$
\lim\_{q\to\infty}K\_c(s)G(s)=K\Phi(s)B
$$

$V$ 는 양의 정부호 행렬이고, 직관 절의 $q$ 는 이 정리의 $q^2$ 이다.

증명의 요지. 최소 위상 조건 아래에서 $L_q/q$ 가 $B$ 에 가역행렬을 곱한 꼴로 간다. 이것을 $K\_c$ 의 식에 넣고 역행렬 보조정리로 정리하면 극한이 나온다.

직관 절의 수레는 $G(s)=1/s^2$ 이라 영점이 없고, 표의 상한이 커지는 것이 이 수렴이다.

## 최소 위상 조건

$G$ 의 영점이 오른쪽 반평면에 있으면 $L_q$ 가 커질 때 그 영점이 제어기의 극과 소거되려 하고, 오른쪽 반평면의 소거는 내부 불안정을 만든다. 그래서 고리 전달 함수가 $K\Phi B$ 로 가지 않고 회복이 일부에 그친다.

## 잡음의 대가

$q$ 를 키우면 관측기의 극이 왼쪽으로 멀리 가고 이득 $L_q$ 가 커진다. 측정 잡음이 이 이득으로 증폭되어 입력에 들어가므로, 회복한 안정 여유와 잡음에 대한 둔감함을 맞바꾼다. 직관 절에서 관측기의 극은 $q^{1/4}$ 크기로 커진다.

## 출력 쪽 회복

쌍대로, 관측기를 먼저 정하고 조절기 비용의 상태 가중치를 $Q+q^2C^{\mathsf T}C$ 로 키우면 장치 출력에서 끊은 고리 전달 함수가 $C\Phi(s)L$ 로 간다. 같은 최소 위상 조건이 필요하다.

# 활용

- 다변수 고리 모양 다듬기. 먼저 원하는 고리 전달 함수 $K\Phi B$ 를 조절기 설계로 정하고, 루프 전달 회복으로 출력 되먹임 제어기에서 그 모양을 되찾는다. Doyle 과 Stein 이 이 절차를 다변수 되먹임 설계 방법으로 제시했다[^2].
- [H∞ 고리 모양 다듬기](h-infinity-loop-shaping.md). 고리 모양을 정한 뒤 강건 안정 여유를 직접 최대로 하는 방법으로, 회복의 극한 대신 Riccati 방정식 두 개를 풀어 제어기를 얻는다.

[^1]: J. C. Doyle, G. Stein, "Robustness with observers", *IEEE Transactions on Automatic Control* 24 (1979), 607–611.
[^2]: J. C. Doyle, G. Stein, "Multivariable feedback design: concepts for a classical/modern synthesis", *IEEE Transactions on Automatic Control* 26 (1981), 4–16.

# 연관 문서

## 선수지식

- [선형 이차 Gauss 제어](linear-quadratic-gaussian-control.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #linear_algebra #complex_analysis
