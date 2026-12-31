# Tukey 순서

# 개요

**Tukey 순서(Tukey order)** 는 두 유향집합(directed set)을 "한쪽에서 위로 쫓아가는 일이 다른 쪽에서 쫓아가는 일보다 쉬운가" 로 견주는 준순서다. 자연수 $(\omega,\le)$ 와 자연수 쌍 $(\omega\times\omega,\le)$ 는 크기가 같고 모양이 다르지만, 둘 다 셀 수 있는 첨자를 위로 올리며 따라가는 그물을 준다는 점에서는 차이가 없다. 반면 셀 수 없는 가장 작은 서수 $\omega\_1$ 은 셀 수 있게 많은 원소가 늘 위에서 막히므로 $\omega$ 와 다르게 행동한다. Tukey 순서는 이런 차이를 사상 하나의 존재로 적고, 그 사상에서 공종도와 가법성 같은 [기수 불변량](cardinal-characteristics.md) 사이의 부등식을 읽어 낸다.

# 직관

유향집합 $D$ 의 원소를 위로 올라가는 단계로 본다. $D$ 의 부분집합 $X$ 가 위로 막혀 있다는 것은 $X$ 의 모든 원소보다 큰 원소가 하나 있다는 뜻이다. $D$ 를 다루기 어렵게 만드는 것은 막히지 않은 부분집합이다.

$D$ 의 원소를 $E$ 의 원소로 옮기는 함수 $g$ 가 막히지 않은 집합을 막히지 않은 집합으로 보낸다고 하자. 그러면 $E$ 에서 막힘을 판정할 수 있으면 $D$ 에서도 판정할 수 있다. $X$ 가 $D$ 에서 막혀 있지 않으면 $g\lbrack X\rbrack$ 도 $E$ 에서 막혀 있지 않기 때문이다. 이런 $g$ 가 있으면 $D$ 가 $E$ 보다 어렵지 않다고 말한다.

# 정의

## 유향집합의 두 크기

$(D,\le)$ 를 유향집합이라 하자. 유향집합은 임의의 두 원소보다 큰 원소가 있는 [부분순서](partial-orders.md)이고 [필터와 그물](filters-and-nets.md)에서 정의한다. 귀납법으로 유한 부분집합은 언제나 유계다. 부분집합 $X\subseteq D$ 가 **유계(bounded)** 라는 것은 모든 $x\in X$ 에 $x\le d$ 인 $d\in D$ 가 있다는 뜻이다. 부분집합 $C\subseteq D$ 가 **공종(cofinal)** 이라는 것은 모든 $d\in D$ 에 $d\le c$ 인 $c\in C$ 가 있다는 뜻이다. 두 기수를 둔다.

- $\mathrm{add}(D)$ 는 유계가 아닌 부분집합의 최소 크기다. 최대원소가 있는 $D$ 에는 유계가 아닌 부분집합이 없으므로 최대원소가 없는 $D$ 에서만 쓴다.
- $\mathrm{cf}(D)$ 는 공종 부분집합의 최소 크기다.

$(\omega,\le)$ 에서는 유한 집합이 유계이고 무한 집합이 유계가 아니므로 $\mathrm{add}(\omega)=\mathrm{cf}(\omega)=\aleph\_0$ 이다. [서수](ordinals.md) $\omega\_1$ 에서는 셀 수 있는 집합이 모두 유계이고 셀 수 없는 집합이 유계가 아니므로 $\mathrm{add}(\omega\_1)=\mathrm{cf}(\omega\_1)=\aleph\_1$ 이다.

## Tukey 사상과 공종 사상

유향집합 $D,E$ 사이의 함수 $g\colon D\to E$ 가 유계가 아닌 집합을 유계가 아닌 집합으로 보내면 **Tukey 사상(Tukey map)** 또는 비유계 사상(unbounded map)이라 한다. 함수 $f\colon E\to D$ 가 $E$ 의 공종 부분집합을 $D$ 의 공종 부분집합으로 보내면 **공종 사상(cofinal map)** 이라 한다[^1].

$E$ 에서 $D$ 로 가는 공종 사상이 있을 때 $D\le\_T E$ 로 쓰고 $D$ 가 $E$ 에 **Tukey 환원된다(Tukey reducible)** 고 한다. Schmidt 의 결과로, $D\le\_T E$ 는 $D$ 에서 $E$ 로 가는 Tukey 사상이 있다는 것과 동치다[^1]. $D\le\_T E$ 이고 $E\le\_T D$ 이면 **Tukey 동치** $D\equiv\_T E$ 다.

## 예

$\omega\times\omega$ 에 성분별 순서 $(m,n)\le(m',n')\iff m\le m'\wedge n\le n'$ 를 준다. $f(m,n)=\max(m,n)$ 은 $\omega\times\omega$ 에서 $\omega$ 로 가는 공종 사상이다. $C$ 가 $\omega\times\omega$ 에서 공종이면 $k$ 마다 $(k,k)\le c$ 인 $c\in C$ 가 있고 $f(c)\ge k$ 이기 때문이다. 거꾸로 $h(n)=(n,n)$ 은 $\omega$ 에서 $\omega\times\omega$ 로 가는 공종 사상이다. $C$ 가 $\omega$ 에서 공종이면 $C$ 는 무한하고, $(m,n)$ 마다 $\max(m,n)$ 이상인 $c\in C$ 가 있어 $(m,n)\le h(c)$ 이다. 그래서 $\omega\times\omega\equiv\_T\omega$ 다.

# 성질

## 두 크기의 보존

$D\le\_T E$ 이면 $\mathrm{cf}(D)\le\mathrm{cf}(E)$ 이고 $\mathrm{add}(D)\ge\mathrm{add}(E)$ 다[^1].

공종 사상 $f\colon E\to D$ 를 잡고 $E$ 의 크기 $\mathrm{cf}(E)$ 인 공종 부분집합 $C$ 를 잡으면 $f\lbrack C\rbrack$ 은 $D$ 의 공종 부분집합이고 크기가 $\lvert C\rvert$ 이하다. Tukey 사상 $g\colon D\to E$ 를 잡고 $D$ 의 크기 $\mathrm{add}(D)$ 인 유계가 아닌 부분집합 $U$ 를 잡으면 $g\lbrack U\rbrack$ 은 $E$ 의 유계가 아닌 부분집합이고 크기가 $\lvert U\rvert$ 이하다.

## 서로 견줄 수 없는 두 유향집합

$\omega$ 와 $\omega\_1$ 은 어느 쪽으로도 Tukey 환원되지 않는다.

$g\colon\omega\_1\to\omega$ 가 Tukey 사상이라 하자. $\omega\_1$ 은 셀 수 없고 $\omega$ 는 셀 수 있으므로 어떤 $n$ 의 역상 $g^{-1}(n)$ 이 셀 수 없다. 셀 수 없는 부분집합은 $\omega\_1$ 에서 유계가 아닌데 그 상 $\lbrace n\rbrace$ 은 유계이므로 모순이다. $g\colon\omega\to\omega\_1$ 이 Tukey 사상이라 하자. $\omega$ 자신은 유계가 아니지만 상 $g\lbrack\omega\rbrack$ 은 $\omega\_1$ 의 셀 수 있는 부분집합이라 유계이므로 역시 모순이다.

## 셀 수 있는 유향집합과 크기 ℵ₁ 의 유향집합

Tukey 는 셀 수 있는 유향집합이 최대원소가 있는 $1$ 과 $\omega$ 의 두 Tukey 유형으로 나뉨을 보였다[^1]. 크기 $\aleph\_1$ 에서는 $1$, $\omega$, $\omega\_1$, $\omega\times\omega\_1$, $(\lbrack\omega\_1\rbrack^{\lt\omega},\subseteq)$ 가 서로 Tukey 동치가 아니다. 여기서 $\lbrack\omega\_1\rbrack^{\lt\omega}$ 는 $\omega\_1$ 의 유한 부분집합 전체다. Todorčević 는 [Proper 강제법](proper-forcing.md)의 강제 공리 PFA(proper forcing axiom) 아래에서 크기 $\aleph\_1$ 인 유향집합의 Tukey 유형이 이 다섯뿐임을 보였다[^1].

## 가장 큰 유형

연속체 $\mathfrak c=2^{\aleph\_0}$ 의 유한 부분집합 전체 $(\lbrack\mathfrak c\rbrack^{\lt\omega},\subseteq)$ 는 크기 $\mathfrak c$ 인 유향집합 가운데 Tukey 순서로 가장 크다[^1]. 크기 $\mathfrak c$ 인 유향집합 $D$ 의 단사 $e\colon D\to\mathfrak c$ 를 잡고 $g(d)=\lbrace e(d)\rbrace$ 로 두면 $g$ 가 Tukey 사상이다. $D$ 의 유계가 아닌 집합은 무한하고, 그 상은 서로 다른 한 점 집합 무한 개라 합집합이 무한하므로 $\lbrack\mathfrak c\rbrack^{\lt\omega}$ 에서 유계가 아니다. Isbell 은 $\omega$ 위의 초필터 $\mathcal U$ 에 역포함 순서 $\supseteq$ 를 준 유향집합이 이 최대 유형에 이르는 예를 만들었다[^1].

# 활용

- 기수 불변량의 부등식. [실수](real-numbers.md)의 아이디얼 $\mathcal I$ 에 포함 순서를 주면 유향집합이고, 부분족이 유계인 것은 그 합집합이 $\mathcal I$ 의 한 원소에 담기는 것과 같다. 그래서 유향집합의 $\mathrm{add}$ 와 $\mathrm{cf}$ 가 아이디얼의 $\mathrm{add}(\mathcal I)$ 와 $\mathrm{cof}(\mathcal I)$ 와 같다. 함수의 준순서 $(\omega^\omega,\le^\ast)$ 에서는 $\mathrm{add}$ 가 유계 수 $\mathfrak b$ 이고 $\mathrm{cf}$ 가 지배 수 $\mathfrak d$ 다. 두 아이디얼 사이의 Tukey 환원 하나가 두 부등식을 한꺼번에 준다.
- Galois–Tukey 연결. Blass 는 두 집합과 그 사이의 관계로 된 세 짝 $(A\_-,A\_+,A)$ 의 노름을, 모든 $x\in A\_-$ 가 어떤 $z\in Z$ 와 관계를 갖는 $Z\subseteq A\_+$ 의 최소 크기로 정의한다[^2]. 예를 들어 $\mathfrak d$ 는 $(\omega^\omega,\omega^\omega,\le^\ast)$ 의 노름이다. 세 짝 사이의 사상은 함수 둘 $\xi\_-\colon B\_-\to A\_-$, $\xi\_+\colon A\_+\to B\_+$ 이고, $A(\xi\_-(b),a)$ 이면 $B(b,\xi\_+(a))$ 여야 한다. 사상이 있으면 $B$ 의 노름이 $A$ 의 노름 이하다[^2]. Vojtáš 는 기수 불변량 사이의 부등식 증명이 대개 이런 함수 쌍 하나를 짓는 일임을 관찰했다[^2].
- 초필터의 분류. 초필터를 역포함 순서의 유향집합으로 보고 Tukey 유형으로 나눈다. Dobrinen 과 Todorčević 는 모든 p-점(p-point) 초필터의 Tukey 유형이 최대 유형보다 작음을 보였다[^1].

[^1]: N. Dobrinen, "Survey on the Tukey theory of ultrafilters", arXiv:1401.8108, 1절, 정의 1, Fact 2, 정리 4.
[^2]: A. Blass, "Reductions Between Cardinal Characteristics of the Continuum", arXiv:math/9407203, 2절.

# 연관 문서

## 선수지식

- [필터와 그물](filters-and-nets.md)
- [기수 불변량](cardinal-characteristics.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #set_theory
