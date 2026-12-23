# 자연변환

# 개요

**자연변환(natural transformation)** 은 같은 두 [범주](category.md) 사이의 두 [함자](functors.md)를 대상마다 사상 하나로 잇되, 그 이음이 원래 범주의 모든 사상과 어긋나지 않는 것이다. 유한차원 [벡터 공간](vector-spaces.md)과 그 쌍대공간은 차원이 같아 동형이지만 그 동형은 기저를 골라야 정해지고, 벡터 공간과 이중쌍대공간 사이의 동형은 아무것도 고르지 않고 만들어진다. 자연변환은 두 번째 동형처럼 선택 없이 모든 공간에서 한꺼번에 정해지는 대응을 모든 선형사상과 맞바꿀 수 있다는 조건으로 정의해, 첫 번째 동형과 구별한다.

# 직관

## 선택 없이 만들어지는 대응

$V$ 에서 $V^\ast$ 로 가려면 기저를 정해야 하고 기저를 바꾸면 대응도 바뀌므로 이 동형은 [선형사상](linear-maps.md)들과 일관되게 어울리지 않는다. $V$ 에서 $V^{\ast\ast}$ 로 가는 대응은 $v$ 를 $\varphi \mapsto \varphi(v)$ 로 보내면 되고 선택이 필요 없다. 전자는 자연동형이 아니고 후자는 자연동형이다.

## 자연성 사각형

$C$ 의 사상 $f$ 를 먼저 따라간 뒤 옮기는 것과, 옮긴 뒤 $D$ 쪽에서 따라가는 것이 같아야 한다.

```mermaid
graph LR
  Fc["F(c)"] -->|"alpha_c"| Gc["G(c)"]
  Fc -->|"F(f)"| Fc2["F(c')"]
  Gc -->|"G(f)"| Gc2["G(c')"]
  Fc2 -->|"alpha_{c'}"| Gc2
```

대상마다 아무 사상이나 고르면 이 사각형이 닫히지 않는다. 사각형이 모든 $f$ 에 대해 닫힌다는 것은 대응이 각 대상을 따로 보고 정해진 것이 아니라 구조 전체를 보고 정해졌다는 뜻이다.

# 정의

## 성분과 자연성

$C$ 와 $D$ 를 범주, $F, G : C \to D$ 를 함자라 하자. **자연변환** $\alpha : F \Rightarrow G$ 는 $C$ 의 각 대상 $c$ 마다 $D$ 의 사상 $\alpha_c : F(c) \to G(c)$ 를 지정하되 $C$ 의 모든 사상 $f : c \to c'$ 에 대해 다음 등식을 만족하는 것이다.

$$
\alpha_{c'}\circ F(f)=G(f)\circ\alpha_c
$$

$\alpha_c$ 를 $\alpha$ 의 $c$ **성분(component)** 이라 한다. 모든 성분이 동형사상이면 $\alpha$ 를 **자연동형(natural isomorphism)** 이라 한다.

집합 $X$ 를 멱집합 $P(X)$ 로, 함수 $h$ 를 직접상 $P(h)$ 로 보내는 함자 $P$ 와 항등 함자 사이에서, $\eta_X(x)=\lbrace x\rbrace$ 는 자연변환이다. $X=\lbrace 1,2\rbrace$, $Y=\lbrace a\rbrace$, $h(1)=h(2)=a$ 이면 $P(h)(\eta_X(1))=\lbrace a\rbrace=\eta_Y(h(1))$ 이다. 직관 절의 $v\mapsto(\varphi\mapsto\varphi(v))$ 는 유한차원 벡터 공간 위에서 항등 함자와 이중쌍대 함자 사이의 자연동형이다.

## 두 가지 합성

- $\alpha : F \Rightarrow G$ 와 $\beta : G \Rightarrow H$ 의 **수직 합성(vertical composition)** $\beta \circ \alpha$ 는 $c$ 성분을 $\beta_c \circ \alpha_c$ 로 두어 정의한다.
- $C \to D$ 위의 $\alpha : F \Rightarrow G$ 와 $D \to E$ 위의 $\beta : H \Rightarrow K$ 의 **수평 합성(horizontal composition)** $\beta \ast \alpha$ 는 $c$ 성분을 $K(\alpha_c) \circ \beta_{F(c)}$ 로 두어 정의한다.

## 함자 범주

$C$ 에서 $D$ 로 가는 함자들을 대상으로, 자연변환들을 사상으로, 수직 합성을 합성으로 삼은 범주 $[C, D]$ 를 **함자 범주(functor category)** 라 한다. 항등 자연변환은 각 성분이 항등사상인 것이다.

# 성질

## 역과 합성

자연동형의 성분별 역 $\alpha_c^{-1}$ 도 자연성을 만족해 $G \Rightarrow F$ 인 자연변환이 된다. 그래서 함자 범주의 동형이 자연동형이다. 두 자연성 사각형을 이으면 수직 합성의 자연성이 나온다. $\beta$ 의 자연성에 따르면 수평 합성의 두 표현 $K(\alpha_c) \circ \beta_{F(c)}$ 와 $\beta_{G(c)} \circ H(\alpha_c)$ 는 같다.

두 합성은 교환법칙(interchange law)을 만족하고, 이 구조로 범주·함자·자연변환이 2-범주(2-category)를 이룬다.

## 자연동형과 범주의 동치

함자 $F : C \to D$ 와 $G : D \to C$ 에 대해 $GF \cong \mathrm{id}_C$ 이고 $FG \cong \mathrm{id}_D$ 인 자연동형이 있으면 두 범주는 동치다. 이 조건은 대상이 일대일 대응하는 범주의 동형보다 약하다. 두 범주가 같다고 할 때 실제로 쓰는 것은 거의 언제나 동치다.

## 예와 반례

- 멱집합. 집합 $X$ 를 $P(X)$ 로, 함수를 직접상으로 보내는 함자 $P$ 에 대해 $\eta_X(x) = \lbrace x\rbrace$ 는 항등 함자에서 $P$ 로 가는 자연변환이다. $P(h)(\eta_X(x)) = \lbrace h(x)\rbrace = \eta_Y(h(x))$ 이므로 사각형이 닫힌다.
- 이중쌍대. $V \mapsto V^{\ast\ast}$ 는 유한차원 벡터 공간 위에서 항등 함자와 자연동형이다. $V \mapsto V^\ast$ 는 반변 함자라 항등 함자와 비교할 수 없고, 차원이 같다는 사실로 만든 동형은 기저 선택에 의존해 자연성이 깨진다.
- 행렬식. 가환환 $R$ 에 $\mathrm{GL}(n,R)$ 을 대응시키는 함자와 단원군 $R^\times$ 를 대응시키는 함자 사이에서 $\det$ 은 자연변환이다. 환 준동형을 성분별로 적용한 뒤 [행렬식](determinants.md)을 재나 행렬식을 잰 뒤 준동형을 적용하나 같다. 행렬식 공식이 환에 의존하지 않는다는 말의 정확한 형태다.
- 역행렬. $A \mapsto A^{-1}$ 은 곱의 순서를 뒤집어 군 준동형이 아니므로, 군에 값을 갖는 함자 $R\mapsto\mathrm{GL}(n,R)$ 에서 자기 자신으로 가는 자연변환이 아니다. 집합 사이의 사상으로만 보면 환 준동형이 역행렬을 보존하므로 자연변환이다.

## 다형성과 자연성

리스트를 뒤집는 `reverse` 는 원소가 무엇인지 보지 않고 위치만 다루므로 `map f (reverse xs) = reverse (map f xs)` 가 항상 성립한다. List 함자에서 자기 자신으로 가는 자연변환이다.

값을 들여다보는 연산은 자연변환이 아니다. $x\gt 1$ 인 원소만 남기는 연산은 $xs=[0,1,2]$ 와 $f(x)=x+10$ 에서 `map f` 를 먼저 하면 $[10,11,12]$ 를, 나중에 하면 $[12]$ 를 준다. 원소를 $f$ 로 옮기면 조건을 만족하는 원소가 달라진다. 타입 변수에 대해 다형인 함수는 원소를 들여다볼 수 없으므로 대체로 자연변환이다.

## 범주론의 기본 구성

- [Yoneda lemma](yoneda-lemma.md)는 hom 함자에서 나가는 자연변환 전체를 한 원소로 분류한다.
- [수반](adjunctions.md)의 unit 과 counit 은 자연변환이고 삼각항등식은 그들의 합성에 대한 조건이다.
- [극한과 쌍대극한](limits-colimits.md)의 원뿔(cone)은 상수 함자에서 도형 함자로 가는 자연변환이다.
- [모노이드 범주](monoidal-categories.md)의 결합자(associator)와 단위자(unitor)는 자연동형이다.

# 활용

- 구성의 일관성. 이 동형이 표준적이다, 이 공식은 좌표에 의존하지 않는다, 이 최적화는 언제나 안전하다 같은 문장이 모두 어떤 자연변환의 자연성으로 진술된다. 증명할 것이 사각형 하나로 고정된다.
- 이론 사이의 대응. [호몰로지](homology.md) 이론의 연결 준동형, 대수적 구성의 표준 사상, 표현론의 지표 대응이 자연변환으로 서술된다. 사상이 모든 경우에 동시에 정의된다는 점이 정리의 진술을 짧게 만든다.
- 프로그램 변환. 컨테이너의 구조만 바꾸는 함수(뒤집기, 앞뒤 자르기, 리스트를 옵션으로 바꾸기)는 자연변환이고 자연성 등식이 컴파일러의 재작성 규칙이 된다. `map` 을 자연변환 앞으로 옮기거나 뒤로 미루는 변환이 그래서 안전하다[^1].

[^1]: Emily Riehl, *Category Theory in Context*, §1.4 (Definition 1.4.1·1.4.3, Example 1.4.4). 자연변환, 자연동형, singleton 및 double-dual 예시. https://emilyriehl.github.io/files/context.pdf

# 연관 문서

## 선수지식

- [함자](functors.md)

## 더 알아보기

### 범주론의 기본 구성

- [Yoneda lemma](yoneda-lemma.md)
- [수반](adjunctions.md)
- [극한과 쌍대극한](limits-colimits.md)
- [End 와 coend](ends-coends.md)

### 구조와 응용

- [모노이드 범주](monoidal-categories.md)
- [무한 범주](infinity-categories.md)
- [Morita 동치](morita-equivalence.md)

#category_theory #algebra #linear_algebra #computation
