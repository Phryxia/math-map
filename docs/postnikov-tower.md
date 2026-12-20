# Postnikov 탑

# 개요

**Postnikov 탑(Postnikov tower)** 은 공간을 [호모토피군](homotopy-groups.md) 하나씩 쌓아 올려 복원하는 방법이다. 구면 $S^2$ 는 2차와 3차 호모토피군이 모두 $\mathbb Z$ 이지만, 이 두 군을 각각 한 차수에만 갖는 두 공간의 곱과는 4차 [코호몰로지](cohomology.md)가 달라 같은 공간이 아니다. Postnikov 탑은 호모토피군을 차수 순으로 하나씩 붙이면서 붙일 때마다 코호몰로지류 하나를 기록하고, 이 기록으로 두 공간을 구별한다.

# 직관

$S^2$ 의 호모토피군은 $\pi_2=\mathbb Z$ 이고 $\pi_3=\mathbb Z$ 이며, 뒤쪽 것은 Hopf 사상(Hopf map)이 생성한다. 이 두 군만 아는 상태에서 $S^2$ 의 3차 이하 호모토피 자료를 복원하려고 한다.

$n$ 차 호모토피군만 $G$ 이고 나머지가 모두 $0$ 인 공간을 $K(G,n)$ 으로 쓰고 [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md)이라 부른다. 가장 단순한 후보는 곱 $K(\mathbb Z,2)\times K(\mathbb Z,3)$ 으로, $\pi_2$ 와 $\pi_3$ 이 $S^2$ 와 같고 그보다 높은 호모토피군은 없다. 두 공간이 같은지 보려면 코호몰로지를 비교한다.

$K(\mathbb Z,2)=\mathbb{CP}^{\infty}$ 의 정수 코호몰로지는 $H^2$ 의 생성원 $\iota$ 하나가 생성하는 [다항식환](polynomial-rings.md)이다. 그래서 $H^4$ 는 $\iota^2$ 으로 생성되는 $\mathbb Z$ 이고, 곱 공간에서도 이 $\iota^2$ 은 $0$ 이 아니다.

$S^2$ 에서 4차 이상 호모토피군을 없애려면 차원이 5 이상인 세포만 붙이면 된다. 그런 세포는 $H^4$ 를 바꾸지 않으므로 이렇게 만든 공간의 $H^4$ 는 $H^4(S^2)=0$ 이다. 두 후보의 $H^4$ 가 다르니 $S^2$ 의 3차 자료는 곱이 아니다.

곱과 어긋나는 정도는 $H^4(K(\mathbb Z,2);\mathbb Z)$ 의 원소 하나로 적힌다. $S^2$ 에서는 그 원소가 $\iota^2$ 이다. 호모토피군을 차수 순으로 하나씩 붙여 올리되 붙일 때마다 이런 코호몰로지류를 하나 기록하면 공간이 복원된다.

# 정의

## 탑

$X$ 는 연결 [CW 복합체](cw-complexes.md)(CW complex, closure-finite weak topology)다. $X$ 의 **Postnikov 탑** 은 다음 공간과 사상의 열이다.

$$
\dots\longrightarrow X_n\longrightarrow X_{n-1}\longrightarrow\dots\longrightarrow X_1
$$

여기에 사상 $X\to X_n$ 이 함께 주어지고 다음 둘을 만족한다.

- $i\le n$ 에서 $\pi_i(X)\to\pi_i(X_n)$ 이 동형이다.
- $i\gt n$ 에서 $\pi_i(X_n)=0$ 이다.

$X_n$ 을 $X$ 의 **$n$ 유형($n$-type)** 이라 한다. $S^2$ 에서 $X_1$ 은 한 점이고 $X_2=K(\mathbb Z,2)=\mathbb{CP}^\infty$ 이며, $X_3$ 은 $\pi_2=\pi_3=\mathbb Z$ 이고 나머지가 $0$ 인 공간이다.

## k-불변량

각 단계 $X_n\to X_{n-1}$ 은 올이 $K(\pi_n(X),n)$ 인 올다발이고, 다음 사상으로 경로 올화(path fibration)를 끌어와 얻는다.

$$
k_n\colon X_{n-1}\longrightarrow K(\pi_n(X),n+1)
$$

Eilenberg–MacLane 공간의 표현가능성 정리(representability)로 이 사상은 코호몰로지류 하나와 같고, 그 류를 $n$ 번째 **$k$-불변량($k$-invariant)** 이라 한다.

$$
k_n\in H^{n+1}(X_{n-1};\pi_n(X))
$$

직관 절의 계산은 $S^2$ 에서 $k_3=\iota^2\in H^4(\mathbb{CP}^\infty;\mathbb Z)$ 라는 것이다. $\pi_1(X)$ 가 $\pi_n(X)$ 에 자명하게 작용하지 않으면 계수를 국소계(local system)로 바꾼다.

# 성질

## 존재와 유일성

연결 CW 복합체마다 Postnikov 탑이 있고, [호모토피 동치](homotopy-equivalence.md)를 무시하면 유일하다.[^1]

증명의 요지는 다음이다. $X_n$ 은 $X$ 에 차원 $n+2$ 이상인 세포를 붙여 만든다. 차원 $n+2$ 이상인 세포를 붙여도 $i\le n$ 인 $\pi_i$ 는 변하지 않는다. 한편 $\pi_i$ 의 생성원마다 $(i+1)$ 세포를 붙이면 그 생성원이 사라진다.

$i\gt n$ 인 모든 $i$ 에 대해 이를 되풀이하면 조건 둘을 만족하는 공간이 나온다. 유일성은 [장애 이론](obstruction-theory.md)의 확장 정리에서 나온다. 두 탑 사이의 사상을 낮은 단계부터 만들 때 장애가 $\pi_i(X_n)=0$ 인 차수에 놓인다.

## 수렴

$X$ 가 연결 CW 복합체이면 $X\to\lim_n X_n$ 이 약호모토피 동치다. $\pi_i$ 는 $n\ge i$ 인 단계에서 더 바뀌지 않으므로 극한의 $\pi_i$ 가 $\pi_i(X)$ 와 같다. 그러므로 탑 전체와 $X$ 는 같은 호모토피 자료를 담는다.

## 분해된 탑

$k$-불변량이 모두 $0$ 이면 각 단계의 올다발이 곱이 되고 $X_n$ 이 Eilenberg–MacLane 공간들의 곱과 호모토피 동치다.

$$
X_n\simeq\prod_{i\le n}K(\pi_i(X),i)
$$

$S^2$ 에서는 $k_3=\iota^2\ne 0$ 이고, 직관 절의 계산으로 $S^2$ 의 3 유형은 $K(\mathbb Z,2)\times K(\mathbb Z,3)$ 과 호모토피 동치가 아니다.

## 2 유형의 분류

$\pi_1=G$ 이고 $\pi_2=A$ 이며 나머지가 $0$ 인 공간은 다음 세 자료로 분류된다.

- 군 $G$
- $G$ 가 작용하는 아벨군 $A$
- 류 $k\in H^3(G;A)$

이런 공간의 탑은 $X_2\to X_1$ 한 단계뿐이라 $k$-불변량 $k_2\in H^3(X_1;A)$ 하나가 공간을 정한다. $X_1=K(G,1)$ 이므로 이 코호몰로지는 군 코호몰로지 $H^3(G;A)$ 와 같다.

# 활용

- 호모토피군 계산. 구면의 호모토피군을 탑을 한 단계씩 올라가며 계산한다. 각 단계에서 올다발의 [스펙트럼 수열](spectral-sequences.md)을 쓰고, $k$-불변량이 미분을 정한다.
- 사상의 올림. $X$ 에서 $Y$ 로 가는 사상을 찾을 때 $Y$ 의 탑을 타고 올라간다. $Y_{n-1}$ 까지 올린 사상을 $Y_n$ 으로 올리는 장애가 $k$-불변량을 끌어온 $H^{n+1}(X;\pi_n(Y))$ 의 원소다.
- [군 코호몰로지](group-cohomology.md). 2 유형 분류의 $H^3(G;A)$ 는 교차 가군(crossed module) 확장을 분류하는 군 코호몰로지이고, 2 유형의 $k$-불변량은 그 확장류다.
- 유리 호모토피론(rational homotopy theory). 단순연결 공간의 호모토피군을 유리수로 텐서하면 탑은 Sullivan 최소 모형(Sullivan minimal model)의 생성원을 차수 순으로 더하는 것과 같고, $k$-불변량은 그 모형의 미분에 대응한다.

[^1]: Hatcher, *Algebraic Topology*, 4.3 절.

# 연관 문서

## 선수지식

- [장애 이론](obstruction-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebraic_topology #topology
