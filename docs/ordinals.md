# 서수

# 개요

**서수(ordinal)** 는 "몇 번째"를 무한까지 이어 붙인 번호다. 자연수 $1,2,3,\dots$ 를 차례로 세운 뒤 맨 끝에 $0$ 을 하나 더 세우면, $0$ 앞에는 끝없이 많은 수가 있어서 $0$ 이 몇 번째인지 자연수로는 말할 수 없다. 서수는 각 자리 앞에 놓인 번호 전체를 그 자리의 번호로 삼아 이런 자리에도 번호를 준다.

# 직관

자연수를 $1,2,3,\dots$ 의 순서로 늘어놓고 맨 뒤에 $0$ 을 둔다. $1$ 은 첫째 자리, $2$ 는 둘째 자리에 있고, $n\ge 1$ 은 앞에 $n-1$ 개의 수를 둔 자리에 있다. $0$ 앞에는 수가 끝없이 많으므로 $0$ 의 자리에는 어떤 자연수 번호도 맞지 않는다.

자연수 번호는 앞에 놓인 수가 유한 개일 때만 붙일 수 있다. 그래서 개수 대신 앞에 놓인 자리의 번호 전체를 모은 집합을 번호로 쓴다. 이 번호는 자리에 놓인 수와는 다른 것이다. 맨 앞 자리, 곧 수 $1$ 이 놓인 자리의 번호는 빈 집합 $0=\varnothing$ 이고, 수 $2$ 가 놓인 자리의 번호는 $1=\lbrace 0\rbrace$, 수 $3$ 이 놓인 자리의 번호는 $2=\lbrace 0,1\rbrace$ 이다. 수 $n\ge 1$ 이 놓인 자리의 번호는 $n-1$ 이다. 이 규칙대로 수 $0$ 이 놓인 맨 뒤 자리의 번호는 앞 자리의 번호 전체인 $\lbrace 0,1,2,\dots\rbrace$ 이고, 이것을 $\omega$ 로 쓴다.

같은 규칙은 계속 쓸 수 있다. 맨 뒤의 $0$ 뒤에 새 원소 하나를 더 세우면 그 자리의 번호는 $\omega\cup\lbrace\omega\rbrace$ 다. 자연수를 짝수 $0,2,4,\dots$ 먼저, 홀수 $1,3,5,\dots$ 나중으로 늘어놓으면 $1$ 의 자리 번호는 $\omega$, $3$ 의 자리 번호는 $\omega\cup\lbrace\omega\rbrace$ 이고, 번호는 홀수를 따라 다시 끝없이 이어진다.

자연수의 [수학적 귀납법](mathematical-induction.md)은 $n$ 에서 $n+1$ 로 가는 단계를 되풀이해 모든 자연수에서 성질을 보이지만, $\omega$ 처럼 바로 앞 자리가 없는 자리에서는 성질을 보이지 못한다. 그런 자리에서는 "앞의 모든 번호에서 성립하면 이 번호에서도 성립한다" 는 단계를 쓴다. 이 단계를 더한 귀납법을 초한귀납법(transfinite induction)이라 한다.

# 정의

## 정렬순서

집합 $A$ 위의 전순서인 [부분순서](partial-orders.md) $\le$ 에서 공집합이 아닌 모든 부분집합이 최솟값을 가지면 $\le$ 를 **정렬순서(well-order)** 라 한다.

$$
\forall B\subseteq A\thinspace\bigl(B\neq\varnothing \to \exists m\in B\thinspace\forall b\in B\thinspace(m\le b)\bigr)
$$

자연수의 보통 순서는 정렬순서다. 자연수의 공집합 아닌 부분집합 $B$ 에서 원소 하나 $b$ 를 고르면, $0,1,\dots,b$ 가운데 $B$ 에 처음 드는 수가 최솟값이다.

정수의 보통 순서는 정렬순서가 아니다. 음의 정수 전체에 최솟값이 없다. 직관 절의 배열 $1,2,3,\dots,0$ 은 정렬순서다. 부분집합에 양의 정수가 있으면 그 가운데 가장 작은 것이 최솟값이고, $0$ 하나뿐이면 $0$ 이 최솟값이다.

## 추이적 집합

원소의 원소가 다시 원소인 집합 $x$ 를 **추이적 집합(transitive set)** 이라 한다.

$$
\forall y\thinspace(y\in x \to y\subseteq x)
$$

$2=\lbrace\varnothing,\lbrace\varnothing\rbrace\rbrace$ 는 추이적이다. 원소 $\lbrace\varnothing\rbrace$ 의 원소 $\varnothing$ 이 다시 $2$ 의 원소다. $\lbrace\lbrace\varnothing\rbrace\rbrace$ 는 추이적이지 않다. 원소 $\lbrace\varnothing\rbrace$ 의 원소 $\varnothing$ 이 이 집합의 원소가 아니다.

## von Neumann 서수

추이적이고, $\beta\in\gamma$ 또는 $\beta=\gamma$ 일 때 $\beta\le\gamma$ 로 둔 관계가 정렬순서인 집합을 **von Neumann 서수(von Neumann ordinal)** 또는 간단히 서수라 한다[^1]. 이때 $\in$ 는 그 정렬순서의 엄격한 부분 $\lt$ 이고, 어떤 원소도 자기 자신의 원소가 아니다. 이 정의는 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel 집합론에 [선택공리](axiom-of-choice.md)를 더한 것) 안의 집합으로 서수를 준다.

$$
\mathrm{Ord}(\alpha)\quad :\iff\quad \alpha \text{ 는 추이적}\quad \wedge\quad (\alpha,\in\text{ 또는 }=) \text{ 는 정렬순서}
$$

서수 사이의 순서는 $\alpha\lt\beta :\iff \alpha\in\beta$ 로 정한다. 직관 절의 $0,1,2$ 와 $\omega=\lbrace 0,1,2,\dots\rbrace$ 가 서수이고, $1\lt 2$ 는 $1\in 2$ 다. 예를 들어 $2=\lbrace 0,1\rbrace$ 는 추이적 집합 절에서 보았듯이 추이적이고, 원소 $0$, $1$ 이 $0\in 1$ 로 줄을 서므로 정렬순서다. 따라서 $2$ 는 서수다.

## 후속 서수와 극한 서수

서수 $\alpha$ 의 **후속 서수(successor ordinal)** 는 $\alpha+1=\alpha\cup\lbrace\alpha\rbrace$ 다. $0$ 이 아니고 어떤 서수의 후속 서수도 아닌 서수를 **극한 서수(limit ordinal)** 라 한다. 직관 절에서 $0$ 뒤에 세운 자리의 번호 $\omega\cup\lbrace\omega\rbrace$ 가 $\omega+1$ 이고, $\omega$ 는 바로 앞 자리가 없으므로 극한 서수다. $\omega$ 는 가장 작은 극한 서수다.

## 서수 산술

서수 산술(ordinal arithmetic)의 덧셈, 곱셈, 거듭제곱은 오른쪽 인자에 대한 재귀로 정의한다. 이 재귀가 정당하다는 것은 성질 절의 초한재귀에서 보인다. $\lambda$ 는 극한 서수다. 서수 집합 $S$ 의 상한(supremum) $\sup S$ 는 $S$ 의 모든 원소 이상인 가장 작은 서수이고, 성질 절에서 보듯 $\bigcup S$ 와 같다.

$$
\alpha+0=\alpha,\quad \alpha+(\beta+1)=(\alpha+\beta)+1,\quad \alpha+\lambda=\sup_{\beta\lt\lambda}(\alpha+\beta)
$$

$$
\alpha\cdot 0=0,\quad \alpha\cdot(\beta+1)=\alpha\cdot\beta+\alpha,\quad \alpha\cdot\lambda=\sup_{\beta\lt\lambda}\alpha\cdot\beta
$$

$$
\alpha^{0}=1,\quad \alpha^{\beta+1}=\alpha^{\beta}\cdot\alpha,\quad \alpha^{\lambda}=\sup_{\beta\lt\lambda}\alpha^{\beta}\quad(\alpha\neq 0)
$$

$\omega\cdot 1=\omega\cdot 0+\omega=0+\omega$ 이고, 극한 규칙으로 $0+\omega=\omega$ 이므로 $\omega\cdot 2=\omega\cdot 1+\omega=\omega+\omega$ 다. 극한 규칙으로 $1+\omega=\sup_{n\lt\omega}(1+n)=\omega$ 다.

# 성질

## 정렬성과 순서형

- 서수의 원소는 서수이고, $\alpha=\lbrace\beta : \beta\lt\alpha\rbrace$ 다. 두 서수는 항상 비교 가능하고, 서수 전체는 원소 관계로 정렬된다.
- 서수의 집합 $S$ 의 상한은 합집합이다. $\sup S=\bigcup S$. 서수 $\lambda\neq 0$ 이 극한 서수인 것은 $\lambda=\bigcup\lambda$ 와 동치다.
- 서수 전체의 모임 $\mathrm{Ord}$ 는 집합이 아니다. $\mathrm{Ord}$ 가 집합이라면, $\mathrm{Ord}$ 는 추이적이고 위처럼 정렬되므로 서수다. 그러면 $\mathrm{Ord}\in\mathrm{Ord}$, 곧 $\mathrm{Ord}\lt\mathrm{Ord}$ 인데, 어떤 서수도 자기보다 작지 않으므로 모순이다. Burali-Forti 는 1897년 이 모순과 관련된 정리를 발표했고, 이것을 Burali-Forti 역설(Burali-Forti paradox)이라 한다[^3].
- 두 순서 집합 사이에 순서를 보존하는 전단사가 있으면 둘은 순서 동형(order isomorphic)이다. 모든 정렬순서 집합은 정확히 하나의 서수와 순서 동형이다. 그 서수를 **순서형(order type)** 이라 한다. 증명은 아래 초한재귀 절의 방법으로 최솟값부터 서수를 차례로 대응시키고, 치환 공리꼴(axiom schema of replacement)을 쓴다. 직관 절의 배열 $1,2,3,\dots,0$ 의 순서형은 $\omega+1$ 이고, 짝수 먼저 홀수 나중의 배열의 순서형은 $\omega\cdot 2$ 다.
- 덧셈 $\alpha+\beta$ 는 $\alpha$ 의 순서 뒤에 $\beta$ 의 순서를 이어 붙인 순서의 순서형이다. 곱 $\alpha\cdot\beta$ 는 $\beta\times\alpha$ 에 사전식 순서(lexicographic order)를 준 순서의 순서형이다. 사전식 순서는 첫 성분인 $\beta$ 쪽을 먼저 비교한다. 예를 들어 $\omega\cdot 2$ 는 $\omega$ 를 두 번 이어 붙인 $\omega+\omega$ 이고, $2\cdot\omega$ 는 $\omega$ 다.

## 초한귀납법

서수의 성질 $P$ 에 대해 다음이 성립한다[^2].

$$
\forall\alpha\thinspace\bigl(\forall\beta\lt\alpha\thinspace P(\beta)\quad \to\quad P(\alpha)\bigr)\quad \Longrightarrow\quad \forall\alpha\thinspace P(\alpha)
$$

증명: $P$ 가 거짓인 서수 $\gamma$ 가 있다고 하자. $\gamma+1$ 의 원소 가운데 $P$ 가 거짓인 것들의 집합은 공집합이 아니므로 최솟값 $\alpha$ 를 갖는다. $\beta\lt\alpha$ 이면 $\alpha\in\gamma+1$ 이고 $\gamma+1$ 이 추이적이므로 $\beta\in\gamma+1$ 이다. $\alpha$ 가 최솟값이므로 $P(\beta)$ 가 참이다. 그러면 가정에서 $P(\alpha)$ 도 참이고, 모순이다.

가정은 흔히 다음 세 가지를 확인하는 꼴로 쓴다. $P(0)$ 이 참이다. $P(\alpha)$ 이면 $P(\alpha+1)$ 이다. 극한 서수 $\lambda$ 에서 모든 $\beta\lt\lambda$ 에 대해 $P(\beta)$ 이면 $P(\lambda)$ 다[^2].

## 초한재귀

$G$ 가 모든 집합에서 정의된 클래스 함수(class function)이면, 모든 서수에서 정의된 클래스 함수 $F$ 가 유일하게 있어 다음을 만족한다. 이것을 초한재귀(transfinite recursion)라 한다[^2]. $F\upharpoonright\alpha$ 는 $F$ 의 정의역을 $\alpha$ 미만의 서수로 줄인 함수, 곧 $\alpha$ 이전 값 전체다.

$$
F(\alpha)=G\bigl(F\upharpoonright\alpha\bigr)
$$

서수 산술, 누적 위계(cumulative hierarchy), 선택공리로부터의 정렬 구성이 이 정리로 정의된다. 누적 위계는 다음 재귀로 정의된다.

$$
V_0=\varnothing,\quad V_{\alpha+1}=\mathcal P(V_\alpha),\quad V_\lambda=\bigcup_{\alpha\lt\lambda}V_\alpha
$$

$\mathcal P(X)$ 는 $X$ 의 거듭제곱집합이고, 마지막 식의 $\lambda$ 는 극한 서수다. 정칙성 공리를 뺀 ZF 에서, 정칙성 공리는 모든 집합이 어떤 $V_\alpha$ 에 속한다는 진술과 동치다[^4].

## 산술의 교환법칙 실패

덧셈과 곱셈은 결합법칙을 만족하지만 교환법칙은 만족하지 않는다.

$$
1+\omega=\omega \neq \omega+1,\qquad 2\cdot\omega=\omega \neq \omega\cdot 2
$$

자연수 순서 앞에 원소 하나를 붙인 순서는 $\omega$ 와 동형이다. 뒤에 붙이면 최대 원소가 생겨 $\omega$ 와 동형이 아니다. $\beta\mapsto\alpha+\beta$ 는 순증가이고 극한에서 연속이다. $\alpha\mapsto\alpha+\beta$ 는 증가하지만 순증가가 아닐 수 있다. $0\lt 1$ 이지만 $0+\omega=1+\omega=\omega$ 다. 극한에서 연속이 아닐 수도 있다. $\beta=1$ 이면 $n+1$ 들의 상한은 $\omega$ 이지만 $\omega+1\neq\omega$ 다[^5].

## Cantor 표준형

$0$ 이 아닌 모든 서수는 다음 꼴로 유일하게 적힌다. 이 꼴을 Cantor 표준형(Cantor normal form)이라 한다.

$$
\alpha=\omega^{\beta_1}c_1+\cdots+\omega^{\beta_k}c_k,\qquad \beta_1\gt\cdots\gt\beta_k\ge 0,\quad 0\lt c_i\lt\omega
$$

이 표준형이 있고 유일하다는 것은 서수 산술의 기본 정리다[^5].

$\omega^{\alpha}=\alpha$ 를 만족하는 가장 작은 서수를 $\varepsilon_0$ 라 하고, $\varepsilon_0$ 는 가산이다[^6].

$$
\varepsilon_0=\min\lbrace\alpha : \omega^{\alpha}=\alpha\rbrace=\sup\lbrace\omega,\thinspace \omega^{\omega},\thinspace \omega^{\omega^{\omega}},\dots\rbrace
$$

Gentzen 은 1936년에, 원시재귀 산술(primitive recursive arithmetic)에 $\varepsilon_0$ 까지의 한정사 없는 초한귀납법을 더한 체계에서 [Peano 산술](peano-axioms.md)(Peano arithmetic, PA)의 무모순성을 증명했다[^7]. $\varepsilon_0$ 를 PA 의 증명론적 서수(proof-theoretic ordinal)라 한다([Gödel 불완전성 정리](godel-incompleteness.md)).

## 서수와 기수

두 서수 사이에 전단사가 있으면 둘의 크기가 같다고 하고, 크기가 같은 서수 가운데 가장 작은 것을 [기수](cardinality.md)라 한다. $\omega$, $\omega+1$, $\omega\cdot 2$, $\omega^\omega$ 는 모두 $\omega$ 와 전단사가 있으므로 기수가 $\omega$ 이고, 이 기수를 $\aleph_0$ 로 쓴다.

# 활용

## 서수로 색인된 계층

- [Borel 계층](borel-hierarchy.md), Baire 계층(Baire hierarchy) 같은 해석학의 계층은 서수로 색인된다.
- 이론의 증명론적 서수로 이론의 증명 강도를 비교한다.
- 프로그램과 게임의 종료 증명에서 상태마다 서수를 주고 각 단계에서 서수가 줄어듦을 보인다. 서수에는 무한 감소열이 없으므로 종료가 따라 나온다.

## Cantor 표준형의 덧셈

오른쪽 서수의 첫 항을 $\omega^{\beta}c$ 라 하자. Cantor 표준형의 덧셈에서는 왼쪽 항 가운데 지수가 $\beta$ 보다 작은 항은 지우고, 지수가 $\beta$ 인 항은 계수에 $c$ 를 더하고, 오른쪽의 나머지 항은 그대로 뒤에 붙인다.

$$
(\omega^2\cdot 3+\omega\cdot 5+7)+(\omega\cdot 2+1)=\omega^2\cdot 3+\omega\cdot 7+1
$$

$7$ 은 $\omega\cdot 2$ 에 흡수되어 지워진다. $1+\omega=\omega$ 도 같은 규칙이다.

## 정렬 정리

모든 집합에 정렬순서를 줄 수 있다는 정렬 정리(well-ordering theorem)는 선택공리와 동치이고, 정렬순서가 주어진 집합의 원소는 서수로 색인된다. 그러면 초한재귀로 임의의 집합 위에서 원소를 차례로 고르는 구성을 할 수 있다. [벡터 공간](vector-spaces.md)의 기저는, 원소를 서수로 줄 세운 뒤 앞에서 고른 원소들과 함께 일차독립이 되는 원소만 차례로 골라도 얻는다.

[^1]: Ordinal Number, Wolfram MathWorld. https://mathworld.wolfram.com/OrdinalNumber.html
[^2]: Transfinite induction, Wikipedia. https://en.wikipedia.org/wiki/Transfinite_induction
[^3]: Burali-Forti paradox, Wikipedia. https://en.wikipedia.org/wiki/Burali-Forti_paradox
[^4]: Axiom of regularity, Wikipedia. https://en.wikipedia.org/wiki/Axiom_of_regularity
[^5]: Ordinal arithmetic, Wikipedia. https://en.wikipedia.org/wiki/Ordinal_arithmetic
[^6]: Epsilon number, Wikipedia. https://en.wikipedia.org/wiki/Epsilon_number
[^7]: G. Gentzen, Die Widerspruchsfreiheit der reinen Zahlentheorie, Mathematische Annalen 112 (1936), 493–565, https://eudml.org/doc/159839

# 연관 문서

## 선수지식

- [ZFC 공리계](zfc-axioms.md)
- [부분순서](partial-orders.md)

## 더 알아보기

### 기수와 우주

- [선택공리](axiom-of-choice.md)
- [Bourbaki–Witt 정리](bourbaki-witt-theorem.md)
- [연속체 가설](continuum-hypothesis.md)
- [구성가능 우주](constructible-universe.md)
- [큰 기수](large-cardinals.md)

### 초한 계층

- [초산술적 계층](hyperarithmetical-hierarchy.md)
- [Borel 계층](borel-hierarchy.md)

### 산술의 증명 강도

- [Goodstein 정리](goodstein-theorem.md)
- [빠르게 자라는 계층](fast-growing-hierarchy.md)

### 수 체계의 확장

- [초현실수](surreal-numbers.md)
- [Hahn 급수](hahn-series.md)

#set_theory #logic #analysis
