# MV 순환

# 개요

**MV 순환(Mirković–Vilonen cycle)** 은 아핀 Grassmann 다양체에서 반무한 궤도와 $G(\mathcal O)$ 궤도의 교집합의 기약 성분이고, 쌍대군 표현의 무게 공간의 기저를 준다. [Weyl 지표 공식](weyl-character-formula.md)은 표현의 무게 중복도를 부호가 엇갈리는 합으로 주므로, 그 값이 음이 아니라는 것도 공식에서 보이지 않는다. MV 순환은 무게 $\mu$ 의 중복도를 무게 $\mu$ 인 순환의 개수로 바꾸어, 교대합 대신 집합의 크기로 센다.

# 직관

쌍대군 $\widehat G$ 의 기약표현 $V_\lambda$ 에서 무게 $\mu$ 의 중복도 $\dim V_\lambda(\mu)$ 를 Kostant 중복도 공식(Kostant multiplicity formula)으로 센다.

$$
m_\lambda(\mu)=\sum_{w\in W}(-1)^{\ell(w)}\thinspace\mathcal P\bigl(w(\lambda+\rho)-(\mu+\rho)\bigr)
$$

$\mathcal P$ 는 Kostant 분할 함수(Kostant partition function)로, 주어진 무게를 양근의 비음정수 합으로 쓰는 방법의 수다. 항의 개수가 Weyl 군의 크기 $\vert W\vert$ 이고 부호가 엇갈린다. $A_2$ 에서 여섯 항이고 $A_n$ 에서 $(n+1)!$ 항이다.

$w=1$ 항 $\mathcal P(\lambda-\mu)$ 하나만으로도 답보다 작지 않고, 나머지 항들이 그 초과분을 뺀다. $A_2$ 에서 $\lambda=\rho$, $\mu=0$ 이면 $\mathcal P(2\rho)=3$ 이고 답은 $2$ 다. 값이 음이 아니라는 것은 이 공식에서 읽히지 않는다.

교대합에 상쇄가 있으면 세는 대상이 답보다 큰 것이다. 답과 크기가 같은 집합을 세면 상쇄가 없다. 대각표(tableau)나 [Littelmann 경로](littelmann-path-model.md)도 같은 수를 세지만, 손으로 만든 규칙이라 왜 맞는지를 따로 증명해야 한다.

[기하학적 Satake 대응](geometric-satake.md)은 아핀 Grassmann 다양체 위의 퍼버스 층의 [범주](category.md)가 $\widehat G$ 의 표현 범주와 동치임을 준다. 그래서 무게 공간에 해당하는 것을 [층](sheaves.md) 쪽에서 찾으면, 그 기하적 대상들의 개수가 상쇄 없이 중복도를 센다. 그 대상이 MV 순환이다.

# 정의

## 아핀 Grassmann 다양체와 Borel

$G$ 를 복소 환원군, $F=\mathbb C((t))$ 와 $\mathcal O=\mathbb C[[t]]$ 로 두고 아핀 Grassmann 다양체를 다음으로 둔다.

$$
\mathrm{Gr_G}=G(F)/G(\mathcal O)
$$

$T\subset B=TN$ 을 극대 토러스와 Borel 이라 하자. 여무게 $\mu\in X_\ast(T)$ 에 대해 $t^\mu\in\mathrm{Gr_G}$ 를 대응하는 점이라 하고 두 종류의 궤도를 둔다.

$$
\mathrm{Gr}^\lambda=G(\mathcal O)\cdot t^\lambda
$$

$$
S_\mu=N(F)\cdot t^\mu
$$

앞의 것은 지배적인 $\lambda$ 에 대해 두고, 유한차원이며 그 닫힘이 사영다양체다. 뒤의 것을 **반무한 궤도(semi-infinite orbit)** 라 한다.

## MV 순환

$\lambda$ 가 지배적이고 $\mu\le\lambda$ 일 때, 교차 $S_\mu\cap\overline{\mathrm{Gr}^\lambda}$ 의 최고차원 기약성분의 닫힘을 $\lambda$ 에 대한 무게 $\mu$ 의 **MV 순환** 이라 한다.

$\widehat G=\mathrm{SL_2}$ 이고 $V_\lambda$ 가 차원 $n+1$ 의 기약표현이면, 무게는 $n$ 에서 $-n$ 까지 $2$ 씩 줄어드는 $n+1$ 개이고 각 중복도가 $1$ 이다. 각 $\mu$ 에서 $S_\mu\cap\overline{\mathrm{Gr}^\lambda}$ 는 기약이고 차원이 $(n+\mu)/2$ 여서, MV 순환이 무게마다 하나씩 있다.

## MV 다면체

$T$ 작용의 [모멘트 사상](moment-map.md) $\Phi$ 는 $\mathrm{Gr_G}$ 에서 $X_\ast(T)\otimes\mathbb R$ 로 간다. 이것을 MV 순환 $Z$ 에 제한해 상의 볼록포를 취한 것을 **MV 다면체(MV polytope)** $\mathrm{Pol}(Z)$ 라 한다. 꼭짓점은 Weyl 군의 원소마다 하나씩 붙은 여무게이고, 다면체 전체가 $W\lambda$ 의 볼록포 안에 들어간다. 무한차원 다양체 안의 순환이 이렇게 유한한 볼록기하로 결정된다.

# 성질

## 차원과 기저

Mirković 와 Vilonen 은 $\lambda$ 가 지배적이고 $\mu\le\lambda$ 이면 교차가 순수 차원이고 차원이 다음과 같음을 보였다.

$$
\dim\bigl(S_\mu\cap\overline{\mathrm{Gr}^\lambda}\bigr)=\langle\rho,\lambda+\mu\rangle
$$

무게 공간은 $S_\mu$ 위의 콤팩트 받침 코호몰로지에서 한 차수에만 나타난다.

$$
V_\lambda(\mu)\ \cong\ H_c^{2\langle\rho,\mu\rangle}\bigl(S_\mu,\ \mathrm{IC_\lambda}\bigr)
$$

$\mathrm{IC_\lambda}$ 는 $\overline{\mathrm{Gr}^\lambda}$ 의 교차 복합체이고, 이 차수의 코호몰로지는 교차의 최고차원 기약성분마다 하나씩 기본류를 갖는다. 순수 차원이어야 기약성분과 코호몰로지 기저가 일대일로 대응한다. 따라서 무게 $\mu$ 의 MV 순환들의 기본류가 $V_\lambda(\mu)$ 의 기저를 이루고, $\dim V_\lambda(\mu)$ 는 $\lambda$ 에 대한 무게 $\mu$ 의 MV 순환의 개수와 같다.

MV 다면체 대응 $Z\mapsto\mathrm{Pol}(Z)$ 는 단사이다. Kamnitzer 는 그 상을 Berenstein–Zelevinsky 자료가 tropical Plücker 관계를 만족하는 다면체들로 기술했다.

## 결정 기저와의 관계

MV 순환들의 집합에 결정(crystal) 구조가 있다. 곧 $\tilde e_i$, $\tilde f_i$ 연산자가 순환들 사이에서 정의된다. Braverman–Gaitsgory 와 Kamnitzer 는 이 결정이 Kashiwara–Lusztig 의 [결정 기저](crystal-bases.md)의 $B(\lambda)$ 와 동형임을 보였다.

대각표, Littelmann 경로, Lusztig 의 표준 기저는 모두 같은 결정의 다른 실현이므로 같은 수를 센다. MV 순환은 그 결정의 기하적 실현이다. 결정 기저는 [양자군](quantum-groups.md)의 $q\to0$ 극한에서 나온 대수적 대상이고, 기하 쪽에서 같은 대상이 독립적으로 구성되었다.

MV 순환의 기본류가 주는 기저를 MV 기저라 한다. 결정 구조는 기저의 원소들 사이에 연산자를 정할 뿐이므로, 같은 결정을 주는 기저가 하나로 정해지지는 않는다. MV 기저는 그런 기저 가운데 기하가 골라 준 하나다.

# 활용

## 기하학적 Satake 의 정련

기하학적 Satake 는 범주 동치를 준다. MV 이론은 그 동치를 무게 수준까지 정련해, $\mathrm{Rep}(\widehat G)$ 의 대상뿐 아니라 그 대상의 무게 분해까지 층 쪽에서 읽게 한다. [텐서곱](tensor-products.md)의 분해인 [Littlewood–Richardson 계수](littlewood-richardson.md)도 합성곱 사상의 올에서 최고차원 기약성분의 개수로 센다.

## 아핀 Grassmann 다양체의 특이점

$\overline{\mathrm{Gr}^\lambda}$ 는 일반적으로 특이점을 갖고, 그 특이점의 성격이 표현론의 자료로 읽힌다. $\mathrm{IC_\lambda}$ 의 국소 코호몰로지 차원이 아핀판 [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md)으로 주어지고, MV 순환은 같은 층을 반무한 궤도로 잘라 얻는다. 그래서 특이점의 국소 코호몰로지와 무게 중복도가 같은 층에서 계산된다.

## 게이지 이론, 적분가능계, 산술

- Coulomb 가지와 대칭 쌍대성. 물리에서 나온 3 차원 게이지 이론의 Coulomb 가지가 $\mathrm{Gr_G}$ 의 변종으로 구성되고, MV 이론의 기법이 그대로 쓰인다.
- [적분가능계](integrable-systems.md). MV 다면체의 조합론이 Berenstein–Zelevinsky 의 tropical 자료, 나아가 cluster 대수와 이어진다.
- 산술. [Casselman–Shalika 공식](casselman-shalika.md)처럼 함수 수준에서 계산되던 것들이 층 수준 진술에서 점을 센 결과가 된다. $\mathbb F_q$ 점을 세면 다시 $p$ 진 적분이 나온다.

기하학적 Satake 에서 함수를 층으로 올리고 MV 이론에서 무게까지 내리면, Kostant 공식이 교대합으로 주던 무게 중복도가 세는 대상을 갖는다.

# 연관 문서

## 선수지식

- [기하학적 Satake 대응](geometric-satake.md)
- [Weyl 지표 공식](weyl-character-formula.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #group_theory #combinatorics #algebraic_topology
