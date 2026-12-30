# 안정 이론

# 개요

**안정 이론(stable theory)** 은 어떤 무한 기수 $\lambda$ 가 있어, 크기 $\lambda$ 이하의 매개변수 집합 위에서 원소를 구별하는 종류가 늘 $\lambda$ 개 이하인 [모형론](model-theory.md)의 이론이다. 대수적으로 닫힌 체에서 셀 수 있는 부분체 $A$ 를 매개변수로 쓰면 원소는 $A$ 위의 모닉 기약다항식 하나나 초월적이라는 조건 하나로 구별되므로, 종류가 셀 수 있게 많다. 안정 이론에서는 선형 독립과 대수적 독립을 함께 일반화한 독립 관계가 정의되고, Shelah 는 이 관계로 모형을 불변량으로 기술할 수 있는 이론과 없는 이론을 가른다.

# 직관

대수적으로 닫힌 체 $K$ 와 그 부분체 $A$ 를 잡고, 원소 $a\in K$ 가 $A$ 의 원소를 매개변수로 쓴 논리식 가운데 어느 것을 만족하는지 적는다. 대수적으로 닫힌 체의 이론은 한정사 소거(quantifier elimination)를 가지므로 이 목록은 다항식 등식과 부등식만으로 정해진다. $a$ 가 $A$ 위에서 대수적이면 $A\lbrack x\rbrack$ 의 모닉 기약다항식 하나가 목록을 결정하고, 그렇지 않으면 목록은 " $0$ 이 아닌 모든 $A$ 계수 다항식 $p$ 에 대해 $p(a)\ne0$" 하나다. $A$ 가 가산이면 $A\lbrack x\rbrack$ 의 기약다항식도 가산 개이므로 목록은 가산 개다.

[실수](real-numbers.md)체에서 같은 계산을 하면 답이 달라진다. $A=\mathbb Q$ 로 두고 $a\in\mathbb R$ 의 목록을 적으면, 목록에는 $q\lt a$ 인 유리수 $q$ 가 어느 것인지가 들어 있다. 유리수를 $a$ 보다 작은 것과 아닌 것으로 나눈 쌍, 곧 Dedekind 절단(Dedekind cut)이 실수마다 다르고 그런 절단이 연속체 개이므로, 가산 개의 매개변수 위에 비가산 개의 목록이 생긴다. 가산 매개변수 위의 목록이 언제나 가산 개인 이론을 $\omega$ 안정이라 한다. 안정은 이보다 약한 조건이어서, 어떤 무한 기수 $\lambda$ 에 대해 $\lambda$ 개 이하의 매개변수 위의 목록이 늘 $\lambda$ 개 이하이면 된다. 실수체는 어느 $\lambda$ 에서도 이 조건을 만족하지 못한다.

# 정의

## 타입

가산 언어의 완비 이론 $T$ 와 그 모형 $M$, 부분집합 $A\subseteq M$ 을 잡는다. $a\in M^n$ 의 $A$ 위 **타입(type)** 은

$$
\mathrm{tp}(a/A)=\lbrace \varphi(x):\varphi \text{ 의 매개변수가 } A \text{ 에 있고 } M\models\varphi(a)\rbrace
$$

이다. 더 넓게, $A$ 의 원소를 매개변수로 쓴 $n$ 변수 논리식의 모임 $p$ 가 (1) 유한 부분마다 $M$ 에서 만족되고 (2) 모든 $\varphi$ 에 대해 $\varphi$ 와 $\neg\varphi$ 가운데 하나를 포함하면, $p$ 를 $A$ 위 완비 타입이라 하고 그 전체를 $S_n(A)$ 라 쓴다. $\mathrm{tp}(a/A)$ 는 그 원소이고, $M$ 의 기본 확대에서 실현되는 타입도 $S_n(A)$ 에 든다.

$M=\mathbb C$, $A=\mathbb Q$ 이면 $\mathrm{tp}(\sqrt2/\mathbb Q)$ 는 $x^2-2=0$ 을 포함하고 이 등식 하나로 정해지며, $\mathrm{tp}(-\sqrt2/\mathbb Q)$ 와 같다. $\mathrm{tp}(\pi/\mathbb Q)$ 는 $0$ 이 아닌 모든 유리계수 다항식 $p$ 에 대해 $p(x)\ne 0$ 을 포함한다. $S_1(\mathbb Q)$ 는 유리수 위의 모닉 기약다항식마다 하나, 그리고 초월적 타입 하나로 이루어져 가산이다.

## 안정성

무한 [기수](cardinality.md) $\lambda$ 에 대해, $\vert A\vert\le\lambda$ 인 모든 $A$ 에서 $\vert S_1(A)\vert\le\lambda$ 이면 $T$ 가 **λ 안정(λ-stable)** 이라 한다.

어떤 무한 기수 $\lambda$ 에서 $\lambda$ 안정이면 $T$ 가 **안정(stable)** 이다. $\aleph_0$ 안정인 이론을 $\omega$ 안정($\omega$-stable)이라 부른다. 가산 집합 $A$ 위의 타입은 $A$ 가 생성하는 부분체 위의 타입으로 정해지고 그 부분체도 가산이므로, 표수를 정한 대수적으로 닫힌 체의 이론 $\mathrm{ACF}\_p$ 는 $\omega$ 안정이다.

실폐체의 이론은 $\aleph_0$ 안정이 아니다. 직관 절대로 $S_1(\mathbb Q)$ 가 유리수의 절단마다 다른 타입을 가져 연속체 개다.

## 순서 성질

논리식 $\varphi(x,y)$ 가 $T$ 에서 **순서 성질(order property)** 을 갖는다는 것은, $T$ 의 어떤 모형 $M$ 에 원소의 튜플로 된 열 $(a_i)\_{i\in\mathbb N}$ 과 $(b_j)\_{j\in\mathbb N}$ 이 있어

$$
M\models\varphi(a_i,b_j)\iff i\lt j
$$

가 성립한다는 뜻이다. 실폐체의 이론에서 $\varphi(x,y)$ 를 $x\lt y$ 로 두고 $a_i=b_i=i$ 로 잡으면 $\varphi(a_i,b_j)$ 는 $i\lt j$ 일 때만 참이다.

# 성질

## 순서 성질과의 동치

$T$ 가 안정인 것과 $T$ 의 어떤 논리식도 순서 성질을 갖지 않는 것이 같다.[^1]

순서 성질이 있다고 하자. 무한 기수 $\lambda$ 마다 원소가 $\lambda$ 개 이하이고 절단이 $\lambda$ 개보다 많은 선형순서 $I$ 를 잡는다. 콤팩트성 정리(compactness theorem)로 원소열의 첨자를 $I$ 로 바꾸면, 절단 $(I_1,I_2)$ 마다 $\lbrace\varphi(a_i,y):i\in I_1\rbrace\cup\lbrace\neg\varphi(a_i,y):i\in I_2\rbrace$ 가 서로 다른 타입을 주므로 $\lambda$ 안정이 아니다. 반대 방향은 순서 성질이 없으면 모든 타입이 정의 가능(definable)하다는 사실에서 나온다. 타입 $p\in S_1(A)$ 가 정의 가능하다는 것은, 논리식 $\varphi(x,y)$ 마다 $A$ 의 매개변수를 쓴 논리식 $\psi(y)$ 가 있어 $A$ 의 모든 $b$ 에 대해 $\varphi(x,b)\in p$ 와 $M\models\psi(b)$ 가 같다는 뜻이다. 가산 이론에서 타입 $p\in S_1(A)$ 는 논리식 $\varphi(x,y)$ 마다 $A$ 의 매개변수를 쓴 논리식 하나로 정해지므로 $\vert S_1(A)\vert\le\vert A\vert^{\aleph_0}$ 이고, $\lambda^{\aleph_0}=\lambda$ 인 $\lambda$ 에서 $\lambda$ 안정이다.

## 대표적인 이론의 안정성

| 이론 | 안정성 | 타입을 결정하는 것 |
| --- | --- | --- |
| 상등만 갖춘 무한 집합 | $\omega$ 안정 | 매개변수 가운데 어느 것과 같은가 |
| 가산 체 위 무한 차원 벡터공간 | $\omega$ 안정 | 매개변수와의 선형 종속 관계 |
| 대수적으로 닫힌 체 | $\omega$ 안정 | 매개변수 위의 기약다항식 |
| 나누어지는 꼬임 없는 Abel 군 ($\mathbb Q$ 벡터공간과 같은 이론) | $\omega$ 안정 | 매개변수가 생성하는 $\mathbb Q$ 부분공간과의 관계 |
| [실폐체](real-closed-fields.md) | 불안정 | 순서가 절단을 연속체 개 만든다 |
| 무작위 [그래프](graphs.md)(random graph) | 불안정 | 서로소인 유한 집합 $U$, $V$ 마다 $U$ 와 모두 인접하고 $V$ 와는 인접하지 않는 꼭짓점이 있어 타입이 매개변수 부분집합마다 다르다 |
| [Peano 공리](peano-axioms.md)의 1차 이론 | 불안정 | 순서를 논리식으로 정의한다 |

## 안정성 스펙트럼

가산 이론 $T$ 가 안정이면 $T$ 가 $\lambda$ 안정인 기수 $\lambda$ 의 모임은 세 가지 꼴 가운데 하나다.[^1] 무한 기수 전체이거나, $\lambda\ge2^{\aleph_0}$ 인 기수 전체이거나, $\lambda^{\aleph_0}=\lambda$ 인 기수 전체다.

첫째 꼴이 $\omega$ 안정이고, 첫째나 둘째 꼴을 가진 이론을 초안정(superstable)이라 한다.

## Morley 위수

$M$ 의 원소를 매개변수로 쓴 논리식이 정의하는 부분집합을 정의 가능 집합이라 한다. 논리식 $\varphi$ 의 **Morley 위수(Morley rank)** 는 다음처럼 정한다. $\varphi$ 를 만족하는 원소가 있으면 위수가 $0$ 이상이다. 서로소이고 각각 위수가 $\alpha$ 이상인 정의 가능 부분집합으로 $\varphi$ 의 집합을 무한히 많이 나눌 수 있으면 위수가 $\alpha+1$ 이상이다. 극한 서수 $\alpha$ 에서는 모든 $\beta\lt\alpha$ 에 대해 위수가 $\beta$ 이상이면 위수가 $\alpha$ 이상이다. $\omega$ 안정 이론에서는 각 논리식과 타입에 서수 값의 Morley 위수와 자연수 값의 **Morley 정도(Morley degree)** 가 붙고, 정도는 그 위수에서 갈라지는 조각의 개수를 센다.

대수적으로 닫힌 체에서 정의 가능 집합의 Morley 위수는 그 집합의 Zariski 폐포(Zariski closure)의 차원과 같다.[^2] $\mathbb C^2$ 에서 곡선 $y=x^2$ 의 Morley 위수는 $1$, 평면 전체는 $2$ 다.

## forking 독립

$A\subseteq B$ 이고 $p\in S_n(A)$ 라 하자. $\omega$ 안정 이론에서는 $p$ 를 포함하는 $q\in S_n(B)$ 의 Morley 위수가 $p$ 의 Morley 위수와 같을 때 $q$ 를 $p$ 의 forking 하지 않는 확장(non-forking extension)이라 한다. 안정 이론에서는 모든 타입에 forking 하지 않는 확장이 있고 그 개수가 유계다.[^2]

이 관계로 $a$ 와 $b$ 가 $A$ 위에서 독립이라는 말을 정하고, 이것을 forking 독립(forking independence)이라 한다. $\mathrm{tp}(a/A\cup b)$ 가 $\mathrm{tp}(a/A)$ 의 forking 하지 않는 확장일 때다. 안정 이론에서 이 독립은 대칭적이고 추이적이며 유한 부분집합에서 결정된다.

대수적으로 닫힌 체에서 $a$ 와 $B$ 가 $A$ 위에서 forking 독립인 것은 $A$ 위 $a$ 의 초월 차수와 $A\cup B$ 위 $a$ 의 초월 차수가 같은 것이다. 벡터공간에서는 $a$ 가 $A$ 와 함께 생성하는 공간과 $A\cup B$ 가 생성하는 공간이 $A$ 가 생성하는 공간에서만 만나는 것이다.

# 활용

- 비동형 모형의 개수. 이론 $T$ 와 기수 $\lambda$ 마다 크기 $\lambda$ 인 비동형 모형의 개수를 센다. $T$ 가 불안정하면 비가산 $\lambda$ 마다 개수가 최댓값 $2^\lambda$ 이다.[^1] 안정 이론 가운데 일부에서는 모형이 기수로 된 불변량으로 결정되어 모형 개수가 $2^\lambda$ 보다 작을 수 있고, 그 조건을 찾는 것이 Shelah 의 분류 이론이다.
- 함수체 위의 Mordell–Lang. Hrushovski 는 표수 $0$ 의 [미분적으로 닫힌 체](differentially-closed-fields.md)와 표수 $p$ 의 분리 닫힌 체(separably closed field)라는 안정 이론을 틀로 써서 [아벨 다양체](abelian-varieties.md)의 부분군을 분석하고, 함수체 판본의 [Mordell–Lang 추측](mordell-lang.md)을 임의의 표수에서 증명했다.[^4]
- 안정 정규성. 크기 $k$ 의 반그래프(half-graph)를 갖지 않는 유한 그래프는, 조각 수가 $1/\varepsilon$ 의 다항식으로 묶이는 분할을 가진다. 그 분할에는 [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)와 달리 불규칙한 쌍이 없고 각 쌍의 밀도가 $0$ 이나 $1$ 에 가깝다.[^3]

[^1]: S. Shelah, *Classification Theory and the Number of Non-Isomorphic Models*, 개정판, Studies in Logic and the Foundations of Mathematics 92, North-Holland (1990), ISBN 0-444-70260-1. 안정성 스펙트럼의 세 꼴은 https://en.wikipedia.org/wiki/Stability_spectrum 에도 정리돼 있다.

[^2]: A. Pillay, *Geometric Stability Theory*, Oxford Logic Guides 32, Clarendon Press (1996), ISBN 0-19-853437-X. forking 독립의 성질과 Morley 위수.

[^3]: M. Malliaris, S. Shelah, *Regularity lemmas for stable graphs*, Trans. Amer. Math. Soc. **366** (2014), 1551–1585, DOI 10.1090/S0002-9947-2013-05820-5, arXiv:1102.3904.

[^4]: E. Hrushovski, "The Mordell-Lang conjecture for function fields", J. Amer. Math. Soc. 9 (1996), 667–690, DOI 10.1090/S0894-0347-96-00202-0.

# 연관 문서

## 선수지식

- [모형론](model-theory.md)

## 더 알아보기

- [Morley 범주성 정리](morley-categoricity.md)
- [안정 정규성 보조정리](stable-regularity-lemma.md)

#logic #foundations #algebra
