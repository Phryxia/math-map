# Kirszbraun 정리

# 개요

**Kirszbraun 정리(Kirszbraun theorem)** 는 [Hilbert 공간](hilbert-spaces.md)의 부분집합에서 다른 Hilbert 공간으로 가는 [Lipschitz 사상](lipschitz-maps.md)이 Lipschitz 상수를 키우지 않고 공간 전체로 확장된다는 정리다. 평면의 점 몇 개를 서로의 거리가 늘지 않게 다른 평면의 점으로 옮겨 두었을 때, 평면의 나머지 점도 모두 거리가 늘지 않게 옮길 수 있다.

실숫값 함수는 McShane 확장으로 좌표마다 확장할 수 있지만, 좌표마다 확장하면 유클리드 거리의 상수가 차원의 제곱근만큼 커진다. Kirszbraun 정리는 공의 교집합에 관한 기하 보조정리로 상수 $1$ 을 지킨다.

# 직관

평면에서 한 변이 $2$ 인 정삼각형의 꼭짓점 $a_1,a_2,a_3$ 을 같은 크기의 정삼각형 꼭짓점 $b_1,b_2,b_3$ 으로 보내는 사상 $f$ 는 거리를 보존하므로 $1$-Lipschitz 다. 새 점 $x$ 를 $y$ 로 보내면서 상수를 지키려면 $\vert y-b_i\vert\le\vert x-a_i\vert$ 가 모든 $i$ 에서 성립해야 한다. 곧 $y$ 는 $b_i$ 를 중심으로 반지름이 $\vert x-a_i\vert$ 인 세 원판의 공통부분에 있어야 한다.

$x$ 가 삼각형의 무게중심이면 세 반지름이 모두 $2/\sqrt 3$ 이고, 세 원판은 $b_i$ 들의 무게중심 한 점에서만 만난다. 반지름을 조금만 줄여도 공통부분이 비므로 이 경우는 빈틈이 없다. Kirszbraun 정리의 핵심은 원래 쪽 원판들이 $x$ 에서 만나고 중심들 사이의 거리가 줄기만 하면, 옮긴 쪽 원판들도 반드시 만난다는 것이다.

# 정의

$H_1,H_2$ 는 실 Hilbert 공간이고 $A\subseteq H_1$ 이다. 사상 $f:A\to H_2$ 가 모든 $a,a'\in A$ 에서 $\Vert f(a)-f(a')\Vert\le L\Vert a-a'\Vert$ 를 만족하면 $L$-Lipschitz 라 한다. $F:H_1\to H_2$ 가 $A$ 에서 $f$ 와 같고 $L$-Lipschitz 이면 $F$ 를 $f$ 의 **같은 상수의 Lipschitz 확장(Lipschitz extension with the same constant)** 이라 한다.

# 성질

## Kirszbraun 정리

정리(Kirszbraun, Valentine)[^1][^2]. 모든 $A\subseteq H_1$ 과 $L$-Lipschitz 사상 $f:A\to H_2$ 에 대해 같은 상수의 Lipschitz 확장 $F:H_1\to H_2$ 가 있다.

$L=1$ 인 경우만 보면 된다. 한 점씩 확장하는 단계와, 그것을 모든 점으로 넓히는 단계로 나뉜다.

## 공의 교집합 보조정리

보조정리. $a_1,\dots,a_m\in H_1$, $b_1,\dots,b_m\in H_2$ 가 $\Vert b_i-b_j\Vert\le\Vert a_i-a_j\Vert$ 를 만족하고, 반지름 $r_i\gt 0$ 인 공 $B(a_i,r_i)$ 들이 공통점 $x$ 를 가지면 공 $B(b_i,r_i)$ 들도 공통점을 갖는다.

증명의 요지. $\max_i\Vert y-b_i\Vert/r_i$ 를 최소로 하는 $y$ 를 잡고 최솟값을 $\lambda$ 라 하자. $\lambda\gt 1$ 이라 가정한다. 최댓값을 이루는 첨자 $J$ 에 대해 $y$ 는 $\lbrace b_j\rbrace\_{j\in J}$ 의 볼록껍질에 있으므로 $y=\sum_j\mu_jb_j$ 로 적힌다. 다음 항등식을 두 공간에서 쓴다.

$$
\sum_{i,j}\mu_i\mu_j\Vert b_i-b_j\Vert^2=2\sum_j\mu_j\Vert b_j-y\Vert^2
$$

$H_1$ 쪽에서는 $x$ 를 기준으로 같은 계산을 하면 왼쪽이 $2\sum_j\mu_j\Vert a_j-x\Vert^2$ 이하다. 거리 조건으로 $\sum_j\mu_j\lambda^2r_j^2\le\sum_j\mu_jr_j^2$ 이 나오고 $\lambda\gt 1$ 과 어긋난다.

## 모든 점으로의 확장

보조정리를 $r_i=\Vert x-a_i\Vert$ 로 쓰면 유한 집합 $A$ 에서 점 하나를 더한 확장이 나온다. 공은 약위상에서 콤팩트이므로, $A$ 가 무한해도 유한 부분집합마다 공통부분이 비지 않으면 전체 교집합이 비지 않는다. [선택공리](axiom-of-choice.md)와 동치인 Zorn 보조정리(Zorn's lemma)로 확장 가능한 정의역 가운데 극대인 것을 잡으면 그것이 $H_1$ 전체다.

## Hilbert 공간이 아닌 경우

정의역이나 치역이 Hilbert 공간이 아니면 같은 상수의 확장이 일반적으로 없다. 치역이 $\mathbb R$ 이나 최대 노름의 $\ell^\infty$ 이면 어느 거리공간에서든 McShane 확장을 좌표마다 써서 같은 상수로 확장된다. 치역이 유클리드 공간이면 좌표마다의 McShane 확장은 상수를 $\sqrt n$ 배까지 키울 수 있다.

# 활용

- 거리 매장의 확장. Johnson 과 Lindenstrauss 는 거리공간의 $n$ 점 부분집합에서 Hilbert 공간으로 가는 Lipschitz 사상을 상수 $O(\sqrt{\log n})$ 배 안에서 확장하는 문제를 다루면서, Kirszbraun 정리와 함께 [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)를 증명했다[^3].
- 비확장 사상의 이론. Hilbert 공간의 닫힌 볼록집합에서 정의된 $1$-Lipschitz 사상을 전체로 확장해 고정점과 [단조 작용소](monotone-operators.md)의 이론을 전체 공간에서 쓴다.
- 기하학적 측도론. Lipschitz 그래프와 정류가능 집합을 다룰 때 부분집합에서 정의된 Lipschitz 사상을 $\mathbb R^n$ 전체로 확장하고, 그 확장에 [Rademacher 정리](rademacher-theorem.md)의 미분가능성을 쓴다.

[^1]: M. D. Kirszbraun, "Über die zusammenziehende und Lipschitzsche Transformationen", Fundamenta Mathematicae 22 (1934), 77–108.
[^2]: F. A. Valentine, "A Lipschitz condition preserving extension for a vector function", American Journal of Mathematics 67 (1945), 83–93.
[^3]: W. B. Johnson, J. Lindenstrauss, "Extensions of Lipschitz mappings into a Hilbert space", Contemporary Mathematics 26 (1984), 189–206.

# 연관 문서

## 선수지식

- [Lipschitz 사상](lipschitz-maps.md)
- [Hilbert 공간](hilbert-spaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis
