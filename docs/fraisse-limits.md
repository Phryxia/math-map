# Fraïssé 극한

# 개요

**Fraïssé 극한(Fraïssé limit)** 은 유한 구조의 족에서 그 족의 구조를 모두 부분구조로 갖는 가산 구조 하나를 만드는 구성이다. 유한 그래프를 모두 부분그래프로 갖는 가산 그래프가 있다. 그런 그래프는 여럿일 것 같지만, 조건 하나를 더 걸면 동형을 무시하고 정확히 하나다.

Fraïssé 극한은 그 조건을 유한 부분구조 사이의 동형이 전체의 자기동형으로 늘어난다는 성질로 적고, 이 성질로 가산 구조 하나를 정한다.

# 직관

유한 그래프 전부를 부분그래프로 담는 가산 그래프 $M$ 을 만들려고 한다. 유한 그래프를 $G_1, G_2, G_3, \dots$ 으로 줄 세우고 서로 겹치지 않게 늘어놓으면 $M$ 이 되지만, 겹치지 않게 놓은 것과 $G_1$ 의 한 점을 $G_2$ 의 한 점과 붙여 놓은 것은 동형이 아니다. 결과를 하나로 만들려면 점을 하나 더할 때마다 이미 있는 점 가운데 어느 것과 이을지 고르는 선택이 없어야 하므로, 고를 것이 없도록 모든 경우를 다 넣는다. 유한한 점의 집합 $A$ 와 $B$ 가 겹치지 않게 주어질 때마다, $A$ 의 모든 점과 이웃이고 $B$ 의 어느 점과도 이웃이 아닌 점이 $M$ 에 있게 한다.

이 조건을 만족하는 가산 그래프 $M$ 과 $N$ 이 있다면 점을 번갈아 대응시킬 수 있다. $M$ 에서 점 $m$ 을 집으면 이미 대응시킨 점들에 대한 $m$ 의 이웃 관계가 정해지고, 조건에 따라 $N$ 에 그 관계를 갖는 점이 있어 그것을 $m$ 의 짝으로 삼는다. $N$ 에서 집을 때도 같다. 양쪽 점을 모두 소진하면 대응이 동형사상이므로 조건을 만족하는 가산 그래프는 하나뿐이고, 이것을 Rado 그래프(Rado graph)라 한다.

$G$ 의 점을 하나씩 심되 이미 심은 점 가운데 $G$ 에서 이웃인 것을 $A$ 로 이웃이 아닌 것을 $B$ 로 두고 조건이 주는 점을 쓰면 유한 그래프를 모두 담는다는 것도 따라온다. 그래프 자리에 유한 선형순서를 넣으면 같은 구성이 유리수의 순서를 준다.

# 정의

## 나이와 세 조건

구조 $M$ 의 **나이(age)** $\mathrm{Age}(M)$ 은 $M$ 에 매장되는 유한생성 구조들의 동형류 모임이다. $(\mathbb Q,\lt)$ 와 $(\mathbb Z,\lt)$ 의 나이는 둘 다 유한 선형순서 전체이고, Rado 그래프의 나이는 유한 그래프 전체다.

유한생성 구조의 동형류 모임 $\mathcal K$ 가 **Fraïssé 족(Fraïssé class)** 이라는 것은 다음 넷을 만족한다는 뜻이다.

- 가산성. $\mathcal K$ 의 동형류가 가산 개다.
- 유전(hereditary property). $A\in\mathcal K$ 이고 $B$ 가 $A$ 의 유한생성 부분구조이면 $B\in\mathcal K$ 다.
- 결합(amalgamation property). $A\in\mathcal K$ 가 $B,C\in\mathcal K$ 에 각각 매장되면, 어떤 $D\in\mathcal K$ 와 매장 $f\colon B\to D$, $g\colon C\to D$ 가 있어 $A$ 위에서 $f$ 와 $g$ 가 같다.
- 공통 확대(joint embedding property). $B,C\in\mathcal K$ 이면 둘 다 매장되는 $D\in\mathcal K$ 가 있다.

유한 그래프 전체는 Fraïssé 족이다. 결합은 $B$ 와 $C$ 를 $A$ 에서 붙이고 $B\setminus A$ 와 $C\setminus A$ 사이에는 변을 넣지 않은 그래프 $D$ 가 준다.

## 극한

가산 구조 $M$ 이 **균질(homogeneous)** 이라는 것은 유한생성 부분구조 $A,B\subseteq M$ 사이의 동형 $h\colon A\to B$ 가 $M$ 의 자기동형으로 확장된다는 뜻이다. $(\mathbb Q,\lt)$ 는 균질이다. $(\mathbb Z,\lt)$ 는 균질이 아니다. $0\mapsto 0$, $1\mapsto 2$ 는 유한 부분구조 사이의 동형이지만, $0$ 과 $2$ 사이에는 $1$ 이 있고 $0$ 과 $1$ 사이에는 점이 없으므로 자기동형으로 늘어나지 않는다.

$\mathcal K$ 의 Fraïssé 극한은 $\mathrm{Age}(M)=\mathcal K$ 인 가산 균질 구조 $M$ 이다. 유한 선형순서 전체의 Fraïssé 극한은 $(\mathbb Q,\lt)$ 다.

## 확장 성질

$M$ 이 **확장 성질(extension property)** 을 만족한다는 것은, $A\subseteq B$ 가 $\mathcal K$ 의 구조이고 매장 $f\colon A\to M$ 이 주어질 때마다 $f$ 를 늘리는 매장 $g\colon B\to M$ 이 있다는 뜻이다. 유한 그래프의 족에서 이 성질은 직관 절의 조건, 곧 겹치지 않는 유한 집합 $A$, $B$ 마다 $A$ 의 모든 점과 이웃이고 $B$ 의 어느 점과도 이웃이 아닌 점이 있다는 조건이다.

# 성질

## 존재와 유일성

$\mathcal K$ 가 Fraïssé 족이면 Fraïssé 극한이 존재하고, 동형을 무시하고 유일하다(Fraïssé).[^1]

존재는 $\mathcal K$ 의 구조를 $B_1, B_2, \dots$ 로 줄 세우고 사슬 $M_0\subseteq M_1\subseteq\cdots$ 를 만들어 얻는다. 각 단계에서 아직 처리하지 않은 매장 요구 $A\subseteq B_n$, $f\colon A\to M_n$ 을 하나 처리해 $B_n$ 이 들어갈 자리를 결합 조건으로 만든다. 요구가 가산 개이므로 전부 처리하도록 순서를 짜고 합집합 $M=\bigcup_n M_n$ 을 취한다.

유일성은 앞뒤 논법(back-and-forth argument)이다. $M$ 과 $N$ 이 둘 다 극한이면 유한 부분동형을 $M$ 쪽 원소와 $N$ 쪽 원소에 번갈아 늘린다. 각 단계의 확장이 확장 성질로 가능하고, 두 구조가 가산이므로 원소가 모두 소진되어 동형사상이 나온다.

균질성과 확장 성질은 같은 조건이다. 균질한 $M$ 에서 확장 성질을 얻으려면 $A\subseteq B$ 와 $f\colon A\to M$ 에 대해 $\mathrm{Age}(M)=\mathcal K$ 에서 $B$ 의 사본을 $M$ 안에 잡고, 그 사본 안의 $A$ 를 $f(A)$ 로 옮기는 동형을 자기동형으로 늘린다. 반대 방향은 유한 부분동형을 앞뒤 논법으로 늘려 자기동형을 만든다.

## 이론의 성질

극한 $M$ 의 1차 이론 $T=\mathrm{Th}(M)$ 은 $\mathcal K$ 가 유한 언어의 유한 구조로 이루어지면 $\aleph_0$ 범주적($\aleph_0$-categorical)이다. 확장 성질을 매개변수 개수마다 1차 문장으로 적을 수 있고, 그 문장들이 $T$ 를 가산 모형까지 결정한다.

$T$ 는 한정사 소거(quantifier elimination)를 갖는다. $\mathcal K$ 가 매장에 닫혀 있으므로 유한 부분구조의 동형류가 완전 유형(complete type)을 정하고, 유형이 원자 논리식들로 적힌다.

## Rado 그래프

유한 그래프의 족의 Fraïssé 극한이 Rado 그래프다.

정점을 자연수로 두고 $m\lt n$ 일 때 $n$ 의 이진 전개에서 $m$ 번째 자리가 $1$ 이면 $m$ 과 $n$ 을 잇는 그래프가 Rado 그래프다. 유한 집합 $A,B$ 가 주어지면

$$
n=\sum_{a\in A}2^a+2^k,\qquad k\gt \max(A\cup B)
$$

가 요구하는 점이다. $n$ 의 이진 전개에서 $1$ 인 자리가 $A$ 의 원소와 $k$ 뿐이므로 $n$ 은 $A$ 의 모든 점과 이웃이고 $B$ 의 점과는 이웃이 아니다.

각 변을 독립적으로 확률 $1/2$ 로 넣어 가산 그래프를 만들면 확률 $1$ 로 Rado 그래프가 나온다. 확장 성질의 각 요구가 확률 $1$ 로 성립하고 요구가 가산 개이므로, 모든 요구가 함께 확률 $1$ 로 성립한다.

# 활용

- 강최소 집합의 반례. [Zilber 삼분법](zilber-trichotomy.md)의 반례는 사전차원(predimension) $\delta$ 로 유한 구조의 족을 잘라 Fraïssé 극한을 취해 얻는다. 족을 자르는 방식이 극한의 기하를 모듈러가 아니면서 체를 해석하지 않는 자리에 놓는다.
- $\aleph_0$ 범주적 구조의 분류. 유한 언어에서 $\aleph_0$ 범주적이고 한정사 소거를 갖는 가산 구조는 Fraïssé 극한으로 나타난다. 유리수의 순서, Rado 그래프, 가산 무한차원 벡터공간이 그 예다.
- [위상군](topological-groups.md)의 자기동형군. 극한의 자기동형군은 점별 수렴 위상에서 Polish 군(Polish group)이고, 확장 성질이 그 군의 조밀한 [켤레류](conjugacy-classes.md)와 극단적 순종성(extreme amenability)을 판정하는 조건을 준다.[^2]
- [1차 논리의 0-1 법칙](first-order-zero-one-law.md). 변마다 확률 $1/2$ 로 만든 유한 무작위 그래프에서 1차 문장의 성립 확률이 정점 수를 늘리면 $0$ 이나 $1$ 로 간다. Rado 그래프의 이론이 완전하다는 것이 같은 진술이다.

[^1]: R. Fraïssé, "Sur l'extension aux relations de quelques propriétés des ordres", *Ann. Sci. École Norm. Sup.* **71** (1954), 363–388. 교재 서술은 W. Hodges, *Model Theory*, Cambridge (1993), 7.1절.

[^2]: A. S. Kechris, V. G. Pestov, S. Todorcevic, "Fraïssé limits, Ramsey theory, and topological dynamics of automorphism groups", *Geom. Funct. Anal.* **15** (2005), 106–189.

# 연관 문서

## 선수지식

- [모형론](model-theory.md)

## 더 알아보기

- [1차 논리의 0-1 법칙](first-order-zero-one-law.md)

#logic #foundations #combinatorics #graph_theory
