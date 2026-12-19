# Tits 건물

# 개요

**Tits 건물(Tits building)** 은 부분공간의 깃발 같은 대상을 꼭짓점과 면으로 둔 단체 복합체로, 서로 같은 꼴의 작은 복합체인 아파트(apartment)들로 덮이는 것이다. $\mathbb F_q^3$ 의 직선과 평면을 꼭짓점으로 두고, 직선이 평면에 들어 있을 때 간선으로 이으면 $\mathrm{GL}(3,\mathbb F_q)$ 가 작용하는 그래프가 나온다. 두 간선을 군으로 옮겨 겹칠 수 있는지는 두 간선이 함께 놓이는 육각형 안에서 둘 사이의 거리로 정해지고, Tits 건물은 이 방법으로 행렬군의 이중 잉여류 분해를 도형의 상대 위치로 바꿔 읽는다.

# 직관

체 $K$ 위의 $K^3$ 에서 $1$ 차원 부분공간을 점, $2$ 차원 부분공간을 직선이라 부른다. 점과 직선을 꼭짓점으로, 점이 직선에 들어 있는 쌍을 간선으로 둔 그래프 $\Delta$ 를 만든다. 간선 하나는 깃발 $p\subset\ell$ 하나다.

기저 $e_1,e_2,e_3$ 을 고르면 점 $\langle e_i\rangle$ 셋과 직선 $\langle e_i,e_j\rangle$ 셋이 육각형을 이룬다. 이 육각형이 아파트다. 두 깃발에는 둘 다에 맞는 기저가 있으므로, 어느 두 간선이든 함께 들어가는 육각형이 있다.

육각형 안에서 두 간선 사이의 상대 위치는 육각형의 대칭에서 오는 $6$ 가지이고, 이것은 세 원소의 치환군 $S_3$ 의 원소와 대응한다. $\mathrm{GL}(3,K)$ 는 상대 위치가 같은 두 깃발의 쌍을 서로 옮긴다. 그래서 상삼각행렬의 군 $B$ 에 대한 이중 잉여류 $BwB$ 가 $w\in S_3$ 마다 하나씩 있다.

# 정의

## Coxeter 복합체

$(W,S)$ 는 [Coxeter 군](coxeter-groups.md)과 그 생성 반사의 집합이다. $J\subseteq S$ 가 생성하는 부분군을 $W_J$ 라 하자. **Coxeter 복합체(Coxeter complex)** $\Sigma(W,S)$ 는 잉여류 $wW_J$ 들을 면으로 두고, 역포함관계로 면의 순서를 준 단체 복합체다. $J=\varnothing$ 인 잉여류, 곧 $W$ 의 원소가 가장 큰 면이고 이것을 방(chamber)이라 한다.

$W=S_3$ 이면 방은 $6$ 개이고 $\Sigma$ 는 직관 절의 육각형이다.

## 건물

**Tits 건물** 은 단체 복합체 $\Delta$ 와 그 부분복합체의 모임 $\mathcal A$ 로, $\mathcal A$ 의 원소마다 $\Sigma(W,S)$ 와 동형이고 다음 두 조건을 만족하는 것이다[^1]. $\mathcal A$ 의 원소를 아파트라 한다.

- 임의의 두 면은 어떤 아파트 하나에 함께 들어 있다.
- 두 아파트가 방 하나를 공유하면, 두 아파트 사이에 공통 부분을 점마다 고정하는 동형사상이 있다.

여기에 여분 차원이 $1$ 인 면마다 그 면을 포함하는 방이 셋 이상이라는 조건을 더하면 두꺼운(thick) 건물이라 한다. $W$ 가 유한이면 구면형(spherical), $W$ 가 아핀 [Weyl 군](weyl-groups.md)이면 아핀형(affine)이라 한다.

$\mathrm{GL}(n,K)$ 의 건물은 $K^n$ 의 $0$ 도 전체도 아닌 부분공간들의 깃발을 면으로 두고, 기저 하나에 맞는 깃발들을 아파트로 둔다. $n=3$ 이면 직관 절의 그래프다.

## Weyl 거리

두 방 $C,D$ 를 함께 담는 아파트에서 $C$ 를 $D$ 로 옮기는 $W$ 의 원소를 $\delta(C,D)$ 라 하고 **Weyl 거리(Weyl distance)** 라 한다. 두 번째 조건 때문에 이 원소는 아파트의 선택에 의존하지 않는다. 직관 절의 상대 위치 $6$ 가지가 $\delta$ 의 값이다.

# 성질

## BN 쌍과 강한 추이성

군 $G$ 의 부분군 $B,N$ 이 BN 쌍(BN-pair)을 이루면, 잉여류 $gP_J$ 를 면으로 두고 역포함관계로 엮은 복합체가 건물이다. 여기서 $P_J=BW_JB$ 는 포물 부분군이다. $G$ 는 이 건물에 강하게 추이적(strongly transitive)으로, 곧 아파트와 그 안의 방의 쌍 전체에 추이적으로 작용한다[^1]. 역으로 건물에 강하게 추이적으로 작용하는 군은 BN 쌍을 가진다.

Bruhat 분해는 $G$ 가 $w\in W$ 마다의 이중 잉여류 $BwB$ 들의 서로소 합집합이라는 진술이다. 이 건물에서는 기준 방 $B$ 에서 잰 Weyl 거리가 $w$ 인 방들의 모임이 $BwB/B$ 라는 뜻이다. [Chevalley 군](chevalley-groups.md)과 [대수군](algebraic-groups.md)의 유리점은 BN 쌍을 가진다.

## Solomon–Tits 정리

계수가 $r$ 인 두꺼운 구면형 건물은 $r-1$ 차원 구면 여러 개의 쐐기합(wedge sum)과 호모토피 동치이고, 구면의 개수는 한 방의 맞은편(opposite)에 있는 방의 개수다[^2]. 이것을 Solomon–Tits 정리(Solomon–Tits theorem)라 한다. 유한 Lie 형 군의 건물에서 그 개수는 $q^N$ 이고, 맨 위 호몰로지가 [Steinberg 표현](steinberg-representation.md)이다.

## 분류

계수가 $3$ 이상인 두꺼운 기약 구면형 건물은 Tits 가 분류했고, 단순 대수군이나 나눗셈환 위의 고전군 같은 대수적 자료에서 온다[^1]. 계수 $2$ 인 구면형 건물은 일반화 다각형(generalized polygon)이고, 자유 구성으로 대수군에서 오지 않는 것을 무한히 많이 만들 수 있다.

## Bruhat–Tits 나무

$p$ 진수체 $\mathbb Q_p$ 위의 $\mathrm{SL}(2,\mathbb Q_p)$ 의 아핀 건물은 나무다. 꼭짓점은 $\mathbb Q_p^2$ 안의 $\mathbb Z_p$ 격자를 스칼라배로 같게 본 류이고, $L\supsetneq L'\supsetneq pL$ 인 두 격자의 류를 간선으로 잇는다. 꼭짓점마다 이웃이 $p+1$ 개이고, 아파트는 양쪽으로 끝없는 직선 경로다.

아핀 건물은 [CAT(0) 공간](cat0-spaces.md)이므로, 유계 궤도를 갖는 군 작용은 고정점을 가진다. 이것을 써서 $\mathrm{SL}(2,\mathbb Q_p)$ 의 콤팩트 부분군이 꼭짓점의 안정자 둘 가운데 하나에 켤레로 들어간다는 것을 얻는다.

# 활용

- [고차원 Expander](high-dimensional-expanders.md). 국소체 위 $\mathrm{PGL}(d+1)$ 의 아핀 건물을 산술 부분군으로 나눈 몫에서 Ramanujan 복합체를 만든다.
- 정수 계수 군의 코호몰로지. $\mathrm{SL}(n,\mathbb Z)$ 의 유한 지수 부분군의 코호몰로지를 $\mathbb Q$ 위 구면형 건물의 Steinberg 가군으로 계산한다(Borel–Serre).
- 유한 단순군. 계수 $3$ 이상의 유한 BN 쌍을 가진 군의 분류가 유한 구면형 건물의 분류로 옮겨지고, [유한 단순군 분류](finite-simple-groups.md)의 Lie 형 군을 기하로 특징짓는다.

[^1]: J. Tits, *Buildings of Spherical Type and Finite BN-Pairs*, Lecture Notes in Mathematics 386, Springer, 1974.

[^2]: P. Abramenko, K. S. Brown, *Buildings: Theory and Applications*, Graduate Texts in Mathematics 248, Springer, 2008, 4장과 6장.

# 연관 문서

## 선수지식

- [Coxeter 군](coxeter-groups.md)
- [대수군](algebraic-groups.md)

## 더 알아보기

- [Bruhat–Tits 건물](bruhat-tits-buildings.md)

#group_theory #algebra #algebraic_topology #combinatorics
