# 소수

# 개요

**소수(prime number)** 는 곱셈으로 더 쪼갤 수 없는 $1$ 보다 큰 정수다. $60$ 은 $6\cdot 10$ 으로도 $4\cdot 15$ 로도 쪼갤 수 있지만, 어느 쪽에서 시작해 끝까지 쪼개도 $2\cdot 2\cdot 3\cdot 5$ 가 남는다. 소수는 끝까지 쪼갠 조각이고, $1$ 보다 큰 모든 정수가 소수의 곱으로 한 가지 방식으로만 쓰이므로 정수의 곱셈과 나눗셈을 소수의 지수로 계산한다.

# 직관

$60=6\cdot 10=2\cdot 3\cdot 2\cdot 5$ 이고 $60=4\cdot 15=2\cdot 2\cdot 3\cdot 5$ 다. 쪼개는 순서가 달라도 같은 조각이 나오는지 확인하려면, 한 분해에 나온 조각 $3$ 이 다른 분해의 조각 가운데 하나여야 한다. $3$ 이 $4\cdot 15$ 를 나누면 $4$ 나 $15$ 가운데 하나를 나눠야 하고, 실제로 $15$ 를 나눈다.

그래서 소수 $p$ 에는 두 조건이 걸려 있다.

- $p=ab$ 이면 $a$ 나 $b$ 가 $\pm 1$ 이다. 더 쪼갤 수 없다는 뜻이다.
- $p\mid ab$ 이면 $p\mid a$ 또는 $p\mid b$ 다. 곱을 나누면 인수 하나를 나눈다는 뜻이다.

분해가 존재하는 데는 첫 조건이, 분해가 하나뿐인 데는 둘째 조건이 쓰인다. 정수에서는 [유클리드 알고리즘](euclidean-algorithm.md)이 주는 Bézout 항등식(Bézout's identity)으로 두 조건이 같아진다.

두 조건이 갈라지는 수 체계가 있다. $a+b\sqrt{-5}$ 꼴의 수 전체 $\mathbb{Z}[\sqrt{-5}]$ 에서는 $6=2\cdot3=(1+\sqrt{-5})(1-\sqrt{-5})$ 의 네 인수가 모두 더 쪼개지지 않지만 서로 $\pm 1$ 배가 아니다. $2$ 는 $(1+\sqrt{-5})(1-\sqrt{-5})$ 를 나누면서 어느 인수도 나누지 않으므로 둘째 조건을 만족하지 않고, 유일분해가 깨진다.

이 환에서는 원소 대신 [아이디얼](ideals-quotient-rings.md)을 분해하면 유일분해가 성립한다. 위 두 분해는 같은 [소 아이디얼](prime-ideals.md)들을 다르게 묶은 것이고, Dedekind 가 이 관찰로 대수적 정수론을 세웠다.

# 정의

## 소수와 합성수

정수 $p \gt 1$ 의 양의 약수가 $1$ 과 $p$ 뿐이면 $p$ 는 소수다. $1$ 보다 크면서 소수가 아닌 정수를 **합성수(composite number)** 라 한다. $1$ 은 소수도 합성수도 아니다. $1$ 을 소수로 치면 $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3 = 1 \cdot 1 \cdot 2 \cdot 3$ 이 되어 분해가 하나가 아니게 된다.

$2, 3, 5, 7$ 이 소수이고 $6 = 2 \cdot 3$ 은 합성수다.

## 기약원과 소원

가환환에서 곱셈의 역원이 있는 원소를 가역원이라 한다. 가역원도 $0$ 도 아닌 원소 $p$ 가 직관 절의 첫 조건을 만족하면, 곧 $p=ab$ 에서 $a$ 나 $b$ 가 가역원이면 **기약원(irreducible element)** 이라 한다. 둘째 조건을 만족하면, 곧 $p\mid ab$ 에서 $p\mid a$ 나 $p\mid b$ 이면 **소원(prime element)** 이라 한다.

$\mathbb Z$ 의 가역원은 $\pm 1$ 이고, 기약원과 소원은 모두 $\pm p$ ($p$ 는 소수)다. $\mathbb Z[\sqrt{-5}]$ 에서 $2$ 는 기약원이지만 $2\mid(1+\sqrt{-5})(1-\sqrt{-5})$ 이고 $2\nmid 1\pm\sqrt{-5}$ 이므로 소원이 아니다.

## 지수

$1$ 보다 큰 정수 $n$ 의 소인수분해에서 소수 $p$ 가 나오는 횟수를 $v_p(n)$ 이라 한다. $60=2^2\cdot 3\cdot 5$ 이면 $v_2(60)=2$, $v_3(60)=v_5(60)=1$ 이고 다른 소수에서는 $0$ 이다. $v_p$ 를 $p$ 진 부치(p-adic valuation)라 한다.

# 성질

## 산술의 기본 정리

정리(산술의 기본 정리, fundamental theorem of arithmetic). $1$ 보다 큰 모든 정수는 소수들의 곱으로 표현되고, 그 표현은 인수의 순서를 제외하고 유일하다.

$$
n=\prod_p p^{v_p(n)},\qquad v_p(n)\in\mathbb{Z}\_{\ge0}
$$

유일성 덕분에 지수 $v_p(n)$ 이 $n$ 으로 정해진다. 증명은 아래 Euclid 보조정리와 유일성의 증명 절에 있다.

## 소수의 무한성

모든 소수를 $p_1, \ldots, p_k$ 로 유한하게 적을 수 있다고 하자.

$$
N=\prod_{i=1}^{k}p_i+1
$$

$N\gt 1$ 이므로 소인수를 갖지만 목록의 어느 소수로 나누어도 나머지가 $1$ 이다. 따라서 목록이 완전하다는 가정이 모순이다.[^1]

증명이 주는 것은 목록 밖의 소인수가 존재한다는 것이고 $N$ 자체가 소수라는 것이 아니다. $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$ 는 합성수다.

## Euclid 보조정리

정리(Euclid 보조정리, Euclid's lemma). 소수 $p$ 에 대해 다음이 성립한다.

$$
p\mid ab\Rightarrow p\mid a\ \text{ or }\ p\mid b
$$

$p$ 가 $a$ 를 나누지 않으면 $p$ 가 소수이므로 $\gcd(p,a)=1$ 이다. Bézout 항등식으로 $sp+ta=1$ 인 정수 $s,t$ 를 잡고 양변에 $b$ 를 곱하면

$$
b=spb+tab
$$

이고 두 항 모두 $p$ 로 나누어지므로 $p\mid b$ 다. Bézout 항등식은 유클리드 알고리즘에서 유도되므로 유일분해는 나머지 있는 나눗셈에서 증명된다. 나눗셈 알고리즘이 있는 환에서는 유일분해가 따라오고 없는 환에서는 깨질 수 있다.

## 유일성의 증명

존재는 강한 귀납법으로 나온다. 소수가 아니면 더 작은 두 인수로 쪼개고 각각에 귀납 가정을 적용한다.

유일성은 두 분해 $p_1 \cdots p_r = q_1 \cdots q_s$ 를 놓고 $p_1$ 이 우변을 나누므로 Euclid 보조정리를 반복 적용해 어떤 $q_j$ 를 나눈다는 것을 보인다. $q_j$ 가 소수이므로 $p_1 = q_j$ 이고, 양변에서 소거한 뒤 귀납한다.

## 지수 산술

유일분해 덕분에 약수 구조가 지수로 정리된다.

$$
\gcd(a,b)=\prod_p p^{\min(v_p(a),v_p(b))},\qquad
\mathrm{lcm}(a,b)=\prod_p p^{\max(v_p(a),v_p(b))}
$$

$\min + \max$ 가 합이므로 $\gcd(a,b) \cdot \mathrm{lcm}(a,b) = ab$ 다. 약수의 개수는 $\prod(v_p + 1)$ 이고, $a \mid b$ 인 것은 모든 $p$ 에 대해 $v_p(a) \le v_p(b)$ 인 것과 동치다. 나눔 관계가 지수 벡터의 [부분순서](partial-orders.md)로 번역되고, 이 [격자](order-lattices.md)에서 $\gcd$ 가 하한이고 $\mathrm{lcm}$ 이 상한이다.

$360 = 2^3 \cdot 3^2 \cdot 5$ 이고 $84 = 2^2 \cdot 3 \cdot 7$ 이므로 $\gcd = 2^2 \cdot 3 = 12$ , $\mathrm{lcm} = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = 2520$ 이다.

## 소수의 분포

$x$ 이하 소수의 개수 $\pi(x)$ 에 대해 [소수 정리](prime-number-theorem.md)로

$$
\pi(x)\sim\frac{x}{\ln x}
$$

가 성립한다. $x$ 근처의 정수가 소수일 확률이 대략 $1/\ln x$ 다. 증명에는 복소해석이 쓰인다. 이 밀도가 무작위로 큰 수를 뽑아 소수판정을 반복해 소수를 찾는 암호 구현의 근거다.

# 활용

## 정수 문제를 푸는 주된 방법

Diophantus 방정식의 해 존재, 제곱수 판정, 약수 함수의 계산이 지수 벡터의 조건으로 번역된다. $n$ 이 제곱수인 것은 모든 $v_p(n)$ 이 짝수인 것과 동치이고, $\sqrt{2}$ 가 [무리수](irrational-numbers.md)라는 증명은 $2$ 의 지수가 양변에서 짝수와 홀수로 갈린다는 관찰이다.

## 소수판정과 인수분해

소수판정은 [AKS 소수 판정법](aks-primality-test.md)(Agrawal–Kayal–Saxena)으로 다항시간에 풀리고 확률적 알고리즘으로는 더 빠르다. 인수분해에서 알려진 가장 빠른 방법은 [수체 체](number-field-sieve.md)이고 시간이 준지수(subexponential)다.

이 차이가 [RSA 암호](rsa-cryptosystem.md)(Rivest–Shamir–Adleman)의 전제다. 큰 소수 두 개를 찾는 것은 쉽고 그 곱을 소인수분해하는 것은 어렵다.

## 대수적 정수 확장

유일분해가 성립하는 정역이 [유일분해정역](unique-factorization-domains.md)(unique factorization domain, UFD)이다. 정수와 체 위의 [다항식환](polynomial-rings.md)은 UFD 이고 다항식의 인수분해도 유일하다. $\mathbb{Z}[\sqrt{-5}]$ 처럼 UFD 가 아닌 환에서는 유일성을 아이디얼 수준으로 옮기며, 그 실패를 재는 군이 아이디얼 류군(ideal class group)이다. [Fermat 의 마지막 정리](fermats-last-theorem.md)에 대한 19 세기의 시도들이 이 실패를 다루면서 대수적 정수론이 나왔다.

[^1]: Euclid, *Elements* IX.20 (David E. Joyce 해설). 소수가 어떤 유한 목록보다도 많다는 명제와 증명. https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX20.html

# 연관 문서

## 선수지식

- [유클리드 알고리즘](euclidean-algorithm.md)

## 더 알아보기

### 대수적 구조

- [Fermat 소정리와 Euler 정리](fermat-euler-theorem.md)
- [유일분해정역](unique-factorization-domains.md)

### 산술함수와 분포

- [Möbius 반전 공식](mobius-inversion.md)
- [Chebyshev 추정](chebyshev-bounds.md)
- [Mertens 정리](mertens-theorem.md)
- [체 방법](sieve-methods.md)
- [Riemann zeta 함수](riemann-zeta.md)
- [소수 정리](prime-number-theorem.md)
- [Ulam 나선](ulam-spiral.md)

### 약수와 Diophantine 문제

- [완전수](perfect-numbers.md)
- [Pythagoras 세 쌍](pythagorean-triples.md)
- [abc 추측](abc-conjecture.md)

#number_theory #algorithms #algebra
