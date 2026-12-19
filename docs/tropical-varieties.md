# 열대 다양체

# 개요

**열대 다양체(tropical variety)** 는 다항식 방정식의 해 집합을 좌표의 크기의 로그로만 보았을 때 남는, 곧은 선분과 반직선으로 된 모양이다. 방정식 $x+y+1=0$ 의 해에서 $x$ 가 아주 크면 $y$ 도 거의 같은 크기여야 하고, $x$ 가 아주 작으면 $y$ 는 크기가 거의 $1$ 이어야 한다. 해 집합의 이런 큰 규모의 모양은 각 항의 크기 가운데 가장 큰 것이 두 번 이상 나오는 곳으로 계산되고, 그곳은 [max-plus 대수](max-plus-algebra.md)의 다항식이 꺾이는 곳이다.

# 직관

방정식 $x+y+1=0$ 의 해를 복소수에서 찾고 $\vert x\vert$, $\vert y\vert$ 만 본다. 세 항 $x$, $y$, $1$ 가운데 한 항의 크기가 나머지 두 항의 크기의 합보다 크면 세 항의 합은 $0$ 이 될 수 없다. 그래서 해에서는 가장 큰 크기가 한 항에서만 나오지 못하고, 두 항 이상이 비슷한 크기로 가장 크다.

크기를 로그로 적어 $w_1=\log\vert x\vert$, $w_2=\log\vert y\vert$ 로 둔다. $\vert x\vert$ 가 아주 크면 $\vert y\vert$ 도 거의 같아 $w_1\approx w_2$ 다. $\vert x\vert$ 가 아주 작으면 $\vert y\vert\approx 1$ 이라 $w_2\approx 0$ 이고, $\vert y\vert$ 가 아주 작으면 $w_1\approx 0$ 이다. 로그 크기의 평면에서 해들은 원점에서 멀어질수록 원점에서 나가는 세 반직선에 가까워진다.

세 반직선은 세 항의 로그 크기 $w_1$, $w_2$, $0$ 가운데 최댓값이 두 번 이상 나오는 점들이다. 아래 그림의 파란 선이 그 세 반직선이고, 세 영역에 적은 글자는 그 영역에서 크기가 가장 큰 항이다.

![가로축 w₁, 세로축 w₂ 의 평면에서 원점에서 나가는 세 파란 반직선: 오른쪽 위 대각선 방향, 왼쪽 방향, 아래쪽 방향. 오른쪽 아래 영역에 x, 왼쪽 위 영역에 y, 왼쪽 아래 영역에 1 이 적혀 있다](figures/tropical-varieties-line.svg)

# 정의

## 열대화

$k$ 는 체이고 $f$ 는 $k\lbrack x_1^{\pm1},\dots,x_n^{\pm1}\rbrack$ 의 [Laurent 다항식](laurent-polynomials.md)으로, 유한 집합 $A\subset\mathbb Z^n$ 의 각 지수 $\alpha$ 에 $0$ 이 아닌 계수 $c_\alpha$ 를 붙인 단항식 $c_\alpha x^\alpha$ 들의 합이다. 다음 함수를 $f$ 의 **열대화(tropicalization)** 라 한다.

$$
\mathrm{trop}(f)(w)=\max\lbrace w\cdot\alpha:\alpha\in A\rbrace
$$

여기서 $w\in\mathbb R^n$ 이다. max-plus 대수의 연산으로 쓰면 합을 $\oplus$ 로, 곱을 $\otimes$ 로 바꾸고 계수를 $0$ 으로 둔 다항식이다. $f=x+y+1$ 이면 $\mathrm{trop}(f)(w)=\max(w_1,w_2,0)$ 이다.

## 열대 초곡면

$\mathrm{trop}(f)(w)$ 의 최댓값이 두 개 이상의 $\alpha$ 에서 나오는 $w$ 의 집합을 **열대 초곡면(tropical hypersurface)** $\mathrm{Trop}(f)$ 라 한다. [Gröbner 부채](groebner-fans.md) 문서의 초기형식으로는 $\mathrm{in}_w(f)$ 가 단항식이 아닌 $w$ 의 집합이다. 여기서 $w$ 는 음의 성분도 가질 수 있다.

$\mathrm{Trop}(x+y+1)$ 은 직관 절의 세 반직선 $\lbrace t(1,1)\rbrace$, $\lbrace t(-1,0)\rbrace$, $\lbrace t(0,-1)\rbrace$ ($t\ge 0$)의 합집합이고, 이것을 **열대 직선(tropical line)** 이라 한다.

## 열대 다양체

Laurent 다항식환의 아이디얼 $I$ 에 대해 다음 집합을 $I$ 의 열대 다양체라 한다.

$$
\mathrm{Trop}(I)=\bigcap\mathrm{Trop}(f)
$$

교집합은 $f\in I$ 전체에 걸친다. 이 집합은 $\mathrm{in}_w(I)$ 에 단항식이 없는 $w$ 의 집합과 같다. $\mathrm{in}_w(I)$ 에 단항식 $m$ 이 있으면 $\mathrm{in}_w(f)=m$ 인 $f\in I$ 가 있기 때문이다.

교집합은 생성원만이 아니라 $I$ 의 모든 원소에 대해 잡는다. $I$ 를 $x+y+1$ 과 $x+2y$ 가 생성하는 아이디얼로 두면 두 생성원의 열대 초곡면의 교집합은 반직선 $\lbrace w_1=w_2\ge 0\rbrace$ 이다. 그런데 두 생성원의 차 $1-y$ 가 $I$ 에 있고, $\mathrm{Trop}(1-y)=\lbrace w_2=0\rbrace$ 이다.

실제로 $I=(x+2,\thinspace y-1)$ 이므로 $\mathrm{Trop}(I)$ 는 원점 하나다. 열대 초곡면의 교집합이 $\mathrm{Trop}(I)$ 와 같아지는 생성원의 모임을 **열대 기저(tropical basis)** 라 하고, $\lbrace x+2,\thinspace y-1\rbrace$ 이 그 예다.

## 값매김이 있는 계수

계수체 $K$ 에 값매김(valuation) $\mathrm{val}$ 이 있으면 열대화를 다음 식으로 바꾼다.

$$
\mathrm{trop}(f)(w)=\max\lbrace w\cdot\alpha-\mathrm{val}(c_\alpha):\alpha\in A\rbrace
$$

$K$ 가 $t$ 의 [Puiseux 급수](puiseux-series.md)의 체이고 $\mathrm{val}(t^a)=a$ 일 때 $f=(x-1)(x-t)=x^2-(1+t)x+t$ 이면 $\mathrm{trop}(f)(w)=\max(2w,\thinspace w,\thinspace -1)$ 이다. 최댓값이 두 번 나오는 점은 $w=0$ 과 $w=-1$ 이다. $w=-1/2$ 에서는 $2w=-1$ 이지만 $w=-1/2$ 가 더 크므로 최댓값이 한 번만 나온다.

# 성질

## 기본 정리

$K$ 가 자명하지 않은 값매김을 갖는 대수적으로 닫힌 체이면, $\mathrm{Trop}(I)$ 는 다음 집합의 폐포와 같다[^1].

$$
\lbrace(-\mathrm{val}(x_1),\dots,-\mathrm{val}(x_n)): x\in V(I),\ x_i\ne 0\rbrace
$$

초곡면의 경우는 Kapranov 정리(Kapranov's theorem)라 한다. 정의 절의 $(x-1)(x-t)$ 는 근 $1$, $t$ 의 값매김이 $0$, $1$ 이고, 열대 초곡면의 두 점 $0$, $-1$ 이 그 부호를 바꾼 것이다. 변수가 하나일 때 이것은 [Newton 다각형](newton-polygon.md)의 기울기가 근의 값매김을 준다는 정리와 같다.

## Newton 다면체의 법선 부채

계수의 값매김이 모두 $0$ 이면 $\mathrm{Trop}(f)$ 는 $f$ 의 Newton 다면체(Newton polytope), 곧 $A$ 의 볼록 껍질의 법선 부채(normal fan)에서 최고 차원 뿔을 뺀 나머지 뿔의 합집합이다. 최고 차원 뿔 안에서는 최댓값이 꼭짓점 하나에서만 나오기 때문이다.

$x+y+1$ 의 Newton 다면체는 $(1,0)$, $(0,1)$, $(0,0)$ 을 꼭짓점으로 하는 삼각형이다. 세 변의 바깥 법선이 $(1,1)$, $(-1,0)$, $(0,-1)$ 이고, 열대 직선의 세 반직선이 이 방향이다. 값매김이 $0$ 이 아닌 계수가 있으면 법선 부채 대신 Newton 다면체를 값매김으로 들어 올려 나눈 정칙 세분(regular subdivision)의 쌍대가 된다[^1].

## 구조 정리

$V(I)$ 가 차원 $d$ 인 기약 다양체이면 $\mathrm{Trop}(I)$ 는 모든 최고 차원 조각의 차원이 $d$ 인 다면체 복합체(polyhedral complex)이고 **균형 조건(balancing condition)** 을 만족한다[^1]. 균형 조건은 각 $d-1$ 차원 조각에서 이웃한 $d$ 차원 조각들의 방향 벡터를 정수 가중치를 곱해 더하면 $0$ 이 된다는 것이다.

열대 직선에서는 가중치가 모두 $1$ 이고 $(1,1)+(-1,0)+(0,-1)=0$ 이다.

## Gröbner 부채와 맺는 관계

$I$ 가 계수의 값매김이 $0$ 인 동차 아이디얼이면 $\mathrm{in}_w(I)$ 는 Gröbner 부채의 각 뿔의 상대 내부(relative interior)에서 일정하다. 그래서 $\mathrm{Trop}(I)$ 는 Gröbner 부채의 뿔 몇 개의 합집합이고, Gröbner 부채의 부분 부채다[^1].

# 활용

- Gröbner 부채의 계산. 열대 다양체는 Gröbner 부채의 뿔 가운데 초기 아이디얼에 단항식이 없는 것을 골라 모아 계산한다. 균형 조건과 구조 정리 덕분에 한 뿔에서 이웃한 뿔로 옮겨 가며 전체를 훑는다[^1].
- Newton 다각형. 변수가 하나인 $p$ 진 다항식의 근의 값매김을 Newton 다각형의 기울기로 읽는 계산이 기본 정리의 한 변수 판본이다.
- 열거 기하. Mikhalkin 대응 정리(Mikhalkin's correspondence theorem)는 곡선이 지나야 할 만큼의 일반 위치 점이 평면에 주어졌을 때 그 점들을 지나는 주어진 차수와 종수의 대수 곡선의 수가, 같은 점들을 지나는 열대 곡선을 정수 가중치로 센 수와 같다는 정리다[^2]. 두 점을 지나는 직선이 하나라는 것은 일반 위치의 두 점을 지나는 열대 직선이 하나라는 것과 대응한다.
- [max-plus 대수](max-plus-algebra.md). 열대 다항식의 값을 계산하는 것은 max-plus 대수에서 다항식을 계산하는 것이다.

[^1]: D. Maclagan, B. Sturmfels, *Introduction to Tropical Geometry*, Graduate Studies in Mathematics 161, American Mathematical Society, 2015.

[^2]: G. Mikhalkin, "Enumerative tropical algebraic geometry in R²", *Journal of the American Mathematical Society* 18 (2005), 313–377.

# 연관 문서

## 선수지식

- [Gröbner 부채](groebner-fans.md)
- [max-plus 대수](max-plus-algebra.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #algebra #combinatorics #optimization
