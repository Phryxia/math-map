# Hilbert 공간

# 개요

**Hilbert 공간(Hilbert space)** 은 내적이 주어져 있고, 그 내적이 만드는 거리에 대해 완비인 벡터 공간이다. $\lbrack 0,2\pi\rbrack$ 위의 함수를 사인과 코사인의 합으로 쓸 때 각 성분의 크기를 평면 벡터의 좌표처럼 내적으로 구하고 싶지만, 성분이 무한히 많아 그 합이 원래 함수로 수렴하는지가 따로 문제가 된다. Hilbert 공간은 내적과 완비성을 함께 요구해, 직교, 정사영, 좌표 같은 평면의 기하를 이런 무한차원 공간에서 그대로 쓰게 한다.

# 직관

평면에서 점 $x$ 에서 직선 위로 내린 수선의 발은 직선 위에서 $x$ 와 가장 가까운 점이다. 유한차원에서는 이 가장 가까운 점이 실제로 존재한다는 것을 [콤팩트성](compactness.md)으로 보인다. 거리를 줄여 가는 점렬이 유계이므로 수렴하는 부분열이 있다.

무한차원에서는 이 논법이 통하지 않는다. 제곱합이 유한한 수열들의 공간에서 $e_n$ 을 $n$ 번째 좌표만 $1$ 인 수열이라 하면 모두 길이가 $1$ 이지만 $\Vert e_n-e_m\Vert=\sqrt2$ 여서 수렴하는 부분열이 없다.

그래도 거리의 하한에 다가가는 점렬 $y_n$ 은 서로 가까워진다. 내적은 다음 등식을 준다.

$$
\Vert u+v\Vert^2+\Vert u-v\Vert^2=2\Vert u\Vert^2+2\Vert v\Vert^2
$$

이 등식을 $u=x-y_n$, $v=x-y_m$ 에 쓰면 $\Vert y_n-y_m\Vert$ 가 $0$ 으로 간다. 서로 가까워지는 점렬이 늘 극한을 갖는 공간, 곧 [완비](completeness.md)인 공간이면 그 극한이 가장 가까운 점이다. 내적과 이 완비성을 함께 갖춘 공간이 Hilbert 공간이다.

# 정의

## 내적 공간과 노름

[복소수](complex-numbers.md)체 위의 [벡터 공간](vector-spaces.md) $H$ 에 대해, 사상 $(x,y)\mapsto\langle x,y\rangle$ 가 첫 변수에 대해 선형이고, 켤레대칭이며, 양의 정부호일 때 **내적(inner product)** 이라 하고, 내적을 준 공간을 [내적 공간](inner-product-spaces.md)이라 한다. 유도 노름은 다음 식이다.

$$
\Vert x\Vert=\sqrt{\langle x,x\rangle}
$$

[Cauchy–Schwarz 부등식](cauchy-schwarz.md)과 그로부터 나오는 삼각부등식, 곧 다음 두 부등식이 성립한다.

$$
\begin{gathered}
|\langle x,y\rangle|\le\Vert x\Vert\thinspace\Vert y\Vert \cr
\Vert x+y\Vert\le\Vert x\Vert+\Vert y\Vert
\end{gathered}
$$

따라서 내적 공간은 $d(x,y)=\lVert x-y\rVert$ 로 [거리 공간](metric-spaces.md)이 된다.

## Hilbert 공간

내적 공간 $H$ 가 유도 거리에 대해 완비이면, 즉 모든 Cauchy 수열이 $H$ 안에서 수렴하면 $H$ 를 **Hilbert 공간**이라 한다[^1].

## 대표적인 예

- 유한차원: $\mathbb C^n$ 에 $x_i\overline{y_i}$ 들의 합인 표준 내적을 준 공간.
- 수열 공간 $\ell^2$ : 제곱합이 유한한 복소수열 전체이고, 집합과 내적은 다음 두 식이다.

$$
\begin{gathered}
\ell^2=\Big\lbrace (x_n):\sum|x_n|^2\lt\infty\Big\rbrace \cr
\langle x,y\rangle=\sum x_n\overline{y_n}
\end{gathered}
$$

합은 $n=1$ 부터 $\infty$ 까지 걸친다.

- 함수 공간 $L^2(\mu)$ : [측도](measure.md) 공간 위에서 제곱적분가능한 [가측함수](measurable-functions.md)를 거의 어디서나 같음으로 동일시한 공간이고, 집합과 내적은 다음 두 식이다.

$$
\begin{gathered}
L^2(\mu)=\Big\lbrace f:\int|f|^2\thinspace d\mu\lt\infty\Big\rbrace \cr
\langle f,g\rangle=\int f\overline{g}\thinspace d\mu
\end{gathered}
$$

- 구간 $\lbrack 0,1\rbrack$ 위의 [연속함수](continuity.md) 전체에 $\langle f,g\rangle=\int_0^1 f\bar g\thinspace dx$ 를 준 내적 공간은 완비가 아니어서 Hilbert 공간이 아니다. $1/2$ 에서 $0$ 에서 $1$ 로 뛰는 계단함수에 다가가는 연속함수열이 서로 가까워지지만 연속인 극한이 없다.

## 직교성과 정규직교계

$\langle x,y\rangle=0$ 이면 $x$ 와 $y$ 가 **직교(orthogonal)** 한다고 한다. 서로 직교하고 각각의 노름이 $1$ 인 집합을 **정규직교계(orthonormal system)** 라 한다. 부분집합 $S$ 의 **직교여공간(orthogonal complement)** 은 다음 집합이다.

$$
S^{\perp}=\lbrace x\in H:\langle x,s\rangle=0\rbrace
$$

여기서 등식은 모든 $s\in S$ 에 대해 성립해야 한다.

- $\ell^2$ 의 $e_1,e_2,\dots$ 는 정규직교계다.
- $L^2\lbrack 0,2\pi\rbrack$ 에서 $e^{inx}/\sqrt{2\pi}$ $(n\in\mathbb Z)$ 는 정규직교계이고, 이것이 [Fourier 급수](fourier-series.md)의 바탕이다.
- $\ell^2$ 에서 $S=\lbrace e_1\rbrace$ 이면 $S^\perp$ 는 첫 좌표가 $0$ 인 수열 전체다.

# 성질

## 완비성과 닫힘

모든 유한차원 내적 공간은 완비다. $L^2(\mu)$ 의 완비성이 Riesz–Fischer 정리(Riesz–Fischer theorem)이고, 그 증명에 [단조 수렴 정리](monotone-convergence.md)와 [지배 수렴 정리](dominated-convergence.md)를 쓴다. 내적이 각 변수에 대해 연속이므로 직교여공간은 항상 닫힌 부분공간이다.

## 평행사변형 법칙

내적에서 유도된 노름은 다음 평행사변형 법칙을 만족한다.

$$
\Vert x+y\Vert^2+\Vert x-y\Vert^2=2\Vert x\Vert^2+2\Vert y\Vert^2
$$

역도 참이다(Jordan–von Neumann 정리). 이 등식을 만족하는 노름 공간에서는 편극 항등식(polarization identity)으로 내적이 정해진다. 따라서 [Banach 공간](banach-spaces.md) 가운데 평행사변형 법칙을 만족하는 것이 정확히 Hilbert 공간이다.

## 최근접점 정리

최근접점 정리(closest point theorem)에 따르면, $C$ 가 Hilbert 공간 $H$ 의 공집합이 아닌 닫힌 [볼록](convexity.md)집합이면, 임의의 $x$ 에 대해 다음 등식을 만족하는 $p\in C$ 가 유일하게 존재한다.

$$
\Vert x-p\Vert=\inf_{c\in C}\Vert x-c\Vert
$$

이 하한을 $d$ 로 쓴다.

증명은 $\lVert x-c_n\rVert\to d$ 인 점렬 $c_n\in C$ 를 잡는 데서 시작한다. 평행사변형 법칙을 $x-c_n$, $x-c_m$ 에 적용하면 다음 식을 얻는다.

$$
\begin{gathered}
\Vert c_n-c_m\Vert^2=2\Vert x-c_n\Vert^2+2\Vert x-c_m\Vert^2-4\Big\Vert x-\frac{c_n+c_m}{2}\Big\Vert^2 \cr
\le 2\Vert x-c_n\Vert^2+2\Vert x-c_m\Vert^2-4d^2
\end{gathered}
$$

볼록성으로 중점이 $C$ 에 있으므로 마지막 항의 노름 제곱은 $d^2$ 이상이고, 그래서 부등식이 성립한다. 우변이 0으로 가므로 점렬은 Cauchy 이고, 완비성과 $C$ 의 닫힘으로 극한이 $C$ 안에 있다.

유일성도 같은 부등식에서 나온다. 볼록성과 완비성 둘 중 하나만 빠져도 결론은 거짓이다.

## 정사영 정리와 직교분해

$M$ 이 닫힌 부분공간이면 최근접점 사상 $P_M$ 은 선형이고, 다음 분해가 성립한다.

$$
x=P_Mx+(x-P_Mx)
$$

여기서 $P_Mx\in M$ 이고 $x-P_Mx\in M^{\perp}$ 이다. 따라서 $H$ 는 직합으로 분해되고 다음 두 등식이 성립한다.

$$
\begin{gathered}
H=M\oplus M^{\perp} \cr
(M^{\perp})^{\perp}=M
\end{gathered}
$$

$P_M$ 은 멱등이고 자기수반이며 노름이 1 이하인 [선형사상](linear-maps.md)이다. 최근접점의 특징화는 "잔차가 $M$ 에 직교한다"는 정규방정식이며, 이는 통계의 최소제곱과 동일한 진술이다.

## Riesz 표현 정리

Riesz 표현 정리(Riesz representation theorem)에 따르면, $f$ 가 $H$ 위의 연속 선형범함수이면, 다음 두 식을 만족하는 $y$ 가 유일하게 존재한다[^2].

$$
\begin{gathered}
f(x)=\langle x,y\rangle \cr
\Vert f\Vert=\Vert y\Vert
\end{gathered}
$$

첫 식은 모든 $x\in H$ 에서 성립한다.

증명은 $f=0$ 이면 $y=0$ 으로 두는 데서 시작한다. 아니면 핵 $N=\ker f$ 는 닫힌 진부분공간이므로 직교분해로 $N^\perp$ 에 단위벡터 $z$ 가 있다. 임의의 $x$ 에 대해 $f(x)z-f(z)x$ 가 $N$ 에 속함을 확인하면 $y=\overline{f(z)}\thinspace z$ 가 답이다.

이 정리는 Hilbert 공간이 자기 자신의 쌍대공간과 (켤레선형으로) 동일함을 뜻한다. 약형식 편미분방정식의 해의 존재([Lax–Milgram 정리](lax-milgram.md)), 확률론의 [조건부 기댓값](conditional-expectation.md) 구성, [Radon–Nikodym 정리](radon-nikodym.md)의 von Neumann 식 증명이 모두 이 정리를 쓴다.

## Bessel 부등식과 Parseval 등식

$(e_n)$ 이 정규직교계이고 $c_n=\langle x,e_n\rangle$ 이면, 유한 부분합이 정사영이므로 피타고라스 정리에서 다음 Bessel 부등식(Bessel's inequality)이 나온다.

$$
\sum|\langle x,e_n\rangle|^2\le\Vert x\Vert^2
$$

합은 모든 $n$ 에 걸친다. 특히 계수열은 $\ell^2$ 에 속한다. 정규직교계가 완비(그 생성이 조밀, 동치로 $\lbrace e_n\rbrace^\perp=\lbrace 0\rbrace$)이면 정규직교기저(orthonormal basis)라 하고, 이때 부등식이 등식이 되어 다음 두 식이 성립한다.

$$
\begin{gathered}
x=\sum\langle x,e_n\rangle e_n \cr
\Vert x\Vert^2=\sum|\langle x,e_n\rangle|^2
\end{gathered}
$$

두 번째 식이 Parseval 등식(Parseval's identity)이다. 급수는 순서에 무관하게(무조건) 수렴하며, 부분합이 Cauchy임은 계수의 제곱합이 수렴한다는 사실과 완비성에서 나온다. 여기서 "기저"는 유한 선형결합을 뜻하는 Hamel 기저(Hamel basis)가 아니라 수렴하는 무한급수를 허용한 기저다.

## 분리가능 Hilbert 공간의 분류

모든 Hilbert 공간은 정규직교기저를 가진다(Zorn 보조정리를 쓰는 [선택공리](axiom-of-choice.md) 논증). 기저의 농도는 잘 정의되며 그것이 유일한 동형 불변량이다. 특히 $H$ 가 분리가능(가산 조밀부분집합 보유)하고 무한차원이면 기저가 가산이고, 다음 좌표 사상 $U$ 를 둘 수 있다.

$$
\begin{gathered}
U:H\to\ell^2 \cr
Ux=\big(\langle x,e_1\rangle,\langle x,e_2\rangle,\dots\big)
\end{gathered}
$$

$U$ 는 전단사 선형사상이며 내적을 보존한다(유니터리). 즉 무한차원 분리가능 Hilbert 공간은 동형을 무시하면 $\ell^2$ 하나뿐이다. $L^2\lbrack 0,1\rbrack$ 과 $\ell^2$ 를 잇는 동형은 Fourier 계수 사상이다.

## 무한차원의 성질

- 단위공은 노름 위상에서 콤팩트가 아니다(무한 정규직교계의 원소들은 서로 거리가 $\sqrt2$ 다).
- 유계가 아닌 조밀하게 정의된 연산자(미분 연산자 등)가 등장한다.
- 부분공간이 닫혀 있지 않을 수 있으며, 닫히지 않은 부분공간에는 정사영 정리가 적용되지 않는다.
- [스펙트럼 정리](spectral-theorem.md)는 유계 자기수반 연산자에 대해서도 성립하지만, [고윳값](eigenvalues.md)이 존재하지 않고 연속 스펙트럼만 있는 경우가 생긴다.

# 활용

## 최소제곱과 조건부 기댓값

설계행렬의 열이 생성하는 부분공간 위로 내리는 정사영이 최소제곱해다. 확률론에서는 $L^2(P)$ 안에서 부분 $\sigma$ 대수에 대한 가측함수들이 이루는 닫힌 부분공간 위로 내리는 정사영이 조건부 기댓값이다. [Markov 연쇄](markov-chains.md)와 martingale 이론이 이 정사영을 쓴다. [특이값 분해](singular-value-decomposition.md)의 최적 저계수 근사도 같은 정사영 논리다.

## 조화해석

$L^2$ 의 삼각함수계는 정규직교기저이고, 이때의 계수 전개가 Fourier 급수다. 유한 순환군 위에서 같은 일을 하면 [이산 Fourier 변환](fourier.md)이 된다. Parseval 등식은 두 경우 모두 에너지 보존을 나타낸다.

## 양자역학

상태는 단위벡터, 관측량은 자기수반 연산자, 측정 확률은 정규직교기저로 전개한 계수의 제곱이다. Parseval 등식이 확률의 총합이 1이라는 진술이 된다.

## 재생핵 Hilbert 공간

점 평가 범함수가 연속인 함수 공간이 [재생핵 Hilbert 공간](reproducing-kernel-hilbert-space.md)이다. Riesz 표현 정리가 각 점마다 대표 벡터를 주고, 그것이 커널 함수다. 커널 기법과 [Gauss 과정](gaussian-processes.md) 회귀가 이 구조를 쓴다. 정규화된 회귀의 해가 자료점의 커널 함수들의 선형결합이라는 표현자 정리(representer theorem)가 정사영 정리에서 유도된다.

[^1]: Wikipedia, "Hilbert space", https://en.wikipedia.org/wiki/Hilbert_space
[^2]: Wikipedia, "Riesz representation theorem", https://en.wikipedia.org/wiki/Riesz_representation_theorem

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)
- [완비성](completeness.md)
- [함수해석 개관](functional-analysis-overview.md)

## 더 알아보기

### 직교계와 전개

- [Fourier 급수](fourier-series.md)
- [Peter–Weyl 정리](peter-weyl.md)
- [구면조화함수](spherical-harmonics.md)
- [웨이블릿 변환](wavelet-transform.md)

### 작용소

- [유계 작용소](bounded-operators.md)
- [교대 사영](alternating-projections.md)
- [단조 작용소](monotone-operators.md)

### 다른 분야의 쓰임

- [Lax–Milgram 정리](lax-milgram.md)
- [재생핵 Hilbert 공간](reproducing-kernel-hilbert-space.md)
- [Haagerup 성질](haagerup-property.md)
- [Grothendieck 부등식](grothendieck-inequality.md)
- [Kirszbraun 정리](kirszbraun-theorem.md)

#functional_analysis #analysis #linear_algebra #probability
