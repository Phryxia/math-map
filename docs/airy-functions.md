# Airy 함수

# 개요

**Airy 함수(Airy function)** 는 미분방정식 $y''(z)=z\thinspace y(z)$ 의 해다. 무지개의 가장자리처럼 한쪽에서는 빛의 세기가 진동하고 다른 쪽에서는 지수적으로 사라지는 자리에서는, 양쪽에서 쓰던 근사식이 경계에서 무한대로 발산한다. Airy 함수는 이 경계 근방의 해를 정확한 함수 하나로 주어, 양쪽 영역의 근사를 잇는다.

# 직관

2계 [상미분방정식](ordinary-differential-equations.md) $y''=zy$ 를 $z$ 가 큰 양수인 곳에서 풀려고 해를 $e^{S(z)}$ 로 놓는다. $y''=((S')^2+S'')e^S$ 이므로 방정식은 $(S')^2+S''=z$ 가 된다. $S''$ 을 버리면 $S'\approx\pm\sqrt z$ 이고 $S\approx\pm\tfrac23 z^{3/2}$ 이다.

한 단계 더 보정하려고 $S'=\pm\sqrt z+w$ 로 두고 방정식에 넣는다. $w^2$ 과 $w'$ 을 버리고 $S''\approx\pm\frac12 z^{-1/2}$ 을 쓰면 다음이 남는다.

$$
\pm 2\sqrt z\thinspace w\pm\frac{1}{2\sqrt z}=0,\qquad w=-\frac{1}{4z}
$$

$w$ 를 적분하면 $-\frac14\log z$ 이므로 근사해는 $z^{-1/4}e^{\pm\frac23 z^{3/2}}$ 이다. $z$ 가 큰 음수인 곳에서 같은 계산을 하면 근사해가 $\lvert z\rvert^{-1/4}\sin(\tfrac23\lvert z\rvert^{3/2}+c)$ 꼴로 진동한다. 이 근사가 [WKB 근사](wkb-approximation.md)(Wentzel–Kramers–Brillouin)다.

두 근사 모두 앞인자 $\lvert z\rvert^{-1/4}$ 가 $z=0$ 에서 무한대가 된다. $y''=zy$ 의 해는 $z=0$ 에서 유한하므로 근사가 거기서 깨진 것이다. 계수 $z$ 의 부호가 바뀌는 이 자리를 회전점(turning point)이라 한다. 회전점의 양쪽에서 각각 쓴 근사를 이으려면, 감쇠하는 쪽의 상수와 진동하는 쪽의 상수 $c$ 사이의 관계가 필요하다.

회전점 근방에서는 근사 대신 방정식을 정확히 푼다. 계수가 다항식 $z$ 이므로 해를 [멱급수](power-series.md)로 놓고 계수를 맞추면 모든 $z$ 에서 수렴하는 해 둘이 나온다. 그 가운데 큰 양수 쪽에서 감쇠하는 해가 $\mathrm{Ai}$ 이고, $\mathrm{Ai}$ 를 음수 쪽에서 계산하면 $c=\pi/4$ 가 나온다.

# 정의

## 방정식과 두 해

**Airy 방정식(Airy equation)** $y'' = zy$ 의 해를 Airy 함수라 한다. 계수가 복소평면 전체에서 정칙이므로 모든 해가 정함수(entire function)다. 특이점은 무한대에만 있고, 그것이 비정칙 특이점(irregular singular point)이라 해의 점근이 방향에 의존한다. 표준 기저를 초깃값으로 고정한다.

$$
\mathrm{Ai}(0) = \frac{3^{-2/3}}{\Gamma(2/3)}, \quad
\mathrm{Ai}'(0) = -\frac{3^{-1/3}}{\Gamma(1/3)}, \quad
\mathrm{Bi}(0) = \frac{3^{-1/6}}{\Gamma(2/3)}, \quad
\mathrm{Bi}'(0) = \frac{3^{1/6}}{\Gamma(1/3)}
$$

여기서 $\Gamma$ 는 [감마 함수](gamma-function.md)다. 수치로는 $\mathrm{Ai}(0) = 0.355028\ldots$ 이고 $\mathrm{Ai}'(0) = -0.258819\ldots$ 다. Taylor 급수는 $y'' = zy$ 를 계수별로 풀면 바로 나온다. $y=\sum c_kz^k$ 로 두면 $y''$ 의 $z^k$ 계수는 $c_{k+2}$ 에 $(k+2)(k+1)$ 을 곱한 값이고 $zy$ 의 $z^k$ 계수는 $c_{k-1}$ 이다. 그래서 $c_2=0$ 이고 다음 점화식이 나온다.

$$
c_{k+2}=\frac{c_{k-1}}{(k+2)(k+1)}
$$

첨자가 $3$ 씩 건너뛰므로 $c_0$ 에서 $c_3,c_6,\dots$ 이, $c_1$ 에서 $c_4,c_7,\dots$ 이 정해지고 $c_2,c_5,\dots$ 는 모두 $0$ 이다. 예를 들어 $c_3=c_0/6$, $c_6=c_3/30=4c_0/6!$ 이다. 이렇게 얻은 두 급수를 놓는다.

$$
f(z) = \sum_k \frac{z^{3k}}{(3k)!}\prod_{j\lt k}(3j+1),\qquad g(z) = \sum_k \frac{z^{3k+1}}{(3k+1)!}\prod_{j\lt k}(3j+2)
$$

$f$ 와 $g$ 가 각각 $y(0)=1,y'(0)=0$ 과 $y(0)=0,y'(0)=1$ 인 해이고

$$
\mathrm{Ai}(z) = \mathrm{Ai}(0)\thinspace f(z) + \mathrm{Ai}'(0)\thinspace g(z)
$$

다. 이 급수는 모든 $z$ 에서 수렴한다. $f(1)=1+1/6+1/180+\cdots\approx 1.17$ 이다.

## 적분 표현

[실수](real-numbers.md) $x$ 에 대해

$$
\mathrm{Ai}(x) = \frac{1}{\pi}\int_0^{\infty}\cos\negthinspace\left(\frac{t^3}{3} + xt\right)dt
$$

이며, 복소평면에서는

$$
\mathrm{Ai}(z) = \frac{1}{2\pi i}\int_{\mathcal{C}} \exp\negthinspace\left(\frac{t^3}{3} - zt\right)dt
$$

로 쓴다. 경로 $\mathcal{C}$ 는 $\arg t = -\pi/3$ 방향의 무한대에서 들어와 $\arg t = +\pi/3$ 방향의 무한대로 나간다. 피적분함수가 그 두 부채꼴에서 급격히 감쇠하므로 적분이 수렴한다.

이 적분이 방정식을 만족하는 것은 $z$ 로 두 번 미분하면 피적분함수에 $t^2$ 이 곱해지기 때문이다. $t^2-z$ 를 곱한 피적분함수는 다음과 같이 $t$ 에 대한 도함수다.

$$
(t^2-z)\exp\negthinspace\left(\frac{t^3}{3}-zt\right)=\frac{d}{dt}\exp\negthinspace\left(\frac{t^3}{3}-zt\right)
$$

경로의 양 끝에서 지수함수가 $0$ 으로 가므로 그 적분이 $0$ 이고, 그래서 $y''-zy=0$ 이다.

경로를 다른 두 부채꼴 쌍으로 잡으면 $\mathrm{Ai}(\omega z)$ 와 $\mathrm{Ai}(\omega^2 z)$ 를 얻는다. 여기서 $\omega = e^{2\pi i/3}$ 다. 세 경로의 합이 닫힌 경로이므로 적분이 0 이 되고, 여기서 곧바로

$$
\mathrm{Ai}(z) + \omega\mathrm{Ai}(\omega z) + \omega^2\mathrm{Ai}(\omega^2 z) = 0
$$

이 따라 나온다. 2차원 해공간에 놓인 감쇠해 셋 사이의 유일한 선형관계다. $\mathrm{Bi}$ 는 이 셋의 조합으로

$$
\mathrm{Bi}(z) = i\thinspace\omega\mathrm{Ai}(\omega z) - i\thinspace\omega^2\mathrm{Ai}(\omega^2 z)
$$

로 정의되며, 실축에서 실숫값을 가지고 $z \to +\infty$ 에서 지수적으로 증가하는 해다.

# 성질

## 회전점의 표준형

계수가 단순 영점을 갖는 방정식 $y''=Q(z)y$ 는 영점 근방에서 좌표를 다시 잡으면 Airy 방정식이 된다. 그래서 Airy 함수는 회전점 하나를 가진 문제의 표준형(normal form)이다.

## 두 안장점의 합류

$\mathrm{Ai}$ 의 적분 표현에서 지수는 $t^3/3 - zt$ 이고, 도함수 $t^2-z$ 가 $0$ 인 안장점은 $t = \pm\sqrt{z}$ 두 개다. $t=\pm\sqrt z$ 를 넣으면 지수는 $\pm\tfrac13z^{3/2}\mp z^{3/2}=\mp\tfrac23 z^{3/2}$ 이므로 둘의 작용 차이는 [Laplace 방법](laplace-method.md)에서 말하는 $A = \tfrac43 z^{3/2}$ 다. $z$ 가 크면 두 안장점이 멀리 떨어져 하나가 압도적으로 지배하므로 큰 양수에서 해가 지수적으로 감쇠하고, 큰 음수에서는 두 기여의 크기가 같아 간섭이 진동을 만든다. $z\to 0$ 에서 두 안장점이 원점으로 합류하면 어느 쪽도 지배하지 않고, 그래서 회전점에서 근사가 깨진다.

## 두 방향의 점근

$x \to +\infty$ 에서 $\zeta = \tfrac23 x^{3/2}$ 로 두면

$$
\mathrm{Ai}(x) \sim \frac{e^{-\zeta}}{2\sqrt{\pi}\thinspace x^{1/4}}\sum_{k\ge0}\frac{(-1)^k u_k}{\zeta^k},
\qquad
\mathrm{Bi}(x) \sim \frac{e^{\zeta}}{\sqrt{\pi}\thinspace x^{1/4}}\sum_{k\ge0}\frac{u_k}{\zeta^k}
$$

이고, $x \to -\infty$ 에서 $\xi = \tfrac23\lvert x\rvert^{3/2}$ 로 두면

$$
\mathrm{Ai}(-\lvert x\rvert) \sim \frac{1}{\sqrt{\pi}\thinspace\lvert x\rvert^{1/4}}\sin\negthinspace\left(\xi + \frac{\pi}{4}\right),
\qquad
\mathrm{Bi}(-\lvert x\rvert) \sim \frac{1}{\sqrt{\pi}\thinspace\lvert x\rvert^{1/4}}\cos\negthinspace\left(\xi + \frac{\pi}{4}\right)
$$

다. 계수는 $u_0 = 1$ 과

$$
u_k = \frac{(6k-5)(6k-3)(6k-1)}{216\thinspace k\thinspace(2k-1)}\thinspace u_{k-1}
$$

로 정해진다. 앞인자 $x^{-1/4}$ 는 WKB 해의 $Q^{-1/4}$ 가 $Q = x$ 인 경우이고, 진동 쪽의 $\pi/4$ 가 직관 절의 상수 $c$ 다. 두 점근이 같은 정함수를 두 영역에서 쓴 것이므로, 둘을 짝지은 것이 WKB 근사의 연결 공식(connection formula)이다.

## Stokes 선의 배치

Airy 함수는 [Stokes 현상](stokes-phenomenon.md)이 일어나는 가장 작은 예다. 두 안장점의 지수항은 $e^{\mp\frac23 z^{3/2}}$ 이므로, 어느 항이 얼마나 큰지는 $z^{3/2}$ 의 실수부가 결정한다.

| 선 | 조건 | 각도 | 일어나는 일 |
|---|---|---|---|
| Stokes 선 | $z^{3/2}$ 가 실수 | $\arg z = 0,\ \pm\tfrac{2\pi}{3}$ | 작은 항의 계수가 켜지고 꺼진다 |
| anti-Stokes 선 | $\mathrm{Re} z^{3/2} = 0$ | $\arg z = \pm\tfrac{\pi}{3},\ \pi$ | 두 항의 크기가 뒤바뀐다 |

$\arg z = \pi$ 가 anti-Stokes 선이므로 음의 실축에서 해가 진동한다. 두 지수항의 크기가 정확히 같아 어느 쪽도 지배하지 못하고, 둘의 간섭이 그대로 보인다.

이 배치를 함수 관계로 쓴 것이

$$
\mathrm{Ai}\negthinspace\left(z\thinspace e^{\mp 2\pi i/3}\right) = \tfrac12 e^{\pm i\pi/3}\left[\mathrm{Ai}(z) \mp i \mathrm{Bi}(z)\right]
$$

이며, 계수 $\tfrac12$ 과 위상 $\pi/3$ 이 이 문제의 Stokes 상수(Stokes constant)다. 실축의 $\mathrm{Ai}$ 와 $\mathrm{Bi}$ 로 회전한 방향의 값이 정해진다.

## 점근급수 계수의 증가율

[점근급수](asymptotic-series.md) 계수 $u_k$ 는 $k$ 에 대해 계승 규모로 커진다. 점화식의 분자는 $k$ 가 클 때 $(6k)^3=216k^3$ 에 가깝고 분모는 $216k\cdot 2k=432k^2$ 에 가까워 $u_k/u_{k-1} \to k/2$ 이므로 $u_k$ 는 $\Gamma(k)/2^k$ 규모이고, $\zeta^k$ 로 나눈 항이 최소가 되는 지점은 $u_k/u_{k-1} = \zeta$ 를 만족하는 곳, 즉 $k \approx 2\zeta$ 부근이다.

거기서 잘랐을 때 남는 오차는 $e^{-2\zeta}$ 규모이며, $2\zeta = \tfrac43 z^{3/2} = A$ 이므로 이 오차는 두 안장점의 크기 비 $e^{-\zeta}/e^{+\zeta}$ 와 같다. 한 급수의 계수 증가율과 다른 해의 크기 사이의 이런 관계를 다루는 이론이 resurgence 다. $\zeta$ 가 클수록 최적 절단점이 멀어지고 도달 가능한 정밀도가 지수적으로 좋아지므로, $x$ 가 커질수록 점근급수가 정확해진다.

## Wronskian 과 영점

$$
\mathrm{Ai}(z)\mathrm{Bi}'(z) - \mathrm{Ai}'(z)\mathrm{Bi}(z) = \frac{1}{\pi}
$$

이다. $y''=zy$ 에 1계 항이 없으므로 [Wronski 행렬식](wronskian.md)이 상수이고, $z=0$ 의 초깃값을 넣으면 두 항의 $3$ 의 거듭제곱이 모두 $3^{-1/2}$ 이 된다.

$$
\begin{aligned}
W(0)&=\frac{3^{-2/3}\cdot 3^{1/6}+3^{-1/3}\cdot 3^{-1/6}}{\Gamma(1/3)\Gamma(2/3)}\cr
&=\frac{2\cdot 3^{-1/2}}{\Gamma(1/3)\Gamma(2/3)}
\end{aligned}
$$

여기에 $\Gamma(1/3)\Gamma(2/3) = 2\pi/\sqrt{3}$ 을 넣으면 값이 $1/\pi$ 이다.

$\mathrm{Ai}$ 의 영점은 모두 음의 실축 위에 있다. 진동 점근의 사인이 0 이 되는 조건은 $\xi+\pi/4=n\pi$ 이고, $\xi=\tfrac23\lvert x\rvert^{3/2}$ 이므로 $\lvert x\rvert^{3/2}=3(4n-1)\pi/8$ 이다. 여기서

$$
a_n \approx -\left(\frac{3\pi(4n-1)}{8}\right)^{2/3}
$$

를 얻는다. 파수 $\sqrt{\lvert x\rvert}$ 가 커지므로 영점 사이의 간격이 $\lvert a_n\rvert^{-1/2}$ 로 줄어든다. 이 점근은 $n=1$ 에서 이미 1 퍼센트 이내이고 $n$ 이 커지면 오차가 빠르게 작아진다.

## 퇴화 정상점의 균등 표준형

같은 보편성이 미분방정식이 아니라 적분 쪽에서도 나타난다. [정상위상법](stationary-phase.md)은 정상점마다 $\lambda^{-1/2}$ 크기의 기여를 주지만 $\varphi''(x_0)=0$ 이면 그 공식이 무너진다. 매개변수 $\mu$ 를 따라 정상점 두 개가 다가와 충돌하는 상황이 전형적이고, 그 국소 표준형이 3 차식이다.

$$
I(\lambda,\mu)=\int_{-\infty}^{\infty}e^{i\lambda(x^3/3-\mu x)}\thinspace dx
=\frac{2\pi}{\lambda^{1/3}}\mathrm{Ai}\negthinspace\big(-\mu\lambda^{2/3}\big)
$$

$x=\lambda^{-1/3}s$ 로 두면 $\lambda x^3/3=s^3/3$, $\lambda\mu x=\mu\lambda^{2/3}s$, $dx=\lambda^{-1/3}ds$ 이므로 다음이 된다.

$$
I(\lambda,\mu)=\lambda^{-1/3}\int_{-\infty}^{\infty}e^{i(s^3/3+ts)}\thinspace ds,\qquad t=-\mu\lambda^{2/3}
$$

이 적분은 [정상위상법](stationary-phase.md) 문서의 식대로 $2\pi\mathrm{Ai}(t)$ 이므로 근사가 아닌 항등식이다.

- 합류점의 크기. $\mu=0$ 에서 크기가 $\lambda^{-1/3}$ 이다. 정상점이 분리되어 있을 때의 $\lambda^{-1/2}$ 보다 크다.
- 두 영역의 연결. $\mu\gt 0$ 을 고정하고 $\lambda\to\infty$ 로 보내면 $\mathrm{Ai}(-\mu\lambda^{2/3})$ 의 진동 점근이 $\lambda^{-1/6}$ 를 내놓아 전체가 $\lambda^{-1/3}\cdot\lambda^{-1/6}=\lambda^{-1/2}$ 로 돌아간다. $\mu\lt 0$ 이면 감쇠 점근이 지수적으로 작은 값을 준다. $\mathrm{Ai}$ 한 함수가 진동 영역과 지수 영역, 그 사이의 전이층을 하나의 식으로 나타낸다.

일반적인 위상 $\varphi(x,\mu)$ 에 대해서도 $\varphi$ 를 3 차 표준형으로 옮기는 좌표변환을 잡으면

$$
I\sim 2\pi e^{i\lambda\eta}\Big[\frac{p_0}{\lambda^{1/3}}\mathrm{Ai}\big(\lambda^{2/3}\zeta\big)+\frac{i\thinspace q_0}{\lambda^{2/3}}\mathrm{Ai}'\big(\lambda^{2/3}\zeta\big)\Big]
$$

가 되고, $\zeta$ 는 두 임계값의 차이 $\tfrac43|\zeta|^{3/2}=|\varphi(x_1)-\varphi(x_2)|$ 로 정해진다. 이것이 Chester–Friedman–Ursell 균등 점근(uniform asymptotics)이다. 이 $\zeta$ 는 위 「두 안장점의 합류」에서 본 작용 차이 $A$ 와 같은 양이고, 미분방정식 쪽 회전점과 적분 쪽 퇴화 정상점이 같은 대상임이 여기서 드러난다.

# 활용

## 계산법의 담당 구간

급수, 점근급수, 적분 표현은 담당하는 $x$ 의 범위가 다르다.

작은 $x$ 에서는 수렴급수를 쓴다. 점근급수의 최적 절단항은 $k \approx 2\zeta$ 이고 $\zeta = \tfrac23 x^{3/2}$ 이므로, $x$ 가 작으면 절단항이 1 보다 작아 더할 항이 없다.

큰 $x$ 에서는 점근급수를 쓴다. 수렴급수의 최대항은 $\mathrm{Ai}(x)$ 보다 훨씬 크고 그 비가 $x$ 와 함께 커지므로, 고정된 정밀도로 더하면 상쇄로 유효숫자를 잃는다.

적분 표현 $\int_0^T \cos(t^3/3 + xt)\thinspace dt$ 는 자른 자리의 꼬리가 남는다. $t$ 가 클 때 피적분함수가 $\cos(t^3/3)$ 처럼 빠르게 진동하므로 [부분적분](integration-by-parts.md)으로 꼬리가 $1/(\pi T^2)$ 규모이고, 이 값이 $\mathrm{Ai}(x)$ 보다 크면 절단오차가 답보다 커진다. 경로를 안장점을 지나는 방향으로 돌려 피적분함수를 감쇠시키면 꼬리가 지수적으로 줄어든다.

수렴하는 급수가 큰 $x$ 에서 쓸 수 없고 발산하는 급수가 정확해지는 역전이 점근해석이 다루는 현상이다.

## 선형 퍼텐셜의 정확한 준위

$V(x) = \lvert x\rvert$ 의 바닥 준위는 WKB 근사로 $0.8853$ 이고 정확값은 $0.8086$ 이다. 이 정확값은 $\mathrm{Ai}$ 의 도함수의 첫 영점에서 나온다. $\hbar = m = 1$ 에서 방정식은 $y'' = 2(\lvert x\rvert - E)y$ 이고, $x\gt 0$ 에서 $u = 2^{1/3}(x - E)$ 로 두면 그대로 $y_{uu} = u\thinspace y$ 다. 무한대에서 감쇠해야 하므로 해는 $\mathrm{Ai}$ 뿐이고, 원점에서의 대칭성이 조건을 준다.

| 대칭 | 원점 조건 | 준위 | 값 |
|---|---|---|---|
| 짝 | $y'(0)=0$ | $E = -a'\_n / 2^{1/3}$ | $E_0 = 1.018793/1.259921 = 0.808617$ |
| 홀 | $y(0)=0$ | $E = -a_n / 2^{1/3}$ | $E_1 = 2.338107/1.259921 = 1.855757$ |

$a_n$ 은 $\mathrm{Ai}$ 의 영점, $a'\_n$ 은 $\mathrm{Ai}'$ 의 영점이다. WKB 가 9% 어긋난 바닥 준위가 Airy 함수의 도함수 첫 영점으로 정확히 결정되고, 준위가 올라갈수록 영점 점근이 좋아지면서 두 값이 만난다.

## 초점과 무지개

Airy 는 1838년 무지개의 과잉 아치(supernumerary arc)를 설명하려고 이 적분을 도입했다. 기하광학은 무지개 각도에서 세기가 발산한다고 예측한다. 광선 두 개가 합류하는 초곡선(caustic) 근방에서 위상차가 편각의 3차식이고 그 적분이 $\int\cos(t^3/3 + xt)\thinspace dt$ 이므로, 실제 세기는 유한하고 안쪽에 옅은 띠가 여러 줄 따라붙는다. 밝은 쪽의 진동이 과잉 아치이고 어두운 쪽의 지수적 꼬리는 기하광학이 그림자로 예측한 영역에 남는 빛이다.

초곡선 회절, 직선 모서리 근처의 빛의 세기, 전리층에서 되돌아오는 전파, 균일한 힘을 받는 입자의 파동함수가 모두 같은 형태다. "두 해가 합류하는 자리" 라는 조건만 같으면 세부 사정과 무관하게 Airy 함수가 나온다.[^1]

## 무작위 행렬의 가장자리

큰 무작위 [행렬](matrices.md)의 [고윳값](eigenvalues.md) 분포는 가장자리에서 [Wigner 반원법칙](wigner-semicircle.md)의 제곱근으로 끊기는데, 그 근방을 $N^{2/3}$ 배로 확대하면 다음 Airy 핵이 나타난다.

$$
\frac{\mathrm{Ai}(x)\mathrm{Ai}'(y) - \mathrm{Ai}'(x)\mathrm{Ai}(y)}{x-y}
$$

이때 최대 고윳값의 극한분포가 [Tracy–Widom 분포](tracy-widom.md)가 된다. 분포가 [Painlevé 방정식](painleve-equations.md) 가운데 Painlevé II 방정식으로 기술되고 그 해의 경계조건이 $\mathrm{Ai}$ 라는 점에서, 회전점 근방의 보편성이 확률론까지 이어진다.

[^1]: M. V. Berry, C. Upstill, *Catastrophe optics: morphologies of caustics and their diffraction patterns*, Progress in Optics XVIII (1980). 초곡선의 분류와 각 유형에 대응하는 회절 적분. 접힘(fold) 초곡선의 표준 적분이 Airy 함수다.

# 연관 문서

## 선수지식

- [상미분방정식](ordinary-differential-equations.md)
- [Stokes 현상](stokes-phenomenon.md)
- [정상위상법](stationary-phase.md)

## 더 알아보기

- [WKB 근사](wkb-approximation.md)
- [Painlevé 방정식](painleve-equations.md)

#analysis #complex_analysis #computation
