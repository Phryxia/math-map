# Waring 계수

# 개요

**Waring 계수(Waring rank)** 는 동차 다항식을 일차식의 거듭제곱의 합으로 쓸 때 필요한 항의 최소 개수다. $XY$ 는 일차식의 제곱 하나로는 쓸 수 없지만 $\bigl((X+Y)^2-(X-Y)^2\bigr)/4$ 로 두 개면 된다. Waring 계수는 이 최소 개수를 다항식을 소멸시키는 미분 연산자의 아이디얼 안에서 점 집합의 아이디얼을 찾는 문제로 바꿔 계산한다.

# 직관

$XY$ 를 일차식의 제곱 $(aX+bY)^2$ 하나로 쓰려면 $a^2=0$, $b^2=0$, $2ab=1$ 이어야 하므로 불가능하다. 두 제곱이면 위의 식으로 된다. 이 두 일차식 $X+Y$, $X-Y$ 를 사영직선의 점 $(1:1)$, $(1:-1)$ 로 본다.

[Macaulay 역계](macaulay-inverse-systems.md) 문서의 미분 작용으로 보면 $XY$ 를 소멸시키는 연산자의 아이디얼은 $(x^2,y^2)$ 다. 두 점 $(1:1)$, $(1:-1)$ 에서 $0$ 인 다항식의 아이디얼은 $(x^2-y^2)$ 이고, 이것이 $(x^2,y^2)$ 안에 들어 있다. 점 하나의 아이디얼은 일차식을 포함하는데 $(x^2,y^2)$ 에는 일차식이 없으므로 점 하나로는 안 된다. 이 대응이 Waring 계수의 계산 방법이다.

# 정의

$D=k\lbrack X_0,\dots,X_n\rbrack$ 의 $s$ 차 동차 다항식 $F$ 가 일차식 $L_1,\dots,L_r$ 의 거듭제곱으로 다음 등식처럼 쓰일 때, 그런 $r$ 의 최솟값을 $F$ 의 Waring 계수 $\mathrm{rk}(F)$ 라 한다. 체는 대수적으로 닫혀 있고 표수가 $0$ 이라 하자.

$$
F=L_1^s+\cdots+L_r^s
$$

직관 절에서 $\mathrm{rk}(XY)=2$ 다. 정수를 거듭제곱의 합으로 쓰는 [Waring 문제](waring-problem.md)와 이름만 같고, 여기서는 형식을 일차식 거듭제곱의 합으로 쓰는 개수를 센다. 일차식 $L=a_0X_0+\cdots+a_nX_n$ 을 점 $(a_0:\cdots:a_n)$ 으로 본다.

# 성질

## Apolarity 보조정리

**Apolarity 보조정리(apolarity lemma)** 에 따르면, 어떤 상수 $c_j$ 로 $F=c_1L_1^s+\cdots+c_rL_r^s$ 일 필요충분조건은 $L_j$ 에 대응하는 점 집합 $\Gamma$ 의 아이디얼 $I(\Gamma)$ 가 $\mathrm{Ann}(F)$ 에 들어 있다는 것이다[^1]. 그래서 $\mathrm{rk}(F)$ 는 $\mathrm{Ann}(F)$ 에 아이디얼이 들어가는 점 집합의 크기의 최솟값이다. 직관 절의 계산이 $r=2$ 인 경우다.

## 이진 형식

$n=1$ 이면 $\mathrm{Ann}(F)$ 는 두 형식 $g_1,g_2$ 로 생성되고 차수의 합이 $s+2$ 다. 차수가 작은 쪽 $g_1$ 이 중근이 없으면 $\mathrm{rk}(F)=\deg g_1$ 이고, 아니면 $\deg g_2$ 다. 이것이 Sylvester 의 정리다. $XY$ 에서는 두 생성원이 모두 2 차이므로 중근이 없는 $x^2-y^2$ 를 $g_1$ 로 고를 수 있고, 계수가 $2$ 다.

## 단항식

Carlini, Catalisano, Geramita 는 $a_0\le a_1\le\cdots\le a_n$ 인 단항식의 계수가 다음 값임을 보였다[^2].

$$
\mathrm{rk}(X_0^{a_0}X_1^{a_1}\cdots X_n^{a_n})=\frac{1}{a_0+1}\prod(a_i+1)
$$

곱은 $i=0,\dots,n$ 에 걸친다.

$XYZ$ 는 $8/2=4$ 이고, $XY$ 는 $4/2=2$ 로 직관 절과 맞는다.

## 일반 형식의 계수

Alexander 와 Hirschowitz 는 1995 년에 $n+1$ 변수 $s$ 차 일반 형식의 Waring 계수가 $\lceil\binom{n+s}{n}/(n+1)\rceil$ 임을 증명했다. 예외는 $s=2$ 와 $(n,s)=(2,4),(3,4),(4,3),(4,4)$ 이고, 뒤의 넷에서는 이 값보다 $1$ 크다[^3].

이를 [Alexander–Hirschowitz 정리](alexander-hirschowitz-theorem.md)라 한다. 매개변수 세기로 기대한 값이 거의 항상 맞는다는 것이다. $s=2$ 에서는 이차형식을 대각화하므로 계수가 $n+1$ 이다.

# 활용

- 텐서 분해. 대칭 텐서를 계수 $1$ 텐서의 합으로 쓰는 문제가 Waring 계수이고, 신호 처리와 통계의 혼합 모형 추정에 쓰인다.
- [Veronese 매장](veronese-embedding.md). $F$ 의 계수가 $r$ 이하일 필요충분조건은 $F$ 가 Veronese 다양체의 어떤 $r$ 점이 펼치는 할선 공간에 있다는 것이고, Alexander–Hirschowitz 정리는 [할선 다양체](secant-varieties.md)의 차원을 정한다.

[^1]: A. Iarrobino, V. Kanev, *Power Sums, Gorenstein Algebras, and Determinantal Loci*, Lecture Notes in Mathematics 1721, Springer, 1999, 1 장.

[^2]: E. Carlini, M. V. Catalisano, A. V. Geramita, "The solution to the Waring problem for monomials and the sum of coprime monomials", *Journal of Algebra* 370 (2012), 5–14. 하한은 K. Ranestad, F.-O. Schreyer, "On the rank of a symmetric form", *Journal of Algebra* 346 (2011), 340–342.

[^3]: J. Alexander, A. Hirschowitz, "Polynomial interpolation in several variables", *Journal of Algebraic Geometry* 4 (1995), 201–222.

# 연관 문서

## 선수지식

- [Macaulay 역계](macaulay-inverse-systems.md)

## 더 알아보기

- [Alexander–Hirschowitz 정리](alexander-hirschowitz-theorem.md)

#ring_theory #algebra #combinatorics
