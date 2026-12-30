# 2차 산술

# 개요

**2차 산술(second-order arithmetic)** 은 자연수를 가리키는 변수와 자연수 집합을 가리키는 변수를 함께 쓰는 두 종류(two-sorted) [1차 이론](first-order-logic.md)이다. 집합 변수가 있어 "2차" 라 부르지만, 논리 규칙은 1차 논리 그대로 쓴다. 자연수만 가리키는 변수로는 "유계 증가 수열은 수렴한다" 를 적을 수 없다. 수렴은 [실수](real-numbers.md) 하나의 존재를 주장하는데 실수는 자연수가 아니다. 2차 산술은 실수를 자연수 집합으로 바꿔 써서 해석학의 정리를 집합의 존재에 대한 문장으로 진술한다.

# 직관

[Peano 공리](peano-axioms.md)의 1차 언어로는 유계 증가 수열의 수렴을 말할 수 없다. 수열은 자연수에서 유리수로 가는 함수이고 그 수렴은 실수 하나의 존재를 주장하는데, 자연수만 가리키는 변수로는 실수를 가리킬 방법이 없다. 실수를 자연수 집합으로 바꿔 쓴다. 유리수를 $q_0,q_1,q_2,\dots$ 로 줄 세운다. 실수 $x$ 는 모든 $m\lt n$ 에서 $\vert q_{f(m)}-q_{f(n)}\vert\lt 2^{-m}$ 인 유리수열 $q_{f(0)},q_{f(1)},\dots$ 로 나타내고, 이 수열은 순서쌍 $(k,f(k))$ 를 자연수 하나로 부호화한 집합으로 적는다[^1]. [연속함수](continuity.md)도 유리수 구간의 쌍이 이루는 집합으로 나타낸다. 그러면 "유계 증가 수열이 수렴한다" 는 "유계 증가 수열을 나타내는 모든 집합에 대해 그 극한을 나타내는 집합이 존재한다" 가 된다.

그다음에 정할 것은 어떤 집합의 존재를 공리로 인정하느냐다. 논리식 $\varphi(n)$ 마다 $\lbrace n:\varphi(n)\rbrace$ 이 있다고 하면 강한 체계가 되고, $\varphi$ 를 [계산 가능](computability.md)한 것으로 제한하면 약한 체계가 된다. 같은 정리가 어떤 제한 아래에서 증명되는지가 그 정리의 세기다.

# 정의

## 언어

$L_2$ 는 수 변수(number variable) $m,n,\dots$ 와 집합 변수(set variable) $X,Y,\dots$ 를 가지며, 기호는 $0$ , $1$ , $+$ , $\cdot$ , $=$ , $\lt$ , $\in$ 이다. 항(term)은 수 항뿐이고 집합 변수는 항을 만들지 않는다. 원자 논리식(atomic formula)은 $s=t$ , $s\lt t$ , $s\in X$ 다.

집합 변수의 한정사(quantifier)가 없는 논리식이 **산술적 논리식(arithmetical formula)** 이다. 집합 한정사를 모두 앞으로 모으고 그 뒤가 산술적 논리식인 꼴로 쓸 때, 집합 한정사의 덩어리가 $k$ 개 번갈아 나오고 첫 덩어리가 존재 한정사이면 $\Sigma^1_k$, 전칭 한정사이면 $\Pi^1_k$ 다[^1]. 이 계층이 [해석적 계층](analytical-hierarchy.md)과 같다. " $n$ 은 짝수다" 를 적은 $\exists m\thinspace(n=m+m)$ 은 산술적이고, $\exists X\thinspace\forall k\thinspace(k\in X\leftrightarrow k\lt n)$ 은 $\Sigma^1_1$ 이다.

수 항 $t$ 에 대해 $\forall m\lt t$, $\exists m\lt t$ 꼴의 한정사를 유계 한정사(bounded quantifier)라 한다. 유계 한정사만 있는 논리식 앞에 수 한정사의 덩어리를 $k$ 개 번갈아 붙이되 첫 덩어리가 존재 한정사이면 $\Sigma^0_k$, 전칭 한정사이면 $\Pi^0_k$ 다. $\Sigma^0_1$ 꼴과 $\Pi^0_1$ 꼴로 모두 정의되는 집합은 계산 가능한 집합이다.

## 내포 공리꼴

논리식 $\varphi(n)$ 에 대해

$$
\exists X\thickspace\forall n\thinspace(n\in X\leftrightarrow\varphi(n))
$$

을 $\varphi$ 의 **내포 공리(comprehension axiom)** 라 한다. $\varphi$ 에 $X$ 가 자유롭게 나타나지 않아야 한다. 논리식 부류 $\Gamma$ 의 모든 논리식에 대한 내포 공리를 $\Gamma$ 내포라 한다.

$\Delta^0_1$ 내포는 구문으로 정해지는 부류가 아니라 조건이 붙은 공리다. $\Sigma^0_1$ 논리식 $\varphi(n)$ 과 $\Pi^0_1$ 논리식 $\psi(n)$ 의 쌍마다 다음을 공리로 둔다[^1].

$$
\forall n\thinspace(\varphi(n)\leftrightarrow\psi(n))\to\exists X\thickspace\forall n\thinspace(n\in X\leftrightarrow\varphi(n))
$$

짝수의 경우 $\varphi(n)$ 을 $\exists m\thinspace(n=m+m)$, $\psi(n)$ 을 $\forall m\thinspace(n\ne m+m+1)$ 로 둔다. 두 식이 동치이므로 이 공리로 짝수 집합이 존재한다.

**완전 2차 산술(full second-order arithmetic)** $Z_2$ 는 귀납법을 뺀 Peano 공리, 집합 하나에 대한 귀납 공리, 모든 $L_2$ 논리식의 내포를 모은 체계다.

## 부분체계

역수학에서 자주 쓰는 다섯 체계(Big Five)는 다음과 같고, [역수학](reverse-mathematics.md)은 이 체계들로 정리의 세기를 잰다. 이름의 약어는 재귀적 내포 공리(recursive comprehension axiom, RCA), 약한 König 보조정리(weak König's lemma, WKL), 산술적 내포 공리(arithmetical comprehension axiom, ACA), 산술적 초한 재귀(arithmetical transfinite recursion, ATR), 내포 공리(comprehension axiom, CA)에서 왔다.

| 체계 | 기본 공리 위에 더하는 것 |
| --- | --- |
| $\mathrm{RCA}\_0$ | $\Delta^0_1$ 내포와 $\Sigma^0_1$ 귀납법 |
| $\mathrm{WKL}\_0$ | $\mathrm{RCA}\_0$ 에 [약한 König 보조정리](weak-konig-lemma.md)를 더한 것 |
| $\mathrm{ACA}\_0$ | 산술적 논리식의 내포 |
| $\mathrm{ATR}\_0$ | $\mathrm{ACA}\_0$ 에 더해, 산술적 정의를 임의의 가산 정렬순서(well-ordering)를 따라 초한 재귀(transfinite recursion)로 반복한 결과가 존재한다는 공리 |
| $\Pi^1_1\text{-}\mathrm{CA}\_0$ | $\Pi^1_1$ 논리식의 내포 |

아래 첨자 $0$ 은 귀납법을 제한했다는 표시다. 이 체계들은 귀납법 공리꼴 대신 집합 하나에 대한 귀납 공리만 둔다. 그래서 귀납법은 그 체계에서 존재가 보장되는 집합을 정의하는 논리식에만 쓸 수 있다. $\mathrm{RCA}\_0$ 은 여기에 $\Sigma^0_1$ 귀납법을 따로 더한다[^1].

# 성질

## ω 모형

$L_2$ 의 모형은 수 부분과 집합 부분의 쌍이다. 수 부분이 표준 자연수 $\mathbb N$ 인 모형을 $\omega$ 모형($\omega$-model)이라 하고, 이때 모형은 집합족 $\mathcal S\subseteq\mathcal P(\mathbb N)$ 하나로 정해진다.

계산 가능한 집합 전체는 $\mathrm{RCA}\_0$ 의 $\omega$ 모형이고, 산술적 집합 전체는 $\mathrm{ACA}\_0$ 의 $\omega$ 모형이다. [초산술적 계층](hyperarithmetical-hierarchy.md)의 집합 전체는 $\mathrm{ATR}\_0$ 의 $\omega$ 모형이 아니지만, $\mathrm{ATR}\_0$ 의 모든 $\omega$ 모형의 교집합이다. 그래서 $\mathrm{ATR}\_0$ 에는 가장 작은 $\omega$ 모형이 없다[^1]. 어떤 정리가 $\mathrm{RCA}\_0$ 에서 증명되지 않음을 보이는 표준 수법은 그 정리가 거짓인 $\omega$ 모형을 만드는 것이다.

## 보존성

체계 $T$ 에서 증명되는 문장 부류 $\Gamma$ 의 문장이 모두 체계 $S$ 에서도 증명되면, $T$ 가 $S$ 에 대해 $\Gamma$ 보존적(conservative)이라 한다. 귀납법을 $\Sigma^0_1$ 논리식으로 제한한 1차 Peano 산술을 $\mathrm{I}\Sigma^0_1$ 이라 한다. $\mathrm{RCA}\_0$ 과 $\mathrm{WKL}\_0$ 에서 증명되는 1차 문장은 모두 $\mathrm{I}\Sigma^0_1$ 에서도 증명된다. 또 $\mathrm{WKL}\_0$ 에서 증명되는 $\Pi^0_2$ 문장은 원시재귀 산술(primitive recursive arithmetic, PRA)에서도 증명된다. 그래서 그런 문장이 존재를 주장하는 수는 [원시 재귀 함수](recursive-functions.md)로 계산된다[^1].

## 계층과의 대응

$\mathrm{RCA}\_0$ 위에서 $\Sigma^0_1$ 내포만 더해도 모든 산술적 내포가 나온다. 그래서 $k\ge 1$ 인 $\Sigma^0_k$ 내포는 모두 $\mathrm{ACA}\_0$ 과 같은 세기다[^1]. 해석적 계층에서는 $\Pi^1_1$ 내포가 $\mathrm{ACA}\_0$ 보다 강한 체계를 준다.

# 활용

- 역수학은 정리를 $L_2$ 문장으로 옮기고 위 다섯 체계 가운데 어느 것과 $\mathrm{RCA}\_0$ 위에서 동치인지 찾는다. 유계 증가 수열의 수렴과 [Bolzano–Weierstrass 정리](bolzano-weierstrass.md)는 $\mathrm{ACA}\_0$ 와 동치이고, [Heine–Borel 정리](heine-borel.md)와 [Brouwer 고정점 정리](brouwer-fixed-point.md)는 $\mathrm{WKL}\_0$ 과 동치다[^1].
- $\mathrm{WKL}\_0$ 은 [콤팩트성](compactness.md)을 써서 증명하는 정리들과 동치인 경우가 많다. Heine–Borel 정리와 Brouwer 고정점 정리가 그 예다.
- $\Pi^1_1\text{-}\mathrm{CA}\_0$ 은 Cantor–Bendixson 정리(Cantor–Bendixson theorem)와 동치다. 가산 정렬순서 두 개 가운데 하나가 다른 하나에 순서를 보존하며 들어간다는 비교 정리는 $\mathrm{ATR}\_0$ 과 동치다[^1].

[^1]: S. G. Simpson, *Subsystems of Second Order Arithmetic*, 2판, Cambridge University Press (2009), ISBN 978-0-521-88439-6, 1장(https://sgslogic.net/t20/sosoa/chapter1.pdf). 보존성은 9장에 있다.

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)
- [Peano 공리](peano-axioms.md)

## 더 알아보기

- [해석적 계층](analytical-hierarchy.md)
- [역수학](reverse-mathematics.md)

#logic #foundations #computation
