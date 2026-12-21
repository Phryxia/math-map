# Horikawa 곡면

# 개요

**Horikawa 곡면(Horikawa surface)** 은 Noether 부등식 $K^2\ge 2p_g-4$ 의 등호를 만족하는 극소 일반형 곡면이다. 사영평면을 두 장 겹치고 $8$ 차 곡선을 따라 이어 붙인 곡면을 만들어 정칙 $2$ 형식의 개수 $p_g$ 와 $K^2$ 를 세면 $3$ 과 $2$ 가 나오고, 이 점이 곡면의 지리에서 가장 아래 경계에 놓인다. Horikawa 곡면은 경계 위의 곡면이 모두 이런 이중 덮개라는 것을 보여, 경계 위의 곡면을 가지 곡선과 밑곡면으로 분류한다.

# 직관

[곡면의 지리](geography-of-surfaces.md)에서 극소 일반형 곡면은 $K^2\ge 2p_g-4$ 를 만족한다. 이 경계 위에 실제로 곡면이 있는지, 있다면 어떤 곡면인지를 묻는다.

사영평면 $\mathbb P^2$ 에서 매끄러운 $8$ 차 곡선 $B$ 를 잡고, $B$ 에서만 두 장이 만나는 이중 덮개 $\pi:X\to\mathbb P^2$ 를 만든다. 좌표로는 $w^2=f_8(x,y,z)$ 이다. 정칙 $2$ 형식은 $\mathbb P^2$ 의 일차식 $\ell$ 로 $\ell\cdot dx\wedge dy/w$ 꼴이고, 일차식이 셋이므로 $p_g=3$ 이다. 표준다발은 $\mathbb P^2$ 의 직선을 끌어올린 것이고, 직선 둘은 한 점에서 만나며 그 점 위에 $X$ 의 점이 둘이므로 $K^2=2$ 다.

$2p_g-4=2$ 이므로 이 곡면은 경계 위에 있다. 표준 사상은 세 형식의 비 $(x:y:z)$ 이므로 $\pi$ 자신이고, 차수 $2$ 로 $\mathbb P^2$ 를 덮는다. 경계 위의 곡면이 모두 이런 모양이라는 것이 Horikawa 의 정리다.

# 정의

극소 일반형 곡면 $X$ 가 $K_X^2=2p_g(X)-4$ 를 만족할 때 $X$ 를 Horikawa 곡면이라 한다. $p_g\le 2$ 이면 우변이 $0$ 이하라 일반형 곡면이 될 수 없으므로 $p_g\ge 3$ 이다.

곡면 $W$ 위의 이중 덮개 $\pi:X\to W$ 가 매끄러운 곡선 $B$ 에서 갈라지면 $B$ 는 어떤 선다발 $L$ 에 대해 $\vert 2L\vert$ 에 들어가고 다음이 성립한다[^1].

$$
K_X=\pi^\ast(K_W+L),\qquad p_g(X)=p_g(W)+h^0(K_W+L)
$$

직관 절의 예는 $W=\mathbb P^2$, $L=\mathcal O(4)$ 이고 $K_W+L=\mathcal O(1)$ 이다.

# 성질

## Horikawa 정리

> **정리.** $X$ 가 Horikawa 곡면이면 표준 선형계 $\vert K_X\vert$ 에 밑점이 없고, 표준 사상은 $\mathbb P^{p_g-1}$ 안의 차수 $p_g-2$ 인 곡면 $W$ 위로 가는 차수 $2$ 의 사상이다[^2].

증명의 요지. 표준 사상의 차수를 $d$, 상의 차수를 $\deg W$ 라 하면 $K^2\ge d\deg W$ 이고, 초평면에 들지 않는 곡면은 $\deg W\ge p_g-2$ 다. $d=1$ 이면 Castelnuovo 부등식 $K^2\ge 3p_g-7$ 이 $2p_g-4$ 보다 커서 $p_g\ge 4$ 에서 모순이다. $p_g=3$ 에서 $d=1$ 이면 $X$ 가 $\mathbb P^2$ 와 쌍유리라 유리곡면이 되어 일반형이 아니다. 표준 사상의 상이 곡선인 경우는 따로 배제하고, 남는 것은 $d=2$, $\deg W=p_g-2$ 다.

차수 $p_g-2$ 는 $\mathbb P^{p_g-1}$ 안의 곡면이 가질 수 있는 가장 작은 차수이고, 그런 곡면은 다음 셋뿐이다.

- $p_g=3$ 의 $\mathbb P^2$.
- $p_g=6$ 의 Veronese 곡면, 곧 $\mathbb P^2$ 를 이차식 여섯 개로 $\mathbb P^5$ 에 묻은 상.
- [Hirzebruch 곡면](hirzebruch-surfaces.md) $\mathbb F_e$ 를 묻은 유리 정규 두루마리(rational normal scroll)와 그 원뿔. $p_g=4$ 의 이차곡면이 여기 든다.

## 이차곡면 위의 예

$W=\mathbb P^1\times\mathbb P^1$ 에서 $B$ 를 쌍차수 $(6,6)$ 의 매끄러운 곡선으로 잡으면 $L=(3,3)$ 이고 $K_W=(-2,-2)$ 다. 그래서 $K_X=\pi^\ast(1,1)$ 이고 다음이 나온다.

$$
K_X^2=2\cdot(1,1)^2=4,\qquad p_g=h^0(\mathcal O(1,1))=4
$$

$2p_g-4=4$ 이므로 Horikawa 곡면이다. 표준 사상은 $W$ 를 $\mathbb P^3$ 의 이차곡면으로 묻는 사상과 $\pi$ 의 합성이다.

## 정칙성

Horikawa 곡면은 $q=0$ 이다. 비정칙 곡면, 곧 $q\ge 1$ 인 극소 일반형 곡면은 $K^2\ge 2p_g$ 를 만족한다는 Debarre 부등식(Debarre's inequality)이 있기 때문이다[^3]. 그래서 Horikawa 곡면은 $\chi=1+p_g$ 이고, 지리의 점으로는 직선 $K^2=2\chi-6$ 위에 있다.

## 종수 2 올뭉침

$W$ 가 Hirzebruch 곡면이면 $\mathbb F_e\to\mathbb P^1$ 의 올 $F$ 와 $B$ 의 교점 수가 $6$ 이다. 그 올의 역상은 사영직선을 여섯 점에서 갈라지게 겹친 곡선이고, [Riemann–Hurwitz 공식](riemann-hurwitz-formula.md)으로 종수가 $2$ 다. 따라서 $X\to W\to\mathbb P^1$ 은 올이 종수 $2$ 곡선인 올뭉침이다. 이차곡면 위의 예에서 $B$ 의 쌍차수가 $(6,6)$ 이라 두 방향의 올 모두와 여섯 점에서 만난다.

# 활용

- 곡면의 지리. Noether 경계 $K^2=2p_g-4$ 위의 모든 점 $p_g\ge 3$ 에 곡면이 있음을 Horikawa 곡면이 보인다. 경계 위의 곡면은 밑곡면 $W$ 와 가지 곡선의 선형계로 나뉘고, Horikawa 는 이 자료로 변형류를 정했다[^2].
- 표준 사상. 표준 사상이 쌍유리가 아닌 일반형 곡면의 예로 쓰인다. Horikawa 곡면에서는 표준 사상의 차수가 $2$ 이고 상이 유리곡면이다.

[^1]: W. Barth, K. Hulek, C. Peters, A. Van de Ven, *Compact Complex Surfaces*, 2nd ed., Springer, 2004, 1 장 17 절과 5 장 22 절.
[^2]: E. Horikawa, "Algebraic surfaces of general type with small c₁², I", *Annals of Mathematics* 104 (1976), 357–387.
[^3]: O. Debarre, "Inégalités numériques pour les surfaces de type général", *Bulletin de la Société Mathématique de France* 110 (1982), 319–346.

# 연관 문서

## 선수지식

- [곡면의 지리](geography-of-surfaces.md)
- [Hirzebruch 곡면](hirzebruch-surfaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #algebra #topology
