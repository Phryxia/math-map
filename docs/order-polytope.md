# 순서 다면체

# 개요

**순서 다면체(order polytope)** 는 유한 [부분순서](partial-orders.md)의 원소마다 $0$ 과 $1$ 사이의 값을 순서를 어기지 않게 매긴 점 전체가 이루는 다면체다. 일 $a$, $b$, $c$ 가 있고 $c$ 는 $a$ 와 $b$ 를 모두 끝낸 뒤에만 할 수 있으면, 세 일을 한 줄로 세우는 방법은 $abc$ 와 $bac$ 둘이다. 이런 방법의 수는 일이 많아지면 직접 세기 어렵다. 순서 다면체의 부피에 원소 개수 $n$ 의 계승(factorial) $n!$ 을 곱하면 이 수가 나오므로, 세는 문제가 부피를 재는 문제로 바뀐다.

# 직관

세 일에 $0$ 과 $1$ 사이의 시각 $f_a,f_b,f_c$ 를 아무렇게나 뽑는다. 세 시각은 확률 $1$ 로 서로 다르고, 크기 순서는 $3!=6$ 가지가 똑같은 확률로 나온다. 시각을 일을 하는 순간으로 보면 $f_a\le f_c$, $f_b\le f_c$ 인 경우가 순서를 지킨 일정이고, 크기 순서로는 $c$ 가 마지막인 $abc$ 와 $bac$ 두 가지다. 세 시각을 단위정육면체 $\lbrack 0,1\rbrack^3$ 에서 고르게 뽑았으므로, 어떤 조건이 성립할 확률은 그 조건을 만족하는 점이 정육면체에서 차지하는 부피와 같다. 그래서 순서를 지키는 점 $(f_a,f_b,f_c)$ 가 단위정육면체에서 차지하는 부피는 $2/6=1/3$ 이다.

같은 부피를 적분으로 구할 수 있다. $f_c$ 를 고정하면 $f_a$ 와 $f_b$ 가 각각 $[0,f_c]$ 에서 움직이므로 단면의 넓이가 $f_c^2$ 이고, 이것을 $0$ 부터 $1$ 까지 적분하면 $1/3$ 이다.

정육면체는 세 좌표의 크기 순서에 따라 부피 $1/6$ 인 조각 여섯 개로 나뉜다. 순서를 지키는 점의 집합은 그 가운데 $abc$ 와 $bac$ 에 해당하는 두 조각을 합친 것이다.

# 정의

$P$ 를 원소가 $n$ 개인 유한 부분순서라 한다. $\mathbb R^P$ 는 $P$ 의 원소마다 실수 하나를 대응시키는 함수 $f\colon P\to\mathbb R$ 전체다. 원소 $x$ 의 값 $f(x)$ 를 좌표 하나로 보면 $\mathbb R^n$ 과 같다. 다음 집합을 $P$ 의 순서 다면체라 하고 $\mathcal O(P)$ 로 쓴다.

$$
\mathcal O(P)=\lbrace f\in\mathbb R^P:0\le f(x)\le 1,\quad x\le y\Rightarrow f(x)\le f(y)\rbrace
$$

부등식 유한 개로 정해지는 유계 집합이므로 [볼록 다면체](convex-polytopes.md)다. 직관 절의 $P=\lbrace a,b,c\rbrace$, $a\lt c$, $b\lt c$ 에서 $\mathcal O(P)$ 는 $0\le f_a\le f_c\le 1$, $0\le f_b\le f_c$ 인 점의 집합이다.

$P$ 의 원소를 한 줄로 세우되 $x\lt y$ 이면 $x$ 를 $y$ 보다 앞에 두는 나열을 **선형 확장(linear extension)** 이라 한다. 선형 확장의 개수를 $e(P)$ 로 쓴다. 직관 절의 $P$ 는 $e(P)=2$ 다.

$U\subseteq P$ 가 $x\in U$, $x\le y$ 이면 $y\in U$ 를 만족하면 **위 집합(up-set)** 이라 한다. 직관 절의 $P$ 의 위 집합은 $\varnothing$, $\lbrace c\rbrace$, $\lbrace a,c\rbrace$, $\lbrace b,c\rbrace$, $\lbrace a,b,c\rbrace$ 다섯이다. 위 집합은 필터(filter)라고도 한다.[^1]

# 성질

## 꼭짓점

정리. $\mathcal O(P)$ 의 꼭짓점은 위 집합 $U$ 의 지시함수(indicator function) $\mathbf 1_U$ 전부다. $\mathbf 1_U$ 는 $U$ 의 원소에서 $1$, 나머지 원소에서 $0$ 인 함수다.[^1]

직관 절의 $P$ 에서 꼭짓점은 $(f_a,f_b,f_c)$ 로 $(0,0,0)$, $(0,0,1)$, $(1,0,1)$, $(0,1,1)$, $(1,1,1)$ 이다.

증명의 요지. $\mathbf 1_U$ 는 순서를 지키는 $0,1$ 값 함수이고, 정육면체의 꼭짓점이므로 $\mathcal O(P)$ 의 꼭짓점이다. 거꾸로 $f\in\mathcal O(P)$ 가 갖는 $0$ 보다 큰 서로 다른 값을 $0\lt c_1\lt\dots\lt c_k\le 1$ 이라 하고 $c_0=0$ 으로 둔다. $i=1,\dots,k$ 마다 $U_i=\lbrace x\in P:f(x)\ge c_i\rbrace$ 는 위 집합이고, $f$ 는 다음과 같이 쓰인다.

$$
f=\sum\_{i=1}^{k}(c_i-c\_{i-1})\thinspace\mathbf 1\_{U_i}
$$

계수의 합이 $c_k\le 1$ 이므로 나머지를 $\mathbf 1\_\varnothing=0$ 에 주면 $f$ 는 위 집합의 지시함수들의 볼록 결합이다. 그래서 $\mathcal O(P)$ 는 위 집합의 지시함수들의 볼록 껍질이다. 볼록 껍질의 꼭짓점은 그 껍질을 만든 점 가운데에서만 나오므로 $\mathbf 1_U$ 밖의 꼭짓점은 없다.

## 부피와 선형 확장

정리. $\mathrm{vol}(\mathcal O(P))=e(P)/n!$ 이다.[^1]

증명의 요지. 선형 확장을 하나 잡아 그 순서대로 $x_1,\dots,x_n$ 이라 하면, 다음 단체(simplex)의 점은 $P$ 의 순서를 지키므로 모두 $\mathcal O(P)$ 에 든다.

$$
\lbrace f:0\le f(x_1)\le\dots\le f(x_n)\le 1\rbrace
$$

각 단체의 부피는 $1/n!$ 이다. 거꾸로 $f\in\mathcal O(P)$ 의 좌표를 작은 값부터 늘어놓고, 값이 같은 원소끼리는 $P$ 에서 작은 원소를 앞에 두면 선형 확장이 하나 나오고, $f$ 는 그 선형 확장의 단체에 든다. 그래서 단체들이 $\mathcal O(P)$ 를 덮고, 서로 다른 선형 확장의 단체는 경계에서만 만난다.

## 격자점과 순서 다항식

$m$ 원소 사슬(chain) $1\lt 2\lt\dots\lt m$ 은 모든 두 원소가 비교되는 부분순서다. $\Omega(P,m)$ 을 $P$ 에서 이 사슬로 가는 순서 보존 사상(order-preserving map), 곧 $x\le y$ 이면 $\eta(x)\le\eta(y)$ 인 함수 $\eta$ 의 개수라 한다. $m\mathcal O(P)$ 의 격자점(lattice point), 곧 정수 좌표 점은 $P$ 에서 $\lbrace 0,\dots,m\rbrace$ 로 가는 순서 보존 사상이므로 그 개수는 $\Omega(P,m+1)$ 이다.[^1] 꼭짓점이 정수점인 다면체의 격자점 개수는 $m$ 의 다항식이므로 $\Omega(P,m)$ 도 $m$ 의 다항식이고, 이 다항식을 **순서 다항식(order polynomial)** 이라 한다. 곧 $\Omega(P,m+1)$ 이 $\mathcal O(P)$ 의 [Ehrhart 다항식](ehrhart-polynomial.md)이다.

직관 절의 $P$ 에서는 $f(c)=k$ 로 고정하면 $f(a),f(b)$ 가 각각 $k$ 가지씩이므로 다음과 같다.

$$
\Omega(P,m)=\sum_{k=1}^m k^2=\frac{m(m+1)(2m+1)}{6}
$$

$\Omega(P,2)=5$ 는 $\mathcal O(P)$ 자체의 격자점 개수다. $\mathcal O(P)$ 의 정수점은 순서를 지키는 $0,1$ 값 함수, 곧 위 집합의 지시함수이므로 이 수는 꼭짓점의 개수와 같다. 최고차항은 $m^3/3$ 이고, 그 계수 $1/3$ 이 부피다.

## 사슬 다면체

$P$ 의 부분집합 가운데 모든 두 원소가 비교되는 것을 사슬, 어느 두 원소도 비교되지 않는 것을 반사슬(antichain)이라 한다. $g\ge 0$ 이고 $P$ 의 모든 사슬 $C$ 에 대해 다음을 만족하는 $g\in\mathbb R^P$ 전체를 **사슬 다면체(chain polytope)** 라 하고 $\mathcal C(P)$ 로 쓴다.

$$
\sum\_{x\in C}g(x)\le 1
$$

$\mathcal C(P)$ 의 꼭짓점은 반사슬의 지시함수다.[^1]

$y\lt x$ 이고 둘 사이에 다른 원소가 없을 때 $x$ 가 $y$ 를 덮는다(cover)고 하고 $y\lessdot x$ 로 쓴다. Stanley 는 $x$ 마다 $f(x)$ 에서 $x$ 가 덮는 원소들의 값 가운데 가장 큰 것을 빼는 사상이 $\mathcal O(P)$ 에서 $\mathcal C(P)$ 로 가는 연속인 조각별 선형 전단사(piecewise-linear bijection)임을 보였다. 이 사상으로 보내기 전후에 $m$ 배한 값이 모두 정수인지가 같다.[^1] 그래서 두 다면체는 부피와 Ehrhart 다항식이 같다. 직관 절의 $P$ 에서 $\mathcal C(P)$ 는 $g_a+g_c\le 1$, $g_b+g_c\le 1$ 이고, $g_c$ 로 자른 단면의 넓이 $(1-g_c)^2$ 를 적분하면 부피가 $1/3$ 이다. 반사슬은 $\varnothing$, $\lbrace a\rbrace$, $\lbrace b\rbrace$, $\lbrace c\rbrace$, $\lbrace a,b\rbrace$ 다섯이다. 두 다면체의 Ehrhart 다항식이 같으므로 $m=1$ 에서 격자점 수도 같고, 두 다면체 모두 격자점이 곧 꼭짓점이므로 꼭짓점 수는 어느 $P$ 에서나 같다.

## 계산 복잡도

$e(P)$ 를 세는 문제는 [셈 복잡도](counting-complexity.md)에서 #P-완전(#P-complete) 문제다.[^2] 같은 논문은 이 결과로부터 유리 다면체의 부피를 정확히 계산하는 문제가 강한 #P-어려움(strongly #P-hard)을 이끌어 내고, 선형 확장의 개수를 무작위 다항시간 알고리즘으로 근사할 수 있다는 점을 함께 적는다.[^2]

# 활용

- [Alexandrov–Fenchel 부등식](alexandrov-fenchel-inequality.md). $P$ 의 원소가 $n$ 개이고 $x\in P$ 를 하나 고정한다. $k=1,\dots,n$ 마다 $N_k$ 는 $x$ 가 $k$ 번째에 오는 선형 확장의 개수다. Stanley 는 $\mathcal O(P)$ 를 $f(x)=1$ 과 $f(x)=0$ 으로 자른 두 단면 $K_0$, $K_1$ 을 $x$ 를 뺀 좌표 공간의 다면체로 보고, $N_k$ 를 $K_0$ 이 $k-1$ 번, $K_1$ 이 $n-k$ 번 들어간 혼합부피(mixed volume)의 양수배로 적었다. 이 혼합부피에 Alexandrov–Fenchel 부등식을 쓰면 $2\le k\le n-1$ 에서 $N_k^2\ge N\_{k-1}N\_{k+1}$ 이 나온다.[^3] 이것이 [Stanley 부등식](stanley-inequality.md)이다.
- 근사 셈. 선형 확장을 세는 문제는 #P-완전 문제의 예이고, 근사는 부피 근사로 한다.[^2]
- Ehrhart 다항식 계산. 순서 다면체는 꼭짓점이 정수점이고, Ehrhart 다항식을 순서 다항식 $\Omega(P,m+1)$ 로 직접 셀 수 있는 다면체 족이다.

[^1]: Richard P. Stanley, "Two poset polytopes", Discrete & Computational Geometry 1 (1986), 9–23, DOI 10.1007/BF02187680. 필터는 Corollary 1.3, 격자점 개수는 Theorem 4.1, 사슬 다면체는 Definition 2.1 과 Theorem 2.2, 전단사는 Definition 3.1 과 Theorem 3.2.
[^2]: Graham Brightwell and Peter Winkler, "Counting linear extensions", Order 8 (1991), 225–242, DOI 10.1007/BF00383444.
[^3]: Richard P. Stanley, "Two combinatorial applications of the Aleksandrov–Fenchel inequalities", Journal of Combinatorial Theory, Series A 31 (1981), 56–65, DOI 10.1016/0097-3165(81)90053-4.

# 연관 문서

## 선수지식

- [부분순서](partial-orders.md)
- [볼록 다면체](convex-polytopes.md)

## 더 알아보기

- [Stanley 부등식](stanley-inequality.md)

#order_theory #combinatorics #computation
