# 구성가능 우주

# 개요

**구성가능 우주(constructible universe)** $L$ 은 논리식으로 정의할 수 있는 부분집합만 단계적으로 모아 만든 집합의 모임이다. 자연수의 부분집합 가운데 짝수 전체는 그것을 잘라내는 식이 있지만, 동전을 무한히 던져 고른 부분집합에는 그런 식이 없을 수 있다. 정의할 수 있는 부분집합만 모으면 $L$ 에 든 자연수의 부분집합은 모두 번호가 셀 수 있는 서수인 단계 안에 나타나고, 그런 단계는 $\aleph_1$ 개뿐이다. 그래서 $L$ 안에서는 [실수](real-numbers.md)의 개수가 $\aleph_1$ 이라는 [연속체 가설](continuum-hypothesis.md)이 증명된다.

# 직관

자연수 집합 $\omega=\lbrace 0,1,2,\dots\rbrace$ 의 부분집합 전체를 $\mathcal P(\omega)$ 로 쓴다. 연속체 가설은 그 [기수](cardinality.md) $\vert \mathcal P(\omega)\vert$ 가 가장 작은 비가산 기수 $\aleph\_1$ 인지 묻는다. [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel set theory with choice)의 공리로는 $\aleph\_1$ 이라고도 $\aleph\_2$ 라고도 증명되지 않는다. 멱집합 공리(axiom of power set)는 $X$ 의 부분집합을 전부 모은 집합이 있다고만 말하고, 어떤 부분집합이 있는지는 정하지 않는다. 부분집합을 만드는 방법을 하나로 고정해 본다. $X$ 를 논의 영역으로 하는 [1차 논리](first-order-logic.md)식에 $X$ 의 원소를 매개변수로 넣어 잘라낸 것만 부분집합으로 인정한다.

논리식은 유한 문자열이므로 셀 수 있게 많고 매개변수는 $X$ 에서 고르므로, $X$ 가 무한이면 잘라낸 부분집합 전체의 크기가 $\vert X\vert$ 다. 단계마다 이렇게 쌓으면 $\alpha$ 가 무한 서수일 때 $\alpha$ 단계의 크기가 $\vert\alpha\vert$ 다. $L$ 에 든 $\omega$ 의 부분집합 $x$ 가 처음 나타나는 단계는 비가산 서수일 수도 있어 보인다. 그러나 성질 절의 응축 보조정리를 쓰면 $x$ 를 원소로 갖는 단계 $L\_\beta$ 를 $\beta$ 가 셀 수 있는 서수가 되게 고를 수 있다. 셀 수 있는 서수는 $\aleph\_1$ 개이고 그런 단계는 각각 가산이므로, 이 우주에서 실수의 개수는 $\aleph\_1$ 이하이고, 실제로 $\aleph\_1$ 이다.

# 정의

## 정의 가능한 멱집합

집합 $X$ 의 **정의 가능한 멱집합(definable power set)** $\mathrm{Def}(X)$ 는 구조 $(X, \in)$ 에서 $X$ 의 원소를 매개변수로 쓰는 1차 논리식이 정의하는 $X$ 의 부분집합 전체다. 아래 식의 $\models$ 는 왼쪽 구조에서 오른쪽 식이 참이라는 뜻이다.

$$
\mathrm{Def}(X)=\lbrace\thinspace\lbrace y\in X : (X,\in)\models\varphi(y,p_1,\dots,p_n)\rbrace : \varphi \text{ 는 논리식},\thickspace p_1,\dots,p_n\in X\thinspace\rbrace
$$

$X$ 가 유한이면 $X$ 의 부분집합 $\lbrace a_1,\dots,a_k\rbrace$ 는 식 $x=a_1\vee\cdots\vee x=a_k$ 로 정의되므로 $\mathrm{Def}(X)=\mathcal P(X)$ 다. 자연수 $n$ 을 $\lbrace 0,\dots,n-1\rbrace$ 로 두면 $\omega$ 위의 $\in$ 은 크기 순서 $\lt$ 와 같아서, 매개변수 $3$ 을 쓴 식 $3\in x$ 가 $\lbrace 4,5,6,\dots\rbrace$ 를 정의한다.

## 구성가능 계층

[서수](ordinals.md)에 걸친 초한재귀(transfinite recursion)로 정의한다. 아래 식에서 $\alpha+1$ 은 $\alpha$ 의 후속 서수이고, $\lambda$ 는 극한 서수(limit ordinal)다.

$$
L\_0 = \varnothing, \qquad L\_{\alpha+1} = \mathrm{Def}(L\_\alpha), \qquad L\_\lambda = \bigcup_{\alpha \lt \lambda} L\_\alpha
$$

모든 서수에 걸친 합집합 $L = \bigcup\_\alpha L\_\alpha$ 가 구성가능 우주다. 집합 $x$ 가 $L$ 에 속하면 **구성가능하다(constructible)** 고 한다. 모든 집합의 모임을 $V$ 로 쓰고, 모든 집합이 구성가능하다는 명제를 **구성가능성 공리(axiom of constructibility)** $V = L$ 이라 한다.

처음 단계는 $L\_1=\mathrm{Def}(\varnothing)=\lbrace\varnothing\rbrace$, $L\_2=\lbrace\varnothing,\lbrace\varnothing\rbrace\rbrace$ 이다. 유한 집합 $X$ 에서는 $\mathrm{Def}(X)=\mathcal P(X)$ 이므로 유한 단계마다 $L\_{n+1}=\mathcal P(L\_n)$ 이고, $L\_3=\mathcal P(L\_2)$ 의 원소는 $2\times 2=4$ 개다.

원소의 원소가 다시 원소인 모임을 추이적(transitive)이라 한다. 추이적이고 모든 서수를 포함하며 ZF 의 공리를 만족하는 모임을 **내부 모형(inner model)** 이라 한다.

# 성질

## 내부 모형

Gödel 이 증명한 정리로, $L$ 은 내부 모형이고 선택공리까지 ZFC 의 공리를 전부 만족한다[^1].

각 공리를 $L$ 로 상대화(relativization)해 확인한다. 공리 $\varphi$ 의 상대화 $\varphi^L$ 은 $\varphi$ 의 모든 한정사를 $L$ 의 원소로 제한한 식이다. 분리 공리꼴을 확인하려면, 집합 $x\in L$ 과 논리식 $\varphi$ 마다 $\varphi$ 의 참거짓이 $L$ 과 $L\_\alpha$ 에서 같아지는 $\alpha$ 를 반영 원리(reflection principle)로 잡는다. 그러면 $\lbrace y\in x:\varphi^L(y)\rbrace$ 가 $\mathrm{Def}(L\_\alpha)=L\_{\alpha+1}$ 의 원소다. 멱집합 공리는 $\mathcal P(x)\cap L$ 이 어떤 $L\_\alpha$ 에 포함됨을 치환 공리로 보인 뒤 $L\_\alpha$ 에 분리를 적용해 얻는다.

추이적이고 모든 서수를 담는 ZF 의 모형 $M$ 안에서 계층을 쌓으면 $M$ 이 만든 $L\_\alpha$ 가 실제 $L\_\alpha$ 와 같다. 이를 $\alpha\mapsto L\_\alpha$ 가 절대적(absolute)이라고 한다. $M=L$ 로 두면 $L$ 안에서 만든 구성가능 우주가 $L$ 자신이므로 $L$ 에서 $V = L$ 이 성립한다.

## 크기

$\alpha$ 가 무한 서수이면 $\vert L\_\alpha\vert = \vert\alpha\vert$ 다. $\alpha$ 에 대한 귀납으로 보인다. 무한 집합 $X$ 에서 논리식은 가산 개이고 매개변수의 유한 열은 $\vert X\vert$ 개이므로 $\vert\mathrm{Def}(X)\vert=\vert X\vert$ 다.

## 응축 보조정리

응축 보조정리(condensation lemma)는 다음이다. $\lambda$ 가 극한 서수이고 $M$ 이 $L\_\lambda$ 의 기본 부분구조([모형론](model-theory.md)의 elementary substructure)이면, $M$ 은 어떤 $\beta \le \lambda$ 에 대해 $L\_\beta$ 와 동형이다.

$M$ 은 $L\_\lambda$ 에서 외연 공리를 물려받으므로 Mostowski 붕괴(Mostowski collapse)가 $\in$ 을 보존하는 동형 $\pi\colon M\to N$ 과 추이적 집합 $N$ 을 준다. "모든 집합은 어떤 $L\_\alpha$ 에 속한다" 는 문장이 $L\_\lambda$ 에서 참이므로 $N$ 에서도 참이다. $\alpha\mapsto L\_\alpha$ 가 절대적이므로, $N$ 에 든 서수 전체를 $\beta$ 라 하면 $N=L\_\beta$ 다.

## 일반화 연속체 가설

$2^\kappa$ 는 $\kappa$ 의 부분집합 전체의 기수이고, $\kappa^+$ 는 $\kappa$ 보다 큰 가장 작은 기수다. 모든 무한 기수에서 $2^\kappa = \kappa^+$ 라는 명제가 일반화 연속체 가설(generalized continuum hypothesis, GCH)이다. Gödel 은 $V = L$ 이면 GCH 가 성립함을 증명했다[^1].

$V=L$ 을 가정하고 $\kappa$ 의 부분집합 $x$ 를 잡는다. $x\in L\_\alpha$ 인 극한 서수 $\alpha\gt\kappa$ 가 있다. [Löwenheim–Skolem 정리](lowenheim-skolem.md)의 하향 정리로 $L\_\kappa\cup\lbrace x\rbrace$ 를 포함하고 크기가 $\kappa$ 인 기본 부분구조 $M$ 을 $L\_\alpha$ 안에 잡는다. 응축 보조정리로 $M$ 의 붕괴는 어떤 $L\_\beta$ 이고, $\vert\beta\vert=\kappa$ 이므로 $\beta\lt\kappa^+$ 다. $\kappa\subseteq M$ 이므로 붕괴는 $\kappa$ 의 원소를 움직이지 않고 $x$ 를 $x$ 로 보낸다. 그래서 $\mathcal P(\kappa)\subseteq L\_{\kappa^+}$ 이고, $\vert L\_{\kappa^+}\vert=\kappa^+$ 이므로 $2^\kappa\le\kappa^+$ 다. Cantor 정리의 $2^\kappa\gt\kappa$ 와 합치면 $2^\kappa=\kappa^+$ 다.

$L$ 의 원소 전체에는 처음 나타난 단계, 정의한 논리식, 매개변수 순으로 비교하는 정의 가능한 정렬순서가 있다. 그래서 $L$ 에서 [선택공리](axiom-of-choice.md)가 성립한다. $L$ 이 ZF 와 $V=L$ 을 만족하므로, ZF 가 무모순이면 ZFC 에 GCH 를 더한 이론도 무모순이다[^1].

## 큰 기수와의 충돌

Scott 의 정리로, 측도 가능 기수(measurable cardinal)가 존재하면 $V \neq L$ 이다[^2].

비가산 기수 $\kappa$ 위에 비주요 [초필터](filters-and-nets.md) $U$ 가 있고, $U$ 의 원소를 $\kappa$ 개 미만 골라 교집합을 취해도 다시 $U$ 의 원소이면, $\kappa$ 를 측도 가능 기수라 한다. 그 초필터로 $V$ 의 [초곱](ultraproducts.md)을 만들면 모든 논리식의 참을 보존하는 사상 $j\colon V\to M$ 이 나온다. 이런 $j$ 가 기본 매장(elementary embedding)이고, $j(\alpha)\neq\alpha$ 인 가장 작은 서수가 그 임계점(critical point)이며 여기서는 $\kappa$ 다.

증명은 다음과 같다. $\kappa$ 를 가장 작은 측도 가능 기수로 잡으면 $j(\kappa)\gt\kappa$ 이다. $j$ 가 논리식의 참을 보존하므로 $M$ 에서 $j(\kappa)$ 는 가장 작은 측도 가능 기수다. $V=L$ 이면 $M$ 도 $V=L$ 을 만족하고, 추이적이며 모든 서수를 담으므로 $M=L=V$ 다. 그러면 $j(\kappa)$ 와 $\kappa$ 가 모두 $V$ 의 가장 작은 측도 가능 기수가 되어 $j(\kappa)=\kappa$ 이고, $j(\kappa)\gt\kappa$ 와 어긋난다.

측도 가능 기수와 그보다 강한 [큰 기수](large-cardinals.md) 공리는 $V = L$ 과 함께 성립할 수 없으므로, $V = L$ 을 택하는 것은 그런 공리를 포기하는 것이다.

# 활용

- 상대적 무모순성(relative consistency)을 보인다. ZF 에서 $\varphi$ 가 $L$ 에서 성립함을 증명하면, ZF 가 무모순일 때 ZF 에 $\varphi$ 를 더한 이론도 무모순이다. [강제법](forcing.md)은 $L$ 에서 성립하는 명제의 부정이 무모순임을 보일 때 쓴다.
- 다이아몬드 원리(diamond principle)가 $L$ 에서 성립한다. 이 원리로 Suslin 나무(Suslin tree)를 구성할 수 있고, 그 결과 [Suslin 문제](suslin-problem.md)의 답이 부정인 모형이 나온다[^3].
- [사영 계층](projective-hierarchy.md)의 집합의 성질을 가른다. $V = L$ 이면 Lebesgue [측도](measure.md)로 잴 수 없는 $\Delta^1\_2$ 집합이 있고, 따라서 모든 사영 집합이 가측이라는 명제는 ZFC 에서 증명되지 않는다.
- Jensen 의 미세구조 이론(fine structure theory)은 각 $L\_\alpha$ 에 새로 정의되는 집합을 분석해, $V=L$ 에서 다이아몬드 원리 같은 조합적 원리를 증명한다[^3].

[^1]: K. Gödel, *The Consistency of the Axiom of Choice and of the Generalized Continuum-Hypothesis with the Axioms of Set Theory*, Annals of Mathematics Studies 3, Princeton University Press (1940), ISBN 978-0-691-07927-1.

[^2]: D. Scott, "Measurable cardinals and constructible sets", *Bulletin de l'Académie Polonaise des Sciences, Série des Sciences Mathématiques, Astronomiques et Physiques* 9 (1961), 521–524.

[^3]: R. B. Jensen, "The fine structure of the constructible hierarchy", *Annals of Mathematical Logic* 4 (1972), 229–308, DOI 10.1016/0003-4843(72)90001-0. 다이아몬드 원리가 L 에서 성립함과 그로부터 Suslin 나무를 얻는 구성이 이 논문의 내용이다.

# 연관 문서

## 선수지식

- [서수](ordinals.md)
- [ZFC 공리계](zfc-axioms.md)

## 더 알아보기

- [큰 기수](large-cardinals.md)

#set_theory #logic #foundations
