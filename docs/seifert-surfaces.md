# Seifert 곡면

# 개요

**Seifert 곡면(Seifert surface)** 은 공간 속 매듭을 가장자리로 갖는, 방향을 줄 수 있는 연결된 곡면이다. 고무줄로 만든 풀린 고리에는 비누막이 원판 하나로 붙지만, 삼엽매듭에는 원판이 붙지 않고 구멍이 하나 뚫린 원환면 모양의 막이 붙는다. 매듭에 붙일 수 있는 막의 가장 작은 구멍 수, 곧 종수를 재면 매듭이 얼마나 복잡한지를 정수 하나로 비교할 수 있다.

# 직관

삼엽매듭의 도식에 방향을 주고 교차점마다 두 가닥을 방향에 맞게 끊어 다시 잇는다. 그러면 교차점이 없는 원이 남고, 삼엽매듭의 표준 도식에서는 원 둘이 겹쳐 놓인다. 두 원에 원판을 하나씩 붙이고 위아래로 띄운 뒤, 원래 교차점이 있던 세 자리에서 두 원판을 반 바퀴 꼰 띠로 잇는다. 이 곡면의 가장자리가 삼엽매듭이다.

원판 $2$ 개와 띠 $3$ 개로 만든 곡면의 [Euler 지표](euler-characteristic.md)는 $2-3=-1$ 이다. 가장자리가 원 하나인 곡면에서 Euler 지표는 $1-2g$ 이므로 $g=1$ 이다. 그래서 삼엽매듭에는 종수 $1$ 인 막이 붙는다.

# 정의

$S^3$ 안의 방향을 준 매듭 $K$ 에 대해, 경계가 $K$ 인 콤팩트하고 연결된 방향을 준 곡면 $F\subset S^3$ 을 $K$ 의 **Seifert 곡면** 이라 한다. 경계의 방향은 $F$ 의 방향에서 유도된 것이 $K$ 의 방향과 같아야 한다.

직관 절의 절차를 **Seifert 알고리즘(Seifert's algorithm)** 이라 한다. 교차점을 끊어 얻은 원을 Seifert 원(Seifert circle)이라 한다. 교차점이 $n$ 개이고 Seifert 원이 $s$ 개인 도식에서 이 알고리즘이 주는 곡면의 종수는 다음과 같다.

$$
g=\frac{n-s+1}{2}
$$

$K$ 의 Seifert 곡면의 종수 가운데 가장 작은 값을 $K$ 의 **종수(genus)** $g(K)$ 라 한다. [곡면의 분류](classification-of-surfaces.md)에서 경계가 원 하나인 곡면은 종수로 정해지므로, $g(K)$ 는 붙일 수 있는 막의 꼴을 하나로 정한다.

# 성질

## 존재

> **정리.** $S^3$ 의 모든 방향을 준 매듭과 링크는 Seifert 곡면을 갖는다[^1].

Seifert 알고리즘이 증명이다. Seifert 원들은 서로 겹치지 않으므로 원판을 높이를 달리해 놓을 수 있고, 띠의 꼬임 방향을 교차점의 위아래로 정하면 곡면 전체에 방향이 맞는다.

## 풀린 매듭의 판정

$g(K)=0$ 인 것과 $K$ 가 풀린 매듭인 것은 동치다. 종수 $0$ 인 Seifert 곡면은 원판이고, 원판의 경계는 원판을 줄여 점 근처의 작은 원으로 옮겨진다.

## 연결합의 가법성

> **정리.** 두 매듭의 연결합 $K\_1\char35{}K\_2$ 에 대해 $g(K\_1\char35{}K\_2)=g(K\_1)+g(K\_2)$ 다[^2].

두 Seifert 곡면을 띠 하나로 이으면 $\le$ 가 나온다. 반대 방향은 최소 종수 곡면을 두 매듭을 가르는 구면과 만나는 곡선을 따라 잘라 얻는다. 따라서 종수 $1$ 인 매듭은 두 비자명 매듭의 연결합이 아니고, 풀린 매듭은 두 비자명 매듭의 연결합이 아니다.

## Seifert 행렬

종수 $g$ 인 Seifert 곡면 $F$ 에서 $H\_1(F;\mathbb Z)\cong\mathbb Z^{2g}$ 의 기저 $a\_1,\dots,a\_{2g}$ 를 잡는다. $a\_j^+$ 를 $a\_j$ 를 $F$ 의 양의 법선 방향으로 조금 민 곡선이라 하면, 꼬임수(linking number)로 정한 행렬 $V\_{ij}=\mathrm{lk}(a\_i,a\_j^+)$ 를 **Seifert 행렬(Seifert matrix)** 이라 한다. $V-V^{\mathsf T}$ 는 $F$ 위의 [교차형식](intersection-form.md)이라 행렬식이 $\pm 1$ 이다.

$V$ 는 곡면과 기저의 선택에 따라 바뀌지만, 다음 양은 $K$ 의 불변량이다.

- [Alexander 다항식](alexander-polynomial.md) $\Delta\_K(t)=\det(V-tV^{\mathsf T})$.
- 부호수(signature) $\sigma(K)$, 곧 대칭행렬 $V+V^{\mathsf T}$ 의 양의 고윳값 수에서 음의 고윳값 수를 뺀 값.

직관 절의 곡면에서 한 기저를 잡으면 다음 행렬이 나온다.

$$
V=\begin{pmatrix}-1&1\cr 0&-1\end{pmatrix}
$$

$\det(V-tV^{\mathsf T})=(t-1)^2+t=t^2-t+1$ 이고, $V+V^{\mathsf T}$ 의 고윳값은 $-1$ 과 $-3$ 이라 부호수가 $-2$ 다.

## 종수의 하한

$V$ 가 $2g\times 2g$ 이므로 $\Delta\_K$ 의 최고 차수와 최저 차수의 차는 $2g(K)$ 이하이고, $\vert\sigma(K)\vert\le 2g(K)$ 다. 삼엽매듭은 $\Delta$ 의 차수 차가 $2$ 라서 $g\ge 1$ 이고, 직관 절의 곡면이 $g=1$ 을 이루므로 $g=1$ 이다. 이 하한은 등호가 아닐 수 있다. 매듭 Floer 호몰로지(knot Floer homology)는 종수를 정확히 정한다[^3].

# 활용

- [올이 있는 매듭](fibered-knots.md). 여집합이 원 위의 곡면다발인 매듭에서 올은 최소 종수의 Seifert 곡면이다.
- [매듭 콩코던스](knot-concordance.md). Seifert 행렬에서 얻는 부호수가 4 차원 공 안의 매끄러운 곡면의 종수를 아래에서 누른다.
- [Kirby 미적분](kirby-calculus.md). 2 손잡이를 붙인 4 다양체의 둘째 호몰로지의 생성원을 매듭의 Seifert 곡면으로 닫아 만든다.

[^1]: H. Seifert, "Über das Geschlecht von Knoten", *Mathematische Annalen* 110 (1935), 571–592.
[^2]: W. B. R. Lickorish, *An Introduction to Knot Theory*, Graduate Texts in Mathematics 175, Springer, 1997, 2 장.
[^3]: P. Ozsváth, Z. Szabó, "Holomorphic disks and genus bounds", *Geometry & Topology* 8 (2004), 311–334.

# 연관 문서

## 선수지식

- [매듭 불변량](knot-invariants.md)
- [곡면의 분류](classification-of-surfaces.md)

## 더 알아보기

- [Alexander 다항식](alexander-polynomial.md)

#topology #algebraic_topology
