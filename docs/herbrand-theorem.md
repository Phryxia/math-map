# Herbrand 정리

# 개요

**Herbrand 정리(Herbrand's theorem)** 는 "모든 $x$ 에 대해" 꼴의 논리식들이 모순인지를, 변수에 구체적인 항을 넣은 식들이 명제 논리에서 모순인지로 바꿔 물을 수 있다는 정리다. "모든 $x$ 에 대해 $P(x)$" 와 "모든 $x$ 에 대해 $P(f(x))$ 가 아니다" 가 함께 참일 수 있는지 묻는다고 하자. 첫 식의 $x$ 에 $f(c)$ 를, 둘째 식의 $x$ 에 $c$ 를 넣으면 $P(f(c))$ 와 그 부정이 나와 명제 논리만으로 모순이 보인다. Herbrand 정리는 모순인 식들에서는 이런 대입이 유한 개로 반드시 찾아진다는 것을 보여, 컴퓨터가 대입을 차례로 시도해 모순을 찾는 근거가 된다.

# 직관

[1차 논리](first-order-logic.md)의 논리식 집합이 만족 불가능(unsatisfiable)함을 보이려 한다. 그 식들을 모두 참으로 만드는 구조(structure), 곧 모형(model)이 하나도 없다는 주장이므로 모든 구조를 살펴야 하는데, 정의역이 될 수 있는 집합에는 제한이 없다.

작은 집합을 하나 본다. $\forall x\thinspace P(x)$ 와 $\lnot P(c)$ 가 함께 참일 수는 없다. 첫 식의 $x$ 에 상수 $c$ 를 넣으면 $P(c)$ 가 되고, 둘째 식과 더하면 명제 수준에서 모순이다. 정의역이 무엇인지 묻지 않고 항 하나를 대입해 끝났다.

이 방법이 통한 까닭은 $c$ 가 언어에 있는 항이기 때문이다. 그러면 정의역을 아예 언어의 항으로 둔다. 상수 기호와 함수 기호로 만들 수 있는 변수 없는 항 전체를 정의역으로 삼으면, 해석에서 정할 것은 술어 기호마다 참거짓을 배정하는 일뿐이다. 구조를 고르는 문제가 항에 대입하는 문제로 바뀐다.

# 정의

## Herbrand 전체와 Herbrand 기저

언어 $L$ 의 변수 없는 항을 닫힌 항(closed term, ground term)이라 하고, 닫힌 항 전체를 **Herbrand 전체(Herbrand universe)** 라 한다. $L$ 에 상수 기호가 없으면 하나를 더해 이 집합이 비지 않게 한다. 개요의 언어처럼 상수 $c$, 함수 기호 $f$, 술어 기호 $P$ 가 있으면 Herbrand 전체는 $\lbrace c, f(c), f(f(c)),\dots\rbrace$ 다.

인수가 모두 닫힌 항인 원자식을 기본 원자식(ground atom)이라 하고, 기본 원자식 전체를 **Herbrand 기저(Herbrand base)** 라 한다. 같은 언어에서 Herbrand 기저는 $\lbrace P(c), P(f(c)), P(f(f(c))),\dots\rbrace$ 다.

## Herbrand 해석

정의역이 Herbrand 전체이고, 상수 기호 $c$ 는 항 $c$ 자신으로, 각 함수 기호 $f$ 는 항 $t_1,\dots,t_n$ 을 항 $f(t_1,\dots,t_n)$ 으로 보내는 연산으로 해석되는 구조를 **Herbrand 해석(Herbrand interpretation)** 이라 한다. 항의 해석이 이렇게 고정되므로 Herbrand 해석은 참인 기본 원자식의 집합, 곧 Herbrand 기저의 부분집합과 일대일로 대응한다. 부분집합 $\lbrace P(f(c))\rbrace$ 는 $P(f(c))$ 만 참이고 $P(c)$, $P(f(f(c)))$ 등은 거짓인 해석이다. 식의 집합 $S$ 를 모두 만족하는 Herbrand 해석을 $S$ 의 Herbrand 모형(Herbrand model)이라 한다.

## 기본 사례

$C(\bar x)$ 가 한정사 없는 식이고 $\bar x=(x_1,\dots,x_n)$ 이 $C$ 에 나타나는 변수 전체일 때, 전칭 문장(universal sentence) $\forall x_1\cdots\forall x_n\thinspace C(\bar x)$ 의 각 $x_i$ 에 닫힌 항 $t_i$ 를 대입한 $C(t_1,\dots,t_n)$ 을 **기본 사례(ground instance)** 라 한다. 기본 사례에는 한정사도 변수도 없으므로 명제 논리의 식으로 다룰 수 있다. 개요의 $\forall x\thinspace\lnot P(f(x))$ 에 $x=c$ 를 넣은 $\lnot P(f(c))$ 가 기본 사례다.

# 성질

## 정리

등호를 쓰지 않는 언어에서, 전칭 문장들의 집합 $S$ 에 대해 다음 셋이 동치다[^1].

1. $S$ 가 모형을 갖는다.
2. $S$ 가 Herbrand 모형을 갖는다.
3. $S$ 의 기본 사례 전체가 명제 논리로 만족 가능하다.

등호가 있으면 이 동치가 깨진다. 함수 기호 $f$ 가 있는 언어에서 $\lbrace\forall x\thinspace(x=c)\rbrace$ 는 원소 하나짜리 모형을 갖지만, Herbrand 해석에서는 $f(c)$ 와 $c$ 가 서로 다른 항이어서 $f(c)=c$ 가 거짓이므로 Herbrand 모형이 없다.

증명은 다음과 같다. 2 에서 1 은 Herbrand 모형이 모형이므로 성립한다. 1 에서 3 은 이렇다. 모형 $\mathcal M$ 이 $\forall\bar x\thinspace C(\bar x)$ 를 만족하므로 각 $C(\bar t)$ 도 $\mathcal M$ 에서 참이고, 그 참거짓은 기본 원자식의 값만으로 정해진다. 따라서 기본 원자식마다 $\mathcal M$ 에서의 값을 주는 할당이 모든 기본 사례를 참으로 만든다. 3 에서 2 는 이렇다. 명제 수준의 만족 할당에서 참인 기본 원자식의 집합으로 Herbrand 해석을 세운다. Herbrand 해석의 정의역 원소는 닫힌 항뿐이므로, $\forall\bar x\thinspace C(\bar x)$ 가 그 해석에서 참이라는 것은 모든 기본 사례 $C(\bar t)$ 가 참이라는 것과 같다.

## 반박 판본과 유한성

따름정리(corollary). $S$ 가 만족 불가능이면 기본 사례의 유한 부분집합이 이미 명제 논리로 만족 불가능하다.

명제 논리의 콤팩트성 정리(compactness theorem)에 따르면 명제식의 집합은 모든 유한 부분집합이 만족 가능할 때에만 만족 가능하다. $S$ 가 만족 불가능하면 정리에 따라 기본 사례 전체가 명제 논리로 만족 불가능하고, 콤팩트성 정리에 따라 그 가운데 유한 개만으로 이미 모순이 나온다. 이것이 위 따름정리의 증명이다. 그래서 반박은 유한 개의 기본 사례로 끝난다.

## Skolem 표준형과의 결합

정리는 전칭 문장에 대한 것이라 존재 한정사가 있는 식에는 바로 쓸 수 없다. 기본 사례는 변수에 닫힌 항을 넣어 만드는데, 존재 한정사가 묶은 변수에는 어느 항을 넣어야 하는지 정해지지 않기 때문이다. [한정사 표준형](prenex-normal-form.md)을 거쳐 존재 한정사를 그 앞의 전칭 변수에 대한 새 함수 기호로 바꾼 Skolem 표준형(Skolem normal form)으로 옮기면 접두부가 $\forall$ 만으로 남는다. $\forall x\thinspace\exists y\thinspace R(x,y)$ 는 $\forall x\thinspace R(x,g(x))$ 가 된다. 이 변환은 동치 변환이 아니지만 만족 가능성을 보존하므로 반박에는 영향이 없다.

## 반결정 가능성

닫힌 항을 길이 순으로 나열해 $n$ 번째 단계까지 만든 기본 사례를 모으고, 그 유한 집합이 만족 불가능한지 진리표로 판정하는 절차를 생각한다. 진리표 판정은 매 단계 유한 시간에 끝난다. $S$ 가 만족 불가능이면 위 따름정리가 그 유한 단계의 존재를 보장하므로 절차가 멈춘다. 만족 가능이면 절차가 멈추지 않을 수 있다.

식 $\varphi$ 가 타당한지는 $\lnot\varphi$ 의 Skolem 표준형이 만족 불가능한지와 같다. 그 표준형에 위 절차를 돌리면 $\varphi$ 가 타당할 때 절차가 멈추므로, 1차 논리의 타당한 식 전체는 열거 가능(recursively enumerable)하다. [계산 가능성](computability.md)의 용어로는 타당성 판정이 반결정 가능(semi-decidable)하다. 타당성이 결정 가능하지 않다는 것은 이 정리에서 나오지 않고 따로 증명된다(Church 정리).

# 활용

- [결의법](resolution.md)의 반박 완전성(refutation completeness) 증명은 이 정리로 1차 논리의 만족 불가능성을 명제 수준으로 내린 뒤, 명제 수준의 유도를 변수가 있는 절(clause)의 유도로 올린다(lifting).
- 기본 사례를 차례로 만들어 명제 수준 판정기에 넘기면 그대로 자동 정리 증명(automated theorem proving) 절차가 된다. 단일화(unification)를 쓰는 결의법은 이 열거를 필요한 대입만으로 줄인 것이다.
- 1차 논리의 Gödel 완전성 정리(Gödel's completeness theorem)를 Henkin 의 방법으로 증명할 때도 무모순 집합에서 닫힌 항으로 정의역을 만든다. 다만 새 상수를 더하고 등호로 묶인 항을 한 원소로 합친다는 점이 Herbrand 해석과 다르다.
- [모형론](model-theory.md)에서 닫힌 항의 해석만으로 원소가 모두 얻어지는 구조, 곧 항 모형(term model)의 예로 Herbrand 해석이 나온다.

[^1]: Melvin Fitting, *First-Order Logic and Automated Theorem Proving*, 2nd ed., Springer (1996), ISBN 978-0-387-94593-4, DOI 10.1007/978-1-4612-2360-3, 5.4절(Herbrand 모형)과 8.6절(Herbrand 정리).

# 연관 문서

## 선수지식

- [한정사 표준형](prenex-normal-form.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #computation
