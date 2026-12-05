# Heisenberg 군

# 개요

**Heisenberg 군(Heisenberg group)** 은 평면 위의 이동을 그 이동이 휩쓴 넓이와 함께 기록하는 군이다. 동쪽으로 $1$ 가고 북쪽으로 $1$ 가는 경로와 북쪽으로 먼저 가고 동쪽으로 가는 경로는 같은 점에 닿지만, 두 경로 사이에 넓이 $1$ 인 정사각형이 끼어 있다. 지나온 넓이가 상태에 남는 계에서는 이 두 경로를 다른 것으로 보아야 한다. Heisenberg 군은 점의 좌표에 넓이 좌표 하나를 더해, 이동을 이어 붙이는 계산을 군의 곱셈 하나로 한다.

# 직관

점 $(x,y)$ 에서 벡터 $(a,b)$ 만큼 곧게 움직이면, 원점과 그 선분이 이루는 삼각형의 부호 있는 넓이의 두 배는 $xb-ya$ 다. 이 값을 셋째 좌표 $z$ 에 쌓아 간다. 그러면 $(x,y,z)$ 에서 출발해 $(a,b,0)$ 만큼 움직인 결과는 다음과 같다.

$$
(x+a,\ y+b,\ z+xb-ya)
$$

동쪽으로 $1$ 가는 이동을 $e_1=(1,0,0)$, 북쪽으로 $1$ 가는 이동을 $e_2=(0,1,0)$ 으로 적는다. 동쪽 다음 북쪽은 $(1,1,1)$ 이고, 북쪽 다음 동쪽은 $(1,1,-1)$ 이다. 평면의 점은 같고 셋째 좌표가 $2$ 만큼 다르다. 차이 $2$ 는 두 경로 사이 정사각형 넓이의 두 배다.

정사각형을 한 바퀴 돌면 동쪽, 북쪽, 서쪽, 남쪽 순서로 $(1,0,0)$, $(1,1,1)$, $(0,1,2)$, $(0,0,2)$ 를 지난다. 평면에서는 제자리로 돌아왔고 셋째 좌표에 $2$ 가 남았다. 셋째 좌표에 쌓이는 값은 $\oint(x\thinspace dy-y\thinspace dx)$ 이고, [Green 정리](greens-theorem.md)로 이 값은 닫힌 경로가 둘러싼 넓이의 두 배다.

# 정의

## Heisenberg 군

$\mathbb R^3$ 에 다음 곱을 준 군을 **Heisenberg 군** 이라 하고 $H$ 로 적는다.

$$
(x,y,z)\cdot(x',y',z')=(x+x',\ y+y',\ z+z'+xy'-yx')
$$

항등원은 $(0,0,0)$ 이고 $(x,y,z)$ 의 역원은 $(-x,-y,-z)$ 다. 덧붙는 항 $xy'-yx'$ 이 쌍선형이므로 결합법칙이 성립한다. 곱셈과 역원이 다항식이므로 $H$ 는 3 차원 [Lie 군](lie-groups.md)이다. 직관 절의 계산 $e_1e_2=(1,1,1)$ 이 이 곱이다.

## 행렬 꼴

실수 $a,b,c$ 로 다음 위삼각 행렬을 둔다.

$$
M(a,b,c)=\begin{pmatrix}1&a&c\cr 0&1&b\cr 0&0&1\end{pmatrix}
$$

이 행렬들의 곱은 다음과 같다.

$$
M(a,b,c)M(a',b',c')=M(a+a',\ b+b',\ c+c'+ab')
$$

사상 $(x,y,z)\mapsto M(x,y,(z+xy)/2)$ 는 $H$ 에서 이 행렬군으로 가는 군 동형사상이다. 문헌에 따라 두 꼴 가운데 하나를 Heisenberg 군의 정의로 쓴다.

## Heisenberg 대수

$H$ 의 왼쪽불변 [벡터장](vector-fields.md)은 다음 셋으로 생성된다.

$$
X=\partial_x-y\thinspace\partial_z,\qquad Y=\partial_y+x\thinspace\partial_z,\qquad Z=\partial_z
$$

$X$ 는 점 $p$ 에서 $p\cdot(t,0,0)$ 을 $t=0$ 에서 미분한 벡터이고 $Y$ 도 같다. 괄호는 $\lbrack X,Y\rbrack=2Z$, $\lbrack X,Z\rbrack=\lbrack Y,Z\rbrack=0$ 이다. 이 관계를 만족하는 3 차원 [Lie 대수](lie-algebras.md)를 **Heisenberg 대수(Heisenberg algebra)** 라 한다. $X$, $Y$ 는 [Chow–Rashevskii 정리](chow-rashevskii-theorem.md) 문서의 직관 절의 $g_1$, $g_2$ 와 같다.

## 이산 Heisenberg 군

성분이 정수인 $M(a,b,c)$ 전체를 **이산 Heisenberg 군(discrete Heisenberg group)** 이라 하고 $H(\mathbb Z)$ 로 적는다. $A=M(1,0,0)$, $B=M(0,1,0)$, $C=M(0,0,1)$ 로 두면 $ABA^{-1}B^{-1}=C$ 이고 $C$ 는 $A$, $B$ 와 교환한다. 직관 절에서 정사각형을 돈 결과가 $C$ 다. [군의 표시](group-presentations.md)로는 다음과 같다.

$$
H(\mathbb Z)=\langle A,B\mid \lbrack A,\lbrack A,B\rbrack\rbrack=\lbrack B,\lbrack A,B\rbrack\rbrack=1\rangle
$$

# 성질

## 중심과 교환자

$p=(x,y,z)$, $q=(x',y',z')$ 의 교환자는 $pqp^{-1}q^{-1}=(0,0,2(xy'-yx'))$ 다. 그래서 $p$ 가 모든 $q$ 와 교환하는 것은 $x=y=0$ 과 동치이고, $H$ 의 중심과 교환자 부분군은 둘 다 $z$ 축 $\lbrace(0,0,z)\rbrace$ 다. 중심으로 나눈 몫은 $\mathbb R^2$ 이므로 가환이다. 교환자가 모두 중심에 드는 비가환군을 **2 단 멱영군(two-step nilpotent group)** 이라 하고, $H$ 는 그 가운데 차원이 가장 작은 연결 Lie 군이다.

## 확대

$\lambda\gt 0$ 에 대해 $\delta_\lambda(x,y,z)=(\lambda x,\lambda y,\lambda^2z)$ 는 $H$ 의 자기동형사상이다. 덧붙는 항 $xy'-yx'$ 이 셋째 좌표와 같이 $\lambda^2$ 배가 된다. 셋째 좌표가 넓이이므로 길이가 $\lambda$ 배일 때 $\lambda^2$ 배가 된다.

## Carnot–Carathéodory 거리

곡선 $\gamma(t)=(x(t),y(t),z(t))$ 가 매 순간 $X$, $Y$ 의 일차결합 방향으로 움직이면 수평 곡선이라 한다. 이 조건은 $z'=xy'-yx'$ 과 동치이므로 수평 곡선은 평면 곡선 $(x(t),y(t))$ 로 정해지고 $z$ 는 그 곡선이 휩쓴 넓이의 두 배다. 수평 곡선의 길이를 평면 곡선의 길이 $\int\sqrt{x'^2+y'^2}\thinspace dt$ 로 재고, 두 점을 잇는 수평 곡선의 길이의 하한을 **Carnot–Carathéodory 거리(Carnot–Carathéodory distance)** $d$ 라 한다.

$\lbrack X,Y\rbrack=2Z$ 이므로 $X$, $Y$ 가 괄호 생성이고, Chow–Rashevskii 정리로 $d$ 는 유한하다. 왼쪽 곱은 수평 곡선을 수평 곡선으로 보내고 길이를 보존하므로 $d$ 는 왼쪽불변이다. 확대에 대해서는 $d(\delta_\lambda p,\delta_\lambda q)=\lambda\thinspace d(p,q)$ 다.

원점에서 $(0,0,h)$ 까지의 거리는 다음과 같다.

$$
d\bigl((0,0,0),(0,0,h)\bigr)=\sqrt{2\pi\vert h\vert}
$$

수평 곡선이 원점에서 $(0,0,h)$ 로 가면 평면 곡선은 원점에서 출발해 원점으로 돌아오고 넓이 $\vert h\vert/2$ 를 둘러싼다. [등주부등식](isoperimetric-inequality.md)으로 그 길이 $L$ 은 $L^2\ge 4\pi\cdot\vert h\vert/2$ 를 만족하고, 등호는 원점을 지나는 원에서 성립한다. 그래서 $z$ 축 방향의 최단 수평 곡선은 평면에 원으로 비친다. 정사각형 경로는 길이가 $\sqrt{8\vert h\vert}$ 이므로 원보다 길다.

## 부피와 Hausdorff 차원

왼쪽 곱 $q\mapsto p\cdot q$ 는 [Jacobi 행렬](jacobian-matrix.md)이 대각성분 $1$ 인 삼각 행렬인 아핀 사상이므로 $\mathbb R^3$ 의 Lebesgue 측도를 보존한다. 그래서 Lebesgue 측도가 $H$ 의 [Haar 측도](haar-measure.md)다. 확대 $\delta_r$ 의 Jacobi 행렬식은 $r\cdot r\cdot r^2=r^4$ 이고, $d$ 의 공 $B(p,r)$ 은 $B(0,1)$ 을 왼쪽 곱과 $\delta_r$ 로 옮긴 것이므로 다음이 나온다.

$$
\vert B(p,r)\vert=r^4\thinspace\vert B(0,1)\vert
$$

반지름이 $r$ 배일 때 부피가 $r^4$ 배이므로 $(H,d)$ 의 [Hausdorff 차원](hausdorff-dimension.md)은 $4$ 다[^1]. 위상차원은 $3$ 이다. 차이는 $z$ 방향의 거리가 $\sqrt{\vert z\vert}$ 의 상수배로만 자라는 데서 생긴다.

## 이산 군의 증가

$H(\mathbb Z)$ 의 원소 가운데 $A^{\pm1}$, $B^{\pm1}$ 을 $n$ 개 이하 곱해 얻는 것의 개수를 $\beta(n)$ 이라 한다. 이것이 [군의 증가](growth-of-groups.md) 문서의 증가 함수다. 상수 $0\lt c\lt C$ 가 있어 모든 $n\ge 1$ 에서 $cn^4\le\beta(n)\le Cn^4$ 이다.

위로의 한계. 길이 $n$ 인 낱말의 곱을 $M(a,b,c)$ 로 적으면 $\vert a\vert,\vert b\vert\le n$ 이다. $B^{\pm1}$ 을 하나 곱할 때마다 $c$ 가 그때의 $a$ 만큼 바뀌므로 $\vert c\vert\le n^2$ 이다. 그래서 $\beta(n)\le(2n+1)^2(2n^2+1)$ 이다.

아래로의 한계. $\lbrack A^m,B^k\rbrack=C^{mk}$ 이므로 $\vert c\vert\le n^2$ 인 $C^c$ 는 $c=mn+r$, $\vert r\vert\lt n$ 으로 나누어 길이 $8n$ 이하의 낱말로 적힌다. 여기에 $A^aB^b$, $\vert a\vert,\vert b\vert\le n$ 을 곱하면 길이 $10n$ 이하에서 $(2n+1)^2(2n^2+1)$ 개의 서로 다른 원소가 나온다. 지수 $4$ 는 Hausdorff 차원과 같고, 일반 멱영군에서는 Bass–Guivarc'h 공식(Bass–Guivarc'h formula)이 이 지수를 하강 중심열의 몫들의 계수로 준다[^2].

# 활용

- Weil 표현. [Weil 표현](weil-representation.md) 문서의 Heisenberg 군은 평면 대신 심플렉틱 공간 위에서 같은 곱을 준 것이다. 중심에 같은 비자명 지표로 작용하는 기약 유니터리 표현이 하나뿐이라는 Stone–von Neumann 정리(Stone–von Neumann theorem)가 그 문서의 Schrödinger 모형의 유일성을 준다.
- 정준교환관계. [불확정성 원리](uncertainty-principle.md)의 위치와 운동량 작용소는 $\lbrack\hat q,\hat p\rbrack=i\hbar$ 를 만족하고, $\hat q$, $\hat p$, $i\hbar$ 가 Heisenberg 대수의 표현이다.
- 3 차원 기하. [기하화 정리](geometrization.md)의 여덟 기하 가운데 $\mathrm{Nil}$ 은 $H$ 에 왼쪽불변 [Riemann 계량](riemannian-metrics.md)을 준 것이다. 몫 $H/H(\mathbb Z)$ 는 원환면 위의 원다발인 닫힌 3 차원 다양체다.
- 저타원 작용소. $X^2+Y^2$ 는 $Z$ 방향의 2 계 미분이 없지만 $\lbrack X,Y\rbrack=2Z$ 이므로 [Hörmander 정리](hormander-theorem.md)로 저타원이다. 이 작용소가 생성하는 확산은 평면 [Brown 운동](brownian-motion.md)에 그 Lévy 면적(Lévy area)의 두 배를 셋째 좌표로 붙인 과정이다.
- 지수 곱의 공식. Heisenberg 대수에서는 거듭된 괄호가 $0$ 이므로 [Baker–Campbell–Hausdorff 공식](baker-campbell-hausdorff.md)이 $e^Xe^Y=e^{X+Y+\lbrack X,Y\rbrack/2}$ 에서 끝난다.
- 다항식 증가. 유한생성군의 $\beta(n)$ 이 다항식으로 자라면 그 군이 유한 지표의 멱영 부분군을 갖는다는 Gromov 다항식 증가 정리(Gromov's polynomial growth theorem)에서, $H(\mathbb Z)$ 는 가환이 아닌 가장 간단한 예다.

[^1]: E. Le Donne, *A primer on Carnot groups: homogenous groups, Carnot–Carathéodory spaces, and regularity of their isometries*, Analysis and Geometry in Metric Spaces 5 (2017), 116–137.
[^2]: H. Bass, *The degree of polynomial growth of finitely generated nilpotent groups*, Proceedings of the London Mathematical Society 25 (1972), 603–614.

# 연관 문서

## 선수지식

- [Lie 군](lie-groups.md)
- [Chow–Rashevskii 정리](chow-rashevskii-theorem.md)

## 더 알아보기

- [Carnot 군](carnot-groups.md)

#differential_geometry #group_theory #analysis
