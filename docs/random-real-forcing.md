# 무작위 실수 강제법

# 개요

**무작위 실수 강제법(random real forcing)** 은 집합론의 모형에 동전을 끝없이 던져 얻은 것처럼 보이는 [실수](real-numbers.md)를 더하는 강제법이다. 모형 안에서 정의된 Lebesgue [측도](measure.md) $0$ 인 집합, 예를 들어 이진 전개에서 $0$ 의 비율이 $1/2$ 로 가지 않는 수들의 집합에 새 실수가 들어가면 그 실수는 무작위로 뽑은 것이라 할 수 없다. 이 집합의 측도가 $0$ 이라는 것은 [큰 수의 법칙](law-of-large-numbers.md)의 강한 판본이다. 모형 안의 실수는 저마다 그 실수 하나만 담은 측도 $0$ 인 집합에 들어 있으므로, 이 집합들을 모두 피하는 실수는 모형 안에 없다. 무작위 실수 강제법은 측도가 양수인 집합들을 조건으로 써서, 모형의 측도 $0$ 인 집합 어디에도 속하지 않는 실수를 더한다.

# 직관

기저 모형 $V$ 에 실수를 하나 더하려 한다. [강제법](forcing.md)은 더할 실수를 점점 좁혀 가는 조건들을 정하고, 일반 필터가 그 조건들을 하나의 실수로 모으게 한다. 조건을 $\lbrack 0,1\rbrack$ 의 측도가 양수인 Borel 집합, 곧 [Borel 계층](borel-hierarchy.md)에 드는 집합으로 두고, 더 강한 조건을 더 작은 집합으로 정한다. 조건 $\lbrack 0,1/2\rbrack \supseteq \lbrack 0,1/4\rbrack \supseteq \cdots$ 를 따라가면 더할 실수의 자리가 좁혀진다.

$V$ 안에서 이진 전개의 $0$ 의 비율이 $1/2$ 로 가지 않는 수들의 집합 $N$ 을 잡는다. $N$ 의 측도는 $0$ 이다. 조건 $\lbrack 0,1/2\rbrack$ 에서 $N$ 을 빼면 측도가 그대로 $1/2$ 이므로 $\lbrack 0,1/2\rbrack \setminus N$ 도 조건이다.

$\lbrack 0,1\rbrack\setminus N$ 은 측도가 $1$ 이므로 무작위 대수에서 최대 원소와 같고, 모든 일반 필터에 든다. $N$ 은 $V$ 의 집합이고 새 실수 $r$ 은 $V$ 에 없으므로, 뜻이 있는 진술은 $N$ 을 만드는 규칙(코드)을 확대 모형에서 다시 적용해 얻은 집합에 관한 것이다. 이렇게 다시 해석하면 $r$ 은 $\lbrack 0,1\rbrack\setminus N$ 을 다시 해석한 집합에 들고, 다시 해석한 $N$ 에는 들지 않는다.

$N$ 대신 $V$ 안의 다른 측도 $0$ Borel 집합을 잡아도 같은 논증이 된다. 새 실수는 $V$ 안에 코드가 있는 측도 $0$ Borel 집합 어느 것을 다시 해석해도 그 집합에 속하지 않는다. 동전을 끝없이 던져 얻은 수도 확률 $1$ 로 정해진 측도 $0$ 집합 하나를 피한다.

# 정의

## 무작위 대수

$\mathcal B$ 를 $\lbrack 0,1\rbrack$ 의 Borel 집합족, $\mathcal N$ 을 Borel 집합 가운데 Lebesgue 측도 $0$ 인 것들의 아이디얼(ideal)이라 할 때 몫 $\mathcal B/\mathcal N$ 을 **무작위 대수(random algebra)** 라 한다. 측도 대수(measure algebra)라고도 한다. 무작위 대수는 완비 [Boole 대수](boolean-algebras.md)이고, $0$ 이 아닌 원소는 측도가 양수인 Borel 집합의 동치류다.

강제법의 조건 순서는 포함관계이고, $B' \le B$ 는 $B' \setminus B$ 의 측도가 $0$ 이라는 뜻이다.

직관 절의 $\lbrack 0,1/2\rbrack$ 와 $\lbrack 0,1/2\rbrack\setminus N$ 은 측도 $0$ 집합만큼 다르므로 무작위 대수의 같은 원소다. $\lbrack 0,1/4\rbrack \le \lbrack 0,1/2\rbrack$ 이고, $\lbrack 0,1/2\rbrack$ 와 $\lbrack 1/2,1\rbrack$ 은 교집합의 측도가 $0$ 이므로 공통의 더 강한 조건이 없다.

## 무작위 실수

Borel 집합의 코드(Borel code)는 그 집합을 유리수 끝점의 열린 구간에서 가산 합과 여집합으로 쌓는 과정을 적은 실수다[^4]. $V$ 의 무작위 대수에 대한 일반 필터 $G$ 가 주어지면, $G$ 의 모든 원소의 코드를 확대 모형에서 해석한 Borel 집합들에 공통으로 속하는 실수가 하나뿐이다. 그 실수 $r$ 을 $V$ 위의 **무작위 실수(random real)** 라 한다.

$V$ 의 실수 $a$ 는 $V$ 위의 무작위 실수가 아니다. 한 점 집합 $\lbrace a\rbrace$ 가 $V$ 안의 측도 $0$ 집합이고, 직관 절의 논증대로 무작위 실수는 이 집합을 피한다.

# 성질

## 측도 0 집합에 의한 특징

$r$ 이 $V$ 위에서 무작위인 것과 $V$ 안에 코드가 있는 모든 측도 $0$ Borel 집합에 $r$ 이 속하지 않는 것은 동치다[^5].

## 가산 반사슬 조건

무작위 대수는 가산 반사슬 조건(countable chain condition, ccc)을 만족한다. 곧 쌍마다 공통의 더 강한 조건이 없는 조건들의 족은 가산이다[^4].

쌍마다 교집합의 측도가 $0$ 인 양의 측도 집합들의 족을 잡는다. 두 집합이 겹치는 부분의 측도가 $0$ 이므로 측도가 $1/n$ 보다 큰 것은 $n$ 개를 넘지 못하고, 족 전체는 그런 가산 개 모임의 합집합이다.

가산 반사슬 조건을 만족하는 강제법은 [기수](cardinality.md)를 보존한다. 공종도(cofinality)와 기수가 확대에서 그대로이므로, 확대 모형의 $2^{\aleph_0}$ 값을 바탕 모형의 기수로 셀 수 있다.

## 새 함수의 지배

$f : \omega \to \omega$ 가 확대 $V\lbrack r\rbrack$ 에 있으면 $V$ 의 함수 $g$ 가 있어 모든 $n$ 에서 $f(n) \le g(n)$ 이다[^1][^4].

$\mu$ 를 Lebesgue 측도라 하자. 이름 $\dot f$ 와 조건 $B$ 를 잡고, $f(n)$ 의 값 $k$ 마다 $B_{n,k}=B\wedge\lbrack\negthinspace\lbrack\dot f(n)=k\rbrack\negthinspace\rbrack$ 로 $B$ 를 쪼갠다. 측도의 가산가법성(countable additivity)으로 각 $n$ 에서 유한 개의 값이 측도 $\mu(B)/2^{n+2}$ 만 남기고 $B$ 를 채운다. 그 값들의 최댓값을 $g(n)$ 으로 잡고 남은 부분을 모든 $n$ 에서 빼면, 측도가 $\mu(B)/2$ 이상인 조건이 $f\le g$ 를 강제한다.

조건을 유한 이진열로 둔 Cohen 강제법(Cohen forcing)에서는 이 성질이 성립하지 않는다. 바탕 모형의 함수 $g$ 마다 $f(n)\gt g(n)$ 인 $n$ 이 무한히 많은 함수 $f$ 가 생긴다.

## Cohen 실수와의 대비

무작위 실수는 $V$ 의 측도 $0$ 집합을 다시 해석한 것을 전부 피하고, Cohen 실수(Cohen real)는 $V$ 의 제1범주 집합을 다시 해석한 것을 전부 피한다. 제1범주 집합은 [Baire 범주 정리](baire-category.md)에서 정의하고, 두 아이디얼의 관계는 [측도-범주 분해](measure-category-decomposition.md)에 있다. 두 성질은 서로를 주지 않는다.

무작위 실수 강제법은 Cohen 실수를 더하지 않고, Cohen 강제법은 무작위 실수를 더하지 않는다[^2][^4].

앞 방향은 지배 성질에서 나온다. Cohen 실수를 자연수열로 보면 $V$ 의 어떤 함수에도 지배되지 않으므로, 무작위 확대에는 Cohen 실수가 없다. 뒤 방향은 Cohen 순서가 가산이어서 σ 중심(σ-centered)이고, σ 중심 순서는 무작위 실수를 더하지 않는다는 데서 나온다[^4].

이와 별개로, Cohen 실수를 더하면 바탕 모형의 실수 전체가 측도 $0$ 집합이 되고, 무작위 실수를 더하면 바탕 모형의 실수 전체가 제1범주 집합이 된다[^6].

## 가측성과의 관계

곱측도 대수로 무작위 실수를 $\kappa$ 개 한꺼번에 더하면, 확대 모형에서 측도 $0$ 집합 $\kappa$ 개 미만으로는 $\lbrack 0,1\rbrack$ 을 덮지 못한다[^4]. Solovay 는 [큰 기수](large-cardinals.md)인 도달 불가능 기수(inaccessible cardinal)를 붕괴시킨 확대 안에서, 실수의 모든 부분집합이 Lebesgue 가측인 ZF 와 종속선택(dependent choice)의 모형을 얻었다[^3][^5].

# 활용

- 측도와 범주에 관한 진술의 독립성을 보인다. "측도 $0$ 집합 $\aleph\_1$ 개로 $\lbrack 0,1\rbrack$ 을 덮을 수 없다" 같은 [기수 불변량](cardinal-characteristics.md)의 값이 어느 강제법을 쓰느냐로 갈린다.
- [Martin 의 공리](martins-axiom.md). Martin 의 공리는 가산 반사슬 조건 강제법 전부를 다루므로 무작위 대수에도 적용되고, 그 결과 $2^{\aleph_0}$ 개 미만의 측도 $0$ 집합으로 $\lbrack 0,1\rbrack$ 을 덮을 수 없다. 측도 $0$ 집합의 합집합이 측도 $0$ 이라는 가법성은 측도가 작은 열린집합들의 순서에 Martin 의 공리를 써서 얻는다[^5].
- [Boolean 값 모형](boolean-valued-models.md). 무작위 대수를 값으로 쓰면 명제의 값이 측도 대수의 원소이고, 그 원소의 측도가 명제가 성립할 확률 구실을 한다.

[^1]: T. Bartoszyński and H. Judah, *Set Theory: On the Structure of the Real Line*, A K Peters (1995), ISBN 978-1-56881-044-7, Ch. 3.

[^2]: K. Kunen, *Set Theory*, College Publications (2011), ISBN 978-1-84890-050-9, Ch. V §4.

[^3]: R. M. Solovay, "A model of set-theory in which every set of reals is Lebesgue measurable", *Annals of Mathematics* 92 (1970), 1–56, DOI 10.2307/1970696.

[^4]: J. Brendle, Bogotá 강의노트, 2.3 절, 보조정리 2.14, 정리 2.17, 보조정리 3.7, https://mathematics.hamburg/home/khomskii/ST2013/bogotalecture.pdf

[^5]: T. Jech, *Set Theory*, 3rd millennium ed., 26장, 보조정리 26.4, 정리 26.14, 정리 26.39, https://fa.ewi.tudelft.nl/~hart/onderwijs/set_theory/Jech/26-the_real_line.pdf

[^6]: arXiv:2005.07912, 정리 1.4.

# 연관 문서

## 선수지식

- [Boolean 값 모형](boolean-valued-models.md)

## 더 알아보기

- [기수 불변량](cardinal-characteristics.md)

#set_theory #logic #measure_theory
