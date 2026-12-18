# Kaplansky 추측

# 개요

**Kaplansky 추측(Kaplansky's conjectures)** 은 유한 위수의 원소가 없는 군 $G$ 와 체 $K$ 로 만든 [군환](group-rings.md) $K\lbrack G\rbrack$ 에 영인자, 자명하지 않은 단위원, $0$ 과 $1$ 밖의 멱등원이 없다는 세 진술이다. 위수 $2$ 인 원소 $g$ 가 있으면 $(1-g)(1+g)=1-g^2=0$ 이라 영인자가 생긴다. 군이 정수의 덧셈군 $\mathbb Z$ 이면 $K\lbrack\mathbb Z\rbrack$ 는 [Laurent 다항식](laurent-polynomials.md)의 환이고 영인자가 없다.

이 물음은 $\mathbb Z$ 에서 쓴 최고차항 비교를 다른 군의 곱셈으로 대신할 수 있는지로 바뀌고, 대신할 수 있는 군에서는 세 진술이 모두 증명된다.

# 직관

$K\lbrack\mathbb Z\rbrack$ 에서 $\mathbb Z$ 의 원소 $n$ 을 $t^n$ 으로 적으면 원소는 Laurent 다항식이다. $0$ 이 아닌 두 Laurent 다항식을 곱하면 최고차항끼리의 곱이 곱의 최고차항으로 남는다. 최고차항을 만드는 짝이 하나뿐이어서 다른 항과 지워지지 않기 때문이다. 그래서 곱이 $0$ 이 될 수 없다.

같은 비교로 단위원도 정해진다. $ab=1$ 이면 최고차항의 지수끼리 더해 $0$ 이고 최저차항의 지수끼리 더해도 $0$ 이다. 두 식을 빼면 $a$ 와 $b$ 모두 최고차항과 최저차항의 지수가 같아야 하므로, $a$ 와 $b$ 는 항이 하나씩이고 단위원은 $ct^n$ 꼴뿐이다.

군 $\mathbb Z/2=\lbrace 1,g\rbrace$ 에서는 $g^2=1$ 이라 지수가 순환해 최고차항이 없다. 그 결과가 $(1-g)(1+g)=0$ 이다. 세 추측은 위수가 유한한 원소가 없는 군이면 어디서나 최고차항을 대신할 무언가가 있는지를 묻는다.

# 정의

## 꼬임이 없는 군

군 $G$ 에서 항등원이 아닌 모든 원소의 위수가 무한이면 $G$ 를 **꼬임이 없는 군(torsion-free group)** 이라 한다. $\mathbb Z$, $\mathbb Z^n$, 자유군이 꼬임이 없는 군이고, $\mathbb Z/2$ 는 아니다.

## 자명한 단위원

$K\lbrack G\rbrack$ 의 원소 $cg$ ($c\in K$, $c\ne 0$, $g\in G$) 는 역원 $c^{-1}g^{-1}$ 을 가지므로 단위원이다. 이 꼴의 단위원을 **자명한 단위원(trivial unit)** 이라 한다. 직관 절의 $ct^n$ 이 $K\lbrack\mathbb Z\rbrack$ 의 자명한 단위원이다.

## 세 추측

$G$ 가 꼬임이 없는 군이고 $K$ 가 체일 때 다음 세 진술을 Kaplansky 추측이라 한다.

- **단위원 추측(unit conjecture).** $K\lbrack G\rbrack$ 의 단위원은 모두 자명하다.
- **영인자 추측(zero divisor conjecture).** $K\lbrack G\rbrack$ 에 영인자가 없다.
- **멱등원 추측(idempotent conjecture).** $K\lbrack G\rbrack$ 의 멱등원은 $0$ 과 $1$ 뿐이다.

직관 절의 계산은 $G=\mathbb Z$ 에서 셋이 모두 성립함을 보인다.

## 유일곱 군

$G$ 의 공집합이 아닌 유한 부분집합 $A$, $B$ 를 어떻게 골라도 $ab$ ($a\in A$, $b\in B$) 꼴로 한 가지 방법으로만 적히는 원소가 있으면 $G$ 를 **유일곱 군(unique product group)** 이라 한다. 직관 절에서 최고차항을 만드는 짝이 하나뿐이었으므로 $\mathbb Z$ 는 유일곱 군이다.

# 성질

## 세 추측 사이의 관계

영인자 추측은 멱등원 추측을 함의한다. 멱등원 $e$ 는 $e(1-e)=e-e^2=0$ 을 만족하므로, 영인자가 없으면 $e=0$ 이거나 $e=1$ 이다. 단위원 추측도 영인자 추측을 함의한다[^4].

## 유일곱 군에서 성립하는 추측

$G$ 가 유일곱 군이면 $K\lbrack G\rbrack$ 에 영인자가 없다.

$0$ 이 아닌 $a$, $b$ 의 지주, 곧 계수가 $0$ 이 아닌 군 원소의 집합을 $A$, $B$ 라 한다. $AB$ 에서 한 가지로만 적히는 원소 $a_0b_0$ 의 계수는 $a$ 의 $a_0$ 계수와 $b$ 의 $b_0$ 계수의 곱 하나뿐이라 $0$ 이 아니다. 따라서 $ab\ne 0$ 이다.

$\lvert A\rvert+\lvert B\rvert\gt 2$ 이면 유일곱 군에서는 한 가지로만 적히는 원소가 둘 이상 있다[^2]. $ab=1$ 이면 곱의 지주가 $\lbrace 1\rbrace$ 하나이므로 $\lvert A\rvert=\lvert B\rvert=1$ 이고, 단위원 추측도 성립한다.

[좌순서 군](left-orderable-groups.md), 곧 $x\lt y$ 이면 $zx\lt zy$ 인 순서를 갖는 군은 최대 원소를 비교하는 직관 절의 논법으로 유일곱 군이다. $\mathbb Z^n$ 과 자유군이 이런 군이다[^1].

## 꼬임이 없지만 유일곱 군이 아닌 군

Promislow 군 $P$ 는 다음 표시로 주어진다.

$$
P=\langle a,b\mid b^{-1}a^2b=a^{-2},\thinspace a^{-1}b^2a=b^{-2}\rangle
$$

$P$ 는 꼬임이 없지만 유일곱 군이 아니다[^3]. $P$ 는 3차원 평탄 다양체인 Hantzsche–Wendt 다양체의 기본군이고, [Bieberbach 정리](bieberbach-theorems.md)가 다루는 결정군이다.

## Gardam 의 반례

원소가 둘인 체 $\mathbb F_2$ 위의 군환 $\mathbb F_2\lbrack P\rbrack$ 에 자명하지 않은 단위원이 있다[^4]. 따라서 단위원 추측은 틀렸다. Gardam 은 지주의 크기를 정한 단위원의 존재를 불 충족가능성 문제(Boolean satisfiability problem, SAT)로 옮겨 계산기로 찾았고, 찾은 단위원과 그 역원은 각각 $P$ 의 원소 $21$ 개에 걸쳐 있다. Gardam 의 논문은 영인자 추측과 멱등원 추측이 열려 있다고 명시한다[^4].

## 멱등원의 대각합

$K=\mathbb C$ 이면 $\mathbb C\lbrack G\rbrack$ 의 원소의 항등원 계수를 대각합 $\tau$ 라 한다. Kaplansky 는 멱등원 $e$ 에 대해 $\tau(e)$ 가 $0$ 과 $1$ 사이의 실수이고 $e\ne 0$ 이면 $\tau(e)\gt 0$ 임을 증명했다[^5]. $\mathbb Z/2$ 의 멱등원 $(1+g)/2$ 는 $\tau=1/2$ 이다.

# 활용

- 작용소 대수. 멱등원 추측의 해석적 판본이 Kadison–Kaplansky 추측(Kadison–Kaplansky conjecture)이고, [Baum–Connes 추측](baum-connes-conjecture.md)이 성립하는 꼬임이 없는 군에서 증명된다. 쌍곡군이 이런 군이다.
- 군의 순서. 곱셈과 맞는 전순서를 갖는 군의 군환에는 영인자가 없으므로, 매듭군처럼 그런 순서가 알려진 군에서 영인자 추측이 따라 나온다.
- 계산으로 찾는 반례. Gardam 의 반례는 대수 문제를 SAT 로 옮겨 SAT 풀이기(SAT solver)로 해를 찾은 예다.

[^1]: D. S. Passman, *The Algebraic Structure of Group Rings*, Wiley, 1977. 유일곱 군과 순서 있는 군의 결과가 정리되어 있다.

[^2]: A. Strojnowski, "A note on u.p. groups", Communications in Algebra 8 (1980), 231–234.

[^3]: S. D. Promislow, "A simple example of a torsion-free, non unique product group", Bulletin of the London Mathematical Society 20 (1988), 302–304.

[^4]: G. Gardam, "A counterexample to the unit conjecture for group rings", Annals of Mathematics 194 (2021), 967–979.

[^5]: I. Kaplansky, *Fields and Rings*, University of Chicago Press, 1969. 대각합의 결과와 세 문제의 진술이 있다.

# 연관 문서

## 선수지식

- [군환](group-rings.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #group_theory #ring_theory
