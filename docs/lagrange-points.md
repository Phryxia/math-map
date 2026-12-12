# Lagrange 점

# 개요

**Lagrange 점(Lagrange point)** 은 서로의 둘레를 원 궤도로 도는 두 천체와 함께 돌 때, 아주 가벼운 세 번째 물체가 두 천체에 대해 같은 자리에 머물 수 있는 다섯 점이다. 태양과 지구 사이에 놓인 관측선은 보통 지구보다 빨리 태양을 돌아 지구에서 멀어진다. 지구 쪽으로 약 150 만 km 떨어진 자리에서는 지구의 인력이 태양의 인력을 조금 덜어 주어, 관측선의 공전 주기가 정확히 1 년이 되고 지구와 함께 돈다.

Lagrange 점은 두 천체와 함께 도는 좌표계에서 인력과 원심력의 합이 $0$ 인 점으로 구하고, 그 근처의 운동을 선형화해 머무를 수 있는지 판정한다.

# 직관

태양의 질량을 $M$, 지구의 질량을 $m$, 둘 사이의 거리를 $1$ 로 둔다. [Kepler 법칙](kepler-laws.md)의 제3 법칙에 긴반지름 $1$ 과 $\omega=2\pi/T$ 를 넣으면 지구의 공전 각속도는 $\omega^2=G(M+m)$ 이고, $m$ 이 $M$ 보다 훨씬 작으므로 $\omega^2\approx GM$ 이다. 지구에서 태양 쪽으로 $d$ 떨어진 관측선이 같은 각속도로 돌려면, 태양 쪽으로 받는 가속도의 합이 원운동에 필요한 가속도와 같아야 한다.

$$
\frac{GM}{(1-d)^2}-\frac{Gm}{d^2}=\omega^2(1-d)
$$

$d$ 가 작으면 $1/(1-d)^2\approx 1+2d$ 이다. 양변에 넣고 $\omega^2=GM$ 을 쓴 뒤 $GM$ 이 든 항을 좌변으로 모으면 $3dGM\approx Gm/d^2$ 이 남는다.

$$
\begin{aligned}
GM(1+2d)-\frac{Gm}{d^2}&\approx GM(1-d)\cr
3dGM&\approx\frac{Gm}{d^2}
\end{aligned}
$$

$$
d\approx\left(\frac{m}{3M}\right)^{1/3}
$$

지구는 $m/M\approx 3.0\times 10^{-6}$ 이므로 $d\approx 0.01$, 곧 태양까지 거리의 1% 인 약 150 만 km 다. 이 점이 $L\_1$ 이고, 지구 바깥쪽 같은 거리의 점 $L\_2$ 도 같은 계산으로 나온다.

# 정의

질량 $1-\mu$ 와 $\mu$ ($0\lt\mu\le 1/2$) 인 두 천체가 거리 $1$, 각속도 $1$ 로 원 궤도를 돈다고 하고, 두 천체와 함께 도는 좌표계에서 두 천체를 $(-\mu,0)$ 과 $(1-\mu,0)$ 에 둔다. 질량을 무시할 수 있는 세 번째 물체의 위치 $(x,y)$ 는 다음 방정식을 만족한다. 이 문제를 **원 제한 삼체 문제(circular restricted three-body problem)** 라 한다.

$$
x''-2y'=\frac{\partial\Omega}{\partial x},\qquad y''+2x'=\frac{\partial\Omega}{\partial y}
$$

여기서 $r\_1$, $r\_2$ 는 두 천체까지의 거리이고 $\Omega$ 는 다음 함수다.

$$
\Omega(x,y)=\frac{x^2+y^2}{2}+\frac{1-\mu}{r_1}+\frac{\mu}{r_2}
$$

$-2y'$ 와 $2x'$ 은 회전 좌표계의 Coriolis 가속도(Coriolis acceleration)이고, $\Omega$ 의 첫 항은 원심력의 퍼텐셜이다. **Lagrange 점** 은 $\Omega$ 의 기울기가 $0$ 인 점, 곧 정지한 해가 존재하는 점이다. 직관 절의 $L\_1$ 은 두 천체 사이의 $x$ 축 위의 점이다.

# 성질

## 다섯 점의 위치

$y=0$ 위에는 세 점 $L\_1$, $L\_2$, $L\_3$ 이 있다. $L\_1$ 은 두 천체 사이, $L\_2$ 는 가벼운 천체 바깥쪽, $L\_3$ 은 무거운 천체 건너편에 있고, 각각 $x$ 에 대한 5 차 방정식의 근이다. $\mu$ 가 작으면 $L\_1$ 과 $L\_2$ 는 가벼운 천체에서 거리 $(\mu/3)^{1/3}$ 근처에 있다.

나머지 두 점 $L\_4$, $L\_5$ 는 두 천체와 정삼각형을 이루는 점이다. $\partial r\_1/\partial x=(x+\mu)/r\_1$ 이므로 $\Omega$ 를 $x$ 로 미분하면 다음이다.

$$
\begin{aligned}
\frac{\partial\Omega}{\partial x}&=x-\frac{(1-\mu)(x+\mu)}{r_1^3}\cr
&\quad-\frac{\mu(x-1+\mu)}{r_2^3}
\end{aligned}
$$

여기에 $r\_1=r\_2=1$ 을 넣으면 다음이 되고, 전개하면 $x$ 항과 상수항이 모두 지워져 $0$ 이다. $\partial\Omega/\partial y=y-(1-\mu)y-\mu y=0$ 도 성립한다.

$$
x-(1-\mu)(x+\mu)-\mu(x-1+\mu)=0
$$

## Jacobi 적분

$C=2\Omega(x,y)-(x'^2+y'^2)$ 은 시간에 따라 바뀌지 않는다. 두 방정식에 각각 $x'$, $y'$ 을 곱해 더하면 Coriolis 항 $-2x'y'$ 과 $2y'x'$ 이 지워진다. 우변은 연쇄법칙으로 $\Omega$ 를 시간으로 미분한 것이다.

$$
\begin{aligned}
x'x''+y'y''&=\frac{\partial\Omega}{\partial x}x'+\frac{\partial\Omega}{\partial y}y'\cr
\frac{d}{dt}\frac{x'^2+y'^2}{2}&=\frac{d\Omega}{dt}
\end{aligned}
$$

양변에 $2$ 를 곱해 옮기면 $C$ 의 도함수가 $0$ 이다. $x'^2+y'^2\ge 0$ 이므로 물체는 $2\Omega\ge C$ 인 영역 밖으로 나가지 못한다.

## 안정성

Lagrange 점 근처에서 방정식을 선형화하면 상수계수 4 차원 계가 나온다. $L\_1$, $L\_2$, $L\_3$ 에서는 고윳값에 양의 실수가 있어 어떤 $\mu$ 에서도 불안정하다. $L\_4$, $L\_5$ 에서 선형화한 계의 고윳값이 모두 순허수인 것은 다음과 동치다.

$$
27\mu(1-\mu)\lt 1
$$

곧 $\mu\lt 0.0385$ 일 때다. 이것을 Routh 조건(Routh's criterion)이라 한다[^1]. 이 조건에서 $L\_4$, $L\_5$ 근처의 물체는 선형화한 계에서 그 점 둘레를 맴돈다. 비선형 계에서의 안정성은 KAM 이론(Kolmogorov–Arnold–Moser theory)으로 다루며, 몇 개의 공명하는 $\mu$ 값을 빼고 성립한다[^1].

# 활용

- 우주 관측선. 태양–지구 $L\_1$ 에는 태양을 늘 보는 관측선을, $L\_2$ 에는 태양과 지구를 등지는 적외선 망원경을 둔다. 두 점이 불안정하므로 그 근처의 주기 궤도에 두고 추진기로 자주 고친다.
- 트로이 소행성. 태양–목성은 $\mu\approx 0.00095$ 로 Routh 조건을 만족하고, 목성 궤도의 앞뒤 $60^\circ$ 인 $L\_4$, $L\_5$ 근처에 많은 소행성이 모여 있다.
- [Lyapunov 안정성](lyapunov-stability.md)의 예. 선형화한 고윳값이 순허수일 때 선형화만으로는 비선형 안정성이 정해지지 않는 경우의 대표적인 예다.

[^1]: V. Szebehely, *Theory of Orbits: The Restricted Problem of Three Bodies*, Academic Press, 1967.

# 연관 문서

## 선수지식

- [Kepler 법칙](kepler-laws.md)

## 더 알아보기

- [Hill 영역](hill-regions.md)

#analysis #differential_geometry
