# Peirce 법칙

# 개요

**Peirce 법칙(Peirce's law)** 은 함의만으로 적은 논리식 $((A\to B)\to A)\to A$ 다. 진리표(truth table)로 따지면 언제나 참이지만, 증명을 구성으로 읽는 [직관주의](intuitionism.md) 논리에서는 증명되지 않는다. 부정 기호 없이 함의만 쓰는 체계에서는 이 식을 공리로 더하느냐로 고전 논리(classical logic)와 직관주의 논리가 갈린다. 증명을 프로그램으로 읽으면 이 식은 계산 도중 저장해 둔 지점으로 되돌아가는 연산자의 타입이 된다.

# 직관

진리표로 확인한다. $A$ 가 참이면 식 전체가 결론 $A$ 때문에 참이다. $A$ 가 거짓이면 $A\to B$ 는 참이고, 따라서 $(A\to B)\to A$ 는 전건이 참이고 후건이 거짓인 함의라 거짓이다. 전건이 거짓인 함의는 참이므로 식 전체가 참이다.

직관주의 논리에서는 $(A\to B)\to A$ 의 증명을 받아 $A$ 의 증명을 만들어야 한다. 받은 것은 " $A\to B$ 의 증명을 주면 $A$ 의 증명을 돌려준다" 는 방법뿐이다. 그 방법을 쓰려면 $A\to B$ 의 증명, 곧 $A$ 의 증명을 $B$ 의 증명으로 바꾸는 방법을 먼저 내놓아야 하는데, $A$ 와 $B$ 가 아무 관계 없는 명제이면 그런 방법을 만들 재료가 없다. 고전 논리의 진리표 논증은 " $A$ 가 참이거나 거짓이다" 로 경우를 나눴고, 직관주의 논리는 이 나눔을 허용하지 않는다.

# 정의

## Peirce 법칙

이 식은 C. S. Peirce 가 1885년 논문에서 처음 적었다[^1]. 명제 $A,B$ 에 대해 다음 식을 **Peirce 법칙** 이라 한다.

$$
((A\to B)\to A)\to A
$$

언제나 거짓인 명제를 $\bot$(falsum)이라 쓰고, 직관주의 논리에서 $\neg A$ 는 $A\to\bot$ 의 줄임이다. $B$ 에 $\bot$ 을 넣으면 $(\neg A\to A)\to A$ 가 된다. 이것을 **consequentia mirabilis** 라 하고, " $A$ 가 아니라고 가정해 $A$ 가 나오면 $A$ 다" 라는 논법이다. 이 식도 직관주의 논리에서 증명되지 않는다.

## 함의 논리

**함의 명제논리(implicational propositional calculus)** 는 연결사로 $\to$ 하나만 쓰고 추론 규칙으로 전건 긍정(modus ponens)만 쓰는 체계다. 전건 긍정은 $A$ 와 $A\to B$ 에서 $B$ 를 얻는 규칙이다. 직관주의 함의 논리의 공리는 다음 두 공리 도식(axiom schema)이고, $A,B,C$ 자리에 어떤 식을 넣어도 공리가 된다.

$$
A\to(B\to A),\qquad (A\to(B\to C))\to((A\to B)\to(A\to C))
$$

예로 $A\to A$ 를 증명한다. 둘째 공리에 $B$ 대신 $A\to A$, $C$ 대신 $A$ 를 넣으면 다음 식이 공리다.

$$
(A\to((A\to A)\to A))\to((A\to(A\to A))\to(A\to A))
$$

첫째 공리 $A\to((A\to A)\to A)$ 에 전건 긍정을 쓰면 $(A\to(A\to A))\to(A\to A)$ 가 나온다. 첫째 공리 $A\to(A\to A)$ 에 다시 전건 긍정을 쓰면 $A\to A$ 다.

# 성질

## Kripke 모형의 반례

[직관주의 논리의 Kripke 의미론](kripke-semantics.md)에서 Peirce 법칙을 거짓으로 만드는 모형이 있다. 세계(상태) 둘 $w_0\le w_1$ 을 둔다. $w_0\le w_1$ 은 $w_1$ 이 $w_0$ 다음에 올 수 있는 세계라는 뜻이다. 함의 $C\to D$ 가 세계 $w$ 에서 성립하는 것은 $w$ 와 그 뒤의 모든 세계에서 $C$ 가 성립하면 $D$ 도 성립할 때다. $A$ 는 $w_1$ 에서만 참, $B$ 는 어디서도 참이 아니게 한다.

- $w_1$ 에서 $A$ 가 참이고 $B$ 가 거짓이므로 $A\to B$ 는 $w_1$ 에서 성립하지 않고, 따라서 $w_0$ 에서도 성립하지 않는다.
- $A\to B$ 가 어느 세계에서도 성립하지 않으므로 $(A\to B)\to A$ 는 두 세계에서 모두 성립한다.
- Peirce 법칙이 $w_0$ 에서 성립하려면 $w_0$ 에서 $A$ 가 성립해야 하는데, 그렇지 않다.

직관주의 논리에서 증명되는 식은 모든 Kripke 모형의 모든 세계에서 성립한다(건전성 정리, soundness theorem). 그러므로 Peirce 법칙은 직관주의 논리에서 증명되지 않는다.

## 배중률과의 동치

직관주의 논리 위에서 다음 세 도식(schema)은 서로를 증명한다. 배중률(law of excluded middle) $A\lor\neg A$, 이중부정 제거(double negation elimination) $\neg\neg A\to A$, Peirce 법칙.

- 배중률에서 Peirce 법칙. $(A\to B)\to A$ 를 가정하고 $A\lor\neg A$ 로 나눈다. $A$ 이면 끝이다. $\neg A$ 이면 $A$ 에서 모순이 나오므로 아무 $B$ 나 나와 $A\to B$ 가 성립한다. 얻은 $A\to B$ 를 가정 $(A\to B)\to A$ 에 넣어 $A$ 를 얻는다.
- Peirce 법칙에서 배중률. Peirce 법칙에 $A$ 대신 $A\lor\neg A$, $B$ 대신 $\bot$ 을 넣는다. 남은 일은 $\neg(A\lor\neg A)\to A\lor\neg A$ 의 증명이다. $\neg(A\lor\neg A)$ 를 가정하면 $A$ 에서 $A\lor\neg A$ 가 나와 모순이므로 $\neg A$ 이고, 여기서 $A\lor\neg A$ 가 나온다.
- 배중률에서 이중부정 제거. $\neg\neg A$ 를 가정하고 $A\lor\neg A$ 로 나눈다. $A$ 이면 끝이다. $\neg A$ 이면 가정과 모순이므로 $\bot$ 에서 $A$ 를 얻는다.
- 이중부정 제거에서 배중률. 위 둘째 항목의 논증은 배중률 없이 $\neg\neg(A\lor\neg A)$ 를 증명한다. 여기에 이중부정 제거를 쓰면 $A\lor\neg A$ 다.

## 함의 논리의 완전성

직관주의 함의 논리의 두 공리에 Peirce 법칙을 공리로 더한 체계는 고전 함의 논리와 같다. 곧 $\to$ 만으로 적힌 식 가운데 진리표로 언제나 참인 것이 전부 이 체계에서 증명된다[^2]. 부정이나 $\bot$ 이 없으므로 배중률과 이중부정 제거는 이 체계에서 적을 수 없고, Peirce 법칙을 더하는 것으로 함의만 쓰는 고전 논리를 얻는다. 같은 체계를 다른 공리로 얻을 수도 있다. Bernays–Tarski 체계는 둘째 공리 대신 $(A\to B)\to((B\to C)\to(A\to C))$ 를 쓴다[^2].

# 활용

- [Curry–Howard 대응](curry-howard.md). Griffin 은 제어 연산자(control operator) C 에 이중부정 제거 $\neg\neg A\to A$ 의 타입을 주었고, call/cc(call with current continuation)와 비슷한 연산자의 타입이 Peirce 법칙임을 같은 논문에서 보였다[^3]. call/cc 는 $(A\to B)\to A$ 타입의 함수 $f$ 를 받아, 현재 계산의 나머지, 곧 계속(continuation)을 함수 $k\colon A\to B$ 로 만들어 $f$ 에 넘긴다. $f$ 가 $k$ 를 값 $a$ 로 부르면 call/cc 를 부른 곳이 곧바로 $a$ 를 돌려받는다.
- 증명 불가능성. 어떤 고전 정리가 직관주의 논리에서 증명되지 않음을 보이려면, 직관주의 논리 안에서 그 정리로 Peirce 법칙이나 배중률을 증명하면 된다. Peirce 법칙에는 Kripke 모형의 반례가 있으므로 그 정리도 증명될 수 없다.
- 이중부정 번역. Gödel–Gentzen 번역(Gödel–Gentzen translation)은 원자식 $P$ 를 $\neg\neg P$ 로 바꾸고 함의는 그대로 두는 번역이며, 고전 논리에서 증명되는 식의 번역은 직관주의 논리에서 증명된다. Peirce 법칙을 번역한 식도 직관주의 논리에서 증명된다.

[^1]: C. S. Peirce, "On the algebra of logic: a contribution to the philosophy of notation", *American Journal of Mathematics* 7(2) (1885), 180–202. DOI 10.2307/2369451
[^2]: https://en.wikipedia.org/wiki/Implicational_propositional_calculus
[^3]: T. G. Griffin, "A formulae-as-types notion of control", *Conference Record of the 17th ACM Symposium on Principles of Programming Languages* (1990), 47–58. DOI 10.1145/96709.96714

# 연관 문서

## 선수지식

- [직관주의 논리의 Kripke 의미론](kripke-semantics.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #computation
