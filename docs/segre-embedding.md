# Segre 매장

# 개요

**Segre 매장(Segre embedding)** 은 두 사영공간의 곱을 좌표끼리의 곱으로 한 사영공간에 넣는 사상이다. 사영직선 둘의 곱은 그 자체로는 사영공간 안에 있지 않지만, 좌표의 곱 네 개로 보내면 $\mathbb P^3$ 의 이차곡면 $xw=yz$ 가 된다. Segre 매장은 곱공간을 계수 $1$ 인 행렬들의 모임으로 묻어, 사영다양체의 곱이 다시 사영다양체임을 보이고 그 방정식을 소행렬식으로 준다.

# 직관

$\mathbb P^1$ 의 점 $(a_0:a_1)$ 과 $(b_0:b_1)$ 의 쌍을 네 곱 $(a_0b_0:a_0b_1:a_1b_0:a_1b_1)$ 로 보낸다. 좌표를 $x,y,z,w$ 라 하면 $xw=a_0b_0a_1b_1=yz$ 이므로 상은 이차곡면 $xw-yz=0$ 위에 있다.

네 좌표를 $2\times 2$ 행렬로 늘어놓으면 이 행렬은 열벡터 $(a_0,a_1)$ 과 행벡터 $(b_0,b_1)$ 의 곱이고, $xw-yz$ 는 그 행렬식이다. 계수가 $1$ 인 $2\times 2$ 행렬은 정확히 이런 곱으로 쓰이므로, 상은 이차곡면 전체다. 이차곡면 위의 두 직선족은 $a$ 를 고정한 것과 $b$ 를 고정한 것이다.

# 정의

$N=(m+1)(n+1)-1$ 이라 하자. 다음 사상을 **Segre 사상(Segre map)** 이라 하고, 그 상을 **Segre 다양체(Segre variety)** 라 한다.

$$
\begin{gathered}
\sigma:\mathbb P^m\times\mathbb P^n\to\mathbb P^N\cr
\sigma\bigl((x_i),(y_j)\bigr)=(x_iy_j)
\end{gathered}
$$

상의 좌표는 모든 $i,j$ 에 걸친 곱 $x_iy_j$ 다. $\mathbb P^N$ 의 좌표를 $(m+1)\times(n+1)$ 행렬 $(z_{ij})$ 로 보면 상은 계수가 $1$ 인 행렬의 모임이다. 직관 절은 $m=n=1$ 이다.

# 성질

## 방정식

Segre 다양체의 아이디얼은 행렬 $(z_{ij})$ 의 $2\times 2$ 소행렬식 $z_{ij}z_{kl}-z_{il}z_{kj}$ 들로 생성된다[^1]. 계수가 $1$ 인 것은 모든 $2\times 2$ 소행렬식이 $0$ 인 것과 동치이기 때문이다. 그래서 [사영다양체](projective-varieties.md) 둘의 곱은 Segre 다양체의 닫힌 부분집합으로서 다시 사영다양체다.

## 매장과 차수

$\sigma$ 는 단사이다. 행렬의 $0$ 이 아닌 열 하나가 $(x_i)$ 를, $0$ 이 아닌 행 하나가 $(y_j)$ 를 상수배를 빼고 복원한다. 차수는 $\binom{m+n}{m}$ 이다. $\mathbb P^1\times\mathbb P^1$ 은 차수 $2$ 로 이차곡면이고, $\mathbb P^1\times\mathbb P^2\subset\mathbb P^5$ 는 차수 $3$ 의 삼차 두루마리다.

## 최소 차수 다양체

$\mathbb P^1\times\mathbb P^n$ 의 Segre 상은 여차원 $n$, 차수 $n+1$ 이라 [최소 차수 다양체](varieties-of-minimal-degree.md)이고, 두루마리 $S(1,\dots,1)$ 이다. 그 아이디얼은 $2\times(n+1)$ 행렬의 소행렬식이므로 [Eagon–Northcott 복합체](eagon-northcott-complex.md)가 분해를 준다.

# 활용

- 곱공간의 사영성. 사영다양체의 곱, 그래프, 대응을 사영다양체로 다룰 때 Segre 매장으로 묻는다.
- 텐서의 계수. 여러 공간의 Segre 다양체는 계수 $1$ 텐서의 모임이고, 그 [할선 다양체](secant-varieties.md)가 계수 $r$ 이하 텐서의 닫힘이다.
- 양자 얽힘. 두 계의 순수 상태 가운데 얽히지 않은 것은 Segre 다양체의 점이고, 계수 $1$ 인지가 얽힘 여부다.

[^1]: J. Harris, *Algebraic Geometry: A First Course*, Graduate Texts in Mathematics 133, Springer, 1992, 2 강.

# 연관 문서

## 선수지식

- [사영다양체](projective-varieties.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #linear_algebra #combinatorics
