# 최소 차수 다양체

# 개요

**최소 차수 다양체(variety of minimal degree)** 는 사영공간에서 초평면에 들지 않는 기약 다양체 가운데 차수가 가능한 가장 작은 것이다. 3 차원 사영공간의 곡면은 평면이 아니면 차수가 $2$ 이상이고, 차수 $2$ 인 곡면은 이차곡면이다. 차원과 여차원이 커져도 이런 다양체는 이차 초곡면, Veronese 곡면, 유리 정규 두루마리의 세 가지뿐이고, 이 분류로 차수가 작은 다양체의 방정식과 자유 분해를 계산한다.

# 직관

$\mathbb P^3$ 안의 곡선이 평면에 들지 않으면 차수가 $3$ 이상이다. 곡선 위의 세 점을 지나는 평면은 곡선을 포함하지 않고 그 세 점에서 곡선과 만나기 때문이다. 차수 $3$ 에서 이 하한에 이르는 곡선이 [유리 정규 곡선](rational-normal-curves.md)인 꼬인 삼차곡선이다.

곡면에서도 같은 일이 일어난다. $\mathbb P^4$ 의 곡면을 일반적인 초평면으로 자르면 $\mathbb P^3$ 의 곡선이 나오고 차수가 보존된다. 그 곡선이 평면에 들지 않으므로 곡면의 차수는 $3$ 이상이다. 차수가 정확히 $3$ 인 곡면을 자르면 꼬인 삼차곡선이 나오고, 그런 곡면의 예가 직선과 원뿔곡선을 대응점끼리 이은 직선들로 채워진 곡면이다.

# 정의

## 차수 하한

$X\subset\mathbb P^n$ 이 초평면에 들지 않는 기약 다양체이면 다음 부등식이 성립한다[^1].

$$
\deg X\ge\mathrm{codim}\thinspace X+1
$$

등호가 성립하는 $X$ 를 최소 차수 다양체라 한다. 직관 절의 꼬인 삼차곡선은 여차원 $2$, 차수 $3$ 이다.

## 유리 정규 두루마리

양의 정수 $a_1,\dots,a_k$ 에 대해 $N=a_1+\cdots+a_k+k-1$ 로 두고, $\mathbb P^{N}$ 에서 서로 겹치지 않는 부분공간 $\mathbb P^{a_i}$ 마다 유리 정규 곡선 $C_i$ 와 동형 $\phi_i:\mathbb P^1\to C_i$ 를 잡는다. 점 $\phi_1(t),\dots,\phi_k(t)$ 가 펼치는 $(k-1)$ 차원 사영공간을 모든 $t$ 에 대해 합친 것을 **유리 정규 두루마리(rational normal scroll)** $S(a_1,\dots,a_k)$ 라 한다. 차원은 $k$, 차수는 $a_1+\cdots+a_k$ 다.

$S(1,1)\subset\mathbb P^3$ 은 두 직선의 대응점을 이은 직선들이 이루는 이차곡면이고, $S(1,2)\subset\mathbb P^4$ 는 직관 절의 삼차 곡면이다.

# 성질

## 차수 하한의 증명

$X$ 의 차원을 $m$, 여차원을 $c$ 라 하자. 일반적인 $(c+1)$ 차원 선형 부분공간과 $X$ 의 교집합은 Bertini 정리로 $\mathbb P^{c+1}$ 안의 기약 곡선이고 초평면에 들지 않으며 차수가 $\deg X$ 다. 그 곡선 위의 일반적인 점 $c+1$ 개를 지나는 초평면은 곡선과 그 $c+1$ 개의 점에서 만나므로 차수가 $c+1$ 이상이다.

## del Pezzo–Bertini 분류

del Pezzo 와 Bertini 에 따르면, 최소 차수 다양체는 아래 셋 가운데 하나이거나 그것 위의 원뿔이다[^1].

- 이차 초곡면.
- $\mathbb P^5$ 안의 Veronese 곡면.
- 유리 정규 두루마리 $S(a_1,\dots,a_k)$.

곡선이면 $k=1$ 인 두루마리, 곧 유리 정규 곡선이다. 곡면이면 $\mathbb P^2$, 이차곡면, Veronese 곡면, $S(a,b)$ 이고, $S(a,b)$ 는 $b-a$ 가 정하는 [Hirzebruch 곡면](hirzebruch-surfaces.md) $\mathbb F_{b-a}$ 를 묻은 것이다.

## 방정식과 분해

최소 차수 다양체의 아이디얼은 이차식으로 생성되고, 그 최소 자유 분해는 첫 사상 뒤의 모든 사상이 일차식 행렬이다[^2]. 두루마리 $S(a_1,\dots,a_k)$ 의 아이디얼은, $i=1,\dots,k$ 에 대한 다음 행렬 블록을 옆으로 이은 $2\times(a_1+\cdots+a_k)$ 행렬의 $2\times 2$ 소행렬식으로 생성된다.

$$
\begin{pmatrix}x_{i,0} & x_{i,1} & \cdots & x_{i,a_i-1}\cr x_{i,1} & x_{i,2} & \cdots & x_{i,a_i}\end{pmatrix}
$$

거꾸로 초평면에 들지 않는 기약 다양체의 아이디얼의 분해가 이런 꼴이면 최소 차수 다양체다. 그래서 최소 차수 다양체는 [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)으로 $\mathrm{reg}\thinspace S/I=1$ 인 다양체와 같다.

# 활용

- [Horikawa 곡면](horikawa-surfaces.md). Noether 경계 위의 곡면의 표준 사상의 상이 $\mathbb P^{p_g-1}$ 의 최소 차수 곡면이고, 위의 분류가 그 상을 $\mathbb P^2$, Veronese 곡면, 두루마리로 가른다.
- 표준 곡선. 삼차 덮개를 갖는 곡선의 표준 곡선은 $\mathbb P^{g-1}$ 의 곡면 두루마리 위에 놓이고, 이 두루마리가 Petri 정리에서 이차식이 아이디얼을 생성하지 못하는 이유다.
- 최소 차수 다음의 다양체. 차수가 여차원보다 $2$ 큰 다양체에는 del Pezzo 다양체가 들고, [del Pezzo 곡면](del-pezzo-surfaces.md)이 곡면의 경우다.

[^1]: D. Eisenbud, J. Harris, "On varieties of minimal degree (a centennial account)", *Algebraic Geometry, Bowdoin 1985*, Proceedings of Symposia in Pure Mathematics 46, American Mathematical Society, 1987, 3–13.

[^2]: D. Eisenbud, *The Geometry of Syzygies*, Graduate Texts in Mathematics 229, Springer, 2005, 6 장.

# 연관 문서

## 선수지식

- [유리 정규 곡선](rational-normal-curves.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #ring_theory #combinatorics
