# 코호몰로지

# 개요

**코호몰로지(cohomology)** 는 사슬에 계수를 대응시키는 함수들로 만든 불변량이다. 호몰로지가 공간의 사슬을 직접 다루는 데 비해 코호몰로지는 그 사슬 위의 함수를 다루고, 함수끼리 곱할 수 있으므로 차수를 넘나드는 곱셈 구조가 생긴다. 이 곱이 호몰로지군만으로는 구별되지 않는 공간을 가른다.

# 직관

복소사영평면 $\mathbb{CP}^2$ 와 구 두 개를 한 점에서 붙인 $S^2\vee S^4$ 를 견준다. [단체 호몰로지](homology.md)를 계산하면 둘 다 $H_0=H_2=H_4=\mathbb Z$ 이고 나머지 차수는 $0$ 이라 군만으로는 갈리지 않는다. $\mathbb{CP}^2$ 에서 두 직선은 한 점에서 만나고 그 교점이 2 차원 순환 둘에서 4 차원 정보를 만드는데, $S^2\vee S^4$ 에서는 $S^2$ 를 두 번 겹쳐도 $S^4$ 쪽으로 아무것도 나오지 않는다. 호몰로지군은 차수마다 따로 놓인 군이라 이 차이를 담지 못한다.

2 차 순환 두 개에서 4 차의 값을 얻으려면 곱셈이 있어야 한다. 순환끼리는 곱할 수 없지만 순환에 수를 대응시키는 함수끼리는 곱할 수 있다. 2 차 사슬에 수를 주는 함수 $\varphi$ 와 $\psi$ 가 있을 때, 4 차 단체 $\lbrack v_0,\dots,v_4\rbrack$ 의 앞쪽 2 차 면 $\lbrack v_0,v_1,v_2\rbrack$ 에 $\varphi$ 를, 뒤쪽 2 차 면 $\lbrack v_2,v_3,v_4\rbrack$ 에 $\psi$ 를 매겨 곱하면 4 차 사슬에 수를 주는 함수가 된다. 이 곱을 계산하면 $\mathbb{CP}^2$ 의 2 차 생성원 $x$ 에 대해 $x\cup x$ 가 4 차 생성원이고 $S^2\vee S^4$ 에서는 $x\cup x=0$ 이라 두 공간이 갈린다.

# 정의

## 쌍대 사슬 복합체

$(C_\bullet,\partial)$ 을 공간 $X$ 의 [사슬 복합체](chain-complexes.md), $R$ 를 가환환이라 하자. $C^n=\mathrm{Hom}(C_n,R)$ 의 원소를 $n$ 차 **쌍대사슬(cochain)** 이라 하고, **코경계 연산자(coboundary operator)** $\delta$ 를 $\partial$ 의 쌍대로 정의한다. 곧 $\varphi\in C^n$ 과 $c\in C_{n+1}$ 에 대해 $(\delta\varphi)(c)=\varphi(\partial c)$ 다.

$\partial\partial=0$ 에서 $\delta\delta=0$ 이 따라오므로 $(C^\bullet,\delta)$ 는 화살표 방향만 반대인 복합체다. 그 복합체의 호몰로지인 다음 몫을 **코호몰로지군(cohomology group)** 이라 한다.

$$
H^n(X;R)=\ker\delta^n/\mathrm{im}\thinspace\delta^{n-1}
$$

$\ker\delta^n$ 의 원소를 **코사이클(cocycle)**, $\mathrm{im}\thinspace\delta^{n-1}$ 의 원소를 **코경계(coboundary)** 라 한다.

원 $S^1$ 을 꼭짓점 $v$ 하나와 변 $e$ 하나로 만들면 $\partial e=v-v=0$ 이다. 그래서 $C^0$ 에서 $\delta\varphi(e)=\varphi(\partial e)=0$ 이고 $\delta=0$ 이다. $H^0(S^1;\mathbb Z)\cong\mathbb Z$ 는 $v$ 에 정수를 주는 함수들이고, $H^1(S^1;\mathbb Z)\cong\mathbb Z$ 는 $\varphi(e)=1$ 인 코사이클 $\varphi$ 가 생성한다.

## 함자성

연속사상 $f:X\to Y$ 는 사슬 사상 $f_\ast\colon C_\bullet(X)\to C_\bullet(Y)$ 를 주고, 그 쌍대가 $f^\ast:H^n(Y;R)\to H^n(X;R)$ 이다. 화살표가 뒤집히므로 코호몰로지는 반변 [함자](functors.md)다.

## 컵곱

특이 사슬에서 $n+m$ 차 단체 $\sigma$ 의 앞 $n+1$ 개 꼭짓점 $0,\dots,n$ 이 펼치는 면을 $\sigma\vert_{\lbrack 0,n\rbrack}$, 뒤 $m+1$ 개 꼭짓점 $n,\dots,n+m$ 이 펼치는 면을 $\sigma\vert_{\lbrack n,n+m\rbrack}$ 라 쓴다. $\varphi\in C^n$ 과 $\psi\in C^m$ 의 **컵곱(cup product)** 은 다음 식으로 정한 $n+m$ 차 쌍대사슬이다.

$$
(\varphi\cup\psi)(\sigma)=\varphi(\sigma\vert_{\lbrack 0,n\rbrack})\thinspace\psi(\sigma\vert_{\lbrack n,n+m\rbrack})
$$

이 곱은 $\delta(\varphi\cup\psi)=\delta\varphi\cup\psi+(-1)^n\varphi\cup\delta\psi$ 를 만족하므로 코호몰로지로 내려간다. 그래서 모든 차수의 $H^n(X;R)$ 을 직합한 $H^\ast(X;R)$ 은 등급환이 되고, 이것을 **코호몰로지환(cohomology ring)** 이라 한다[^1]. 위의 $S^1$ 에서 $\varphi\cup\varphi$ 는 $2$ 차 쌍대사슬인데 $2$ 차 단체가 없으므로 $0$ 이다. 직관 절의 $\mathbb{CP}^2$ 에서는 $x\cup x$ 가 4 차 생성원이다.

# 성질

## 보편계수 정리

$R$ 가 주아이디얼정역이면 각 $n$ 에 대해 다음 [완전열](exact-sequences.md)이 있고 분해한다.

$$
0\to\mathrm{Ext}^1(H_{n-1}(X),R)\to H^n(X;R)\to\mathrm{Hom}(H_n(X),R)\to 0
$$

계수가 체이면 $\mathrm{Ext}$ 항이 사라져 $H^n$ 이 $H_n$ 의 쌍대공간이다. 분해는 자연스럽지 않으므로 이 동형으로 사상 $f^\ast$ 를 읽을 수는 없다. 군만 보면 코호몰로지는 호몰로지에서 결정되고, 새로운 정보는 컵곱에서 나온다.

## 등급 가환성

$\varphi\in H^n$ 과 $\psi\in H^m$ 에 대해 $\varphi\cup\psi=(-1)^{nm}\psi\cup\varphi$ 다. 사슬 수준의 컵곱은 가환이 아니다. 증명은 두 순서의 차이가 코경계임을 보이는 사슬 호모토피를 만드는 것이다.

## 두 공간의 구별

$H^\ast(\mathbb{CP}^2;\mathbb Z)=\mathbb Z\lbrack x\rbrack/(x^3)$ 이고 $\deg x=2$ 다. $H^\ast(S^2\vee S^4;\mathbb Z)$ 에서는 서로 다른 쐐기 성분에서 온 두 류의 곱이 $0$ 이다. 두 환이 동형이 아니므로 두 공간은 [호모토피 동치](homotopy-equivalence.md)가 아니다. 호몰로지군은 같았으므로 컵곱이 구별을 준다.

## Poincaré 쌍대성

$M$ 이 닫힌 유향 $n$ [다양체](manifolds.md)이면 기본류 $\lbrack M\rbrack\in H_n(M)$ 에 cap 곱을 하는 사상이 동형 $H^k(M;R)\to H_{n-k}(M;R)$ 이다. 이것이 [Poincaré 쌍대성](poincare-duality.md)이다. 이 동형 아래 컵곱은 부분다양체의 교차에 대응하고, 상보적 차수의 두 류의 곱을 기본류에서 값매김한 수가 교차수다.

# 활용

- 장애류(obstruction class). [장애 이론](obstruction-theory.md)에서 사상을 한 차원 더 늘리려 할 때 생기는 장애가 코호몰로지류 하나다. [Postnikov 탑](postnikov-tower.md)의 k-불변량도 같은 형태다.
- [특성류](characteristic-classes.md)는 [벡터다발](vector-bundles.md)에 코호몰로지류를 대응시키고, 다발의 직합에 대한 규칙(Whitney 합 공식)이 컵곱으로 적힌다.
- [미분형식](differential-forms.md). [de Rham 코호몰로지](de-rham-cohomology.md)는 매끄러운 다양체에서 실계수 특이 코호몰로지와 같고, 쐐기곱이 컵곱에 대응한다.
- 군 코호몰로지(group cohomology). 군 $G$ 에 대해 $H^\ast(K(G,1);A)$ 를 $G$ 의 코호몰로지라 하고, $H^2$ 가 [군 확대](group-extensions.md)를 분류한다.

[^1]: A. Hatcher, *Algebraic Topology*, Cambridge University Press, 2002. 3장이 보편계수 정리, 컵곱, Poincaré 쌍대성을 다루고 3.1절 끝의 예가 CP² 와 S² ∨ S⁴ 의 구별이다.

# 연관 문서

## 선수지식

- [단체 호몰로지](homology.md)

## 더 알아보기

### 공간의 코호몰로지

- [실사영공간](real-projective-space.md)

### 연산과 불변량

- [Poincaré 쌍대성](poincare-duality.md)
- [콤팩트 지지 코호몰로지](compactly-supported-cohomology.md)
- [Thom 공간](thom-space.md)
- [Steenrod 연산](steenrod-operations.md)
- [Hopf 불변량](hopf-invariant.md)
- [양자 코호몰로지](quantum-cohomology.md)
- [Lusternik–Schnirelmann 범주](lusternik-schnirelmann-category.md)

### 대수와 계산 도구

- [군 코호몰로지](group-cohomology.md)
- [Eilenberg–MacLane 공간](eilenberg-maclane-spaces.md)
- [Künneth 공식](kunneth-formula.md)
- [스펙트럼 수열](spectral-sequences.md)

#algebraic_topology #topology #algebra
