# 형식주의와 Hilbert 프로그램

# 개요

**형식주의(formalism)** 는 수학을 기호와 그 기호를 바꾸는 규칙의 체계로 보는 입장이고, **Hilbert 프로그램(Hilbert's program)** 은 그 입장으로 수학 전체의 안전성을 증명하려 한 계획이다. [실수](real-numbers.md) 전체나 모든 집합처럼 끝이 없는 대상을 다루는 추론이 언젠가 모순을 낼지는 그 대상을 들여다보아서는 알 수 없다. 추론을 유한한 기호열의 조작으로 적으면, 모순이 나오지 않는다는 것이 "어떤 기호열이 만들어지지 않는다" 는 유한한 주장이 된다. Hilbert 프로그램은 이 주장을 유한한 방법만으로 증명하려 했다.

# 직관

Hilbert 는 무한을 다루는 명제를 사영기하학의 "무한히 먼 점" 처럼 이론을 단순하게 하려고 덧붙인 이상적 원소(ideal element)로 보았다[^3]. 계획은 유한하게 확인 가능한 명제(real statement)와 그것을 다루기 편하게 하는 명제(ideal statement)를 나누고, 이상적 부분을 통과한 증명이 유한적 결론을 망치지 않음을 보이는 것이다.

무모순성 증명은 규칙을 아무리 길게 적용해도 $0=1$ 이라는 문자열이 나오지 않는다는, 기호열에 관한 유한한 주장이다. Hilbert 는 이런 주장이라면 철학적 전제 없이 검사할 수 있다고 보았다.

# 정의

**형식체계(formal system)** 는 기호 집합, 논리식의 형성 규칙(formation rules), 공리 집합, 추론 규칙으로 이루어진다. 증명은 유한한 기호열의 나열이다. 이 층위에서 의미는 쓰지 않는다. [1차 논리](first-order-logic.md)가 그 표준 틀이다. 예를 들어 [Peano 산술](peano-axioms.md)(Peano arithmetic, PA)은 기호 $0$, $S$, $+$, $\cdot$, $=$ 와 논리 기호를 쓰고, 후자 함수와 덧셈, 곱셈의 공리와 귀납 도식을 공리로, 1차 논리의 규칙을 추론 규칙으로 갖는 형식체계다.

체계 $T$ 의 **무모순성(consistency)** 은 다음으로 정의한다.

$$
\mathrm{Con}(T)\thinspace:\equiv\thinspace\neg\thinspace\exists p\thinspace\big(\mathrm{Proof}\_T(p,\thinspace\ulcorner 0=1\urcorner)\big)
$$

$\mathrm{Proof}\_T(p,q)$ 는 " $p$ 가 $q$ 의 $T$ 증명의 번호다" 를 나타내는 술어이고, $\ulcorner 0=1\urcorner$ 는 문자열 $0=1$ 의 번호다. $T$ 가 PA 이면 $\mathrm{Con}(T)$ 는 Peano 산술의 공리와 규칙으로 $0=1$ 을 끝내 적지 못한다는 산술 문장이다.

Hilbert 가 요구한 **유한주의(finitism)** 관점은 구체적으로 주어진 기호 구성물만 다룬다. 완결된 무한 전체에 대한 양화를 쓰지 않고, 결정 가능한 술어와 원시재귀적 구성만 허용한다. Tait 의 주장을 따라 흔히 원시재귀 산술(primitive recursive arithmetic, PRA)을 유한주의의 형식화로 본다[^1].

명제를 두 부류로 나눈다. **실재 명제(real statement)** 는 유한하게 확인 가능한 명제이고, **이상 명제(ideal statement)** 는 완결된 무한을 양화하는 명제다. 결정 가능한 술어 $R$ 에 대해 구체적인 수 $n$ 을 넣은 $R(n)$ 은 실재 명제이고, $\forall x\thinspace R(x)$ 도 "어떤 $n$ 을 넣어도 $R(n)$ 을 확인할 수 있다" 는 뜻으로 읽으면 실재 명제다[^1].

" $17$ 은 소수다" 와 "모든 $x\lt 100$ 에 대해 $x+0=x$" 는 실재 명제이고, "위로 유계인 공집합 아닌 실수 집합은 상한을 가진다" 는 실수 전체라는 완결된 무한을 양화하므로 이상 명제다. 프로그램의 두 목표는 다음과 같이 적을 수 있다. $S$ 는 유한주의 체계, $T$ 는 고전 수학의 형식화라 하자.

$$
\textbf{(무모순성)}\quad S \vdash \mathrm{Con}(T)
$$

$$
\textbf{(보존성)}\quad T \vdash \varphi \thinspace\Longrightarrow\thinspace S \vdash \varphi \qquad (\varphi\thinspace\text{는 실재 명제})
$$

# 성질

## 무모순성과 보존성

$T$ 가 $S$ 를 포함하면 보존성(conservativity)은 무모순성에서 따라온다[^1]. $T\vdash\forall x\thinspace R(x)$ 이고 $R$ 이 결정 가능하다고 하자. 어떤 $n$ 에서 $R(n)$ 이 거짓이라면 $S$ 가 $\neg R(n)$ 을 증명하고, $T$ 도 그것을 증명하므로 $T$ 가 모순이 된다. 이 논증을 $S$ 안에서 하면 $\mathrm{Con}(T)$ 에서 $\forall x\thinspace R(x)$ 가 나오므로, $S\vdash\mathrm{Con}(T)$ 이면 $S\vdash\forall x\thinspace R(x)$ 다.

## 불완전성 정리의 타격

[Gödel 불완전성 정리](godel-incompleteness.md)의 제1정리로 재귀적으로 공리화되고 충분히 강하며 무모순인 $T$ 는 결정할 수 없는 명제를 가진다. 수학의 모든 명제를 결정하는 완전한 형식체계를 세운다는 목표[^4]가 이것으로 무너진다. 제2정리는 무모순성 증명 자체를 막는다[^1].

$$
T \nvdash \mathrm{Con}(T)\qquad (T \supseteq \mathrm{PA},\thinspace T\thinspace\text{무모순},\thinspace T\thinspace\text{재귀적 공리화})
$$

PRA 의 정리는 모두 PA 의 정리다. 유한주의적 방법이 $T$ 안에서 형식화된다면 $S$ 에서의 $\mathrm{Con}(T)$ 증명은 $T$ 에서의 $\mathrm{Con}(T)$ 증명을 낳으므로 $T$ 는 모순이다. 이 관찰은 Bernays 의 것이다[^1].

남는 전제는 "유한주의가 PA 안에서 형식화된다"는 것뿐이고, Detlefsen 처럼 이 전제를 받아들이지 않는 입장도 있다[^1].

## Gentzen 의 부분적 성공

Gentzen 은 1936 년에 PA 의 무모순성을 증명했다[^2]. 사용한 추가 원리는 [서수](ordinals.md) $\varepsilon\_0$ 까지의 초한귀납법이다. $\varepsilon\_0$ 은 다음 수열의 상한이고, $\omega^\alpha=\alpha$ 를 만족하는 가장 작은 서수다.

$$
\varepsilon_0=\sup\lbrace\omega,\thinspace \omega^{\omega},\thinspace \omega^{\omega^{\omega}},\dots\rbrace
= \min\lbrace\alpha:\omega^{\alpha}=\alpha\rbrace
$$

PRA 에 $\varepsilon\_0$ 까지의 초한귀납법을 더한 체계는 PA 의 무모순성을 증명한다. PA 는 $\varepsilon\_0$ 보다 작은 서수마다 그 서수까지의 초한귀납법을 증명하지만 $\varepsilon\_0$ 까지의 것은 증명하지 못한다. 이론이 초한귀납법을 증명하는 서수들의 상한을 증명론적 서수(proof-theoretic ordinal)라 하므로, PA 의 증명론적 서수는 $\varepsilon\_0$ 이다[^5]. $\varepsilon\_0$ 까지의 초한귀납법은 PA 에서 증명되지 않으므로 Gentzen 의 증명은 제2정리와 모순되지 않는다.

## 재편된 프로그램

어떤 무모순성 증명도 증명 대상보다 강한 원리를 요구한다. 이후의 질문은 어떤 체계가 어떤 체계로 환원되는지를 재는 쪽으로 옮겨 갔다.

- 서수 분석(ordinal analysis): 체계마다 증명론적 서수를 계산해 강도를 비교한다. PA 와 [2차 산술](second-order-arithmetic.md)의 부분체계 $\mathrm{ACA}\_0$ 은 $\varepsilon\_0$ , 부분체계 $\mathrm{ATR}\_0$ 은 Feferman–Schütte 서수 $\Gamma\_0$ 이다[^5].
- 상대화된 Hilbert 프로그램(relativized Hilbert program): 유한주의 대신 구성적 또는 약한 체계 $S$ 를 기준으로 삼아, $T$ 의 어떤 부류의 정리가 $S$ 로 환원되는지를 본다[^1].
- [역수학](reverse-mathematics.md): 해석학 · 대수학의 표준 정리들이 정확히 어떤 집합존재 공리와 동등한지 분류한다.

## 형식주의 비판

수학이 순전히 무의미한 기호 놀이라면 왜 그 놀이가 물리 세계에 적용되는지 설명해야 한다. 무모순성 주장 자체가 기호열에 관한 실질적 산술 명제이므로, 극단적 형식주의는 자기 기반이 되는 메타수학(metamathematics)의 지위를 설명해야 한다. [플라톤주의](mathematical-platonism.md)와 [직관주의](intuitionism.md)는 각각 다른 쪽에서 형식주의를 비판한다.

# 활용

- 증명 보조기와 형식 검증. Coq · Lean · Isabelle 같은 증명 보조기는 증명을 형식체계의 유한한 규칙 검사로 확인한다.
- 체계 강도 비교. 어떤 정리를 증명하려면 어떤 공리가 필요한지 묻는 실천적 습관. [Goodstein 정리](goodstein-theorem.md)는 PA 에서 증명할 수 없고 $\varepsilon\_0$ 까지의 귀납법을 요구한다.
- 무모순성 강도. 도달 불가능 기수 같은 [큰 기수](large-cardinals.md) 공리는 ZFC(Zermelo–Fraenkel 집합론에 [선택공리](axiom-of-choice.md)를 더한 공리계)의 모형을 주므로 $\mathrm{Con}(\mathrm{ZFC})$ 를 함의한다. 그래서 제2정리로 "ZFC 가 무모순이면 ZFC 에 이 공리를 더한 것도 무모순" 은 ZFC 에서 증명되지 않는다. 큰 기수 공리들은 서로 무모순성을 증명하는 관계로 강도의 줄을 세운다[^6].
- 계산 가능성과의 접점. 결정 가능한 증명 술어라는 요구는 [계산 가능성](computability.md)으로 정확히 표현된다. Hilbert 의 결정 문제(Entscheidungsproblem)는 1차 논리의 문장이 타당한지 판정하는 알고리즘을 묻는 문제이고, [정지 문제](halting-problem.md)를 이 문제로 환원하면 그런 알고리즘이 없음이 나온다.

[^1]: Richard Zach, Hilbert's Program, Stanford Encyclopedia of Philosophy, §1–§3 (유한주의, real/ideal 구분, 보존성 목표, Gödel 정리의 영향과 Bernays의 관찰). https://plato.stanford.edu/entries/hilbert-program/
[^2]: Jan von Plato, The Development of Proof Theory, Stanford Encyclopedia of Philosophy, §5 (Gentzen 1936: 서수 초한귀납법에 의한 PA 무모순성 증명과 현대 증명론의 출발). https://plato.stanford.edu/entries/proof-theory-development/
[^3]: D. Hilbert, "On the Infinite", in P. Benacerraf, H. Putnam (eds.), *Philosophy of Mathematics: Selected Readings*, 2nd ed., Cambridge University Press, 1984, DOI 10.1017/CBO9781139171519.010.
[^4]: Hilbert's program, Wikipedia. https://en.wikipedia.org/wiki/Hilbert%27s_program
[^5]: Ordinal analysis, Wikipedia. https://en.wikipedia.org/wiki/Ordinal_analysis
[^6]: Large cardinal, Wikipedia. https://en.wikipedia.org/wiki/Large_cardinal

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)
- [Gödel 불완전성 정리](godel-incompleteness.md)
- [수학기초론 개관](foundations-overview.md)

## 더 알아보기

아직 연결한 문서가 없다.

#philosophy_of_math #foundations #logic
