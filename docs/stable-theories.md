# 안정 이론

# 개요

**안정 이론(stable theory)** 은 원소를 매개변수 위에서 만족하는 논리식으로 구별할 때, 구별되는 종류의 수가 매개변수의 수를 넘지 않는 [모형론](model-theory.md)의 이론이다. 대수적으로 닫힌 체에서 셀 수 있는 부분체 $A$ 를 매개변수로 쓰면 원소는 $A$ 위의 기약다항식 하나나 초월적이라는 조건 하나로 구별되므로, 종류가 셀 수 있게 많다. 이 셈이 매개변수의 수 이하로 유지되는 이론에서는 선형 독립과 대수적 독립을 함께 다루는 독립 관계가 정의되고, 이 관계로 모형의 개수를 세는 분류를 한다.

# 직관

대수적으로 닫힌 체 $K$ 와 그 부분체 $A$ 를 잡고, 원소 $a\in K$ 가 $A$ 의 원소를 매개변수로 쓴 논리식 가운데 어느 것을 만족하는지 적는다. 대수적으로 닫힌 체의 이론은 한정사 소거(quantifier elimination)를 가지므로 이 목록은 다항식 등식과 부등식만으로 정해진다. $a$ 가 $A$ 위에서 대수적이면 $A\lbrack x\rbrack$ 의 기약다항식 하나가 목록을 결정하고, 그렇지 않으면 목록은 " $0$ 이 아닌 모든 $A$ 계수 다항식 $p$ 에 대해 $p(a)\ne0$" 하나다. $A$ 가 가산이면 $A\lbrack x\rbrack$ 의 기약다항식도 가산 개이므로 목록은 가산 개다.

[실수](real-numbers.md)체에서 같은 계산을 하면 답이 달라진다. $A=\mathbb Q$ 로 두고 $a\in\mathbb R$ 의 목록을 적으면, 목록에는 $q\lt a$ 인 유리수 $q$ 가 어느 것인지가 들어 있다. 유리수를 가르는 방식이 실수 하나마다 다르고 그런 가름이 연속체 개이므로, 가산 개의 매개변수 위에 비가산 개의 목록이 생긴다. 목록의 개수가 매개변수의 개수를 넘지 않는 쪽을 안정이라 부르고, 넘는 쪽에는 $q\lt a$ 처럼 매개변수를 잘게 가르는 논리식이 있다.

# 정의

## 타입

$T$ 의 모형 $M$ 과 부분집합 $A\subseteq M$ 을 잡는다. $a\in M^n$ 의 $A$ 위 **타입(type)** 은

$$
\mathrm{tp}(a/A)=\lbrace \varphi(x):\varphi \text{ 의 매개변수가 } A \text{ 에 있고 } M\models\varphi(a)\rbrace
$$

이다. $A$ 위 $n$ 변수 타입 전체를 $S_n(A)$ 라 쓴다. $S_n(A)$ 의 원소는 $A$ 를 매개변수로 한 논리식의 모임 가운데 유한히 만족 가능하고 모든 논리식에 대해 결정된 것과 같다.

$M=\mathbb C$, $A=\mathbb Q$ 이면 $\mathrm{tp}(\sqrt2/\mathbb Q)$ 는 $x^2-2=0$ 을 포함하고 이 등식 하나로 정해지며, $\mathrm{tp}(-\sqrt2/\mathbb Q)$ 와 같다. $\mathrm{tp}(\pi/\mathbb Q)$ 는 $0$ 이 아닌 모든 유리계수 다항식 $p$ 에 대해 $p(x)\ne 0$ 을 포함한다. $S_1(\mathbb Q)$ 는 유리수 위의 모닉 기약다항식마다 하나, 그리고 초월적 타입 하나로 이루어져 가산이다.

## 안정성

무한 [기수](cardinality.md) $\lambda$ 에 대해, $\vert A\vert\le\lambda$ 인 모든 $A$ 에서 $\vert S_1(A)\vert\le\lambda$ 이면 $T$ 가 **λ 안정(λ-stable)** 이라 한다.

어떤 무한 기수 $\lambda$ 에서 $\lambda$ 안정이면 $T$ 가 **안정(stable)** 이다. $\aleph_0$ 안정인 이론을 $\omega$ 안정($\omega$-stable)이라 부른다. 위 계산을 가산 부분체 전체로 넓히면 대수적으로 닫힌 체의 이론은 $\omega$ 안정이다.

실폐체의 이론은 $\aleph_0$ 안정이 아니다. 직관 절대로 $S_1(\mathbb Q)$ 가 유리수의 가름마다 다른 타입을 가져 연속체 개다.

## 순서 성질

논리식 $\varphi(x,y)$ 가 $T$ 에서 **순서 성질(order property)** 을 갖는다는 것은, $T$ 의 어떤 모형에 원소열 $(a_i)\_{i\in\mathbb N}$ 과 $(b_j)\_{j\in\mathbb N}$ 이 있어

$$
\models\varphi(a_i,b_j)\iff i\lt j
$$

가 성립한다는 뜻이다. 실폐체의 이론에서 $\varphi(x,y)$ 를 $x\lt y$ 로 두고 $a_i=b_i=i$ 로 잡으면 $\varphi(a_i,b_j)$ 는 $i\lt j$ 일 때만 참이다.

# 성질

## 순서 성질과의 동치

$T$ 가 안정인 것과 $T$ 의 어떤 논리식도 순서 성질을 갖지 않는 것이 같다.[^1]

순서 성질이 있으면 콤팩트성 정리(compactness theorem)로 원소열의 첨자를 조밀한 선형순서로 바꿀 수 있고, 직관 절의 계산대로 가름마다 다른 타입이 생겨 타입 개수가 매개변수 개수를 넘는다. 반대 방향은 순서 성질이 없으면 모든 타입이 정의 가능(definable)하다는 사실에서 나온다. 가산 이론에서 타입 $p\in S_1(A)$ 는 논리식 $\varphi(x,y)$ 마다 $A$ 의 매개변수를 쓴 논리식 하나로 정해지므로 $\vert S_1(A)\vert\le\vert A\vert^{\aleph_0}$ 이고, $\lambda^{\aleph_0}=\lambda$ 인 $\lambda$ 에서 $\lambda$ 안정이다.

## 대표적인 이론의 안정성

| 이론 | 안정성 | 타입을 결정하는 것 |
| --- | --- | --- |
| 상등만 갖춘 무한 집합 | $\omega$ 안정 | 매개변수 가운데 어느 것과 같은가 |
| 가산 체 위 무한 차원 벡터공간 | $\omega$ 안정 | 매개변수와의 선형 종속 관계 |
| 대수적으로 닫힌 체 | $\omega$ 안정 | 매개변수 위의 기약다항식 |
| 나누어지는 꼬임 없는 아벨군 | $\omega$ 안정 | 매개변수가 생성하는 부분군과의 관계 |
| [실폐체](real-closed-fields.md) | 불안정 | 순서가 가름을 연속체 개 만든다 |
| 무작위 [그래프](graphs.md)(random graph) | 불안정 | 인접 관계가 유한 부분집합마다 다른 원소를 요구한다 |
| [Peano 공리](peano-axioms.md)의 1차 이론 | 불안정 | 순서를 논리식으로 정의한다 |

## 안정성 스펙트럼

가산 이론 $T$ 가 안정이면 $T$ 가 $\lambda$ 안정인 기수 $\lambda$ 의 모임은 세 가지 꼴 가운데 하나다.[^1] 무한 기수 전체이거나, $\lambda\ge2^{\aleph_0}$ 인 기수 전체이거나, $\lambda^{\aleph_0}=\lambda$ 인 기수 전체다.

첫째 꼴이 $\omega$ 안정이고, 첫째나 둘째 꼴을 가진 이론을 초안정(superstable)이라 한다. 가산 이론이 $\omega$ 안정이면 모든 무한 기수에서 안정하다.

## 갈래짓기 독립

$A\subseteq B$ 이고 $p\in S_n(A)$ 일 때, $p$ 를 포함하는 $q\in S_n(B)$ 가 매개변수를 늘리면서 새 조건을 더하지 않으면 $q$ 가 $p$ 의 **비갈래 확장(non-forking extension)** 이다. 안정 이론에서는 모든 타입에 비갈래 확장이 있고 그 개수가 유계다.[^2]

이 관계로 $a$ 와 $b$ 가 $A$ 위에서 독립이라는 말을 정하고, 이것을 갈래짓기 독립(forking independence)이라 한다. $\mathrm{tp}(a/A\cup b)$ 가 $\mathrm{tp}(a/A)$ 의 비갈래 확장일 때다. 안정 이론에서 이 독립은 대칭적이고 추이적이며 유한 부분집합에서 결정된다.

벡터공간에서는 선형 독립이, 대수적으로 닫힌 체에서는 대수적 독립이 이 관계와 같다. 두 독립 개념이 안정성이라는 한 조건에서 나온다.

## Morley 위수

$\omega$ 안정 이론에서 각 타입에 서수 값의 **Morley 위수(Morley rank)** 와 자연수 값의 **Morley 정도(Morley degree)** 가 붙는다. 위수는 정의 가능 집합을 더 작은 조각으로 쪼갤 수 있는 횟수를 재고, 정도는 그 위수에서 갈라지는 조각의 개수를 센다.

대수적으로 닫힌 체에서 정의 가능 집합의 Morley 위수는 그 집합의 Zariski 닫음의 차원과 같다.[^2] $\mathbb C^2$ 에서 곡선 $y=x^2$ 의 Morley 위수는 $1$, 평면 전체는 $2$ 다.

# 활용

- 비동형 모형의 개수. 이론 $T$ 와 기수 $\lambda$ 마다 크기 $\lambda$ 인 비동형 모형의 개수를 센다. $T$ 가 불안정하면 비가산 $\lambda$ 마다 개수가 최댓값 $2^\lambda$ 이다.[^1] 안정이면서 추가 조건을 만족하는 이론에서만 개수가 불변량 몇 개로 기술된다.
- 함수체 위의 Mordell–Lang. [미분적으로 닫힌 체](differentially-closed-fields.md)와 분리 닫힌 체(separably closed field)가 안정 이론이고, 그 안에서 갈래짓기 독립과 Morley 위수로 아벨 다양체(abelian variety)의 부분군을 분석해 함수체 판본의 [Mordell–Lang 추측](mordell-lang.md)을 증명한다.[^2]
- 안정 정규성. 그래프의 인접 관계를 논리식으로 보아 순서 성질이 없는 족으로 제한하면, [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)의 분할에서 예외 쌍이 사라지고 각 쌍의 밀도가 $0$ 이나 $1$ 에 가까워진다.[^3]

[^1]: S. Shelah, *Classification Theory and the Number of Non-Isomorphic Models*, 2판 (1990), II 장과 III 장. 순서 성질과의 동치는 II.2, 안정성 스펙트럼은 II.3, 모형 개수의 하한은 VIII장.

[^2]: A. Pillay, *Geometric Stability Theory* (1996), 1장과 2장. 갈래짓기 독립의 성질과 Morley 위수. 미분 대수 쪽 응용의 서술은 E. Bouscaren 엮음, *Model Theory and Algebraic Geometry* (1998).

[^3]: M. Malliaris, S. Shelah, *Regularity lemmas for stable graphs*, Trans. Amer. Math. Soc. **366** (2014), 1551–1585.

# 연관 문서

## 선수지식

- [모형론](model-theory.md)

## 더 알아보기

- [Morley 범주성 정리](morley-categoricity.md)
- [안정 정규성 보조정리](stable-regularity-lemma.md)

#logic #foundations #algebra
