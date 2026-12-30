# Grothendieck 위상

# 개요

**Grothendieck 위상(Grothendieck topology)** 은 [범주](category.md)의 각 대상마다 어떤 사상들의 모임을 덮개로 셀지 정해, 열린집합이 없는 곳에서도 [층](sheaves.md)의 조건을 쓰게 하는 구조다. 대수다양체의 코호몰로지를 복소 다양체처럼 국소 조각에서 계산하려 하면, 복소 해석의 국소 동형에 해당하는 étale 사상은 열린 부분집합의 포함이 아니어서 보통의 층 조건에 넣을 수 없다. Grothendieck 위상은 이런 사상을 덮개의 조각으로 허락하고, 층의 붙이기 조건을 조각 사이의 당김으로 적어 이 문제를 다룬다.[^1]

# 직관

위상 공간 $X$ 의 열린집합 $U$ 가 열린집합 $U_i$ 들로 덮여 있다고 하자. 층의 조건이 쓰는 것은 포함 사상 $U_i\to U$ 와 겹침 $U_i\cap U_j$ 뿐이다. 열린집합의 범주에서 $U_i\cap U_j$ 는 두 포함 사상 $U_i\to U$, $U_j\to U$ 의 당김(pullback)이다. 그래서 "어느 사상족이 $U$ 를 덮는가" 만 정해 주면, 열린집합이 아닌 대상과 포함이 아닌 사상으로도 같은 조건을 적을 수 있다.

덮개라고 부를 사상족이 지켜야 할 것도 열린 덮개에서 읽힌다. $U$ 의 덮개를 더 작은 열린집합 $V\subseteq U$ 로 자르면 $V$ 의 덮개가 된다. 덮개의 조각을 다시 덮개로 나눈 것은 원래 $U$ 의 덮개다. $U$ 자신 하나로 된 족은 $U$ 를 덮는다. Grothendieck 위상의 세 공리가 이 셋이다.

# 정의

## 체

범주 $\mathcal C$ 의 대상 $X$ 위의 **체(sieve)** 는 공역이 $X$ 인 사상들의 모임 $S$ 로, $f\colon Y\to X$ 가 $S$ 에 들고 $g\colon Z\to Y$ 가 아무 사상이면 $f\circ g$ 도 $S$ 에 드는 것이다. 이것은 [표현 가능 함자](representable-functors.md) $\mathrm{Hom}(-,X)$ 의 부분함자와 같다.[^1] 공역이 $X$ 인 사상 전체를 **최대 체(maximal sieve)** 라 한다.

사상 $h\colon W\to X$ 를 따라 체 $S$ 를 당긴 것은 $W$ 위의 체 $h^\ast S=\lbrace g\colon V\to W \mid h\circ g\in S\rbrace$ 다.

위상 공간 $X$ 의 열린집합 범주에서 $U$ 위의 체는 $U$ 의 열린 부분집합들의 모임으로, 원소의 열린 부분집합을 다시 원소로 담는 것이다. $V\subseteq U$ 를 따라 당기면 원래 모임의 원소 가운데 $V$ 에 든 것만 남는다.

## Grothendieck 위상과 사이트

대상 $X$ 마다 $X$ 위의 체 가운데 **덮개 체(covering sieve)** 를 정한 것 $J$ 가 다음을 만족하면 **Grothendieck 위상** 이라 한다.[^1]

- 당김 안정(base change). $S$ 가 $X$ 를 덮으면 모든 $h\colon W\to X$ 에 대해 $h^\ast S$ 가 $W$ 를 덮는다.
- 국소성(local character). $S$ 가 $X$ 를 덮고, $X$ 위의 체 $R$ 가 $S$ 의 모든 사상 $f$ 에 대해 $f^\ast R$ 이 덮개이면 $R$ 도 $X$ 를 덮는다.
- 항등(identity). 최대 체는 $X$ 를 덮는다.

Grothendieck 위상을 정한 범주를 **사이트(site)** 라 한다.

열린집합 범주에서 $U$ 위의 체가 덮개라는 것을 그 체가 담은 열린집합들의 합집합이 $U$ 인 것으로 정하면 Grothendieck 위상이 된다.[^1] 세 공리를 확인한다. 합집합이 $U$ 인 모임에서 $V\subseteq U$ 에 든 원소만 남기면, $V$ 의 점 $p$ 는 원래 모임의 어떤 $U_i$ 에 들고 $U_i\cap V$ 가 남은 모임에 들므로 합집합이 $V$ 다. 국소성에서 $R$ 의 원소를 $U_i$ 안에서만 보아도 $U_i$ 를 덮고 $U_i$ 들이 $U$ 를 덮으므로 $R$ 의 합집합이 $U$ 다. 최대 체는 $U$ 자신을 담는다.

## 덮개족으로 적기

체 대신 공역이 같은 사상족 $\lbrace U_i\to X\rbrace$ 를 덮개로 정할 수도 있다. 이것을 **Grothendieck 준위상(Grothendieck pretopology)** 이라 하고, 다음을 요구한다.[^1]

- 덮개족의 사상과 아무 사상의 올곱(fibered product)이 있다.
- 덮개족을 아무 사상을 따라 당기면 덮개족이다.
- 덮개족의 각 조각을 다시 덮개족으로 덮어 합성한 족은 덮개족이다.
- 동형사상 하나로 된 족은 덮개족이다.

덮개족을 담는 체를 모두 덮개로 정하면 준위상이 Grothendieck 위상을 낳는다. 올곱이 있는 범주에서는 모든 Grothendieck 위상이 이렇게 얻어진다.[^1]

## 사이트 위의 층

전층 $F\colon\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ 와 $X$ 위의 체 $S$ 를 둔다. $S$ 의 사상 $f\colon Y\to X$ 마다 원소 $x\_f\in F(Y)$ 를 주되, $g\colon Z\to Y$ 마다 $F(g)(x\_f)=x\_{f\circ g}$ 이면 이 모임을 $S$ 위의 **양립하는 족(compatible family)** 이라 한다. 모든 덮개 체 $S$ 의 모든 양립하는 족에 대해 $F(f)(x)=x\_f$ 를 모든 $f\in S$ 에서 만족하는 $x\in F(X)$ 가 정확히 하나 있으면 $F$ 를 **층** 이라 한다. 그런 $x$ 가 많아야 하나이면 **분리 전층(separated presheaf)** 이라 한다.[^1]

열린집합 범주에서 양립하는 족은 덮개의 조각마다 단면을 주되 더 작은 열린집합으로 제한한 값이 서로 맞는 것이고, 이 조건이 [층](sheaves.md) 문서의 붙이기 조건과 같다. 겹침 $U_i\cap U_j$ 는 $U_i$ 와 $U_j$ 둘의 열린 부분집합이어서 두 조각에서 내려온 값이 같아야 하기 때문이다.

# 성질

## 가장 거친 위상과 가장 고운 위상

최대 체만 덮개로 두면 Grothendieck 위상이 되고, 이것을 **비이산 위상(chaotic topology)** 이라 한다. 최대 체의 양립하는 족은 항등 사상에서의 값 $x\_{\mathrm{id}}$ 하나로 정해지므로 모든 전층이 층이다.[^1]

모든 체를 덮개로 두는 것은 **이산 위상(discrete topology)** 이다.[^1] 빈 체도 덮개이고 빈 체 위의 양립하는 족은 하나뿐이므로, 층 $F$ 에서는 모든 $F(X)$ 가 원소 하나다.

## 표준 위상

모든 표현 가능 전층 $\mathrm{Hom}(-,X)$ 가 층이 되는 Grothendieck 위상 가운데 가장 고운 것을 **표준 위상(canonical topology)** 이라 한다. 표현 가능 전층이 모두 층인 위상을 **준표준(subcanonical)** 이라 하고, 쓰이는 사이트는 대부분 준표준이다.[^1]

## 층의 범주

사이트 위의 층 전체가 이루는 범주가 Grothendieck [토포스](topos-theory.md)다. 위상 공간의 열린집합 범주에서 얻는 토포스는 그 공간 위의 층의 범주다.

# 활용

- Zariski 사이트와 étale 사이트. 스킴의 열린 몰입 가운데 함께 전사인 족을 덮개로 두면 Zariski 위상이, 함께 전사인 étale 사상족을 덮개로 두면 étale 위상이 된다. étale 위상은 Zariski 위상보다 곱고, [에탈 코호몰로지](etale-cohomology.md)가 이 사이트 위의 층 코호몰로지로 정의된다.[^1]
- 다른 코호몰로지. 같은 틀로 평탄 위상과 결정 위상 위의 코호몰로지를 정의하고, [강체해석공간](rigid-analytic-spaces.md)은 허용 덮개만 인정하는 Grothendieck 위상을 쓴다.[^1]

[^1]: Wikipedia, "Grothendieck topology", https://en.wikipedia.org/wiki/Grothendieck_topology

# 연관 문서

## 선수지식

- [층](sheaves.md)
- [표현 가능 함자](representable-functors.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #topology #number_theory
