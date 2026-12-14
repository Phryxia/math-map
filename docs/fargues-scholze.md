# Fargues–Scholze 기하화

# 개요

**Fargues–Scholze 기하화(Fargues–Scholze geometrization)** 는 $p$ 진체 위 환원군의 국소 Langlands 대응을 Fargues–Fontaine 곡선 위의 $G$ 다발 모듈라이 $\mathrm{Bun_G}$ 의 기하로 구성하는 이론이다. [유한체](finite-fields.md) 위 곡선의 함수체에서는 [기하학적 Langlands 강령](geometric-langlands.md)이 곡선 위의 다발로 표현을 다루지만, $\mathbb Q_p$ 같은 $p$ 진체 하나는 점 하나처럼 보여서 다발을 놓을 곡선이 없다. Fargues–Scholze 기하화는 $p$ 진 주기환에서 곡선을 먼저 만들고, 그 위의 다발과 층으로 모든 환원군의 표현에 $L$ 매개변수를 붙인다.[^1]

# 직관

기하학적 Langlands 강령은 곡선 $X$ 위의 다발 모듈라이 $\mathrm{Bun_G}$ 위에서 전개된다. 함수체 쪽에는 곡선이 실제로 있다. $\mathbb Q_p$ 같은 $p$ 진체에는 곡선이 없다. 국소체 하나는 점 하나처럼 보이고, 그 위에 다발을 정의할 공간이 없다.

Fargues 와 Fontaine 은 $p$ 진 주기환에서 대수기하의 곡선처럼 행동하는 대상 $X_{\mathrm{FF}}$ 를 뽑아냈고, Fargues 와 Scholze 는 이 곡선 위에서 $G$ 다발의 모듈라이 $\mathrm{Bun_G}$ 를 만들었다. $\mathrm{Bun_G}$ 에는 자명한 다발 하나만 있는 열린 부분이 있고, 그 부분의 자기동형군이 $G(\mathbb Q_p)$ 다. 그래서 그 부분 위의 에탈[층](sheaves.md) [범주](category.md)가 $G(\mathbb Q_p)$ 의 스무스 표현 범주와 같다. 국소 Langlands 대응을 기하학적 Langlands 의 $p$ 진 판본으로 다시 쓴 것이 Fargues–Scholze 기하화다.

이 틀에서 임의의 환원군 $G$ 와 임의의 기약 스무스 표현 $\pi$ 에 대해 반단순 $L$ 매개변수 $\varphi_\pi$ 가 무조건적으로 구성된다. 그전까지 국소 Langlands 는 $\mathrm{GL_n}$ 과 일부 고전군에서만 알려져 있었다.

[p 진 Hodge 이론](p-adic-hodge-theory.md)의 재료가 여기에 그대로 쓰인다. $B_{\mathrm{cris}}$ 와 $A_{\mathrm{inf}}$ 와 틸팅과 perfectoid 가 전부 곡선의 부품으로 쓰인다. 그 이론에서 손으로 다루던 주기환들이 여기서는 한 곡선의 국소 구조로 정리된다.

$p$ 진 Hodge 이론의 isocrystal 을 하나 본다. $K_0$ 를 $W(\overline{\mathbb F_p})$ 에 $1/p$ 를 붙인 체라 하고, 2차원 벡터공간 $V=K_0e_1\oplus K_0e_2$ 에 Frobenius 준선형 사상 $\varphi$ 를 $\varphi(e_1)=e_2$, $\varphi(e_2)=pe_1$ 로 준다. [행렬식](determinants.md)의 $p$ 진 부치가 $1$ 이고 계수가 $2$ 이므로 기울기는 $1/2$ 이다. 기울기가 정수가 아니어서 $\varphi$ 가 보존하는 1차원 부분공간이 없고, Dieudonné–Manin 분류는 모든 isocrystal 을 기울기 $\lambda\in\mathbb Q$ 의 이런 단순 조각의 직합으로 적는다.

$\mathbb P^1$ 위의 [벡터다발](vector-bundles.md)도 같은 모양으로 쪼개진다.

$$
\mathcal E\cong\bigoplus_i\mathcal O(n_i),\qquad n_i\in\mathbb Z
$$

기울기를 다발의 차수로 읽으면 두 분류가 한 진술이 된다. 그런데 위 isocrystal 의 기울기는 $1/2$ 이고, $\mathbb P^1$ 에는 차수 $1/2$ 인 선다발이 없다. 기울기가 유리수인 다발을 갖는 곡선을 만들면 isocrystal 의 분류가 그 곡선 위 다발의 분류가 된다. 그 곡선이 Fargues–Fontaine 곡선 $X_{\mathrm{FF}}$ 이고, 기울기 $1/2$ 의 조각은 그 위의 계수 2 인 다발 $\mathcal O(1/2)$ 다.

# 정의

## 곡선

$F$ 를 표수 $p$ 의 완비 대수적 닫힌 비아르키메데스체라 하자. 예를 들면 $\mathbb C_p$ 의 틸팅이다. Witt 벡터 환 $W(\mathcal O_F)$ 에서 $p$ 와 $F$ 의 균등화원의 Teichmüller 대표가 모두 가역인 곳을 아디크 공간 $\mathcal Y$ 로 잡고, 그 위 정칙함수의 환을 $B$ 라 하자. $B$ 에는 Frobenius $\varphi$ 가 작용하고, 다음 대상이 **Fargues–Fontaine 곡선**이다.

$$
X_{\mathrm{FF}}=\mathrm{Proj}\Bigl(\bigoplus_{d\ge0}B^{\varphi=p^d}\Bigr)
$$

아디크 판은 $\mathcal Y$ 를 $\varphi$ 의 거듭제곱들로 나눈 몫 $X^{\mathrm{ad}}=\mathcal Y/\varphi^{\mathbb Z}$ 다.

## BunG

$G$ 를 $\mathbb Q_p$ 위의 환원군이라 하자. 표수 $p$ 의 perfectoid 공간 $S$ 에 $S$ 위 상대 곡선 $X_{\mathrm{FF},S}$ 의 $G$ 다발 전체를 대응시키는 함자가 v 위상에 대해 스택을 이루고, 이를 $\mathrm{Bun_G}$ 라 쓴다. $\breve{\mathbb Q}$ 를 $\mathbb Q_p$ 의 최대 비분기 확대의 완비화, $\sigma$ 를 그 Frobenius 라 하자. $G(\breve{\mathbb Q})$ 의 원소 $b,b'$ 는 어떤 $g$ 로 $b'=g\thinspace b\thinspace\sigma(g)^{-1}$ 이면 σ 켤레라 하고, σ 켤레류의 집합을 Kottwitz 집합 $B(G)$ 라 한다. Fargues 의 정리가 $\mathrm{Bun_G}$ 의 점들을 이 집합으로 준다.

$$
\vert\mathrm{Bun_G}\vert\ \cong\ B(G)
$$

## 스펙트럼 작용과 매개변수

$\Lambda$ 계수 에탈층 범주 $D(\mathrm{Bun_G},\Lambda)$ 위에 [Hecke 작용소](hecke-operators.md)가 작용한다. Hecke 작용소를 합성해 만든 여행 작용소(아래 성질 절)의 대수가 이 범주의 중심으로 가는 사상을 갖고, 이 사상을 통해 기약 표현 $\pi$ 마다

$$
\varphi_\pi:\ W_{\mathbb Q_p}\longrightarrow{}^LG(\overline{\mathbb Q_\ell})
$$

가 정해진다. $\varphi_\pi$ 는 반단순으로만 결정되고, $L$ 꾸러미의 내부 구조까지 주지는 않는다.

# 성질

## 곡선의 국소 구조

$X_{\mathrm{FF}}$ 는 [Noether 환](noetherian-rings.md)들로 덮이는 정칙 1차원 스킴이지만 어떤 체 위에서도 유한형이 아니라서 대수곡선이 아니다. 그래도 다음을 만족한다.

- 모든 닫힌점의 국소환이 이산부치환이다.
- 대역 단면 정칙함수가 상수뿐이고 $H^1(X_{\mathrm{FF}},\mathcal O)=0$ 이어서 종수 $0$ 인 곡선처럼 행동한다.
- $\mathrm{Pic}(X_{\mathrm{FF}})\cong\mathbb Z$ 이고 차수가 잘 정의된다.
- 닫힌점은 $F$ 의 표수 $0$ untilt, 곧 $C^\flat\cong F$ 인 체 $C$ 를 Frobenius 로 나눈 것과 대응한다. $\mathbb C_p$ 에 해당하는 점을 $\infty$ 라 쓰고, 그 완비 국소환이 $B_{\mathrm{dR}}^+$ 다.

## 벡터다발의 기울기 분해

$$
\mathcal E\cong\bigoplus_i\mathcal O(\lambda_i),\qquad \lambda_i\in\mathbb Q
$$

기울기가 정수가 아니라 유리수인 점만 빼면 $\mathbb P^1$ 위 다발의 Grothendieck 분해와 같은 진술이고, Dieudonné–Manin 의 isocrystal 분류와도 같다. $p$ 진 Hodge 이론에서 $\varphi$ 가군을 기울기로 분해하던 것이 곡선 위 다발의 Harder–Narasimhan 분해로 나타난다.

## 기본 원소와 층화

$\mathrm{Bun_G}$ 의 점은 Kottwitz 집합 $B(G)$ 이고, $G=\mathrm{GL_n}$ 이면 isocrystal 의 동형류, 곧 기울기 다중집합이다. 기울기가 모두 같은 원소를 **기본(basic)** 이라 한다. 계수 $2$, 차수 $1$ 인 $\mathcal O(1/2)$ 와 계수 $4$, 차수 $2$ 인 $\mathcal O(1/2)^{\oplus2}$ 는 기본이고, $\mathcal O\oplus\mathcal O(1)$ 처럼 기울기가 갈라진 것은 비기본이다.

$$
\mathrm{Bun_G}=\bigsqcup_{b\in B(G)}\mathrm{Bun_G^b}
$$

각 층 $\mathrm{Bun_G^b}$ 위의 층 범주는 어떤 군 $G_b$ 의 $\mathbb Q_p$ 점들의 스무스 표현 범주와 같다. $b=1$ 이면 $G_b=G$ 이고, 기본 $b$ 이면 $G_b$ 는 $G$ 의 내부형식이며, 비기본 $b$ 이면 $G_b$ 는 $G$ 의 Levi 부분군의 내부형식이다. 국소 Langlands 가 다루는 대상 전체가 한 공간 위에 층화되어 배열된다.

## 여행 작용소

V. Lafforgue 는 함수체 위에서 자기동형 표현에 Galois 매개변수를 붙일 때 **여행 작용소(excursion operator)** 를 썼다. 한 점에서 Hecke 수정을 만들고, 그 다리들을 곡선 [기본군](fundamental-group.md)의 원소를 따라 옮긴 뒤 다시 없애는 합성이 여행 작용소다. 이 작용소들의 대수가 매개변수를 결정한다.

$p$ 진체에서는 $X_{\mathrm{FF}}$ 가 곡선 자리를 맡는다. Hecke 수정은 차수 $1$ 인 인자들의 공간 $\mathrm{Div^1}$ 의 점에서 일어나고, $\mathrm{Div^1}$ 의 기본군이 Weil 군 $W_{\mathbb Q_p}$ 다. 그래서 여행 작용소가 $W_{\mathbb Q_p}$ 의 매개변수를 낳는다.

## 정리의 범위

| 주장 | 상태 |
| --- | --- |
| 모든 $\pi$ 에 반단순 $\varphi_\pi$ 를 붙인다 | 증명됨, 임의의 $G$ |
| 토러스에서 국소 유체론과 일치하고 포물 유도와 호환된다 | 증명됨 |
| $\mathrm{GL_n}$ 에서 고전 국소 Langlands 의 반단순화와 일치 | 증명됨 |
| 꾸러미가 성분군의 표현으로 매개된다 | 주지 않음 |
| 대응이 전단사다 | 주지 않음 |

매개변수를 만드는 일과 꾸러미를 기술하는 일이 분리된다. 매개변수는 기하로 만들고, 꾸러미의 기술은 [Vogan L 꾸러미](vogan-packets.md)와 내시 이론이 맡는다.

## 범주적 국소 Langlands

기하화의 최종 형태는 등식이 아니라 범주 동치다. $G$ 가 준분열이고 Whittaker 자료를 고정했을 때 Fargues–Scholze 는 다음을 추측했다.

$$
D\bigl(\mathrm{Bun_G},\overline{\mathbb Q_\ell}\bigr)\ \simeq\ \mathrm{IndCoh_{Nilp}}\bigl(\mathrm{Par_{{}^LG}}\bigr)
$$

오른쪽은 $L$ 매개변수의 스택 위에서 멱영 특이 받침을 갖는 ind 연접층의 범주다. 기하학적 Langlands 의 진술과 형태가 같고, 곡선만 $X_{\mathrm{FF}}$ 로 바뀌었다. 추측 상태이며 토러스 같은 일부 경우에만 증명되었다.

## 기술적 기반

증명은 다이아몬드와 v 스택 위의 [에탈 코호몰로지](etale-cohomology.md)를 새로 세우는 작업 위에 있다. 매끄러운 기저 변경, 유한성, 쌍대성 같은 기본 성질이 이 범주에서 성립함을 보여야 했고, 그 작업이 논문의 상당 부분을 차지한다. $p$ 진 기하에서 대수기하의 표준적인 보조정리들을 쓸 수 있게 된 것이 이 작업의 부수적 결과다.

# 활용

## Kottwitz 추측

국소 [Shimura 다양체](shimura-varieties.md)(Rapoport–Zink 공간의 일반화)의 코호몰로지에 어떤 표현이 나타나는지를 Kottwitz 가 추측했다. 이 공간들이 $\mathrm{Bun_G}$ 의 두 층 사이의 Hecke 대응으로 실현되므로, 기하화의 틀에서 추측이 층의 함자적 성질로 번역된다. Hansen–Kaletha–Weinstein 이 이 방법으로 여러 경우를 증명했다.

## p 진 Galois 표현의 국소 조건

$p$ 진 [Galois 표현](galois-representations.md)의 국소 조건, 이를테면 [Fontaine–Mazur 추측](fontaine-mazur.md)에 나오는 de Rham 조건은 $X_{\mathrm{FF}}$ 위에서 다발을 점 $\infty$ 에서 수정하는 일로 읽힌다. 점 $\infty$ 의 완비 국소환이 $B_{\mathrm{dR}}^+$ 이기 때문이다. 필터 $\varphi$ 가군이 약허용이면 허용이라는 Colmez–Fontaine 정리도, 이렇게 수정한 다발이 기울기 $0$ 의 반안정 다발이면 자명 다발이라는 곡선 쪽 사실로 다시 증명된다.

## 고전적 군의 매개변수

대각합 공식으로 국소 Langlands 를 세우는 길은 [기본 보조정리](fundamental-lemma.md) 같은 입력이 필요하고 군마다 따로 진행된다. 기하화는 이런 입력 없이 모든 환원군에 반단순 매개변수를 붙이므로 예외군처럼 고전적으로 다루기 어려운 군에도 매개변수가 생긴다. 전역 쪽에서는 이렇게 얻은 국소 매개변수가 [Arthur 매개변수](arthur-parameters.md)의 국소 성분과 맞물리는 방식이 문제가 된다. 기하가 만든 매개변수와 대각합 공식이 만든 매개변수의 일치는 개별 군마다 확인한다.

[^1]: L. Fargues, P. Scholze, *Geometrization of the local Langlands correspondence*, arXiv:2102.13459. 곡선 자체는 L. Fargues, J.-M. Fontaine, *Courbes et fibrés vectoriels en théorie de Hodge p-adique*, Astérisque 406 (2018). 다이아몬드와 v 스택의 기반은 P. Scholze, *Étale cohomology of diamonds*, arXiv:1709.07343. 여행 작용소의 원형은 V. Lafforgue, *Chtoucas pour les groupes réductifs et paramétrisation de Langlands globale*, J. Amer. Math. Soc. **31** (2018).

# 연관 문서

## 선수지식

- [기하학적 Langlands 강령](geometric-langlands.md)
- [p 진 Hodge 이론](p-adic-hodge-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #field_theory #category_theory
