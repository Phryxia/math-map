# 인공 압축성 방법

# 개요

**인공 압축성 방법(artificial compressibility method)** 은 비압축 유체의 압력에 시간 도함수를 더해, 유체를 조금 압축되는 것처럼 놓고 시간을 진행해 비압축 흐름을 얻는 수치 해법이다. 양 끝이 막힌 관에 물이 들어 있고 처음 속도가 관 가운데에서 가장 빠르게 오른쪽을 향한다고 하자. 물은 압축되지 않으므로 이런 속도는 있을 수 없고, 비압축 방정식에서는 압력이 매 순간 이것을 막도록 정해지지만 압력을 구하는 데 따로 방정식을 풀어야 한다.

인공 압축성 방법은 물이 모이는 곳에서 압력이 시간에 따라 오르게 한다. 오른 압력이 물을 되밀고, 그 흔들림이 점성으로 잦아들면 남는 흐름이 비압축 흐름이다.

# 직관

[Navier–Stokes 방정식](navier-stokes-equations.md)에서 속도 $u$ 에는 $\partial_tu=\dots$ 꼴의 식이 있지만 압력 $p$ 에는 시간 도함수가 든 식이 없고, 대신 $\mathrm{div}\thinspace u=0$ 이라는 조건이 주어진다. [Chorin 투영법](chorin-projection-method.md)은 이 조건을 맞추려고 시간 간격마다 압력의 [Poisson 방정식](poisson-equation.md)을 푼다.

구간 $[0,1]$ 의 관에서 1차원으로 보면, 속도는 양 끝에서 $0$ 이고 비압축 조건은 $\partial_xu=0$ 이다. 두 조건을 함께 만족하는 속도는 $u=0$ 뿐이다. 처음 속도 $u=\sin\pi x$ 는 $\partial_xu=\pi\cos\pi x$ 가 $0$ 이 아니므로 틀렸고, 오른쪽 절반에서 $\partial_xu\lt 0$ 이라 물이 오른쪽 끝에 모인다.

압력 식을 $\partial_tp=-c^2\partial_xu$ 로 둔다. $c\gt 0$ 은 고르는 상수다. 물이 모이는 오른쪽 절반에서는 $\partial_xu\lt 0$ 이므로 압력이 오르고, 오른 압력의 기울기가 물을 왼쪽으로 되민다. 점성계수를 $\nu$ 라 하면 속도 식은 다음 식이다.

$$
\partial_tu+\partial_xp=\nu\thinspace\partial_x^2u
$$

$u=a(t)\sin\pi x$, $p=b(t)\cos\pi x$ 로 놓으면 두 식은 $a'=\pi b-\nu\pi^2a$, $b'=-c^2\pi a$ 가 되고, $b$ 를 지우면 다음 식이 나온다.

$$
a''+\nu\pi^2a'+c^2\pi^2a=0
$$

$c=1$, $\nu=0.1$, $a(0)=1$, $b(0)=0$ 이면 특성근이 $-0.4935\pm 3.1026i$ 이다. 속도의 크기는 주기 약 $2.03$ 으로 흔들리면서 $e^{-0.4935t}$ 로 줄어, $t=10$ 에서 처음의 0.7% 가 남는다. 주기 $2.03$ 은 속력 $c=1$ 인 압력의 파동이 길이 $1$ 인 관을 한 번 왕복하는 시간 $2$ 에 가깝다. 시간이 지나면 $u\to 0$ 이고, 이것이 비압축 방정식의 답이다.

# 정의

## 인공 압축성 방정식

$\Omega\subset\mathbb R^d$ 를 유계 열린집합, $\nu\gt 0$ 을 점성계수, $f$ 를 바깥 힘, $c\gt 0$ 을 상수라 한다. 다음 연립방정식을 **인공 압축성 방정식(artificial compressibility equations)** 이라 한다[^1].

$$
\begin{gathered}
\partial_tu+(u\cdot\nabla)u-\nu\Delta u+\nabla p=f\cr
\partial_tp+c^2\thinspace\mathrm{div}\thinspace u=0
\end{gathered}
$$

경계 조건은 $\partial\Omega$ 에서 $u=0$ 이다. Navier–Stokes 방정식의 조건 $\mathrm{div}\thinspace u=0$ 을 둘째 식으로 바꾼 것이다. $c$ 를 **인공 음속(artificial sound speed)** 이라 하고, Chorin 은 $\delta=1/c^2$ 을 **인공 압축률(artificial compressibility)** 이라 불렀다. 직관 절의 관은 $d=1$, $f=0$ 이고 대류항을 뺀 선형 경우다.

둘째 식은 압축성 유체의 [연속 방정식](continuity-equation.md) $\partial_t\rho+\mathrm{div}\thinspace u=0$ 에 상태 방정식 $p=c^2\rho$ 를 넣은 것과 같다. $\rho$ 는 실제 밀도가 아니라 압력을 시간에 따라 갱신하려고 들인 변수다.

## 인공 압축성 방법

인공 압축성 방정식을 시간에 대해 진행해 정상 상태 $\partial_tu=0$, $\partial_tp=0$ 에 이를 때까지 푸는 방법을 인공 압축성 방법이라 한다. 직관 절의 관에서는 $t\to\infty$ 의 극한 $u=0$, $p=0$ 이 정상 상태다.

## 이중 시간 진행

시간에 따른 흐름에서는 물리 시간 $t$ 와 따로 가상 시간 $\tau$ 를 둔다. 물리 시간의 한 걸음 $t_n\to t_{n+1}$ 마다 $u^{n+1}$, $p^{n+1}$ 을 미지수로 놓고, 2 차 후진 차분을 쓰면 다음 두 식을 $\tau$ 에 대해 정상 상태까지 진행한다.

$$
\begin{gathered}
\partial_\tau u+\frac{3u-4u^n+u^{n-1}}{2\delta t}+(u\cdot\nabla)u-\nu\Delta u+\nabla p=f\cr
\partial_\tau p+c^2\thinspace\mathrm{div}\thinspace u=0
\end{gathered}
$$

이 방법을 **이중 시간 진행(dual time stepping)** 이라 한다. $\tau$ 에 대한 정상 상태에서는 $\mathrm{div}\thinspace u=0$ 이고 첫 식이 Navier–Stokes 방정식의 2 차 후진 차분 한 걸음이 되므로, 그 걸음의 답에는 $c$ 가 들어가지 않는다.

# 성질

## 정상 상태의 일치

$(u,p)$ 가 인공 압축성 방정식의 정상 상태이면 $(u,p)$ 는 정상 Navier–Stokes 방정식의 해다. 거꾸로 정상 Navier–Stokes 방정식의 해는 인공 압축성 방정식의 정상 상태다.

이 사실은 두 식에서 바로 나온다. $\partial_tp=0$ 이면 둘째 식에서 $\mathrm{div}\thinspace u=0$ 이고, $\partial_tu=0$ 이면 첫 식이 정상 Navier–Stokes 방정식의 운동량 식이 된다. 거꾸로도 두 식에 그대로 넣으면 된다.

이 사실에는 $c$ 가 들어가지 않는다. $c$ 는 정상 상태에 이르는 과정만 바꾸고 답은 바꾸지 않는다.

## 압력의 감쇠 파동방정식

대류항과 $f$ 를 뺀 선형 방정식에서 첫 식의 발산을 잡고 $\mathrm{div}\thinspace u=-c^{-2}\partial_tp$ 를 넣으면 다음 식이 나온다.

$$
\partial_t^2p=c^2\Delta p+\nu\Delta\partial_tp
$$

$\nu=0$ 이면 속력 $c$ 의 [파동방정식](wave-equation.md)이다. 발산의 오차는 압력의 파동으로 영역을 오가고, 점성 항 $\nu\Delta\partial_tp$ 가 그 파동을 줄인다. 직관 절의 $a''+\nu\pi^2a'+c^2\pi^2a=0$ 은 이 식에 $p=b(t)\cos\pi x$ 를 넣은 것과 같다.

직관 절의 관에서 $c\ge\nu\pi/2$ 이면 특성근의 실수부는 $-\nu\pi^2/2$ 로 $c$ 와 무관하다. $c$ 를 키워도 이 성분이 줄어드는 빠르기는 그대로이고 흔들림만 빨라진다. $c\lt\nu\pi/2$ 이면 느린 근이 $c\to 0$ 에서 $-c^2/\nu$ 에 가까워져 수렴이 느려진다.

## 에너지 등식

대류항과 $f$ 를 뺀 선형 방정식의 해는 다음 등식을 만족한다.

$$
\frac{d}{dt}\left(\frac12\Vert u\Vert^2+\frac{1}{2c^2}\Vert p\Vert^2\right)=-\nu\Vert\nabla u\Vert^2
$$

증명은 첫 식에 $u$ 를, 둘째 식에 $p/c^2$ 을 곱해 적분하는 데서 시작한다. $u=0$ 인 경계에서 부분적분하면 $\int_\Omega u\cdot\nabla p\thinspace dx=-\int_\Omega p\thinspace\mathrm{div}\thinspace u\thinspace dx$ 이고, 이 항이 둘째 식에서 나온 $\int_\Omega p\thinspace\mathrm{div}\thinspace u\thinspace dx$ 와 지워진다.

대류항이 있으면 다음 항이 남는다.

$$
\int_\Omega(u\cdot\nabla)u\cdot u\thinspace dx=-\frac12\int_\Omega\vert u\vert^2\mathrm{div}\thinspace u\thinspace dx
$$

Navier–Stokes 방정식에서는 $\mathrm{div}\thinspace u=0$ 이라 이 항이 $0$ 이지만 여기서는 아니다. Temam 은 대류항에 $(\mathrm{div}\thinspace u)u/2$ 를 더해 이 항을 지웠고, 그러면 같은 에너지 등식이 성립한다[^2].

## 시간 의존 흐름의 근사

해가 충분히 매끄러우면 $\delta=1/c^2\to 0$ 일 때 인공 압축성 방정식의 해는 같은 초기 속도의 Navier–Stokes 방정식의 해로 수렴한다[^2].

이 결과에 따르면 정상 상태만이 아니라 시간에 따른 흐름도 $c$ 를 크게 잡아 근사할 수 있다. 다만 명시적 차분으로 풀면 [CFL 조건](cfl-condition.md)(Courant–Friedrichs–Lewy condition)에 따라 시간 간격이 격자 간격 $h$ 에 대해 대략 $h/c$ 이하여야 하므로, $c$ 가 클수록 시간 걸음이 작아진다.

# 활용

- 정상 비압축 흐름의 계산. 인공 압축성 방정식은 압축성 유체의 방정식과 꼴이 같은 쌍곡형 방정식이므로, 압축성 흐름에 쓰던 명시적 시간 진행과 바람 위쪽 차분을 그대로 쓰고 Poisson 방정식은 풀지 않는다. Chorin 의 원 논문은 이 방법으로 정상 대류 흐름을 계산했다[^1].
- 시간에 따른 비압축 흐름. 정의 절의 이중 시간 진행으로 물리 시간의 걸음마다 $\mathrm{div}\thinspace u=0$ 을 맞추고, 가상 시간의 진행에는 정상 흐름과 같은 명시적 방법을 쓴다.
- 약압축성 입자법. 입자로 유체를 나타내는 방법에서는 실제 음속보다 훨씬 작은 인공 음속으로 압력을 밀도의 함수로 두어 Poisson 방정식을 피한다. 밀도의 상대 변화가 대략 흐름 속력과 $c$ 의 비의 제곱이므로, $c$ 를 최대 속력의 열 배쯤으로 잡아 밀도 변화를 1% 안팎으로 둔다.

[^1]: Alexandre J. Chorin, "A numerical method for solving incompressible viscous flow problems", *Journal of Computational Physics* **2** (1967), 12–26.

[^2]: Roger Temam, *Navier–Stokes Equations: Theory and Numerical Analysis*, North-Holland, 1977, 3장.

# 연관 문서

## 선수지식

- [Navier–Stokes 방정식](navier-stokes-equations.md)
- [파동방정식](wave-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis
