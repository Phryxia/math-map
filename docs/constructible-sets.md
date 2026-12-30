# 구성가능 집합

# 개요

**구성가능 집합(constructible set)** 은 다항식의 영점 집합들에 여집합, 유한 합집합, 유한 교집합을 되풀이해 얻는 집합이다. 다항식 사상의 상은 영점 집합(zero set)이 아닐 수 있다. 쌍곡선(hyperbola) $xy=1$ 을 한 축으로 사영(projection)하면 원점 하나가 빠진 직선이 나오고, 이것은 영점 집합이 아니다. 사상 $(x,y)\mapsto(x,xy)$ 의 상은 $x\ne0$ 인 점 전체에 원점을 더한 집합인데, 이것은 영점 집합도 아니고 영점 집합의 여집합도 아니다[^2].

체가 대수적 폐체(algebraically closed field)이면 구성가능 집합으로 부류를 넓혔을 때 다항식 사상의 상이 다시 그 부류에 든다. 이 사실이 Chevalley 정리(Chevalley's theorem)이고, 대수적 폐체의 [모형론](model-theory.md)에서 한정사 소거와 동치다. 실수체에서는 성립하지 않는다. 포물선 $y=x^2$ 을 $y$ 축으로 사영한 상 $\lbrace y\ge 0\rbrace$ 은 구성가능하지 않다.

# 직관

평면의 쌍곡선 $\lbrace(x,y):xy=1\rbrace$ 을 $x$ 축으로 사영한다. 상은 $x\ne0$ 인 점 전체다. $x=0$ 이면 $0\cdot y=1$ 을 만족하는 $y$ 가 없고, $x\ne0$ 이면 $y=1/x$ 가 있다.

이 상은 다항식의 영점 집합이 아니다. $k$ 가 무한체이면 직선에서 영점 집합은 유한집합이거나 직선 전체인데, $x\ne0$ 은 둘 다 아니다. 이 상은 영점 집합 $\lbrace x=0\rbrace$ 의 여집합이다. 영점 집합에 여집합과 유한 합집합을 허용해 부류를 넓히면 이 상이 그 안에 들어온다.

# 정의

체 $k$ 위의 아핀 공간(affine space) $k^n$ 에서 다항식 유한 개의 공통 영점 집합을 **대수적 집합(algebraic set)** 이라 한다. 직관 절의 쌍곡선 $\lbrace xy=1\rbrace$ 과 $x$ 축 $\lbrace y=0\rbrace$ 이 대수적 집합이다. 두 대수적 집합의 합집합은 두 다항식족의 곱들이 정의하고, 임의 개 대수적 집합의 교집합은 Hilbert 기저 정리에 따라 유한 개 다항식이 정의하므로 다시 대수적 집합이다. 그래서 대수적 집합을 닫힌집합으로 삼는 위상이 생기고, 이것을 Zariski 위상(Zariski topology)이라 한다.

$X=k^n$ 의 부분집합이 **구성가능(constructible)** 하다는 것은 유한 개의 집합

$$
U_i\cap Z_i,\qquad U_i \text{ 열린집합},\quad Z_i \text{ 닫힌집합}
$$

의 합집합으로 쓰인다는 뜻이다. $U\cap Z$ 의 여집합은 $(X\setminus U)\cup(X\setminus Z)$ 로 다시 열린집합과 닫힌집합의 교집합들의 합집합이고, 두 $U\cap Z$ 꼴의 교집합도 같은 꼴이다. 그래서 이런 합집합들의 모임은 여집합, 유한 합집합, 유한 교집합에 닫혀 있다. Zariski 위상에서 닫힌집합이 대수적 집합이므로, 구성가능 집합은 대수적 집합에서 여집합과 유한 합집합과 유한 교집합으로 얻는 집합 전체와 같다. 곧 대수적 집합이 생성하는 [Boole 대수](boolean-algebras.md)의 원소다.

직관 절의 상 $\lbrace x\ne 0\rbrace\subseteq k$ 는 열린집합 $U=k\setminus\lbrace 0\rbrace$ 와 닫힌집합 $Z=k$ 의 교집합이므로 구성가능하다. $k$ 가 무한체이면 직선의 닫힌집합은 유한집합이거나 직선 전체이고, 유한집합과 그 여집합들의 모임은 여집합, 유한 합집합, 유한 교집합에 닫혀 있다. 그래서 직선의 구성가능 집합은 유한집합이거나 유한집합의 여집합이다. $k=\mathbb C$ 일 때 정수 전체 $\mathbb Z\subseteq\mathbb C$ 는 둘 다 아니므로 구성가능하지 않다.

# 성질

## Chevalley 정리

$k$ 가 대수적 폐체이고 $S\subseteq k^{n+1}$ 이 구성가능하면, 마지막 좌표를 잊는 사영의 상 $\pi(S)\subseteq k^n$ 이 구성가능하다. 다항식 사상의 상은 그래프를 사영한 것이므로 이 판본에서 나온다. 더 일반적으로 Noether 스킴(Noetherian scheme) 사이의 유한형 사상에서도 구성가능 집합의 상이 구성가능하다[^1].

증명은 $S$ 를 단순한 조각으로 나눠 조각마다 상을 구한다. $S$ 를 유한 합집합으로 쪼개고 $h_j$ 들을 곱해 하나로 합치면 $\lbrace g=0,\thinspace h\ne0\rbrace$ 꼴만 다루면 된다. $x=(x_1,\dots,x_n)$, 마지막 변수를 $t$ 라 하자.

- $g$ 가 영다항식이면 조건은 $h\ne 0$ 뿐이고, $k$ 가 무한체이므로 $h(x,t)\ne0$ 인 $t$ 가 있다는 것은 $h(x,\cdot)$ 의 계수 가운데 $0$ 이 아닌 것이 있다는 것과 같다.
- 그렇지 않으면 $g(x,\cdot)$ 의 $t$ 차수 $d$ 는 $g$ 의 계수 가운데 어느 것이 $0$ 인지에 따라 정해진다. $d\ge 1$ 이면, 대수적 폐체에서 $g(x,\cdot)$ 의 근 가운데 $h(x,\cdot)$ 의 근이 아닌 것이 있다는 것은 $g(x,\cdot)$ 가 $h(x,\cdot)^d$ 를 나누지 않는다는 것과 같다.

$h^d$ 를 $g$ 로 나눈 나머지의 계수는 최고차 계수로 나누는 것을 빼면 $x$ 의 다항식이다. 그래서 $g$ 의 계수들과 그 나머지 계수들이 $0$ 인지 아닌지로 $k^n$ 을 구성가능 조각으로 가르면, 각 조각이 상에 통째로 들어가거나 통째로 빠진다. 예를 들어 $g=t(t-x)$, $h=t$ 이면 $d=2$ 이고 $h^2=t^2$ 을 $g$ 로 나눈 나머지는 $xt$ 다. 이 나머지가 $0$ 인 $x=0$ 에서만 $g$ 의 근이 모두 $h$ 의 근이므로 상은 $\lbrace x\ne0\rbrace$ 다. [종결식](resultant.md)으로 같은 조건을 적을 수도 있다.

## 한정사 소거와의 동치

대수적 폐체의 이론(theory of algebraically closed fields, ACF)은 한정사 소거(quantifier elimination)를 갖는다. 이 진술은 Chevalley 정리의 아핀 판본과 동치다[^3].

구성가능 집합은 $k$ 의 원소를 매개변수로 쓰는 한정사(quantifier) 없는 논리식이 정의하는 집합이고, 사영은 논리식 앞에 $\exists$ 를 붙이는 조작이다. 따라서 사영의 상이 구성가능하다는 것은 $\exists x\thinspace\varphi$ 꼴의 논리식마다 같은 집합을 정의하는 한정사 없는 논리식이 있다는 것과 같다.

표수가 $p$($p$ 는 소수나 $0$)인 대수적 폐체의 이론을 $\mathrm{ACF}\_p$ 라 한다. 이 이론의 모든 모형은 같은 소체를 담고, 한정사 없는 문장의 참거짓은 소체에서 정해진다. 그래서 한정사 소거에서 $\mathrm{ACF}\_p$ 의 완전성이 나오고, [Ax–Grothendieck 정리](ax-grothendieck.md)는 이 완전성으로 유한체의 경우를 $\mathbb C$ 로 옮겨 얻는다[^3].

## 조밀성

구성가능 집합 $C$ 는 자신의 닫음(closure) $\overline C$ 의 조밀한(dense) 열린 부분집합을 담는다[^4]. 따라서 $X$ 가 기약(irreducible)이고 $C$ 가 $X$ 에서 조밀하면 $C$ 는 비지 않은 열린집합을 담는다.

# 활용

- 상의 기하. 사상의 상은 다양체가 아닐 수 있지만 구성가능이므로, 닫음을 취하면 다양체가 되고 닫음에서 상을 뺀 부분은 더 낮은 차원의 구성가능 집합이다.
- 모형론의 정의가능 집합. 대수적 폐체에서 매개변수를 쓰는 논리식으로 정의되는 집합이 정확히 구성가능 집합이다. 실폐체(real closed field)에서 이에 대응하는 것은 반대수적 집합(semialgebraic set)이고[^3], 이를 일반화한 구조가 [o-최소성](o-minimality.md)의 o-최소 구조(o-minimal structure)다.
- 유한체 위의 점 세기. 구성가능 집합은 $Z_i\setminus Z_i'$($Z_i'\subseteq Z_i$ 는 닫힌집합) 꼴의 서로소 합집합으로 쓸 수 있으므로, 그 점 개수는 각 $i$ 에 대해 $Z_i$ 의 점 개수에서 $Z_i'$ 의 점 개수를 뺀 값을 모두 더한 것이다. 그래서 [유한체](finite-fields.md) 위의 점 세기가 대수적 집합의 점 세기로 나뉜다.

[^1]: A. Grothendieck, *EGA*(Éléments de géométrie algébrique) IV, Théorème 1.8.4. https://stacks.math.columbia.edu/tag/054K 가 같은 정리를 인용한다.
[^2]: https://ncatlab.org/nlab/show/Chevalley%27s+theorem+on+constructible+sets
[^3]: D. Marker, *Model Theory: An Introduction*, Springer (2002), ISBN 978-0-387-98760-6, 3.2절과 3.3절. 목차는 https://homepages.math.uic.edu/~marker/mtcont.html
[^4]: https://en.wikipedia.org/wiki/Constructible_set_(topology)

# 연관 문서

## 선수지식

- [대수다양체](algebraic-varieties.md)
- [모형론](model-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #algebra #topology
