# Jones 다항식

# 개요

**Jones 다항식(Jones polynomial)** 은 매듭이나 링크의 도식에서 계산하는 정수 계수 [Laurent 다항식](laurent-polynomials.md)으로, 도식을 어떻게 그려도 같은 값이 나오는 [매듭 불변량](knot-invariants.md)이다. 오른손 삼엽매듭과 그 거울상인 왼손 삼엽매듭은 한쪽을 움직여 다른 쪽으로 만들 수 없지만, [Alexander 다항식](alexander-polynomial.md)은 둘에 같은 값을 준다. Jones 다항식은 둘에 $t+t^3-t^4$ 와 $t^{-1}+t^{-3}-t^{-4}$ 를 주어 두 매듭을 가르고, 교차점을 하나씩 바꾸는 재귀로 어떤 도식에서든 계산된다.

# 직관

매듭 불변량 문서는 Jones 다항식을 Kauffman 괄호로 정의하고 오른손 삼엽매듭에서 $V=t+t^3-t^4$ 를 계산한다. 왼손 삼엽매듭의 도식은 오른손 도식의 교차점을 모두 뒤집은 것이다. 교차점을 뒤집으면 괄호의 규칙에서 $A$ 와 $A^{-1}$ 이 맞바뀌고 비틀림수의 부호가 바뀌므로, 결과는 $t$ 를 $t^{-1}$ 로 바꾼 $t^{-1}+t^{-3}-t^{-4}$ 다.

Alexander 다항식은 오른손과 왼손 삼엽매듭에 모두 $t^{-1}-1+t$ 를 준다. Alexander 다항식은 $t$ 를 $t^{-1}$ 로 바꿔도 그대로인 다항식이라 거울상을 가를 수 없다. Jones 다항식은 $t$ 와 $t^{-1}$ 에 대해 대칭이 아니어서 거울상을 가른다.

# 정의

방향을 준 링크 $L$ 의 **Jones 다항식** $V\_L(t)\in\mathbb Z\lbrack t^{1/2},t^{-1/2}\rbrack$ 은 다음 두 조건으로 정해지는 유일한 불변량이다[^1].

$$
V\_{\bigcirc}=1,\qquad t^{-1}V\_{L\_+}-tV\_{L\_-}=\bigl(t^{1/2}-t^{-1/2}\bigr)V\_{L\_0}
$$

$L\_+,L\_-,L\_0$ 은 한 교차점 근방에서만 다른 세 링크로, 그 자리가 각각 양의 교차점, 음의 교차점, 교차점을 없앤 두 가닥이다. 이 관계를 **skein 관계(skein relation)** 라 한다. 매듭 불변량 문서의 Kauffman 괄호 정의가 같은 $V$ 를 준다.

$L$ 의 성분이 $c$ 개이면 $V\_L$ 의 $t$ 의 지수는 모두 $(c-1)/2$ 에 정수를 더한 값이다. 매듭이면 $V\_L\in\mathbb Z\lbrack t,t^{-1}\rbrack$ 다.

# 성질

## 거울상과 연결합

매듭 $K$ 의 거울상 $K^\ast$ 에 대해 $V\_{K^\ast}(t)=V\_K(t^{-1})$ 이다. 직관 절의 계산이 이 식의 한 경우다. 두 매듭의 연결합 $K\_1\char35{}K\_2$ 에 대해서는 곱이 된다.

$$
V\_{K\_1\char35{}K\_2}=V\_{K\_1}V\_{K\_2}
$$

매듭의 방향을 거꾸로 해도 $V$ 는 변하지 않는다.

## 특수한 값

$c$ 성분 링크에서 다음이 성립한다.

- $V\_L(1)=(-2)^{c-1}$. 매듭이면 $1$ 이다.
- $\omega=e^{2\pi i/3}$ 에서 $V\_L(\omega)=1$ 이다.
- 매듭이면 $\vert V\_K(-1)\vert=\vert\Delta\_K(-1)\vert$ 이고, 이 값을 매듭의 행렬식(determinant)이라 한다. $\Delta\_K$ 는 Alexander 다항식이다.
- 매듭이면 $V\_K(i)=(-1)^{\mathrm{Arf}(K)}$ 이다. $\mathrm{Arf}(K)$ 는 [Seifert 곡면](seifert-surfaces.md)에서 정해지는 $\mathbb Z/2$ 값인 Arf 불변량(Arf invariant)이다.

삼엽매듭의 $V=t+t^3-t^4$ 에서 $V(1)=1$, $V(\omega)=\omega+1-\omega=1$, $V(-1)=-3$, $V(i)=-1$ 이다. 삼엽매듭의 행렬식은 $3$ 이고 Arf 불변량은 $1$ 이다.

## 교대 매듭의 교차수

교차점을 따라가면 위와 아래가 번갈아 나오는 도식을 교대 도식(alternating diagram)이라 한다. 지우면 두 조각으로 갈리는 교차점이 없는 도식을 기약 도식(reduced diagram)이라 한다.

> **정리.** 교차점이 $n$ 개인 기약 교대 도식으로 그려지는 매듭의 Jones 다항식은 최고 차수와 최저 차수의 차가 $n$ 이다. 따라서 그 매듭의 최소 교차수는 $n$ 이다[^2].

1890 년대 Tait 가 추측한 이 진술은 1987 년 Kauffman, Murasugi, Thistlethwaite 가 각각 증명했다. 증명의 요지는 Kauffman 괄호의 상태합에서 모든 이음을 A 로 고른 상태와 모두 B 로 고른 상태가 각각 최고 차수와 최저 차수의 항을 주고, 교대 기약 도식에서는 두 항이 상쇄되지 않는다는 것이다. 삼엽매듭은 $4-1=3$ 이다.

## 풀린 매듭의 검출

$V\_K=1$ 인 매듭이 풀린 매듭뿐인지는 열린 문제다[^3]. 성분이 둘 이상인 링크에서는 풀린 링크와 Jones 다항식이 같은 비자명 링크가 있다. Jones 다항식을 범주화한 [Khovanov 호몰로지](khovanov-homology.md)는 풀린 매듭을 검출한다[^3].

## 계산 복잡도

교차점이 $n$ 개인 도식에서 Kauffman 괄호의 상태합은 $2^n$ 항이다. $t$ 가 $\pm1$, $\pm i$, $e^{\pm 2\pi i/3}$ 가 아닌 대수적 수이면 $V\_L(t)$ 를 계산하는 문제는 [셈 복잡도](counting-complexity.md)의 #P 어려운 문제다[^4]. 위 특수한 값에서는 다항시간에 계산된다. 단위근 $e^{2\pi i/k}$ 에서 $V\_L$ 을 덧셈 오차로 근사하는 다항시간 양자 알고리즘이 있다[^5].

# 활용

- 거울상과 카이랄성. $V\_K(t)\ne V\_K(t^{-1})$ 이면 $K$ 는 거울상과 같지 않다. 삼엽매듭이 그 예다.
- 매듭표의 교차수. 교대 매듭의 최소 교차수가 기약 교대 도식에서 바로 읽히므로 매듭표를 만들 때 쓴다.
- [Temperley–Lieb 대수](temperley-lieb-algebras.md)와 [부분인자](subfactors.md). Jones 는 [땋임군](braid-groups.md)의 표현을 Temperley–Lieb 대수로 보내고 그 위의 자취를 써서 이 다항식을 처음 정의했다.
- [Chern–Simons 이론](chern-simons.md). Witten 은 게이지군 $\mathrm{SU}(2)$ 의 Chern–Simons 경로적분에서 Wilson 고리의 기댓값으로 Jones 다항식을 얻었다.
- 위상 양자 계산. 단위근에서의 근사가 양자 계산의 문제로 옮겨지므로 양자 알고리즘의 예로 쓰인다.

[^1]: V. F. R. Jones, "A polynomial invariant for knots via von Neumann algebras", *Bulletin of the American Mathematical Society* 12 (1985), 103–111.
[^2]: L. H. Kauffman, "State models and the Jones polynomial", *Topology* 26 (1987), 395–407. K. Murasugi, "Jones polynomials and classical conjectures in knot theory", *Topology* 26 (1987), 187–194. M. B. Thistlethwaite, "A spanning tree expansion of the Jones polynomial", *Topology* 26 (1987), 297–309.
[^3]: P. B. Kronheimer, T. S. Mrowka, "Khovanov homology is an unknot-detector", *Publications Mathématiques de l'IHÉS* 113 (2011), 97–208. 서론이 Jones 다항식의 검출 문제를 열린 문제로 적는다.
[^4]: F. Jaeger, D. L. Vertigan, D. J. A. Welsh, "On the computational complexity of the Jones and Tutte polynomials", *Mathematical Proceedings of the Cambridge Philosophical Society* 108 (1990), 35–53.
[^5]: D. Aharonov, V. Jones, Z. Landau, "A polynomial quantum algorithm for approximating the Jones polynomial", *Algorithmica* 55 (2009), 395–421.

# 연관 문서

## 선수지식

- [매듭 불변량](knot-invariants.md)

## 더 알아보기

- [Khovanov 호몰로지](khovanov-homology.md)

#topology #algebraic_topology #combinatorics #computation
