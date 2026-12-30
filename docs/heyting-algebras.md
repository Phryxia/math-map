# Heyting 대수

# 개요

**Heyting 대수(Heyting algebra)** 는 유계 [격자](order-lattices.md)에 함의 연산을 하나 더 붙인 대수 구조다. 어느 쪽인지 실제로 보일 수 있을 때만 " $p$ 이거나 $q$" 를 참으로 치는 논리에서는, " $p$ 이거나 $p$ 가 아니다" 를 증명하지 않는다. Heyting 대수는 이런 논리의 명제들을 원소로 놓고 "그리고", "또는", "이면" 을 연산으로 두어, 어떤 명제가 이 논리에서 증명되는지를 대수 계산으로 판정한다.

# 직관

고전 명제논리의 [Boole 대수](boolean-algebras.md)에서 함의는 부정으로 환원된다.

$$
a \to b \thickspace=\thickspace \neg a \vee b
$$

격자에서 $a\wedge b$ 는 $a$, $b$ 의 만남(가장 큰 공통 아래), $a\vee b$ 는 이음(가장 작은 공통 위)이고, 최소원을 $0$, 최대원을 $1$ 로 쓴다. 보수를 가정할 수 없으면 함의를 따로 특징지어야 한다. $a \to b$ 는 $a$ 와 만나도 $b$ 를 넘지 않는 원소들 중 최대 원소이고, 부정은 $\neg a=a\to 0$ 곧 $a$ 와 만나면 $0$ 이 되는 최대 원소다. 실직선의 열린집합에서 $A$ 를 0 을 뺀 실직선이라 하면 여집합이 한 점이고 그 안의 가장 큰 열린집합은 공집합이므로 $\neg A=\varnothing$ 이고 $A\vee\neg A$ 가 전체가 아니다.

여집합을 취하면 열린집합 밖으로 나가므로 안쪽으로 잘라 들여야 하고, 그 과정에서 경계가 버려진다. 이렇게 배중률이 성립하지 않는 논리가 [직관주의 논리](intuitionism.md)이고, Heyting 대수는 그 논리의 명제들이 이루는 구조다.

# 정의

## 상대 의사보수

$(H, \wedge, \vee, 0, 1)$ 이 최소원 $0$ 과 최대원 $1$ 을 가지는 격자라 하자. 원소 $a$ 와 $b$ 에 대해

$$
\forall x \in H:\quad x \wedge a \le b \iff x \le c
$$

를 만족하는 $c$ 를 $b$ 에 대한 $a$ 의 **상대 의사보수(relative pseudo-complement)** 라 하고 $a \to b$ 로 쓴다. 실직선의 열린집합에서 $U=(0,2)$, $V=(1,3)$ 이면 $U\to V$ 는 $U$ 와 겹친 부분이 $V$ 안에 드는 가장 큰 열린집합 $(-\infty,0)\cup(1,\infty)$ 다. 이 집합과 $U$ 의 교집합은 $(1,2)$ 로 $V$ 안에 든다. $0$ 을 담는 열린집합은 $0$ 바로 오른쪽 점을, $1$ 을 담는 열린집합은 $1$ 바로 왼쪽 점을 담는데, 그 점들은 $U$ 에 있고 $V$ 에 없으므로 더 키울 수 없다.

## Heyting 대수

**Heyting 대수** 는 모든 $a,b$ 에 대해 상대 의사보수 $a \to b$ 가 존재하는 유계 격자 $H$ 다. 부정은

$$
\neg a \thickspace:=\thickspace a \to 0
$$

으로 정의한다. 직관 절의 실직선의 열린집합 격자는 Heyting 대수이고, $A=\mathbb R\setminus\lbrace 0\rbrace$ 에서 $\neg A=\varnothing$ 이다.

## 완비 Heyting 대수

임의의 부분집합이 상한을 가지는 Heyting 대수를 **완비 Heyting 대수(complete Heyting algebra)** 또는 프레임(frame)이라 한다. 이 프레임은 Kripke 의미론의 Kripke 틀(Kripke frame)과 다른 뜻이다. 실직선의 열린집합 격자는 합집합이 상한이므로 완비 Heyting 대수다. 완비 격자에서 Heyting 구조가 존재할 필요충분조건은 무한 분배법칙(infinite distributive law)

$$
a \wedge \bigvee_{i \in I} b_i \thickspace=\thickspace \bigvee_{i \in I} (a \wedge b_i)
$$

이며, 성립하면 $a \to b$ 를 $\lbrace x : x \wedge a \le b\rbrace$ 의 상한으로 정의한다.

## 표준 예

열린집합 격자. [위상공간](topology.md) $X$ 의 열린집합 전체 $O(X)$ 는 포함관계로 완비 Heyting 대수다. $\mathrm{int}$ 를 내부라 하면 연산은 다음과 같다.

$$
U \to V = \mathrm{int}\big((X \setminus U) \cup V\big), \qquad \neg U = \mathrm{int}(X \setminus U)
$$

상향닫힌 집합 격자. 부분순서 집합 $(W, \le)$ 의 부분집합 $U$ 가 $w\in U$, $w\le v$ 일 때마다 $v\in U$ 이면 $U$ 를 상향닫힌 집합(up-set)이라 한다. 상향닫힌 집합 전체 $\mathrm{Up}(W)$ 는 교집합과 합집합으로 완비 Heyting 대수이고 함의는

$$
U \to V = \lbrace\thinspace w \in W : \forall v \ge w,\thickspace v \in U \Rightarrow v \in V \thinspace\rbrace
$$

다. [Kripke 의미론](kripke-semantics.md)의 강제 조건을 대수화한 것이다.

Lindenbaum–Tarski 대수(Lindenbaum–Tarski algebra). $\varphi \vdash \psi$ 는 직관주의 명제논리에서 $\varphi$ 를 가정해 $\psi$ 를 증명할 수 있다는 뜻이다. 직관주의 명제논리의 논리식을 상호 도출 가능성으로 나눈 몫은 Heyting 대수이고 $[\varphi] \le [\psi]$ 는 $\varphi \vdash \psi$ 를 뜻한다. [동치관계](equivalence-relations.md)로 나누는 전형적인 구성이다.

# 성질

## 상대 의사보수의 유일성

$c$ 와 $c'$ 가 모두 상대 의사보수의 조건을 만족하면 모든 $x$ 에서 $x\le c\iff x\le c'$ 다. $x=c$ 를 넣으면 $c\le c'$, $x=c'$ 를 넣으면 $c'\le c$ 이므로 $c=c'$ 이고, $a\to b$ 는 유일하다. 동치로 $a \to b$ 는 집합 $\lbrace\thinspace x \in H : x \wedge a \le b \thinspace\rbrace$ 의 최대원이다.

## 수반으로서의 함의

[수반](adjunctions.md) 조건은 [부분순서](partial-orders.md)에서 [Galois 연결](galois-connections.md)이다. 각 $a$ 마다 $(-) \wedge a$ 가 왼쪽 수반이고 $a \to (-)$ 가 오른쪽 수반이다. [범주](category.md)의 관점에서는 $H$ 를 얇은 범주로 볼 때 $(-) \wedge a$ 가 왼쪽 수반 [함자](functors.md) 라는 진술과 같다.

## 방정식에 의한 정의

수반 조건 대신 유계 격자의 항등식에 다음 항등식을 더해 정의해도 같다. 항등식만으로 정의되므로 Heyting 대수들의 모임은 보편대수(universal algebra)의 다양체(variety), 곧 항등식으로 정의되는 대수들의 모임이다.

$$
a \to a = 1, \qquad a \wedge (a \to b) = a \wedge b
$$

$$
b \wedge (a \to b) = b, \qquad a \to (b \wedge c) = (a \to b) \wedge (a \to c)
$$


## 분배법칙

모든 Heyting 대수는 분배격자다.

*증명의 요지.* $(-) \wedge a$ 가 왼쪽 수반이므로 존재하는 모든 상한을 보존하고, 특히 이항 상한을 보존하므로 $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$ 다. ∎

## 부정의 비대칭

다음이 항상 성립한다.

$$
a \le \neg\neg a, \qquad \neg\neg\neg a = \neg a, \qquad \neg(a \vee b) = \neg a \wedge \neg b
$$

$\neg\neg a \le a$ 와 $\neg(a \wedge b) = \neg a \vee \neg b$ 와 배중률 $a \vee \neg a = 1$ 은 일반적으로 성립하지 않는다.

## Boole 대수가 되는 조건

Heyting 대수 $H$ 에 대해 다음은 동치다.

1. 모든 $a$ 에 대해 $a \vee \neg a = 1$ 이다.
2. 모든 $a$ 에 대해 $\neg\neg a = a$ 다.
3. $H$ 는 Boole 대수이며 $a \to b = \neg a \vee b$ 다.

*증명의 요지.* 1에서 2. 분배법칙으로 다음이 나온다.

$$
\neg\neg a=\neg\neg a\wedge(a\vee\neg a)=(\neg\neg a\wedge a)\vee(\neg\neg a\wedge\neg a)=\neg\neg a\wedge a\le a
$$

$a\le\neg\neg a$ 는 늘 성립하므로 $\neg\neg a=a$ 다.

2에서 3. $\neg$ 는 두 번 하면 제자리인 대합(involution)이 된다. [De Morgan 법칙](de-morgan-laws.md)의 늘 성립하는 쪽으로 $\neg(a\vee\neg a)=\neg a\wedge\neg\neg a=0$ 이고, 2 로 $a\vee\neg a=\neg\neg(a\vee\neg a)=\neg 0=1$ 이다. $a\wedge\neg a=0$ 은 늘 성립하므로 $\neg a$ 는 $a$ 의 보수이고, $H$ 는 보수를 가진 분배격자, 곧 Boole 대수다. Boole 대수에서는 $x\wedge a\le b\iff x\le\neg a\vee b$ 이므로 $a\to b=\neg a\vee b$ 다.

3에서 1은 보수의 정의다. ∎

## 정칙 원소와 Glivenko 정리

$\neg\neg a = a$ 인 원소를 **정칙(regular)** 이라 한다. 정칙 원소 전체는 만남에는 닫혀 있지만 이음에는 닫혀 있지 않을 수 있다. 실직선의 열린집합에서 $(-\infty,0)$ 과 $(0,\infty)$ 는 정칙이지만, 그 합집합 $\mathbb R\setminus\lbrace 0\rbrace$ 의 $\neg\neg$ 는 $\mathbb R$ 이다. 그래도 만남과 $\neg$ 를 그대로 쓰고 이음을 $a \sqcup b := \neg(\neg a \wedge \neg b)$ 로 정의하면 Boole 대수가 된다. 사상 $a \mapsto \neg\neg a$ 는 그 Boole 대수로 가는 전사 준동형이다.

논리 쪽 대응물이 Glivenko 정리다. 명제논리식 $\varphi$ 가 고전논리에서 증명 가능한 것과 $\neg\neg\varphi$ 가 직관주의논리에서 증명 가능한 것은 동치다[^1]. 고전논리의 정리는 이중부정을 붙이면 모두 직관주의논리의 정리가 된다.

## 건전성과 완전성

직관주의 명제논리(intuitionistic propositional calculus, IPC)에 대해

$$
\mathrm{IPC} \vdash \varphi \iff \text{모든 Heyting 대수 } H \text{ 와 } H \text{ 에서의 모든 부치 } v \text{ 에 대해 } v(\varphi) = 1
$$

가 성립한다. $\mathrm{IPC}\vdash\varphi$ 는 $\varphi$ 가 가정 없이 증명된다는 뜻이고, 부치 $v$ 는 명제변수마다 $H$ 의 원소를 정하고 연결사를 $H$ 의 연산으로 옮겨 식에 값을 주는 것이다.

*증명의 요지.* 건전성은 공리마다 수반 조건으로 확인한다. 완전성은 Lindenbaum–Tarski 대수를 반례 모형으로 쓴다. $\varphi$ 가 증명 불가능하면 몫 대수에서 $[\varphi] \neq 1$ 이다. ∎

유한 모형 성질이 따라붙는다. IPC 에서 증명 불가능한 식은 어떤 유한 Heyting 대수에서 값이 1 이 아니게 된다. IPC 의 증명들과 유한 Heyting 대수의 반례들은 각각 하나씩 나열할 수 있으므로, 둘을 번갈아 찾으면 어느 한쪽이 반드시 끝나고 IPC 는 결정 가능하다. Boole 대수에서는 두 원소 대수 하나로 충분하지만, Heyting 대수에서는 반례에 필요한 대수의 크기가 식에 따라 커진다.

## 유한 Heyting 대수와 Kripke 틀

격자의 원소 $p\ne 0$ 이 $p=x\vee y$ 일 때마다 $p=x$ 나 $p=y$ 이면 이음기약(join-irreducible)이라 한다. Birkhoff 표현 정리(Birkhoff's representation theorem). 유한 분배격자는 그 이음기약 원소들의 부분순서 집합의 하향닫힌 집합 격자와 동형이다.

유한 격자에서는 무한 분배법칙이 유한 분배법칙과 같으므로, 앞의 완비 Heyting 대수 판정에서 유한 Heyting 대수와 유한 분배격자는 같은 것이다. Heyting 구조는 존재하면 유일하므로 유한 분배격자에 함의를 붙이는 방법은 정확히 하나다.

필터 $F$ 가 $0$ 을 담지 않고 $a\vee b\in F$ 일 때마다 $a\in F$ 나 $b\in F$ 이면 소 필터(prime filter)라 한다. 유한 Kripke 틀과 유한 Heyting 대수는 서로 번역된다. 틀의 상향닫힌 집합 격자를 취하면 대수가 되고, 대수의 소 필터들을 포함관계로 세우면 틀이 된다. 무한 경우에는 [Esakia 쌍대성](esakia-duality.md)이 여기에 위상을 더해 대응을 만든다.

## 최소 반례

두 세계 $w_0\lt w_1$ 로 된 Kripke 틀의 상향닫힌 집합 격자에서 함의와 부정을 계산한다.

원소는 공집합과 $\lbrace w_1\rbrace$ 과 $\lbrace w_0, w_1\rbrace$ 셋이다. $A = \lbrace w_1\rbrace$ 에서 $\neg A$ 가 공집합이므로 $A \vee \neg A$ 는 전체가 아니고, $\neg\neg A$ 는 전체이므로 이중부정 제거도 실패한다. 원소가 하나나 둘인 Heyting 대수는 Boole 대수이므로, 이 세 원소 사슬은 배중률이 깨지는 가장 작은 Heyting 대수다.

# 활용

## 직관주의 수학의 의미론

Heyting 대수는 직관주의 명제논리의 대수적 의미론이다. 실직선의 열린집합 격자 하나만으로도 IPC 가 완전하다. 곧 IPC 에서 증명되지 않는 식마다 실직선의 열린집합에서 값이 $\mathbb R$ 가 아니게 되는 부치가 있다[^2].

## 중간논리

IPC 와 고전논리 사이의 논리를 중간논리라 하고, 각 중간논리는 Heyting 대수의 어떤 다양체에 대응한다. $(a \to b) \vee (b \to a) = 1$ 을 더하면 Gödel–Dummett 논리가, $\neg a \vee \neg\neg a = 1$ 을 더하면 $\neg(a\wedge b)=\neg a\vee\neg b$ 가 성립하는 논리가 나온다. 논리가 커질수록 대응하는 다양체는 작아지므로, 중간논리들의 격자와 Heyting 대수 다양체들의 격자는 순서를 뒤집어 동형이다. 그래서 논리학의 질문이 보편대수의 질문이 된다.

## 위상수학과 locale

frame 은 점 없이 공간을 다루는 locale 이론의 기본 대상이다. 공간에 그 열린집합 격자를 대응시키는 것이 함자이고, 반대 방향은 frame 에서 점을 복원하려는 구성이다.

## 타입 이론과 프로그램

[Curry–Howard 대응](curry-howard.md)에서 직관주의 함의는 함수 타입에 대응한다. 단순 타입 [Lambda calculus](lambda-calculus.md)에서 타입 $\tau$ 의 닫힌 항이 있는 것과 $\tau$ 를 명제로 읽은 식이 IPC 의 함의만 쓰는 조각에서 증명되는 것이 같다. 증명들을 사상으로 둔 범주에서 두 대상 사이에 사상이 있는지만 남기면 Heyting 대수가 된다. [토포스](topos-theory.md)에서는 부분대상 분류자가 내부 Heyting 대수가 되어 토포스 안의 수학이 직관주의 논리를 따른다.

[^1]: Stanford Encyclopedia of Philosophy, "Intuitionistic Logic", https://plato.stanford.edu/entries/logic-intuitionistic/
[^2]: A. Tarski, "Der Aussagenkalkül und die Topologie", Fundamenta Mathematicae 31 (1938), 103–134, DOI 10.4064/fm-31-1-103-134.

# 연관 문서

## 선수지식

- [직관주의 논리의 Kripke 의미론](kripke-semantics.md)
- [순서론의 격자](order-lattices.md)

## 더 알아보기

- [Esakia 쌍대성](esakia-duality.md)

#order_theory #logic
