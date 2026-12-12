# Kepler 법칙

# 개요

**Kepler 법칙(Kepler's laws)** 은 행성이 태양 둘레를 도는 모양과 빠르기를 정한 세 규칙이다. 태양에서 행성까지의 평균 거리를 지구의 것을 $1$ 로 두고 공전 주기를 해로 재면, 화성은 거리 $1.524$ 에 주기 $1.881$ 해이고 목성은 거리 $5.203$ 에 주기 $11.86$ 해다. 주기의 제곱과 거리의 세제곱이 행성마다 같은 비로 맞는다.

이 비가 왜 같은지는 태양이 거리의 제곱에 반비례하는 힘으로 행성을 당긴다고 놓고 운동방정식을 극좌표로 풀면 나온다. 같은 계산에서 궤도가 태양을 초점으로 하는 타원이라는 것도 나온다.

# 직관

행성 다섯의 평균 거리 $a$ 와 공전 주기 $T$ 를 지구 단위로 적으면 다음 표다.

| 행성 | 거리 a | 주기 T | a³ | T² |
| ---- | ------ | ------ | -- | -- |
| 수성 | 0.387 | 0.241 | 0.0580 | 0.0581 |
| 금성 | 0.723 | 0.615 | 0.378 | 0.378 |
| 지구 | 1 | 1 | 1 | 1 |
| 화성 | 1.524 | 1.881 | 3.540 | 3.538 |
| 목성 | 5.203 | 11.86 | 140.9 | 140.7 |

궤도를 원으로 놓고 이 비를 계산한다. 반지름 $a$ 인 원을 각속도 $\omega$ 로 도는 점 $(a\cos\omega t,a\sin\omega t)$ 를 시간으로 두 번 미분하면 위치에 $-\omega^2$ 을 곱한 것이 된다. 가속도는 중심을 향하고 크기는 $a\omega^2$ 이다.

태양이 거리의 제곱에 반비례하는 가속도 $GM/a^2$ 으로 행성을 당긴다고 놓는다. $M$ 은 태양의 질량, $G$ 는 상수다. 두 가속도를 같게 놓고 $\omega=2\pi/T$ 를 넣으면 다음이 나온다.

$$
\frac{T^2}{a^3}=\frac{4\pi^2}{GM}
$$

우변에는 행성에 관한 양이 없으므로 표의 마지막 두 열이 같다.

그런데 화성은 태양에서 $1.38$ 부터 $1.67$ 까지 거리가 바뀌어 원 궤도가 아니다. 원이라는 가정 없이 풀려면 운동방정식을 [극좌표](polar-coordinates.md)로 써야 한다. 그러면 각도 쪽 식에서 면적에 관한 규칙이 나오고, 거리 쪽 식은 $1/r$ 을 미지수로 바꾸면 [조화 진동자](harmonic-oscillator.md)의 방정식이 된다. 그 해가 코사인이어서 궤도가 [원뿔곡선](conic-sections.md)의 극좌표 방정식으로 적힌다.

# 정의

**Kepler 문제(Kepler problem)** 는 평면 위의 점 $\mathbf x(t)$ 가 다음 방정식을 만족할 때 그 운동을 구하는 문제다.

$$
\mathbf x''=-\frac{GM}{\vert\mathbf x\vert^3}\thinspace\mathbf x
$$

$GM\gt 0$ 은 상수이고, 우변은 원점을 향하며 크기가 $GM/\vert\mathbf x\vert^2$ 인 가속도다. 직관 절의 원 궤도 $(a\cos\omega t,a\sin\omega t)$ 는 $a^3\omega^2=GM$ 일 때 이 방정식의 해다.

Kepler 법칙은 묶인 해, 곧 원점에서 일정 거리 안에 머무는 해에 대한 다음 세 진술이다.

1. 궤도는 원점을 한 초점으로 하는 타원이다.
2. 원점과 점을 잇는 선분이 같은 시간에 쓸고 지나가는 넓이는 같다.
3. 주기 $T$ 와 타원의 긴반지름 $a$ 사이에 $T^2/a^3=4\pi^2/(GM)$ 이 성립한다.

긴반지름(semi-major axis)은 타원의 가장 긴 지름의 절반이다. 원이면 반지름이고, 표의 거리 $a$ 가 이것이다.

# 성질

## 극좌표로 쓴 운동방정식

점을 복소수 $z=re^{i\theta}$ 로 쓴다. $e^{i\theta}$ 를 시간으로 미분하면 $i\theta'e^{i\theta}$ 이므로, 곱의 미분으로 한 번 미분하면 다음이다.

$$
z'=(r'+ir\theta')e^{i\theta}
$$

한 번 더 미분하고 $e^{i\theta}$ 앞의 계수를 실수부와 허수부로 모은다.

$$
\begin{aligned}
z''&=(r''+ir'\theta'+ir\theta'')e^{i\theta}+(r'+ir\theta')i\theta'e^{i\theta}\cr
&=\bigl(r''-r\theta'^2+i(2r'\theta'+r\theta'')\bigr)e^{i\theta}
\end{aligned}
$$

$e^{i\theta}$ 는 원점에서 점으로 향하는 단위 방향이므로 실수부는 바깥 방향 가속도이고 허수부는 그에 수직한 가속도다. $(r^2\theta')'=2rr'\theta'+r^2\theta''$ 이므로 허수부는 $\frac1r(r^2\theta')'$ 과 같다. Kepler 문제의 가속도는 원점을 향하므로 방정식이 두 식으로 갈린다.

$$
r''-r\theta'^2=-\frac{GM}{r^2},\qquad (r^2\theta')'=0
$$

## 면적 속도 일정

둘째 식에서 $r^2\theta'=h$ 는 시간에 따라 바뀌지 않는 상수다. 극좌표의 넓이 공식으로 선분이 시각 $t_1$ 부터 $t_2$ 까지 쓸고 지나가는 넓이는 다음이다.

$$
A=\frac12\int_{\theta(t_1)}^{\theta(t_2)}r^2\thinspace d\theta=\frac12\int_{t_1}^{t_2}r^2\theta'\thinspace dt=\frac h2(t_2-t_1)
$$

넓이가 걸린 시간에만 비례하므로 제2 법칙이 성립한다. 이 증명은 가속도가 원점을 향한다는 것만 쓰고, 힘이 거리의 제곱에 반비례한다는 것은 쓰지 않는다.

## 궤도가 원뿔곡선

$h\ne 0$ 이면 $\theta$ 가 시간에 따라 한 방향으로 움직이므로 $u=1/r$ 을 $\theta$ 의 함수로 볼 수 있다. $\theta'=hu^2$ 이다. $r=1/u$ 를 [연쇄법칙](chain-rule.md)으로 시간에 대해 미분하면 $\theta'$ 이 $u^{-2}$ 을 지운다.

$$
\begin{aligned}
r'&=-\frac{1}{u^2}\frac{du}{d\theta}\theta'=-h\frac{du}{d\theta}\cr
r''&=-h\frac{d^2u}{d\theta^2}\theta'=-h^2u^2\frac{d^2u}{d\theta^2}
\end{aligned}
$$

첫째 식의 $r\theta'^2$ 은 $h^2u^3$ 이고 우변은 $-GMu^2$ 이다. 이것들을 넣고 양변을 $-h^2u^2$ 으로 나누면 다음이 나온다.

$$
\frac{d^2u}{d\theta^2}+u=\frac{GM}{h^2}
$$

이것을 Binet 방정식(Binet equation)이라 한다. $u-GM/h^2$ 은 각진동수 $1$ 인 조화 진동자의 방정식을 만족하므로 $A\cos(\theta-\theta_0)$ 꼴이다. $\theta_0$ 을 골라 $A\ge 0$ 으로 두고 $\ell=h^2/(GM)$, $e=A\ell$ 로 쓰면 다음이 나온다.

$$
r=\frac{\ell}{1+e\cos(\theta-\theta_0)}
$$

원뿔곡선의 극좌표 방정식에서 $ed=\ell$ 로 놓은 꼴이므로 궤도는 원점을 초점으로 하고 이심률이 $e$ 인 원뿔곡선이다. $e\lt 1$ 이면 타원이어서 제1 법칙이 성립하고, $e\ge 1$ 이면 포물선이나 쌍곡선이어서 점이 멀리 달아난다.

## 주기와 긴반지름

$e\lt 1$ 이면 원점에서 가장 가까운 거리는 $\ell/(1+e)$, 가장 먼 거리는 $\ell/(1-e)$ 이다. 둘을 더하면 장축의 길이 $2a$ 이므로 $a=\ell/(1-e^2)$ 이고, 짧은반지름은 $b=a\sqrt{1-e^2}$ 이다. 따라서 $b^2=a\ell$ 이다.

타원 $(a\cos t,b\sin t)$ 의 넓이는 $\pi ab$ 다. 한 주기 동안 선분이 타원 전체를 쓸고 지나가므로 면적 속도 일정에서 $\pi ab=hT/2$ 이다. 양변을 제곱하고 $b^2=a\ell=ah^2/(GM)$ 을 넣으면 다음이 나온다.

$$
T^2=\frac{4\pi^2a^2b^2}{h^2}=\frac{4\pi^2}{GM}\thinspace a^3
$$

이것이 제3 법칙이다. 직관 절의 원 궤도는 $e=0$, $a=b=\ell$ 인 경우다.

## 이체 문제

질량 $m_1$, $m_2$ 인 두 물체가 서로를 거리의 제곱에 반비례하는 힘으로 당기는 운동을 이체 문제(two-body problem)라 한다. 각 물체의 가속도는 다른 물체의 질량에 비례하므로 다음이 성립한다.

$$
\mathbf x_1''=-\frac{Gm_2}{\vert\mathbf x_1-\mathbf x_2\vert^3}(\mathbf x_1-\mathbf x_2),\qquad \mathbf x_2''=-\frac{Gm_1}{\vert\mathbf x_2-\mathbf x_1\vert^3}(\mathbf x_2-\mathbf x_1)
$$

두 식을 빼면 상대 위치 $\mathbf x=\mathbf x_1-\mathbf x_2$ 가 $M=m_1+m_2$ 인 Kepler 문제를 만족한다. 따라서 한 물체에서 본 다른 물체의 궤도는 타원이고, 제3 법칙의 상수는 $4\pi^2/\bigl(G(m_1+m_2)\bigr)$ 이다. 행성의 질량은 태양의 것보다 훨씬 작아서 표의 비가 행성마다 거의 같다.

# 활용

- [적응 걸음 크기 조절](adaptive-step-size-control.md)의 궤도 계산. 이심률이 큰 궤도는 태양에 가까울 때 빠르고 멀 때 느리다. 면적 속도 일정에서 $\theta'=h/r^2$ 이므로 각속도가 거리의 제곱에 반비례하고, 고정 걸음보다 적응 걸음이 같은 정확도에 걸음을 적게 쓴다.
- 질량의 측정. 제3 법칙의 상수에 $G(m_1+m_2)$ 가 들어 있으므로 위성의 주기와 긴반지름을 재면 행성의 질량이 나온다. 쌍성의 질량도 같은 방법으로 정한다.
- 원뿔곡선의 이심률로 궤도를 가른다. 혜성 가운데 $e\ge 1$ 인 것은 한 번 지나가고 돌아오지 않는다.

# 연관 문서

## 선수지식

- [극좌표](polar-coordinates.md)
- [원뿔곡선](conic-sections.md)
- [조화 진동자](harmonic-oscillator.md)

## 더 알아보기

- [Kepler 방정식](kepler-equation.md)
- [Bertrand 정리](bertrand-orbit-theorem.md)
- [Laplace–Runge–Lenz 벡터](laplace-runge-lenz-vector.md)
- [Lagrange 점](lagrange-points.md)

#analysis #differential_geometry #linear_algebra
