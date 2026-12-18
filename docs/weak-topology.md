# 약한 위상

# 개요

**약한 위상(weak topology)** 은 노름 공간의 점들이 가까운지를, 모든 유계 선형범함수의 값이 가까운지로 정하는 위상이다. 구간 $[0,2\pi]$ 위의 함수 $\sin t,\sin 2t,\sin 3t,\dots$ 는 갈수록 빨리 진동하고, 차의 제곱을 적분한 거리로 재면 어느 함수에도 가까워지지 않는다.

그런데 고정한 함수 $g$ 를 곱해 적분하면 그 값은 $0$ 으로 간다. 약한 위상은 이런 수열을 $0$ 으로 수렴한다고 보아, 노름으로는 극한이 없는 유계 수열에서 극한을 잡는다.

# 직관

$L^2\lbrack 0,2\pi\rbrack$ 에서 $f_n(t)=\sin nt$ 를 본다. 노름은 다음 값이고 $n$ 에 따라 줄지 않는다.

$$
\Vert f_n\Vert^2=\int_0^{2\pi}\sin^2 nt\thinspace dt=\pi
$$

$n\ne m$ 이면 $\Vert f_n-f_m\Vert^2=2\pi$ 라서 어느 부분열도 노름으로 수렴하지 않는다.

$g$ 를 $\lbrack 0,\pi\rbrack$ 에서 $1$, 나머지에서 $0$ 인 함수로 두고 $f_n$ 에 곱해 적분한다. 값은 $(1-\cos n\pi)/n$ 이고, $n$ 이 홀수이면 $2/n$, 짝수이면 $0$ 이라 $0$ 으로 간다. $g$ 가 어떤 $L^2$ 함수이든 같다. $\sin nt/\sqrt\pi$ 들이 정규직교이므로 Bessel 부등식(Bessel's inequality)으로 다음 부등식이 성립한다.

$$
\sum\Big\vert\int_0^{2\pi}g(t)\sin nt\thinspace dt\Big\vert^2\le\pi\Vert g\Vert^2
$$

합은 $n\ge 1$ 에 걸치고, 합이 유한하니 각 항이 $0$ 으로 간다. $g$ 를 곱해 적분하는 것은 $L^2$ 위의 유계 선형범함수이고, $L^2$ 의 유계 선형범함수는 모두 이 꼴이다. 그래서 $f_n$ 은 어느 유계 선형범함수로 재어도 $0$ 으로 간다. 이 수렴을 약한 수렴이라 한다.

# 정의

## 약한 위상

$X$ 를 노름 공간, $X^\ast$ 를 그 [쌍대 공간](dual-space.md)이라 한다. $X$ 의 **약한 위상** 은 모든 $f\in X^\ast$ 를 연속으로 만드는 가장 거친 위상이고 $\sigma(X,X^\ast)$ 로 쓴다. $x_0$ 의 기저 근방은 유한 개의 $f_1,\dots,f_k\in X^\ast$ 와 $\varepsilon\gt 0$ 으로 정한 다음 집합이다.

$$
V=\lbrace x\in X\thinspace :\thinspace \vert f_j(x)-f_j(x_0)\vert\lt\varepsilon,\thinspace j=1,\dots,k\rbrace
$$

직관 절의 $g$ 하나와 $\varepsilon=1/10$ 으로 정한 $0$ 의 근방에는 $n\gt 20$ 인 $f_n$ 이 모두 들어 있다.

## 약한 수렴

수열 $x_n$ 이 $x$ 로 **약하게 수렴(converge weakly)** 한다는 것은 모든 $f\in X^\ast$ 에 대해 $f(x_n)\to f(x)$ 인 것이고 $x_n\rightharpoonup x$ 로 쓴다. 이것은 약한 위상에서 수렴하는 것과 같다. 직관 절의 $f_n=\sin nt$ 는 $f_n\rightharpoonup 0$ 이다.

## 약별 위상과 비교

쌍대 공간 $X^\ast$ 에는 두 위상이 있다. $X^{\ast}$ 자신의 약한 위상 $\sigma(X^\ast,X^{\ast\ast})$ 와, $X$ 의 점마다 값을 매기는 평가만 연속으로 만드는 [Banach–Alaoglu 정리](banach-alaoglu.md)의 약별 위상 $\sigma(X^\ast,X)$ 다. 평가 사상은 $X^{\ast\ast}$ 의 원소이므로 약별 위상이 더 거칠다.

$\ell^1$ 은 $0$ 으로 가는 수열의 공간 $c_0$ 의 쌍대이고, 그 표준기저 $e_n$ 은 $c\in c_0$ 마다 $\langle e_n,c\rangle=c_n\to 0$ 이라 약별 위상에서 $0$ 으로 간다. $\ell^1$ 의 쌍대인 유계수열 공간 $\ell^\infty$ 의 원소 $(1,1,1,\dots)$ 로 재면 값이 늘 $1$ 이라 $e_n$ 은 약하게는 $0$ 으로 가지 않는다.

# 성질

## 극한의 유일성

약한 위상은 Hausdorff 다. $x\ne y$ 이면 [Hahn–Banach 정리](hahn-banach-theorem.md)로 $f(x)\ne f(y)$ 인 $f\in X^\ast$ 가 있고, $f$ 의 값으로 두 점을 가르는 근방을 잡는다. 그래서 약한 극한은 하나다.

## 노름의 하반연속성

$x_n\rightharpoonup x$ 이면 다음 부등식이 성립한다[^1].

$$
\Vert x\Vert\le\liminf_{n\to\infty}\Vert x_n\Vert
$$

Hahn–Banach 정리로 $\Vert f\Vert=1$, $f(x)=\Vert x\Vert$ 인 $f$ 를 잡으면 $\Vert x\Vert=\lim f(x_n)\le\liminf\Vert x_n\Vert$ 다. 직관 절의 수열은 $0\lt\sqrt\pi$ 로 등호가 성립하지 않는다. 약하게 수렴하는 수열은 유계이고, 이것은 [균등유계성 원리](uniform-boundedness.md)로 증명된다.

## Mazur 정리

볼록집합은 노름 위상에서 닫혀 있는 것과 약한 위상에서 닫혀 있는 것이 동치다. 이것이 Mazur 정리(Mazur's theorem)다[^2]. 닫힌 볼록집합 밖의 점은 Hahn–Banach 분리 정리로 범함수 하나의 값으로 갈라지므로, 그 점의 약한 근방이 집합과 만나지 않는다.

따라서 $x_n\rightharpoonup x$ 이면 $x$ 는 $x_n$ 들의 볼록결합으로 노름 근사된다. 직관 절의 수열에서 평균 $s_N=(\sin t+\dots+\sin Nt)/N$ 은 정규직교성으로 $\Vert s_N\Vert^2=\pi/N$ 이라 노름으로 $0$ 에 간다.

## 무한차원의 경우

$X$ 가 무한차원이면 약한 위상은 노름 위상보다 진짜로 거칠다. 기저 근방 $V$ 는 $f_1,\dots,f_k$ 의 공통 핵을 포함하고, 이 핵은 여차원이 $k$ 이하인 부분공간이라 $\lbrace 0\rbrace$ 이 아니다. 그래서 $0$ 의 약한 근방은 모두 유계가 아니고, 열린 단위구는 약한 위상에서 열려 있지 않다.

같은 이유로 단위구면의 약한 폐포는 닫힌 단위구다. 직관 절의 $f_n/\sqrt\pi$ 는 단위구면 위에 있고 약한 극한 $0$ 은 단위구 안에 있다.

## 수열 수렴과 위상

$\ell^1$ 에서는 약하게 수렴하는 수열이 노름으로도 수렴하고, 이것이 Schur 성질(Schur property)이다[^3]. 그런데 $\ell^1$ 은 무한차원이라 위 소절에 따라 두 위상은 다르다. 약한 위상은 일반적으로 수열만으로 기술되지 않는다.

## 반사성과 콤팩트성

[Banach 공간](banach-spaces.md) $X$ 가 [반사 공간](reflexive-spaces.md)인 것은 닫힌 단위구가 약한 위상에서 콤팩트한 것과 동치이고, 이것이 Kakutani 정리(Kakutani's theorem)다[^1]. 반사적이면 $X^\ast$ 위의 약한 위상과 약별 위상이 같다. [Lᵖ 공간](lp-spaces.md)은 $1\lt p\lt\infty$ 에서 반사적이므로 유계 수열이 약하게 수렴하는 부분열을 갖는다.

# 활용

- [변분법의 직접법](direct-method.md). 반사 공간에서 최소화 수열의 약하게 수렴하는 부분열을 잡고, 볼록 연속 범함수가 Mazur 정리로 약한 하반연속이라는 사실로 극한이 최솟점임을 보인다.
- 편미분방정식의 약해(weak solution). Galerkin 근사의 해들이 유계이면 약하게 수렴하는 부분열을 잡아 그 극한을 해로 삼는다.
- [Hilbert 공간](hilbert-spaces.md)의 정규직교열. 모든 정규직교열은 Bessel 부등식으로 $0$ 으로 약하게 수렴한다.

[^1]: H. Brezis, *Functional Analysis, Sobolev Spaces and Partial Differential Equations*, Springer, 2011, Chapter 3.

[^2]: S. Mazur, "Über konvexe Mengen in linearen normierten Räumen", Studia Mathematica 4 (1933), 70–84.

[^3]: J. Schur, "Über lineare Transformationen in der Theorie der unendlichen Reihen", Journal für die reine und angewandte Mathematik 151 (1921), 79–111.

# 연관 문서

## 선수지식

- [Hahn–Banach 정리](hahn-banach-theorem.md)

## 더 알아보기

- [반사 공간](reflexive-spaces.md)
- [Banach–Saks 성질](banach-saks-property.md)

#functional_analysis #topology #analysis
