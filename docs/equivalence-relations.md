# 동치관계

# 개요

**동치관계(equivalence relation)** 는 어떤 차이를 무시할지 정하는 규칙이다. 무시할 차이를 정하면 대상들이 부류로 묶이고, 그 부류를 새 대상으로 삼아 계산을 이어 간다. 분수 $1/2$ 와 $2/4$ , 시계의 13 시와 1 시, 동형인 두 [그래프](graphs.md)가 모두 서로 다르지만 같은 것으로 보기로 한 결과다. 동치관계는 [집합](sets.md)과 순서쌍만으로 정의된다.

# 직관

$1/2$ 와 $2/4$ 를 같은 수로 쓰려고 한다. 분수는 정수의 순서쌍 $(1,2)$ 와 $(2,4)$ 이고 둘은 다른 순서쌍이다. 그래도 같다고 부르는 근거는 $1\cdot 4=2\cdot 2$ 다. 그러므로 $(a,b)$ 와 $(c,d)$ 를 $ad=bc$ 일 때 같다고 선언한다.

이 선언으로 $1/2$ 를 하나의 순서쌍이 아니라 $ad=bc$ 로 이어진 순서쌍 전체 $(1,2),(2,4),(3,6),\ldots$ 로 잡을 수 있다. 여기에 덧셈을 주려면 $(a,b)+(c,d)=(ad+bc,bd)$ 를 순서쌍 하나로 계산한 뒤, 어느 순서쌍을 골라 계산해도 결과가 같은 모임에 떨어지는지 확인해야 한다. 선언이 이 확인을 통과하게 하는 조건 셋이 반사성, 대칭성, 추이성이고, 셋을 갖춘 관계를 동치관계라 한다.

# 정의

## 동치관계

$A$ 위의 이항관계는 곱집합의 부분집합 $R \subseteq A \times A$ 이고, $(x, y) \in R$ 을 $x\thinspace R\thinspace y$ 로 쓴다. 임의의 $x, y, z \in A$ 에 대해 다음 셋을 만족하는 이항관계가 동치관계다. 세 조건은 차례로 반사성(reflexivity), 대칭성(symmetry), 추이성(transitivity)이다.

$$
\begin{aligned}
&x\mathrel{R}x &&\text{반사성}\cr
&x\mathrel{R}y\Rightarrow y\mathrel{R}x &&\text{대칭성}\cr
&(x\mathrel{R}y\ \text{and}\ y\mathrel{R}z)\Rightarrow x\mathrel{R}z &&\text{추이성}
\end{aligned}
$$

직관 절의 관계는 $b,d\ne 0$ 인 정수 순서쌍에서 $(a,b)\mathrel{R}(c,d)\iff ad=bc$ 다. $ab=ba$ 이므로 반사적이고, $ad=bc$ 이면 $cb=da$ 이므로 대칭적이다. $ad=bc$ 와 $cf=de$ 이면 $adf=bcf=bde$ 이고 $d\ne 0$ 이므로 $af=be$ 가 되어 추이적이다. 정수에서 $3$ 으로 나눈 나머지가 같다는 관계도 동치관계다.

대칭성 대신 반대칭성을 요구하면 [부분순서](partial-orders.md)가 된다.

## 동치류와 몫집합

$$
[x]=\lbrace y\in A:x\mathrel{R}y\rbrace,\qquad A/R=\lbrace[x]:x\in A\rbrace
$$

$\lbrack x\rbrack$ 이 $x$ 의 **동치류(equivalence class)** 이고, $A/R$ 이 **몫집합(quotient set)** 이고, $x \mapsto \lbrack x\rbrack$ 이 **몫사상(quotient map)** 이다.

분수의 관계에서 $\lbrack (1,2)\rbrack=\lbrace (1,2),(2,4),(3,6),(-1,-2),\dots\rbrace$ 이고, 이 동치류가 유리수 $1/2$ 다. $3$ 으로 나눈 나머지의 관계에서 $\lbrack 0\rbrack=\lbrace \dots,-3,0,3,6,\dots\rbrace$ 이고 몫집합은 $\lbrace \lbrack 0\rbrack,\lbrack 1\rbrack,\lbrack 2\rbrack\rbrace$ 이다. 몫사상은 $7$ 을 $\lbrack 1\rbrack$ 로 보낸다.

# 성질

## 동치류와 분할

두 동치류는 같거나 서로소다. 공통 원소가 있으면 대칭성과 추이성으로 한쪽의 모든 원소가 다른 쪽에 들어간다. 반사성으로 모든 원소가 자기 동치류에 속하므로 빠지는 원소도 없다.

역으로 분할이 주어지면 "같은 조각에 속함" 이 동치관계이고 그 동치류가 원래 조각이다. 따라서 동치관계와 분할(partition)은 일대일로 대응한다. 몫사상은 항상 전사이고, 무시하기로 한 차이를 이 사상이 지운다.

## 잘 정의됨

몫집합 위에 연산을 정의하려면 대표원(representative)을 바꿔도 결과의 동치류가 같아야 하고, 이 조건을 잘 정의됨(well-definedness)이라 한다. 정수를 3 으로 나눈 나머지로 묶으면 덧셈은 이 조건을 만족한다. 대표원의 절댓값은 만족하지 않는다. $0$ 과 $3$ 이 같은 부류인데 절댓값이 다르다.

몫군, 몫환, 몫위상을 정의할 때 같은 검사를 한다. 몫군이 잘 정의되려면 부분군이 정규여야 하고, 몫환에는 아이디얼이 필요하고, 몫공간의 연속성은 몫위상이 보장한다.

## 동치 폐포

임의의 관계에서 반사, 대칭, 추이 폐포를 취하면 그 관계를 포함하는 가장 작은 동치관계가 되고, 이것을 동치 폐포(equivalence closure)라 한다. 그래프에서 간선으로 이어진다는 관계의 추이 폐포가 연결 성분이고, 이 계산을 수행하는 자료구조가 [서로소 집합](union-find.md)이다.

[실수](real-numbers.md) 두 개의 거리가 1 미만인 관계는 반사적이고 대칭적이지만 추이적이지 않다. $0$ 과 $0.75$ , $0.75$ 와 $1.5$ 가 관계되면서 $0$ 과 $1.5$ 는 관계되지 않는다. 이 관계의 추이 폐포에서는 거리가 1 이상인 두 점도 중간 점들을 거쳐 묶여 실수 전체가 한 부류가 된다. 유사도로 군집을 만드는 알고리즘은 그래서 추이 폐포를 쓰지 않는다.

## 불변량과 완전 불변량

관계된 두 대상에서 같은 값을 주는 함수가 불변량(invariant)이고, 값이 같을 때 반드시 관계되면 완전 불변량(complete invariant)이다. 나머지 연산에서 나머지는 완전 불변량이고, [그래프 동형](graph-isomorphism.md)에서 차수 수열은 완전하지 않은 불변량이다. 대상을 동치관계로 분류하는 문제는 완전 불변량을 하나 찾으면 끝난다.

# 활용

## 몫 구성의 예

분수의 표기, 시계 산술, 방향을 무시한 도형의 분류, 상태 기계의 상태 축약이 모두 몫 구성이다. 각 동치류에서 대표원을 하나 고르는 정규형이 몫집합의 계산 가능한 표현을 준다.

## 몫으로 내려오는 구조

원래 집합의 구조가 몫집합으로 내려오면 [군](groups.md)의 정규부분군에 의한 몫군, [환](rings.md)의 아이디얼에 의한 몫환, [위상 공간](topology.md)의 몫위상이 생긴다. 구조가 내려오지 않으면 그 동치관계는 그 구조와 맞지 않는다.

## 정규형의 계산 비용

동치류마다 대표원을 하나 정하는 규칙이 정규형(normal form)이다. 두 대상이 관계되는지는 각자의 정규형을 계산해 비교하면 판정된다. 기약분수, [행렬](matrices.md)의 [Smith 표준형](smith-normal-form.md), 최소 상태 오토마타가 그런 규칙이고, 정규형을 계산하는 비용이 그 동치관계로 실제 판정을 할 수 있는지를 정한다[^1].

[^1]: Jiří Lebl, *Basic Analysis*, Basic set theory: Relations and equivalence classes. 동치관계와 동치류, 분할과의 대응. https://www.jirka.org/ra/html/sec_basicset.html

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

### 관계의 다른 꼴

- [부분순서](partial-orders.md)
- [수학적 구조주의](mathematical-structuralism.md)

### 동치류를 만드는 구성

- [군 작용](group-actions.md)
- [그래프 동형](graph-isomorphism.md)
- [정수의 합동](modular-arithmetic.md)

### 계산에서의 쓰임

- [서로소 집합 자료구조](union-find.md)
- [유한 오토마타](finite-automata.md)

#set_theory #order_theory
