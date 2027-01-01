# 슬랄롬

# 개요

**슬랄롬(slalom)** 은 자연수 $n$ 마다 원소가 정해진 개수 이하인 유한집합 $S(n)$ 을 대응시킨 함수다. [기수 불변량](cardinal-characteristics.md) 가운데 측도 영 아이디얼의 덧셈수 $\mathrm{add}(\mathcal N)$ 과 공종수 $\mathrm{cof}(\mathcal N)$ 은 실수의 영집합 족에 대한 물음이라, 영집합을 하나씩 다루어서는 값을 견주기 어렵다. Bartoszyński 는 $\mathrm{add}(\mathcal N)$ 이 "함수 여러 개를 슬랄롬 하나로 거의 다 맞힐 수 있는가" 라는 자연수 함수의 물음과 같은 답을 낸다는 것을 보였고[^1], $\mathrm{cof}(\mathcal N)$ 도 같은 꼴로 특징지어진다[^3]. 그래서 측도에 관한 부등식이 함수와 유한집합을 다루는 조합론의 부등식으로 바뀐다.

# 직관

함수 $f\colon\omega\to\omega$ 를 미리 맞히려 한다. 여기서 $\omega=\lbrace 0,1,2,\dots\rbrace$ 이다. $n$ 마다 답 하나만 내면 함수 하나만 맞힐 수 있다. 서로 다른 값을 무한히 많은 $n$ 에서 갖는 두 함수 $f\_0,f\_1$ 은 한 번에 맞힐 수 없다.

$n$ 마다 답을 여러 개 내도 된다고 하자. $n$ 번째에 $n$ 개까지 후보를 내도 되면, 셀 수 있게 많은 함수 $f\_0,f\_1,f\_2,\dots$ 를 한꺼번에 맞힐 수 있다. 다음 집합을 후보로 낸다.

$$
S(n)=\lbrace f\_0(n),f\_1(n),\dots,f\_{n-1}(n)\rbrace
$$

$S(n)$ 의 원소는 $n$ 개 이하다. $f\_k$ 하나를 보면 $n\gt k$ 인 모든 $n$ 에서 $f\_k(n)\in S(n)$ 이므로, 처음 유한 개의 $n$ 을 빼면 $f\_k$ 의 값이 늘 후보 안에 있다.

반대로 모든 함수를 슬랄롬 하나로 맞힐 수는 없다. $S(n)$ 이 유한하므로 $f(n)=\max S(n)+1$ 로 두면 $f$ 의 값은 어느 $n$ 에서도 후보 밖에 있다. 그래서 맞힐 수 없는 함수족의 최소 크기는 셀 수 있는 개수보다 크고 연속체 $\mathfrak c=2^{\aleph\_0}$ 이하다. 이 최소 크기가 $\mathrm{add}(\mathcal N)$ 과 같다는 것이 Bartoszyński 의 정리다.

# 정의

## 슬랄롬과 잡기

함수 $h\colon\omega\to\omega$ 를 하나 정한다. 모든 $n$ 에서 $\lvert S(n)\rvert\le h(n)$ 인 함수 $S\colon\omega\to\lbrack\omega\rbrack^{\lt\omega}$ 를 **$h$ 슬랄롬($h$-slalom)** 이라 한다[^4][^5]. 여기서 $\lbrack\omega\rbrack^{\lt\omega}$ 는 $\omega$ 의 유한 부분집합 전체다. $h(n)=n$ 인 경우를 그냥 슬랄롬이라 부르기도 한다[^4].

$f\in\omega^\omega$ 가 유한 개를 뺀 모든 $n$ 에서 $f(n)\in S(n)$ 이면 $S$ 가 $f$ 를 **잡는다(localize, capture)** 고 하고 $f\in^\ast S$ 로 쓴다[^3][^4].

직관 절의 $S(n)=\lbrace f\_0(n),\dots,f\_{n-1}(n)\rbrace$ 는 $\lvert S(n)\rvert\le n$ 이므로 $h(n)=n$ 인 슬랄롬이고, $k$ 마다 $n\gt k$ 에서 $f\_k(n)\in S(n)$ 이므로 모든 $f\_k$ 를 잡는다.

## 잡기의 두 기수

$h$ 를 고정하고 두 기수를 정한다[^3][^5].

| 기호 | 뜻 |
| --- | --- |
| $\mathfrak b^h(\in^\ast)$ | 어느 $h$ 슬랄롬 하나도 전부 잡지 못하는 $F\subseteq\omega^\omega$ 의 최소 크기 |
| $\mathfrak d^h(\in^\ast)$ | 모든 $f\in\omega^\omega$ 가 그 가운데 하나에 잡히는 $h$ 슬랄롬 족의 최소 크기 |

직관 절의 두 관찰을 이 기호로 쓰면 $h(n)=n$ 에서 $\aleph\_1\le\mathfrak b^h(\in^\ast)\le\mathfrak c$ 다.

$h$ 가 무한대로 가지 않으면 사정이 다르다. $h$ 가 늘 $1$ 이면 $h$ 슬랄롬은 함수 하나와 같고, 직관 절의 $f\_0,f\_1$ 두 함수를 한꺼번에 잡지 못하므로 $\mathfrak b^h(\in^\ast)=2$ 다. 일반적으로 $h(n)=N$ 인 $n$ 이 무한히 많은 최소 자연수가 $N$ 이면 $\mathfrak b^h(\in^\ast)=N+1$ 이고, $h$ 가 유계이면 $\mathfrak d^h(\in^\ast)=\mathfrak c$ 다[^3].

# 성질

## Bartoszyński 의 특징짓기

$h$ 가 무한대로 가면 다음이 ZFC 에서 성립한다[^3]. Switzer 는 $h(n)=n$ 인 경우를 적는다[^4].

$$
\mathrm{add}(\mathcal N)=\mathfrak b^h(\in^\ast),\qquad \mathrm{cof}(\mathcal N)=\mathfrak d^h(\in^\ast)
$$

Cardona 와 Mejía 는 이 정리를 Bartoszyński 의 1984 년 결과로 인용한다[^3][^1]. 슬랄롬이라는 이름으로 이 특징짓기를 적은 것은 Bartoszyński 의 1987 년 논문이다[^5]. 이 정리에서 $h$ 의 모양은 값에 영향을 주지 않는다. 무한대로 가는 $h$ 두 개에 대해 잡기 관계가 서로 [Tukey 순서](tukey-order.md)로 동치이기 때문이다[^3].

Bartoszyński 의 개관 논문은 $h$ 대신 합 조건을 쓴다. $\sum\_n\lvert S(n)\rvert/2^n$ 이 유한한 $S$ 의 족을 $\mathcal C$ 라 하면 영집합 아이디얼과 $\mathcal C$ 가 서로 환원되고, $\mathrm{add}(\mathcal N)\gt\kappa$ 는 크기 $\kappa$ 인 모든 $F\subseteq\omega^\omega$ 를 하나의 $S\in\mathcal C$ 가 잡는다는 것과 동치다[^2].

증명은 두 방향의 환원으로 이루어진다[^3]. 슬랄롬에서 영집합으로 가는 쪽은 $n$ 마다 측도 $2^{-n}$ 인 서로 독립인 열린닫힌 집합들을 잡아 슬랄롬의 자료를 영집합으로 옮긴다[^2]. 이렇게 짝지은 사상으로 영집합 쪽의 덮기가 슬랄롬 쪽의 잡기로 옮겨 가고, 반대 방향도 같은 꼴의 사상 한 쌍으로 보인다[^2][^3].

## 유계 수와 지배 수와의 비교

기수 불변량의 유계 수 $\mathfrak b$ 와 지배 수 $\mathfrak d$ 에 대해 $\mathrm{add}(\mathcal N)\le\mathfrak b$ 이고 $\mathfrak d\le\mathrm{cof}(\mathcal N)$ 이다[^2]. 슬랄롬으로 보면 바로 나온다.

$h(n)=n$ 으로 두고 $F\subseteq\omega^\omega$ 를 슬랄롬 $S$ 가 모두 잡는다고 하자. $g(n)=\max S(n)$ 으로 두고, $S(n)$ 이 비었으면 $g(n)=0$ 으로 둔다. $f\in F$ 마다 유한 개를 뺀 $n$ 에서 $f(n)\in S(n)$ 이므로 $f(n)\le g(n)$ 이고, $F$ 는 $g$ 하나에 $\le^\ast$ 로 눌린다. 그래서 유계가 아닌 족은 슬랄롬 하나에 다 잡히지 않고, $\mathfrak b^h(\in^\ast)\le\mathfrak b$, 곧 $\mathrm{add}(\mathcal N)\le\mathfrak b$ 다. 같은 방식으로 모든 함수를 잡는 슬랄롬 족에서 $\max S(n)$ 들을 모으면 지배하는 족이 나오므로 $\mathfrak d\le\mathrm{cof}(\mathcal N)$ 이다.

## 피하기

$f(n)\in S(n)$ 인 $n$ 이 유한 개뿐이면 $S$ 가 $f$ 를 **피한다(anti-localize)** 고 한다[^3]. 잡기를 피하기로 바꾸면 제1범주 아이디얼 $\mathcal M$ 의 두 기수가 나온다. $h$ 가 유한 개를 뺀 모든 $n$ 에서 $1$ 이상이면, 어느 슬랄롬 하나로도 피할 수 없는 함수족의 최소 크기가 $\mathrm{non}(\mathcal M)$ 이고, 함수 $f$ 마다 $f$ 를 피하는 슬랄롬이 그 안에 있는 슬랄롬 족의 최소 크기가 $\mathrm{cov}(\mathcal M)$ 이다[^3]. 함수의 값을 $b(n)$ 미만으로 제한한 두 피하기 기수를 앞의 순서대로 $\mathfrak b^{\mathrm{aLc}}\_{b,h}$, $\mathfrak d^{\mathrm{aLc}}\_{b,h}$ 라 하자. $\sum\_nh(n)/b(n)$ 이 유한하면 $\mathrm{cov}(\mathcal N)\le\mathfrak b^{\mathrm{aLc}}\_{b,h}$ 이고 $\mathrm{non}(\mathcal N)\ge\mathfrak d^{\mathrm{aLc}}\_{b,h}$ 이다[^3].

# 활용

## 강제법의 Sacks 성질

[강제법](forcing.md)의 확장 모형이 **Sacks 성질(Sacks property)** 을 갖는다는 것은 새로 생긴 함수 $x\in\omega^\omega$ 마다 바닥 모형의 슬랄롬 $y$ 가 있어 모든 $n$ 에서 $x(n)\in y(n)$ 이고 $\lvert y(n)\rvert\le n$ 이라는 것이다[^4]. 크기 상한 $n$ 은 바닥 모형에 있는 무한대로 가는 함수 아무것으로 바꿔도 된다[^4].

Laver 성질(Laver property)은 같은 결론을 바닥 모형의 함수 하나에 $\le^\ast$ 로 눌린 새 함수에만 요구한다. Laver 성질에 새 함수가 모두 바닥 모형 함수에 눌린다는 조건을 더하면 Sacks 성질과 동치다[^4]. [Sacks 강제법](sacks-forcing.md)의 확장에서는 새 실수가 모두 바닥 모형의 슬랄롬에 잡힌다[^4].

## 일반화된 Baire 공간

$\omega$ 대신 셀 수 없는 기수 $\kappa$ 위의 함수 공간 $\kappa^\kappa$ 에서도 슬랄롬과 잡기를 똑같이 정의한다. 거기서는 $\omega$ 의 경우와 달리 크기 함수 $h$ 에 따라 $\mathfrak d^h\_\kappa(\in^\ast)$ 가 달라질 수 있다[^5].

[^1]: T. Bartoszyński, "Additivity of measure implies additivity of category", Trans. Amer. Math. Soc. **281** (1984), 209–213, DOI 10.1090/S0002-9947-1984-0719666-7.
[^2]: T. Bartoszyński, "Invariants of Measure and Category", arXiv:math/9910015, 정리 3.12, 보조정리 3.13, 정리 3.17, 정리 4.11, 4 절의 사슬 b ≥ add(M) ≥ add(N).
[^3]: M. A. Cardona, D. A. Mejía, "Localization and anti-localization cardinals", arXiv:2305.03248, 정의 3.1, 정리 3.12, 정리 3.16, 정리 4.2, 정리 5.1, 6 절(정리 6.1, 보조정리 6.2).
[^4]: C. B. Switzer, "Alternative Cichoń Diagrams and Forcing Axioms Compatible with CH", 박사학위논문, CUNY (2020), arXiv:2008.04900, 정의 1.1.1, Fact 1.1.2, 정의 1.1.5, 정의 1.1.7, 정리 1.3.2.
[^5]: T. van der Vlugt, "Separating many localisation cardinals on the generalised Baire space", arXiv:2203.03256, 서론.

# 연관 문서

## 선수지식

- [기수 불변량](cardinal-characteristics.md)

## 더 알아보기

- [Sacks 강제법](sacks-forcing.md)

#set_theory #measure_theory #logic
