# Carnot 군

# 개요

**Carnot 군(Carnot group)** 은 몇 방향으로만 움직일 수 있고 나머지 좌표는 그 움직임이 쌓은 넓이와 그 고차 판본으로만 바뀌는 군이다. 평면에서 연필을 움직이며 곡선과 세로축 사이의 넓이를 셋째 좌표에, 그 넓이를 가로 위치로 한 번 더 가중한 값을 넷째 좌표에 기록하면, 연필이 움직인 길이를 $\lambda$ 배로 늘릴 때 네 좌표가 $\lambda$, $\lambda$, $\lambda^2$, $\lambda^3$ 배로 늘어난다. 좌표마다 자라는 빠르기가 다르면 보통의 거리와 부피로는 이 공간의 크기를 잴 수 없다. Carnot 군은 좌표마다 차수를 정해 확대와 거리를 그 차수에 맞추고, 그 거리로 미분과 차원을 다시 정의한다.

# 직관

[Heisenberg 군](heisenberg-group.md)에서는 평면 곡선 $(x(t),y(t))$ 이 휩쓴 넓이를 셋째 좌표로 기록했다. 이번에는 다음 두 값을 기록한다.

$$
z=\int x\thinspace dy,\qquad w=\int\frac{x^2}{2}\thinspace dy
$$

곡선이 닫혀 있으면 [Green 정리](greens-theorem.md)로 $z$ 는 곡선이 둘러싼 영역의 넓이이고, $w$ 는 그 영역 위에서 $x$ 를 적분한 값, 곧 세로축에 대한 넓이의 1 차 모멘트다.

한 변이 $s$ 인 정사각형을 $x=a$ 에서 $x=a+s$ 사이에 두고 시계 반대 방향으로 한 바퀴 돌면 $z=s^2$, $w=s^2(a+s/2)$ 다. 같은 크기의 정사각형도 놓인 자리 $a$ 에 따라 $w$ 가 다르다. 자리 $a$ 에서 정사각형을 돌고 자리 $a'$ 에서 같은 정사각형을 거꾸로 돌면 $z$ 는 $0$ 이고 $w$ 는 $s^2(a-a')$ 다. 평면 위의 점과 넓이를 그대로 두고 $w$ 만 바꾸는 고리가 있다.

정사각형을 $\lambda$ 배로 키우면 $z$ 는 $\lambda^2$ 배, $a$ 도 $\lambda$ 배일 때 $w$ 는 $\lambda^3$ 배다. 좌표 $x,y$ 에 차수 $1$, $z$ 에 $2$, $w$ 에 $3$ 을 주면 확대가 차수만큼의 거듭제곱으로 작용한다.

# 정의

## 층을 이룬 Lie 대수

[Lie 대수](lie-algebras.md) $\mathfrak g$ 가 부분공간의 직합 $\mathfrak g=V_1\oplus V_2\oplus\cdots\oplus V_s$ 이고 다음을 만족하면 **층을 이룬 Lie 대수(stratified Lie algebra)** 라 한다.

$$
\lbrack V_1,V_j\rbrack=V_{j+1}\ (1\le j\lt s),\qquad \lbrack V_1,V_s\rbrack=0,\qquad V_s\ne0
$$

$s$ 를 **단계(step)** 라 한다. 첫 층 $V_1$ 의 원소와 그 거듭된 괄호가 $\mathfrak g$ 전체를 생성하고, $\mathfrak g$ 는 멱영이다.

## Carnot 군

층을 이룬 Lie 대수를 갖는 연결이고 단순연결인 [Lie 군](lie-groups.md)을 **Carnot 군** 이라 한다. $V_1$ 에 내적을 하나 고정하고, 매 순간 $V_1$ 의 왼쪽불변 벡터장 방향으로 움직이는 곡선을 수평 곡선이라 한다. 두 점을 잇는 수평 곡선의 길이의 하한이 Carnot–Carathéodory 거리 $d$ 다. $V_1$ 이 괄호로 $\mathfrak g$ 를 생성하므로 [Chow–Rashevskii 정리](chow-rashevskii-theorem.md)로 $d$ 는 유한하다.

## 예

- $\mathbb R^n$ 은 $s=1$, $V_1=\mathbb R^n$ 인 Carnot 군이고 $d$ 는 Euclid 거리다.
- Heisenberg 군은 $s=2$ 이고 $V_1$ 은 $X$, $Y$ 가, $V_2$ 는 $Z$ 가 생성한다.
- 직관 절의 공간은 $\mathbb R^4$ 위의 벡터장 $X=\partial_x$, $Y=\partial_y+x\thinspace\partial_z+\tfrac12x^2\thinspace\partial_w$ 로 움직인다. $Z=\lbrack X,Y\rbrack=\partial_z+x\thinspace\partial_w$, $W=\lbrack X,Z\rbrack=\partial_w$ 이고 $\lbrack Y,Z\rbrack=0$ 이다. $V_1$, $V_2$, $V_3$ 이 각각 $X$ 와 $Y$, $Z$, $W$ 로 생성되는 단계 $3$ 의 Carnot 군을 **Engel 군(Engel group)** 이라 한다.

# 성질

## 지수 좌표

단순연결 멱영 Lie 군에서 지수사상 $\exp:\mathfrak g\to G$ 는 미분동형사상이다. 거듭된 괄호가 $s+1$ 겹에서 $0$ 이므로 [Baker–Campbell–Hausdorff 공식](baker-campbell-hausdorff.md)이 유한 개의 항에서 끝나고, $\mathfrak g$ 위의 다항식 곱으로 군의 곱이 적힌다.

## 확대

$\lambda\gt0$ 에 대해 $V_j$ 위에서 $\lambda^j$ 배인 선형사상 $\delta_\lambda$ 는 $\lbrack V_i,V_j\rbrack\subset V_{i+j}$ 이므로 Lie 대수의 자기동형사상이고, 지수 좌표에서 군의 자기동형사상이다. 수평 곡선의 길이가 $\lambda$ 배가 되므로 $d(\delta_\lambda p,\delta_\lambda q)=\lambda\thinspace d(p,q)$ 다. Engel 군에서는 $\delta_\lambda(x,y,z,w)=(\lambda x,\lambda y,\lambda^2z,\lambda^3w)$ 다.

## 공과 상자

원점에서의 거리는 각 층의 성분을 그 차수의 거듭제곱근으로 줄인 크기와 비교된다. Engel 군에서는 상수 $0\lt c\lt C$ 가 있어 다음이 성립한다.

$$
c\le\frac{d\bigl(0,(x,y,z,w)\bigr)}{\vert x\vert+\vert y\vert+\vert z\vert^{1/2}+\vert w\vert^{1/3}}\le C
$$

두 변 모두 $\delta_\lambda$ 아래 $\lambda$ 배가 되므로 단위구면 위의 비교로 충분하고, 단위구면이 콤팩트하고 비가 연속이며 양수이므로 상수가 있다. 그래서 반지름 $r$ 인 공은 변의 길이가 $r$, $r$, $r^2$, $r^3$ 인 상자와 비교된다.

## 동차 차원

$Q=\sum_jj\dim V_j$ 를 **동차 차원(homogeneous dimension)** 이라 한다. $\delta_\lambda$ 의 행렬식이 $\lambda^Q$ 이므로 [Haar 측도](haar-measure.md)로 잰 반지름 $r$ 인 공의 부피는 $r^Q$ 에 비례한다. 그래서 $(G,d)$ 의 [Hausdorff 차원](hausdorff-dimension.md)은 $Q$ 다[^1]. Heisenberg 군은 $Q=4$, Engel 군은 $Q=1\cdot2+2\cdot1+3\cdot1=7$ 이고, 위상차원은 각각 $3$, $4$ 다.

## Pansu 미분

두 Carnot 군 사이의 [Lipschitz 사상](lipschitz-maps.md) $f$ 는 거의 모든 점 $p$ 에서 다음 극한이 존재하고, 그 극한 $Df_p$ 는 확대와 교환하는 군 준동형이다. 이것이 **Pansu 정리(Pansu's theorem)** 다[^2].

$$
Df_p(q)=\lim_{\lambda\to0}\delta_{1/\lambda}\bigl(f(p)^{-1}f(p\thinspace\delta_\lambda q)\bigr)
$$

$\mathbb R^n$ 끼리는 [Rademacher 정리](rademacher-theorem.md)가 된다. Heisenberg 군에서 $\mathbb R^n$ 으로 가는 준동형은 교환자를 $0$ 으로 보내므로 중심을 $0$ 으로 보낸다. 그래서 단사인 Pansu 미분이 없고, Heisenberg 군은 어떤 $\mathbb R^n$ 에도 거리의 비를 위아래로 제한하는 사상으로 넣을 수 없다.

# 활용

- 부분 Riemann 기하. 괄호 생성 분포를 가진 다양체의 거의 모든 점에서, 거리를 $1/\lambda$ 배로 키운 공간의 극한이 Carnot 군이다. Mitchell 은 이것으로 그런 다양체의 Hausdorff 차원을 그 점의 Carnot 군의 동차 차원으로 계산했다[^1].
- 군의 증가. 멱영군의 [Cayley 그래프](cayley-graphs.md)를 $1/n$ 배로 줄인 공간의 극한은 Carnot 군이고, 그 동차 차원이 [군의 증가](growth-of-groups.md) 문서의 Bass–Guivarc'h 차수와 같다[^3].
- 저타원 작용소. $V_1$ 의 정규직교기저 $X_1,\dots,X_m$ 로 만든 $\sum_iX_i^2$ 는 [Hörmander 정리](hormander-theorem.md)로 저타원이고, 확대 아래 $\lambda^2$ 배가 되는 동차 작용소다.
- 강성. Pansu 정리로 두 Carnot 군 사이에 거리의 비를 위아래로 제한하는 전단사가 있으면 두 군이 동형이다. 이것으로 공간의 거리 구조만으로 Lie 군을 구별한다.

[^1]: J. Mitchell, *On Carnot–Carathéodory metrics*, Journal of Differential Geometry 21 (1985), 35–45.
[^2]: P. Pansu, *Métriques de Carnot–Carathéodory et quasiisométries des espaces symétriques de rang un*, Annals of Mathematics 129 (1989), 1–60.
[^3]: P. Pansu, *Croissance des boules et des géodésiques fermées dans les nilvariétés*, Ergodic Theory and Dynamical Systems 3 (1983), 415–445.

# 연관 문서

## 선수지식

- [Heisenberg 군](heisenberg-group.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #group_theory #analysis
