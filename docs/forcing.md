# 강제법

# 개요

**강제법(forcing)** 은 집합론의 모형 하나에 새 집합을 더해 더 큰 모형을 만들고, 새 모형에서 어떤 명제가 참이 되게 하는 방법이다. [연속체 가설](continuum-hypothesis.md)은 정수의 부분집합 전체의 크기가 정수 다음으로 큰 무한이라는 명제다. ZFC 가 무모순이면 ZFC 에서 이 명제의 부정을 증명할 수 없다는 것은 Gödel 이 [구성가능 우주](constructible-universe.md)로 보였지만, 이 명제를 증명할 수도 없다는 것을 보이려면 이 명제가 거짓인 모형이 있어야 한다. 강제법은 정수의 새 부분집합을 많이 더한 모형을 만들어 그런 모형을 얻는다. Cohen 이 1963년에 이 목적으로 강제법을 고안했다[^2].

# 직관

집합 $M$ 이 추이적(transitive)이라는 것은 $x\in M$ 이면 $x\subseteq M$ 이라는 뜻이다([서수](ordinals.md)). [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)의 추이 모형(transitive model)은 원소 관계 $\in$ 를 그대로 쓸 때 ZFC 의 공리를 모두 만족하는 추이적 집합이다. 그런 $M$ 안에서 연속체 가설이 참이라 하자. 가설을 깨려면 [실수](real-numbers.md)를 더 넣어야 하는데, 넣으려는 실수는 $M$ 안에 없으므로 $M$ 의 언어로 지목할 수 없다. 실수 하나를 $0$ 과 $1$ 의 무한 비트열로 보면 $M$ 안에서 적을 수 있는 것은 유한 비트열이고, 유한 비트열 $p$ 뒤에 비트를 더 붙인 $q$ 는 $p$ 가 정한 자리를 모두 같게 두고 몇 자리를 더 정한다. 이렇게 늘려 가는 유한 비트열의 사슬 하나가 무한 비트열 하나를 완성한다.

아무렇게나 늘린 사슬은 뒤를 전부 $0$ 으로 채운 비트열처럼 $M$ 에 이미 있는 비트열로 끝날 수 있다. $M$ 안의 실수 $x$ 와 갈리려면 값이 다른 자리를 한 번은 지나야 하고 어떤 유한 비트열에서 출발하든 한 자리만 더 붙여 갈리게 할 수 있으므로, 어디서 출발해도 늘려서 도달할 수 있는 $M$ 안의 비트열 모임을 조밀하다고 한다. $M$ 을 가산으로 잡으면 조밀한 모임도 가산 개이므로 하나씩 차례로 지나게 해 사슬을 완성할 수 있고, 얻은 비트열은 $M$ 의 어느 실수와도 다르다. 이 조밀한 모임을 조밀집합, 조밀집합을 모두 지나는 사슬을 일반 필터라 부른다. 사슬은 $M$ 안의 유한 비트열로만 이루어지므로, 어떤 유한 비트열이 사슬에 들면 확대된 모형에서 무엇이 참이 되는지를 $M$ 안에서 계산할 수 있다. 이 관계를 강제 관계라 부른다. $M$ 을 가산으로 잡을 수 있는지는 성질 절의 일반 필터의 존재에서 다룬다.

# 정의

## 강제 순서

**강제 순서(forcing poset)** 는 최대원 $1$ 을 가진 [부분순서](partial-orders.md) $(P, \le)$ 다. 원소를 **조건(condition)** 이라 하고, $q \le p$ 를 $q$ 가 $p$ 보다 **강하다(stronger)** 고 읽는다. 직관 절의 비트열 예에서는 강한 조건이 약한 조건이 정한 비트를 모두 같게 정하고 비트를 몇 개 더 정한다.

직관 절의 순서는 자연수의 유한 집합에서 $\lbrace 0,1\rbrace$ 로 가는 함수들을 포함의 역으로 순서 지은 것이고, 최대원은 빈 함수다. $p=\lbrace (0,1)\rbrace$ 는 $0$ 번 비트를 $1$ 로 정하고, $q=\lbrace (0,1),(3,0)\rbrace$ 는 $p$ 보다 강하다.

두 조건 $p, q$ 는 $r \le p$ 이고 $r \le q$ 인 $r$ 이 있으면 **양립한다(compatible)** 고 한다. 서로 양립하지 않는 조건들의 집합이 **반사슬(antichain)** 이다.

$p=\lbrace (0,1)\rbrace$ 와 $\lbrace (3,0)\rbrace$ 는 $q$ 가 둘보다 강하므로 양립한다. $\lbrace (0,0)\rbrace$ 와 $\lbrace (0,1)\rbrace$ 는 $0$ 번 비트를 다르게 정해 양립하지 않고, 이 둘의 집합은 반사슬이다.

## 조밀집합과 일반 필터

$D \subseteq P$ 가 **조밀(dense)** 하다는 것은 모든 $p \in P$ 에 대해 $q \le p$ 인 $q \in D$ 가 있다는 뜻이다. 위 예에서 $n$ 번 비트를 정하는 조건 전체 $D_n$ 은 조밀하다. 어떤 조건이든 $n$ 번 비트를 정하지 않았으면 그 비트를 더 정하면 된다.

$G \subseteq P$ 가 **필터(filter)** 라는 것은 다음 셋이 성립한다는 뜻이다.

- $G$ 는 공집합이 아니다. 다음 조건에서 $1\in G$ 가 따라 나온다.
- $p \in G$ 이고 $p \le q$ 이면 $q \in G$ 다.
- $p, q \in G$ 이면 $r \le p$ 이고 $r \le q$ 인 $r \in G$ 가 있다.

필터 $G$ 가 $M$ 에 속하는 모든 조밀집합 $D$ 에 대해 $G \cap D \neq \varnothing$ 을 만족하면 $M$ 위의 **일반 필터(generic filter)** 라 한다.

무한 비트열 $x$ 에 포함되는 조건 전체 $\lbrace p\in P: p\subseteq x\rbrace$ 는 필터다. 일반 필터 $G$ 의 두 원소는 둘보다 강한 조건을 공유하므로 같은 자리에 다른 값을 주지 않고, 그래서 $g=\bigcup G$ 는 함수다. $G$ 는 모든 $D_n$ 과 만나므로 $g$ 는 모든 자연수에서 정의된 비트열이다. $M$ 의 실수 $x$ 마다 $D_x=\lbrace p\in P: p\not\subseteq x\rbrace$ 는 $M$ 에 속하는 조밀집합이므로 $G$ 가 $D_x$ 와 만나고, $g$ 는 $x$ 와 어느 자리에서 다르다. 그래서 $g$ 는 $M$ 에 없다.

## 이름과 확대 모형

$P$ 에 대한 **이름(name)** 을 [초한 재귀](ordinals.md)(transfinite recursion)로 정의한다. $\tau$ 가 이름이라는 것은 $\tau$ 가 순서쌍 $(\sigma, p)$ 들의 집합이고 각 $\sigma$ 가 이름이며 각 $p$ 가 $P$ 의 조건이라는 뜻이다. 일반 필터 $G$ 가 주어지면 이름의 **값(interpretation)** 을 다시 초한 재귀로 정한다.

$$
\tau^G = \lbrace \sigma^G : (\sigma, p) \in \tau \thinspace\text{ 이고 }\thinspace p \in G \rbrace
$$

$M$ 에 속하는 이름 전체를 $M^P$ 라 쓰고, 그 값들의 모임이 **확대 모형(generic extension)** 이다.

$$
M\lbrack G\rbrack = \lbrace \tau^G : \tau \in M^P \rbrace
$$

빈 집합 $\varnothing$ 은 이름이고 그 값은 $\varnothing$ 이다. $\tau=\lbrace (\varnothing,p)\rbrace$ 는 $p\in G$ 이면 값이 $\lbrace\varnothing\rbrace$ 이고, $p\notin G$ 이면 값이 $\varnothing$ 이다. $x\in M$ 의 표준 이름(canonical name)은 $\check x=\lbrace(\check y,1):y\in x\rbrace$ 이고, $1\in G$ 이므로 $\check x^G=x$ 다. $\dot G=\lbrace(\check p,p):p\in P\rbrace$ 의 값은 $G$ 자신이다.

## 강제 관계

조건 $p$ 와 이름들로 쓴 논리식 $\varphi$ 에 대해, $p$ 를 원소로 갖는 모든 일반 필터 $G$ 가 $M\lbrack G\rbrack \models \varphi$ 를 만족할 때 $p \Vdash \varphi$ 로 쓰고 $p$ 가 $\varphi$ 를 **강제한다(force)** 고 한다. 비트열 $g$ 의 이름은 $\dot g=\lbrace(\check s,p):p\in P,\thinspace s\in p\rbrace$ 이다. 위 예에서 $p=\lbrace (0,1)\rbrace$ 는 $\dot g$ 의 $0$ 번 비트가 $1$ 이라는 논리식을 강제하고, $\tau=\lbrace (\varnothing,p)\rbrace$ 에 대해 " $\tau$ 가 공집합이 아니다" 를 강제한다.

## Cohen 순서

유한 부분함수들의 순서가 새 실수를 만든다.

$$
\mathrm{Add}(\omega, \kappa) = \lbrace p : p \thinspace\text{ 는 } \kappa \times \omega \thinspace\text{ 의 유한 부분집합에서 } \lbrace 0, 1 \rbrace \thinspace\text{ 로 가는 함수} \rbrace
$$

순서는 포함의 역이다. $q \le p$ 는 $q \supseteq p$ 를 뜻한다. $\kappa=1$ 이면 직관 절과 위 예의 순서이고, $\kappa$ 가 크면 비트열 $\kappa$ 개를 함께 만든다.

# 성질

## 일반 모형 정리

일반 모형 정리(generic model theorem)는 다음이다. $M$ 이 ZFC 의 가산 추이 모형이고 $G$ 가 $M$ 위의 일반 필터이면 $M\lbrack G\rbrack$ 은 ZFC 의 추이 모형이고, $M \subseteq M\lbrack G\rbrack$ 이며 $G \in M\lbrack G\rbrack$ 이고, 두 모형의 서수는 같다.

증명의 요지는 공리마다 필요한 이름을 $M$ 안에서 구성하는 것이다. 분리 공리꼴(axiom schema of separation)과 치환 공리꼴(axiom schema of replacement)은 강제 관계가 $M$ 안에서 정의 가능하다는 아래 정리를 써서, 원하는 집합의 이름을 $M$ 안의 논리식으로 잘라 낸다. [선택공리](axiom-of-choice.md)는 $M$ 의 정렬(well-ordering)을 이름 쪽으로 옮겨 얻는다. 집합 $x$ 의 계수(rank)는 $x\in V_{\alpha+1}$ 인 가장 작은 서수 $\alpha$ 이고, $\tau^G$ 의 계수는 $\tau$ 의 계수 이하이므로 서수가 늘지 않는다.

## 정의 가능성과 진리

정의 가능성 정리(definability lemma)에 따르면 관계 $p \Vdash \varphi$ 는 $M$ 안에서 정의 가능하다.

진리 보조정리(truth lemma)에 따르면 $M\lbrack G\rbrack \models \varphi$ 인 것과 어떤 $p \in G$ 가 $p \Vdash \varphi$ 인 것이 동치다[^1].

두 정리를 합치면 확대 모형에서 무엇이 참인지를 $M$ 안에서 판정할 수 있다. $M\lbrack G\rbrack$ 은 $M$ 밖에 있지만 그것에 대한 질문은 $M$ 안의 질문으로 번역된다. 이 번역 덕분에 $M$ 안의 계산만으로 확대 모형에서 어떤 명제가 참인지 보일 수 있고, 그래서 강제법으로 독립성을 증명할 수 있다.

정의 가능성 정리의 증명은 $M$ 안에서 논리식의 구조에 대한 재귀로 관계 $\Vdash^\ast$ 를 따로 정의하고, 그것이 위의 $\Vdash$ 와 같음을 보이는 순서로 간다. 원자식은 이름의 계수에 대한 재귀로, 부정은 $p \Vdash \neg\varphi$ 를 " $q \le p$ 인 어떤 $q$ 도 $\varphi$ 를 강제하지 않는다"로, 존재 양화는 조밀성으로 처리한다.

## 일반 필터의 존재

Rasiowa–Sikorski 보조정리(Rasiowa–Sikorski lemma)는 다음이다. $M$ 이 가산이면 임의의 조건 $p$ 에 대해 $p \in G$ 인 $M$ 위의 일반 필터 $G$ 가 있다.

$M$ 이 가산이므로 $M$ 안의 조밀집합을 $D_0, D_1, D_2, \dots$ 로 줄 세운다. $p_0 = p$ 에서 시작해 $p_{n+1}$ 을 $D_n$ 에 속하면서 $p_n$ 보다 강한 조건으로 잡는다. 조밀성이 매 단계의 선택을 보장한다.

이 사슬이 생성하는 필터가 일반 필터다.

[Gödel 불완전성 정리](godel-incompleteness.md)에 따라 ZFC 는 자기 자신의 모형이 있음을 증명하지 못하므로, 가산 추이 모형의 존재는 가정이다. ZFC 가 무모순이어도 원소 관계를 그대로 쓰는 모형이 있다는 보장은 없다. 그런 모형이 하나 있으면 [Löwenheim–Skolem 정리](lowenheim-skolem.md)로 가산 모형을 얻고, 추이 붕괴(transitive collapse)로 그것을 추이 모형으로 바꾼다[^2]. 무모순성 증명에서는 증명에 쓰는 공리 유한 개만 만족하는 가산 추이 모형으로 같은 논증을 한다.

## 기수 보존

$P$ 의 반사슬이 모두 가산이면 $P$ 가 가산 반사슬 조건(countable chain condition, ccc)을 만족한다고 한다. $P$ 가 $M$ 안에서 ccc 를 만족하면 $M$ 의 [기수](cardinality.md)와 공종도(cofinality)가 $M\lbrack G\rbrack$ 에서도 그대로다[^2]. $M$ 의 기수 $\beta$ 가 $M\lbrack G\rbrack$ 에서 더 작은 서수 $\alpha$ 로부터의 전사의 상이 되면 $\beta$ 가 붕괴했다고 한다.

$\dot f$ 가 $M\lbrack G\rbrack$ 의 함수 $f\colon\alpha \to \beta$ 의 이름이고, 조건들이 $\dot f$ 가 함수임을 강제한다고 하자. 각 $\xi \lt \alpha$ 에 대해 값의 후보를 모은다.

$$
A_\xi = \lbrace \eta \lt \beta : \thinspace\text{ 어떤 } p \in P \thinspace\text{ 가 } \dot f(\xi) = \eta \thinspace\text{ 를 강제한다} \rbrace
$$

$A_\xi$ 는 정의 가능성 정리로 $M$ 에 속한다. $\eta\in A_\xi$ 마다 $\dot f(\xi)=\eta$ 를 강제하는 조건을 하나씩 고르면, 서로 다른 $\eta$ 를 강제하는 조건들은 양립하지 않으므로 반사슬을 이루고, ccc 조건에서 $M$ 안에서 $\vert A_\xi \vert \le \aleph_0$ 이다. $f$ 의 치역은 $M$ 의 집합 $\bigcup_{\xi\lt\alpha}A_\xi$ 에 들어가고, 이 집합의 $M$ 에서의 크기는 $\vert\alpha\vert\cdot\aleph_0$ 이하다. 그러므로 $\beta$ 가 $M$ 에서 $\vert\alpha\vert\cdot\aleph_0$ 보다 큰 기수이면 $f$ 는 $\beta$ 위로 가는 전사가 될 수 없다.

$\mathrm{Add}(\omega, \kappa)$ 는 조건이 유한이므로 [Δ 체계 보조정리](delta-system-lemma.md)로 ccc 를 만족한다. $\kappa=\aleph_2^M$ 으로 잡고 $\alpha\lt\kappa$ 마다 $g_\alpha(n)=(\bigcup G)(\alpha,n)$ 으로 둔다. $\alpha\ne\beta$ 이면 $g_\alpha$ 와 $g_\beta$ 를 갈라 놓는 조건 전체가 조밀하므로 $g_\alpha$ 들은 서로 다른 실수다. 기수가 보존되어 $\aleph_2^M$ 이 $M\lbrack G\rbrack$ 에서도 $\aleph_2$ 이므로 확대 모형에서 $2^{\aleph_0} \ge \aleph_2$ 가 되어 연속체 가설이 깨진다.

붕괴를 목적으로 하는 순서도 있다. $\mathrm{Coll}(\omega, \kappa)$ 는 $\omega$ 의 유한 부분집합에서 $\kappa$ 로 가는 함수들을 포함의 역으로 순서 지은 것이고, 확대 모형에서 $\kappa$ 를 가산으로 만든다. $\kappa$ 가 비가산이면 $\xi\lt\kappa$ 마다의 조건 $\lbrace(0,\xi)\rbrace$ 들이 크기 $\kappa$ 의 반사슬을 이루므로 이 순서는 ccc 가 아니다.

## 반복 강제법

한 번의 확대로 얻은 모형에서 다시 강제하는 조작이 [반복 강제법](iterated-forcing.md)이다. 두 단계는 이름을 써서 하나의 강제 순서로 묶이고, 각 단계의 순서가 ccc 이고 극한 단계에서 조건의 지지를 유한으로 제한하면 반복 전체도 ccc 다.

# 활용

- 연속체 가설의 독립성 증명에서 Cohen 순서가 새 실수를 더한다. 연속체 가설에 대한 Cohen 의 결과가 이 구성이다.
- [Suslin 문제](suslin-problem.md)의 Suslin 가설(Suslin hypothesis)과 Whitehead 문제(Whitehead problem)가 ZFC 와 독립임을 보이는 데 반복 강제법이 쓰인다. 두 문제 모두 한쪽 방향은 [구성가능 우주](constructible-universe.md)에서, 다른 쪽은 강제 확대에서 나온다.
- 강제 공리(forcing axiom)는 특정 종류의 순서에 대해 조밀집합을 충분히 많이 만나는 필터가 실제로 존재한다고 주장한다. [Martin 의 공리](martins-axiom.md)는 ccc 순서와 $2^{\aleph_0}$ 개보다 적은 조밀집합에 대한 강제 공리이고, 이 공리 아래에서 $2^{\aleph_0}$ 개보다 적은 Lebesgue [측도](measure.md)의 영집합을 합해도 영집합이다.
- Lévy 와 Solovay 는 강제 순서의 크기가 가측 기수(measurable cardinal) $\kappa$ 보다 작으면 확대 모형에서도 $\kappa$ 가 가측 기수임을 보였다[^3]. 그래서 가측 기수가 있다고 가정해도 연속체 가설은 결정되지 않는다([큰 기수](large-cardinals.md)).
- 강제 순서를 완비 [Boole 대수](boolean-algebras.md)로 바꾸면 확대 모형이 [Boolean 값 모형](boolean-valued-models.md)이 되고, 일반 필터를 고르는 단계 없이 대수적으로 다룰 수 있다.

[^1]: Kenneth Kunen, *Set Theory: An Introduction to Independence Proofs*, North-Holland (1980), ISBN 0-444-85401-0, Ch. VII §3.
[^2]: Timothy Y. Chow, "A beginner's guide to forcing", arXiv:0712.1320.
[^3]: A. Lévy, R. M. Solovay, "Measurable cardinals and the continuum hypothesis", Israel J. Math. 5 (1967), 234–248, DOI 10.1007/BF02771612.

# 연관 문서

## 선수지식

- [연속체 가설](continuum-hypothesis.md)

## 더 알아보기

- [Boolean 값 모형](boolean-valued-models.md)
- [Martin 의 공리](martins-axiom.md)
- [반복 강제법](iterated-forcing.md)
- [Laver 강제법](laver-forcing.md)

#set_theory #logic #foundations
