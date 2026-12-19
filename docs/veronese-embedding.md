# Veronese 매장

# 개요

**Veronese 매장(Veronese embedding)** 은 사영공간의 점을 정해진 차수의 단항식 전부의 값으로 보내는 사상이다. 사영평면의 원뿔곡선은 이차식 하나의 영점이어서 직선보다 다루기 어렵다. 점 $(x:y:z)$ 를 여섯 이차 단항식의 값으로 보내면 모든 원뿔곡선이 $\mathbb P^5$ 의 초평면 단면이 되어, 이차식의 문제가 일차식의 문제로 바뀐다.

# 직관

사영평면의 원뿔곡선은 다음 식의 영점이다.

$$
a x^2+b y^2+c z^2+d xy+e xz+f yz=0
$$

새 좌표 $u_0=x^2$, $u_1=y^2$, $u_2=z^2$, $u_3=xy$, $u_4=xz$, $u_5=yz$ 를 쓰면 이 식은 $u_0,\dots,u_5$ 의 일차식이다. 그래서 점 $(x:y:z)$ 를 $(x^2:y^2:z^2:xy:xz:yz)$ 로 보내면, 원뿔곡선은 상과 초평면의 교집합으로 바뀐다.

상의 점은 $u_0u_1=u_3^2$ 같은 이차 관계를 만족한다. 그래서 상은 $\mathbb P^5$ 전체가 아니라 이 관계들로 잘린 곡면이다.

# 정의

$n,d\ge 1$ 이고 $N=\binom{n+d}{d}-1$ 이라 하자. $n+1$ 개 변수의 $d$ 차 단항식 $N+1$ 개로 점을 보내는 다음 사상을 **Veronese 사상(Veronese map)** 이라 하고, 그 상을 Veronese 다양체라 한다.

$$
\begin{gathered}
\nu_d:\mathbb P^n\to\mathbb P^N\cr
x\mapsto(x^\alpha)
\end{gathered}
$$

좌표 $x^\alpha$ 는 $\vert\alpha\vert=d$ 인 단항식 전체를 돈다. $n=2$, $d=2$ 의 상 $\nu_2(\mathbb P^2)\subset\mathbb P^5$ 를 **Veronese 곡면(Veronese surface)** 이라 한다. $n=1$ 이면 상은 [유리 정규 곡선](rational-normal-curves.md)이다.

# 성질

## 매장과 차수

$\nu_d$ 는 단사이고 미분이 단사여서 매장이다. 점 $x$ 의 좌표 가운데 $x_i\ne 0$ 인 것이 있으면 단항식 $x_i^{d-1}x_j$ 들의 비로 $x$ 가 복원된다.

$\mathbb P^N$ 의 초평면 단면은 $\mathbb P^n$ 의 $d$ 차 초곡면이므로, 상의 차수는 $d$ 차 초곡면 $n$ 개의 교점 수 $d^n$ 이다. Veronese 곡면은 차수 $4$ 이고 여차원 $3$ 이므로 [최소 차수 다양체](varieties-of-minimal-degree.md)다.

## 방정식

Veronese 곡면은 다음 대칭 행렬의 계수가 $1$ 인 점들이고, 아이디얼은 $2\times 2$ 소행렬식 여섯 개로 생성된다[^1].

$$
\begin{pmatrix}u_0 & u_3 & u_4\cr u_3 & u_1 & u_5\cr u_4 & u_5 & u_2\end{pmatrix}
$$

상의 점에서 이 행렬은 $(x,y,z)^{\mathsf T}(x,y,z)$ 이므로 계수가 $1$ 이다.

## 할선 다양체

Veronese 곡면의 두 점을 잇는 직선들의 합집합은 위 행렬의 계수가 $2$ 이하인 점, 곧 $\det=0$ 인 삼차 초곡면이다. 곡면 위 두 점의 쌍은 $4$ 차원이고 직선 위의 위치가 $1$ 차원이라 $5$ 차원을 기대하지만, 실제로는 $4$ 차원이다[^1]. 그래서 Veronese 곡면을 $\mathbb P^4$ 로 사영하면 할선이 사영 중심을 지나지 않아 상이 매끄럽게 묻힌다. 이런 곡면이 Veronese 곡면뿐이라는 것이 Severi 정리(Severi's theorem)다.

# 활용

- 차수를 일차로 바꾸기. $d$ 차 초곡면에 관한 진술을 $\nu_d$ 로 초평면에 관한 진술로 옮긴다. 일반적인 위치의 점을 지나는 초곡면의 개수 세기가 그 예다.
- [Horikawa 곡면](horikawa-surfaces.md). $p_g=6$ 인 Horikawa 곡면 가운데 표준 사상의 상이 Veronese 곡면인 것이 있다.
- 텐서와 대칭 행렬. 대칭 텐서의 계수 $1$ 인 것들이 Veronese 다양체이고, [할선 다양체](secant-varieties.md)가 대칭 텐서의 계수 분해 문제에 나타난다.

[^1]: J. Harris, *Algebraic Geometry: A First Course*, Graduate Texts in Mathematics 133, Springer, 1992, 2 강과 9 강.

# 연관 문서

## 선수지식

- [사영다양체](projective-varieties.md)

## 더 알아보기

- [유리 정규 곡선](rational-normal-curves.md)
- [할선 다양체](secant-varieties.md)

#algebra #combinatorics
