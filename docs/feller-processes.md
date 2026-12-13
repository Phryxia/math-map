# Feller 과정

# 개요

**Feller 과정(Feller process)** 은 시간이 연속인 Markov 과정 가운데, 시간 $t$ 뒤의 기댓값을 주는 작용소들이 연속함수의 공간 위에서 강연속 반군을 이루는 과정이다. 이산 시간의 [Markov 연쇄](markov-chains.md)는 전이행렬 하나를 거듭제곱해 모든 시점의 분포를 얻지만, 손님이 무작위로 들어오는 가게의 손님 수처럼 시간이 연속이면 모든 $t$ 마다 전이확률이 따로 있어 행렬 하나로 적을 수 없다. Feller 과정은 이 전이 작용소들의 $t=0$ 에서의 미분, 곧 생성원 하나로 과정 전체를 정하고, 생성원이 될 수 있는 작용소를 Hille–Yosida 정리의 조건으로 가른다.

# 직관

손님이 시간당 평균 $\lambda$ 명씩 들어오는 가게에서 시각 $t$ 의 누적 손님 수를 $X_t$ 라 한다. [Poisson 과정](poisson-process.md)이므로 지금 $x$ 명이면 시간 $t$ 뒤에 $x+k$ 명일 확률은 $e^{-\lambda t}(\lambda t)^k/k!$ 다. 손님 수의 함수 $f$ 에 대해 시간 $t$ 뒤의 기댓값을 $T(t)f(x)$ 로 쓰면, 각 경우의 값에 확률을 곱해 더한 것이다.

$$
T(t)f(x)=\sum_{k\ge0}e^{-\lambda t}\frac{(\lambda t)^k}{k!}f(x+k)
$$

예를 들어 $f(x)=x$ 이면 늘어난 손님 수의 기댓값이 $\lambda t$ 이므로 $T(t)f(x)=x+\lambda t$ 다.

$t$ 가 작으면 $e^{-\lambda t}\approx1-\lambda t$ 이고 $k\ge2$ 항은 $t^2$ 이하의 크기라 버린다. $k=0$ 과 $k=1$ 항만 남는다.

$$
T(t)f(x)\approx(1-\lambda t)f(x)+\lambda t\thinspace f(x+1)
$$

여기서 $f(x)$ 를 빼고 $t$ 로 나누면 순간 변화율이 다음 작용소로 나온다.

$$
Af(x)=\lim_{t\to0}\frac{T(t)f(x)-f(x)}{t}=\lambda\big(f(x+1)-f(x)\big)
$$

거꾸로 $A$ 에서 $T(t)$ 를 되찾을 수 있다. 한 칸 밀기 $Sf(x)=f(x+1)$ 와 항등 작용소 $I$ 로 쓰면 $A=\lambda(S-I)$ 다. $S$ 와 $I$ 는 서로 바꿔 곱해도 같으므로 지수함수가 두 인수로 갈리고, $e^{\lambda tS}$ 를 급수로 펼치면 위의 $T(t)$ 가 나온다. $S^k$ 는 $k$ 칸 밀기다.

$$
\begin{aligned}
e^{tA}&=e^{-\lambda t}e^{\lambda tS}\cr
&=\sum_{k\ge0}e^{-\lambda t}\frac{(\lambda t)^k}{k!}S^k
\end{aligned}
$$

순간 변화율 하나가 모든 시각의 전이를 정한다.

# 정의

## Feller 반군

$E$ 가 $\mathbb R^d$ 나 $\mathbb Z^d$ 같은 국소 콤팩트 거리 공간일 때, 무한원에서 $0$ 으로 가는 $E$ 위의 연속함수 공간을 $C_0(E)$ 로 쓰고 최댓값 노름을 준다. $C_0(E)$ 위의 작용소족 $T(t)$ 가 다음을 만족하면 **Feller 반군(Feller semigroup)** 이라 한다.

- 축약이다: 모든 $f$ 에 대해 $T(t)f$ 의 최댓값 노름이 $f$ 의 것을 넘지 않는다.
- [강연속 반군](c0-semigroups.md)이다: $T(0)=I$, $T(t+s)=T(t)T(s)$ 이고, $t\to0$ 에서 $T(t)f$ 가 $f$ 로 균등하게 다가간다.
- 양성을 보존한다: $0\le f\le1$ 이면 $0\le T(t)f\le1$ 이다.

직관 절의 $T(t)$ 는 $E=\mathbb Z$ 에서 Feller 반군이다. 확률의 가중평균이므로 $0\le f\le1$ 을 보존하고, $f$ 가 무한원에서 $0$ 으로 가면 $T(t)f$ 도 그렇다.

## Feller 과정과 생성원

Markov 과정 $X_t$ 의 전이 작용소 $T(t)f(x)=E_x\lbrack f(X_t)\rbrack$ 가 Feller 반군이면 $X_t$ 를 Feller 과정이라 한다. $E_x$ 는 $X_0=x$ 에서 출발한 과정의 기댓값이다. 극한 $(T(t)f-f)/t$ 가 균등하게 존재하는 $f$ 들에서 그 극한을 $Af$ 로 두고, $A$ 를 과정의 **생성원(infinitesimal generator)** 이라 한다.

Poisson 과정의 생성원은 직관 절의 $\lambda(S-I)$ 다. [Brown 운동](brownian-motion.md)에서는 $T(t)f(x)=E\lbrack f(x+B_t)\rbrack$ 다. $f$ 를 $x$ 둘레에서 Taylor 전개하고 $E\lbrack B_t\rbrack=0$, $E\lbrack B_t^2\rbrack=t$ 를 넣으면 일차항이 사라진다.

$$
\begin{aligned}
E\lbrack f(x+B_t)\rbrack&\approx f(x)+f'(x)E\lbrack B_t\rbrack+\tfrac12f''(x)E\lbrack B_t^2\rbrack\cr
&=f(x)+\tfrac12f''(x)\thinspace t
\end{aligned}
$$

그래서 생성원이 $Af=\tfrac12f''$ 이다. Poisson 과정은 한 칸 뛰는 확률로, Brown 운동은 흩어지는 폭으로 변화율이 정해진다.

# 성질

## 반군 법칙

Markov 성질에서 Chapman–Kolmogorov 방정식(Chapman–Kolmogorov equation)이 나오고, 이것이 $T(t+s)=T(t)T(s)$ 다. 시간 $t+s$ 뒤의 기댓값은 먼저 $s$ 동안 움직인 위치에서 다시 $t$ 동안의 기댓값을 평균한 것이다.

## 양의 최댓값 원리

정리. Feller 반군의 생성원 $A$ 와 정의역의 $f$ 에 대해, $f$ 가 $x_0$ 에서 음이 아닌 최댓값을 가지면 $Af(x_0)\le0$ 이다. 이것을 양의 최댓값 원리(positive maximum principle)라 한다[^1].

까닭은 $T(t)$ 가 확률의 가중평균이라는 데 있다. 평균은 최댓값을 넘지 못하므로 $T(t)f(x_0)\le f(x_0)$ 이고, 차를 $t$ 로 나눈 극한 $Af(x_0)$ 도 $0$ 이하다. Poisson 과정에서는 $f(x_0+1)\le f(x_0)$ 이므로 $\lambda\big(f(x_0+1)-f(x_0)\big)\le0$ 이다. Brown 운동에서는 최댓값에서 $f''(x_0)\le0$ 이다.

## Hille–Yosida–Ray 정리

정리. $C_0(E)$ 위의 작용소 $A$ 의 폐포가 Feller 반군의 생성원인 것은 다음 세 조건과 동치다[^1].

1. $A$ 의 정의역이 $C_0(E)$ 에서 조밀하다.
2. $A$ 가 양의 최댓값 원리를 만족한다.
3. 어떤 $\lambda\gt0$ 에서 $\lambda-A$ 의 치역이 조밀하다.

양의 최댓값 원리에서 다음 부등식이 나온다.

$$
\Vert(\lambda-A)f\Vert\ge\lambda\Vert f\Vert
$$

$\vert f\vert$ 가 가장 큰 점 $x_0$ 를 잡고, 필요하면 $f$ 대신 $-f$ 를 써서 $f(x_0)=\Vert f\Vert$ 로 두자. 원리로 $Af(x_0)\le0$ 이므로 $(\lambda-A)f(x_0)\ge\lambda f(x_0)=\lambda\Vert f\Vert$ 다. 이 부등식이 강연속 반군 문서의 Hille–Yosida 정리가 요구하는 조건이므로, 이 정리는 그 정리를 $C_0(E)$ 에 맞춘 것이다.

## 경로와 강 Markov 성질

정리. Feller 과정은 경로가 오른쪽 연속이고 왼쪽 극한을 갖는 판본을 갖고, 그 판본은 강 Markov 성질(strong Markov property)을 만족한다[^2].

Poisson 과정의 경로는 계단 모양이라 뛰는 순간 오른쪽 값을 갖고 왼쪽에서는 극한만 갖는다. 강 Markov 성질은 지금까지의 경로만 보고 정한 무작위 시각에서 과정이 새로 출발한다는 뜻이다.

## Dynkin 공식

정리. $f$ 가 생성원의 정의역에 있으면 다음 과정은 [마팅게일](martingales.md)이다[^2].

$$
M_t=f(X_t)-f(X_0)-\int_0^tAf(X_s)\thinspace ds
$$

$f(X_t)$ 의 변화에서 생성원이 예측한 변화를 빼면 평균이 $0$ 인 요동만 남는다는 뜻이다. 유계 정지시간 $\tau$ 에서 기댓값을 잡으면 다음이 나온다.

$$
E_x\lbrack f(X_\tau)\rbrack=f(x)+E_x\Big\lbrack\int_0^\tau Af(X_s)\thinspace ds\Big\rbrack
$$

이것을 Dynkin 공식(Dynkin's formula)이라 한다. 예를 들어 Brown 운동에 $f(x)=x^2$ 을 넣으면 $Af=\tfrac12f''=1$ 이므로 원점에서 출발할 때 $E\lbrack B_\tau^2\rbrack=E\lbrack\tau\rbrack$ 다.

# 활용

- Kolmogorov 후진 방정식. $u(t,x)=T(t)f(x)$ 는 $u_t=Au$ 를 만족하고 처음 값은 $f$ 다. Brown 운동에서는 이것이 [열방정식](heat-equation.md) $u_t=\tfrac12u_{xx}$ 다.
- [확률미분방정식](stochastic-differential-equations.md). 표류 계수 $b$ 와 확산 계수 $\sigma$ 로 정한 방정식 $dX_t=b(X_t)\thinspace dt+\sigma(X_t)\thinspace dB_t$ 의 해는 계수가 좋으면 Feller 과정이다. Brown 운동의 Taylor 전개를 같은 방식으로 하면 생성원이 다음과 같다.

$$
Af=bf'+\tfrac12\sigma^2f''
$$

- [Lévy 과정](levy-processes.md). 독립 정상 증분을 갖는 과정은 Feller 과정이고, 생성원이 Lévy–Khintchine 공식의 세 부분, 곧 표류, 확산, 도약으로 나뉜다. Poisson 과정은 도약만, Brown 운동은 확산만 있는 경우다.

[^1]: S. N. Ethier, T. G. Kurtz, *Markov Processes: Characterization and Convergence*, Wiley, 1986, 4 장.
[^2]: D. Revuz, M. Yor, *Continuous Martingales and Brownian Motion*, 3판, Springer, 1999, 3 장과 7 장.

# 연관 문서

## 선수지식

- [강연속 반군](c0-semigroups.md)
- [Brown 운동](brownian-motion.md)

## 더 알아보기

- [Lévy 과정](levy-processes.md)

#probability #functional_analysis
