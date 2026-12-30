# Kleene 실현성

# 개요

**Kleene 실현성(Kleene realizability)** 은 산술 문장마다 그 문장을 "실현하는" 자연수를 정해, [직관주의](intuitionism.md) 논리의 증명을 프로그램으로 읽는 해석이다. 직관주의의 BHK 해석(Brouwer–Heyting–Kolmogorov interpretation)은 $A\to B$ 의 증명이 $A$ 의 증명을 $B$ 의 증명으로 바꾸는 구성이라고 말하지만, 구성이 무엇인지는 정하지 않는다. Kleene 은 1945년에 구성을 [계산 가능성](computability.md)의 프로그램 번호로 정했다.[^1] 그러면 직관주의 산술에서 증명한 $\forall x\thinspace\exists y\thinspace A(x,y)$ 에서 $x$ 를 넣으면 $y$ 를 내는 프로그램을 꺼낼 수 있다.

# 직관

문장 $\forall x\thinspace\exists y\thinspace(y=x+1)$ 을 보자. BHK 해석으로 이 문장의 증명은 각 $x$ 에 대해 $y$ 와 그 $y$ 가 맞다는 증명을 주는 구성이다. 이 구성을 "입력 $m$ 을 받아 $m+1$ 을 내는 프로그램" 으로 적으면 구성이라는 말이 자연수 하나, 곧 프로그램의 번호가 된다.

$A\vee B$ 의 증명은 어느 쪽인지의 지정과 그쪽의 증명이므로, 지정을 $0$ 이나 $1$ 로 적고 그쪽의 증명을 짝지으면 된다. 이렇게 연결사마다 무엇을 숫자로 적을지 정한 것이 실현성이다.

이 해석에서 배중률 $\forall x\thinspace(H(x)\vee\neg H(x))$ 를 보자. $H(x)$ 는 " $x$ 번 프로그램이 입력 $x$ 에서 멈춘다" 를 적은 산술 논리식이다. 이 문장을 실현하는 수는 각 $x$ 에 대해 $0$ 이나 $1$ 을 골라 내는 프로그램을 담아야 하므로, [정지 문제](halting-problem.md)를 푸는 프로그램이 된다. 그런 프로그램은 없으므로 이 문장은 실현되지 않고, 직관주의 산술에서 증명되지 않는다.

# 정의

## 실현

$e$ 번 프로그램을 입력 $m$ 에 돌린 값을 $\varphi_e(m)$ 으로 쓴다. 두 자연수 $n,m$ 은 고정한 원시재귀 짝짓기 함수로 수 하나 $(n,m)$ 에 담는다. 자연수 $n$ 이 산술 문장을 **실현한다(realize)** 는 것을 논리식의 구조에 대한 재귀로 정한다.[^2]

| 문장 | 실현하는 수 |
| --- | --- |
| 원자식 $s=t$ | $s=t$ 가 참일 때 아무 수나 |
| $A\wedge B$ | 짝 $(n,m)$, $n$ 이 $A$ 를, $m$ 이 $B$ 를 실현 |
| $A\vee B$ | 짝 $(n,m)$, $n=0$ 이면 $m$ 이 $A$ 를, $n=1$ 이면 $m$ 이 $B$ 를 실현 |
| $A\to B$ | $A$ 를 실현하는 모든 $m$ 에 대해 $\varphi_n(m)$ 이 정의되고 $B$ 를 실현하는 $n$ |
| $\exists x\thinspace A(x)$ | 짝 $(n,m)$, $m$ 이 $A(n)$ 을 실현 |
| $\forall x\thinspace A(x)$ | 모든 $m$ 에 대해 $\varphi_n(m)$ 이 정의되고 $A(m)$ 을 실현하는 $n$ |

$\neg A$ 는 $A\to 0=1$ 로 읽는다. $0=1$ 을 실현하는 수는 없으므로, $\neg A$ 를 실현하는 수가 있는 것은 $A$ 를 실현하는 수가 없는 것과 같다. 이때는 아무 수나 $\neg A$ 를 실현한다.

직관 절의 문장 $\forall x\thinspace\exists y\thinspace(y=x+1)$ 은, 입력 $m$ 에 짝 $(m+1,0)$ 을 내는 프로그램의 번호 $e$ 가 실현한다. $\varphi_e(m)=(m+1,0)$ 이고, $0$ 은 참인 원자식 $m+1=m+1$ 을 실현하기 때문이다.

## Heyting 산술

**Heyting 산술(Heyting arithmetic, HA)** 은 [Peano 공리](peano-axioms.md)의 1차 산술과 공리가 같고, 고전 논리 대신 직관주의 논리를 쓰는 이론이다. 배중률 $A\vee\neg A$ 를 공리로 두지 않는다.

# 성질

## 건전성

HA 가 문장 $A$ 를 증명하면 $A$ 를 실현하는 수가 있다.[^2] 증명은 HA 의 증명의 길이에 대한 귀납이다. 공리마다 실현하는 수를 직접 주고, 추론 규칙마다 앞 문장들의 실현자로 뒤 문장의 실현자를 계산하는 프로그램을 준다. 이 증명은 실현자를 실제로 만들어 내므로, 증명에서 프로그램을 꺼내는 절차가 된다.

직관 절의 배중률 사례는 실현되지 않으므로, 건전성의 대우로 HA 에서 증명되지 않는다.

## 선언 성질과 존재 성질

HA 가 $A\vee B$ 를 증명하면 HA 는 $A$ 나 $B$ 가운데 하나를 증명한다. HA 가 $\exists x\thinspace A(x)$ 를 증명하면 어떤 자연수 $n$ 에 대해 HA 가 $A(n)$ 을 증명한다.[^2] 실현자의 첫 성분이 어느 쪽인지, 어느 수인지를 알려 주기 때문이다.

## 실현되지만 증명되지 않는 문장

건전성의 역은 성립하지 않는다. 실현되지만 HA 에서 증명되지 않는 고전 정리가 있고, 명제 논리의 도식 가운데에도 있다. 이것은 Rose 가 처음 보였다.[^2]

# 활용

- 프로그램 추출. 실현성은 증명에서 프로그램을 꺼내는 증명 채굴(proof mining)의 방법 가운데 하나이고, Rocq 같은 증명 보조기가 실현성으로 프로그램을 추출한다.[^2]
- 변형 실현성. Kreisel 의 변형 실현성(modified realizability)은 실현자의 언어로 타입이 붙은 람다 계산을 쓴다. 이 해석으로 Markov 원리가 직관주의 논리에서 유도되지 않음을 보인다.[^2]
- [Curry–Howard 대응](curry-howard.md)과 같은 생각을 산술에서 편다. 증명이 프로그램이고 명제가 그 프로그램의 명세라는 대응을, 자연수와 프로그램 번호로 구체화한다.
- 실현성 토포스. 실현성은 실현성 토포스(realizability topos)를 거쳐 [토포스](topos-theory.md) 이론과 이어진다.[^2]

[^1]: S. C. Kleene, "On the interpretation of intuitionistic number theory", Journal of Symbolic Logic 10(4) (1945), 109–124.

[^2]: Realizability, Wikipedia, https://en.wikipedia.org/wiki/Realizability

# 연관 문서

## 선수지식

- [직관주의](intuitionism.md)
- [계산 가능성](computability.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #computation
