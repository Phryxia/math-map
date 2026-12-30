# Tarski 정의 불가능성 정리

# 개요

**Tarski 정의 불가능성 정리(Tarski's undefinability theorem)** 는 산술 문장이 참이라는 성질을 산술의 논리식 하나로 정의할 수 없다는 정리다[^1]. [Gödel 불완전성 정리](godel-incompleteness.md)는 문장을 수로 부호화해 "부호가 $n$ 인 문장은 증명된다" 를 산술의 논리식 $\mathrm{Pr}(n)$ 으로 적는다. 같은 방법으로 "부호가 $n$ 인 문장은 참이다" 도 적을 수 있을 것 같지만, 그런 논리식이 있으면 거짓말쟁이 문장이 산술 안에서 만들어져 모순이 난다. 이 정리는 증명 가능성과 참이 산술 안에서 서로 다르게 다뤄진다는 것을 보이고, 참을 정의하려면 더 강한 언어가 필요하다는 것을 알려 준다.

# 직관

거짓말쟁이 문장 "이 문장은 거짓이다" 를 산술로 옮겨 본다. 산술의 논리식 $\mathrm{True}(x)$ 가 "부호가 $x$ 인 문장은 참이다" 를 뜻한다고 하자. Gödel 불완전성 정리 문서의 대각선 보조정리는 어떤 한 변수 논리식 $\psi(x)$ 에 대해서도 "나는 $\psi$ 를 만족한다" 고 말하는 문장을 준다. $\psi(x)$ 를 $\neg\mathrm{True}(x)$ 로 두면 다음을 만족하는 문장 $L$ 이 생긴다.

$$
L\leftrightarrow\neg\mathrm{True}(\ulcorner L\urcorner)
$$

$L$ 이 참이면 $L$ 이 말하는 대로 $L$ 은 참이 아니고, $L$ 이 거짓이면 $\neg\mathrm{True}(\ulcorner L\urcorner)$ 가 거짓이라 $L$ 이 참이다. 어느 쪽도 될 수 없으므로 $\mathrm{True}$ 같은 논리식이 처음부터 없었던 것이다.

증명 가능성은 이런 일을 겪지 않는다. Gödel 문장 $G\leftrightarrow\neg\mathrm{Pr}(\ulcorner G\urcorner)$ 는 "참이지만 증명되지 않는다" 로 모순 없이 풀린다. 참과 증명 가능성이 다른 개념이기 때문이다.

# 정의

## 산술적 정의 가능성

산술의 언어는 $0$, $S$, $+$, $\cdot$, $=$ 와 1차 논리 기호로 된 언어이고, 표준 모형은 보통의 자연수 $\mathbb N$ 이다. 수 $n$ 에 대해 $\bar n$ 은 $0$ 에 $S$ 를 $n$ 번 쓴 항이고, 문장 $A$ 의 부호(Gödel 수)를 $\ulcorner A\urcorner$ 로 쓴다.

자연수의 집합 $X$ 가 다음을 만족하는 한 변수 논리식 $\varphi(x)$ 를 가지면 $X$ 를 **산술적으로 정의 가능(arithmetically definable)** 하다고 한다.

$$
n\in X\iff\mathbb N\models\varphi(\bar n)
$$

예를 들어 짝수의 집합은 $\exists y\thinspace(x=y+y)$ 로 정의된다. 증명 가능한 문장의 부호들의 집합도 $\mathrm{Pr}(x)$ 로 정의된다.

## 정리

$\mathbb N$ 에서 참인 산술 문장의 부호들의 집합은 산술적으로 정의 가능하지 않다[^1]. 곧 모든 문장 $A$ 에 대해 다음을 만족하는 논리식 $\mathrm{True}(x)$ 는 없다.

$$
\mathbb N\models\mathrm{True}(\ulcorner A\urcorner)\leftrightarrow A
$$

# 성질

## 증명

$\mathrm{True}(x)$ 가 위 조건을 만족한다고 하자. 대각선 보조정리를 $\neg\mathrm{True}(x)$ 에 쓰면 Robinson 산술 Q 에서 $L\leftrightarrow\neg\mathrm{True}(\ulcorner L\urcorner)$ 가 증명되는 문장 $L$ 이 있다. $\mathbb N$ 은 Q 의 모형이므로 이 동치는 $\mathbb N$ 에서 참이다. 한편 가정에서 $\mathbb N\models\mathrm{True}(\ulcorner L\urcorner)\leftrightarrow L$ 이다. 둘을 이으면 $\mathbb N\models L\leftrightarrow\neg L$ 이고, 이것은 어떤 구조에서도 참일 수 없다. ∎

증명은 산술의 성질을 거의 쓰지 않는다. 쓰인 것은 언어에 부정이 있고, 문장을 부호화할 수 있으며, 대각선 보조정리가 성립한다는 세 가지다. 그래서 이 세 조건을 갖춘 해석된 언어라면 어느 것에서나 그 언어 문장의 참을 그 언어 안에서 정의할 수 없다[^1].

## 불완전성으로 가는 짧은 길

$T$ 가 공리를 알고리즘으로 나열할 수 있고 거짓 문장을 증명하지 않는 산술 이론이라 하자. $T$ 의 정리들의 부호 집합은 $\mathrm{Pr}\_T$ 로 정의되고, 참인 문장들의 부호 집합은 정의되지 않는다. 그러므로 두 집합은 같지 않다. $T$ 의 정리는 모두 참이므로, 참이지만 $T$ 에서 증명되지 않는 문장이 있다. 이것은 $T$ 가 건전하다는 가정 아래의 제1불완전성 정리다.

## 산술적 계층과의 관계

참의 집합이 정의 가능하지 않다는 것은 [산술적 계층](arithmetical-hierarchy.md)으로도 보인다. 참의 집합이 어떤 단계의 논리식으로 정의된다면, 모든 산술적 집합이 "그 집합을 정의하는 논리식에 수를 넣은 문장이 참이다" 로 정의되어 그 단계 근처로 모두 내려온다. 그러면 계층이 무너지는데, Post 정리(Post's theorem)는 계층의 단계가 모두 다르다는 것을 보여 준다[^1].

## 더 강한 언어에서의 정의

정리는 산술의 참을 산술 안에서 정의할 수 없다고 할 뿐, 더 강한 이론에서 정의하는 것은 막지 않는다. 1차 Peano 산술의 참은 [2차 산술](second-order-arithmetic.md)에서 정의할 수 있고, 2차 산술의 참은 1차 [ZFC 공리계](zfc-axioms.md)에서 정의할 수 있다[^1]. 한 언어의 의미론을 정의하는 메타언어는 그 대상 언어에 없는 원시 개념이나 공리를 가져야 하고, 그래서 대상 언어보다 표현력이 커야 한다[^1].

# 활용

- 참과 증명의 구별. 산술에서 증명 가능성은 계산으로 확인할 수 있는 구문 개념이라 논리식으로 적히고, 참은 의미 개념이라 적히지 않는다. 불완전성 정리가 다루는 것은 앞의 것이고, 이 정리가 다루는 것은 뒤의 것이다.
- 대각선 논법의 한 예. [Lawvere 고정점 정리](lawvere-fixed-point-theorem.md)는 Cantor 정리, Russell 역설과 함께 이 정리를 한 꼴의 대각선 논법으로 묶는다. 고정점 없는 사상 노릇을 부정이 한다.
- 언어의 단계. 한 언어의 참은 그보다 강한 메타언어에서 정의되고, 그 메타언어의 참은 다시 더 강한 언어에서 정의된다.

[^1]: Tarski's undefinability theorem, Wikipedia. Tarski 가 1933 년 폴란드어 논문에서 발표하고 1936 년 독일어판 "Der Wahrheitsbegriff in den formalisierten Sprachen" 을 냈으며, Gödel 은 1930 년에 이미 이 사실을 알았다는 것. https://en.wikipedia.org/wiki/Tarski%27s_undefinability_theorem

# 연관 문서

## 선수지식

- [Gödel 불완전성 정리](godel-incompleteness.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations
