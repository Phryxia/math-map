# 약한 König 보조정리

# 개요

**약한 König 보조정리(weak König's lemma)** 는 마디마다 자식이 둘 이하인 나무에 마디가 무한히 많으면, 뿌리에서 끝없이 내려가는 가지가 있다는 진술이다. 자식이 유한 개인 나무 전체에 대한 [König 보조정리](konig-lemma.md)에서 자식을 둘 이하로 제한한 경우다.

뿌리에서 왼쪽과 오른쪽으로 갈라지는 나무가 무한하면, 두 갈래 가운데 아래 마디가 무한히 많은 쪽이 적어도 하나 있다. 그쪽으로 내려가기를 되풀이하면 끝없는 가지가 나오지만, 어느 쪽이 무한한지를 정하는 계산 절차는 일반적으로 없다. [역수학](reverse-mathematics.md)은 이 진술을 공리로 더한 체계를 써서, 해석학의 정리 가운데 어느 것의 증명에 이런 비구성적 선택이 필요한지 가른다.

# 직관

$0$ 과 $1$ 로 된 유한 수열을 마디로 삼고, 어느 마디의 끝에서 몇 항을 지워 얻은 수열도 다시 마디가 되도록 모은 것을 이진 나무라 한다. 마디가 무한히 많은 나무를 받았다고 하자. 무한히 긴 가지를 하나 찾는다.

뿌리에서 시작해 한 칸씩 내려간다. 지금 마디 아래에 마디가 무한히 많다고 하자. 두 자식 아래가 모두 유한하면, 지금 마디 아래의 마디 수는 지금 마디 하나에 두 자식 아래의 마디 수를 더한 값이라 유한해지고 가정과 어긋난다. 그래서 두 자식 가운데 적어도 하나는 그 아래에 마디가 무한히 많다. 그 자식도 같은 조건을 만족하므로 같은 선택을 되풀이할 수 있고, 되풀이하면 가지가 나온다.

매 칸의 물음 "왼쪽 자식 아래가 무한한가" 는 "모든 자연수 $n$ 에 대해, 왼쪽 자식을 앞부분으로 갖는 길이 $n$ 이상의 마디가 있는가" 와 같다. 이것은 $n$ 마다 하나씩 무한히 많은 물음이라 유한 번의 계산으로 답이 나오지 않는다. 실제로 마디를 판정하는 절차가 있는 무한 이진 나무 가운데 계산 가능한 가지가 하나도 없는 것이 있다. 두 서로소 집합 $A,B\subseteq\mathbb N$ 에 대해, $A$ 의 원소에서 $1$ 을, $B$ 의 원소에서 $0$ 을 내는 함수 $f\colon\mathbb N\to\lbrace 0,1\rbrace$ 를 두 집합을 가르는 함수라 한다. 계산 가능한 가르는 함수가 없는 두 재귀적 열거 가능 집합(recursively enumerable set)을 재귀적으로 분리 불가능(recursively inseparable)하다고 한다. 그런 두 집합을 가르는 함수 전체를 가지로 갖는 계산 가능한 나무가 그 예다. 길이 $n$ 인 $\sigma$ 는, $n$ 단계 안에 $A$ 에 열거된 $a\lt n$ 에서 $\sigma(a)=1$ 이고 $B$ 에 열거된 $a\lt n$ 에서 $\sigma(a)=0$ 일 때 나무에 든다. 이런 두 집합은 [정지 문제](halting-problem.md)와 같은 대각선 논법으로 만든다.

# 정의

$2^{\lt\mathbb N}$ 을 $0,1$ 로 된 유한 수열 전체라 하자. 길이가 $k$ 인 수열을 $\langle a_0,\dots,a_{k-1}\rangle$ 로 적는다. $\tau$ 가 $\sigma$ 의 앞부분(initial segment)이라는 것은, $\tau$ 의 길이 $m$ 이 $\sigma$ 의 길이 이하이고 $m$ 보다 작은 모든 $i$ 에서 $\tau(i)=\sigma(i)$ 라는 뜻이다. $T\subseteq2^{\lt\mathbb N}$ 이 **이진 나무(binary tree)** 라는 것은 $\sigma\in T$ 이고 $\tau$ 가 $\sigma$ 의 앞부분이면 $\tau\in T$ 라는 뜻이다. $1$ 이 두 번 연달아 나오지 않는 유한 수열 전체는 무한 이진 나무다. 길이가 $3$ 이하인 수열 전체는 유한 이진 나무다. $\lbrace\langle 1\rangle\rbrace$ 는 앞부분인 빈 수열을 포함하지 않아 이진 나무가 아니다.

$f\colon\mathbb N\to\lbrace 0,1\rbrace$ 가 $T$ 의 **가지(path)** 라는 것은 모든 $n$ 에서 $\langle f(0),\dots,f(n-1)\rangle\in T$ 라는 뜻이다. $1$ 이 연달아 나오지 않는 나무에서 $0,0,0,\dots$ 와 $0,1,0,1,\dots$ 는 가지이고 $1,1,0,0,\dots$ 는 가지가 아니다.

약한 König 보조정리는 다음 진술이다.

> 무한한 이진 나무는 가지를 갖는다.

$\mathrm{RCA}\_0$(recursive comprehension axiom)는 계산 가능한 집합의 존재와 $\Sigma^0_1$ 귀납법을 허용하는 [2차 산술](second-order-arithmetic.md)의 기본 체계이고, $\mathrm{WKL}\_0$(weak König's lemma)는 여기에 약한 König 보조정리를 공리로 더한 체계다. $\mathrm{ACA}\_0$(arithmetical comprehension axiom)는 $\mathrm{RCA}\_0$ 에 산술적으로 정의되는 집합의 존재를 더한 체계다.

원래의 König 보조정리(König's lemma)는 각 마디의 자식이 유한 개이기만 하면 같은 결론을 준다. "약한" 은 자식 수를 둘 이하로 제한해 진술이 약해졌다는 뜻이다. $\mathrm{RCA}\_0$ 위에서 원래의 König 보조정리는 $\mathrm{ACA}\_0$ 와 동치이고(Simpson 의 책 III.7 절)[^1], 약한 König 보조정리는 그보다 약하다.

# 성질

## 동치인 정리

$\mathrm{RCA}\_0$ 위에서 다음이 모두 약한 König 보조정리와 동치다.[^1]

- $\lbrack 0,1\rbrack$ 의 [Heine–Borel 정리](heine-borel.md)의 콤팩트성.
- $\lbrack 0,1\rbrack$ 위 [연속함수](continuity.md)가 최댓값을 갖는다.
- 가산 언어의 [1차 논리](first-order-logic.md)에 대한 Gödel 완전성 정리(completeness theorem).
- $\lbrack 0,1\rbrack^n$ 에서의 [Brouwer 고정점 정리](brouwer-fixed-point.md).
- 가산 가환환이 [소 아이디얼](prime-ideals.md)을 갖는다. 극대 아이디얼(maximal ideal)의 존재는 $\mathrm{ACA}\_0$ 와 동치다(Simpson 의 책 III.5 절).

목록의 정리마다, 결론이 존재한다고 말하는 대상(유한 부분 덮개, 최댓값을 내는 점, 모형, 고정점, 소 아이디얼)을 계산 절차로 찾을 수 없는 경우가 있다.

## 저차 기저 정리

저차 기저 정리(low basis theorem). 마디인지 아닌지를 판정하는 계산 절차가 있는 무한 이진 나무는, [Turing 차수](turing-degrees.md) 문서의 Turing 도약(Turing jump)이 정지 문제와 Turing 동치인 가지 $f$ 를 갖는다. 이런 $f$ 를 차수가 낮다(low)고 한다.[^2]

나무들을 차례로 처리하며 열 $X\_0\le_T X\_1\le_T\cdots$ 을 만든다. $X\_0=\varnothing$ 에서 시작해, 어떤 $X\_k$ 로 계산되는 무한 이진 나무 모두가 어느 단계에서 한 번씩 차례가 오게 순서를 정한다. 단계 $n$ 의 나무는 $X\_n$ 으로 계산되므로, 저차 기저 정리를 $X\_n$ 에 상대화하면 $X\_n$ 에 대해 낮은 가지 $f$ 가 나온다. 그 $f$ 로 $X\_{n+1}=X\_n\oplus f$ 를 둔다. 차수가 낮은 집합에 상대적으로 차수가 낮은 집합은 다시 차수가 낮으므로 모든 $X\_n$ 이 낮다. 이 열의 어느 항으로 계산되는 집합 전체는 그 안의 무한 나무마다 가지를 담으므로 $\mathrm{WKL}\_0$ 의 ω-모형(ω-model), 곧 수의 부분이 표준 자연수 $\mathbb N$ 인 모형이 된다. 정지 문제는 차수가 낮지 않아 이 모형에 들지 않고, $\mathrm{ACA}\_0$ 의 ω-모형은 산술적 집합을 모두 담으므로 이 모형은 $\mathrm{ACA}\_0$ 의 모형이 아니다. 그래서 $\mathrm{WKL}\_0$ 은 $\mathrm{ACA}\_0$ 를 증명하지 못한다.

## 보존성

체계 $S$ 에서 증명되는 꼴 $\Gamma$ 의 문장이 모두 체계 $T$ 에서도 증명되면, $S$ 는 $T$ 에 대해 $\Gamma$ 보존적(conservative)이라 한다. $\Pi^0_2$ 문장은 유계 한정사만 쓴 식 $\theta(x,y)$ 로 $\forall x\thinspace\exists y\thinspace\theta(x,y)$ 라 쓰는 문장이다. $\Pi^1_1$ 문장은 집합 변수에 대한 전칭 한정사 뒤에 산술 문장이 오는 꼴이다.

$\mathrm{WKL}\_0$ 은 $\mathrm{RCA}\_0$ 에 대해 $\Pi^1_1$ 보존적이고, 원시재귀 산술(primitive recursive arithmetic, PRA), 곧 원시재귀 함수의 정의식과 양화사 없는 식의 귀납법만 쓰는 1차 산술 $\mathrm{PRA}$ 에 대해 $\Pi^0_2$ 보존적이다.[^3]

$\Pi^1_1$ 보존성은 Harrington 이 강제법(forcing)으로 증명했다. $\mathrm{PRA}$ 에 대한 $\Pi^0_2$ 보존성은 Friedman 의 결과이고, Sieg 가 다른 증명을 냈다.[^3]

# 활용

- Hilbert 프로그램(Hilbert's program)의 부분 실현. Tait 는 Hilbert 의 유한주의(finitism)를 원시재귀 산술 $\mathrm{PRA}$ 로 형식화할 수 있다고 주장했고, Simpson 은 이 동일시를 받아들인다. 고전 해석학의 상당 부분이 $\mathrm{WKL}\_0$ 에서 전개되고, $\mathrm{WKL}\_0$ 에서 증명된 $\Pi^0_2$ 문장은 보존성에 따라 $\mathrm{PRA}$ 에서도 증명된다. 그래서 그 범위에서 [형식주의와 Hilbert 프로그램](formalism-hilbert-program.md)이 요구한 유한적 정당화가 얻어지고, Simpson 은 이를 Hilbert 프로그램의 부분 실현(partial realization)이라 불렀다.[^3]
- 비구성성의 단계. 어떤 정리가 $\mathrm{WKL}\_0$ 과 동치이면 그 증명에는 계산 가능한 가지가 없는 나무에서 가지를 고르는 단계가 필요하다. $\mathrm{ACA}\_0$ 과 동치인 정리의 증명에는 정지 문제를 계산할 수 있는 집합이 필요하다.
- 계산가능성의 기저 문제(basis problem). 비어 있지 않은 [Π⁰₁ 부류](pi01-classes.md)마다 원소를 하나씩 담는 차수의 모임을 기저(basis)라 한다. Jockusch 와 Soare 는 비어 있지 않은 Π⁰₁ 부류가 $\mathbf 0'$ 보다 낮은 차수의 원소를 갖는다는 Kreisel–Shoenfield 기저 정리(Kreisel–Shoenfield basis theorem)를 강화해, 도약이 $\mathbf 0'$ 과 같은 원소가 늘 있다는 것을 보였다.[^2]

[^1]: S. G. Simpson, *Subsystems of Second Order Arithmetic*, 2판, Cambridge University Press (2009), ISBN 978-0-521-88439-6, III.5 절, III.7 절, IV.1–IV.3 절, IV.6–IV.7 절.

[^2]: C. G. Jockusch, R. I. Soare, *Π⁰₁ classes and degrees of theories*, Trans. Amer. Math. Soc. **173** (1972), 33–56, doi:10.2307/1996261, 정리 2.1.

[^3]: S. G. Simpson, *Partial realizations of Hilbert's program*, J. Symbolic Logic **53** (1988), 349–363, DOI 10.2307/2274508.

# 연관 문서

## 선수지식

- [König 보조정리](konig-lemma.md)
- [역수학](reverse-mathematics.md)

## 더 알아보기

- [Π⁰₁ 부류](pi01-classes.md)

#logic #computation #foundations
