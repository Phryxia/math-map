# 곡면의 분류

# 개요

**곡면의 분류(classification of surfaces)** 는 연결된 닫힌 곡면을 위상동형 유형으로 나눈 정리다. 도넛의 겉면과 손잡이가 하나 달린 컵의 겉면은 늘이고 구부려 서로 옮길 수 있지만, 공의 겉면은 어떻게 해도 도넛의 겉면이 되지 않는다. 곡면의 분류는 앞뒤의 구별 여부와 [Euler 지표](euler-characteristic.md) 두 가지로 모든 연결된 닫힌 곡면을 가른다.

# 직관

도넛의 겉면을 고리 방향으로 한 번, 관 방향으로 한 번 자르면 정사각형 한 장이 펼쳐진다. 거꾸로 정사각형의 마주 보는 두 변을 같은 방향으로 붙이면 원통이 되고, 원통의 두 끝 원을 다시 붙이면 도넛의 겉면이 된다. 정사각형의 둘레를 돌며 붙일 변에 같은 문자를 적으면 $a$, $b$, $a$ 를 거꾸로, $b$ 를 거꾸로 만나므로, 도넛의 겉면은 문자열 $aba^{-1}b^{-1}$ 하나로 적힌다.

어떤 곡면이든 삼각형으로 잘게 나눈 뒤 삼각형들을 변을 따라 이어 평면 위 다각형 한 장으로 펼칠 수 있다. 원래 곡면은 그 다각형의 변들을 짝지어 붙인 것이고, 어느 변을 어느 방향으로 붙였는지가 문자열 하나에 담긴다. 그러면 곡면을 가르는 문제가 문자열을 자르고 붙여 간단한 꼴로 고치는 문제가 된다.

한 문자의 두 변을 둘레에서 반대 방향으로 만나면 도넛처럼 손잡이(handle)가 생긴다. 두 변을 같은 방향으로 만나면, 예를 들어 문자열 $aa$ 이면, 그 자리에 [Möbius 띠](mobius-strip.md)가 생기고 곡면의 앞뒤가 이어진다. 이 자리를 교차모(crosscap)라 한다. 끝까지 고친 문자열은 손잡이만 늘어선 꼴과 교차모만 늘어선 꼴 두 가지뿐이다.

# 정의

## 닫힌 곡면

**곡면(surface)** 은 2 차원 위상 [다양체](manifolds.md), 곧 Hausdorff 이고 제2가산이며 각 점이 평면의 열린원판과 위상동형인 근방을 갖는 공간이다. **닫힌 곡면(closed surface)** 은 [콤팩트](compactness.md)이고 경계가 없는 곡면이다. 분류 정리에서는 [연결성](connectedness.md)도 가정하며, 연결이 아니면 성분별로 분류한다.

- 구 $S^2$ 와 도넛의 겉면인 토러스(torus) $T$ 는 닫힌 곡면이다.
- 열린원판은 콤팩트가 아니고, 닫힌원판은 경계원이 있으므로 둘 다 닫힌 곡면이 아니다.

## 연결합

두 곡면 $S$ 와 $T$ 의 **연결합(connected sum)** 은 각각에서 열린원판 하나씩을 제거하고 생긴 두 경계원을 붙여 만든 곡면이다.

$$
S \mathbin{\char35{}} T = \bigl( S \setminus D_S \bigr) \cup_{\partial} \bigl( T \setminus D_T \bigr)
$$

사영평면(projective plane)을 $P$ 로 쓰고 연결합을 다음과 같이 줄여 쓴다.

$$
gT = \underbrace{T \mathbin{\char35{}} \cdots \mathbin{\char35{}} T}\_{g}, \qquad kP = \underbrace{P \mathbin{\char35{}} \cdots \mathbin{\char35{}} P}\_{k}
$$

$gT$ 의 $g$ 를 **종수(genus)** 라 한다.

- $2T$ 는 손잡이가 둘인 컵의 겉면, 곧 구멍이 둘인 도넛의 겉면이다.
- $S^2\mathbin{\char35{}}T$ 는 $T$ 와 위상동형이다. 구에서 원판을 떼면 원판이 남고, 그것을 다시 붙이면 떼어 낸 원판을 메운 것이 된다.

## 다각형 표현과 단어

변의 개수가 짝수인 다각형의 변에 문자를 붙이되 각 문자가 정확히 두 번 나오게 하고 각 변에 방향을 준다. 다각형 둘레를 한 바퀴 돌며 읽은 문자열을 **단어(word)** 라 하고, 둘레와 반대 방향인 변은 지수 $-1$ 로 쓴다. 같은 문자의 두 변을 방향이 맞도록 동일시하면 닫힌 곡면이 나온다.

$$
\text{구} : a a^{-1}, \qquad \text{토러스} : a b a^{-1} b^{-1}, \qquad \text{사영평면} : a a, \qquad \text{Klein 병} : a b a b^{-1}
$$

$gT$ 와 $kP$ 의 단어를 **정규형(normal form)** 이라 한다.

$$
\prod_{i=1}^{g} a_i b_i a_i^{-1} b_i^{-1}, \qquad \prod_{i=1}^{k} c_i c_i
$$

$2T$ 의 정규형은 팔각형의 단어 $a_1b_1a_1^{-1}b_1^{-1}a_2b_2a_2^{-1}b_2^{-1}$ 이다.

## 가향성

닫힌 곡면이 Möbius 띠를 부분공간으로 포함하지 않으면 **가향(orientable)**, 포함하면 **비가향(non-orientable)** 이라 한다.

- 구와 토러스는 가향이다. 단어 $aa^{-1}$ 과 $aba^{-1}b^{-1}$ 에서 모든 문자가 한 번은 지수 $1$, 한 번은 지수 $-1$ 로 나온다.
- 사영평면과 Klein 병은 비가향이다. 단어 $aa$ 와 $abab^{-1}$ 에서 $a$ 가 두 번 모두 같은 방향으로 나오고, 그 두 변 사이의 띠가 Möbius 띠다.

## Euler 지표

삼각분할 또는 임의의 칸 분할(cell decomposition)의 꼭짓점, 변, 면 개수 $V,E,F$ 로 Euler 지표를 정한다.

$$
\chi = V - E + F
$$

단어로 주어진 다각형 표현에서는 면이 하나이고, 변의 개수를 $2n$ 이라 하면 붙인 뒤의 변은 $n$ 개다. $V$ 는 붙인 뒤 남는 꼭짓점의 개수, 곧 꼭짓점 동치류의 개수이고 $\chi=V-n+1$ 이다.

- 토러스 $aba^{-1}b^{-1}$ 은 정사각형의 네 꼭짓점이 모두 한 점으로 붙으므로 $\chi=1-2+1=0$ 이다.
- 구 $aa^{-1}$ 은 꼭짓점 둘이 따로 남아 $\chi=2-1+1=2$ 이고, 사영평면 $aa$ 는 두 꼭짓점이 붙어 $\chi=1-1+1=1$ 이다.

# 성질

## 분류 정리

모든 연결된 닫힌 곡면은 다음 중 정확히 하나와 위상동형이다.

$$
S^2, \qquad gT \thinspace\thinspace(g \ge 1), \qquad kP \thinspace\thinspace(k \ge 1)
$$

두 곡면이 위상동형일 필요충분조건은 가향성이 같고 Euler 지표가 같은 것이다.

$$
\chi(S^2) = 2, \qquad \chi(gT) = 2 - 2g, \qquad \chi(kP) = 2 - k
$$

가향 곡면의 Euler 지표는 항상 짝수이고 비가향 곡면은 짝수와 홀수를 모두 취하므로, 가향성 없이 Euler 지표만으로는 가를 수 없다. 이 정리는 Möbius 와 von Dyck 의 작업에서 시작해 Radó 의 삼각분할 정리(Radó's theorem, 1925)로 엄밀해졌다.

## 연결합의 성질

연결합은 원판의 선택과 붙이는 방식에 관계없이 위상동형 유형이 정해진다. 연결합은 교환적이고 결합적이며 구가 항등원이므로, 닫힌 곡면의 위상동형류는 연결합에 대해 가환 모노이드를 이룬다. Euler 지표는 다음을 만족한다.

$$
\chi(S \mathbin{\char35{}} T) = \chi(S) + \chi(T) - 2
$$

원판 두 개를 떼면 면이 둘 줄고, 붙인 경계원은 꼭짓점과 변의 수가 같아 $V-E$ 에 기여하지 않는다.

## 증명의 요지: 존재

1. Radó 의 정리로 모든 닫힌 곡면은 삼각분할을 가진다. 증명에서 유일하게 조합적이지 않은 단계이며 곡면이 콤팩트이고 제2가산이라는 사실을 쓴다.
2. 삼각형들을 변을 따라 이어 붙여 평면 다각형 한 장으로 만들고, 남은 변 짝짓기로 단어를 얻는다.
3. 단어 안의 $x x^{-1}$ 을 잘라낸다. 단어 길이가 $2$ 가 되면 구 또는 사영평면이므로 끝낸다.
4. 꼭짓점 동치류가 둘 이상이면 자르고 붙이기로 한 동치류의 크기를 줄여 모든 꼭짓점을 한 류로 만든다.
5. 같은 방향으로 두 번 나오는 문자 쌍을 자르고 붙여 $cc$ 꼴로 이웃하게 놓는다.
6. 두 반대 방향 쌍이 $a,\thinspace b,\thinspace a^{-1},\thinspace b^{-1}$ 꼴로 얽히면 두 번의 자르고 붙이기로 교환자 꼴 $aba^{-1}b^{-1}$ 로 모은다.
7. $cc$ 와 $aba^{-1}b^{-1}$ 이 함께 있으면 Dyck 정리(Dyck's theorem)로 손잡이를 교차모 두 개로 바꾼다.

$$
T \mathbin{\char35{}} P \cong P \mathbin{\char35{}} P \mathbin{\char35{}} P
$$

각 단계가 단어의 길이를 늘리지 않고 정돈되지 않은 부분을 줄이므로 절차가 끝나고, 결과가 두 정규형 중 하나다. 7 단계에 따라 비가향 곡면에서는 손잡이의 수가 교차모의 수로 바뀌어 따로 세어지지 않는다.

## 증명의 요지: 구별

- 가향성은 Möbius 띠를 포함하는지로 정의되므로 위상 불변량이다.
- Euler 지표는 [단체 호몰로지](homology.md)의 Betti 수 교대합이므로 삼각분할 선택과 무관하다.
- 가향 곡면끼리는 $2-2g$ 가 $g$ 를, 비가향끼리는 $2-k$ 가 $k$ 를 결정한다.

가향성은 호몰로지로도 판정된다. 2 차 호몰로지 군이 정수 계수로 무한순환군이면 가향, 자명군이면 비가향이다.

## 기본군

다각형 표현은 꼭짓점 하나에 변 $n$ 개가 붙은 1 차원 복합체에 2 차원 칸 하나를 붙인 꼴이다. [Seifert–van Kampen 정리](seifert-van-kampen.md)로 [기본군](fundamental-group.md)의 생성원은 변이고 관계식은 둘레 단어 하나다.

$$
\pi_1(gT) = \bigl\langle a_1, b_1, \dots, a_g, b_g \thickspace\bigm\vert\thickspace \textstyle\prod_{i=1}^{g} [a_i, b_i] = 1 \bigr\rangle
$$

$$
\pi_1(kP) = \bigl\langle c_1, \dots, c_k \thickspace\bigm\vert\thickspace c_1^2 c_2^2 \cdots c_k^2 = 1 \bigr\rangle
$$

구의 기본군은 자명하고, 토러스는 $\mathbb Z^2$ , 사영평면은 위수 2 의 순환군이다. 아벨화하면 1 차 호몰로지가 나온다.

$$
H_1(gT) \cong \mathbb{Z}^{2g}, \qquad H_1(kP) \cong \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2\mathbb{Z}
$$

비가향 곡면의 $H_1$ 에서는 $c_1+\cdots+c_k$ 가 위수 2 인 꼬임 원소다. 1 차 호몰로지만으로도 닫힌 곡면이 구별된다. 구와 사영평면이 아닌 닫힌 곡면은 모두 비구면(aspherical) 공간이다.

## 예: Klein 병

Klein 병 $K$ 는 단어 $abab^{-1}$ 로 주어지는 비가향 닫힌 곡면이다.

- Euler 지표가 $0$ 이고 비가향이므로 $K$ 는 사영평면 두 개의 연결합이다. 단어 $abab^{-1}$ 과 $aabb$ 가 같은 곡면을 준다.
- 기본군은 [반직접곱](semidirect-products.md)으로 쓰인다.

$$
\pi_1(K) = \langle a, b \mid a b a b^{-1} = 1 \rangle \cong \mathbb{Z} \rtimes \mathbb{Z}
$$

- $K$ 는 3 차원 Euclid 공간에 매장되지 않는다. 닫힌 비가향 곡면은 모두 그렇고, 4 차원에는 매장된다.
- 토러스가 $K$ 의 2 겹 [덮개공간](covering-spaces.md)이다. 덮개 차수만큼 Euler 지표가 곱해지는데 두 곡면 모두 $0$ 이라 모순이 없다.

## 경계가 있는 곡면

경계원 $b$ 개를 가진 콤팩트 곡면도 같은 방식으로 분류된다. 닫힌 곡면에서 원판 $b$ 개를 떼어낸 것과 위상동형이고 Euler 지표는 다음과 같다.

$$
\chi = 2 - 2g - b \quad (\text{가향}), \qquad \chi = 2 - k - b \quad (\text{비가향})
$$

원판, 원환 영역(annulus), Möbius 띠가 각각 $(g,b)=(0,1)$ , $(g,b)=(0,2)$ , $(k,b)=(1,1)$ 이다.

# 활용

## 단어로부터의 곡면 결정

다각형 단어가 주어지면 꼭짓점 동치류를 [서로소 집합 자료구조](union-find.md)로 세어 Euler 지표를 얻고, 문자의 방향 패턴으로 가향성을 판정한다. 둘이 완전 불변량이므로 곡면이 결정된다.

## 기하학과의 연결

[Gauss–Bonnet 정리](gauss-bonnet.md)에 따라 닫힌 곡면 위의 임의의 [Riemann 계량](riemannian-metrics.md)에 대해 Gauss [곡률](curvature.md)의 적분이 위상만으로 결정된다.

$$
\int_S K \thinspace dA = 2\pi \chi(S)
$$

따라서 구에는 평평한 계량이 없고 토러스에는 곡률이 어디서나 양인 계량이 없다. 균일화 정리(uniformization theorem)로 모든 닫힌 곡면은 곡률이 상수인 계량을 가진다. Euler 지표가 양이면 구면 기하, $0$ 이면 Euclid 기하, 음이면 쌍곡 기하이고, 종수 2 이상인 가향 곡면은 [쌍곡 평면](hyperbolic-plane.md)의 몫으로 실현된다.

## 그래프 이론과 조합론

- 연결 [그래프](graphs.md)를 종수 $g$ 인 가향 곡면에 면이 모두 원판이 되게 매장하면 $V-E+F=2-2g$ 다. [평면 그래프](planar-graphs.md)가 $g=0$ 인 경우다.
- 이 공식으로 Heawood 가 Euler 지표 $\chi\le1$ 인 곡면의 채색수 상한 $\lfloor(7+\sqrt{49-24\chi})/2\rfloor$ 을 얻었다. 사영평면은 6 색, 토러스는 7 색이다. 이 상한은 Klein 병(6 색)을 빼고 모두 정확하다(Franklin, Ringel–Youngs). 구에서는 같은 식이 4 를 주지만 Heawood 의 논증이 적용되지 않아 [4색 정리](four-color-theorem.md)가 따로 필요하다.
- 그래프를 매장할 수 있는 가향 곡면의 최소 종수를 [그래프의 종수](graph-genus.md)라 한다.

## 고차원

- 3 차원: Perelman 이 Thurston 의 [기하화 정리](geometrization.md)를 증명해 닫힌 3 다양체를 기하 구조로 가르는 기준이 갖추어졌고, 목록은 곡면보다 훨씬 복잡하다.
- 4 차원 이상: 모든 유한 표시군은 닫힌 4 차원 다양체의 기본군으로 실현되고, 유한 표시군의 동형 판정은 [계산 가능성](computability.md)의 의미에서 결정 불가능하다. 따라서 닫힌 4 차원 다양체를 위상동형 유형으로 가르는 알고리즘은 존재하지 않는다(Markov).

# 연관 문서

## 선수지식

- [Euler 지표](euler-characteristic.md)
- [Möbius 띠](mobius-strip.md)
- [콤팩트성](compactness.md)

## 더 알아보기

- [Riemann 곡면](riemann-surfaces.md)
- [사상류군](mapping-class-group.md)
- [Teichmüller 공간](teichmuller-space.md)
- [그래프의 종수](graph-genus.md)
- [Seifert 곡면](seifert-surfaces.md)

#topology #differential_geometry #graph_theory #theorem
