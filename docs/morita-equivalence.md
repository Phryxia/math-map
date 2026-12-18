# Morita 동치

# 개요

**Morita 동치(Morita equivalence)** 는 두 환 위의 가군들이 일대일로 대응하고 가군 사이의 준동형까지 대응해서, 한 환에서 푼 가군 문제가 다른 환의 문제로 그대로 옮겨 가는 관계다. 실수 $2\times 2$ 행렬 전체의 환 $M_2(\mathbb R)$ 위의 가군을 분류하려 하면 가군이 자유가군이 아닐 수 있어서 실수 위의 벡터 공간처럼 기저의 개수로 분류할 수 없다.

그런데 $M_2(\mathbb R)$ 위의 가군은 실벡터 공간 하나를 두 벌 쌓은 것뿐이어서, 그 분류는 실벡터 공간의 차원 하나로 끝난다. Morita 이론은 두 환이 이렇게 대응하는 때를 [사영가군](projective-modules.md) 하나로 판정하고, 대응해도 바뀌지 않는 성질을 가린다.

# 직관

체 $k$ 위의 행렬환 $M_2(k)$ 가 가군 $M$ 에 작용한다고 한다. 행렬 단위 $e_{11}$ 은 $(1,1)$ 성분만 $1$ 이고 나머지가 $0$ 인 행렬이고, $e_{22}$, $e_{12}$, $e_{21}$ 도 같은 방식으로 정한다. $e_{11}+e_{22}$ 가 단위행렬이므로 $M$ 의 원소는 $e_{11}m+e_{22}m$ 으로 갈라지고, $e_{11}e_{22}=0$ 이므로 $M=e_{11}M\oplus e_{22}M$ 이다.

$e_{21}$ 은 $e_{11}M$ 을 $e_{22}M$ 으로 보내고 $e_{12}$ 는 그 반대로 보내며, 두 사상을 합성하면 $e_{12}e_{21}=e_{11}$ 이므로 항등사상이다. 그래서 $e_{22}M$ 은 $e_{11}M$ 과 같은 벡터 공간이고 $M$ 은 $V=e_{11}M$ 을 두 벌 쌓은 $V\oplus V$ 다. 행렬은 이 두 벌에 열벡터처럼 작용한다.

거꾸로 벡터 공간 $V$ 가 있으면 $V\oplus V$ 에 행렬을 열벡터처럼 곱해 $M_2(k)$ 가군을 만든다. 두 조작을 잇달아 하면 처음 대상과 동형인 것이 나오므로, $M_2(k)$ 가군과 $k$ 벡터 공간이 하나씩 짝지어진다. 단순가군은 $V=k$ 에서 오는 열벡터 공간 $k^2$ 하나뿐이고, $M_2(k)$ 자신은 두 열로 갈라 $k^2\oplus k^2$ 이다.

# 정의

## Morita 동치

환 $R$ 위의 왼쪽 [가군](modules.md)과 그 준동형이 이루는 범주를 $\mathrm{Mod}(R)$ 로 쓴다. 두 환 $R$, $S$ 에 대해 $\mathrm{Mod}(R)$ 와 $\mathrm{Mod}(S)$ 가 [자연변환](natural-transformations.md)으로 정의한 범주의 동치이면 $R$ 과 $S$ 를 **Morita 동치(Morita equivalent)** 라 한다.

직관 절의 대응에서 $F(V)=V\oplus V$ 와 $G(M)=e_{11}M$ 은 [함자](functors.md)이고 $GF(V)\cong V$, $FG(M)\cong M$ 이 자연동형이다. 그래서 $k$ 와 $M_2(k)$ 는 Morita 동치다. 같은 논증으로 모든 환 $R$ 과 $n\times n$ 행렬환 $M_n(R)$ 은 Morita 동치다.

## 사영 생성원

$R$ 가군 $P$ 가 다음 세 조건을 만족하면 **사영 생성원(progenerator)** 이라 한다.

- 유한생성이다.
- 사영가군이다.
- 생성원(generator)이다. 곧 모든 $R$ 가군이 $P$ 의 직합의 몫이다.

$R^n$ 은 사영 생성원이다. $M_2(k)$ 위에서는 열벡터 공간 $k^2$ 가 사영 생성원이다. $M_2(k)=k^2\oplus k^2$ 의 직합 성분이므로 사영이고, $M_2(k)$ 를 직합 성분으로 두므로 생성원이다.

# 성질

## Morita 정리

**Morita 정리(Morita's theorem)** 에 따르면, 두 환 $R$, $S$ 가 Morita 동치일 필요충분조건은 어떤 사영 생성원 $P$ 에 대해 $S$ 가 자기준동형환 $\mathop{\mathrm{End}}\nolimits_R(P)$ 의 반대환과 동형이라는 것이다[^1]. 이때 동치 함자는 $\mathrm{Mod}(R)$ 에서 $\mathrm{Mod}(S)$ 로 가는 다음 함자다.

$$
M\mapsto\mathop{\mathrm{Hom}}\nolimits_R(P,M)
$$

$P=R^n$ 이면 반대환이 $M_n(R)$ 이고, 위 함자는 $M$ 을 $M^n$ 으로 보낸다. 직관 절에서 $R=M_2(k)$, $P=k^2$ 로 두면 $\mathop{\mathrm{End}}\nolimits_R(P)=k$ 이고 $\mathop{\mathrm{Hom}}\nolimits_R(k^2,M)$ 이 $e_{11}M$ 이다.

Eilenberg–Watts 정리(Eilenberg–Watts theorem)에 따르면, 가군 범주 사이의 덧셈을 보존하는 동치는 모두 어떤 쌍가군 $Q$ 와 텐서곱하는 함자 $M\mapsto Q\otimes_R M$ 이다. 이 정리는 Morita 정리의 증명에서 [텐서곱](tensor-products.md)과 Hom 함자를 오가는 데 쓴다.

## 보존되는 성질

범주의 동치는 사상과 합성만으로 정의되는 성질을 보존한다. 그래서 Morita 동치인 환 사이에서 다음 다섯 가지가 대응한다.

- 단순가군, 사영가군, 단사가군, 유한생성 가군.
- 양쪽 아이디얼의 격자.
- 중심. $Z(R)\cong Z(S)$ 이다.
- 반단순성, 그리고 Noether, Artin 같은 사슬 조건.
- 사영가군의 동형류로 만든 [대수적 K 이론](algebraic-k-theory.md)의 군 $K_0$.

가환이라는 성질과 영인자가 없다는 성질은 보존되지 않는다. $k$ 는 가환인 체이고 $M_2(k)$ 는 둘 다 아니다. 가환환 둘은 중심이 자기 자신이므로 Morita 동치이면 동형이다.

# 활용

## 반단순환의 분류

Wedderburn–Artin 정리(Wedderburn–Artin theorem)에 따르면 [반단순환](semisimple-rings.md)은 나눗셈환 $D_i$ 위의 행렬환 $M_{n_i}(D_i)$ 들의 유한 곱이다. 각 $M_{n_i}(D_i)$ 는 $D_i$ 와 Morita 동치이므로, 반단순환의 가군 이론은 나눗셈환 위의 벡터 공간 이론의 곱이다.

## Brauer 군

[Brauer 군](brauer-groups.md)의 원소는 체 $K$ 위의 중심단순대수 가운데 $M_n(A)\cong M_m(B)$ 를 만족하는 $A$, $B$ 를 같은 류로 묶은 동치류다. 중심단순대수 사이에서 이 관계는 Morita 동치와 같다. 그래서 Brauer 군의 원소는 [나눗셈 대수](division-algebras.md) 하나로 대표된다.

## 군환의 블록

유한군의 [군환](group-rings.md)은 블록이라는 양쪽 아이디얼의 곱으로 갈라지고, 두 군의 블록이 Morita 동치이면 단순가군과 사영가군의 수가 같다. [Broué 추측](broue-conjecture.md)은 결손군(defect group)이 가환인 블록과 결손군의 정규화군 쪽 블록 사이에 Morita 동치보다 약한 유도 범주의 동치를 예측한다.

[^1]: K. Morita, "Duality for modules and its applications to the theory of rings with minimum condition", Science Reports of the Tokyo Kyoiku Daigaku, Section A 6 (1958), 83–142.

# 연관 문서

## 선수지식

- [사영가군](projective-modules.md)
- [자연변환](natural-transformations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#ring_theory #category_theory #algebra
