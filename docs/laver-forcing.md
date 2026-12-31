# Laver 강제법

# 개요

**Laver 강제법(Laver forcing)** 은 집합론의 모형에 새 [실수](real-numbers.md)를 하나 더하되, 그 실수가 원래 모형의 모든 자연수 함수보다 결국 더 빨리 커지도록 하는 [강제법](forcing.md)이다. 실수 집합 $X$ 가 아무리 빨리 줄어드는 양수열 $(\varepsilon\_n)$ 을 주어도 길이 $\varepsilon\_n$ 인 구간들로 덮이면 [강 측도 영집합](strong-measure-zero.md)이라 하고, 셀 수 있는 집합은 언제나 그렇지만 셀 수 없는 집합도 그럴 수 있는지는 표준 공리만으로 정해지지 않는다. Laver 강제법이 더한 실수로 줄어드는 속도를 정하면 원래 모형의 셀 수 없는 집합이 덮이지 않으므로, 이 강제법을 반복해 셀 수 없는 강 측도 영집합이 없는 모형을 만든다.

# 직관

바탕 모형의 비가산 집합 $X\subseteq\mathbb R$ 를 강 측도 영집합이 아니게 만들려고 한다. $X$ 가 강 측도 영집합이라는 것은 임의의 양수열 $(\varepsilon\_n)$ 에 대해 길이가 $\varepsilon\_n$ 이하인 구간 $I\_n$ 으로 $X$ 를 덮을 수 있다는 뜻이다. 그러므로 어떤 구간열로도 덮이지 않는 수열 $(\varepsilon\_n)$ 하나를 확대 모형에 만들면 된다.

Laver 의 논증은 바탕 모형의 모든 함수를 어느 자리 뒤로 계속 넘어서는 함수를 쓴다. 그 함수로 $(\varepsilon\_n)$ 을 정하면 바탕 모형에서 미리 마련한 어떤 덮개보다도 빨리 줄어든다.

그런 함수를 유한 수열의 나무로 만든다. $\omega=\lbrace 0,1,2,\dots\rbrace$ 이고, $\omega^{\lt\omega}$ 는 자연수의 유한 수열 전체, $\omega^\omega$ 는 자연수의 무한 수열, 곧 함수 $\omega\to\omega$ 전체다. 조건은 $\omega^{\lt\omega}$ 의 부분나무이고, 아래쪽 유한 수열 $s$ 까지는 값이 정해져 있고 $s$ 위의 모든 자리에서는 무한히 많은 값을 열어 둔다. 바탕 모형의 $f$ 가 주어지면 길이 $n$ 인 각 분기점에서 $f(n)$ 이하인 후계자를 버리는데, 후계자가 무한히 많으므로 버린 뒤에도 조건이 남는다. 그 조건의 모든 가지는 $\lvert s\rvert$ 뒤로 $f$ 를 넘으므로, 일반 필터가 정하는 함수는 $f$ 를 최종 지배한다.

# 정의

## Laver 나무

유한 수열 $u$ 가 $t$ 의 시작 조각이면 $u\subseteq t$ 로 쓰고, $t$ 뒤에 $k$ 를 붙인 수열을 $t^\frown\langle k\rangle$ 로 쓴다. $T\subseteq\omega^{\lt\omega}$ 가 **Laver 나무(Laver tree)** 라는 것은 다음 셋이 성립한다는 뜻이다.

- $t\in T$ 이고 $u\subseteq t$ 이면 $u\in T$ 다.
- $T$ 의 모든 원소와 비교 가능한 가장 긴 원소 $s$ 가 있다. 이것을 $T$ 의 **줄기(stem)** 라 하고 $\mathrm{stem}(T)$ 로 쓴다.
- $s\subseteq t$ 인 모든 $t\in T$ 에 대해 $\lbrace k\in\omega:t^\frown\langle k\rangle\in T\rbrace$ 가 무한집합이다.

줄기가 $\langle 3\rangle$ 이고 그 위에서 짝수만 잇는 나무, 곧 $\varnothing$, $\langle 3\rangle$ 과 $\langle 3\rangle$ 뒤에 짝수를 붙인 유한 수열 전체는 Laver 나무다. 줄기 위의 모든 마디에서 후계자가 짝수 전체로 무한하다. 같은 나무에서 $\langle 3,0\rangle$ 위의 후계자를 $\lbrace 0,2\rbrace$ 로 줄이면 Laver 나무가 아니다.

## 강제 순서

Laver 나무 전체를 $\mathbb L$ 이라 하고 $T'\le T$ 를 $T'\subseteq T$ 로 정한다. 줄기를 늘리면 조건이 강해진다. 위 나무에서 $\langle 3,4\rangle$ 를 지나는 가지만 남긴 나무는 줄기가 $\langle 3,4\rangle$ 인 더 강한 조건이다.

$T$ 의 무한 가지, 곧 모든 시작 조각이 $T$ 에 드는 $x\in\omega^\omega$ 전체를 $\lbrack T\rbrack$ 로 쓴다. 일반 필터(generic filter) $G$ 에 대해 $\bigcap\_{T\in G}\lbrack T\rbrack$ 는 한 점이고, 그 점 $\ell\in\omega^\omega$ 를 **Laver 실수(Laver real)** 라 한다.

## Laver 성질

$V$ 를 바탕 모형, $V^{\mathbb P}$ 를 강제 순서 $\mathbb P$ 로 얻은 확대 모형이라 하자. 함수 $f\in\omega^\omega$ 가 $V$ 의 함수로 유계라는 것은 모든 $n$ 에서 $f(n)\le g(n)$ 인 $g\in V$ 가 있다는 뜻이다. $\mathbb P$ 가 **Laver 성질(Laver property)** 을 갖는다는 것은, $V^{\mathbb P}$ 의 함수 $f$ 가 $V$ 의 함수로 유계일 때마다 $V$ 에 집합값 함수 $S$ 가 있어 모든 $n$ 에서 $\lvert S(n)\rvert\le 2^n$ 이고 $f(n)\in S(n)$ 이라는 뜻이다[^4]. 상한 $2^n$ 을 끝없이 커지는 다른 함수로 바꿔도 같은 성질이 된다[^4].

# 성질

## 지배 실수

Laver 실수 $\ell$ 은 $V$ 의 모든 $f\in\omega^\omega$ 에 대해 유한개의 $n$ 을 빼고 $f(n)\lt\ell(n)$ 을 만족한다[^1].

증명은 직관 절의 가지치기다. $T$ 와 $f$ 가 주어지면 줄기 위의 각 $t$ 에서 $f(\lvert t\rvert)$ 이하인 후계자를 버린다. 무한집합에서 유한개를 버렸으므로 결과가 다시 Laver 나무이고, 그 나무의 모든 가지는 줄기 길이 뒤로 $f$ 를 넘는다. 어떤 조건 아래에도 이런 나무가 있으므로 그런 나무 전체는 조밀하고, 일반 필터가 그 가운데 하나를 품어 $\ell$ 이 $f$ 를 최종 지배한다. 그래서 바탕 모형의 $\omega^\omega$ 는 확대 모형에서 유계가 되고, 이 단계를 반복하면 [기수 불변량](cardinal-characteristics.md)의 유계 수 $\mathfrak b$ 가 커진다.

## 순수 결정

$T\in\mathbb L$ 과 문장 $\varphi$ 에 대해, $\mathrm{stem}(T')=\mathrm{stem}(T)$ 이면서 $\varphi$ 를 결정하는 $T'\le T$ 가 있다[^2]. 이 성질을 순수 결정(pure decision)이라 한다.

증명에는 융합(fusion)을 쓴다. 나무의 감소열 $T_0\ge T_1\ge\cdots$ 에서 $T\_{n+1}$ 이 줄기 위 $n$ 단계까지 $T_n$ 과 같은 마디를 가지면, 교집합 $\bigcap\_nT_n$ 이 다시 Laver 나무가 된다. 이 교집합으로 무한히 많은 가지치기를 한 조건 안에 모은다. 증명의 세부는 [^2] 에 있다.

조건을 강하게 만들 때 줄기를 늘리지 않아도 된다는 것이 이 정리의 내용이고, properness 와 Laver 성질의 증명이 이것을 쓴다.

## 적당성

$\mathbb L$ 은 [Proper 강제법](proper-forcing.md)의 뜻에서 proper 이고 따라서 $\aleph\_1$ 을 보존한다[^2].

가산 기본 부분모형(countable elementary submodel) $N$ 과 $T\in\mathbb L\cap N$ 이 주어지면, $N$ 의 조밀집합을 차례로 만나도록 순수 결정으로 가지를 융합해 $(N,\mathbb L)$ 일반 조건($(N,\mathbb L)$-generic condition)을 얻는다. [반복 강제법](iterated-forcing.md)에서 가산지지 반복(countable support iteration)이 properness 를 보존하므로 반복 전체도 $\aleph\_1$ 을 보존한다.

## Laver 성질과 Cohen 실수

$\mathbb L$ 은 Laver 성질을 갖고, Laver 성질은 proper 강제법의 가산지지 반복에서 보존된다[^3]. Laver 성질을 갖는 강제법은 Cohen 실수를 더하지 않는다[^4].

이유는 다음과 같다. Cohen 실수 $c\in 2^\omega$ 가 더해졌다고 하자. $\omega$ 를 차례로 이어지는 유한 구간 $J_n$ 으로 나누되 길이가 $\lvert J_n\rvert=n+1$ 이 되게 하고, $c$ 의 $J_n$ 조각을 $2^{\lvert J_n\rvert}$ 미만의 수로 읽은 것을 $f(n)$ 이라 한다. $f$ 는 바탕 모형의 함수 $n\mapsto 2^{n+1}$ 로 유계이므로 Laver 성질의 $S\in V$ 가 있다. $J_n$ 조각이 $S(n)$ 에 드는 $x\in 2^\omega$ 전체는 바탕 모형에서 정의되는 닫힌집합이다. 그 조각의 값은 $2^{n+1}$ 가지인데 $\lvert S(n)\rvert\le 2^n$ 이므로, 어떤 유한 수열이든 $S(n)$ 밖의 조각으로 늘릴 수 있어 이 닫힌집합은 조밀한 곳이 없다. $c$ 가 그 안에 들므로, 바탕 모형의 조밀한 곳 없는 닫힌집합을 모두 피하는 Cohen 실수일 수 없다.

## 강 측도 영집합의 파괴

Laver 의 정리로, $X\subseteq\mathbb R$ 가 $V$ 의 비가산 집합이면 $V^{\mathbb L}$ 에서 $X$ 는 강 측도 영집합이 아니다. 이 성질은 가산지지 반복에서 보존된다[^1]. 이 성질로 [Borel 추측](borel-conjecture.md)의 무모순성이 증명된다.

증명은 지배성과 순수 결정을 함께 쓴다. Laver 실수로 정한 수열 $\varepsilon\_n=2^{-\ell(n)}$ 은 $V$ 의 어떤 수열보다 빨리 줄어든다. 확대 모형에서 이 수열에 맞는 덮개 $(I\_n)$ 이 있다고 가정하고 순수 결정으로 각 $I\_n$ 의 후보를 바탕 모형에서 줄여, 덮개가 놓치는 $X$ 의 점을 찾는다. 세부는 [^1] 에 있다.

# 활용

- Borel 추측의 무모순성: [연속체 가설](continuum-hypothesis.md)이 성립하는 모형에서 $\mathbb L$ 을 가산지지로 $\omega\_2$ 번 반복하면 모든 강 측도 영집합이 가산인 모형이 나온다. Borel 추측의 Laver 모형이 그 구성이다.
- 기수 불변량: Laver 모형에서는 지배 실수가 단계마다 더해지는데 Laver 성질 때문에 Cohen 실수는 더해지지 않는다. 그래서 유계 수 쪽 불변량과 제1범주에 관한 불변량을 서로 다른 값으로 떼어 놓는 데 쓰인다.
- 나무 강제법(tree forcing)의 본보기: 조건을 나무로 두고 분기 조건을 바꾸면 [Sacks 강제법](sacks-forcing.md) 같은 다른 나무 강제법이 된다. 융합 논법은 그 모두에서 쓰인다.

[^1]: R. Laver, *On the consistency of Borel's conjecture*, Acta Math. **137** (1976), 151–169, DOI 10.1007/BF02392416.
[^2]: T. Bartoszyński, H. Judah, *Set Theory: On the Structure of the Real Line*, A K Peters, 1995, ISBN 978-1-56881-044-7, 7 장.
[^3]: S. Shelah, *Proper and Improper Forcing*, 2nd ed., Springer, 1998, VI 장. 이 보존 정리를 다룬 Schlindwein 의 논문 arXiv:0706.3872 의 서론과 5 절도 이 내용을 적는다.
[^4]: arXiv:2601.09061, 정의 3.1–3.2 와 서론.

# 연관 문서

## 선수지식

- [강제법](forcing.md)

## 더 알아보기

- [Borel 추측](borel-conjecture.md)
- [Sacks 강제법](sacks-forcing.md)

#set_theory #logic #foundations #measure_theory
