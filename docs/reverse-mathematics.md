# 역수학

# 개요

**역수학(reverse mathematics)** 은 수학의 정리를 증명하는 데 어떤 공리가 필요한지 정하는 연구다. [실수](real-numbers.md)의 유계 수열이 수렴하는 부분열을 갖는다는 정리를 증명하려면, 구간을 반씩 자르며 수열의 항이 무한히 많은 쪽을 고를 때마다 무한에 대한 물음에 답해야 한다. 역수학은 [2차 산술](second-order-arithmetic.md)의 약한 체계 위에서 정리로부터 공리가 증명되는지를 보아, 이 정리가 산술적 내포 공리(arithmetical comprehension axiom)와 동치임을 보인다.

# 직관

실수의 유계 수열이 수렴하는 부분열을 갖는다는 [Bolzano–Weierstrass 정리](bolzano-weierstrass.md)를 증명하려면 무엇이 있어야 하는지 묻는다. 수열 $\langle x_n\rangle$ 이 $\lbrack 0,1\rbrack$ 에 있을 때 구간을 반으로 자르고, $x_n$ 이 그 반쪽에 드는 첨자 $n$ 이 무한히 많은 쪽을 고르기를 되풀이하면 구간이 한 점으로 줄고 그 점이 부분열의 극한이다. 매 단계에서 판정하는 것은 "이 반쪽 구간에 $x_n$ 이 들어가는 $n$ 이 무한히 많은가" 이고, 이 물음에는 $\forall N \exists n \gt N$ 꼴의 한정사(quantifier, 양화사)가 들어 있다. 이런 한정사가 들어 있는 논리식이 정의하는 집합이 존재한다고 인정해야 구간의 열을 만들 수 있고, 그 존재를 공리로 내놓은 것이 산술적 내포 공리다.

거꾸로 정의 절의 약한 체계 $\mathrm{RCA}\_0$ 위에서 Bolzano–Weierstrass 를 가정하고, 단사 함수 $f$ 를 하나 잡아 $2^{-f(n)}$ 의 부분합들을 수열로 놓는다. 이 증가 수열은 유계이므로 정리로 극한 $c$ 를 얻는다. 앞 $k$ 항의 합을 $c_k$ 라 하고 $c-c_k\lt 2^{-m}$ 인 $k$ 를 찾았다고 하자. $k$ 번째 뒤에 $f(n)=m$ 인 $n$ 이 있다면 $c-c_k\ge 2^{-m}$ 이어야 하므로, $m$ 이 $f$ 의 치역에 있는 것은 $m$ 이 $f(0),\dots,f(k-1)$ 가운데 하나인 것과 같다. 이 판정은 $c$ 만 있으면 계산 가능하므로 $\Delta^0_1$ 내포로 치역이 존재한다. 극한의 2진 전개를 그대로 읽는 방법은 쓸 수 없다. 치역이 $\lbrace 1,2,3,\dots\rbrace$ 이면 극한 $1$ 이 $0.111\dots_2$ 로도 $1.000\dots_2$ 로도 쓰이기 때문이다. 단사 함수의 치역이 늘 존재하면 $\Sigma^0_1$ 논리식이 정의하는 집합이 모두 존재하고, 이 과정을 한정사 하나씩 되풀이하면 모든 산술적 논리식이 정의하는 집합이 존재한다. 그러므로 정리로부터 산술적 내포가 증명된다. 공리에서 정리로 가는 평소 방향의 반대쪽, 곧 정리에서 공리로 가는 증명을 함께 보므로 이 연구를 역수학이라 한다.

# 정의

## 2차 산술

2차 산술의 언어는 자연수를 가리키는 수 변수와 자연수 집합을 가리키는 집합 변수를 함께 갖는다. 항은 $0$, $1$, $+$, $\cdot$ 로 만들고, 원자식은 $s=t$, $s \lt t$, $s \in X$ 다.

논리식 $\varphi$ 의 모든 한정사가 수 변수에만 걸리면 $\varphi$ 를 **산술적(arithmetical)** 이라 한다. " $n$ 은 짝수다" 를 적은 $\exists m\thinspace(n=m+m)$ 은 산술적이고, 직관 절의 " $x_n$ 이 반쪽 구간에 들어가는 $n$ 이 무한히 많다" 도 $\forall N\exists n\gt N$ 꼴의 산술적 논리식이다. $\forall m\lt t$, $\exists m\lt t$ 처럼 범위가 항 $t$ 로 묶인 한정사를 유계 한정사(bounded quantifier)라 한다. 유계 한정사만 있는 논리식 앞에 수 변수의 존재 한정사 하나를 붙인 꼴을 $\Sigma^0_1$, 전칭 한정사 하나를 붙인 꼴을 $\Pi^0_1$ 이라 한다. $\Sigma^0_1$ 논리식 하나와 $\Pi^0_1$ 논리식 하나가 같은 집합을 정의하면 그 집합을 $\Delta^0_1$ 이라 한다. 이 분류는 [산술적 계층](arithmetical-hierarchy.md)의 첫 단계다.

집합 매개변수가 없는 $\Delta^0_1$ 논리식이 표준 자연수에서 정의하는 집합은 계산 가능한 집합이다. 매개변수 $Y$ 가 있으면 $Y$ 에 대해 상대적으로 계산 가능한 집합이다. 집합 변수에 걸린 존재 한정사 하나로 시작하고 나머지가 산술적인 논리식은 $\Sigma^1_1$, 전칭 한정사 하나로 시작하면 $\Pi^1_1$ 이다.

**내포 도식(comprehension scheme)** 은 $X$ 가 자유변수로 나타나지 않는 논리식 $\varphi(n)$ 마다 그 논리식이 정의하는 집합이 존재한다고 주장한다.

$$
\exists X \thinspace \forall n \thinspace \bigl(n \in X \leftrightarrow \varphi(n)\bigr)
$$

$\varphi$ 를 어떤 모임으로 제한하는가가 체계를 가른다. 전체 2차 산술 $\mathrm{Z}\_2$ 는 제한을 두지 않는다. $\varphi(n)$ 이 $\exists m\thinspace(n=m+m)$ 이면 이 사례는 짝수 집합의 존재를 주장한다. 이 논리식은 $m\le n$ 인 $m$ 만 보아도 되므로 유계 한정사 논리식 $\exists m\le n\thinspace(n=m+m)$ 과 같고, 따라서 $\Delta^0_1$ 이므로 아래 표의 모든 체계에서 성립한다. 직관 절의 무한히 많은 $n$ 에 관한 논리식의 사례는 산술적 내포부터 성립한다.

## 다섯 체계

| 체계 | 공리 | 이름의 뜻 |
| --- | --- | --- |
| $\mathrm{RCA}\_0$ | $\Delta^0_1$ 내포와 $\Sigma^0_1$ 귀납 | 재귀적 내포(recursive comprehension) |
| $\mathrm{WKL}\_0$ | $\mathrm{RCA}\_0$ 의 공리와 [약한 König 보조정리](weak-konig-lemma.md) | 약한 König(weak König) |
| $\mathrm{ACA}\_0$ | 산술적 논리식 | 산술적 내포(arithmetical comprehension) |
| $\mathrm{ATR}\_0$ | 산술적 내포의 초한 반복 | 산술적 초한 재귀(arithmetical transfinite recursion) |
| $\Pi^1_1\text{-}\mathrm{CA}\_0$ | $\Pi^1_1$ 논리식 | $\Pi^1_1$ 내포 |

아래 첨자 $0$ 은 귀납을 제한했다는 표시다. $\mathrm{RCA}\_0$ 과 $\mathrm{WKL}\_0$ 은 귀납을 $\Sigma^0_1$ 논리식으로 제한하고, $\mathrm{ACA}\_0$ 은 " $0$ 을 포함하고 $n$ 을 포함하면 $n+1$ 을 포함하는 집합은 모든 자연수를 포함한다" 는 집합 귀납 공리 하나만 둔다.[^1]

유한 $0\text{-}1$ 열의 집합 $T$ 가 원소의 앞부분을 모두 포함하면 $T$ 를 나무라 한다. 약한 König 보조정리는 원소가 무한히 많은 나무에 모든 앞부분이 $T$ 에 드는 무한 $0\text{-}1$ 열(무한 경로)이 있다는 진술이다.

기저 체계는 $\mathrm{RCA}\_0$ 다. 이 체계 안에서 실수는 모든 $k\lt i$ 에 대해 $\vert q_k-q_i\vert\le 2^{-k}$ 를 만족하는 유리수열 $\langle q_k\rangle$ 로, [연속함수](continuity.md)는 유리 근방 사이의 대응 부호로 표현한다.

# 성질

## 기저 체계에서 증명되는 정리

$\mathrm{RCA}\_0$ 에서 [중간값 정리](intermediate-value-theorem.md), 가산체의 [대수적 폐포](algebraic-closure.md)의 존재, 완비 가분 거리공간의 [Baire 범주 정리](baire-category.md)가 증명된다.

중간값 정리의 증명은 [이분법](bisection-method.md)이지만 Bolzano–Weierstrass 와 달리 무한히 많은 항에 대한 물음이 필요 없다. 고전 논리의 배중률로 두 경우를 나눈다. 어느 2진 유리수 중점 $q$ 에서 $f(q)=0$ 이면 $q$ 가 답이다. 그런 중점이 없으면, 각 중점에서 $f$ 의 유리수 근사를 $0$ 과 떨어질 때까지 정밀하게 계산해 부호를 정할 수 있고, 이 탐색은 반드시 끝나므로 구간의 열을 $\Delta^0_1$ 내포로 만들 수 있다.

## 동치 정리

$\mathrm{RCA}\_0$ 위에서 다음이 서로 동치다.[^1]

- 약한 König 보조정리
- 닫힌 유계 구간의 [Heine–Borel 콤팩트성](heine-borel.md)
- $\lbrack 0,1\rbrack$ 위 연속함수가 최댓값을 갖는다
- $\lbrack 0,1\rbrack$ 위 연속함수가 [균등연속](uniform-continuity.md)이다
- 가산 언어의 [1차 논리](first-order-logic.md)에 대한 Gödel 완전성 정리(completeness theorem)
- 단위원 $1\ne 0$ 을 갖는 가산 가환환이 [소 아이디얼](prime-ideals.md)을 갖는다

$\mathrm{RCA}\_0$ 위에서 다음도 서로 동치다.[^1]

- 산술적 내포
- 유계 단조 실수열이 수렴한다
- Bolzano–Weierstrass 정리
- 가산 벡터공간이 기저를 갖는다
- 각 꼭짓점의 자식이 유한 개인 무한 나무가 무한 경로를 갖는다는 [König 보조정리](konig-lemma.md)

$\mathrm{ATR}\_0$ 은 가산 정렬순서 둘이 항상 비교 가능하다는 진술과 동치다. $\Pi^1_1\text{-}\mathrm{CA}\_0$ 은 가산 Abel 군이 나눌 수 있는 부분과 축소된 부분으로 쪼개진다는 진술과 동치다.[^1]

## 역방향 증명

동치 증명은 두 방향이다. 순방향은 통상의 증명이고, 역방향 증명(reversal)이 역수학의 이름이 가리키는 쪽이다.

역방향 증명의 표준 수법은 계산 불가능한 집합을 정리의 대상으로 부호화하는 것이다. 산술적 내포를 증명할 때는 단사 함수의 치역을 쓴다. 약한 König 보조정리를 증명할 때는 치역이 서로소인 두 단사 함수 $f$, $g$ 를 잡고, $f$ 의 치역을 포함하고 $g$ 의 치역과 만나지 않는 집합이 존재함을 보인다. 정리가 주는 대상에서 그 집합을 읽어 내면 내포 공리가 증명된다.

## 모형과 독립성

수 변수의 범위를 표준 자연수로, 집합 변수의 범위를 계산 가능한 집합 전체로 잡으면 $\mathrm{RCA}\_0$ 의 모형이 된다. [정지 문제](halting-problem.md)의 답이 예인 프로그램 번호의 집합은 $\Sigma^0_1$ 논리식으로 정의되지만 계산 가능하지 않으므로, 이 모형에서 산술적 내포가 성립하지 않는다.

무한 경로가 모두 계산 불가능한 계산 가능 무한 나무가 있으므로, 계산 가능 집합만으로는 $\mathrm{WKL}\_0$ 의 모형이 되지 않는다. Jockusch 와 Soare 의 저차 기저 정리(low basis theorem)는 계산 가능한 무한 나무에 정지 집합보다 정보가 적은 경로가 있음을 보이고, 이런 집합만 모으면 $\mathrm{WKL}\_0$ 의 모형이 된다. 이 모형에는 정지 집합이 없으므로 $\mathrm{ACA}\_0$ 의 모형이 아니다. 판정에는 [Turing 차수](turing-degrees.md)를 쓴다.

# 활용

- 정리의 증명 강도에 순서를 준다. 어느 정리가 $\mathrm{WKL}\_0$ 에서 증명되는지 $\mathrm{ACA}\_0$ 이 필요한지를 보면 그 정리의 증명이 비구성적 단계를 얼마나 강하게 쓰는지 알 수 있다.
- 계산 내용을 정한다. $\mathrm{RCA}\_0$ 에서 증명되는 $\forall X\exists Y\thinspace\varphi$ 꼴의 정리는 계산 가능한 $X$ 마다 계산 가능한 $Y$ 를 준다. 계산 가능한 집합 전체가 $\mathrm{RCA}\_0$ 의 모형이기 때문이다. $\mathrm{RCA}\_0$ 은 고전 논리를 쓰므로 [직관주의](intuitionism.md)의 증명과는 다르다.
- Hilbert 프로그램의 부분적 수행을 뒷받침한다. $\mathrm{WKL}\_0$ 은 원시재귀 산술(primitive recursive arithmetic, PRA)에 대해 $\Pi^0_2$ 문장에 관하여 보존적이라는 Friedman 의 결과가 있다.[^2] 그래서 이 체계에서 증명되는 $\Pi^0_2$ 진술은 유한적 방법으로도 증명되고, [형식주의와 Hilbert 프로그램](formalism-hilbert-program.md)의 유한적 관점을 이 결과가 뒷받침한다.
- [Ramsey 이론](ramsey-theory.md)이 큰 다섯 체계 어디에도 놓이지 않는 사례를 준다. 쌍에 대한 2색 무한 Ramsey 정리 $\mathrm{RT}^2_2$ 는 $\mathrm{WKL}\_0$ 에서 증명되지 않고(C. Jockusch, 1972, DOI 10.2307/2272972), $\mathrm{ACA}\_0$ 을 함의하지 않고(D. Seetapun, T. Slaman, 1995, DOI 10.1305/ndjfl/1040136917), $\mathrm{WKL}\_0$ 도 함의하지 않는다(Lu Liu, J. Symbolic Logic 77 (2012), arXiv:1602.03784). 반면 세 원소 이상의 부분집합에 대한 Ramsey 정리는 $\mathrm{ACA}\_0$ 과 동치다.[^3]

[^1]: Stephen G. Simpson, *Subsystems of Second Order Arithmetic*, 2nd ed., Perspectives in Logic, Cambridge University Press (2009), ISBN 978-0-521-88439-6. 아래 첨자의 뜻은 Cambridge 발췌본 https://assets.cambridge.org/97805218/84396/excerpt/9780521884396_excerpt.pdf 에 있다.

[^2]: S. G. Simpson, "Partial realizations of Hilbert's program", J. Symbolic Logic 53 (1988), 349–363, DOI 10.2307/2274508.

[^3]: Reverse Mathematics, Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/reverse-mathematics/

# 연관 문서

## 선수지식

- [계산 가능성](computability.md)
- [2차 산술](second-order-arithmetic.md)

## 더 알아보기

- [약한 König 보조정리](weak-konig-lemma.md)

#logic #foundations #computation
