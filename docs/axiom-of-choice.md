# 선택공리

# 개요

**선택공리(axiom of choice, AC)** 는 공집합이 아닌 집합들의 임의의 족에서 각 집합의 원소를 하나씩 동시에 고를 수 있다는 주장이다. 신발 켤레가 무한히 많으면 "왼쪽 짝" 이라는 규칙 하나로 켤레마다 한 짝씩 고를 수 있다. 양말 켤레는 두 짝을 구별할 규칙이 없어 이렇게 고르는 방법을 적을 수 없다. 선택공리는 이런 규칙이 없어도 고르는 함수가 존재한다고 가정해, 기저(basis)나 극대 아이디얼의 존재 같은 정리를 증명하게 한다.

# 직관

양말 세 켤레에서 한 짝씩 고른다. 첫 켤레가 비어 있지 않으니 한 짝을 집고, 둘째 켤레에서 한 짝을 집고, 셋째 켤레에서 한 짝을 집는다. 증명으로 쓰면 "원소가 있다" 에서 "그 원소를 $x_1$ 이라 하자" 로 넘어가는 줄이 세 번 나온다. 켤레가 백 개여도 줄이 백 개일 뿐이고, [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel with choice)에서 선택공리를 뺀 나머지 공리만으로 증명이 끝난다.

켤레가 자연수만큼 무한히 많으면 이 방법이 막힌다. 증명은 유한한 길이여야 하는데 고르는 줄이 켤레마다 하나씩 무한히 필요하다. 신발이면 "켤레마다 왼쪽 짝" 이라는 규칙 하나가 모든 선택을 한꺼번에 정하므로 줄 하나로 끝난다. 양말은 두 짝을 가를 성질이 없어 이런 규칙을 적을 수 없다.

선택공리는 규칙을 적지 못해도 켤레마다 한 짝을 정하는 함수가 존재한다고 가정한다. 이 비유는 Russell 이 들었다[^4].

# 정의

## 선택함수

집합족(family of sets) $\mathcal{F}$ 에 대한 **선택함수(choice function)** 는 $\mathcal{F}$ 의 각 원소에서 그 원소의 원소를 지정하는 함수다. $\bigcup\mathcal F$ 는 $\mathcal F$ 의 원소들에 든 원소를 모두 모은 집합이다.

$$
f:\mathcal F\to\bigcup \mathcal F \quad\text{이고}\quad \forall A\in \mathcal F\thinspace\thinspace f(A)\in A
$$

$\mathcal F=\lbrace \lbrace 1,2\rbrace,\lbrace 3\rbrace\rbrace$ 에서 $f(\lbrace 1,2\rbrace)=1$, $f(\lbrace 3\rbrace)=3$ 은 선택함수다. $L_n$ 과 $R_n$ 을 $n$ 번째 신발 켤레의 왼쪽 짝과 오른쪽 짝이라 하면, 신발 켤레의 족 $\lbrace \lbrace L_n,R_n\rbrace : n\in\mathbb N\rbrace$ 에서 $f(\lbrace L_n,R_n\rbrace)=L_n$ 도 선택함수다.

## 선택공리

선택공리는 공집합을 원소로 갖지 않는 모든 집합족에 선택함수가 존재한다는 공리다.

$$
\textbf{AC:}\quad \forall \mathcal F\thinspace\bigl(\varnothing\notin \mathcal F\thinspace\to\thinspace\exists f\thinspace\text{선택함수}\bigr)
$$

$S_n$ 과 $S_n'$ 을 $n$ 번째 양말 켤레의 두 짝이라 하자. 양말 켤레의 족 $\lbrace \lbrace S_n,S_n'\rbrace : n\in\mathbb N\rbrace$ 는 공집합을 원소로 갖지 않으므로, 선택공리에 따라 켤레마다 한 짝을 고르는 함수가 존재한다.

## 정렬 정리

**정렬 정리(well-ordering theorem, WO)** 는 모든 집합 위에 정렬순서가 존재한다는 진술이다. 전순서(total order)는 어떤 두 원소도 비교할 수 있는 부분순서이고, 정렬순서(well-order)는 공집합이 아닌 부분집합마다 최솟값이 있는 전순서다([서수](ordinals.md)).

$$
\textbf{WO:}\quad \text{모든 집합 } X \text{ 위에 정렬순서가 존재한다.}
$$

정수의 보통 순서는 $\mathbb Z$ 자신에 최솟값이 없어 정렬순서가 아니다. $0,-1,1,-2,2,\dots$ 의 순서로 늘어놓으면 정렬순서다. ZFC 는 실수 전체의 정렬순서가 존재함을 증명하지만, 정의할 수 있는 정렬순서가 있다는 것은 증명하지 못한다.

## Zorn 보조정리

부분순서 집합 $P$ 의 부분집합 $C$ 가 전순서이면 사슬(chain)이라 한다. $C$ 의 모든 원소보다 크거나 같은 $P$ 의 원소를 $C$ 의 상계(upper bound)라 한다. 자기보다 큰 원소가 없는 원소를 극대 원소(maximal element)라 한다.

**Zorn 보조정리(Zorn's lemma, ZL)** 는 다음 진술이다. [부분순서](partial-orders.md) 집합 $P$ 가 공집합이 아니고, 사슬마다 $P$ 안에 상계가 있으면 $P$ 는 극대 원소를 갖는다[^1].

$$
\textbf{ZL:}\quad P\neq\varnothing\thinspace\wedge\thinspace\bigl(\forall C\subseteq P \text{ 사슬}\thinspace\exists u\in P\thinspace\forall c\in C\thinspace c\le u\bigr)\thinspace\Longrightarrow\thinspace\exists m\in P \text{ 극대}
$$

$\lbrace 1,2,3\rbrace$ 의 진부분집합 전체를 포함관계로 순서 지은 $P$ 에서 $\varnothing\subset\lbrace 1\rbrace\subset\lbrace 1,2\rbrace$ 는 사슬이고 $\lbrace 1,2\rbrace$ 가 상계다. 극대 원소는 $\lbrace 1,2\rbrace$, $\lbrace 1,3\rbrace$, $\lbrace 2,3\rbrace$ 셋이고, 극대는 자기보다 큰 원소가 없다는 뜻이라 여러 개일 수 있다. 모든 원소보다 크거나 같은 원소가 $P$ 에 없으므로 최대(maximum)는 없다.

공집합도 사슬이므로 상계 조건이 성립하면 $P$ 는 이미 공집합이 아니다. 비어 있지 않은 사슬에만 상계를 요구하는 판본에서는 $P\neq\varnothing$ 조건이 이 경우를 맡는다.

# 성질

## 곱 형태

$I$ 를 첨자 집합이라 하고 각 $i\in I$ 마다 집합 $A_i$ 가 있다고 하자. 곱 $\prod_{i\in I}A_i$ 는 $I$ 에서 $\bigcup_{i\in I}A_i$ 로 가는 함수 $f$ 가운데, 모든 $i\in I$ 에서 $f(i)\in A_i$ 인 것을 모은 집합이다. AC 는 공집합이 아닌 집합들의 곱이 공집합이 아니라는 진술과 동치다. 곱의 원소는 각 $A_i$ 에서 원소 하나를 고른 함수이므로, 곱의 원소가 곧 족 $\lbrace A_i\rbrace$ 의 선택함수다.

$$
\bigl(\forall i\in I\thinspace A_i\neq\varnothing\bigr)\thinspace\Longrightarrow\thinspace\prod_{i\in I}A_i\neq\varnothing
$$

## 세 진술의 동치

ZF(선택공리를 뺀 Zermelo–Fraenkel) 안에서 AC 와 WO 와 ZL 이 동치다[^2].

### WO 에서 AC

$\mathcal{F}$ 의 합집합에 정렬순서를 주고 각 $A$ 에 $A$ 의 최솟값을 대응시키면 선택함수다.

### ZL 에서 WO

$X$ 의 부분집합 위의 정렬순서들을 모은 집합 $P$ 에 확장 관계로 순서를 준다. 한 정렬순서가 다른 것의 시작 절편(initial segment)일 때 작다고 한다. 정렬순서 $(A,\le_A)$ 가 $(B,\le_B)$ 의 시작 절편이라는 것은, $A\subseteq B$ 이고, $\le_A$ 가 $\le_B$ 를 $A$ 로 제한한 것이며, $A$ 의 어떤 원소보다 작은 $B$ 의 원소가 모두 $A$ 에 든다는 뜻이다. 사슬의 원소들은 서로의 시작 절편이므로, 합집합의 공집합이 아닌 부분집합의 최솟값은 그 부분집합과 만나는 한 원소 안에서 정해진다. 그래서 사슬의 합집합은 다시 정렬순서이므로 상계가 존재하고 ZL 이 극대 원소를 준다. 그 극대 정렬순서의 정의역이 $X$ 가 아니면 남은 원소를 맨 뒤에 붙여 더 큰 것을 만들 수 있어 모순이다.

### AC 에서 ZL

극대 원소가 없다고 가정한다. 사슬 $C$ 의 상계 $u$ 는 극대가 아니므로 $u$ 보다 큰 원소가 있고, 그 원소는 $C$ 의 모든 원소보다 크다. 선택함수 $g$ 로 사슬 $C$ 마다 그런 원소 $g(C)$ 를 하나씩 고른다. 서수 $\alpha$ 마다 $x_\alpha=g(\lbrace x_\beta:\beta\lt\alpha\rbrace)$ 로 두면, 초한재귀(transfinite recursion)로 앞의 모든 원소보다 큰 $x_\alpha$ 가 끝없이 정해진다. 그러면 서수 전체가 $P$ 에 단사로 들어가고, 치환 공리(axiom of replacement)에 따라 서수 전체가 집합이 된다. 그러나 서수 전체의 모임은 집합이 아니다(Burali-Forti 역설, Burali-Forti paradox). 따라서 극대 원소가 있다.

## AC 를 쓰는 표준 결과

- 모든 [벡터 공간](vector-spaces.md)에 기저가 존재한다. 선형독립 부분집합들의 포함관계 부분순서에 ZL 을 적용한다. 유한차원에서는 AC 가 필요하지 않다. 모든 벡터 공간에 기저가 있다는 진술은 AC 와 동치이고, Blass 가 1984년에 보였다[^2].
- 단위원을 가진 가환환(commutative ring with identity)의 모든 진 아이디얼(proper ideal)은 [극대 아이디얼](prime-ideals.md)에 포함된다. 진 아이디얼들의 집합에 ZL 을 적용하며, 사슬의 합집합이 다시 진 아이디얼임은 1 을 포함하지 않는다는 조건에서 나온다. 단위원을 가진 가환환마다 극대 아이디얼이 있다는 진술은 AC 와 동치이고, Hodges 가 1979년에 보였다[^2].
- [Tychonoff 정리](tychonoff-theorem.md)로 [콤팩트](compactness.md) 공간들의 임의 곱은 곱위상(product topology)에서 콤팩트하다. 이 정리가 AC 를 함의한다는 것은 Kelley 가 보였다[^5].
- 모든 체가 [대수적 폐포](algebraic-closure.md)를 갖는다는 진술은 AC 보다 약하며, 1차 논리의 콤팩트성 정리에서 따라 나온다[^2]. 대수적 폐포의 유일성은 ZF 만으로 증명되지 않는다. AC 가 없는 어떤 ZF 모형에는 서로 동형이 아닌 대수적 폐포를 둘 가진 체가 있다[^4].
- 두 집합의 크기는 항상 비교 가능하다(comparability of cardinals). 이 진술도 AC 와 동치이고, 비교 가능성에서 정렬 정리가 나온다는 것은 Hartogs 가 보였다[^7].
- 가산 개 영집합(null set)의 합집합이 영집합이라는 등 [측도](measure.md)론의 여러 기본 사실은 가산 선택(countable choice)만 요구한다.

## 비구성성

- [Vitali 집합](vitali-set.md). [실수](real-numbers.md)를 유리수 평행이동으로 나눈 [동치류](equivalence-relations.md)에서 대표를 하나씩 고르면 Lebesgue 비가측(non-measurable) 집합이 된다.
- [Banach–Tarski 분해](banach-tarski.md). 3 차원 단위 공(ball)을 서로소인 다섯 조각으로 나누고 회전과 평행이동만으로 옮기면 같은 크기의 공 두 개가 된다. 조각은 다섯이면 충분하고 넷 이하로는 안 된다[^3]. 조각 가운데 비가측인 것이 있으므로 Lebesgue 측도의 성질과 모순되지 않는다. 평면에서는 합동변환만으로 원판을 이렇게 나눌 수 없다. 이 차이는 3 차원 회전 가운데 생성원이 둘인 자유군(free group)과 동형인 군이 있다는 데서 온다([군 작용](group-actions.md)).
- 실수의 어떤 정렬순서도 정의되지 않는 ZFC 모형이 있다[^4]. 반대로 [구성가능 우주](constructible-universe.md) $L$ 에는 매개변수 없는 집합론 식으로 정의되는 정렬순서가 있다[^6].

## 독립성

AC 가 ZF 에서 독립이라는 것은, ZF 가 무모순이면 ZF 로 AC 도 그 부정도 증명할 수 없다는 뜻이다. Gödel(1938)은 구성가능 우주 $L$ 을 만들어 ZF 가 무모순이면 ZFC 도 무모순임을 보였다[^8]. Cohen(1963)은 [강제법](forcing.md)(forcing)으로 ZF 가 무모순이면 AC 의 부정도 ZF 와 무모순임을 보였다[^9]. [연속체 가설](continuum-hypothesis.md)도 같은 방식으로 ZFC 에서 독립이다.

AC 의 약한 형태들은 한 줄로 늘어서지 않는다([선택공리의 약한 형태](weak-choice-principles.md)). 종속 선택(dependent choice)은 가산 선택을 함의하고 가산 선택보다 엄격히 강하다[^10]. 초필터 보조정리(ultrafilter lemma)는 ZF 안에서 [Boole 대수](boolean-algebras.md)의 소 아이디얼 정리(Boolean prime ideal theorem, BPI)와 동치이고, AC 보다 엄격히 약하다[^11]. BPI 는 가산 선택을 함의하지 않고, 종속 선택은 BPI 를 함의하지 않는다[^12].

Solovay(1970)는 모든 실수 집합이 Lebesgue 가측이고 종속 선택이 성립하는 ZF 모형을 만들었다. 이 모형을 Solovay 모형(Solovay model)이라 한다[^10]. 그 구성은 [큰 기수](large-cardinals.md)의 하나인 도달 불가능 기수(inaccessible cardinal)의 존재를 가정한다. 도달 불가능 기수 $\kappa$ 는 비가산 정칙 기수이고, $\kappa$ 보다 작은 기수 $\lambda$ 마다 $2^\lambda$ 도 $\kappa$ 보다 작다.

## 구성주의의 입장

[직관주의](intuitionism.md)에서 모든 $x$ 에 $y$ 가 있다는 증명은 각 $x$ 에서 $y$ 를 만드는 방법을 담는다. 그래서 그 방법을 함수로 읽는 형태의 선택은 Bishop 의 구성적 해석학과 [Martin-Löf 타입 이론](martin-lof-type-theory.md)에서 받아들여진다[^2]. 반면 직관주의 논리 위의 집합론에 AC 를 더하면 배중률이 따라 나온다[^13]. 그래서 그런 집합론은 AC 를 공리로 두지 않는다.

# 활용

## 사용 여부 판별

증명에서 각 원소마다 하나 고르는 일이 무한히 많은 독립적 선택을 요구하면 AC 또는 그 약한 형태를 쓴 것이다. 명시적 규칙으로 선택이 결정되면 필요하지 않다.

- 필요 없음: 유한 족, 자연수 부분집합에서 최솟값 고르기, 정렬된 집합에서 최솟값 고르기.
- 가산 선택으로 충분: 거리 공간의 부분집합 $A$ 의 집적점(accumulation point)마다 그 점으로 수렴하는 $A$ 의 점열을 잡는 논법. 이 진술은 가산 선택과 동치다[^14].
- 완전한 AC: 임의 크기 곱의 Tychonoff, 모든 벡터 공간의 기저.

## Zorn 보조정리 적용 절차

1. 후보들의 집합 $P$ 를 정한다. 예를 들어 선형독립 부분집합 전체다.
2. $P$ 위의 부분순서를 정한다. 보통 포함관계다.
3. $P$ 가 공집합이 아님을 확인한다. 보통 공집합 자신이 원소다.
4. 임의의 사슬 $C$ 에 대해 합집합이 다시 $P$ 의 원소임을 확인한다. 유한히 많은 원소만 관여하는 조건, 곧 유한 특성(finite character)을 가진 조건이면 자동으로 성립한다.
5. Zorn 보조정리로 극대 원소 $m$ 을 얻는다.
6. $m$ 이 원하는 대상임을 보인다. $m$ 이 기저가 아니면 원소를 더해 더 큰 독립집합을 얻어 모순이다.

4 번 단계는 실패할 수 있다. 자연수의 유한 부분집합 전체를 포함관계로 순서 지으면, 사슬 $\lbrace 0\rbrace\subset\lbrace 0,1\rbrace\subset\lbrace 0,1,2\rbrace\subset\cdots$ 의 합집합 $\mathbb N$ 은 유한 집합이 아니다. 그래서 이 사슬에는 상계가 없고, 이 순서에는 극대 원소도 없다.

[^1]: Zorn's lemma, Wikipedia. https://en.wikipedia.org/wiki/Zorn%27s_lemma
[^2]: The Axiom of Choice, Stanford Encyclopedia of Philosophy. https://plato.stanford.edu/entries/axiom-choice/
[^3]: Banach–Tarski paradox, Wikipedia. https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox
[^4]: Axiom of choice, Wikipedia. https://en.wikipedia.org/wiki/Axiom_of_choice
[^5]: J. L. Kelley, The Tychonoff product theorem implies the axiom of choice, Fundamenta Mathematicae 37 (1950), 75–76, DOI 10.4064/fm-37-1-75-76.
[^6]: Constructible universe, Wikipedia. https://en.wikipedia.org/wiki/Constructible_universe
[^7]: Hartogs number, Wikipedia. https://en.wikipedia.org/wiki/Hartogs_number
[^8]: K. Gödel, The Consistency of the Axiom of Choice and of the Generalized Continuum-Hypothesis, Proceedings of the National Academy of Sciences 24 (1938), 556–557.
[^9]: P. J. Cohen, Proceedings of the National Academy of Sciences 50 (1963), 1143–1148, DOI 10.1073/pnas.50.6.1143, 그리고 51 (1964), 105–110, DOI 10.1073/pnas.51.1.105.
[^10]: Axiom of dependent choice, Wikipedia. https://en.wikipedia.org/wiki/Axiom_of_dependent_choice
[^11]: Boolean prime ideal theorem, Wikipedia. https://en.wikipedia.org/wiki/Boolean_prime_ideal_theorem
[^12]: M. Morillon, Countable Choice and Compactness, arXiv 0803.3131.
[^13]: R. Diaconescu, Axiom of choice and complementation, Proceedings of the American Mathematical Society 51 (1975), 176–178, DOI 10.1090/S0002-9939-1975-0373893-X.
[^14]: Axiom of countable choice, Wikipedia. https://en.wikipedia.org/wiki/Axiom_of_countable_choice

# 연관 문서

## 선수지식

- [ZFC 공리계](zfc-axioms.md)
- [부분순서](partial-orders.md)
- [서수](ordinals.md)

## 더 알아보기

### 선택 원리와 순서

- [선택공리의 약한 형태](weak-choice-principles.md)
- [Szpilrajn 확장 정리](szpilrajn-extension-theorem.md)
- [기수의 Kőnig 정리](konig-theorem-cardinals.md)

### 대수, 위상, 측도에서의 쓰임

- [Tychonoff 정리](tychonoff-theorem.md)
- [대수적 폐포](algebraic-closure.md)
- [Vitali 집합](vitali-set.md)
- [Banach–Tarski 분해](banach-tarski.md)

#set_theory #foundations
