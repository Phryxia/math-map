# Paris–Harrington 정리

# 개요

**Paris–Harrington 정리(Paris–Harrington theorem)** 는 유한집합의 색칠에 관한 참인 명제 가운데 자연수의 기본 공리로는 증명되지 않는 것이 있다는 정리다. 여섯 수에서 만드는 쌍 $15$ 개를 두 색으로 칠하는 색칠(coloring)을 어떻게 하든 세 쌍이 모두 같은 색인 세 수가 나오고, 묶이는 집합의 크기를 키워도 범위를 충분히 크게 잡으면 그런 집합이 나온다. 이 유한 Ramsey 정리는 1차 이론인 [Peano 산술](peano-axioms.md)(Peano arithmetic, PA)에서 증명된다. 묶인 집합의 원소 수가 그 집합의 가장 작은 원소 이상이어야 한다는 조건을 덧붙이면, 명제는 여전히 참이지만 필요한 범위가 Peano 산술이 전역성을 증명하는 어떤 함수보다도 빨리 자라 Peano 산술로는 증명되지 않는다.

# 직관

[Ramsey 이론](ramsey-theory.md)의 유한 Ramsey 정리(finite Ramsey theorem)는 $\lbrace 1,\dots,N\rbrace$ 의 두 원소 부분집합을 두 색으로 칠할 때 세 원소가 서로 같은 색으로 묶이는 $N$ 이 있다고 말한다. $N=6$ 이면 충분하다. 여섯 수에서 만드는 쌍 $15$ 개를 어떻게 칠해도 한 색으로 묶인 세 수가 나오고, $N=5$ 에는 반례 색칠이 있다. 묶이는 크기를 $m$ 으로 키우면 필요한 $N$ 이 커지고, 그 $N$ 이 언제나 있다는 것을 Peano 산술이 증명한다. 쌍 대신 $n$ 원소 부분집합을 칠하고, 두 색 대신 $k$ 색을 써도 같은 정리가 성립한다.

이제 요구를 바꾼다. 한 색으로 묶인 집합 $H$ 의 원소 수를 $m$ 이상으로 요구하면서, 원소 수가 $H$ 의 가장 작은 원소 이상이기를 함께 요구한다. $\lbrace 3,10,57\rbrace$ 은 원소가 셋이고 가장 작은 원소가 $3$ 이라 조건을 만족한다. $\lbrace 5,9\rbrace$ 는 원소가 둘인데 가장 작은 원소가 $5$ 이므로 만족하지 않는다. $5$ 보다 큰 원소만 더한다면 셋을 더 넣어야 한다.

바뀐 요구에서는 반례 색칠을 만들기가 쉬워진다. 작은 수가 든 집합은 원소 수 요구가 약하므로, 반례를 만들려면 작은 수들이 한 색으로 묶이는 것부터 막으면 된다. 그러면 한 색으로 묶인 집합은 큰 수들로만 이루어지고 그만큼 원소를 많이 가져야 한다. 같은 $m$ 에서 필요한 $N$ 이 훨씬 커진다.

# 정의

## 상대적으로 큰 집합

유한집합 $H\subseteq\mathbb N$ 이

$$
\vert H\vert\ge\min H
$$

를 만족하면 **상대적으로 큰 집합(relatively large set)** 이라 한다. 빈집합은 제외한다. 직관 절의 $\lbrace 3,10,57\rbrace$ 은 $3\ge 3$ 이라 상대적으로 크고, $\lbrace 5,9\rbrace$ 는 $2\lt 5$ 라 상대적으로 크지 않다.

## 강화된 Ramsey 명제

$\lbrack N\rbrack^n$ 을 $\lbrace 1,\dots,N\rbrace$ 의 $n$ 원소 부분집합 전체라 한다. 기호

$$
N\to\_\ast(m)^n\_k
$$

는 임의의 색칠 $c:\lbrack N\rbrack^n\to\lbrace 1,\dots,k\rbrace$ 에 대해 $\vert H\vert\ge m$ 이고 상대적으로 큰 동질 집합 $H\subseteq\lbrace 1,\dots,N\rbrace$ 가 있다는 뜻이다. 여기서 $n,k,m$ 은 양의 정수이고, $c$ 가 $\lbrack H\rbrack^n$ 위에서 상수인 집합 $H$ 를 $c$ 의 동질 집합(homogeneous set)이라 한다. $m\lt n$ 이면 원소가 $n$ 개 미만인 $H$ 는 $\lbrack H\rbrack^n$ 이 비어 요구를 자명하게 만족하므로, 보통 $m\ge n$ 인 경우만 따진다. 이 기호로 적은

$$
\mathrm{PH}:\quad\forall n\thinspace\forall k\thinspace\forall m\thinspace\exists N\quad N\to\_\ast(m)^n\_k
$$

가 **강화된 Ramsey 명제(strengthened finite Ramsey theorem)** 다. 기호 $\mathrm{PH}$ 는 Paris 와 Harrington 의 머리글자다. 상대적으로 크다는 조건을 빼면 유한 Ramsey 정리다.

$n=2$, $k=2$, $m=3$ 이면 색칠 $c$ 는 쌍마다 두 색 가운데 하나를 준다. $H=\lbrace 2,7,9\rbrace$ 의 세 쌍 $\lbrace 2,7\rbrace$, $\lbrace 2,9\rbrace$, $\lbrace 7,9\rbrace$ 가 같은 색이면, $\vert H\vert=3\ge m$ 이고 $3\ge\min H=2$ 이므로 $H$ 가 요구를 만족한다. $\lbrace 4,7,9\rbrace$ 는 같은 색이어도 $3\lt 4$ 라 요구를 만족하지 않는다.

# 성질

## 무한 Ramsey 정리에서의 유도

강화된 Ramsey 명제는 참이다.

어떤 $n,k,m$ 에서 모든 $N$ 이 실패한다고 하자. $N$ 마다 반례 색칠이 있다. 큰 $N'$ 의 반례 색칠을 $\lbrack N\rbrack^n$ 으로 제한해도 반례다. 제한한 색칠에서 요구를 만족하는 $H$ 가 있다면 같은 $H$ 가 원래 색칠에서도 요구를 만족하기 때문이다. 높이 $N$ 의 마디(node)를 $\lbrack N\rbrack^n$ 의 반례 색칠로 두고 제한 관계로 이으면 나무(tree)가 되고, 각 높이의 색칠은 유한 개다. [König 보조정리](konig-lemma.md)(König's lemma)가 무한 가지(infinite branch)를 주고, 그 가지가 양의 정수의 $n$ 원소 부분집합 전체 $\lbrack\mathbb N\rbrack^n$ 의 색칠 $c$ 를 정한다.

무한 Ramsey 정리(infinite Ramsey theorem)는 양의 정수의 $n$ 원소 부분집합을 $k$ 색으로 칠하면 $\lbrack A\rbrack^n$ 위에서 색이 하나뿐인 무한집합 $A$ 가 있다는 정리다. 이 정리로 $c$ 가 $\lbrack A\rbrack^n$ 위에서 상수인 무한집합 $A$ 를 얻는다. $A$ 의 가장 작은 원소를 $a$ 라 하고 $A$ 의 처음 $\max(m,a)$ 개 원소를 $H$ 로 잡으면 $c$ 는 $\lbrack H\rbrack^n$ 위에서 상수이고, $\vert H\vert=\max(m,a)\ge m$ 이며 $\vert H\vert\ge a=\min H$ 이다. $H\subseteq\lbrace 1,\dots,N\rbrace$ 인 $N$ 을 잡으면 그 $N$ 의 색칠이 반례가 아니므로 모순이다.

이 논증은 무한집합을 거친다. Peano 산술은 유한 Ramsey 정리를 증명하므로, 강화된 Ramsey 명제를 유한 Ramsey 정리에서 Peano 산술 안의 논증으로 끌어낼 수는 없다. 그런 논증이 있다면 Peano 산술이 이 명제를 증명할 것이다.

## Peano 산술에서의 독립성

Peano 산술은 강화된 Ramsey 명제를 증명하지 않는다. Paris 와 Harrington 이 1977 년에 증명했다.[^1]

증명이 둘 있다. 하나는 증가 속도를 재는 것이고, Ketonen 과 Solovay 가 냈다[^2]. $N\to\_\ast(m)^n\_k$ 를 만족하는 가장 작은 $N$ 은 $n,k,m$ 의 계산 가능한 함수이고, Peano 산술이 전역성을 증명하는 모든 계산 가능한 함수를 앞지른다. 그러므로 Peano 산술은 이 함수가 전역 함수(total function)임을, 곧 명제 $\mathrm{PH}$ 를 증명하지 못한다. 지수 $n$ 을 고정한 명제는 Peano 산술에서 증명되고[^5], 독립성은 $n$ 을 함께 키울 때 생긴다.

다른 하나는 Paris 와 Harrington 의 원래 증명이고, 모형을 만든다. Peano 산술의 비표준 모형(nonstandard model)은 표준 자연수보다 큰 원소를 가진 모형이다. 강화된 Ramsey 명제를 비표준 크기의 인자에 적용하면 그런 모형 안에 다시 Peano 산술의 모형이 되는 시작 절편(initial segment)을 만들 수 있다. 이 논증을 Peano 산술 안에서 형식화하면 Peano 산술은 "강화된 Ramsey 명제이면 Peano 산술이 무모순이다" 를 증명한다. 따라서 Peano 산술이 이 명제를 증명한다면 자기 무모순성도 증명하게 되어 [Gödel 불완전성 정리](godel-incompleteness.md)의 둘째 정리와 어긋난다.

## 유한 Ramsey 정리와의 차이

유한 Ramsey 정리는 Peano 산술에서 증명되므로, 그 최소 $N$ 을 주는 함수는 Peano 산술이 전역성을 증명하는 [재귀함수](recursive-functions.md)다. 상대적으로 크다는 조건 하나가 증가 속도를 그런 함수 전체보다 빠르게 올린다[^2]. 함수의 증가 속도를 서수로 매기는 방법은 [빠르게 자라는 계층](fast-growing-hierarchy.md)에 있다.

# 활용

- 자기 지시 없는 독립 명제. Gödel 문장은 증명 가능성 술어로 자기를 가리키게 만든 식이라 산술의 다른 명제와 생김새가 다르다. 강화된 Ramsey 명제는 유한집합과 색칠만으로 적히고, Peano 산술에서 독립인 명제가 조합론 안에도 있음을 보인다.
- 체계의 세기 측정. 체계가 전역성을 증명하는 재귀함수의 증가 속도로 그 체계의 세기를 잰다. 강화된 Ramsey 명제는 Peano 산술의 증명론적 서수(proof-theoretic ordinal) $\varepsilon_0$ 를 조합론 명제의 증가 속도로 드러낸다. [Goodstein 정리](goodstein-theorem.md)도 같은 서수를 드러낸다.
- 공리 강도의 비교. [역수학](reverse-mathematics.md)은 정리마다 그 증명에 필요한 공리를 찾는다. [2차 산술](second-order-arithmetic.md)의 부분체계 가운데 산술적 내포 공리(arithmetical comprehension axiom)를 갖춘 $\mathrm{ACA}\_0$ 는 산술 문장에 대해 Peano 산술의 보존적 확장(conservative extension)이므로[^3] 강화된 Ramsey 명제를 증명하지 못한다. 위 논증은 모든 $n$ 에 대한 무한 Ramsey 정리를 쓴다. 이것은 $\mathrm{ACA}\_0$ 에 모든 $X$ 와 $n$ 에 대해 $n$ 번째 Turing 점프(Turing jump) $X^{(n)}$ 이 있다는 공리를 더한 $\mathrm{ACA}\_0'$ 과 동치다[^4].

[^1]: J. Paris and L. Harrington, "A Mathematical Incompleteness in Peano Arithmetic", in J. Barwise (ed.), *Handbook of Mathematical Logic*, North-Holland (1977), 1133–1142, ISBN 978-0-7204-2285-6.
[^2]: J. Ketonen, R. Solovay, "Rapidly growing Ramsey functions", *Annals of Mathematics* 113 (1981), 267–314, DOI 10.2307/2006985. 최소 N 이 Peano 산술이 전역성을 증명하는 계산 가능한 함수를 모두 앞지른다는 서술은 https://en.wikipedia.org/wiki/Paris%E2%80%93Harrington_theorem 을 따른다.
[^5]: arXiv:1601.08185, "Proof Lengths for Instances of the Paris-Harrington Principle".
[^3]: S. G. Simpson, *Subsystems of Second Order Arithmetic*, 2nd ed., Cambridge University Press (2009), ISBN 978-0-521-88439-6.
[^4]: B. Anderson, J. Hirst, "Partitions of trees and ACA′₀", arXiv:0809.2267.

# 연관 문서

## 선수지식

- [Ramsey 이론](ramsey-theory.md)
- [Gödel 불완전성 정리](godel-incompleteness.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #combinatorics #foundations
