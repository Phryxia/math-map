# Følner 함수

# 개요

**Følner 함수(Følner function)** 는 군에서 경계의 비율이 주어진 값 이하인 유한집합을 만들려면 원소가 최소 몇 개 있어야 하는지를 재는 함수다. 정수 직선에서는 연속한 $k$ 개의 정수가 경계 원소 둘을 가지므로 경계 비율 $1/n$ 이하를 얻는 데 $2n$ 개면 되고, 정수 격자에서는 정사각형을 써서 $n^2$ 의 상수배 개가 든다. 순종군마다 이 개수가 자라는 빠르기가 정해지고, 생성원을 바꿔도 변하지 않으므로 순종군을 서로 가르는 데 쓴다.

# 직관

정수 $\mathbb Z$ 를 $\pm1$ 로 생성하고, 유한집합 $A$ 의 원소 가운데 $\pm1$ 을 더해 $A$ 밖으로 나가는 것을 경계 원소라 한다. $A=\lbrace 1,\dots,k\rbrace$ 이면 경계 원소는 $1$ 과 $k$ 둘이고 경계 비율은 $2/k$ 다. 비율을 $1/n$ 이하로 만들려면 $k\ge 2n$ 이어야 한다.

$\mathbb Z^2$ 을 $(\pm1,0)$, $(0,\pm1)$ 로 생성하고 $k\times k$ 정사각형을 잡으면 경계 원소는 둘레의 $4k-4$ 개이고 비율은 $4/k$ 보다 작다. $k=4n$ 이면 비율이 $1/n$ 이하이므로 원소 $16n^2$ 개로 충분하다.

[등불지기 군](lamplighter-groups.md)에서는 등불지기가 $0,\dots,k-1$ 가운데 한 위치에 있고 켜진 등불이 모두 그 구간에 있는 원소를 모은다. 원소는 $k\cdot 2^k$ 개다. 등불을 바꾸는 동작으로는 집합을 벗어나지 않고, 위치를 옮기는 동작으로 벗어나는 것은 등불지기가 $0$ 이나 $k-1$ 에 있을 때뿐이라 경계 원소는 $2\cdot 2^k$ 개다. 비율이 $2/k$ 이므로 비율 $1/n$ 이하에 원소 $2n\cdot 4^n$ 개면 되는데, 이 개수는 $n$ 에 대해 지수적으로 자란다.

# 정의

## 경계

$G$ 를 유한 대칭 생성집합 $S$ 로 생성되는 군이라 하자. 유한집합 $A\subseteq G$ 의 **경계(boundary)** 는 다음 집합이다.

$$
\partial A=\lbrace a\in A : \exists s\in S\thinspace(as\notin A)\rbrace
$$

[Cayley 그래프](cayley-graphs.md)에서 $A$ 밖의 꼭짓점과 변으로 이어진 $A$ 의 꼭짓점들이다. 직관 절의 $\lbrace 1,\dots,k\rbrace$ 에서는 $\partial A=\lbrace 1,k\rbrace$ 다.

## Følner 함수

$G$ 가 [순종군](amenable-groups.md)이면 경계 비율 $\vert\partial A\vert/\vert A\vert$ 가 얼마든지 작은 유한집합이 있다. $S$ 에 대한 **Følner 함수** 는 다음 값이다.

$$
F_S(n)=\min\Bigl\lbrace\vert A\vert : \frac{\vert\partial A\vert}{\vert A\vert}\le\frac1n\Bigr\rbrace
$$

직관 절에서 $\mathbb Z$ 는 $F_S(n)=2n$ 이고, $\mathbb Z^2$ 은 $F_S(n)\le 16n^2$, 등불지기 군은 $F_S(n)\le 2n\cdot 4^n$ 이다. 두 함수의 비교와 동치는 [군의 증가](growth-of-groups.md) 문서와 같이 정한다. 상수 $C$ 가 있어 모든 $n$ 에서 $F(n)\le F'(Cn)$ 이면 $F\preceq F'$ 이고, 양쪽이 성립하면 동치다.

# 성질

## 생성집합에 대한 불변성

$S'$ 이 또 다른 유한 대칭 생성집합이고 $S'$ 의 원소가 $S$ 에 대한 길이 $C$ 이하의 낱말이라 하자. $a\in\partial_{S'}A$ 이면 $a$ 에서 출발해 $S$ 의 원소를 $C$ 번 이하 곱하는 경로가 $A$ 를 벗어나므로, $a$ 는 $\partial_SA$ 의 원소에서 $S$ 거리 $C$ 이하에 있다. 따라서 $\vert\partial_{S'}A\vert\le\beta_S(C)\thinspace\vert\partial_SA\vert$ 이고 $F_{S'}\preceq F_S$ 다. 반대쪽도 같으므로 Følner 함수의 동치류는 군만의 불변량이다.

## Coulhon–Saloff-Coste 부등식

$\beta_S(r)\gt 2\vert A\vert$ 인 가장 작은 $r$ 을 $\phi(2\vert A\vert)$ 로 쓴다. Coulhon–Saloff-Coste 부등식(Coulhon–Saloff-Coste inequality)에 따르면, 모든 유한집합 $A$ 에서 다음 부등식이 성립한다[^1].

$$
\frac{\vert\partial A\vert}{\vert A\vert}\gt\frac{1}{2\thinspace\phi(2\vert A\vert)}
$$

증명은 $r=\phi(2\vert A\vert)$ 로 두고 길이 $r$ 이하인 $g=s_1\cdots s_r$ 을 하나 고정하는 데서 시작한다. $a\in A$ 이고 $ag\notin A$ 이면 경로 $a, as_1, as_1s_2,\dots$ 가 어느 걸음에서 처음 $A$ 를 벗어나고, 그 직전의 점은 경계 원소다. 걸음의 번호를 정하면 $a$ 에서 그 점으로 가는 대응이 단사이므로 $ag\notin A$ 인 $a$ 는 $r\vert\partial A\vert$ 개 이하다.

반대로 $a$ 하나마다 $ag\in A$ 인 $g$ 는 $\vert A\vert$ 개 이하이므로, 반지름 $r$ 인 공의 $g$ 를 모두 훑으면 $ag\notin A$ 인 쌍 $(a,g)$ 가 $\vert A\vert(\beta_S(r)-\vert A\vert)$ 개 이상이다. $\beta_S(r)\gt 2\vert A\vert$ 이므로 이 수는 $\vert A\vert\beta_S(r)/2$ 보다 크고, 어떤 $g$ 에서 $ag\notin A$ 인 $a$ 가 $\vert A\vert/2$ 개보다 많다. 두 어림을 합치면 $r\vert\partial A\vert\gt\vert A\vert/2$ 다.

## 증가에 의한 하계

경계 비율이 $1/n$ 이하인 $A$ 에서는 Coulhon–Saloff-Coste 부등식으로 $\phi(2\vert A\vert)\gt n/2$ 이고, $\phi$ 의 정의에서 $\beta_S(\lfloor n/2\rfloor)\le 2\vert A\vert$ 다. 따라서 다음 부등식이 성립한다.

$$
F_S(n)\ge\frac12\thinspace\beta_S\bigl(\lfloor n/2\rfloor\bigr)
$$

$\mathbb Z^2$ 에서는 $F_S(n)$ 이 $n^2$ 의 상수배 이상이어서 직관 절의 상한과 함께 $F_S(n)$ 은 $n^2$ 과 동치다. 등불지기 군은 지수 증가를 하므로 $F_S(n)$ 이 지수 함수 이상이고, 직관 절의 상한과 함께 $F_S(n)$ 은 $2^n$ 과 동치다. 다항식 증가 차수가 $d$ 인 군에서는 이 하계가 $n^d$ 의 상수배이고, 반지름이 $n$ 의 상수배인 공 가운데 경계 비율이 $1/n$ 이하인 것을 골라 같은 차수의 상계를 얻는다.

# 활용

- 순종군. Følner 함수가 모든 $n$ 에서 정의되는 것이 Følner 조건이고, 순종성과 동치다. 순종군 사이에서는 Følner 함수의 동치류가 더 세밀한 불변량이다.
- [Kesten 판정](kesten-criterion.md). Følner 함수가 정의되는 군, 곧 순종군에서만 대칭 걷기의 제자리 확률이 지수적으로 줄지 않는다. 경계 비율이 작은 집합에서는 걷기가 그 집합 안에 오래 머무른다.
- 등불지기 군. 증가는 자유군과 같이 지수적이지만 순종이어서 Følner 함수가 정의되고, 그 값이 지수 함수와 동치다. 다항식 증가를 하는 군과 Følner 함수로 갈린다.

[^1]: T. Coulhon, L. Saloff-Coste, *Isopérimétrie pour les groupes et les variétés*, Rev. Mat. Iberoam. **9** (1993), 293–314.

# 연관 문서

## 선수지식

- [순종군](amenable-groups.md)
- [군의 증가](growth-of-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #combinatorics #probability
