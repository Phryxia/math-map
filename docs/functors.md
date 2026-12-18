# 함자

# 개요

**함자(functor)** 는 한 종류의 수학적 대상과 그 사이의 사상을 다른 종류의 대상과 사상으로 옮기는 대응이다. 원판과, 가운데에 구멍이 뚫린 원판이 서로 연속적으로 변형되지 않는다는 것을 그림만으로 보이기는 어렵다. 각 공간에 고리가 구멍을 감는 횟수들의 군인 [기본군](fundamental-group.md)을 대응시키면 원판에는 자명군, 구멍 뚫린 원판에는 정수군이 대응하고 두 군은 동형이 아니다. 함자는 공간 사이의 연속사상을 군 사이의 준동형으로 옮기므로 공간에 대한 질문을 군에 대한 질문으로 바꾸어 푼다.

# 직관

[벡터 공간](vector-spaces.md) $\mathbb R^2$ 에서 자기 자신으로 가는 [선형사상](linear-maps.md) $f(a,b)=(b,a)$ 에서 벡터의 덧셈과 상수배를 잊으면, 순서쌍의 집합 위의 함수 $(a,b)\mapsto(b,a)$ 가 남는다. 벡터 공간마다 바탕집합을, 선형사상마다 같은 규칙의 함수를 대응시키는 것이다. 선형사상 둘을 합성한 뒤 잊어도, 잊은 뒤 함수로 합성해도 같은 함수가 나온다.

반대 방향으로는 집합 $\lbrace p,q\rbrace$ 에 $p$, $q$ 를 기저로 하는 벡터 공간 $\mathbb R^2$ 를 대응시킨다. 함수 $\lbrace p,q\rbrace\to\lbrace r\rbrace$ 는 기저를 기저로 보내는 선형사상 $\mathbb R^2\to\mathbb R$, 곧 $(a,b)\mapsto a+b$ 로 옮겨진다. 두 경우 모두 대상을 옮기면 사상이 따라가고, 합성과 항등사상이 그대로 옮겨진다. 이런 대응을 [범주](category.md) 사이의 함자라 한다.

## 불변량

공간 $X$ 에 기본군 $\pi_1(X)$ 를 대응시키는 것은 함자다. 연속사상 $f : X \to Y$ 가 군 준동형 $\pi_1(f)$ 로 옮겨지고 합성과 항등이 보존된다. 두 공간이 위상동형이면 기본군이 동형이고, 대우로 기본군이 다르면 두 공간이 다르다. 이 논법은 함자가 동형을 동형으로 보낸다는 성질을 쓴다.

# 정의

## 공변 함자

범주 $C$ , $D$ 에 대해 **공변 함자(covariant functor)** $F : C \to D$ 는 $C$ 의 각 대상 $A$ 에 $D$ 의 대상 $F(A)$ 를, 각 사상 $f : A \to B$ 에 사상 $F(f) : F(A) \to F(B)$ 를 대응시키되 다음 두 등식을 만족하는 것이다.

$$
\begin{gathered}
F(g\circ f)=F(g)\circ F(f)\cr
F(\mathop{\mathrm{id}}\nolimits_A)=\mathop{\mathrm{id}}\nolimits_{F(A)}
\end{gathered}
$$

직관 절의 첫 대응은 벡터 공간의 범주에서 집합의 범주로 가는 공변 함자이고, 이것을 **망각 함자(forgetful functor)** 라 한다. 둘째 대응은 집합의 범주에서 벡터 공간의 범주로 가는 공변 함자이고, **자유 함자(free functor)** 라 한다.

## 반변 함자

**반변 함자(contravariant functor)** 는 각 사상 $f : A \to B$ 에 $F(f) : F(B) \to F(A)$ 를 대응시키고 다음 등식을 만족하는 대응이다. 항등사상 조건은 공변 함자와 같다.

$$
F(g\circ f)=F(f)\circ F(g)
$$

반변 함자는 반대 범주에서 출발하는 공변 함자 $C^{\mathrm{op}} \to D$ 와 같다. 벡터 공간에 쌍대공간을 대응시키는 $V \mapsto V^\ast$ 와, 집합에 멱집합을 대응시키되 사상을 역상으로 보내는 대응이 그 예다. 같은 멱집합도 직접상으로 보내면 공변, 역상으로 보내면 반변이라 서로 다른 함자다.

## Hom 함자

대상 $c$ 를 고정한 **Hom 함자(Hom functor)** $\mathop{\mathrm{Hom}}\nolimits_C(c, -)$ 는 대상 $d$ 를 집합 $\mathrm{Hom}(c, d)$ 로, 사상 $f : d \to d'$ 를 뒤에 $f$ 를 합성하는 사상으로 보내는 공변 함자다. 두 번째 변수를 고정한 $\mathop{\mathrm{Hom}}\nolimits_C(-, d)$ 는 앞에 합성하는 반변 함자다. 집합의 범주에서 $c=\lbrace\ast\rbrace$ 이면 $\mathrm{Hom}(\lbrace\ast\rbrace, A)$ 는 $A$ 의 원소와 일대일로 대응한다. [Yoneda lemma](yoneda-lemma.md) 가 이 두 함자를 다룬다.

## 충실성과 충만성

| 이름 | 조건 |
|---|---|
| 충실(faithful) | 각 hom-집합에서 단사 |
| 충만(full) | 각 hom-집합에서 전사 |
| 본질적 전사(essentially surjective) | $\mathcal D$ 의 모든 대상이 어떤 $F(c)$ 와 동형 |

서로 다른 선형사상은 함수로도 다르므로 직관 절의 망각 함자는 충실하다. 충만하지는 않다. 함수 $(a,b)\mapsto(a^2,b)$ 는 선형사상에서 오지 않는다.

# 성질

## 범주의 동치

충실, 충만, 본질적 전사를 모두 만족하면 $F$ 가 범주의 동치(equivalence of categories)를 준다. 군, 환, 벡터 공간의 망각 함자는 충실하지만 충만하지 않다. 군 준동형은 함수이지만 모든 함수가 군 준동형은 아니다.

## 동형의 보존

$f$ 의 역을 $g$ 라 하면 다음 등식이 성립한다.

$$
F(g)\circ F(f)=F(g\circ f)=F(\mathop{\mathrm{id}}\nolimits_A)=\mathop{\mathrm{id}}\nolimits_{F(A)}
$$

반대 순서도 같으므로 $F(f)$ 는 동형이다. 역은 성립하지 않는다. 모든 것을 대상 하나와 항등사상 하나뿐인 범주로 보내는 함자에서는 비가역 사상도 항등사상이 된다. 위의 충실성과 충만성은 함자가 잃는 정보의 양을 잰다.

그림의 가환성은 합성이 같다는 등식이고 함자가 합성을 보존하므로 가환 그림도 보존된다. 그래서 도형(diagram)을 작은 범주에서 오는 함자로 정의할 수 있다.

## 합성과 함자 범주

함자의 합성은 함자이고 항등 함자가 있으므로 작은 범주들과 함자들이 범주를 이룬다. $\mathcal C$ 에서 $\mathcal D$ 로 가는 함자를 대상으로, 그 사이의 [자연변환](natural-transformations.md)을 사상으로 삼으면 함자 범주(functor category) $[\mathcal C,\mathcal D]$ 가 된다.

## 망각 함자, 단조사상, 군 작용

- 망각과 자유. 군, 환, 벡터 공간에서 바탕집합으로 가는 망각 함자와, 집합에서 자유 대상으로 가는 자유 함자가 있다. 두 방향이 짝을 이루는 것이 [수반](adjunctions.md)이다.
- [부분순서](partial-orders.md) 집합을 사상이 최대 하나인 범주로 보면 함자가 단조사상(monotone map)이다. $A \le B$ 를 $F(A) \le F(B)$ 로 보내야 사상이 옮겨진다.
- 군을 대상 하나짜리 범주로 보면, 대상이 하나이고 사상이 군의 원소인 범주에서 집합의 범주로 가는 함자는 [군 작용](group-actions.md)과 같다.
- 집합에 리스트, 유한 부분집합, 확률분포를 대응시키는 구성은 모두 함자이고, 여기에 합성 규칙을 더하면 [monad](monads.md) 가 된다.

# 활용

## 불변량과 분류

대수적 위상수학(algebraic topology)은 공간의 범주에서 대수 구조의 범주로 가는 함자로 공간을 구별한다. 기본군, [호몰로지](homology.md) 군, [코호몰로지](cohomology.md) 환이 모두 함자이고, 보존하는 정보의 양이 달라 판별력이 다르다.

## 사상 대응과 극한의 보존

같은 대상 대응이라도 사상 대응이 다르면 다른 함자이므로, 구성이 사상과 어울리는 방식을 정확히 물을 수 있다. 어떤 구성이 극한을 보존하는가 하는 물음이 함자 수준의 질문이고, 답이 자연변환과 수반으로 이어진다.

## 프로그래밍

타입과 함수를 범주로 보면 제네릭 컨테이너(generic container)가 함자이고 `map` 이 사상 대응이다. 함자 법칙은 컨테이너를 그대로 두고 내용만 바꾼다는 조건이고, 이에 따라 `map(g, map(f, xs))` 를 `map(g∘f, xs)` 로 바꾸는 최적화가 안전하다[^1].

[^1]: The Stacks Project, Definition 4.2.8 (tag 001B). 대상·사상 대응과 합성·항등 보존 조건. https://stacks.math.columbia.edu/tag/001B

# 연관 문서

## 선수지식

- [범주](category.md)
- [선형사상](linear-maps.md)

## 더 알아보기

- [자연변환](natural-transformations.md)
- [단순 집합](simplicial-sets.md)
- [유도 함자](derived-functors.md)
- [층](sheaves.md)

#category_theory #algebraic_topology #computation
