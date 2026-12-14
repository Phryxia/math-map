# 기하학적 Langlands 강령

# 개요

**기하학적 Langlands 강령(geometric Langlands program)** 은 복소 곡선 위에서, 곡선의 고리마다 [행렬](matrices.md)을 붙이는 자료와 곡선 위 벡터 다발들이 이루는 공간 위의 층을 짝짓는 강령이다. 곡선이 도넛 면이고 행렬이 $1\times1$ 이면, 한쪽은 두 고리 $a,b$ 에 $0$ 아닌 [복소수](complex-numbers.md) $\lambda,\mu$ 를 하나씩 붙이는 자료이고 다른 쪽은 도넛 면 위의 선다발들이 이루는 공간이다. 이 경우에는 수의 쌍 $(\lambda,\mu)$ 마다 선다발 공간 위의 층 하나가 정해져 두 쪽이 일대일로 맞는다. 강령은 $1\times1$ 행렬을 일반 환원군으로 바꾸어도 두 쪽의 층 [범주](category.md)가 동치라고 주장하고, Gaitsgory, Raskin 과 공저자들이 2024 년에 그 증명을 발표했다.[^1]

# 직관

수체와 함수체 사이에는 다음 표의 유비가 있고, 함수체 $\mathbb F_q(X)$ 가 곡선 $X/\mathbb F_q$ 의 함수체이므로 곡선 자체를 다룰 수 있다.

| | 수체 Q | 함수체 Fq(X) | 복소 곡선 X/C |
| --- | --- | --- | --- |
| 밑 | $\mathrm{Spec}\thinspace\mathbb Z$ | $\mathbb F_q$ 위의 곡선 $X$ | $\mathbb C$ 위의 곡선 $X$ |
| 자기동형 쪽 | 자기동형 형식 | $\mathrm{Bun_G}(\mathbb F_q)$ 위의 함수 | $\mathrm{Bun_G}$ 위의 [D 가군](d-modules.md)(D-module) |
| Galois 쪽 | [Galois 표현](galois-representations.md) | 에탈 국소계 | 평탄 접속을 가진 다발 |

$\mathrm{Spec}\thinspace\mathbb Z$ 에서는 곡선처럼 보이는 유비만 있고 기하적 도구를 쓸 수 없다. 가운데 열에는 실제 곡선이 있어 [에탈 코호몰로지](etale-cohomology.md)를 쓴다. 오른쪽 열은 $\mathbb F_q$ 를 $\mathbb C$ 로 바꿔 산술을 버리고 미분기하와 복소해석을 얻는다. 기하학적 Langlands 강령은 오른쪽 열의 진술이고 산술적 결론을 직접 주지 않는다.

고전 [Langlands 대응](langlands-program.md)에서 자기동형 형식은 [Hecke 작용소](hecke-operators.md)의 고유함수이고, [고윳값](eigenvalues.md)의 모임이 Galois 표현을 결정한다. 함수체 $\mathbb F_q(X)$ 에서는 그 함수가 어디에 놓이는지가 보인다. Weil 의 관찰로 이중잉여 $G(F)\backslash G(\mathbb A_F)/G(\mathcal O)$ 가 곡선 $X$ 위 $G$ 다발의 동형류 $\mathrm{Bun_G}(\mathbb F_q)$ 와 같으므로, 자기동형 형식은 [모듈라이 공간](moduli-space.md) 위의 함수다.

이 함수를 층으로 올린다. [유한체](finite-fields.md) 위에서 [층](sheaves.md)의 유리점마다 Frobenius 대각합을 재면 함수가 나오는데, 서로 다른 층이 같은 함수를 줄 수 있으므로 함수 사이의 등식을 층 사이의 동형으로 바꾸면 진술이 강해진다. $\mathbb F_q$ 를 $\mathbb C$ 로 바꾸면 Frobenius 가 없어 대각합으로 함수를 만들 길이 사라지고 층만 남는다. 대응의 진술이 수의 등식이 아니라 층의 범주 사이 동치가 되고, Hecke 고윳값 자리에 $X$ 위의 국소계가 온다.

# 정의

## 대상

$X$ 를 $\mathbb C$ 위의 매끄러운 사영 곡선, $G$ 를 환원군, $\hat G$ 를 Langlands 쌍대군이라 하자.

| 자기동형 쪽 | Galois 쪽 |
|---|---|
| $\mathrm{Bun_G}$ 은 $X$ 위 $G$ 다발의 모듈라이 스택 | $\mathrm{LocSys_{\hat G}}$ 는 $X$ 위 $\hat G$ 국소계의 스택 |
| $\mathrm{D}\text{-}\mathrm{mod}(\mathrm{Bun_G})$ | $\mathrm{IndCoh_{\mathcal N}}(\mathrm{LocSys_{\hat G}})$ |
| Hecke 함자 $H^V_x$ | $V$ 를 통한 텐서 $\otimes V_\sigma$ |

$\mathrm{LocSys_{\hat G}}$ 는 $\pi_1(X)\to\hat G$ 의 표현 다양체를 공액으로 나눈 것과 같고, 곡선의 종수 $g\ge2$ 이면 차원이 $(2g-2)\dim\hat G$ 다.

$G=\mathrm{GL_1}$ 이고 $X$ 가 종수 $1$ 이면 $\mathrm{Bun_G}$ 는 선다발의 모듈라이 $\mathrm{Pic}(X)$ 이고, $\hat G=\mathrm{GL_1}$ 국소계는 $\pi_1(X)\cong\mathbb Z^2$ 의 두 생성원 $a,b$ 에 $\lambda,\mu\in\mathbb C^\times$ 를 붙인 것이다. 개요의 도넛 면 예가 이것이다.

## Hecke 스택과 함자

**Hecke 스택(Hecke stack)** 은 점 하나에서만 다른 두 다발의 쌍이다. 원소는 다발 $\mathcal P,\mathcal P'$ 와 점 $x$, 그리고 $x$ 를 뺀 곳에서 두 다발을 잇는 동형 $\varphi$ 로 이루어진다.

$$
\varphi\colon\mathcal P\vert_{X\setminus x}\xrightarrow{\ \sim\ }\mathcal P'\vert_{X\setminus x}
$$

수정의 종류는 아핀 Grassmannian(affine Grassmannian)의 궤도가 분류하고 [기하학적 Satake 대응](geometric-satake.md)이 그 궤도를 $\hat G$ 의 기약표현으로 이름 붙이므로, Hecke [함자](functors.md)가 $\hat G$ 의 표현으로 매개된다. Hecke 스택에서 $\mathcal P$ 를 고르는 사상을 $p$, $\mathcal P'$ 를 고르는 사상을 $q$ 라 하자. 점 $x$ 를 고정한 부분에서

$$
H^V_x(\mathcal F)=q_\ast\big(p^\ast\mathcal F\otimes\mathcal S^V\big)
$$

로 정의한다. $\mathcal S^V$ 는 기하적 Satake 가 표현 $V$ 에 대응시킨 [편향층](perverse-sheaves.md)이다. 점 $x$ 도 움직이게 두고 $q$ 와 점을 고르는 사상을 함께 써서 밀면 $\mathrm{Bun_G}\times X$ 위의 층 $H^V(\mathcal F)$ 가 나온다. 기하적 Satake 의 텐서 구조에서 $H^{V_1}\circ H^{V_2}\cong H^{V_1\otimes V_2}$ 가 나온다. $G=\mathrm{GL_1}$ 이고 $V$ 가 표준 표현이면 수정은 $\mathcal L\mapsto\mathcal L(x)$ 하나뿐이고, $H^V_x$ 는 이 사상 $\mathrm{Pic}(X)\to\mathrm{Pic}(X)$ 를 따라 층을 당기는 것이다.

## 고유층 조건

$\sigma\in\mathrm{LocSys_{\hat G}}$ 에 대해 다음을 만족하는 $\mathcal F$ 를 **σ 고유층(Hecke eigensheaf)** 이라 한다. 모든 $V$ 에 대해 $\mathrm{Bun_G}\times X$ 위에서

$$
H^V(\mathcal F)\cong\mathcal F\boxtimes V_\sigma
$$

이고, 이 동형이 $V$ 에 대해 함자적이며 합성과 호환된다. $G=\mathrm{GL_1}$ 이면 고유층은 $\mathrm{Pic}(X)$ 위의 계수 1 국소계 $\mathcal F$ 로서 $\mathcal F_{\mathcal L(x)}\cong\mathcal F_{\mathcal L}\otimes\sigma_x$ 를 만족하는 것이다. 종수 1 의 예에서 두 고리를 따라 $\mathcal F$ 를 한 바퀴 돌린 값이 $\lambda,\mu$ 다.

# 성질

## 범주적 진술

국소계마다 고유층이 하나씩이라는 진술은 부정확하다. $\mathrm{LocSys_{\hat G}}$ 가 스택이라 자기동형과 특이점을 갖고, 기약이 아닌 국소계에서는 고유층이 유일하지 않다. 정확한 진술은 범주 전체의 동치다.

$$
\mathbb L_G\colon\quad\mathrm{D}\text{-}\mathrm{mod}(\mathrm{Bun_G})\thickspace\xrightarrow{\ \sim\ }\thickspace\mathrm{IndCoh_{\mathcal N}}\big(\mathrm{LocSys_{\hat G}}\big)
$$

Arinkin–Gaitsgory 가 세운 형태이고, 오른쪽의 받침 조건 $\mathcal N$ (멱영 특이 받침)이 유일성 문제를 고친다. 이 동치는 Hecke 작용과 호환된다. 그래서 오른쪽에서 점 $\sigma$ 에 받침을 둔 건너뜀 층(skyscraper)이 왼쪽의 $\sigma$ 고유층에 대응한다.

## 아벨 경우

$G=\mathrm{GL_1}$ 이면 $\mathrm{Bun_{GL_1}}=\mathrm{Pic}(X)$ 이고 $\hat G=\mathrm{GL_1}$ 이므로 국소계는 계수 1 의 국소계, 곧 기본군의 지표다. 대응은 $X$ 위의 계수 1 국소계 $\sigma$ 마다 $\mathrm{Pic}(X)$ 위의 곱셈적 국소계가 하나 있다는 진술이 되고, 이것이 Deligne 이 증명한 기하적 유체론(geometric class field theory)이다. 이 곱셈적 국소계를 Abel–Jacobi 사상 $X\to\mathrm{Pic}(X)$ 로 당기면 $\sigma$ 가 돌아오고, 고전 [유체론](class-field-theory.md)의 상호사상이 이 당김에 해당한다.

## 비아벨 경우의 역사

| 시기 | 결과 |
|---|---|
| 1980년대 | Drinfeld 의 $\mathrm{GL_2}$ 고유층 구성 |
| 1990년대 후반 | Beilinson–Drinfeld: oper 라는 특별한 $\hat G$ 국소계에 대한 고유층 구성(공형장론 경유) |
| 2002–2004 | Frenkel–Gaitsgory–Vilonen, Gaitsgory: Laumon 의 구성을 바탕으로 $\mathrm{GL_n}$ 고유층 존재 |
| 2015 | Arinkin–Gaitsgory: 받침 조건을 포함한 올바른 범주적 진술 |
| 2024 | Gaitsgory–Raskin 등: 비분기 범주적 대응의 증명 |

2024 년 증명은 Whittaker 모형에서 나오는 Poincaré 층으로 함자 $\mathbb L_G$ 를 만들고, $\mathrm{Bun_G}$ 위 범주의 스펙트럼 분해와 국소 기하 Langlands 를 써서 이 함자가 동치임을 보인다.

## 산술 환원

기하 쪽 정리는 수체 Langlands 를 직접 주지 않는다. $\mathbb F_q$ 계수로 옮기면 함수체 Langlands 에 대한 정보가 나오고, V. Lafforgue 의 함수체 Langlands(모든 환원군, 자기동형에서 Galois 방향)가 기하적 기법의 산술판이다. 그의 방법은 여행 작용소(excursion operator)를 써서 대각합 공식 없이 Galois 매개변수를 만든다.

국소 Langlands 도 두 쪽을 잇는다. Fargues–Scholze 가 $p$ 진 체 위의 국소 Langlands 를 Fargues–Fontaine 곡선 위의 기하적 Langlands 로 재구성했고, 기하 쪽 언어가 산술 쪽 정리의 증명 도구가 되었다.

## 물리와의 관계

Kapustin–Witten 은 4 차원 $\mathcal N=4$ 초대칭 게이지 이론을 4 차원 다양체 $\Sigma\times X$ 위에 놓고 $X$ 방향으로 축소하면 $\Sigma$ 위의 2 차원 이론이 되고, 거기서 기하적 Langlands 가 나온다고 논증했다. $S$ 이중성이 $G\leftrightarrow\hat G$ 교환에, Hecke 작용소가 't Hooft 작용소에, 고유층이 브레인에 대응한다. 수학적 증명은 아니지만 쌍대군이 나타나는 까닭을 설명하고 양자 기하적 Langlands 같은 변형으로 이어졌다.

# 활용

## 대응의 사전

| 고전 Langlands | 기하 Langlands |
|---|---|
| 자기동형 형식 | $\mathrm{Bun_G}$ 위의 $D$ 가군 |
| Hecke 고유함수 | Hecke 고유층 |
| Hecke 고윳값 (수) | $X$ 위의 국소계 |
| Galois 표현 $\rho$ | $\hat G$ 국소계 $\sigma$ |
| $L$ 함수 | (직접적 대응물 없음) |
| 대각합 공식 | (직접적 대응물 없음, 증명은 스펙트럼 분해를 쓴다) |

$L$ 함수는 Frobenius 고윳값으로 만든 산술적 양이라 계수를 $\mathbb C$ 로 바꾸면 사라지고, 오른쪽 열에 대응물이 없다.

## 표현론에서의 쓰임

아핀 Grassmannian 과 아핀 flag 다양체의 층 이론, 인수분해 대수(factorization algebra), 파생 대수기하의 스택 이론이 이 강령의 필요에서 나왔다. 기하적 Satake 도 그중 하나이고, 지금은 모듈러 표현론과 $p$ 진 [군의 표현](group-representations.md)론에 독립적으로 쓰인다.

[^1]: 개설로는 E. Frenkel, *Lectures on the Langlands program and conformal field theory* (2005) 과 D. Gaitsgory, *Progrès récents dans la théorie de Langlands géométrique*, Séminaire Bourbaki (2015). 범주적 진술은 D. Arinkin, D. Gaitsgory, *Singular support of coherent sheaves and the geometric Langlands conjecture*, Selecta Math. (2015). 2024년 증명은 D. Gaitsgory, S. Raskin 외, *Proof of the geometric Langlands conjecture* I–V (2024). 물리 쪽은 A. Kapustin, E. Witten, *Electric-magnetic duality and the geometric Langlands program*, Commun. Number Theory Phys. **1** (2007).

# 연관 문서

## 선수지식

- [기하학적 Satake 대응](geometric-satake.md)

## 더 알아보기

- [Fargues–Scholze 기하화](fargues-scholze.md)

#number_theory #category_theory #algebraic_topology #group_theory
