# Eberlein 다항식

# 개요

**Eberlein 다항식(Eberlein polynomial)** 은 $n$ 원소 집합의 $k$ 원소 부분집합들을 "공통 원소가 몇 개인가" 로 나눈 관계마다, 그 관계를 나타내는 행렬의 고윳값을 한 식으로 적은 다항식이다. 다섯 사람 가운데 두 사람씩 뽑은 열 쌍에서, 한 사람이 겹치는 쌍을 이은 그래프와 겹치지 않는 쌍을 이은 [Petersen 그래프](petersen-graph.md)는 서로 다른 그래프인데 고윳값이 같은 고유공간에서 나온다. Eberlein 다항식은 두 그래프의 고윳값을 고유공간의 번호 하나의 식으로 함께 준다.

# 직관

다섯 사람 $1,\dots,5$ 에서 두 사람을 뽑는 방법은 열 가지다. 두 쌍의 관계는 같은 쌍, 한 사람이 겹치는 쌍, 겹치지 않는 쌍의 셋이고, 둘째와 셋째 관계로 이은 그래프의 인접행렬을 $A_1$, $A_2$ 라 하자. $A_1$ 은 [Johnson 그래프](johnson-graphs.md) $J(5,2)$ 이고 고윳값이 $6$, $1$, $-2$ 다.

세 관계가 모든 쌍을 나누므로 $I+A_1+A_2$ 는 성분이 모두 $1$ 인 행렬이다. 이 행렬은 상수 벡터에서 $10$ 이고 상수 벡터에 직교하는 벡터에서 $0$ 이다. 그래서 $A_2$ 의 고윳값은 상수 벡터에서 $10-1-6=3$, 나머지 두 고유공간에서 $-1-1=-2$ 와 $-1+2=1$ 이다.

$A_1$ 의 한 고유공간에서 $A_2$ 의 고윳값은 $A_1$ 의 고윳값 $\theta$ 만으로 정해진다. $J(5,2)$ 에서 이웃한 두 쌍의 공통 이웃은 $3$ 개, 이웃하지 않은 두 쌍의 공통 이웃은 $4$ 개이므로 $A_1^2=6I+3A_1+4A_2$ 이다. 이 식을 $A_2$ 에 대해 풀면 다음 식이 나온다.

$$
A_2=\frac14\left(A_1^2-3A_1-6I\right)
$$

$\theta=6,1,-2$ 를 넣으면 $3,-2,1$ 이다. 관계마다 고윳값을 고유공간의 번호 하나의 식으로 한꺼번에 적은 것이 Eberlein 다항식이다.

# 정의

음이 아닌 정수 $n\ge 2k$ 와 $0\le j\le k$ 에 대해 다음 다항식을 **Eberlein 다항식** 이라 한다[^1].

$$
E_j(x)=\sum_{h=0}^{j}(-1)^h\binom{x}{h}\binom{k-x}{j-h}\binom{n-k-x}{j-h}
$$

$\lbrack n\rbrack$ 의 $k$ 원소 부분집합 전체에서 $\vert A\cap B\vert=k-j$ 인 쌍을 $1$ 로 둔 행렬을 $A_j$ 라 하자. 관계 $A_0,\dots,A_k$ 는 [연관 체계](association-schemes.md)를 이루고, 이것을 Johnson 체계(Johnson scheme) $J(n,k)$ 라 한다. $A_j$ 가 $i$ 번째 고유공간에서 갖는 고윳값이 $E_j(i)$ 이고, 그 고유공간의 차원은 $\binom ni-\binom n{i-1}$ 이다.

직관 절은 $n=5$, $k=2$ 다. $E_1(i)=(2-i)(3-i)-i$ 는 $i=0,1,2$ 에서 $6,1,-2$ 이고, $E_2(i)$ 는 $3,-2,1$ 이다. $E_2(1)$ 은 $h=0$ 항이 $\binom12\binom22=0$, $h=1$ 항이 $-\binom11\binom11\binom21=-2$ 라서 $-2$ 다.

# 성질

## 값과 차수

$E_0=1$ 이고 $E_j(0)=\binom kj\binom{n-k}j$ 는 한 부분집합과 관계 $j$ 에 있는 부분집합의 수다.

$j=1$ 이면 다음 식이 나온다.

$$
E_1(x)=(k-x)(n-k-x)-x=k(n-k)-x(n+1-x)
$$

Johnson 체계는 거리 정칙 그래프 $J(n,k)$ 의 거리로 나눈 체계이므로 $A_j$ 가 $A_1$ 의 $j$ 차 다항식이다. 그래서 $E_j(x)$ 는 $x(n+1-x)$ 의 $j$ 차 다항식이다.

$j=k$ 이면 합에서 $h=x$ 항만 남아 다음 식이 나온다.

$$
E_k(x)=(-1)^x\binom{n-k-x}{k-x}
$$

이 값이 서로 만나지 않는 부분집합을 이은 [Kneser 그래프](kneser-graphs.md) $K(n,k)$ 의 고윳값이다.

## 직교 관계

$m_i=\binom ni-\binom n{i-1}$, $v_j=\binom kj\binom{n-k}j$ 라 하면 다음 식이 성립한다.

$$
\sum_{i=0}^{k}m_iE_j(i)E_l(i)=\binom nk v_j\thinspace\delta_{jl}
$$

$A_jA_l$ 의 대각합을 두 방법으로 센다. 고유공간으로 나누어 세면 왼쪽이다. $A_jA_l$ 의 대각 성분은 $j=l$ 일 때 $v_j$, 아니면 $0$ 이다. $J(4,2)$ 에서 $m=(1,3,2)$, $E_1=(4,0,-2)$, $E_2=(1,-1,1)$ 이고, $E_1$ 끼리는 $16+0+8=24=6\cdot 4$, $E_1$ 과 $E_2$ 는 $4+0-4=0$ 이다.

## Hahn 다항식과 견주기

연관 체계의 둘째 고윳값 행렬 $Q$ 의 성분은 [Hahn 다항식](hahn-polynomials.md)의 값이다. 두 고윳값 행렬 사이에 $m_iP_{ij}=v_jQ_{ji}$ 가 성립하므로 Eberlein 다항식의 값에서 Hahn 다항식의 값이 나온다[^1].

# 활용

- [Erdős–Ko–Rado 정리](erdos-ko-rado.md). $K(n,k)$ 의 가장 작은 고윳값은 $E_k(1)=-\binom{n-k-1}{k-1}$ 이고, [Hoffman 비율 한계](hoffman-ratio-bound.md)에 넣으면 독립수의 상한 $\binom{n-1}{k-1}$ 이 나온다.
- 정무게 부호. 무게가 $k$ 인 이진 문자열의 부호는 Johnson 체계의 부분집합이고, [Delsarte 선형계획 상한](delsarte-lp-bound.md)의 제약을 $E_j$ 로 적는다.
- 설계. 블록족 $Y$ 의 내부 분포를 $a$ 라 하면, $Y$ 가 $t$-설계인 것은 $1\le j\le t$ 에서 $aQ$ 의 $j$ 번째 성분이 $0$ 인 것과 동치다[^1].

[^1]: P. Delsarte, "An algebraic approach to the association schemes of coding theory", Philips Research Reports Supplements 10 (1973).

# 연관 문서

## 선수지식

- [Johnson 그래프](johnson-graphs.md)
- [연관 체계](association-schemes.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #graph_theory #linear_algebra
