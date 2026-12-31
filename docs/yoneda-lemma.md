# Yoneda lemma

# 개요

**Yoneda lemma** 는 한 대상을 그 대상으로 들어오는 사상 전체로 알 수 있다는 [범주](category.md)론의 정리다. 예로 집합 $A$ 의 원소는 한 점 집합에서 $A$ 로 가는 함수와 일대일로 대응하고, 군 $G$ 의 원소는 $\mathbb Z$ 에서 $G$ 로 가는 준동형과 일대일로 대응한다. 이 정리는 이런 대응을 모든 대상으로 넓혀, 두 대상으로 들어오는 사상들이 같은 방식으로 대응하면 두 대상이 동형임을 보인다.

# 직관

[부분순서](partial-orders.md) $1\le 2\le 3$ 을 범주로 보면, 대상 $2$ 로 들어오는 사상은 $1\to 2$ 와 $2\to 2$ 둘이고 대상 $3$ 으로 들어오는 사상은 셋이다. 들어오는 사상이 있는 대상을 모으면 $2$ 에서는 $\lbrace 1,2\rbrace$, $3$ 에서는 $\lbrace 1,2,3\rbrace$ 이 나와서 두 대상이 구별된다. 각 대상은 자기 아래에 있는 원소의 모임으로 정해진다.

$\mathbf{Set}$ 에서 한 점 집합 $1$ 에서 $A$ 로 가는 사상은 $A$ 의 원소와 같고, 군의 범주에서 $\mathbb Z$ 에서 나가는 준동형은 원소 하나를 고르는 것과 같다. $X$ 에서 $A$ 로 가는 사상을 모두 모은 것을 $h_A(X)$ 라 쓰면, $X$ 를 바꿀 때 $h_A$ 는 [함자](functors.md)가 된다. $A$ 의 항등사상을 $1_A$ 로 쓴다. $h_A$ 에서 다른 함자 $F$ 로 가는 [자연변환](natural-transformations.md) $\alpha$ 는 성분이 많지만 $\alpha_A(1_A)$ 하나로 전부 결정된다. $h_A(X)$ 의 원소 $f:X\to A$ 는 $h_A(f)$ 를 $1_A$ 에 적용한 결과이고, 자연성이 $\alpha$ 와 $h_A(f)$ 의 교환을 요구하므로 $\alpha_X(f)$ 가 $F(f)(\alpha_A(1_A))$ 로 강제된다.

```mermaid
graph TD
  I["id_A ∈ h_A(A)"] -->|"alpha_A"| U["u = alpha_A(id_A) ∈ F(A)"]
  I -->|"h_A(f)"| F1["f ∈ h_A(X)"]
  U -->|"F(f)"| V["F(f)(u) ∈ F(X)"]
  F1 -->|"alpha_X"| V
```

사각형의 가환성이 자연성이고, 왼쪽 위에서 오른쪽 아래로 가는 두 길이 같다는 것이 $\alpha_X(f)=F(f)(u)$ 다.

# 정의

## 표현 가능 함자

$\mathcal C$ 를 국소적으로 작은(locally small) 범주, $A$ 를 $\mathcal C$ 의 대상이라 하자. $A$ 로 향하는 사상들이 다음 반변 함자를 이룬다.

$$
h_A(X)=\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(X,A)
$$

$f:X\to Y$ 에 대해 $h_A(f):h_A(Y)\to h_A(X)$ 는 앞합성 $g\mapsto g\circ f$ 다. 어떤 함자가 이런 꼴과 자연동형이면 **표현 가능(representable)** 하다고 하고 $A$ 를 그 표현 대상이라 한다. 직관 절의 부분순서에서 $h_2(X)$ 는 $X\le 2$ 이면 원소가 하나, 아니면 공집합이다. 집합의 범주에서 $h_{\lbrace 0,1\rbrace}(X)$ 는 $X$ 에서 $\lbrace 0,1\rbrace$ 로 가는 함수의 집합이고, $X$ 의 부분집합과 일대일로 대응한다.

## 정리

반변 함자 $F:\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ 에 대해 다음 전단사가 있으며 $A$ 와 $F$ 양쪽에 대해 자연적(natural)이다.

$$
\mathrm{Nat}(h_A,F)\cong F(A)
$$

이 전단사가 **Yoneda lemma** 다. 대응은 자연변환 $\alpha$ 를 $\alpha_A(1_A)$ 로 보낸다.

집합의 범주에서 $A$ 를 한 점 집합 $1$ 로 두면 $h_1(X)$ 는 $X$ 의 원소와 대응하고, 정리는 $h_1$ 에서 $F$ 로 가는 자연변환이 $F(1)$ 의 원소 하나로 정해진다고 말한다.

# 성질

## 증명

$u\in F(A)$ 가 주어지면 $f:X\to A$ 에 대해 $\alpha_X(f)=F(f)(u)$ 로 자연변환을 정의한다. 함자가 합성을 보존하므로 성분들이 자연성을 만족한다. 거꾸로 $\alpha$ 가 주어지면 $u=\alpha_A(1_A)$ 로 두고 자연성 사각형을 $1_A$ 에 적용하면 모든 $f$ 에서 위 식이 강제된다. 두 구성이 서로 역이므로 전단사다.

증명에 쓰인 것은 함자성과 자연성뿐이고 구체적인 범주의 성질은 쓰지 않으므로 결론이 모든 범주에서 성립한다.

## Yoneda 매장

$F=h_B$ 로 두면 다음 전단사를 얻는다.

$$
\mathrm{Nat}(h_A,h_B)\cong\mathop{\mathrm{Hom}}\nolimits_{\mathcal C}(A,B)
$$

따라서 $A\mapsto h_A$ 로 주어지는 함자 $\mathcal C\to\lbrack\mathcal C^{\mathrm{op}},\mathbf{Set}\rbrack$ 는 충만(full)하고 충실(faithful)하다. 이 함자를 **Yoneda 매장(Yoneda embedding)** 이라 하며, 임의의 범주를 함자 범주 안에 충실하게 넣을 수 있다.

따름 결과로 $h_A\cong h_B$ 이면 $A\cong B$ 다. 각 $X$ 에서 집합 $h_A(X)$ 와 $h_B(X)$ 의 크기만 같은 것으로는 부족하고 모든 사상과 양립하는 자연동형이 있어야 한다.

## 보편 성질의 유일성

보편 성질로 정의된 대상은 대개 어떤 함자를 표현한다. 곱 $A\times B$ 는 $X\mapsto\mathrm{Hom}(X,A)\times\mathrm{Hom}(X,B)$ 를 표현하고, 집합 $S$ 위의 자유군은 망각 함자 $U$ 의 왼쪽 수반으로 공변 함자 $X\mapsto\mathop{\mathrm{Hom}}\nolimits_{\mathbf{Set}}(S,U(X))$ 를 표현한다.

표현 대상이 동형을 무시하고 유일하다는 것은 Yoneda 매장의 충실성에서 나온다. 두 대상 사이에 사상을 만들고 합성이 항등임을 확인하는 절차를 되풀이하지 않아도 된다.

부분순서 집합의 범주에서 $h_A$ 는 $A$ 이하인 원소들의 집합이고, Yoneda 매장은 원소를 그 아래집합으로 보내는 사상이다. 순서를 아래집합의 포함으로 복원할 수 있다는 것이 이 범주의 Yoneda lemma 이고, [격자](order-lattices.md) 이론에서 순서집합을 아래집합의 격자 안에 넣는 표준 매장이 이 구성이다.

## 공변판과 밀도

공변 함자 $F:\mathcal C\to\mathbf{Set}$ 와 $h^A(X)=\mathrm{Hom}(A,X)$ 에 대해서도 다음 꼴의 전단사가 성립한다.

$$
\mathrm{Nat}(h^A,F)\cong F(A)
$$

화살표 방향만 뒤집으면 되므로 별개의 정리가 아니다. 모든 준층(presheaf)은 표현 가능한 것들의 쌍대극한으로 쓸 수 있고, 이를 co-Yoneda lemma 또는 밀도 정리(density theorem)라 한다. [표현 가능 함자](representable-functors.md)가 함자 범주를 생성한다는 뜻이다.

# 활용

- 함자적 관점. 대수기하에서 스킴을 각 환에 그 환 위의 점들을 대응시키는 함자로 다룬다. [모듈라이 공간](moduli-space.md)은 분류 문제를 표현하는 대상으로 정의되고, 그 존재는 해당 함자의 표현 가능성 문제가 된다. 표현 가능하지 않을 때 스택(stack)으로 확장하는 것도 같은 틀 안에 있다.
- 계산의 축약. 자연변환 전체 대신 한 대상의 한 원소만 보면 된다. [코호몰로지](cohomology.md) 연산의 분류, 자유 대상의 구성, [수반](adjunctions.md)의 존재 판정이 이 축약을 쓰고, 수반 함자 정리(adjoint functor theorem)도 각 대상마다 어떤 함자가 표현 가능한지를 묻는 형태로 서술된다.
- 프로그래밍. 연속 전달 방식(continuation-passing style)의 변환 $(\forall r.\thinspace (a\to r)\to r)\cong a$ 가 Yoneda lemma 의 특수한 경우다. 자유 [monad](monads.md) 구성, lens 의 여러 표현이 동등하다는 사실, 함자를 감싸 map 연산의 합성을 지연시키는 Yoneda 변환이 같은 정리의 적용이다[^1].

[^1]: Emily Riehl, *Category Theory in Context*, §2.2. Yoneda lemma 와 Yoneda 매장의 full faithfulness. https://emilyriehl.github.io/files/context.pdf

# 연관 문서

## 선수지식

- [자연변환](natural-transformations.md)

## 더 알아보기

- [표현 가능 함자](representable-functors.md)
- [수반](adjunctions.md)
- [Isbell 쌍대성](isbell-duality.md)

#category_theory #order_theory #algebra #theorem
