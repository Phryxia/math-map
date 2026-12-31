# Isbell 쌍대성

# 개요

**Isbell 쌍대성(Isbell duality)** 은 작은 범주 $\mathcal C$ 위의 전층(presheaf)과 여전층(copresheaf)을 서로 보내는 두 함자 $\mathcal O$ 와 $\mathrm{Spec}$ 이 이루는 [수반](adjunctions.md)이다[^1]. 유리수의 순서에서 아래로 닫힌 집합을 모으면 $\lbrace x\thinspace\colon\thinspace x^2\lt 2\rbrace$ 처럼 끝점이 없는 집합이 섞여 들어오고, 위로 유계인 집합의 상한을 따지려 해도 그 상한이 유리수 안에 없다. 아래 집합을 상계 전체로 보내고 상계 전체를 다시 하계 전체로 보내는 두 연산이 Isbell 쌍대성의 순서판이고, 두 번 보내도 그대로인 아래 집합만 모으면 상한이 늘 있는 완비 순서가 된다. 일반 범주에서는 같은 두 연산이 공간과 그 위의 함수 대수를 오가는 기하와 대수의 쌍대성을 하나의 꼴로 적는다.

# 직관

[Yoneda lemma](yoneda-lemma.md)는 대상 $c$ 를 전층 $\mathcal C(-,c)$ 로, 또는 여전층 $\mathcal C(c,-)$ 로 보낸다. 앞의 전층은 대상마다 $c$ 로 들어오는 사상을, 뒤의 여전층은 대상마다 $c$ 에서 나가는 사상을 모은 것이다. 표현 가능하지 않은 전층 $X$ 에 대해서도, 대상 $c$ 마다 $X$ 에서 $\mathcal C(-,c)$ 로 가는 자연변환을 모으면 집합 하나가 생기고, 이것이 여전층 $\mathcal O(X)$ 다. 거꾸로 여전층 $A$ 에서 각 $\mathcal C(c,-)$ 로 가는 자연변환을 모으면 전층 $\mathrm{Spec}(A)$ 가 된다.

순서 집합 $P$ 를 범주로 보고, 사상의 집합 대신 참과 거짓만 값으로 쓰면 전층은 아래로 닫힌 부분집합 $X$ 이고, $X$ 에서 $\mathcal C(-,c)$ 로 가는 사상이 있다는 것은 $X$ 의 모든 원소가 $c$ 이하라는 뜻이다. 그래서 $\mathcal O(X)$ 는 $X$ 의 상계 전체 $\uparrow X$ 이고, $\mathrm{Spec}$ 은 위로 닫힌 집합을 하계 전체 $\downarrow$ 로 보낸다. $X=\downarrow\uparrow X$ 인 아래 집합들을 포함관계로 모으면 [Dedekind–MacNeille 완비화](dedekind-macneille-completion.md)가 되고, $P=\mathbb Q$ 이면 양 끝에 $\pm\infty$ 를 붙인 실수 직선이 된다[^2].

# 정의

## 두 함자

$\mathcal C$ 를 작은 범주라 하자. 함자 $\mathcal C^{\mathrm{op}}\to\mathbf{Set}$ 를 **전층**, 함자 $\mathcal C\to\mathbf{Set}$ 를 **여전층** 이라 한다. 전층 $X$ 의 **Isbell 켤레(Isbell conjugate)** $\mathcal O(X)$ 는 대상 $c$ 에 자연변환의 집합을 주는 여전층이다.

$$
\mathcal O(X)(c)=\mathrm{Nat}\bigl(X,\thinspace\mathcal C(-,c)\bigr)
$$

여전층 $A$ 의 켤레 $\mathrm{Spec}(A)$ 는 다음 전층이다.

$$
\mathrm{Spec}(A)(c)=\mathrm{Nat}\bigl(A,\thinspace\mathcal C(c,-)\bigr)
$$

$c$ 에서 $c'$ 로 가는 사상은 표현 가능 함자 쪽에 합성해 두 켤레를 함자로 만든다. 두 함자는 다음 수반을 이룬다[^1].

$$
\mathcal O\dashv\mathrm{Spec}\thinspace\colon\thinspace\lbrack\mathcal C,\mathbf{Set}\rbrack^{\mathrm{op}}\rightleftarrows\lbrack\mathcal C^{\mathrm{op}},\mathbf{Set}\rbrack
$$

## 반사 전층

수반의 단위 $X\to\mathrm{Spec}\thinspace\mathcal O(X)$ 가 동형인 전층을 **반사적(reflexive)** 이라 하고, 반사 전층 전체가 이루는 범주를 $\mathcal C$ 의 **반사 완비화(reflexive completion)** 라 한다[^2]. 여전층에 대해서도 단위 $A\to\mathcal O\thinspace\mathrm{Spec}(A)$ 로 같게 정의한다. nLab 은 이런 대상을 Isbell 자기쌍대(Isbell self-dual)라 부른다[^1].

## 예: 대상 둘인 이산 범주

$\mathcal C$ 를 대상이 $a$, $b$ 둘이고 항등사상만 있는 범주라 하자. 전층은 집합 둘의 쌍 $X=(X(a),X(b))$ 이고, $\mathcal C(-,a)=(1,\varnothing)$ 이다. $X$ 에서 $(1,\varnothing)$ 로 가는 자연변환은 $X(a)\to 1$ 과 $X(b)\to\varnothing$ 의 쌍이므로, $X(b)=\varnothing$ 일 때 하나 있고 아니면 없다.

- $X=(1,\varnothing)$ 이면 $\mathcal O(X)=(1,\varnothing)=\mathcal C(a,-)$ 이고, 같은 계산으로 $\mathrm{Spec}$ 이 다시 $(1,\varnothing)$ 을 준다. 표현 가능 전층은 반사적이다.
- $X=(\varnothing,\varnothing)$ 이면 $\mathcal O(X)=(1,1)$ 이고 $\mathrm{Spec}(1,1)=(\varnothing,\varnothing)$ 이다. 시작 전층도 반사적이다.
- $X=(1,1)$ 이면 $\mathcal O(X)=(\varnothing,\varnothing)$ 이고 $\mathrm{Spec}(\varnothing,\varnothing)=(1,1)$ 이다. 끝 전층도 반사적이다.
- $X=(2,\varnothing)$ 이면 $\mathcal O(X)=(1,\varnothing)$ 이고 $\mathrm{Spec}$ 이 $(1,\varnothing)$ 을 주므로, $X$ 의 원소 둘이 하나로 합쳐져 $X$ 는 반사적이 아니다.

# 성질

## 표현 가능 함자는 고정된다

Yoneda lemma 로 $\mathrm{Spec}\bigl(\mathcal C(c,-)\bigr)\cong\mathcal C(-,c)$ 이고 $\mathcal O\bigl(\mathcal C(-,c)\bigr)\cong\mathcal C(c,-)$ 이다[^1]. 그래서 [표현 가능 함자](representable-functors.md)는 모두 반사적이고, 반사 완비화는 $\mathcal C$ 를 담는다[^2].

증명의 첫 식은 다음과 같다. 자연변환 $\mathcal C(c,-)\to\mathcal C(d,-)$ 는 Yoneda lemma 로 $\mathcal C(d,c)$ 의 원소와 일대일로 대응한다. 그러므로 $\mathrm{Spec}\bigl(\mathcal C(c,-)\bigr)(d)=\mathcal C(d,c)$ 이고, 이 대응이 $d$ 에 대해 자연스럽다.

## 작은 범주에서 계산한 반사 완비화

반사 완비화는 범주에 따라 다음과 같다[^2].

- 순서 집합의 반사 완비화는 Dedekind–MacNeille 완비화다.
- 대상이 둘 이상인 작은 이산 범주의 반사 완비화는 그 범주에 시작 대상과 끝 대상을 붙인 것이다. 정의 절의 예가 대상 둘인 경우다.
- 위수가 2 보다 큰 군 $G$ 를 대상 하나인 범주로 보면, 반사 완비화는 $G$ 에 시작 대상과 끝 대상을 붙인 것이다. 위수 2 인 군은 예외다.
- 체 $k$ 를 대상 하나의 선형 범주로 보면, 반사 완비화는 유한 차원 $k$ 벡터공간의 범주다.

## Kan 확장과 codensity monad

$\mathrm{Spec}$ 은 Yoneda 매장을 반변 Yoneda 매장을 따라 늘린 왼쪽 [Kan 확장](kan-extensions.md)이고, $\mathcal O$ 는 그 반대 방향의 것이다. Yoneda 매장의 codensity monad 는 수반이 주는 monad $\mathrm{Spec}\thinspace\mathcal O$ 와 동형이다[^1].

# 활용

- 공간과 대수의 쌍대성: nLab 은 Isbell 쌍대성을 기하와 대수 사이 쌍대성의 원형으로 소개하고, 가환 [C 스타 대수](c-star-algebras.md)와 국소 콤팩트 공간 사이의 Gelfand 쌍대성, 벡터다발과 사영 가군을 잇는 Serre–Swan 정리를 이 꼴의 예로 든다[^1]. $\mathcal O$ 가 "공간" 인 전층을 그 위의 함수들로, $\mathrm{Spec}$ 이 "대수" 인 여전층을 그 스펙트럼으로 보낸다.
- 완비화의 비교: 전층 범주는 $\mathcal C$ 의 자유 쌍대완비화이고 여전층 범주의 반대 범주는 자유 완비화다[^1]. 반사 완비화는 두 함자로 오가도 그대로인 전층만 남기고, 순서 집합에서는 그것이 Dedekind–MacNeille 완비화다.
- 이름의 유래: 이 수반은 John Isbell 의 이름을 따른다[^1]. 반사 완비화를 다룬 논문은 Isbell 의 결과를 현대 범주론의 언어로 다시 정리한다[^2].

[^1]: nLab, "Isbell duality", https://ncatlab.org/nlab/show/Isbell+duality
[^2]: "Isbell conjugacy and the reflexive completion", arXiv:2102.08290

# 연관 문서

## 선수지식

- [Yoneda lemma](yoneda-lemma.md)
- [수반](adjunctions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #order_theory #algebra
