# Siegel 모듈라이 다양체

# 개요

**Siegel 모듈라이 다양체(Siegel modular variety)** 는 $g$ 차원 주편극 [아벨 다양체](abelian-varieties.md)의 동형류를 점으로 갖는 공간이다. 차원 $1$ 의 복소 토러스는 격자 $\mathbb Z+\mathbb Z\tau$ 의 [복소수](complex-numbers.md) $\tau$ 하나로 정해지는데, 차원이 $g$ 이면 수 하나 대신 $g\times g$ [행렬](matrices.md) 하나가 남는다. 사영공간에 들어가는 토러스만 남기면 그 행렬이 대칭이고 허수부가 양정부호여야 한다. 이런 행렬의 공간을 격자 기저를 바꾸는 정수 심플렉틱 군으로 나눈 것이 목록이다.

# 직관

차원 $1$ 의 복소 토러스 $\mathbb C/\Lambda$ 는 격자 $\Lambda=\mathbb Z\omega_1+\mathbb Z\omega_2$ 에 $1/\omega_1$ 을 곱해도 바뀌지 않으므로 $\Lambda=\mathbb Z+\mathbb Z\tau$, $\mathrm{Im}\thinspace\tau\gt 0$ 으로 적을 수 있다. 남은 자유도는 격자의 다른 기저를 고르는 것뿐이고 그 변환이 $\mathrm{SL_2}(\mathbb Z)$ 이므로, 토러스의 목록은 $\mathrm{SL_2}(\mathbb Z)\backslash\mathbb H$ 의 점이다.

차원 $g$ 에서 $\Lambda\subset\mathbb C^g$ 는 계수 $2g$ 의 격자다. 기저를 열로 늘어놓으면 $g\times 2g$ 행렬이 된다. 뒤쪽 $g$ 개 열이 $\mathbb C$ 위에서 일차독립이 되게 고른 뒤 그 $g\times g$ 부분의 역행렬을 왼쪽에 곱하면 행렬이 $\Omega=(\tau\ \ I_g)$ 꼴이 된다. 남은 것은 $g\times g$ 복소행렬 $\tau$ 하나, 곧 $g^2$ 개의 수다.

$g\ge 2$ 에서는 $\tau$ 를 아무렇게나 잡은 토러스가 사영공간에 들어가지 않는다. 사영성을 주는 선다발, 곧 주편극이 있으면 Riemann 조건(Riemann bilinear relations)에 따라 $\tau$ 가 대칭이고 $\mathrm{Im}\thinspace\tau$ 가 양정부호라야 한다. 대칭이면 대각선과 그 위쪽 성분만 자유로우므로 자유도는 $g^2$ 에서 $g(g+1)/2$ 로 줄고, $g=1$ 이면 $1$ 그대로다.

편극은 격자 위에 교대형식을 놓고, 그 형식을 보존하는 기저 변환만 같은 편극 아벨 다양체를 준다. 그 변환이 $\mathrm{Sp_{2g}}(\mathbb Z)$ 이고, $\tau$ 의 공간을 이 군으로 나눈 것이 목록이다.

# 정의

**Siegel 상반공간(Siegel upper half-space)** 은 대칭이고 허수부가 양정부호인 복소행렬의 집합이다.

$$
\mathbb H_g=\lbrace\tau\in M_g(\mathbb C):\tau^{\mathsf T}=\tau,\ \mathrm{Im}\thinspace\tau\gt 0\rbrace
$$

$\mathrm{Im}\thinspace\tau\gt 0$ 은 실대칭행렬 $\mathrm{Im}\thinspace\tau$ 가 양정부호라는 뜻이다. $\mathbb H_g$ 는 $\mathbb C^{g(g+1)/2}$ 의 열린 부분집합이고 $\mathbb H_1=\mathbb H$ 다. 다음 행렬은 대칭이고 허수부가 $I_2$ 이므로 $\mathbb H_2$ 의 원소다.

$$
\begin{pmatrix}i&1/2\cr 1/2&i\end{pmatrix}
$$

## 심플렉틱 군의 작용

$J$ 를 다음과 같이 둔다.

$$
J=\begin{pmatrix}0&I_g\cr -I_g&0\end{pmatrix}
$$

$J$ 가 정하는 교대형식을 보존하는 정수 행렬의 군이 정수 심플렉틱 군이다.

$$
\mathrm{Sp_{2g}}(\mathbb Z)=\lbrace\gamma\in \mathrm{GL_{2g}}(\mathbb Z):\gamma^{\mathsf T}J\gamma=J\rbrace
$$

$\gamma$ 를 $g\times g$ 블록으로 나누면 작용은 다음과 같다.

$$
\begin{aligned}
\gamma&=\begin{pmatrix}A&B\cr C&D\end{pmatrix}\cr
\gamma\cdot\tau&=(A\tau+B)(C\tau+D)^{-1}
\end{aligned}
$$

$C\tau+D$ 는 $\tau\in\mathbb H_g$ 에서 가역이고 결과가 다시 $\mathbb H_g$ 에 있다. $g=1$ 이면 $\mathrm{Sp_2}(\mathbb Z)=\mathrm{SL_2}(\mathbb Z)$ 이고 이 작용이 일차분수변환이다. $\gamma=J$ 로 잡으면 $A=D=0$, $B=I_g$, $C=-I_g$ 이므로 $\gamma\cdot\tau=I_g(-\tau)^{-1}=-\tau^{-1}$ 이고, $g=1$ 에서 $\tau\mapsto -1/\tau$ 다.

## Siegel 모듈라이 다양체

Siegel 모듈라이 다양체는 이 작용의 몫이다.

$$
\mathcal A_g=\mathrm{Sp_{2g}}(\mathbb Z)\backslash\mathbb H_g
$$

$\mathcal A_g$ 의 점과 $g$ 차원 주편극 복소 아벨 다양체의 동형류가 일대일로 대응한다. $\tau$ 에 대응하는 것은 $\mathbb C^g/(\tau\mathbb Z^g+\mathbb Z^g)$ 이고 편극은 $J$ 가 주는 교대형식이다.

$\tau$ 가 대각행렬 $\mathrm{diag}(\tau_1,\tau_2)\in\mathbb H_2$ 이면 격자가 두 좌표로 갈라진다. 그래서 두 [타원곡선](elliptic-curves.md)의 곱과 곱 편극이 대응한다.

$$
\mathbb C/(\mathbb Z+\mathbb Z\tau_1)\times\mathbb C/(\mathbb Z+\mathbb Z\tau_2)
$$

## 레벨 구조

$N\ge 1$ 에 대해 주합동 부분군(principal congruence subgroup)은 $N$ 으로 나눈 나머지가 단위행렬인 원소의 모임이다.

$$
\Gamma_g(N)=\lbrace\gamma\in \mathrm{Sp_{2g}}(\mathbb Z):\gamma\equiv I_{2g}\thinspace(\mathrm{mod}\thinspace N)\rbrace
$$

이 군으로 나눈 몫을 $\mathcal A_g(N)=\Gamma_g(N)\backslash\mathbb H_g$ 라 한다. 이 공간의 점은 주편극 아벨 다양체와 그 $N$ 등분점 위의 심플렉틱 기저의 쌍이고, 이 기저를 레벨 $N$ 구조(level N structure)라 한다.

# 성질

## 차원과 g=1 의 경우

$\mathcal A_g$ 의 차원은 $\mathbb H_g$ 와 같은 $g(g+1)/2$ 다. $g=1$ 이면 차원이 $1$ 이고 $\mathcal A_1=\mathrm{SL_2}(\mathbb Z)\backslash\mathbb H$ 로 [모듈러 곡선](modular-curves.md) $Y(1)$ 과 같다. [j 불변량](j-invariant.md)이 이 몫과 $\mathbb C$ 사이의 동형이다.

## 준사영성

$\mathcal A_g$ 는 $\mathbb Q$ 위에서 정의된 준사영 [대수다양체](algebraic-varieties.md)의 복소점 집합이다[^1]. 증명은 가중치가 충분히 큰 [Siegel 모듈러 형식](siegel-modular-forms.md)들로 몫 위의 함수를 만든다. 그 형식들이 만드는 등급환의 $\mathrm{Proj}$ 가 $\mathcal A_g$ 를 열린 부분집합으로 포함하는 사영다양체다.

## 궤도체 구조

$-I_{2g}$ 는 모든 $\tau$ 를 고정하므로 작용이 자유롭지 않고 $\mathcal A_g$ 는 매끄러운 다양체가 아니다. $N\ge 3$ 이면 $\Gamma_g(N)$ 이 자유롭게 작용하고 $\mathcal A_g(N)$ 이 매끄럽다. $\mathcal A_g$ 는 $\mathcal A_g(N)$ 을 유한군 $\mathrm{Sp_{2g}}(\mathbb Z/N)$ 으로 나눈 몫이다.

## 콤팩트화

$\mathcal A_g$ 는 콤팩트하지 않다. Baily–Borel 콤팩트화(Baily–Borel compactification)는 낮은 차원의 모듈라이 다양체를 경계로 붙인다.

$$
\mathcal A_g^\ast=\mathcal A_g\sqcup\mathcal A_{g-1}\sqcup\cdots\sqcup\mathcal A_0
$$

가장 큰 경계 조각 $\mathcal A_{g-1}$ 의 차원은 $(g-1)g/2$ 라 여차원이 $g$ 다. $g\ge 2$ 에서는 경계를 따라 특이점이 생기고, 특이점이 없는 콤팩트화가 필요하면 원환 콤팩트화(toroidal compactification)를 쓴다. $g=1$ 이면 경계가 한 점이고 이 콤팩트화가 첨점을 채우는 것과 같다.

## Torelli 사상

종수 $g$ 의 콤팩트 [Riemann 곡면](riemann-surfaces.md)에 그 [Jacobi 다양체](jacobian-variety.md)를 대응시키면 [곡선의 모듈라이 공간](moduli-of-curves.md)에서 $\mathcal A_g$ 로 가는 사상 $t\colon\mathcal M_g\to\mathcal A_g$ 가 나온다. Torelli 정리(Torelli theorem)에 따르면 $t$ 는 단사다. 곧 주편극을 갖춘 Jacobi 다양체가 곡선의 동형류를 결정한다.

$g\ge 2$ 에서 $\mathcal M_g$ 의 차원은 $3g-3$, $\mathcal A_g$ 의 차원은 $g(g+1)/2$ 다. $g=2,3$ 에서 두 수가 같아 $t$ 의 상이 조밀하고, $g\ge 4$ 에서 앞이 작으므로 $t$ 의 상의 닫힘이 진부분다양체다. 어떤 $\tau$ 가 Jacobi 다양체에서 오는지를 방정식으로 가리는 문제를 [Schottky 문제](schottky-problem.md)라 하고, $g=4$ 에서는 theta 상수들의 다항식 하나가 그 상의 닫힘을 정의한다[^2].

# 활용

- **Siegel 모듈러 형식.** $\mathbb H_g$ 위의 [정칙함수](holomorphic-functions.md) $f$ 가 모든 $\gamma$ 에서 $f(\gamma\cdot\tau)=\det(C\tau+D)^k f(\tau)$ 를 만족하면 가중치 $k$ 의 Siegel 모듈러 형식이고, $\mathcal A_g$ 위 선다발의 절단이다. $g=1$ 이면 [모듈러 형식](modular-forms.md)의 정의와 같다.
- **theta 함수.** [theta 급수](theta-series.md)의 변수 $\tau$ 가 $\mathbb H_g$ 를 달리고, 등분점에서 잰 theta 상수들이 $\mathcal A_g(N)$ 을 사영공간에 넣는다. Schottky 문제의 방정식도 이 상수들로 쓴다.
- **[Shimura 다양체](shimura-varieties.md).** $\mathcal A_g$ 는 심플렉틱 군에 딸린 Shimura 다양체이고, 그 코호몰로지 위의 Hecke 작용과 [Galois 표현](galois-representations.md)의 대응이 Langlands 대응의 한 경우다.
- **아벨 곡면의 산술.** $g=2$ 에서 $\mathcal A_2$ 의 점은 두 타원곡선의 곱이 아니면 종수 $2$ 곡선의 Jacobi 다양체이므로, $\mathcal A_2$ 의 유리점 계산이 종수 $2$ 곡선의 분류로 옮겨진다.

[^1]: W. L. Baily and A. Borel, "Compactification of Arithmetic Quotients of Bounded Symmetric Domains", Annals of Mathematics **84** (1966), 442–528.

[^2]: F. Schottky, "Zur Theorie der Abelschen Functionen von vier Variabeln", Journal für die reine und angewandte Mathematik **102** (1888), 304–352. g = 4 에서 이 다항식의 영점이 Jacobian 궤적의 닫힘과 같다는 증명은 J. Igusa, "On the Irreducibility of Schottky's Divisor", Journal of the Faculty of Science, University of Tokyo **28** (1981), 531–545.

# 연관 문서

## 선수지식

- [모듈러 곡선](modular-curves.md)
- [아벨 다양체](abelian-varieties.md)

## 더 알아보기

- [Siegel 모듈러 형식](siegel-modular-forms.md)
- [Shimura 다양체](shimura-varieties.md)
- [Schottky 문제](schottky-problem.md)

#number_theory #algebra #complex_analysis
