# Lawvere 이론

# 개요

**Lawvere 이론(Lawvere theory)** 은 군, 환, Boole 대수 같은 등식 이론(equational theory)을 [범주](category.md)로 옮긴 것이다[^1]. 등식 이론을 연산과 공리의 목록으로 적으면 어떤 연산을 기본으로 고를지가 문제가 된다. [Boole 대수](boolean-algebras.md)를 $\land,\neg,1$ 로 적든 $\lor,\neg,1$ 로 적든 같은 구조를 가리키는데, 목록으로는 둘이 다른 이론이다. Lawvere 이론은 고른 연산 대신 그 연산들로 만들 수 있는 모든 항을 사상으로 모은다. 그러면 두 목록이 같은 범주를 주고, 구조는 그 범주에서 집합의 범주로 가는 [함자](functors.md)가 된다.

# 직관

[군](groups.md)의 연산 $\cdot$, ${}^{-1}$, $e$ 와 군 공리를 놓고 범주 $L$ 을 만든다.

- 대상은 자연수 $0,1,2,\dots$ 다. 대상 $n$ 은 변수 $x_1,\dots,x_n$ 을 쓸 수 있다는 표시다.
- 사상 $n\to 1$ 은 변수 $x_1,\dots,x_n$ 으로 만든 항이다. 군 공리로 같다고 증명되는 두 항은 같은 사상이다. 그래서 $x_1x_2$ 와 $x_2x_1$ 은 다른 사상이고, $x_1x_1^{-1}$ 과 $e$ 는 같은 사상이다.
- 사상 $n\to m$ 은 그런 항 $m$ 개의 순서쌍이다.
- 합성은 대입이다. $g\colon 1\to 2$ 를 순서쌍 $(x_1,x_1^{-1})$ 로, $f\colon 2\to 1$ 을 항 $x_1x_2$ 로 두면, $f\circ g$ 는 $f$ 의 $x_1,x_2$ 자리에 $x_1,x_1^{-1}$ 을 넣은 항 $x_1x_1^{-1}$ 이고 이것은 사상 $e\colon 1\to 1$ 과 같다.

이 범주에서 대상 $n$ 은 대상 $1$ 을 $n$ 번 [곱](limits-colimits.md)한 것이다. 사영 $n\to 1$ 이 항 $x_i$ 이고, 항 $m$ 개를 받으면 그 순서쌍 하나로 이어지기 때문이다.

이제 유한 곱을 보존하는 함자 $M\colon L\to\mathbf{Set}$ 을 생각한다. $G=M(1)$ 로 두면 곱을 보존하므로 $M(n)=G^n$ 이다. 사상 $x_1x_2\colon 2\to 1$ 은 함수 $G^2\to G$ 로 가는데, 이것이 $G$ 의 곱셈이다. 결합법칙은 두 항 $(x_1x_2)x_3$ 와 $x_1(x_2x_3)$ 가 $L$ 에서 같은 사상이라는 사실이다. $M$ 은 같은 사상을 같은 함수로 보내므로 $G$ 의 곱셈은 결합법칙을 만족한다. 다른 공리도 같은 이유로 성립하므로 $G$ 는 군이다.

두 함자 $M,N$ 사이의 [자연변환](natural-transformations.md) $\alpha$ 는 성분 $\alpha_1\colon M(1)\to N(1)$ 으로 정해진다. 곱을 보존하므로 $\alpha_n$ 은 $\alpha_1$ 을 성분마다 쓴 함수이기 때문이다. 사상 $x_1x_2$ 에서 자연성 조건을 쓰면 $\alpha_1(gh)=\alpha_1(g)\alpha_1(h)$ 이다. 그래서 자연변환은 군 준동형이다.

# 정의

$\aleph_0$ 을 유한집합 $\lbrace 1,\dots,n\rbrace$ 들과 그 사이의 함수들로 된 범주라 하자. 유한집합의 범주에서 크기마다 집합 하나만 남긴 것이다.

**Lawvere 이론** 은 유한 곱을 가지는 작은 범주 $L$ 과, 대상에서 항등이고 유한 곱을 보존하는 함자 $I\colon\aleph_0^{\mathrm{op}}\to L$ 의 쌍이다[^1]. $\aleph_0^{\mathrm{op}}$ 에서 $n$ 은 $1$ 을 $n$ 번 곱한 것이므로, $L$ 의 대상도 모두 대상 $1$ 의 거듭제곱이다. $I$ 는 함수 $\lbrace 1,\dots,m\rbrace\to\lbrace 1,\dots,n\rbrace$ 을 사영들을 고르고 겹치는 사상 $n\to m$ 으로 보낸다. 직관 절에서 함수 $i\mapsto f(i)$ 는 변수들의 순서쌍 $(x_{f(1)},\dots,x_{f(m)})$ 으로 간다.

유한 곱을 가지는 범주 $C$ 에서 $L$ 의 **모형(model)** 은 유한 곱을 보존하는 함자 $L\to C$ 이다. 모형 사이의 사상은 함자 사이의 자연변환이다[^1]. $L$ 의 모형과 그 사상이 이루는 범주를 $\mathrm{Mod}(L,C)$ 로 쓴다.

두 Lawvere 이론 사이의 사상은 유한 곱을 보존하고 두 함자 $I$ 와 맞물리는 함자다[^1]. Lawvere 이론과 그 사상은 범주를 이룬다[^1].

예를 들어 직관 절의 $L$ 이 군의 Lawvere 이론이고, $\mathrm{Mod}(L,\mathbf{Set})$ 은 군과 군 준동형의 범주와 동치다. 대상 $0$ 은 빈 곱, 곧 끝 대상이고, 사상 $0\to 1$ 은 변수 없는 항이다. 군의 이론에서는 $e$ 로 만든 항이 모두 $e$ 와 같으므로 사상 $0\to 1$ 은 $e$ 하나다.

# 성질

## 연산의 선택과 무관함

사상 $n\to 1$ 은 연산들로 만들 수 있는 모든 $n$ 변수 항을 등식으로 묶은 것이다. 그래서 두 연산 목록이 서로를 항으로 정의할 수 있고 그 정의 아래 공리가 서로 증명되면, 두 목록은 동형인 Lawvere 이론을 준다. 개요의 Boole 대수에서 $x\lor y$ 는 $\neg(\neg x\land\neg y)$ 이고 $x\land y$ 는 $\neg(\neg x\lor\neg y)$ 이므로 두 목록이 같은 이론을 준다.

## 자유 모형

$L$ 의 대상 $n$ 에서 나가는 hom 함자 $L(n,-)\colon L\to\mathbf{Set}$ 은 곱을 보존하므로 $\mathbf{Set}$ 에서의 모형이다. 모형 $M$ 으로 가는 자연변환은 [Yoneda 보조정리](yoneda-lemma.md)에 따라 $M(n)=M(1)^n$ 의 원소와 일대일로 대응한다. 곧 $L(n,-)$ 에서 $M$ 으로 가는 모형 사상은 $M(1)$ 의 원소 $n$ 개를 고르는 것과 같다. 그래서 $L(n,-)$ 은 원소 $n$ 개로 생성된 자유 모형이고, 그 바탕 집합은 $L(n,1)$, 곧 $n$ 변수 항 전체다. 군의 이론에서 $L(n,1)$ 은 생성원 $n$ 개의 자유군이다.

## Monad 와의 대응

망각 함자 $\mathrm{Mod}(L,\mathbf{Set})\to\mathbf{Set}$, $M\mapsto M(1)$ 은 자유 모형을 만드는 왼쪽 [수반](adjunctions.md)을 가진다. 이 수반이 주는 [monad](monads.md) $T$ 는 유한집합 $n$ 에서 $T(n)=L(n,1)$ 이다. 무한집합 $X$ 위의 항은 변수를 유한 개만 쓰므로, $T(X)$ 는 $X$ 의 유한 부분집합들 위의 $T$ 값으로 정해진다. 이런 monad 를 유한 monad(finitary monad)라 한다. 거꾸로 $\mathbf{Set}$ 위의 유한 monad $T$ 에서 $L(n,m)$ 을 $\lbrace 1,\dots,m\rbrace$ 에서 $T(\lbrace 1,\dots,n\rbrace)$ 로 가는 함수의 집합으로 두면 Lawvere 이론이 나온다. 두 구성을 차례로 하면 처음과 동형인 것이 돌아오고, $T$ 의 Eilenberg–Moore 대수가 $L$ 의 모형과 같다([Kleisli 범주와 Eilenberg–Moore 범주](kleisli-eilenberg-moore.md)).

유한하지 않은 monad 는 Lawvere 이론으로 적을 수 없다. 멱집합 monad 의 대수는 임의의 부분집합에 상한이 있는 순서집합인데, 무한 개의 원소를 받는 연산이 필요하므로 유한 변수 항으로 적히지 않는다.

## 변형

정렬을 여럿 둔 다정렬(multisorted) Lawvere 이론, 무한 곱을 허락하는 무한 Lawvere 이론, 유한 곱 이론(finite-product theory)이 있다[^1].

# 활용

- 모형을 $\mathbf{Set}$ 밖에서 잡는다. 같은 군의 이론의 모형을 위상 공간과 연속 함수의 범주에서 잡으면 위상군이고, 매끄러운 다양체의 범주에서 잡으면 Lie 군이다[^1]. 공리를 다시 적지 않고 모형을 놓는 범주만 바꾼다.
- 이론 사이의 사상은 모형 사이의 망각 함자를 준다. 아벨군의 이론에서 환의 이론으로 가는 사상은 덧셈 쪽 연산을 보내는 함자이고, 환의 모형에 이 함자를 앞에 붙여 합성하면 덧셈군이 나온다. 이론의 사상 $F\colon L\to L'$ 에 대해 $M\mapsto M\circ F$ 가 $\mathrm{Mod}(L',C)\to\mathrm{Mod}(L,C)$ 이다.
- [Enriched 범주](enriched-categories.md) 위로 옮긴 Lawvere 이론이 있다[^1].

[^1]: "Lawvere theory", Wikipedia, https://en.wikipedia.org/wiki/Lawvere_theory. 유한 곱을 가지는 작은 범주와 대상에서 항등인 함자로 쓴 정의, 유한 곱을 보존하는 함자로서의 모형과 자연변환으로서의 모형 사상, 이론 사이의 사상과 이론의 범주, 고전 군과 위상군과 Lie 군의 예, 다정렬과 무한 Lawvere 이론과 유한 곱 이론, Lawvere 의 1963 년 박사논문 "Functorial Semantics of Algebraic Theories" 와 Power 의 1999 년 논문 "Enriched Lawvere theories" 를 다룬다.

# 연관 문서

## 선수지식

- [극한과 쌍대극한](limits-colimits.md)
- [Monad](monads.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #algebra
