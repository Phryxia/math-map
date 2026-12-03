# 사영다양체

# 개요

**사영다양체(projective variety)** 는 사영공간 안에서 동차다항식 몇 개의 공통 영점으로 주어지는 집합이다.

아핀 공간에서는 차수로 셈한 교점 개수가 맞지 않는다. 평행한 두 직선은 만나지 않고, 두 [원뿔곡선](conic-sections.md)이 네 점에서 만나지 않는 경우가 생긴다.

사영다양체는 [대수다양체](algebraic-varieties.md)를 방향에 해당하는 점까지 넓힌 공간 위에서 정의한다. 빠져 있던 교점이 이 점들에서 나타나고, 사영의 상이 닫혀 있다는 성질이 함께 따라온다.

# 직관

평면에서 차수가 $1$ 인 곡선 둘의 교점은 하나여야 한다. $y=0$ 과 $y=x$ 를 연립하면 원점 하나가 나와 셈이 맞지만, $y=0$ 과 $y=1$ 을 연립하면 $0=1$ 이 되어 해가 없다. 해가 사라진 쪽에서 두 직선은 기울기가 같고 같은 방향을 가리킨다. 그 방향이 교점이 놓일 자리를 대신하므로, 방향을 점으로 세려면 점을 좌표 대신 비로 적어야 한다.

평면의 점 $(x,y)$ 를 세 수의 비 $(x:y:1)$ 로 적고, $0$ 이 아닌 수를 곱해 얻는 비는 같은 점으로 본다. 셋째 성분이 $0$ 인 비 $(X:Y:0)$ 은 평면의 어느 점에서도 나오지 않고 기울기 $Y/X$ 인 방향을 가리킨다. $y=0$ 은 이 좌표에서 $Y=0$ 이고 $y=1$ 은 양변에 $Z$ 를 곱한 $Y=Z$ 이므로, 둘을 연립하면 $Y=0$ 과 $Z=0$ 이 나오고 $X$ 는 $0$ 이 아닌 아무 값이어도 된다. 해는 $(1:0:0)$ 하나이고, 기울기가 $0$ 인 방향에서 두 직선이 만난다.

# 정의

## 사영공간

체 $k$ 위의 $n$ 차원 **사영공간(projective space)** 은

$$
\mathbb P^n=\big(k^{n+1}\setminus\lbrace 0\rbrace\big)/\sim,\qquad (a_0,\dots,a_n)\sim(\lambda a_0,\dots,\lambda a_n)\thinspace(\lambda\ne0)
$$

이다. 동치류를 $(a_0:\dots:a_n)$ 으로 쓰고 **동차좌표(homogeneous coordinates)** 라 한다. 점 하나가 $k^{n+1}$ 의 원점을 지나는 직선 하나에 대응한다.

$\mathbb P^1$ 의 점은 $a_1\ne 0$ 이면 $a_1$ 로 나누어 $(a:1)$ 꼴 하나로 적히고, $a_1=0$ 이면 $(1:0)$ 하나다. 그래서 $\mathbb P^1$ 은 직선 $k$ 에 점 $(1:0)$ 하나를 더한 것이다.

## 동차 다항식의 영점

$f\in k\lbrack x_0,\dots,x_n\rbrack$ 이 차수 $d$ 의 동차 다항식이면 $f(\lambda a)=\lambda^d f(a)$ 이므로, $f(a)=0$ 인지가 대표원 선택과 무관하게 정해진다. 동차가 아닌 다항식에는 이 성질이 없다.

동차 다항식의 집합 $S$ 에 대해

$$
V_+(S)=\lbrace p\in\mathbb P^n:f(p)=0\thinspace\text{ 모든 } f\in S \text{ 에 대해}\rbrace
$$

를 **사영 대수적 집합(projective algebraic set)** 이라 한다. 기약인 것을 **사영다양체** 라 한다.

$\mathbb P^2$ 의 동차좌표를 $(X:Y:Z)$ 로 쓰면 직관 절의 두 직선 $y=0$ 과 $y=1$ 은 $V_+(Y)$ 와 $V_+(Y-Z)$ 다. 두 식을 함께 풀면 $Y=Z=0$ 이므로 교집합은 한 점 $(1:0:0)$ 이다. $V_+(XY)$ 는 두 직선 $V_+(X)\cup V_+(Y)$ 이므로 사영다양체가 아니다.

## 아핀 덮개

$U_i=\lbrace (a_0:\dots:a_n):a_i\ne0\rbrace$ 은 $a_i=1$ 로 정규화해 $\mathbb A^n$ 과 대응하고, $\mathbb P^n=U_0\cup\dots\cup U_n$ 이다.

사영 대수적 집합 $X$ 와 $U_i$ 의 교집합은 동차 다항식에 $x_i=1$ 을 넣어 얻는 아핀 대수적 집합이다. 반대로 아핀 대수적 집합에서 출발할 때는 각 다항식에 $x_0$ 의 거듭제곱을 곱해 동차로 만들고, 그 동차 다항식들이 정의하는 사영 대수적 집합을 **사영 닫음**이라 한다.

# 성질

## 사영 영점정리

$k\lbrack x_0,\dots,x_n\rbrack$ 의 아이디얼이 **동차**라는 것은 원소의 동차 성분이 모두 그 아이디얼에 들어간다는 뜻이다. 동차 아이디얼 $J$ 에 대해 $V_+(J)$ 가 정의된다.

$\mathfrak m=(x_0,\dots,x_n)$ 은 $\mathbb A^{n+1}$ 에서 원점만 자르므로 $V_+(\mathfrak m)=\varnothing$ 이다. $k$ 가 대수적으로 닫혀 있을 때 $V_+(J)=\varnothing$ 인 것과 $\sqrt J\supseteq\mathfrak m$ 인 것이 같다.[^1] 이 예외 하나를 빼면 동차 근기 아이디얼과 사영 대수적 집합이 서로 역인 대응을 이룬다.

## 완비성

$k$ 가 대수적으로 닫혀 있고 $X$ 가 사영 대수적 집합이면, 임의의 대수다양체 $Y$ 에 대해 사영 $X\times Y\to Y$ 가 닫힌 사상이다.[^1] 곧 닫힌집합의 상이 닫혀 있다.

아핀 쪽에는 이 성질이 없다. $xy=1$ 을 첫 좌표로 사영하면 원점이 빠진 직선이 나오고, 이것은 닫혀 있지 않다. [구성가능 집합](constructible-sets.md)이 필요한 까닭이 아핀 쪽의 이 현상이다.

완비성에서 두 가지가 따라 나온다. 연결된 사영다양체 위에서 어디서나 정의되는 [정칙함수](holomorphic-functions.md)는 상수뿐이고, 사영다양체에서 아핀 대수다양체로 가는 사상은 상수다.

## Bezout 정리

$\mathbb P^2$ 에서 차수 $m$ 과 $n$ 인 두 곡선이 공통 성분을 갖지 않으면, 교점을 중복도를 세어 헤아릴 때 정확히 $mn$ 개다.[^2]

아핀 평면에서는 이 셈이 성립하지 않는다. 직관 절의 두 직선이 $m=n=1$ 인데 아핀에서 교점 $0$ 개이고, 사영에서 $1$ 개다. 무한원점에서 나타나는 교점이 빠진 개수를 메운다.

# 활용

- **타원곡선의 항등원.** [타원곡선](elliptic-curves.md)은 $\mathbb P^2$ 의 삼차 곡선이고, 군의 항등원으로 쓰는 무한원점은 $Z=0$ 과의 교점이다. 수직선이 세 번째 교점을 갖지 않는 것처럼 보이던 자리가 Bezout 정리의 셈에 맞는다.
- **곡선의 종수와 Riemann–Roch.** 매끄러운 사영 곡선은 완비성 덕분에 콤팩트 Riemann 면과 대응하고, 그 위에서 [Riemann–Roch 정리](riemann-roch.md)가 인자의 차수와 종수로 함수 공간의 차원을 준다.
- **[Grassmann 다양체](grassmannian.md).** $k^n$ 의 $d$ 차원 부분공간 전체는 [외대수](exterior-algebra.md)의 분해 가능한 원소로 $\mathbb P^{\binom nd-1}$ 에 들어가고, 그 상이 이차 방정식들로 잘리는 사영다양체다. 부분공간의 족을 다루는 문제가 이 매장을 거쳐 사영 기하의 문제가 된다.

[^1]: R. Hartshorne, *Algebraic Geometry* (1977), I.2 와 II.4. 사영 영점정리는 I.2 의 연습과 서술, 완비성은 II.4.9.

[^2]: I. R. Shafarevich, *Basic Algebraic Geometry 1*, 3판 (2013), IV.2. 중복도의 정의와 Bezout 정리의 증명.

# 연관 문서

## 선수지식

- [대수다양체](algebraic-varieties.md)

## 더 알아보기

### 다양체의 예

- [Veronese 매장](veronese-embedding.md)
- [Segre 매장](segre-embedding.md)
- [토릭 다양체](toric-varieties.md)
- [아벨 다양체](abelian-varieties.md)

### 도구와 정리

- [교차 이론](intersection-theory.md)
- [모듈라이 공간](moduli-space.md)
- [Chow 정리](chow-theorem.md)

#algebra #ring_theory #topology
