# Enriched 범주

# 개요

**Enriched 범주(enriched category)** 는 [범주](category.md)의 두 대상 사이의 사상을 집합으로 모으는 대신, 정해진 [모노이드 범주](monoidal-categories.md) $\mathcal V$ 의 대상 하나로 적는 범주다. 점 사이의 거리 $d(x,y)$ 를 $x$ 에서 $y$ 로 가는 사상의 모임이 놓일 자리에 넣으면, 합성 규칙이 삼각부등식이 되고 항등사상의 규칙이 $d(x,x)=0$ 이 된다. 같은 틀에서 $\mathcal V$ 를 바꾸면 부분순서, [거리 공간](metric-spaces.md), 사상들이 덧셈군을 이루는 범주가 모두 enriched 범주로 나온다. 그래서 범주론의 정리를 이 구조들 위에 한꺼번에 쓸 수 있다.

# 직관

[부분순서](partial-orders.md) 집합 $(P,\le)$ 를 범주로 보면 $x\le y$ 일 때 $x$ 에서 $y$ 로 가는 사상이 하나 있고 아니면 없다. 사상의 모임 대신 참거짓 값 $P(x,y)\in\lbrace 0,1\rbrace$ 을 적어 둔다. $x\le y$ 이면 $1$, 아니면 $0$ 이다.

합성은 $x\to y$ 와 $y\to z$ 가 있으면 $x\to z$ 가 있다는 것이고, 참거짓 값으로는 다음과 같다.

$$
P(y,z)\wedge P(x,y)\le P(x,z)
$$

이것이 추이성이다. 항등사상이 있다는 것은 $1\le P(x,x)$ 이고 반사성이다.

참거짓 값을 $0$ 이상의 실수와 $\infty$ 로 바꾸고 $\wedge$ 를 덧셈으로 바꾼다. 부등호의 방향도 뒤집어 "값이 작을수록 더 참" 으로 읽으면 같은 두 줄이 다음이 된다.

$$
d(y,z)+d(x,y)\ge d(x,z),\qquad 0\ge d(x,x)
$$

삼각부등식과 $d(x,x)=0$ 이다. 사상의 모임 자리에 놓인 값이 어떤 모노이드 범주에 사는지, 그리고 합성을 그 범주의 곱 $\otimes$ 로 적는지만 바뀌었다.

# 정의

## Enriched 범주

$\mathcal V=(\mathcal V\_0,\otimes,I)$ 를 모노이드 범주라 하고 $\mathcal V\_0$ 을 그 밑범주라 한다. **$\mathcal V$-범주($\mathcal V$-category)** $\mathcal A$ 는 다음을 갖춘다.[^1]

- 대상의 집합 $\mathrm{ob}\thinspace\mathcal A$.
- 대상의 쌍 $a,b$ 마다 $\mathcal V\_0$ 의 대상 $\mathcal A(a,b)$. 이것을 hom 대상(hom-object)이라 한다.
- 합성 사상 $M\_{abc}\colon\mathcal A(b,c)\otimes\mathcal A(a,b)\to\mathcal A(a,c)$.
- 항등 사상 $j\_a\colon I\to\mathcal A(a,a)$.

합성은 모노이드 범주의 결합자를 거쳐 결합법칙을 만족하고, $j$ 는 단위자를 거쳐 양쪽 단위법칙을 만족해야 한다. $\mathcal V$ 를 고정한 이런 구조를 통틀어 **enriched 범주** 라 한다.

$\mathcal V$ 에 따라 다음이 나온다.[^1]

| $\mathcal V$ | 대상 | $\otimes$ | $\mathcal V$-범주 |
| --- | --- | --- | --- |
| $\mathbf{Set}$ | 집합 | 곱집합 | 보통의 범주 |
| $\mathbf 2$ | $0\to 1$ 의 두 원소 | $\wedge$ | 원순서 집합 |
| $\mathbb R\_+$ | $\lbrack 0,\infty\rbrack$, 사상은 $s\ge t$ 일 때 $s\to t$ | $+$ | 일반화된 거리공간 |
| $\mathbf{Ab}$ | 아벨군 | [텐서곱](tensor-products.md) | 사상이 아벨군을 이루고 합성이 쌍선형인 범주 |
| $\mathbf{Cat}$ | 작은 범주 | 곱범주 | 2-범주 |

$\mathbb R\_+$ 의 단위 대상은 $0$ 이다. 직관 절의 두 줄이 $\mathbf 2$ 와 $\mathbb R\_+$ 에서 합성 사상과 항등 사상이 있다는 조건이다. 일반화된 거리공간은 Lawvere 가 이 관점에서 본 것이고, 대칭 $d(x,y)=d(y,x)$ 와 $d(x,y)=0\Rightarrow x=y$ 를 요구하지 않는다.[^1]

## Enriched 함자와 자연변환

[함자](functors.md)의 enriched 판본은 다음과 같다. 두 $\mathcal V$-범주 사이의 **$\mathcal V$-함자($\mathcal V$-functor)** $T\colon\mathcal A\to\mathcal B$ 는 대상 사이의 함수와, 쌍마다의 사상 $T\_{ab}\colon\mathcal A(a,b)\to\mathcal B(Ta,Tb)$ 로 되어 있고 합성과 항등을 보존한다.[^1]

$\mathbb R\_+$ 에서 사상 $d(a,b)\to d(Ta,Tb)$ 가 있다는 것은 $d(Ta,Tb)\le d(a,b)$ 다. 그래서 거리공간 사이의 $\mathbb R\_+$-함자는 거리를 늘리지 않는 함수다. $\mathbf 2$ 에서는 $a\le b$ 이면 $Ta\le Tb$ 라는 조건이고, 순서를 지키는 함수다.

[자연변환](natural-transformations.md)도 같은 식으로 옮긴다. 두 $\mathcal V$-함자 $T,S\colon\mathcal A\to\mathcal B$ 사이의 **$\mathcal V$-자연변환($\mathcal V$-natural transformation)** $\alpha$ 는 대상마다의 사상 $\alpha\_a\colon I\to\mathcal B(Ta,Sa)$ 로 되어 있고 자연성 조건을 만족한다.[^1] $\mathbf 2$ 에서 $1\le\mathcal B(Ta,Sa)$ 는 모든 $a$ 에서 $Ta\le Sa$ 라는 조건이다.

# 성질

## 밑범주

$\mathcal V$-범주 $\mathcal A$ 에서 대상은 그대로 두고 사상의 집합을 다음으로 정한 보통의 범주 $\mathcal A\_0$ 을 $\mathcal A$ 의 밑범주라 한다.[^1]

$$
\mathcal A\_0(a,b)=\mathcal V\_0\bigl(I,\mathcal A(a,b)\bigr)
$$

$\mathbf{Ab}$ 에서는 $I=\mathbb Z$ 이고 $\mathbb Z$ 에서 아벨군 $A$ 로 가는 준동형은 $1$ 의 상으로 정해지므로 $\mathcal A\_0(a,b)$ 는 아벨군 $\mathcal A(a,b)$ 의 원소 전체다. $\mathbb R\_+$ 에서는 사상 $0\to d(a,b)$ 가 $d(a,b)=0$ 일 때만 있으므로, 밑범주는 거리가 $0$ 인 쌍만 잇는 원순서다. 이 예에서 보듯 밑범주는 hom 대상이 지닌 정보를 대부분 버린다.

## 닫힌 모노이드 범주

대칭 모노이드 범주 $\mathcal V$ 에서 함자 $-\otimes Y$ 가 오른쪽 [수반](adjunctions.md) $\lbrack Y,-\rbrack$ 를 가지면 $\mathcal V$ 를 **닫힌(closed)** 모노이드 범주라 한다. 곧 다음 전단사가 $X,Z$ 에 대해 자연스럽게 성립한다.

$$
\mathcal V\_0(X\otimes Y,Z)\cong\mathcal V\_0(X,\lbrack Y,Z\rbrack)
$$

이때 $\mathcal V$ 자신이 $\mathcal V$-범주가 된다. 대상은 $\mathcal V\_0$ 의 대상이고 hom 대상은 $\lbrack X,Y\rbrack$ 다.[^1]

$\mathbf 2$ 에서는 $x\wedge y\le z$ 와 $x\le(y\Rightarrow z)$ 가 같으므로 $\lbrack y,z\rbrack$ 는 함의 $y\Rightarrow z$ 다. $\mathbb R\_+$ 에서는 $x+y\ge z$ 와 $x\ge\max(z-y,0)$ 이 같으므로 다음이 나온다.

$$
\lbrack y,z\rbrack=\max(z-y,\thinspace 0)
$$

그래서 $\lbrack 0,\infty\rbrack$ 자신이 일반화된 거리공간이고, 그 거리는 $y$ 에서 $z$ 로 올라가는 양만 세고 내려가는 것은 $0$ 으로 친다. $d(1,3)=2$ 이고 $d(3,1)=0$ 이어서 대칭이 아니다.

# 활용

- 거리공간을 범주로 보기. 거리공간을 $\mathbb R\_+$-범주로 보면 거리를 늘리지 않는 함수가 함자가 되므로, 수반과 극한 같은 범주론의 구성을 거리공간 사이의 함수에 그대로 쓸 수 있다.
- 사상에 구조가 있는 범주. 가환환 위의 가군 범주처럼 사상의 모임이 아벨군이고 합성이 쌍선형인 범주는 $\mathbf{Ab}$-범주이고, [아벨 범주](abelian-categories.md)의 정의가 이 구조 위에 선다.
- 고차 범주. $\mathbf{Cat}$-범주인 2-범주는 사상 사이의 사상을 갖는 첫 단계이고, [무한 범주](infinity-categories.md)가 이 단계를 모든 차수로 늘린다.

[^1]: G. M. Kelly, *Basic Concepts of Enriched Category Theory*, Reprints in Theory and Applications of Categories 10 (2005), https://emis.univie.ac.at/journals/TAC/reprints/articles/10/tr10.pdf. 1.2 절이 V-범주, V-함자, V-자연변환의 정의와 Set, 2, Ab, Cat, R+ 의 예, Lawvere 의 일반화된 거리공간을, 1.3 절이 밑범주를, 1.5 절과 1.6 절이 닫힌 모노이드 범주와 V 자신이 V-범주가 되는 것을 다룬다.

# 연관 문서

## 선수지식

- [모노이드 범주](monoidal-categories.md)

## 더 알아보기

아직 연결한 문서가 없다.

#category_theory #algebra #order_theory
