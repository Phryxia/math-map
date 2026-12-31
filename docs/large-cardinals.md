# 큰 기수

# 개요

**큰 기수(large cardinal)** 는 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)로 존재를 증명할 수 없는 성질을 가진 [기수](cardinality.md)이고, 그런 기수가 존재하면 ZFC 의 무모순성이 따라 나온다. 도달 불가능 기수(inaccessible cardinal), 측도 가능 기수(measurable cardinal)처럼 여러 종류가 있고, 각각을 존재한다고 가정한 것이 큰 기수 공리다.

이 공리들은 무모순성 강도(consistency strength)가 다르다. 센 공리를 가정하면 약한 공리를 더한 체계의 무모순성이 증명된다. 집합론은 [큰 기수의 층](large-cardinal-hierarchy.md)을 잣대로 명제의 세기를 견준다.

# 직관

누적 계층(cumulative hierarchy)을 $V_0=\varnothing$ , $V_{\alpha+1}=\mathcal P(V_\alpha)$ , 극한 $\lambda$ 에서 $V_\lambda=\bigcup_{\alpha\lt \lambda}V_\alpha$ 로 쌓는다. $V_\omega$ 는 유전적 유한집합(hereditarily finite set), 곧 원소, 원소의 원소, … 가 모두 유한인 집합 전체이고, 여기서 ZFC 의 공리를 하나씩 확인하면 무한 공리만 빼고 모두 성립한다. 멱집합 공리는 유한집합의 멱집합이 유한해서 성립하고, 치환 공리는 유한집합의 상이 유한해서 성립한다.

두 확인은 $\aleph_0$ 의 성질 두 가지에 기댄다. 유한 기수 $n$ 에 대해 $2^n$ 이 유한하다는 것과, 유한 개의 유한집합을 합쳐도 유한하다는 것이다.

같은 성질을 비가산 기수 $\kappa$ 에서 되풀이한다. $\lambda\lt \kappa$ 마다 $2^\lambda\lt \kappa$ 이고 $\kappa$ 개 미만의 $\kappa$ 미만 기수를 합쳐도 $\kappa$ 에 못 미친다고 하자. 그러면 위의 두 확인이 그대로 $V_\kappa$ 에서 돌아가고, 이번에는 $\omega\in V_\kappa$ 이므로 무한 공리까지 성립한다. 이런 $\kappa$ 가 도달 불가능 기수다.

# 정의

## 정칙성과 강극한

$\kappa$ 의 부분집합 $X$ 가 모든 $\alpha\lt \kappa$ 에 대해 $\alpha\le\xi$ 인 $\xi\in X$ 를 가지면 $X$ 가 $\kappa$ 에 공종이라 한다. 그런 $X$ 의 최소 크기가 **공종도(cofinality)** $\mathrm{cf}(\kappa)$ 다. $\mathrm{cf}(\kappa)=\kappa$ 이면 $\kappa$ 가 **정칙(regular)** 이고, 아니면 **특이(singular)** 하다. $\aleph_0$ 과 $\aleph_1$ 은 정칙이다. $\aleph_\omega$ 는 가산 집합 $\lbrace\aleph_n\thinspace\colon\thinspace n\in\omega\rbrace$ 가 공종이므로 공종도가 $\omega$ 이고 특이하다.

모든 $\lambda\lt \kappa$ 에 대해 $2^\lambda\lt \kappa$ 이면 $\kappa$ 가 **강극한(strong limit)** 이다. $\aleph_0$ 은 $2^n$ 이 유한하므로 강극한이고, $\aleph_1$ 은 $2^{\aleph_0}\ge\aleph_1$ 이므로 강극한이 아니다.

## 도달 불가능 기수

비가산이고 정칙이며 강극한인 기수를 **도달 불가능 기수(inaccessible cardinal)**, 더 정확히 강하게 도달 불가능한 기수(strongly inaccessible cardinal)라 한다. $\aleph_0$ 은 정칙이고 강극한이지만 비가산이 아니어서 도달 불가능 기수가 아니다. 직관 절에서 보았듯이 정칙성은 작은 기수들의 합집합으로, 강극한성은 멱집합으로 $\kappa$ 에 닿지 못하게 하고, 비가산성은 $\aleph_0$ 자신을 뺀다.

## 측도 가능 기수

비가산 기수 $\kappa$ 위에, $\kappa$ 개 미만의 원소의 교집합에 닫힌 주 초필터가 아닌 [초필터](filters-and-nets.md)가 있으면 $\kappa$ 를 **측도 가능 기수(measurable cardinal)** 라 한다. 이 교집합 조건을 $\kappa$ 완비($\kappa$-complete)라 한다. 그런 초필터는 $\kappa$ 의 부분집합마다 $0$ 이나 $1$ 을 주고, 서로소인 $\kappa$ 개 미만의 집합의 합집합에서 값이 더해지는 $\kappa$ 가법($\kappa$-additive) 측도와 같다. $\omega$ 위의 $\lbrace X\subseteq\omega\thinspace\colon\thinspace 0\in X\rbrace$ 는 모든 교집합에 닫히지만 주 초필터(principal ultrafilter)다. $\omega$ 위의 주 초필터가 아닌 초필터는 유한 교집합에 닫히지만, $\omega$ 가 비가산이 아니어서 조건에 맞지 않는다.

## 기본 매장과 임계점

$M$ 이 추이적 모임(transitive class)이고, 모든 논리식 $\varphi$ 와 모든 $x$ 에 대해 $V\models\varphi(x)$ 와 $M\models\varphi(j(x))$ 가 동치이면 $j\colon V\to M$ 을 **기본 매장(elementary embedding)** 이라 한다. 항등사상이 아닌 기본 매장은 어떤 [서수](ordinals.md)를 옮기고, 옮기는 가장 작은 서수가 **임계점(critical point)** $\mathrm{crit}(j)$ 다. 측도 가능 기수 $\kappa$ 의 초필터로 만든 [초곱](ultraproducts.md) 매장의 임계점은 $\kappa$ 다.

# 성질

## Vκ 가 ZFC 의 모형

$\kappa$ 가 도달 불가능이면 $V_\kappa$ 는 ZFC 의 모형이다.

외연 공리와 정칙성 공리는 $V_\kappa$ 가 추이적이라는 데서, 무한 공리는 $\omega\in V_\kappa$ 라는 데서 나온다. 쌍과 합집합은 $\kappa$ 가 극한 서수여서 성립한다. 분리는 $x\in V_\alpha$ 의 부분집합이 $V_{\alpha+1}$ 에 들어서 성립한다. $x\in V_\alpha$ 이면 $\mathcal P(x)\in V_{\alpha+2}$ 이고, $\kappa$ 가 극한이므로 $\mathcal P(x)\in V_\kappa$ 다. 선택은 $x$ 의 정렬순서가 $x\times x$ 의 부분집합이어서 $V_\kappa$ 에 들어 성립한다.

강극한성은 $\alpha\lt \kappa$ 에 대한 귀납으로 $\vert V_\alpha\vert\lt \kappa$ 를 주고, 그래서 $V_\kappa$ 의 원소는 크기가 $\kappa$ 미만이다. 치환에서는 이 사실과 정칙성을 함께 써서, 상의 원소들의 계수(rank)가 어떤 $\beta\lt \kappa$ 아래에 머문다는 것을 보인다. 그래서 상이 어떤 $V_\beta$ 안에 들어간다.

따름정리로, ZFC 가 무모순이면 ZFC 는 도달 불가능 기수의 존재를 증명하지 못한다.

증명했다면 ZFC 가 $\mathrm{Con}(\mathrm{ZFC})$ 를 증명하게 되고, ZFC 가 무모순인 한 이는 [Gödel 의 제2불완전성 정리](godel-incompleteness.md)에 어긋난다. 측도 가능 기수처럼 도달 불가능성을 함의하는 큰 기수에도 같은 결론이 따른다.

## 측도 가능에서 도달 불가능

측도 가능 기수는 도달 불가능이다.

한원소 집합은 주 초필터가 아니므로 측도 $0$ 이고, $\kappa$ 완비성으로 크기 $\kappa$ 미만의 집합은 모두 측도 $0$ 이다. $\kappa$ 가 특이하면 $\kappa$ 를 크기 $\kappa$ 미만인 조각 $\mathrm{cf}(\kappa)$ 개로 나눌 수 있고, 조각이 모두 측도 $0$ 이므로 $\kappa$ 완비성으로 그 합인 $\kappa$ 도 측도 $0$ 이 되어 모순이다. 강극한성: $2^\lambda\ge\kappa$ 인 $\lambda\lt\kappa$ 가 있으면 $\kappa$ 의 원소를 $\lambda$ 에서 $\lbrace 0,1\rbrace$ 로 가는 서로 다른 함수 $\kappa$ 개로 번호 매긴다. $\alpha\lt\lambda$ 마다 $\alpha$ 번 값이 $0$ 인 쪽과 $1$ 인 쪽 가운데 측도 $1$ 인 쪽을 고르면, 그 $\lambda$ 개의 교집합은 측도 $1$ 인데 원소가 하나 이하여서 모순이다[^3].

## 구성가능 우주와의 충돌

Scott 의 정리로, 측도 가능 기수가 존재하면 $V\neq L$ 이다[^4].

$V=L$ 이라 하고 $\kappa$ 를 가장 작은 측도 가능 기수, $j\colon V\to M$ 을 그 초필터의 초곱 매장이라 하자. $M$ 은 서수를 모두 담는 추이적 모형이고 $V=L$ 을 만족하므로 $M=L=V$ 다. 기본성으로 $j(\kappa)$ 는 $M$ 에서, 곧 $V$ 에서 가장 작은 측도 가능 기수인데, $j(\kappa)\gt \kappa$ 여서 모순이다. 자세한 것은 [구성가능 우주](constructible-universe.md)에 있다.

## Kunen 비일관성 정리

Kunen 의 정리로, $j$ 를 포함한 논리식에도 치환 공리를 허용한 ZFC 에서 비자명 기본 매장 $j\colon V\to V$ 는 존재하지 않는다[^1].

임계점 $\kappa$ 에서 시작해 $\kappa_{n+1}=j(\kappa_n)$ 으로 만든 열의 상한을 $\lambda$ 라 하자. $\lambda$ 의 공종도가 $\omega$ 이므로 $j(\lambda)=\sup\_{n}j(\kappa_n)=\lambda$ 다. Erdős–Hajnal 의 보조정리는 $2^\lambda=\lambda^{\aleph_0}$ 인 무한 기수 $\lambda$ 에서 성립하고, 이 $\lambda$ 가 그 조건을 만족한다. 보조정리는 크기 $\lambda$ 인 모든 $A\subseteq\lambda$ 에 대해 $F$ 를 $A$ 의 가산 열에 제한해도 $\lambda$ 전체에 닿는 함수 $F\colon\lambda^\omega\to\lambda$ 를 준다. $A=\lbrace j(\alpha)\thinspace\colon\thinspace\alpha\lt\lambda\rbrace$ 에 $j(F)$ 를 쓰면 $\kappa=j(F(t))$ 인 $t$ 가 나오는데, $\kappa$ 는 $j$ 의 치역에 있을 수 없어 모순이다[^4]. 이 정리가 기본 매장으로 세울 수 있는 큰 기수 공리의 위쪽 한계를 정한다.

# 활용

## 무모순성 강도의 순서

명제 $\varphi$ 가 ZFC 와 함께 무모순인지를 직접 묻는 대신, 어떤 큰 기수 공리를 가정하면 $\varphi$ 의 모형을 만들 수 있는지를 묻는다. 출발 모형에 큰 기수를 두고 [강제법](forcing.md)으로 $\varphi$ 의 모형을 만들면, 그 큰 기수 공리가 $\varphi$ 의 무모순성 강도의 상한이 된다. 역으로 $\varphi$ 의 모형 안에서 큰 기수를 가진 내부 모형(inner model)을 지으면 하한이 된다.

## 결정성 공리

$A\subseteq\omega^\omega$ 에 대해, 두 참가자가 자연수를 번갈아 내어 만든 열이 $A$ 에 들면 첫째가 이기는 게임에서 한쪽이 필승 전략(winning strategy)을 가지면 $A$ 가 [결정](determinacy.md)된다고 한다. $L(\mathbb R)$ 은 실수 전체에서 출발해 $L$ 처럼 정의 가능한 부분집합을 쌓은 가장 작은 내부 모형이다. 초콤팩트 기수가 있으면 $L(\mathbb R)$ 의 모든 실수 집합이 weakly homogeneous tree 의 사영이고[^2], 이 결론을 Martin–Steel 의 결과와 합치면 그 집합들의 게임이 결정된다. 이 가정은 무한히 많은 [Woodin 기수](large-cardinal-hierarchy.md)와 그 위의 측도 가능 기수로 낮출 수 있다[^5]. 그러면 $L(\mathbb R)$ 에 속하는 [실수](real-numbers.md) 집합은 모두 Lebesgue [측도](measure.md)로 가측이다.

## Grothendieck 우주

쌍, 멱집합, 원소로 번호 매긴 족의 합집합에 닫힌 추이적 집합을 Grothendieck 우주(Grothendieck universe)라 한다. $\omega$ 를 원소로 갖는 Grothendieck 우주는 어떤 도달 불가능 기수 $\kappa$ 에 대한 $V_\kappa$ 와 같다. 그래서 모든 집합의 [범주](category.md) 같은 큰 대상을 우주 하나 안에서 다룰 수 있고, $\omega$ 를 원소로 갖는 Grothendieck 우주의 존재를 가정하는 것이 도달 불가능 기수의 존재를 가정하는 것과 같다.

[^1]: Kenneth Kunen, *Elementary embeddings and infinitary combinatorics*, Journal of Symbolic Logic 36 (1971), 407–413, DOI 10.2307/2269948. 선택공리 없이 ZF 에서 같은 결론이 성립하는지는 알려져 있지 않다(https://en.wikipedia.org/wiki/Kunen%27s_inconsistency_theorem).

[^2]: W. Hugh Woodin, *Supercompact cardinals, sets of reals, and weakly homogeneous trees*, Proceedings of the National Academy of Sciences 85 (1988), 6587–6591, DOI 10.1073/pnas.85.18.6587.

[^3]: "Measurable cardinal", Wikipedia, https://en.wikipedia.org/wiki/Measurable_cardinal

[^4]: T. Jech, *Set Theory*, 3판, Springer (2003), 17장 정리 17.1, 정리 17.7, 보조정리 17.8, https://fa.ewi.tudelft.nl/~hart/onderwijs/set_theory/Jech/17-large_cardinals.pdf

[^5]: Itay Neeman, "Determinacy in L(ℝ)", Handbook of Set Theory (M. Foreman, A. Kanamori 편) 의 한 장, 역사 노트, https://www.math.ucla.edu/~ineeman/detLR.pdf

# 연관 문서

## 선수지식

- [서수](ordinals.md)
- [구성가능 우주](constructible-universe.md)

## 더 알아보기

- [Fodor 보조정리](fodor-lemma.md)
- [큰 기수의 층](large-cardinal-hierarchy.md)
- [결정성](determinacy.md)

#set_theory #logic #foundations
