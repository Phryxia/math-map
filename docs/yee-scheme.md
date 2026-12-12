# Yee 방법

# 개요

**Yee 방법(Yee scheme)** 은 [Maxwell 방정식](maxwell-equations.md)을 시간과 공간 모두 엇갈린 격자에서 차분으로 푸는 방법이다. 안테나에서 나온 전파가 방 안에서 어떻게 퍼지는지 계산하려면 전기장과 자기장을 시간에 따라 한 걸음씩 갱신해야 한다. Yee 방법은 전기장과 자기장을 공간에서 반 칸, 시간에서 반 걸음씩 어긋나게 두어, 한 장의 갱신에 필요한 다른 장의 값이 언제나 그 바로 가운데에 있게 한다.

# 직관

전기장 $E\_y=E(x,t)$ 와 자기장 $B\_z=B(x,t)$ 만 있는 평면파를 본다. $b=cB$ 로 두면 진공의 Maxwell 방정식은 다음 두 식이 된다.

$$
\frac{\partial E}{\partial t}=-c\frac{\partial b}{\partial x},\qquad\frac{\partial b}{\partial t}=-c\frac{\partial E}{\partial x}
$$

$E=b=f(x-ct)$ 는 모양 $f$ 를 유지하며 오른쪽으로 속력 $c$ 로 가는 해다. 간격 $h$ 인 점 $x\_j=jh$ 에 $E$ 를 두고, 그 사이의 가운데 $x\_{j+1/2}$ 에 $b$ 를 둔다. 시간도 같아서 $E$ 는 $t\_n=n\thinspace\delta t$ 에, $b$ 는 $t\_{n+1/2}$ 에 둔다. 그러면 $b$ 를 갱신할 때 쓰는 $E$ 의 공간 차분과 $E$ 를 갱신할 때 쓰는 $b$ 의 공간 차분이 모두 갱신하는 자리의 바로 양옆 값으로 계산된다.

아래 그림의 파란 점이 $E$ 의 자리이고 빨간 네모가 $b$ 의 자리다. 점선은 $(x,t)=(1,0)$, $(2,0)$ 의 $E$ 로 $(1.5,0.5)$ 의 $b$ 를 갱신하고, 그 $b$ 와 $(2.5,0.5)$ 의 $b$ 로 $(2,1)$ 의 $E$ 를 갱신하는 것을 보인다.

![가로축 x 의 0 부터 4 까지, 세로축 t 의 0 부터 3 까지 정수 격자점에 파란 점 E, 반정수 격자점에 빨간 네모 b 가 있고, 네 점선이 두 번의 갱신에 쓰이는 이웃을 잇는다](figures/yee-scheme-leapfrog.svg)

$c\thinspace\delta t=h$ 로 잡고 $E\_0^0=1$, 나머지 $E\_j^0=0$ 에서 시작한다. 오른쪽으로 가는 파동이므로 반 걸음 전의 $b$ 는 $b\_{-1/2}^{-1/2}=1$ 이고 나머지는 $0$ 이다. 다음 절의 갱신 식에 $S=1$ 을 넣어 계산한다. 먼저 $b$ 를 반 걸음 보낸다.

$$
\begin{aligned}
b\_{1/2}^{1/2}&=b\_{1/2}^{-1/2}-(E\_1^0-E\_0^0)=0-(0-1)=1\cr
b\_{-1/2}^{1/2}&=b\_{-1/2}^{-1/2}-(E\_0^0-E\_{-1}^0)=1-(1-0)=0
\end{aligned}
$$

새 $b$ 로 $E$ 를 한 걸음 보낸다.

$$
\begin{aligned}
E\_1^1&=E\_1^0-(b\_{3/2}^{1/2}-b\_{1/2}^{1/2})=0-(0-1)=1\cr
E\_0^1&=E\_0^0-(b\_{1/2}^{1/2}-b\_{-1/2}^{1/2})=1-(1-0)=0
\end{aligned}
$$

펄스가 한 걸음에 정확히 한 칸 오른쪽으로 옮겨 갔다.

# 정의

## 1 차원 갱신

$S=c\thinspace\delta t/h$ 를 **Courant 수(Courant number)** 라 한다. Yee 방법은 직관 절의 두 식을 다음과 같이 갱신한다.

$$
\begin{aligned}
b^{n+1/2}\_{j+1/2}&=b^{n-1/2}\_{j+1/2}-S\bigl(E^n\_{j+1}-E^n\_j\bigr)\cr
E^{n+1}\_j&=E^n\_j-S\bigl(b^{n+1/2}\_{j+1/2}-b^{n+1/2}\_{j-1/2}\bigr)
\end{aligned}
$$

두 식은 번갈아 계산한다. $b$ 를 반 걸음 앞으로 보내고, 새 $b$ 로 $E$ 를 한 걸음 앞으로 보낸다. 이렇게 두 장이 서로를 넘어가며 갱신하는 시간 적분을 **도약 개구리 방식(leapfrog scheme)** 이라 한다. 직관 절의 계산은 $S=1$ 이다.

## Yee 칸

3 차원에서는 간격 $h$ 인 정육면체 칸을 쓴다. 전기장의 각 성분은 그 성분과 평행한 모서리의 가운데에 두고, 자기장의 각 성분은 그 성분에 수직인 면의 가운데에 둔다. 이 배치를 **Yee 칸(Yee cell)** 이라 한다. 전기장은 정수 시각에, 자기장은 반정수 시각에 둔다.

$x$ 에 수직인 면 하나에서 $B\_x$ 는 면의 가운데에 있고, 면의 네 변 가운데 둘에 $E\_y$, 나머지 둘에 $E\_z$ 가 있다. $B\_x$ 의 갱신은 다음이다.

$$
\frac{B_x^{n+1/2}-B_x^{n-1/2}}{\delta t}=-\frac{E_z^n(y+h)-E_z^n(y)}{h}+\frac{E_y^n(z+h)-E_y^n(z)}{h}
$$

$E\_z(y)$, $E\_z(y+h)$ 는 면의 두 $z$ 방향 변의 값이고, $E\_y(z)$, $E\_y(z+h)$ 는 두 $y$ 방향 변의 값이다. 양변에 $h^2$ 을 곱하면 이 식은 면을 지나는 자속의 변화율이 면의 둘레를 도는 $E$ 의 순환에 음수를 붙인 것과 같다는 Faraday 법칙의 적분꼴이다.

# 성질

## 정확도

공간 차분과 시간 차분이 모두 갱신하는 자리를 가운데에 둔 차분이므로, Yee 방법은 $h$ 와 $\delta t$ 에 대해 2 차 정확하다[^1].

## 안정성 조건

1 차원에서 Yee 방법은 $S\le 1$ 일 때 안정하다. 3 차원 정육면체 칸에서는 다음 조건이다[^2].

$$
c\thinspace\delta t\le\frac{h}{\sqrt3}
$$

1 차원 조건은 다음 절의 분산 관계에서 나온다. $S\gt 1$ 이면 $kh=\pi$ 인 파동에서 $\sin(\omega\delta t/2)=S\gt 1$ 이 되어 $\omega$ 가 실수가 아니고, 그 파동이 걸음마다 커진다.

## 수치 분산

$E$ 와 $b$ 를 진폭 $A$, $B$ 인 평면파로 두고, 각자 놓인 자리와 시각을 지수에 그대로 쓴다.

$$
\begin{aligned}
E^n\_j&=A\thinspace e^{i(kjh-\omega n\delta t)}\cr
b^{n+1/2}\_{j+1/2}&=B\thinspace e^{i(k(j+1/2)h-\omega(n+1/2)\delta t)}
\end{aligned}
$$

$b$ 의 갱신 식에 넣고 공통 지수로 나누면, 시간 차분에서 $e^{-i\omega\delta t/2}-e^{i\omega\delta t/2}=-2i\sin(\omega\delta t/2)$ 가, 공간 차분에서 $e^{ikh/2}-e^{-ikh/2}=2i\sin(kh/2)$ 가 나온다.

$$
\begin{aligned}
-2i\sin\tfrac{\omega\delta t}{2}\thinspace B&=-S\cdot2i\sin\tfrac{kh}{2}\thinspace A\cr
B\sin\tfrac{\omega\delta t}{2}&=S\sin\tfrac{kh}{2}\thinspace A
\end{aligned}
$$

$E$ 의 갱신 식에서도 같은 계산으로 $A\sin(\omega\delta t/2)=S\sin(kh/2)\thinspace B$ 가 나온다. 두 식을 곱하고 $AB$ 로 나누면 다음 관계다.

$$
\sin\frac{\omega\thinspace\delta t}{2}=S\sin\frac{kh}{2}
$$

참 관계는 $\omega=ck$ 이고, 양변에 $\delta t$ 를 곱하면 $\omega\delta t=S\thinspace kh$ 다. $S=1$ 이면 두 관계가 일치해 모든 파장이 속력 $c$ 로 가고, 직관 절의 펄스가 모양을 잃지 않은 것이 이 때문이다. $S=1/2$ 이고 한 파장이 두 칸인 $kh=\pi$ 이면 $\sin(\omega\delta t/2)=1/2$ 이므로 $\omega\delta t=\pi/3$ 이고, 참값은 $S\thinspace kh=\pi/2$ 다. 속력은 $\omega/k$ 이므로 둘의 비 $(\pi/3)/(\pi/2)=2/3$ 만큼 느려져 격자의 파동은 속력 $\tfrac23c$ 로 간다. 짧은 파장일수록 느려지므로 펄스는 퍼지며 뒤에 잔물결을 남긴다.

## 4 차 공간 차분

공간 차분에 반 칸 떨어진 두 점과 한 칸 반 떨어진 두 점을 함께 쓰면 공간 오차가 $O(h^4)$ 가 된다. $b$ 의 갱신은 다음이고, $E$ 의 갱신도 같은 꼴이다.

$$
b^{n+1/2}\_{j+1/2}=b^{n-1/2}\_{j+1/2}-S\Bigl(\frac98\bigl(E^n\_{j+1}-E^n\_j\bigr)-\frac1{24}\bigl(E^n\_{j+2}-E^n\_{j-1}\bigr)\Bigr)
$$

시간은 도약 개구리 방식 그대로이므로 시간 오차는 2 차다. 분산 관계는 다음이다.[^2]

$$
\sin\frac{\omega\thinspace\delta t}{2}=S\Bigl(\frac98\sin\frac{kh}{2}-\frac1{24}\sin\frac{3kh}{2}\Bigr)
$$

괄호 안의 최댓값은 $kh=\pi$ 에서 나온다. 이때 $\sin(\pi/2)=1$, $\sin(3\pi/2)=-1$ 이므로 값은 $9/8+1/24=7/6$ 이다. 좌변의 사인이 $1$ 을 넘지 않으려면 $S\cdot 7/6\le1$ 이어야 하므로 1 차원 안정성 조건은 $S\le 6/7$ 이다. $S=1/2$ 에서 한 파장이 네 칸인 $kh=\pi/2$ 의 파동은 Yee 방법에서 속력 $0.920c$, 4 차 차분에서 $1.001c$ 로 간다. 같은 위상 오차를 더 적은 칸으로 얻는 대신, 차분이 두 칸 넓어 경계와 물질의 경계면 근처에서는 따로 차분을 정해야 한다.

## 발산의 보존

Yee 칸에서 면마다 둘레의 순환으로 정의한 이산 회전의 이산 발산은 $0$ 이다. 한 정육면체의 여섯 면의 순환을 더하면 모든 모서리가 반대 방향으로 두 번 지나가 지워지기 때문이다. 그래서 처음에 $\nabla\cdot B=0$ 인 자기장은 갱신을 아무리 되풀이해도 이산 발산이 $0$ 이다[^1]. 이것은 [엇갈린 격자](staggered-grid.md)에서 이산 기울기와 이산 발산이 맞물리는 것과 같은 구조다.

# 활용

- 시간 영역 전자기 계산. 안테나, 도파관, 산란체 주위의 전자기파를 시간에 따라 계산하는 유한차분 시간 영역법(finite-difference time-domain method)의 기본 갱신이 Yee 방법이다[^2]. 한 걸음의 계산량이 칸 수에 비례하고 연립방정식을 풀지 않는다. 열린 공간을 계산할 때는 영역을 [완전 정합층](perfectly-matched-layer.md)으로 둘러싼다.
- 탄성파와 음파. 압력과 속도, 응력과 변위 속도처럼 한 장의 시간 변화가 다른 장의 공간 미분으로 주어지는 [파동방정식](wave-equation.md) 계열에 같은 엇갈린 배치가 쓰인다.

[^1]: Kane S. Yee, "Numerical solution of initial boundary value problems involving Maxwell's equations in isotropic media", *IEEE Transactions on Antennas and Propagation* **14** (1966), 302–307.
[^2]: Allen Taflove, Susan C. Hagness, *Computational Electrodynamics: The Finite-Difference Time-Domain Method*, 3rd ed., Artech House, 2005.

# 연관 문서

## 선수지식

- [Maxwell 방정식](maxwell-equations.md)
- [엇갈린 격자](staggered-grid.md)

## 더 알아보기

- [완전 정합층](perfectly-matched-layer.md)

#analysis #algorithms #linear_algebra
