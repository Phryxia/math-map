# Luzin 집합과 Sierpiński 집합

# 개요

**Luzin 집합(Luzin set)** 과 **Sierpiński 집합(Sierpiński set)** 은 셀 수 없이 많은 [실수](real-numbers.md)를 모았는데도 작은 집합과는 셀 수 있을 만큼만 겹치는 집합이다. 실수의 집합이 작다는 기준은 둘이다. [Cantor 집합](cantor-set.md)처럼 조밀한 곳 없는 집합을 셀 수 있게 모은 것은 범주의 뜻으로 작고, 유리수 전체처럼 길이의 합이 얼마든지 작은 셀 수 있는 개수의 구간으로 덮이는 것은 [측도](measure.md)의 뜻으로 작다. Luzin 집합은 첫째 기준으로 작은 집합과, Sierpiński 집합은 둘째 기준으로 작은 집합과 셀 수 있게만 만나고, 두 집합은 이 두 기준이 서로 다르게 행동하는 예로 쓴다.

# 직관

실직선의 부분집합 가운데 조밀한 곳 없는 집합(nowhere dense set)을 셀 수 있는 개수만큼 모으면 제1범주 집합(set of first category)이 되고, [Baire 범주 정리](baire-category.md)는 이런 집합이 실직선 전체가 되지 못한다고 한다. 그러면 제1범주 집합을 하나 잡을 때마다 그 밖에 점이 남는다. 남는 점을 계속 집어 모으면 무엇이 되는지 본다.

제1범주 집합 $M\_0$ 밖에서 점 $x\_0$ 을 집고, $M\_1$ 을 잡아도 $M\_0\cup M\_1\cup\lbrace x\_0\rbrace$ 가 제1범주라 그 밖에서 $x\_1$ 을 집는다. 셀 수 있는 개수의 제1범주 집합을 합쳐도 제1범주이므로 이 절차는 막히지 않는다.

모든 제1범주 집합은 제1범주 $F\_\sigma$ 집합, 곧 닫힌 집합의 가산 합집합인 제1범주 집합에 담긴다. $F\_\sigma$ 집합은 실수 개만큼 있고, [연속체 가설](continuum-hypothesis.md)은 실수의 개수가 셀 수 없는 가장 작은 [기수](cardinality.md) $\aleph\_1$ 이라고 한다. 그래서 제1범주 $F\_\sigma$ 집합을 셀 수 없는 가장 작은 [서수](ordinals.md) $\omega\_1$ 아래의 첨자로 $M\_\alpha$ $(\alpha\lt \omega\_1)$ 처럼 줄 세운다. 초한귀납(transfinite recursion)으로 단계 $\alpha$ 마다 제1범주 집합 $\bigcup\_{\beta\le\alpha}M\_\beta\cup\lbrace x\_\beta:\beta\lt \alpha\rbrace$ 밖에서 $x\_\alpha$ 를 집는다. 이렇게 모은 $L=\lbrace x\_\alpha : \alpha\lt \omega\_1\rbrace$ 은 점이 모두 서로 달라 크기가 $\aleph\_1$ 인 비가산 집합이다.

# 정의

$L\subseteq\mathbb R$ 이 Luzin 집합이라 함은 $L$ 이 비가산이고 모든 제1범주 집합 $M$ 에 대해 $L\cap M$ 이 가산인 것이다.

$S\subseteq\mathbb R$ 이 Sierpiński 집합이라 함은 $S$ 가 비가산이고 모든 Lebesgue 영집합(null set) $N$ 에 대해 $S\cap N$ 이 가산인 것이다.

제1범주 집합의 족을 $\mathcal M$, 영집합의 족을 $\mathcal N$ 이라 쓴다. 두 정의는 $\mathcal M$ 과 $\mathcal N$ 을 맞바꾼 꼴이다.

Cantor 집합은 비가산이고 제1범주이므로 $M$ 으로 Cantor 집합 자신을 잡으면 교집합이 비가산이다. 그래서 Cantor 집합을 포함하는 집합은 Luzin 집합이 아니고, Cantor 집합은 영집합이기도 하므로 Sierpiński 집합도 아니다. 실직선 전체도 Cantor 집합을 포함하므로 둘 다 아니다.

# 성질

## 존재 정리

Luzin 과 Sierpiński 의 정리로, 연속체 가설 아래에서 Luzin 집합과 Sierpiński 집합이 존재한다[^1].

증명의 요지는 직관 절의 초한귀납이다. 부분집합과 셀 수 있는 합집합에 닫힌 족을 σ 아이디얼(σ-ideal)이라 한다. $\mathcal M$ 은 σ 아이디얼이고 $\mathbb R\notin\mathcal M$ 이므로 각 단계에서 집을 점이 남는다. 연속체 가설 아래에서 제1범주 $F\_\sigma$ 집합이 $\aleph\_1$ 개이므로 열거가 길이 $\omega\_1$ 로 끝난다. 제1범주 집합 $M$ 에는 $M\subseteq M\_\gamma$ 인 $\gamma$ 가 있고, $\alpha\gt \gamma$ 인 $x\_\alpha$ 는 $M\_\gamma$ 밖에서 집었다. 그래서 $L\cap M$ 에 남는 것은 $\gamma$ 이하 단계의 점뿐이라 가산이다. $\mathcal N$ 도 σ 아이디얼이고 $\mathbb R\notin\mathcal N$ 이며 모든 영집합이 영 $G\_\delta$ 집합에 담기므로, 같은 귀납이 Sierpiński 집합을 준다.

## 측도와 범주

Luzin 집합은 영집합이면서 제1범주가 아니고, Sierpiński 집합은 제1범주이면서 영집합이 아니다. Sierpiński 집합은 Lebesgue 가측도 아니다[^2].

$L$ 이 제1범주이면 정의를 $M=L$ 에 적용해 $L=L\cap L$ 이 가산이 되어 모순이다. 측도 쪽은 [측도-범주 분해](measure-category-decomposition.md) $\mathbb R=A\sqcup B$ 를 쓴다. $A$ 가 영집합이고 $B$ 가 제1범주이므로 $L\cap B$ 는 가산이고 $L\subseteq A\cup(L\cap B)$ 이라 $L$ 은 영집합이다. $S$ 에 대해서는 같은 분해에서 $S\cap A$ 가 가산이고 $S\subseteq B\cup(S\cap A)$ 이라 $S$ 가 제1범주이며, $S=S\cap S$ 가 가산이 아니므로 $S$ 는 영집합이 아니다.

## 강 측도 영집합

[강 측도 영집합](strong-measure-zero.md)은 양수열 $(\varepsilon\_n)$ 이 무엇이든 길이 $\varepsilon\_n$ 인 구간 $I\_n$ 을 잡아 $X\subseteq\bigcup\_n I\_n$ 으로 덮을 수 있는 집합 $X$ 다.

Luzin 집합은 강 측도 영집합이다.

$(\varepsilon\_n)\_{n\ge 0}$ 이 주어지면 유리수 열거 $(q\_n)\_{n\ge 0}$ 을 잡고, 각 $n\ge 0$ 에 $q\_n$ 을 중심에 둔 길이 $\varepsilon\_{2n+1}$ 인 구간을 만든다. 그 합집합 $G$ 는 조밀한 열린집합이라 $\mathbb R\setminus G$ 가 조밀한 곳 없는 닫힌 집합, 곧 제1범주이므로 $L\setminus G$ 는 가산이다. 그 가산 집합을 $y\_0,y\_1,\dots$ 로 열거하고 $y\_n$ 에 길이 $\varepsilon\_{2n}$ 인 구간을 하나씩 준다.

## 쌍대 사상 아래의 상

전단사 $f:\mathbb R\to\mathbb R$ 이 모든 $A\subseteq\mathbb R$ 에 대해 $A\in\mathcal N$ 과 $f(A)\in\mathcal M$ 이 동치이고 $A\in\mathcal M$ 과 $f(A)\in\mathcal N$ 이 동치이면 쌍대 사상(duality map)이라 한다. 연속체 가설 아래에서 그런 사상이 있다는 것이 [Erdős–Sierpiński 쌍대성](erdos-sierpinski-duality.md)이다.

$f$ 가 $f=f^{-1}$ 인 쌍대 사상이고 $L$ 이 Luzin 집합이면 $f(L)$ 은 Sierpiński 집합이다.

영집합 $N$ 을 잡으면 $f(N)$ 은 제1범주이고 $f(L)\cap N=f(L\cap f(N))$ 이다. $L\cap f(N)$ 이 가산이므로 그 상도 가산이다. 반대 방향도 같은 계산으로 나온다.

## Martin 의 공리 아래의 부재

Luzin 집합의 비가산 부분집합은 다시 Luzin 집합이므로, Luzin 집합이 있으면 크기 $\aleph\_1$ 인 것이 있다. 그 집합이 제1범주가 아니므로 제1범주가 아닌 집합의 최소 크기 $\mathrm{non}(\mathcal M)$ 이 $\aleph\_1$ 이다. 연속체의 크기를 $\mathfrak c=2^{\aleph\_0}$ 로 쓴다. [Martin 의 공리](martins-axiom.md)와 연속체 가설의 부정을 함께 가정하면 $\mathrm{non}(\mathcal M)=\mathfrak c\gt \aleph\_1$ 이므로 Luzin 집합이 존재하지 않는다[^2][^3].

같은 논법이 Sierpiński 집합에 $\mathrm{non}(\mathcal N)=\aleph\_1$ 을 주고, Martin 의 공리는 $\mathrm{non}(\mathcal N)=\mathfrak c$ 를 준다. 두 집합의 존재는 연속체 가설에서 따라 나오지만 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)에서 따라 나오지 않는다.

# 활용

- 측도와 범주가 서로 다른 뜻임을 보이는 반례를 준다. Luzin 집합은 영집합이면서 제1범주가 아니고 Sierpiński 집합은 그 반대이므로, Erdős–Sierpiński 쌍대성이 반례를 옮기는 구체적인 예가 된다.
- [기수 불변량](cardinal-characteristics.md)의 값을 정한다. Luzin 집합의 존재가 $\mathrm{non}(\mathcal M)=\aleph\_1$ 을, Sierpiński 집합의 존재가 $\mathrm{non}(\mathcal N)=\aleph\_1$ 을 준다.
- [Borel 추측](borel-conjecture.md)의 반증에 쓴다. Borel 추측은 모든 강 측도 영집합이 가산이라는 명제다. 연속체 가설 아래의 Luzin 집합이 비가산인 강 측도 영집합이므로 이 추측이 거짓이 되고, 이것은 Sierpiński 가 1928 년에 보였다[^4]. 추측이 ZFC 와 무모순이라는 것은 Laver 가 보였다[^5].

[^1]: John C. Oxtoby, *Measure and Category*, Springer Graduate Texts in Mathematics 2 (1980), ISBN 978-0-387-90508-2, 19장과 20장. 두 집합의 초한귀납 구성과 쌍대 사상 아래의 대응이 이 장들에 있다.

[^2]: arXiv:1406.3062, 명제 1.1 과 서론. Sierpiński 집합이 비가측이라는 것과 Martin 의 공리와 연속체 가설의 부정 아래에서 두 집합이 없다는 것을 든다.

[^3]: Tomek Bartoszyński and Haim Judah, *Set Theory: On the Structure of the Real Line*, A K Peters (1995), ISBN 978-1-56881-044-7.

[^4]: Wikipedia, "Strong measure zero set", https://en.wikipedia.org/wiki/Strong_measure_zero_set

[^5]: Richard Laver, "On the consistency of Borel's conjecture", *Acta Mathematica* 137 (1976), 151–169, DOI 10.1007/BF02392416.

# 연관 문서

## 선수지식

- [Erdős–Sierpiński 쌍대성](erdos-sierpinski-duality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #measure_theory #logic #topology
