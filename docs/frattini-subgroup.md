# Frattini 부분군

# 개요

**Frattini 부분군(Frattini subgroup)** 은 군을 생성하는 원소 목록에서 언제나 빼도 되는 원소들의 모임이다. 정사각형의 대칭 여덟 개는 $90^\circ$ 회전 $r$ 과 반사 $f$ 로 생성되고, 여기에 $180^\circ$ 회전 $r^2$ 을 더해도 빼도 생성되는 군은 같다. 생성원을 최소 몇 개 골라야 하는지 물으면 이런 원소를 먼저 걸러 내야 한다.

Frattini 부분군으로 나눈 몫에서는 생성원을 고르는 일이 벡터 공간의 기저를 고르는 일이 되어, 최소 생성원 수가 차원으로 계산된다.

# 직관

정사각형의 대칭군 $D_4$ 의 원소는 회전 $1,r,r^2,r^3$ 과 반사 $f,rf,r^2f,r^3f$ 다. $D_4$ 보다 작으면서 더 큰 진부분군이 없는 부분군은 셋이다. 회전 넷으로 된 $\lbrace 1,r,r^2,r^3\rbrace$, 그리고 $\lbrace 1,r^2,f,r^2f\rbrace$ 와 $\lbrace 1,r^2,rf,r^3f\rbrace$ 다. 세 부분군에 모두 들어 있는 원소는 $1$ 과 $r^2$ 뿐이다.

원소 몇 개 $S$ 가 $D_4$ 를 생성하지 못하면 $S$ 가 생성하는 부분군은 위의 셋 가운데 하나에 들어간다. $r^2$ 은 그 셋 모두에 있으므로 $S$ 에 $r^2$ 을 더해도 같은 부분군 안에 머물고, 여전히 $D_4$ 를 생성하지 못한다. 그래서 $r^2$ 은 어떤 생성 목록에서도 빼도 된다.

$\lbrace 1,r^2\rbrace$ 로 나눈 몫 $D_4/\lbrace 1,r^2\rbrace$ 는 원소가 넷이고 모든 원소의 제곱이 항등원이다. 이 몫은 $\mathbb F_2$ 위의 $2$ 차원 벡터 공간이고 $r$ 과 $f$ 의 상이 기저다. 원소 하나로는 평면을 펼칠 수 없으므로 $D_4$ 의 생성원은 최소 둘이다.

# 정의

## Frattini 부분군

군 $G$ 의 진부분군 $M$ 이 $M\lt H\lt G$ 인 부분군 $H$ 를 갖지 않으면 $M$ 을 **극대 부분군(maximal subgroup)** 이라 한다. 극대 부분군 전체의 교집합을 다음과 같이 쓰고 $G$ 의 **Frattini 부분군** 이라 한다. 극대 부분군이 없으면 $\Phi(G)=G$ 로 둔다.

$$
\Phi(G)=\bigcap_{M\thinspace\text{극대}}M
$$

직관 절에서 $\Phi(D_4)=\lbrace 1,r^2\rbrace$ 다. 덧셈군 $\mathbb Z$ 의 극대 부분군은 소수 $p$ 에 대한 $p\mathbb Z$ 이므로 $\Phi(\mathbb Z)=0$ 이다. 덧셈군 $\mathbb Q$ 에는 극대 부분군이 없어서 $\Phi(\mathbb Q)=\mathbb Q$ 다.

## 비생성원

$g\in G$ 가 다음을 만족하면 **비생성원(non-generator)** 이라 한다. 부분집합 $S$ 와 $g$ 가 함께 $G$ 를 생성할 때마다 $S$ 만으로도 $G$ 를 생성한다. 직관 절의 $r^2$ 이 비생성원이다.

# 성질

## 비생성원의 모임

유한군에서 $\Phi(G)$ 는 비생성원 전체의 집합이다.

$g\in\Phi(G)$ 이고 $\langle S\rangle\ne G$ 이면 $\langle S\rangle$ 를 포함하는 극대 부분군 $M$ 이 있고 $g\in M$ 이므로 $\langle S,g\rangle\le M$ 이다. 거꾸로 $g$ 가 어떤 극대 부분군 $M$ 밖에 있으면 $S=M$ 으로 두어 $\langle M,g\rangle=G$ 이지만 $\langle M\rangle=M$ 이므로 $g$ 는 비생성원이 아니다.

## 정규성

$G$ 의 자기동형사상은 극대 부분군을 극대 부분군으로 보내므로 $\Phi(G)$ 를 자기 자신으로 보낸다. 특히 켤레 사상에 대해 닫혀 있으므로 $\Phi(G)$ 는 정규부분군이다.

## 멱영성

유한군 $G$ 의 $\Phi(G)$ 는 [가해군](solvable-groups.md) 문서에서 정의한 멱영군이다. 이것이 Frattini 의 정리다.

$P$ 를 $\Phi(G)$ 의 Sylow 부분군이라 한다. [정규화군](normalizer.md) 문서의 Frattini 논법(Frattini argument)으로 $G=\Phi(G)\thinspace N_G(P)$ 이다. $\Phi(G)$ 의 원소는 비생성원이므로 $G=N_G(P)$ 이고 $P$ 는 $G$ 에서 정규다. [Sylow 정리](sylow-theorems.md)에 따라 Sylow 부분군이 모두 정규인 유한군은 그 Sylow 부분군들의 직곱이고, 소수 거듭제곱 위수의 군은 멱영이므로 $\Phi(G)$ 는 멱영이다.

## Burnside 기저 정리

$p$ 가 소수이고 $G$ 가 위수 $p^n$ 인 군이면 다음이 성립한다. 이것이 **Burnside 기저 정리(Burnside basis theorem)** 다.

- $\Phi(G)$ 는 $p$ 제곱 원소와 교환자가 생성하는 부분군 $G^p\lbrack G,G\rbrack$ 다.
- $G/\Phi(G)$ 는 $\mathbb F_p$ 위의 벡터 공간이고, 그 차원을 $d$ 라 한다.
- $S\subseteq G$ 가 $G$ 를 생성하는 것은 $S$ 의 상이 $G/\Phi(G)$ 를 펼치는 것과 동치다. 따라서 극소 생성 집합은 모두 원소가 $d$ 개다.

직관 절에서 $p=2$ 이고 $G^2\lbrack G,G\rbrack=\lbrace 1,r^2\rbrace$ 이며 $d=2$ 다. $\lbrace r,f\rbrace$ 와 $\lbrace rf,f\rbrace$ 는 생성 집합이고, $\lbrace r,r^3\rbrace$ 은 상이 같은 직선에 있어 회전만 생성한다.

# 활용

## 멱영 판정

유한군 $G$ 가 멱영인 것은 교환자 부분군 $\lbrack G,G\rbrack$ 가 $\Phi(G)$ 에 들어 있는 것과 동치이고, 극대 부분군이 모두 정규인 것과도 동치다. $S_3$ 의 극대 부분군 $\lbrace 1,(12)\rbrace$ 는 정규가 아니므로 $S_3$ 은 멱영이 아니다.

## Galois 군의 생성원 수

Burnside 기저 정리는 사유한 $p$ 군(pro-p group)에서도 성립한다. 체의 최대 $p$ 확대의 Galois 군 $G$ 에서 최소 생성원 수는 $G/\Phi(G)$ 의 차원이고, 이것은 [Galois 코호몰로지](galois-cohomology.md)의 $H^1(G,\mathbb F_p)$ 의 차원과 같다.[^1]

[^1]: J. Neukirch, A. Schmidt, K. Wingberg, *Cohomology of Number Fields*, 2nd ed., Grundlehren der mathematischen Wissenschaften 323, Springer, 2008, Chapter III §9.

# 연관 문서

## 선수지식

- [가해군](solvable-groups.md)
- [Sylow 정리](sylow-theorems.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra
