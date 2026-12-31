# Zilber 불가분성 정리

# 개요

**Zilber 불가분성 정리(Zilber indecomposability theorem)** 는 [유한 Morley 위수 군](groups-of-finite-morley-rank.md)에서 특정 조건을 만족하는 집합들이 만드는 부분군이, 그 집합들을 유한 번 곱한 것으로 이미 다 나온다는 정리다. 유한 Morley 위수의 틀 밖에서 비유를 하나 들면, 평면 회전군에서 각 $0$ 부터 $10^\circ$ 까지의 회전을 모아 거듭 곱하면 36 번 안에 모든 회전이 나온다. 일반적으로는 곱을 몇 번 해야 끝나는지 정해지지 않아, 생성된 부분군을 [1차 논리](first-order-logic.md)의 식 하나로 적을 수 없다. 이 정리는 불가분성이라는 조건 아래에서 곱이 유한 번에 끝난다는 것을 보여, 그 부분군을 식으로 정의할 수 있게 한다.

# 직관

군 $G$ 의 부분집합 $X$ 가 생성하는 부분군은 아래 합집합인데, $X$ 가 정의 가능(definable)해도 오른쪽은 $k$ 에 대한 무한 합집합이다. 1차 논리의 식 하나는 $k$ 를 변수로 잡지 못하므로 이 합집합이 정의 가능하다는 보장이 없다. 유한 Morley 위수 군의 도구는 정의 가능한 집합에만 위수를 주므로, 생성 부분군에 위수를 붙이려면 먼저 합집합을 유한 곱으로 줄여야 한다.

$$
\langle X\rangle=\bigcup_{k\ge 1}\bigl(X\cup X^{-1}\bigr)^{k}
$$

$1\in X$ 이면 $X\subseteq X^2\subseteq X^3\subseteq\cdots$ 이고 $X^k$ 의 Morley 위수(Morley rank)는 줄지 않는다. 위수는 $G$ 의 위수를 넘지 않으므로 어느 단계부터 위수가 더 늘지 않는다. 그래도 $X^k$ 와 $X^{k+1}$ 은 더 낮은 위수의 집합만큼 다를 수 있다.

덧셈군 $(\mathbb C,+)$ 에서 $X=\lbrace 0,1\rbrace$ 을 잡으면 $k$ 번 더한 집합은 $\lbrace 0,1,\dots,k\rbrace$ 이고 위수는 늘 $0$ 이지만 곱은 멈추지 않는다. 이 $X$ 는 부분군 $\lbrace 0\rbrace$ 의 잉여류(coset) 두 개로 쪼개진다. 낮은 위수의 차이를 지우려면 $X$ 가 정의 가능한 부분군의 잉여류 유한개로 쪼개지지 않아야 하고, 그 조건이 불가분성이다.

# 정의

$G$ 를 유한 Morley 위수 군이라 한다. $1\in X$ 인 정의 가능 집합 $X\subseteq G$ 가 **불가분(indecomposable)** 이라 함은, 정의 가능한 부분군 $H\le G$ 의 잉여류 유한개가 $X$ 를 덮을 때마다 $X\subseteq H$ 라는 것이다.

동치인 진술은 다음이다. 모든 정의 가능한 부분군 $H$ 에 대해 잉여류 공간 $X/H=\lbrace xH:x\in X\rbrace$ 의 크기가 $1$ 이거나 무한이다.

덧셈군 $(\mathbb C,+)$ 에서 $X=\mathbb C$ 는 불가분이다. 정의 가능한 진부분군은 유한하므로 그 잉여류 유한개로는 $\mathbb C$ 를 덮지 못한다. $X=\lbrace 0,1\rbrace$ 은 부분군 $\lbrace 0\rbrace$ 의 잉여류 두 개로 덮이지만 $\lbrace 0\rbrace$ 에 포함되지 않으므로 불가분이 아니다.

정의 가능한 부분군 $H\le G$ 가 **연결(connected)** 이라 함은 유한 지표(index)의 정의 가능한 진부분군을 갖지 않는 것이고, $H^\circ$ 는 $H$ 의 정의 가능한 연결 부분군 가운데 유한 지표인 유일한 것이다. $(\mathbb C,+)$ 는 연결이다. $H=\mathbb Z/2\times(\mathbb C,+)$ 에서 $H^\circ=\lbrace 0\rbrace\times\mathbb C$ 이고 지표는 $2$ 다.

# 성질

## 생성 부분군의 정의 가능성

Zilber 불가분성 정리. $\lbrace X_i\rbrace\_{i\in I}$ 가 모두 $1$ 을 포함하는 불가분 집합이면 $H=\langle X_i:i\in I\rangle$ 는 정의 가능하고 연결이며, 첨자 $i_1,\dots,i_k$ 와 부호가 있어 $H=X\_{i_1}^{\pm 1}\cdots X\_{i_k}^{\pm 1}$ 다[^1][^2].

증명은 세 단계다. 내림 사슬 조건(descending chain condition)으로 모든 $X_i$ 를 포함하는 정의 가능한 부분군 가운데 최소인 $K$ 를 잡는다. $K^\circ$ 가 $K$ 에서 유한 지표이므로 그 잉여류 유한개가 각 $X_i$ 를 덮고, 불가분성이 $X_i\subseteq K^\circ$ 를 준다. $K$ 의 최소성에서 $K=K^\circ$ 이므로 $K$ 는 연결이다.

남은 것은 $K$ 가 유한 곱이라는 것이다. 곱 $X\_{i_1}^{\pm 1}\cdots X\_{i_k}^{\pm 1}$ 들 가운데 Morley 위수가 가장 크고 그 위수에서 Morley 정도(Morley degree)가 가장 작은 것을 $Y$ 로 잡는다. Morley 정도는 같은 위수의 서로소 정의 가능 조각으로 쪼갤 수 있는 최대 개수다. $1\in X_i$ 이므로 모든 $i$ 에 대해 $Y\subseteq YX_i$ 이고, $Y$ 의 선택에서 두 집합은 위수가 같아 차이가 더 낮은 위수의 집합에 그친다.

이런 $Y$ 의 안정자(stabilizer)를 보고 불가분성을 쓰면 $Y Y^{-1}$ 이 각 $X_i$ 를 담는 정의 가능한 부분군이 됨을 보일 수 있다. 세부는 Borovik–Nesin 의 책에 있다[^1]. 그러면 최소성에서 $K\subseteq YY^{-1}$ 이고, $Y\subseteq K$ 이므로 $YY^{-1}\subseteq K$ 다. 그래서 $K=YY^{-1}$ 이 유한 곱이다. 마지막으로 $K$ 는 $X_i$ 들을 담는 부분군이므로 $H\subseteq K$ 이고, $K=YY^{-1}$ 은 $X_i^{\pm 1}$ 의 곱이므로 $K\subseteq H$ 다. 따라서 $K=H$ 다.

## 불가분 집합의 예

- 정의 가능한 연결 부분군 $H$ 는 불가분이다. 정의 가능한 부분군 $L$ 의 잉여류 유한개가 $H$ 를 덮으면 $H\cap L$ 이 $H$ 에서 유한 지표이므로 연결성에서 $H\cap L=H$ 다.
- 연결 군 $G$ 와 $g\in G$ 에 대해 교환자(commutator) $\lbrack g,x\rbrack=g^{-1}x^{-1}gx$ 들의 집합 $\lbrace\lbrack g,x\rbrack:x\in G\rbrace$ 는 불가분이다. 이 집합은 [켤레류](conjugacy-classes.md) $g^G$ 의 각 원소 $x^{-1}gx$ 에 왼쪽에서 $g^{-1}$ 을 곱한 것이고, 연결 군 $G$ 의 정의 가능한 상이라서 불가분이다[^1][^2].

## 교환자 부분군

$G$ 가 연결 유한 Morley 위수 군이고 $H\le G$ 가 정의 가능한 부분군이면 $\lbrack G,H\rbrack$ 는 정의 가능하고 연결이다.

$h\in H$ 마다 $\lbrace\lbrack h,x\rbrack:x\in G\rbrace$ 는 $1=\lbrack h,1\rbrack$ 을 품는 불가분 집합이고, $\lbrack G,H\rbrack$ 는 이 집합들이 생성하는 부분군이므로 정리가 그대로 적용된다. $H=G$ 로 두면 연결 군의 교환자 부분군 $G'$ 가 정의 가능하고 연결이다. 일반 군에서 교환자 부분군은 교환자를 유한 번 곱한 원소들의 합집합이고 곱의 횟수에 상한이 없다. 유한 Morley 위수 가정 아래서는 횟수에 상한이 생긴다.

같은 방식으로 하강 중심열(lower central series)과 파생열(derived series)의 각 항이 정의 가능하고 연결이며, 내림 사슬 조건으로 어느 항부터 같아진다.

# 활용

- 유한 Morley 위수 군에서 [대수군](algebraic-groups.md)의 구조 정리를 옮겨 쓸 때 기약성(irreducibility) 논증이 들어가는 자리를 이 정리가 채운다. [Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)을 향한 분류 논증은 가해 근기(solvable radical)와 [Sylow 정리](sylow-theorems.md)의 Sylow 부분군(Sylow subgroup)의 연결 성분을 다루는 단계마다 이 정리로 생성 부분군의 정의 가능성을 확보한다.
- [나쁜 군](bad-groups.md)의 분석. 나쁜 군의 서로 다른 두 Borel 부분군이 생성하는 부분군은 이 정리로 정의 가능하고 연결이다. 그 부분군이 진부분군이면 나쁜 군의 가정에서 멱영이 되어 Borel 부분군의 극대성에 어긋나므로 군 전체다.

[^1]: A. Borovik, A. Nesin, *Groups of Finite Morley Rank*, Oxford University Press (1994). 다른 문헌은 이 정리를 이 책의 정리 5.27 로 인용한다(arXiv:2012.09582).
[^2]: Ziegler 의 안정군 강의록, https://home.mathematik.uni-freiburg.de/ziegler/skripte/stabgrup.pdf

# 연관 문서

## 선수지식

- [유한 Morley 위수 군](groups-of-finite-morley-rank.md)

## 더 알아보기

- [Cherlin–Zilber 추측](cherlin-zilber-conjecture.md)

#logic #foundations #algebra #group_theory
