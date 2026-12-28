# Dottie 수

# 개요

**Dottie 수(Dottie number)** 는 방정식 $\cos x=x$ 의 하나뿐인 실근이다[^1]. 계산기를 라디안에 두고 아무 수나 넣은 뒤 $\cos$ 단추를 계속 누르면, 처음 수가 무엇이든 화면의 값이 $0.739085\ldots$ 로 모인다. 이 수는 $\cos$ 가 끌어당기는 고정점이고, 왜 모든 출발점에서 같은 값으로 모이는지를 [축약사상 고정점 정리](banach-fixed-point.md)로 설명한다.

# 직관

$x\_0=1$ 에서 $x\_{k+1}=\cos x\_k$ 를 되풀이하면 다음과 같다.

$$
0.5403,\quad 0.8576,\quad 0.6543,\quad 0.7935,\quad 0.7014,\quad 0.7640,\quad 0.7221,\quad 0.7504,\quad\dots
$$

값이 $0.739$ 의 위아래를 번갈아 오가며 그 폭이 줄어든다. $x$ 가 고정점보다 조금 크면 $\cos x$ 는 고정점보다 조금 작고, 그 반대도 같기 때문이다. 폭은 한 번에 약 $0.67$ 배로 줄어, $32$ 번 누르면 고정점과의 차가 $10^{-6}$ 아래가 된다.

계산기를 도 단위에 두고 같은 일을 하면 $\cos x^\circ=x$ 의 근 $0.99984774\ldots$ 로 모인다. 이것은 다른 방정식의 근이다[^1].

# 정의

$\cos x=x$ 를 만족하는 실수 $x$ 는 하나뿐이고, 그 값을 **Dottie 수** 라 한다[^1]. 이 문서에서는 $d$ 로 쓴다.

$$
d=0.739085133215161\ldots
$$

근이 하나뿐인 것은 $g(x)=\cos x-x$ 가 감소하기 때문이다. $g'(x)=-\sin x-1\le 0$ 이고 등호는 고립된 점에서만 성립하므로 $g$ 는 순감소다. $g(0)=1\gt 0$, $g(1)=\cos 1-1\lt 0$ 이므로 근은 $0$ 과 $1$ 사이에 정확히 하나 있다.

# 성질

## 모든 출발점에서의 수렴

어느 실수 $x\_0$ 에서 시작해도 $x\_k\to d$ 다[^1]. 그 까닭은 다음과 같다. $x\_1=\cos x\_0$ 은 $\lbrack -1,1\rbrack$ 에 있고, $\lbrack -1,1\rbrack$ 에서 $\cos$ 의 값은 $\lbrack\cos 1,1\rbrack$ 에 있으므로 $x\_2\in\lbrack\cos 1,1\rbrack$ 이다. 구간 $I=\lbrack\cos 1,1\rbrack\approx\lbrack 0.540,1\rbrack$ 은 $\cos$ 로 자기 안으로 간다.

$I$ 에서 $\vert\cos'x\vert=\vert\sin x\vert\le\sin 1\approx 0.841$ 이다. 평균값 정리로 $x,y\in I$ 에서 $\vert\cos x-\cos y\vert\le\sin 1\cdot\vert x-y\vert$ 이므로 $\cos$ 는 완비 거리공간 $I$ 위의 축약사상이다. 축약사상 고정점 정리로 $x\_2,x\_3,\dots$ 는 $I$ 의 유일한 고정점 $d$ 로 수렴하고, 오차는 한 번에 $\sin 1$ 배 이하로 준다.

고정점 가까이에서 오차가 줄어드는 비율은 $\vert\cos'd\vert=\sin d\approx 0.674$ 이다. $\cos'd\lt 0$ 이라 오차의 부호가 매번 바뀌고, 직관 절에서 값이 위아래로 번갈아 간 것이 이것이다.

## Newton 법

$g(x)=\cos x-x$ 에 [Newton 법](newton-method.md)을 쓰면 다음 반복이 나온다.

$$
x_{k+1}=x_k+\frac{\cos x_k-x_k}{\sin x_k+1}
$$

$g'(d)\ne 0$ 이라 수렴이 이차여서, 한 번 반복할 때마다 맞는 자릿수가 대략 두 배가 된다. 고정점 반복이 $10^{-6}$ 에 $32$ 번 걸린 것과 견주면 훨씬 빠르다.

## 초월수

$d$ 는 초월수다[^1]. $d$ 가 대수적 수라면 $\cos d=d$ 에서 $e^{id}+e^{-id}-2d\thinspace e^0=0$ 이다. 지수 $id$, $-id$, $0$ 은 서로 다른 대수적 수이고 계수 $1,1,-2d$ 도 대수적이므로, 서로 다른 대수적 지수의 지수함수가 대수적 계수로 일차독립이라는 Lindemann–Weierstrass 정리(Lindemann–Weierstrass theorem)에 어긋난다.

## Kepler 방정식과 베타분포

[Kepler 방정식](kepler-equation.md) $E-e\sin E=M$ 에서 $e=1$, $M=\pi/2$ 로 두고 $E=\pi/2+y$ 를 넣으면 $\sin(\pi/2+y)=\cos y$ 이므로 다음이 나온다.

$$
\frac\pi2+y-\cos y=\frac\pi2
$$

곧 $y=\cos y$ 이고, 해는 $E=\pi/2+d\approx 2.30988$ 이다[^1].

$d$ 는 매개변수 $\tfrac12$, $\tfrac32$ 인 [베타분포](beta-distribution.md)의 중앙값 $m$ 으로 $d=\sqrt{1-(1-2m)^2}$ 이라 쓰인다[^1]. 밀도가 $x^{-1/2}(1-x)^{1/2}$ 에 비례하므로 $x=\sin^2t$ 로 바꾸면 누적분포가 $(t+\sin t\cos t)/(\pi/2)$ 다. 중앙값에서 이 값이 $\tfrac12$ 이므로 $u=2t$ 가 다음을 만족한다.

$$
u+\sin u=\frac\pi2
$$

$u=\pi/2-y$ 로 두면 다시 $y=\cos y$ 이므로 $u=\pi/2-d$ 다. 그러면 $1-2m=\cos 2t=\cos u=\sin d$ 이고, $\sqrt{1-\sin^2d}=\cos d=d$ 다. 수치로 $m\approx 0.163194$ 이다.

# 활용

- 고정점 반복의 예. 함수를 되풀이해 근을 찾는 방법이 언제 모이는지, 미분의 절댓값이 $1$ 보다 작은 구간이 어떤 몫을 하는지를 한 줄짜리 계산으로 보인다.
- 수렴 속도의 비교. 같은 근을 고정점 반복, Newton 법으로 구하면 일차 수렴과 이차 수렴의 차이가 그대로 보인다.
- 천체역학. 이심률이 $1$ 인 Kepler 방정식의 한 값이 이 수로 적힌다.

[^1]: Wikipedia, "Dottie number", https://en.wikipedia.org/wiki/Dottie_number

# 연관 문서

## 선수지식

- [축약사상 고정점 정리](banach-fixed-point.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #computation
