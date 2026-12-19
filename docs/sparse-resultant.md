# 희소 종결식

# 개요

**희소 종결식(sparse resultant)** 은 지지집합이 정해진 여러 다항식이 공통근을 가질 조건을 계수의 다항식 하나로 적은 것이다. [종결식](resultant.md)은 두 다항식의 차수만 보고 계수를 늘어놓는데, 단항식 몇 개만 든 다항식에서는 그 행렬식이 항등적으로 $0$ 이 되어 쓸모가 없다. 희소 종결식은 실제로 나타나는 단항식만 보고 조건을 세우므로, 단항식이 적은 연립방정식에서 공통근 판정의 차수가 훨씬 낮다.

# 직관

평면의 세 곡선 $f_0,f_1,f_2$ 가 한 점에서 만나는지 묻는다. 세 곡선이 모두 상수항, $x$, $y$ 항만 가지면 $i=0,1,2$ 마다 다음 꼴이다.

$$
f_i=c_{i0}+c_{i1}x+c_{i2}y
$$

세 일차식이 공통근을 가질 조건은 계수 행렬의 다음 행렬식이 $0$ 이라는 것이다.

$$
\det\begin{pmatrix}c_{00}&c_{01}&c_{02}\cr c_{10}&c_{11}&c_{12}\cr c_{20}&c_{21}&c_{22}\end{pmatrix}
$$

이 행렬식이 세 다항식의 희소 종결식이다. 계수에 대한 차수가 $3$ 으로, 세 다항식 각각의 계수에 1차다. 이 예에서는 지지집합이 일반 1차식의 지지집합과 같아서, 차수만 보는 고전 종결식도 같은 행렬식이 된다.

지지집합이 차수로 정해지는 삼각형보다 작으면 둘이 갈라진다. 세 다항식이 모두 단항식 $1,x,y,xy$ 만 가지면 차수로는 2차라, [Bézout 정리](intersection-theory.md)의 수를 따르는 고전 종결식은 각 $f_i$ 의 계수에 $2\cdot 2=4$ 차여야 한다. 그런데 세 곡선을 동차화하면 무한원점 $(1:0:0)$ 과 $(0:1:0)$ 을 늘 공유하므로 고전 종결식은 항등적으로 $0$ 이다. 희소 종결식은 단위정사각형만 보고 각 $f_i$ 의 계수에 $2$ 차인 다항식을 준다.

# 정의

$A_0,\dots,A_n$ 을 $\mathbb Z^n$ 의 유한 부분집합이라 하고, $f_i$ 를 지지집합이 $A_i$ 인 [Laurent 다항식](laurent-polynomials.md)이라 한다. $a\in A_i$ 마다 단항식 $x^a$ 의 계수를 $c_{i,a}$ 로 쓰고, 이 계수들을 미지수로 본다.

연립방정식 $f_0=\dots=f_n=0$ 이 $(\mathbb C^\ast)^n$ 에서 해를 갖는 계수 $(c_{i,a})$ 의 집합을 생각한다. 이 집합의 Zariski 폐포가 여차원 $1$ 이면, 그것을 정하는 기약다항식을 $A_0,\dots,A_n$ 의 **희소 종결식(sparse resultant)** 이라 하고 $\mathrm{Res}$ 로 쓴다. 상수배를 빼면 유일하다[^1].

직관 절의 $A_i=\lbrace(0,0),(1,0),(0,1)\rbrace$ 에서 희소 종결식은 $3\times 3$ 행렬식이다.

모든 $A_i$ 가 같은 $A$ 이면 $A$-종결식($A$-resultant)이라 한다.

# 성질

## 차수와 혼합부피

$A_0,\dots,A_n$ 이 함께 $\mathbb Z^n$ 을 아핀 생성하면, 희소 종결식을 $f_i$ 의 계수들에 대한 다항식으로 본 차수는 나머지 다항식들의 Newton 다면체의 혼합부피에 $n!$ 을 곱한 값이다[^1]. 이 차수는 다음 식으로 쓴다.

$$
\deg_{f_i}\mathrm{Res}=n!\thinspace V(P_0,\dots,\widehat{P_i},\dots,P_n)
$$

$P_j=\mathrm{conv}(A_j)$ 이고 $\widehat{P_i}$ 는 $P_i$ 를 뺀다는 표시다. 이 수가 $f_i$ 를 뺀 나머지 $n$ 개의 연립방정식이 $(\mathbb C^\ast)^n$ 에서 갖는 해의 개수이고, [Bernstein–Kushnirenko 정리](bernstein-kushnirenko.md)가 주는 값이다. 직관 절의 일차식에서는 $P_j$ 가 모두 넓이 $1/2$ 인 삼각형이고 $2V=1$ 이므로 각 $f_i$ 에 1차다. 단위정사각형에서는 $2V=2$ 이므로 각 $f_i$ 에 2차다.

## 근의 곱 공식

$f_0$ 을 뺀 $n$ 개의 방정식이 $(\mathbb C^\ast)^n$ 에서 해 $\xi_1,\dots,\xi_N$ 을 가지면, 희소 종결식은 그 해들에서 $f_0$ 의 값을 곱한 것에 $f_1,\dots,f_n$ 의 계수만으로 된 인자를 곱한 값이고, 다음 등식으로 쓴다[^2].

$$
\mathrm{Res}=C\cdot\prod f_0(\xi_k)
$$

곱은 $k=1,\dots,N$ 에 걸치고, $C$ 는 $f_1,\dots,f_n$ 의 계수의 식이다. 그래서 $f_0,\dots,f_n$ 의 공통근이 있으면 희소 종결식이 $0$ 이다. 변수가 하나일 때는 고전 종결식의 공식이 이 경우다. 그 공식에서 $\mathrm{Res}(f,g)$ 는 $f$ 의 근 $r_j$ 전체에서 $g(r_j)$ 를 곱하고, $f$ 의 최고차 계수의 $\deg g$ 제곱을 곱한 값이다.

## Newton 다면체

Sturmfels 에 따르면, 희소 종결식의 Newton 다면체의 꼭짓점은 Minkowski 합 $P_0+\cdots+P_n$ 의 정합적인 혼합 세분(coherent mixed subdivision)에 대응한다. $A$-종결식의 Newton 다면체는 $A$ 의 이차 다면체(secondary polytope)의 Minkowski 덧셈 인자다[^1]. 이 사실로 희소 종결식을 전개하지 않고도 어떤 항이 나타나는지 알 수 있다.

## 행렬식 꼴

Canny 와 Emiris 는 혼합 세분으로 정사각행렬을 만들었고, 그 행렬식은 희소 종결식의 $0$ 이 아닌 배수다[^2]. D'Andrea 는 Sylvester 행렬을 일반화한 Macaulay 꼴의 행렬식 두 개의 비로 희소 종결식을 정확히 적었다. 직관 절의 일차식처럼 종결식이 하나의 행렬식으로 바로 나오는 것은 특수한 경우다.

# 활용

- 변수 소거. 연립방정식에서 변수 하나를 없앤 조건을 희소 종결식으로 적어, 차수가 낮은 한 변수 방정식으로 바꾼다.
- [호모토피 연속법](homotopy-continuation.md)의 경로 수. 다면체 호모토피가 따라가는 경로의 수가 혼합부피이고, 희소 종결식의 차수와 같은 양이다.
- 기구학과 기하. 평면 기구의 위치 방정식처럼 단항식이 적은 연립방정식의 해 조건을 작은 행렬식으로 얻는다[^2].

[^1]: Israel M. Gelfand, Mikhail M. Kapranov and Andrei V. Zelevinsky, *Discriminants, Resultants, and Multidimensional Determinants*, Birkhäuser, 1994, ch. 8.

[^2]: David A. Cox, John Little and Donal O'Shea, *Using Algebraic Geometry*, 2nd ed., Springer, 2005, ch. 7.

# 연관 문서

## 선수지식

- [종결식](resultant.md)
- [Bernstein–Kushnirenko 정리](bernstein-kushnirenko.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #combinatorics #computation
