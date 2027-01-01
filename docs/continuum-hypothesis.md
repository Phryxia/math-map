# 연속체 가설

# 개요

**연속체 가설(continuum hypothesis, CH)** 은 자연수 집합보다 크고 [실수](real-numbers.md) 집합보다 작은 집합이 없다는 주장이다. 구간 $\lbrack 0,1\rbrack$ 안의 유리수 전체는 자연수와 일대일로 짝지어지고 [Cantor 집합](cantor-set.md)은 실수 전체와 일대일로 짝지어지는데, 실수의 무한 부분집합 가운데 둘 다 안 되는 것이 있는지 묻는 문제다. 연속체 가설은 그런 집합이 없다고 답하고, ZFC 가 무모순이면 이 답은 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)로 증명도 반증도 되지 않는다.

# 직관

실수의 [기수](cardinality.md)는 자연수의 기수보다 크다. 자연수보다 크고 실수 전체보다 작은 실수의 부분집합이 있는가. 닫힌집합과 [Borel 계층](borel-hierarchy.md)의 Borel 집합(Borel set)은 가산이거나, 고립점이 없는 닫힌집합인 완전집합(perfect set)을 부분집합으로 포함한다. 공집합이 아닌 완전집합은 실수 전체와 크기가 같으므로 이런 집합에서는 중간 크기가 나오지 않는다. 연속체 가설은 이 결론이 실수의 모든 부분집합에서도 성립하는지 묻는다.

이 물음이 ZFC 로 결정되지 않는 까닭은 멱집합 공리(axiom of power set)에 있다. 이 공리는 집합 $X$ 의 부분집합을 모두 모은 집합이 있다고만 말하고, $X$ 의 어떤 부분집합이 존재하는지는 정하지 않는다.

# 정의

## 연속체 가설

[선택공리](axiom-of-choice.md)를 받아들이면 무한 기수는 크기 순으로 한 줄로 서고, [서수](ordinals.md)로 번호를 붙여 $\aleph_0,\aleph_1,\aleph_2,\dots$ 로 쓴다. $\aleph_0$ 은 자연수 집합의 크기이고 $\aleph_1$ 은 $\aleph_0$ 보다 큰 가장 작은 기수다. 기수 $\kappa$ 에 대해 $2^\kappa$ 는 크기 $\kappa$ 인 집합의 부분집합 전체의 크기다. 실수를 이진 전개로 자연수의 부분집합에 대응시키면 실수 집합의 크기가 다음과 같음을 보일 수 있다.

$$
\vert\mathbb{R}\vert \thickspace=\thickspace 2^{\aleph_0}
$$

연속체 가설은 다음 등식이다.

$$
2^{\aleph_0} = \aleph_1
$$

Cantor 는 실수의 무한 부분집합 가운데 크기가 중간인 것이 있는지 바로 물었고, Hilbert 는 20세기가 풀어야 할 미해결 문제 목록(Hilbert's problems)의 첫 문제로 이것을 두었다[^3].

개요의 두 예에서 $\lbrack 0,1\rbrack$ 의 유리수 전체는 크기 $\aleph_0$, Cantor 집합은 크기 $2^{\aleph_0}$ 이다. CH 가 참이면 실수의 셀 수 없는 부분집합은 전부 Cantor 집합과 크기가 같다.

**일반화 연속체 가설(generalized continuum hypothesis, GCH)** 은 모든 무한 기수 $\kappa$ 에 대한 다음 등식이다. 오른쪽 위 첨자는 바로 다음 기수다.

$$
2^{\kappa} = \kappa^{+}
$$

$\kappa=\aleph_0$ 이면 이 등식이 CH 이고, $\kappa=\aleph_1$ 이면 $2^{\aleph_1}=\aleph_2$ 다.

## 구성가능 우주

[구성가능 우주](constructible-universe.md) $L$ 은 각 단계에서 [1차 논리](first-order-logic.md)식으로 정의되는 부분집합만 취해 초한 재귀로 쌓은 모임이다. 일반 멱집합 대신 정의 가능한 부분집합만 취하므로, 무한 서수 $\alpha$ 번째 단계의 크기가 $\vert\alpha\vert$ 로 정해진다.

## 강제법

$M$ 을 ZFC 의 가산 추이 모형(countable transitive model), $P$ 를 $M$ 안의 [부분순서](partial-orders.md)라 하자. ZFC 의 가산 추이 모형이 있다는 것은 ZFC 로 증명되지 않으므로, 무모순성 증명에서는 증명에 쓰는 공리 유한 개만 만족하는 가산 추이 모형을 잡아 같은 논증을 한다. $P$ 의 원소를 조건(condition)이라 하고 $q\le p$ 를 $q$ 가 $p$ 보다 강하다고 읽는다. 부분집합 $D\subseteq P$ 가 조밀(dense)하다는 것은 모든 $p\in P$ 에 대해 $q\le p$ 인 $q\in D$ 가 있다는 뜻이다. $P$ 의 필터(filter) $G$ 는 공집합이 아니고, $p\in G$ 이고 $p\le q$ 이면 $q\in G$ 이며, $G$ 의 두 원소보다 강한 원소를 $G$ 안에 가진다. $M$ 안의 모든 조밀 부분집합과 만나는 $P$ 의 필터 $G$ 를 $M$ 위의 **일반 필터(generic filter)** 라 하고, $M$ 과 $G$ 로부터 생성되는 최소의 ZFC 모형을 $M\lbrack G\rbrack$ 로 쓴다. $M$ 이 가산이므로 조밀집합도 가산 개이고, Rasiowa–Sikorski 보조정리(Rasiowa–Sikorski lemma)가 일반 필터의 존재를 준다.

CH 를 깨는 데 쓰는 $P$ 는 정의역이 $\kappa \times \omega$ 의 유한 부분집합이고 값이 $0$ 이나 $1$ 인 함수 전체이며, $q\supseteq p$ 일 때 $q\le p$ 로 둔다. 이 $P$ 로 하는 강제법을 Cohen 강제법(Cohen forcing)이라 한다. 각 조건은 유한한 정보만 확정하고, 모든 조밀집합을 만나는 필터가 이 조각들을 이어 붙여 $\kappa$ 개의 무한 비트열을 완성한다. 구성의 상세는 [강제법](forcing.md)에 있다.

$\kappa=1$ 이면 조건은 자연수의 유한 집합에서 $\lbrace 0,1\rbrace$ 로 가는 함수다. $p=\lbrace (0,1),(3,0)\rbrace$ 는 비트열의 $0$ 번 자리가 $1$, $3$ 번 자리가 $0$ 이라고 정하고, $q=p\cup\lbrace (5,1)\rbrace$ 는 $p$ 보다 강한 조건이다.

# 성질

## 동치 형태

CH 는 실수의 모든 무한 부분집합이 자연수 집합과 일대일로 짝지어지거나 실수 전체와 일대일로 짝지어진다는 진술과 동치다. 선택공리 없이 GCH 를 "모든 무한 집합 $X$ 에 대해 $X$ 보다 크고 $\mathcal P(X)$ 보다 작은 집합이 없다" 로 쓰면, Sierpiński 는 1947년에 ZF 에서 이 진술이 선택공리를 함의함을 보였다[^4].

## Gödel 의 결과

Gödel 은 1938년에 $L$ 이 ZFC 와 GCH 를 만족함을 ZF(Zermelo–Fraenkel set theory) 안에서 증명했다. 따라서 ZF 가 무모순이면 ZFC 에 GCH 를 더한 이론도 무모순이다.

증명의 요지는 다음과 같다. $L$ 이 ZF 를 만족하는 까닭은 각 단계가 앞 단계 위에서 정의되는 부분집합을 빠짐없이 모은다는 데 있다. 추이적이고 모든 서수를 포함하는 것만으로는 모자란다. 모든 서수의 모임은 그런 모임이지만 $\lbrace 1,2\rbrace$ 같은 짝을 원소로 갖지 않아 짝 공리가 성립하지 않는다.

선택공리는 $L$ 의 원소들이 구성 순서에 따라 정의 가능하게 잘 정렬되므로 나온다. GCH 는 응축 보조정리(condensation lemma)에서 나온다. $\kappa$ 의 부분집합 $x\in L$ 마다, $x$ 를 담는 $L\_\alpha$ 의 기본 부분구조([모형론](model-theory.md)) 가운데 크기 $\kappa$ 인 것을 Mostowski 붕괴(Mostowski collapse)로 추이적 집합으로 바꾼다. 응축 보조정리로 그 결과는 $\beta\lt\kappa^+$ 인 어떤 $L\_\beta$ 이고 $x$ 는 그대로 남는다. 그래서 $L$ 에 든 $\kappa$ 의 부분집합은 모두 $L\_{\kappa^+}$ 에 들고, 그 개수는 $\kappa^+$ 이하다.

따라서 ZF 가 무모순이면 ZFC 는 CH 의 부정을 증명하지 못한다. 곧 크기가 $\aleph_0$ 과 $2^{\aleph_0}$ 사이인 실수 집합이 있다는 것을 ZFC 로 증명할 수 없다.

## Cohen 의 결과

Cohen 은 1963년에 ZFC 가 무모순이면 ZFC + CH 의 부정도 무모순임을 보였다[^1].

증명의 요지는 다음과 같다. 가산 추이 모형 $M$ 에서 시작해 위의 $P$ 로 확장을 만든다. $\kappa$ 를 $M$ 이 $\aleph_2$ 라고 여기는 기수로 잡으면 일반 필터가 서로 다른 $\kappa$ 개의 실수를 준다. 임의의 두 첨자에 대해 어느 자리에서 값이 갈리게 하는 조건들의 모임이 조밀하므로 실수들이 서로 다르다.

기수 붕괴(collapse of cardinals)는 일어나지 않는다. 함께 강해질 수 없는 두 조건을 양립하지 않는다고 하고, 서로 양립하지 않는 조건의 모임을 반사슬(antichain)이라 한다. 모든 반사슬이 가산이면 $P$ 가 가산 반사슬 조건(countable chain condition, ccc)을 만족한다고 한다. 조건의 정의역이 유한집합이므로, [Δ 체계 보조정리](delta-system-lemma.md)로 비가산 개의 조건 가운데 양립하는 둘을 늘 찾을 수 있어 $P$ 는 ccc 다. 그래서 $M$ 의 기수가 $M[G]$ 에서도 기수로 남는다. 따라서 $M[G]$ 에서 실수는 적어도 $\aleph_2$ 개이고 CH 는 거짓이다.

강제법은 이후 집합론의 표준 기법이 되었다. [Boolean 값 모형](boolean-valued-models.md)으로 다시 쓰면 [Boole 대수](boolean-algebras.md) 위의 값매김이 되어 순수 대수적으로 다룰 수 있다.

## 연속체 크기의 자유도

기수 $\mu$ 의 공종도(cofinality) $\mathrm{cf}(\mu)$ 는 상한이 $\mu$ 인 $\mu$ 미만 서수 집합의 가장 작은 크기이고, $\mathrm{cf}(\mu)=\mu$ 인 기수를 정칙 기수(regular cardinal)라 한다. Easton 정리(Easton's theorem)는 다음이다. ZFC 가 무모순이고 $F$ 가 무한 정칙 기수 위의 정의 가능한 함수로서 단조이고 $F(\kappa)\gt\kappa$ 이며 [기수의 Kőnig 정리](konig-theorem-cardinals.md)에서 나오는 아래 부등식을 $2^\kappa$ 대신 $F(\kappa)$ 로 지키면, 모든 정칙 기수 $\kappa$ 에서 $2^\kappa=F(\kappa)$ 인 ZFC 모형이 있다[^3]. 곧 정칙 기수들 위에서 멱집합 함수는 이 조건만 지키면 무엇이든 될 수 있다.

$$
\mathrm{cf}\big(2^{\kappa}\big) \gt\kappa
$$

연속체의 크기가 $\aleph_\omega$ 가 되는 것은 그 기수의 공종도가 $\aleph_0$ 이므로 불가능하다. $\aleph_2$, $\aleph_{17}$, $\aleph_{\omega+1}$ 은 모두 가능하다.

정칙이 아닌 기수를 특이 기수(singular cardinal)라 한다. 특이 기수에서는 멱집합의 크기를 정칙 기수에서처럼 마음대로 정할 수 없다. Silver 정리(Silver's theorem)로 GCH 는 $\aleph_{\omega_1}$ 처럼 공종도가 비가산인 특이 기수에서 처음 깨질 수 없다[^3]. 모든 $\lambda\lt\aleph_\omega$ 에서 $2^\lambda\lt\aleph_\omega$ 일 때 $\aleph_\omega$ 를 강극한 기수(strong limit cardinal)라 한다. Shelah 의 pcf 이론(possible cofinalities theory)은 $\aleph_\omega$ 가 강극한 기수이면 $2^{\aleph_\omega}\lt\aleph_{\omega_4}$ 임을 ZFC 에서 증명한다[^3].

## 큰 기수 공리의 한계

Gödel 은 [큰 기수](large-cardinals.md) 공리가 CH 를 결정하리라고 추측했다[^3]. Lévy 와 Solovay 의 결과에 따르면 큰 기수 $\kappa$ 보다 크기가 작은 순서로 강제 확대를 해도 $\kappa$ 의 큰 기수 성질이 남는다. CH 를 참으로 만드는 강제와 거짓으로 만드는 강제를 모두 이렇게 작게 고를 수 있으므로, 큰 기수 공리는 CH 를 결정하지 못한다[^3].

큰 기수 공리는 실수의 다루기 좋은 부분집합들에 대해서는 많은 것을 결정한다. 충분한 큰 기수가 있으면 [사영 계층](projective-hierarchy.md)의 모든 집합이 Lebesgue [측도](measure.md)로 잴 수 있고 완전집합 성질(perfect set property)을 가진다. CH 는 사영 집합이 아니라 실수의 임의의 부분집합에 관한 진술이어서, 이 결과로는 결정되지 않는다.

## 이후의 논쟁

논쟁은 CH 에 진리값이 있는가라는 물음으로 옮겨졌다.

다중우주 관점(multiverse view)에서 집합론적 우주는 하나가 아니며 CH 는 어떤 우주에서는 참이고 어떤 우주에서는 거짓이다. 이 관점에서는 CH 가 ZFC 와 독립이라는 사실이 곧 연속체 문제의 답이다.

유일 우주 관점(universe view)에서 집합 개념은 하나의 우주를 의도하며 아직 옳은 공리를 못 찾았을 뿐이다. [수학적 플라톤주의](mathematical-platonism.md)가 여기에 해당한다.

Woodin 은 2001년에 $\Omega$-논리($\Omega$-logic)의 틀에서 CH 가 거짓이라는 논거를 제시했다[^5]. 그 뒤 내부 모형 이론에서 후보 모형 $L\_\Omega$ 가 나왔고, 공리 $V=L\_\Omega$ 에 큰 기수 공리를 더한 이론은 CH 를 함의한다. 그 경쟁 공리 $V=L\_\Omega(\ast)$ 는 CH 의 부정을 함의한다[^3]. Martin 의 최대 원리(Martin's maximum)는 강한 강제 공리(forcing axiom)이고, Foreman, Magidor, Shelah 의 정리로 이 공리가 성립하면 $2^{\aleph_0}=\aleph_2$ 다[^2].

합의에 이른 쪽은 없다. 이 논쟁은 무엇을 증명하느냐보다 어떤 공리를 왜 받아들이느냐를 다툰다[^3].

# 활용

- 강제법은 [Suslin 문제](suslin-problem.md), Whitehead 문제(Whitehead problem), 모든 사영 집합이 Lebesgue 가측인가 같은 여러 명제가 ZFC 와 독립임을 보이는 데 쓰인다.
- CH 를 가정하면 모든 측도 0 집합과 가산 개의 점에서만 만나는 비가산 집합인 [Sierpiński 집합](luzin-sierpinski-sets.md)을 만들 수 있다. [Martin 의 공리](martins-axiom.md)에 CH 의 부정을 더하면 이런 집합은 없다.
- [Gödel 불완전성 정리](godel-incompleteness.md)는 충분히 강한 체계에 결정 불가능한 문장이 있다는 일반적 사실이고 그 문장은 대각화로 만든 인위적인 것이다. CH 는 수학자가 실제로 물은 질문이 결정되지 않는 사례이며, [형식주의와 Hilbert 프로그램](formalism-hilbert-program.md)이 기대한 완결된 공리화의 어려움을 보인다.

[^1]: Paul J. Cohen, "The Independence of the Continuum Hypothesis", PNAS 50 (1963), 1143–1148, https://www.pnas.org/doi/10.1073/pnas.50.6.1143
[^2]: W. Hugh Woodin, "The Continuum Hypothesis, Part I", Notices of the AMS 48 (2001), 567–576, https://www.ams.org/notices/200106/fea-woodin.pdf. Foreman–Magidor–Shelah 의 정리가 575쪽에 있다.
[^3]: Stanford Encyclopedia of Philosophy, "The Continuum Hypothesis", https://plato.stanford.edu/entries/continuum-hypothesis/
[^4]: D. Kirst, F. Rech (2021), Sierpiński 의 1947년 결과를 Coq 로 형식화한 논문, https://www.ps.uni-saarland.de/Publications/documents/KirstRech_2021_The-Generalised.pdf
[^5]: W. Hugh Woodin, "The Continuum Hypothesis, Part II", Notices of the AMS 48 (2001), 681–690, https://logic.amu.edu.pl/images/7/75/Woodinch2.pdf

# 연관 문서

## 선수지식

- [기수](cardinality.md)
- [ZFC 공리계](zfc-axioms.md)
- [서수](ordinals.md)

## 더 알아보기

- [강제법](forcing.md)

#set_theory #foundations
