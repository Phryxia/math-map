# 모형 기준 적응 제어

# 개요

**모형 기준 적응 제어(model reference adaptive control, MRAC)** 는 원하는 응답을 내는 기준 모형을 정해 두고, 장치의 출력이 그 모형의 출력과 같아지도록 되먹임 이득을 운전 중에 고치는 방법이다. 계수 $a$ 를 모르는 장치 $\dot x=ax+u$ 에서 기준값 $r$ 을 $1$ 로 올리면 $x$ 가 $1-e^{-2t}$ 로 $1$ 까지 오르게 하고 싶은데, $a=0$ 이라 보고 정한 이득은 실제 $a=1$ 에서 $x$ 를 $2$ 까지 올린다.

모형 기준 적응 제어는 장치 출력과 모형 출력의 차이를 보고 이득을 고쳐 그 차이를 $0$ 으로 보낸다.

# 직관

장치 $\dot x=ax+u$ 에서 $a$ 를 모른다. 원하는 응답은 다음 기준 모형의 해 $x_m$ 이다.

$$
\dot x_m=-2x_m+2r
$$

$r=1$, $x_m(0)=0$ 이면 $x_m=1-e^{-2t}$ 이고 $x_m$ 은 $1$ 로 간다.

$a=0$ 이라 보면 $u=-2x+2r$ 로 장치가 모형과 같아진다. 실제 $a=1$ 이면 닫힌 계는 $\dot x=-x+2r$ 이고, $r=1$ 에서 $x=2(1-e^{-t})$ 라 $x$ 는 $2$ 로 간다. $a=1$ 을 알았다면 $u=-3x+2r$ 로 $\dot x=-2x+2r$ 을 만들 수 있었다.

이득을 고정하지 않고 $u=\hat k_x x+\hat k_r r$ 로 두어 두 이득을 운전 중에 고친다. 장치와 모형의 차이 $e=x-x_m$ 을 미분하면 $a=1$ 에서 다음이 나온다.

$$
\dot e=-2e+(\hat k_x+3)x+(\hat k_r-2)r
$$

뒤의 두 항은 이득이 $-3$ 과 $2$ 에서 벗어난 만큼 생긴다.

[적응 제어](adaptive-control.md)와 같은 방법으로, 다음 함수가 줄어들도록 이득을 고친다. $\gamma\gt 0$ 은 고치는 빠르기를 정하는 상수다.

$$
V=\frac{e^2}{2}+\frac{(\hat k_x+3)^2+(\hat k_r-2)^2}{2\gamma}
$$

$\dot{\hat k}\_x=-\gamma ex$, $\dot{\hat k}\_r=-\gamma er$ 로 두면 $e$ 에 곱해진 두 항이 지워져 $\dot V=-2e^2$ 이다. 이 규칙에는 $a$ 도, $-3$ 과 $2$ 도 들어가지 않는다.

$\hat k_x(0)=-1.5$, $\hat k_r(0)=0.5$, $x(0)=x_m(0)=1$, $r=1$ 에서 출발하면 $\dot x=(1-1.5)\cdot 1+0.5=0$ 이고 $\dot x_m=0$ 이다. $e$ 가 계속 $0$ 이라 이득도 움직이지 않는다. 이득이 $-3$, $2$ 가 아닌데 출력은 모형과 같다.

여기서 $r$ 을 $2$ 로 올리면 장치는 $\dot x=-0.5x+0.5r$ 을 따라 $e^{-0.5t}$ 꼴로, 모형은 $e^{-2t}$ 꼴로 $2$ 에 다가간다. 그동안 $e$ 가 $0$ 이 아니어서 이득이 움직인다.

# 정의

## 기준 모형과 일치 조건

장치 $\dot x=ax+bu$ 에서 $a$ 와 $b$ 를 모르고 $b$ 의 부호만 안다고 하자. **기준 모형(reference model)** 은 원하는 응답을 내도록 설계자가 정하는 안정한 계 $\dot x_m=a_mx_m+b_mr$ 이고 $a_m\lt 0$ 이다.

다음 식을 **일치 조건(matching condition)** 이라 한다. 이를 만족하는 $k_x^\ast$, $k_r^\ast$ 로 $u=k_x^\ast x+k_r^\ast r$ 을 쓰면 닫힌 계가 기준 모형과 같아진다.

$$
a+bk_x^\ast=a_m,\qquad bk_r^\ast=b_m
$$

1 차 장치에서는 $b\ne 0$ 이면 항상 풀린다. 직관 절은 $a=1$, $b=1$, $a_m=-2$, $b_m=2$ 이고 $k_x^\ast=-3$, $k_r^\ast=2$ 다.

## 갱신 규칙

$u=\hat k_x x+\hat k_r r$ 과 다음 **갱신 규칙(update law)** 으로 된 제어기가 모형 기준 적응 제어기다. $\gamma\gt 0$ 은 갱신 이득이고 $e=x-x_m$ 은 **추적 오차(tracking error)** 다.

$$
\dot{\hat k}\_x=-\gamma\thinspace\mathrm{sgn}(b)\thinspace ex,\qquad \dot{\hat k}\_r=-\gamma\thinspace\mathrm{sgn}(b)\thinspace er
$$

직관 절은 $b=1$ 인 경우다. 갱신 규칙은 $a$ 와 $b$ 의 값을 쓰지 않고 $b$ 의 부호만 쓴다.

## 직접 방식과 간접 방식

위처럼 이득을 직접 고치는 방식을 **직접 방식(direct scheme)** 이라 한다. $a$, $b$ 의 추정값 $\hat a$, $\hat b$ 를 고치고 일치 조건을 풀어 $\hat k_x=(a_m-\hat a)/\hat b$, $\hat k_r=b_m/\hat b$ 로 이득을 정하는 방식을 **간접 방식(indirect scheme)** 이라 한다.

직관 절에서 $b=1$ 을 알고 $\hat a=0$ 이면 간접 방식의 이득은 $\hat k_x=-2$, $\hat k_r=2$ 로, 직관 절 둘째 문단의 고정 이득과 같다. 간접 방식은 $\hat b$ 가 $0$ 에 가까워지면 이득이 커지므로 $\hat b$ 를 $0$ 에서 떨어진 구간에 묶는 사영(projection)을 함께 쓴다.

# 성질

## 추적 오차의 수렴

$r$ 이 유계이면 모든 신호가 유계이고 $e(t)\to 0$ 이다[^1].

이득 오차를 $\tilde k_x=\hat k_x-k_x^\ast$, $\tilde k_r=\hat k_r-k_r^\ast$ 로 쓰면 일치 조건에서 다음이 나온다.

$$
\dot e=a_me+b(\tilde k_x x+\tilde k_r r)
$$

다음 함수에 갱신 규칙을 넣으면 $\vert b\vert=b\thinspace\mathrm{sgn}(b)$ 이므로 $\dot V=a_me^2\le 0$ 이다.

$$
V=\frac{e^2}{2}+\frac{\vert b\vert}{2\gamma}\left(\tilde k_x^2+\tilde k_r^2\right)
$$

$V$ 가 늘지 않으므로 $e$ 와 이득 오차가 유계다. $a_m\lt 0$ 이라 $x_m$ 이 유계이고, $x=x_m+e$ 와 $\dot e$ 도 유계다. $\int_0^\infty e^2\thinspace dt\le V(0)/\vert a_m\vert$ 이고 $e^2$ 의 도함수 $2e\dot e$ 가 유계이므로 [Barbalat 보조정리](barbalat-lemma.md)에서 $e\to 0$ 이 나온다.

## 이득이 참값으로 가는 조건

$e\to 0$ 이어도 이득이 $k_x^\ast$, $k_r^\ast$ 로 간다는 보장은 없다. $e$ 가 $0$ 에 머무는 상태에서는 이득이 움직이지 않고 $\dot e=0$ 이므로 $\tilde k_x x_m+\tilde k_r r=0$ 이 모든 시각에 성립한다.

- $r$ 이 상수 $r_0\ne 0$ 이면 $x_m$ 이 상수 $-b_mr_0/a_m$ 으로 가므로 이 식은 $\tilde k_x$ 와 $\tilde k_r$ 사이의 일차식 하나다. 직관 절에서는 $x_m=r_0$ 이라 $\tilde k_x+\tilde k_r=0$, 곧 $\hat k_x+\hat k_r=-1$ 인 직선 위의 모든 점에서 $e$ 가 $0$ 에 머물 수 있다. 직관 절의 $(-1.5,0.5)$ 가 이 직선 위에 있다.
- $r=\sin\omega t$, $\omega\ne 0$ 이면 정상 상태의 $x_m$ 은 같은 주파수에 위상이 $\arctan(\omega/\vert a_m\vert)$ 만큼 늦은 정현파다. $x_m$ 과 $r$ 이 일차독립이므로 $\tilde k_x=\tilde k_r=0$ 밖에 없다.

일반적으로 회귀 벡터 $(x,r)$ 가 지속 여기(persistent excitation)이면 이득 오차가 지수적으로 $0$ 으로 간다[^1].

## MIT 규칙

1950 년대 말 MIT(Massachusetts Institute of Technology)의 Whitaker 등이 비행 제어에 쓴 첫 설계는 $e^2/2$ 를 이득에 대해 경사 하강하는 **MIT 규칙(MIT rule)** 이다.

$$
\dot{\hat k}=-\gamma e\thinspace\frac{\partial e}{\partial\hat k}
$$

직관 절에서 $\hat k_x=-3$ 으로 두고 $\hat k_r$ 만 고치면, $\partial x/\partial\hat k_r$ 은 $\dot y=-2y+r$ 의 해 $x_m/2$ 이므로 MIT 규칙은 $\dot{\hat k}\_r=-\gamma ex_m/2$ 다. Lyapunov 함수로 얻은 규칙은 $e$ 에 $x_m$ 대신 $r$ 을 곱한다. MIT 규칙은 이득을 천천히 바꾼다는 가정 위에서 유도되어, $\gamma$ 나 $r$ 의 크기가 크면 닫힌 계가 불안정해질 수 있다[^2].

## 복합 적응

추적 오차만 보는 갱신 규칙은 $e$ 가 작으면 이득을 거의 고치지 않는다. 장치의 입출력에서 계수를 직접 맞춰 보는 오차를 함께 쓰는 갱신 규칙을 **복합 적응(composite adaptation)** 이라 한다[^4].

$b=1$ 을 알고 $a$ 만 모르는 장치 $\dot x=ax+u$ 에 $u=(a_m-\hat a)x+b_mr$ 을 쓴다. $\tilde a=\hat a-a$ 로 두면 $\dot e=a_me-\tilde ax$ 이다. $\dot x$ 를 재지 않으므로 $x$ 와 $u$ 를 $\dot w=-\lambda w+x$, $\dot u_f=-\lambda u_f+u$ 로 걸러 $z=x-\lambda w-u_f$ 를 만든다. 초기값에서 오는 $e^{-\lambda t}$ 항을 빼면 $z=aw$ 이고, **예측 오차(prediction error)** $\varepsilon=\hat aw-z$ 는 $\tilde aw$ 다.

복합 적응의 갱신 규칙은 다음과 같다.

$$
\dot{\hat a}=\gamma\left(ex-w\varepsilon\right)
$$

$V=e^2/2+\tilde a^2/(2\gamma)$ 에 넣으면 $ex$ 항이 $\dot e$ 의 $-\tilde ax$ 항을 지우고 $\dot V=a_me^2-\varepsilon^2$ 이 남는다. $\dot V$ 에 $-\varepsilon^2$ 이 더해져, $e$ 가 작아도 $w\ne 0$ 이면 $\tilde a$ 가 줄어든다.

직관 절의 $a=1$, $a_m=-2$, $b_m=2$, $r=1$ 에서 $x$ 가 $1$ 근처에 있으면 $\lambda=1$ 일 때 $w$ 도 $1$ 근처이고, $e$ 와 $\tilde a$ 에 대해 다음 일차 근사가 나온다. $\gamma=10$ 으로 둔다.

$$
\begin{aligned}
&\text{추적 오차만:}\quad \dot e=-2e-\tilde a,\quad \dot{\tilde a}=10e \cr
&\text{복합 적응:}\quad \dot e=-2e-\tilde a,\quad \dot{\tilde a}=10e-10\tilde a
\end{aligned}
$$

앞의 계는 특성방정식이 $s^2+2s+10=0$ 이라 근이 $-1\pm 3i$ 이고, 오차가 진동하며 $e^{-t}$ 로 줄어든다. 뒤의 계는 $s^2+12s+30=0$ 이라 근이 $-6\pm\sqrt 6$, 곧 약 $-3.55$ 와 $-8.45$ 이고, 진동 없이 $e^{-3.55t}$ 보다 빨리 줄어든다.

## 출력 되먹임과 상대 차수

상태 대신 출력 $y$ 만 재는 $n$ 차 장치에서는 입력과 출력을 거른 신호로 회귀 벡터를 만들고 이득 $2n$ 개를 고친다. 이때 장치의 영점이 모두 왼쪽 반평면에 있는 최소 위상(minimum phase)이고, 차수와 상대 차수(relative degree)와 고주파 이득의 부호를 안다고 가정한다[^3].

상대 차수가 $1$ 이면 기준 모형의 [전달 함수](transfer-functions.md)를 강한 양의 실수(strictly positive real) 함수로 고를 수 있다. 그러면 [Kalman–Yakubovich–Popov 보조정리](kalman-yakubovich-popov-lemma.md)가 주는 행렬 $P$ 로 $e^{\mathsf T}Pe$ 와 이득 오차의 제곱합을 더한 Lyapunov 함수를 만들어 1 차 장치와 같은 증명을 한다. 상대 차수가 $2$ 이상이면 이 함수가 줄지 않아 Monopoli 의 보강 오차(augmented error)로 오차 신호를 고쳐 쓴다[^3].

# 활용

- 비행 제어. 속도와 고도에 따라 공기역학 계수가 바뀌는 항공기에서, 원하는 조종 반응을 기준 모형으로 두고 이득을 고친다. MIT 규칙이 처음 쓰인 자리다.
- 전동기 속도 제어. 부하의 관성 $J$ 와 마찰 $f$ 를 모르는 전동기는 $\dot\omega=-(f/J)\omega+u/J$ 로 직관 절과 같은 1 차 장치이고, 같은 갱신 규칙으로 속도가 기준 모형을 따라가게 한다.
- 견고성 수정. 적응 제어 문서의 매개변수 표류 절에 있는 σ 수정과 사영을 위 갱신 규칙에 그대로 더해, 외란이 있을 때 이득이 한없이 커지는 것을 막는다.

[^1]: P. A. Ioannou, J. Sun, *Robust Adaptive Control*, Prentice Hall, 1996, 6 장.
[^2]: K. J. Åström, B. Wittenmark, *Adaptive Control*, 2nd ed., Addison-Wesley, 1995, 5 장.
[^3]: K. S. Narendra, A. M. Annaswamy, *Stable Adaptive Systems*, Prentice Hall, 1989.
[^4]: J.-J. E. Slotine, W. Li, *Applied Nonlinear Control*, Prentice Hall, 1991, 8 장.

# 연관 문서

## 선수지식

- [적응 제어](adaptive-control.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
