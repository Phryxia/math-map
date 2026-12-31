# Martin 의 공리

# 개요

**Martin 의 공리(Martin's axiom)** 는 반사슬이 모두 가산인 [부분순서](partial-orders.md)에서, 실수 전체의 기수 $2^{\aleph_0}$ 보다 적은 개수의 조밀집합을 모두 만나는 필터가 실제로 존재한다는 주장이다. [실수](real-numbers.md)에서 조밀한 열린집합이 가산 개 주어지면 그 교집합은 Baire 범주 정리로 비어 있지 않지만, 셀 수 있는 것보다 많고 $2^{\aleph_0}$ 보다 적게 주어지면 교집합이 비어 있지 않은지 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)만으로는 정해지지 않는다. Martin 의 공리는 가산 개에서 되는 한 자리씩의 구성이 $2^{\aleph_0}$ 개 미만의 조건에 대해서도 끝까지 간다고 가정해, 필요한 대상을 지금의 우주 안에서 얻게 한다.

# 직관

[강제법](forcing.md)은 가산 추이 모형(countable transitive model) $M$ 바깥에 새 모형 $M\lbrack G\rbrack$ 을 만들고, 새 모형에서 성립하는 것을 지금 있는 우주에서 쓰려면 일반 필터(generic filter) $G$ 가 우주 안에 있어야 한다. 여기서는 실수를 $0$ 과 $1$ 의 무한 수열로 본다. 유한 비트열 전체의 순서 $P$ 에서 $q \le p$ 를 $q$ 가 $p$ 뒤에 비트를 더 붙인 것으로 두고, 실수 $x$ 마다 $x$ 와 값이 갈리는 자리를 이미 정한 유한 비트열 전체를 $D_x$ 라 한다. 아무 유한 비트열에서 출발해도 다음 자리를 $x$ 와 다른 값으로 붙이면 $D_x$ 에 들어가므로 $D_x$ 는 조밀하다. 필터 $G$ 가 모든 실수 $x$ 에 대해 $D_x$ 를 만나면 $G$ 의 조건을 이어 붙인 무한 비트열이 모든 $x$ 와 어느 자리에서 갈리는데, 그 비트열도 실수이므로 그런 $G$ 는 없다.

가산 개의 조밀집합은 Rasiowa–Sikorski 보조정리(Rasiowa–Sikorski lemma)로 언제나 만날 수 있고, 가산보다 많고 연속체보다 적은 개수에서 그런 필터가 존재한다고 주장하는 것이 Martin 의 공리다. 순서에는 제한이 필요하다. $\omega=\lbrace 0,1,2,\dots\rbrace$ 이고 $\omega_1$ 은 첫 비가산 [서수](ordinals.md)다. 정의역이 $\omega$ 의 유한 부분집합이고 값이 $\omega_1$ 에 있는 함수들을, 한 함수가 다른 함수를 늘인 것일 때 더 강하다고 두어 순서를 만든다. 이 순서에서 $\xi \lt \omega_1$ 마다 $\xi$ 를 치역에 넣는 조건들의 모임은 조밀하고, $\aleph_1$ 개를 전부 만나는 필터는 $\omega$ 에서 $\omega_1$ 위로 가는 함수를 만들어 $\omega_1$ 을 가산으로 만든다. 이 순서에는 서로 양립하지 않는 조건이 $\aleph_1$ 개 있으므로, 가산 반사슬 조건(countable chain condition, ccc)을 요구하면 이 예가 걸러진다.

# 정의

## 조건과 필터

부분순서 $(P, \le)$ 의 원소를 **조건(condition)** 이라 한다. $p, q$ 는 $r \le p$ 이고 $r \le q$ 인 $r$ 이 있으면 **양립한다(compatible)** 고 하고, 서로 양립하지 않는 조건들의 집합을 **반사슬(antichain)** 이라 한다. $P$ 의 반사슬이 모두 가산이면 $P$ 가 **ccc** 를 만족한다고 한다.

직관 절의 유한 비트열 순서에서 $\langle 0\rangle$ 과 $\langle 1\rangle$ 은 양립하지 않는다. 유한 비트열은 가산 개뿐이므로 이 순서의 반사슬은 모두 가산이고 순서는 ccc 를 만족한다. $\omega$ 에서 $\omega_1$ 로 가는 유한 부분함수의 순서에서는 $\lbrace (0,\xi)\rbrace$ ($\xi\lt\omega_1$) 들이 크기 $\aleph_1$ 의 반사슬이므로 ccc 를 만족하지 않는다.

$D \subseteq P$ 가 **조밀(dense)** 하다는 것은 모든 $p \in P$ 에 대해 $q \le p$ 인 $q \in D$ 가 있다는 뜻이고, $G \subseteq P$ 가 **필터(filter)** 라는 것은 $G\ne\varnothing$ 이고, $p\in G$ 이고 $p\le q$ 이면 $q\in G$ 이며, $G$ 의 두 원소가 $G$ 안의 공통 확장을 갖는다는 뜻이다.

## Martin 의 공리

Martin 의 공리를 조밀집합의 개수마다 나누어 쓴다. [기수](cardinality.md) $\kappa$ 에 대해 $\mathrm{MA}(\kappa)$ 는 다음 주장이다.

> $P$ 가 ccc 를 만족하는 부분순서이고 $\mathcal D$ 가 $P$ 의 조밀집합들의 모임으로 $\vert \mathcal D\vert \le \kappa$ 이면, 모든 $D \in \mathcal D$ 에 대해 $G \cap D \neq \varnothing$ 인 필터 $G \subseteq P$ 가 있다.

Martin 의 공리(Martin's axiom, MA)는 $\kappa \lt 2^{\aleph_0}$ 인 모든 $\kappa$ 에 대해 $\mathrm{MA}(\kappa)$ 가 성립한다는 주장이다.

## 강제 공리

$\mathrm{MA}(\kappa)$ 에서 ccc 자리에 순서 종류 $\Gamma$ 를 넣은 주장을 $\Gamma$ 에 대한 **강제 공리(forcing axiom)** 라 한다. 조밀집합의 개수는 $\aleph_1$ 로 고정한다.

**PFA(proper forcing axiom)** 는 $\Gamma$ 를 [Proper 강제법](proper-forcing.md)의 순서 전체로 둔 것이다. ccc 순서가 모두 proper 이므로 PFA 가 $\mathrm{MA}(\aleph_1)$ 을 함의한다. $\omega_1$ 의 부분집합이 닫힌 비유계 집합(club) 모두와 만나면 정상집합(stationary set)이라 한다. **Martin 의 최대(Martin's maximum, MM)** 는 $\Gamma$ 를 $\omega_1$ 의 정상집합을 확대 모형에서도 정상집합으로 남기는 순서 전체로 둔 것이고, proper 순서가 정상집합을 보존하므로 MM 이 PFA 를 함의한다.

$\Gamma$ 를 더 넓힐 수 없다. $\omega_1$ 의 정상집합을 깨는 순서 $\mathbb P$ 가 있으면 그 순서에 대한 강제 공리가 거짓이다[^4][^5]. 그러므로 MM 이 이 꼴의 강제 공리 가운데 가장 강하다.

# 성질

## 성립하는 경계와 성립하지 않는 경계

**정리(Rasiowa–Sikorski).** $\mathrm{MA}(\aleph_0)$ 은 ZFC 의 정리다.

증명은 조밀집합을 $D_0, D_1, \dots$ 로 줄 세우고 $p_{n+1} \in D_n$ 을 $p_n$ 보다 강하게 잡는 것이다. 그러면 어떤 $n$ 에 대해 $p_n\le q$ 인 $q$ 전체가 필터이고, 모든 $D_n$ 과 만난다. 이 단계에서 ccc 는 쓰이지 않는다.

**정리.** $\mathrm{MA}(2^{\aleph_0})$ 은 거짓이다.

직관 절의 계산이 증명이다. 유한 비트열은 가산 개뿐이므로 이 순서는 ccc 를 만족하고, 조밀집합 $D_x$ 를 실수마다 하나씩 잡으면 $2^{\aleph_0}$ 개다. 이것을 전부 만나는 필터는 모든 실수와 갈리는 실수를 만든다.

같은 논법에서 따름정리가 나온다.[^1]

**따름정리.** $\mathrm{MA}(\kappa)$ 이면 $2^{\aleph_0} \gt \kappa$ 다.

$\kappa$ 개의 실수 $\lbrace x_\alpha : \alpha \lt \kappa\rbrace$ 를 잡고 $D_{x_\alpha}$ 를 전부 만나는 필터를 얻으면 이 $\kappa$ 개 어느 것과도 다른 실수가 나오므로, 실수 전체를 $\kappa$ 개로 줄 세울 수 없다.

따라서 [연속체 가설](continuum-hypothesis.md)이 참이면 Martin 의 공리는 $\mathrm{MA}(\aleph_0)$ 뿐이고 자동으로 성립한다. Martin 의 공리가 내용을 갖는 것은 $2^{\aleph_0} \gt \aleph_1$ 인 모형에서다.

## 무모순성

**정리(Solovay–Tennenbaum).** ZFC 가 무모순이면 ZFC 와 Martin 의 공리와 $2^{\aleph_0} = \aleph_2$ 가 함께 무모순이다.[^2]

증명은 $2^{\aleph_1}=\aleph_2$ 가 성립하는 모형에서 출발한 길이 $\omega_2$ 의 유한 지지(finite support) [반복 강제법](iterated-forcing.md)이다. 각 단계에서 ccc 순서를 하나 골라 강제하고, 크기가 $\aleph_1$ 이하인 ccc 순서가 모두 어느 단계에선가 나오도록 부기 함수(bookkeeping function)로 관리한다[^1]. ccc 순서의 유한 지지 반복이 다시 ccc 이므로 기수가 보존된다. 최종 모형에서 크기 $\aleph_1$ 의 ccc 순서와 $\aleph_1$ 개의 조밀집합이 주어지면, 그 순서와 조밀집합의 이름은 $\omega_2$ 미만의 어느 단계 모형에 이미 있고, 부기 함수가 그 뒤 단계에서 그 순서를 강제하게 하므로 그 단계의 일반 필터가 답이 된다.

크기가 $\aleph_1$ 이하인 순서만 다루어도 되는 것은 다음 때문이다. $\mathcal D$ 가 $\aleph_1$ 개의 조밀집합이면, 각 $D\in\mathcal D$ 안으로의 확장과 양립하는 두 원소의 공통 확장을 덧붙이는 일을 가산 번 되풀이해 이 둘에 닫힌 크기 $\aleph_1$ 의 부분순서 $Q$ 를 얻는다. $Q$ 는 ccc 이고 각 $D\cap Q$ 가 $Q$ 에서 조밀하며, $Q$ 의 필터가 $P$ 의 필터를 생성한다.

## 측도와 범주

**정리.** $\mathrm{MA}(\kappa)$ 이면 $\kappa$ 개 이하의 영집합(null set), 곧 Lebesgue [측도](measure.md)가 $0$ 인 집합의 합집합은 영집합이고[^6], $\kappa$ 개 이하의 조밀한 열린집합의 교집합은 조밀하다.

뒤 진술은 [Baire 범주 정리](baire-category.md)를 가산 개에서 $\kappa$ 개로 올린 것이다. 증명은 순서를 알맞게 고르는 것이다. 범주 쪽은 유리수 구간들의 순서를, 측도 쪽은 측도가 작은 열린집합들의 순서를 쓰고, 두 순서 모두 ccc 를 만족한다. 그래서 Martin 의 공리 아래에서 크기가 $2^{\aleph_0}$ 미만인 실수 집합은 모두 영집합이고, $2^{\aleph_0}\gt\aleph_1$ 이면 실수를 $\aleph_1$ 개의 영집합으로 덮을 수 없다.

## Suslin 가설

**정리.** Martin 의 공리와 연속체 가설의 부정을 함께 가정하면 Suslin 나무가 없다[^2]. $\mathrm{MA}(\aleph_1)$ 만으로 충분하다[^6].

Suslin 나무는 가산 반사슬과 가산 사슬만 갖는 높이 $\omega_1$ 의 나무다. 그런 나무가 있으면, 위로 비가산 개의 마디를 갖지 않는 마디를 모두 버려 모든 마디 위에 비가산 개의 마디가 있도록 다듬을 수 있다. 다듬은 나무를 거꾸로 세운 순서가 ccc 를 만족하고, 높이 $\alpha$ 이상의 마디들의 모임이 $\alpha \lt \omega_1$ 마다 조밀집합이 된다. $\mathrm{MA}(\aleph_1)$ 을 쓰면 이 $\aleph_1$ 개의 조밀집합을 만나는 필터가 나오고, 그 필터는 나무 안의 길이 $\omega_1$ 인 사슬이므로 가산 사슬 조건에 어긋난다.

선형순서에서는 서로소인 열린 구간의 모임이 늘 가산일 때 ccc 를 만족한다고 한다. 이 정리와 [구성가능 우주](constructible-universe.md)에서 Suslin 나무를 짓는 Jensen 의 구성을 합치면[^7], 조밀하고 끝점이 없으며 분리 가능성(separability) 대신 이 ccc 만 만족하는 완비 선형순서가 실직선과 동형인가 하는 Suslin 가설이 ZFC 와 독립임이 나온다. 이 물음의 역사와 다른 꼴은 [Suslin 문제](suslin-problem.md)에 있다.

# 활용

- Suslin 가설의 독립성 증명에서 한쪽 방향이 위의 정리다. 다른 쪽은 구성가능 우주에서 나온다.
- [기수 불변량](cardinal-characteristics.md) 사이의 관계를 규정한다. 집합족이 유한 교집합 성질을 갖는다는 것은 유한 개를 골라도 교집합이 무한하다는 뜻이고, 그런 족의 모든 원소에 유한 개를 빼고 포함되는 무한집합을 유사교차(pseudointersection)라 한다. 유한 교집합 성질을 갖지만 유사교차가 없는 $\omega$ 의 부분집합족의 최소 크기가 유사교차수(pseudointersection number) $\mathfrak p$ 다. 유한 개를 고르면 늘 공통 확장을 갖는 조각 가산 개의 합집합으로 순서를 쓸 수 있으면 σ 중심(σ-centered)이라 한다. Bell 은 σ 중심 순서로 제한한 $\mathrm{MA}(\kappa)$ 가 $\kappa\lt\mathfrak p$ 와 동치임을 보였다[^3].
- Whitehead 문제(Whitehead problem), 곧 $\mathrm{Ext}^1(A, \mathbb Z) = 0$ 인 Abel [군](groups.md) $A$ 가 자유군인가 하는 물음의 독립성 증명에 Martin 의 공리가 쓰인다. Shelah 는 구성가능 우주에서 답이 참이고 Martin 의 공리와 연속체 가설의 부정 아래에서 거짓임을 보였다[^8].
- 위상공간론: $\mathrm{MA}(\aleph_1)$ 아래에서 ccc 를 만족하는 위상공간들의 곱은 다시 ccc 를 만족한다[^6].
- 강제 공리를 세우는 틀을 준다. PFA 와 Martin 의 최대는 순서의 종류를 넓힌 것이고, 둘 다 $2^{\aleph_0} = \aleph_2$ 를 함의한다[^4][^9].

[^1]: Kenneth Kunen, *Set Theory: An Introduction to Independence Proofs*, North-Holland (1980), Ch. II §2–§5 와 Ch. VIII §6.
[^2]: R. M. Solovay and S. Tennenbaum, "Iterated Cohen Extensions and Souslin's Problem", Annals of Mathematics 94 (1971), 201–245, DOI 10.2307/1970860.
[^3]: Murray G. Bell, "On the combinatorial principle P(𝔠)", Fundamenta Mathematicae 114 (1981), 149–157, https://eudml.org/doc/211293
[^4]: M. Foreman, M. Magidor, S. Shelah, "Martin's Maximum, Saturated Ideals, and Non-Regular Ultrafilters. Part I", Annals of Mathematics 127 (1988), 1–47, DOI 10.2307/1971415.
[^5]: "Martin's maximum", Wikipedia, https://en.wikipedia.org/wiki/Martin%27s_maximum
[^6]: "Martin's axiom", Wikipedia, https://en.wikipedia.org/wiki/Martin%27s_axiom
[^7]: "Suslin's problem", Wikipedia, https://en.wikipedia.org/wiki/Suslin%27s_problem
[^8]: S. Shelah, "Infinite Abelian groups, Whitehead problem and some constructions", Israel Journal of Mathematics 18 (1974), 243–256, DOI 10.1007/BF02757281.
[^9]: arXiv:1203.1235 의 서론. PFA 가 2^ℵ₀ = ℵ₂ 를 함의한다는 결과를 Todorčević 와 Veličković 의 것으로 적는다.

# 연관 문서

## 선수지식

- [강제법](forcing.md)
- [Baire 범주 정리](baire-category.md)

## 더 알아보기

- [Suslin 문제](suslin-problem.md)

#set_theory #logic #foundations #topology
