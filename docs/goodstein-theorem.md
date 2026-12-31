# Goodstein 정리

# 개요

**Goodstein 정리(Goodstein's theorem)** 는 수를 거듭제곱 꼴로 적고 밑을 하나씩 올린 뒤 $1$ 을 빼는 수열이 언제나 유한 번 만에 $0$ 이 된다는 정리다. $4$ 에서 시작하면 $4=2^2$ 의 밑을 $3$ 으로 올린 $27$ 에서 $1$ 을 빼 $26$ 이 되고, 이어서 $41$ , $60$ , $83$ 으로 커져 $0$ 이 될 것처럼 보이지 않는다. 증명은 각 항의 밑 자리에 무한 [서수](ordinals.md) $\omega$ 를 넣어 서수로 바꾸고, 이 서수가 단계마다 줄어든다는 것을 보인다. 서수는 무한히 줄어들 수 없으므로 수열은 $0$ 에서 끝난다.

# 직관

$3$ 에서 시작한다. 밑 $2$ 로 쓰면 $3=2+1$ 이다. 밑을 $3$ 으로 올린다는 것은 표기에 나온 $2$ 를 모두 $3$ 으로 바꾼다는 뜻이다. $2+1$ 의 $2$ 를 바꾸면 $3+1=4$ 이고, 여기서 $1$ 을 빼면 $3$ 이다.

다음 단계는 $3=3^1$ 의 밑을 $4$ 로 올려 $4^1=4$ 를 얻고 $1$ 을 빼 $3$ 을 얻는다. 그다음 $3$ 은 밑 $4$ 표기에 $4$ 가 없으므로 올림이 아무 일도 하지 않고 $1$ 만 빠져 $2$ 가 된다. 이어서 $1$, $0$ 이다. 수열은 $3,3,3,2,1,0$ 의 여섯 항으로 끝난다.

$4$ 에서 시작하면 달라진다. 밑 $2$ 로 $4=2^2$ 이고, 지수의 $2$ 까지 올려 $3^3=27$ 을 얻은 뒤 $1$ 을 빼면 $26$ 이다.

다음은 $26=2\cdot3^2+2\cdot3+2$ 의 밑을 올려 $2\cdot4^2+2\cdot4+2=42$ 를 얻고 $1$ 을 빼 $41$ 이다. 그다음은 $60$, 그다음은 $83$ 이다. 항이 계속 커지므로 $0$ 이 될 것처럼 보이지 않는다.

두 조작을 나눈다. 밑을 올리는 조작은 표기의 계수와 지수의 모양을 그대로 두고 밑만 바꾸므로 값을 키운다. 값을 줄이는 것은 $1$ 을 빼는 조작뿐이다.

밑을 기호로 보고 그 자리에 $\omega$ 를 넣으면 밑 올림은 같은 서수를 주고 $1$ 빼기는 서수를 줄인다. $4$ 의 경우 첫 항 $2^2$ 는 $\omega^\omega$ 다. $2\cdot3^2$ 처럼 계수가 앞에 붙은 항은 서수로 바꿀 때 $\omega^2\cdot2$ 처럼 계수를 오른쪽에 쓴다. 서수 곱셈은 교환법칙을 만족하지 않아서 $2\cdot\omega=\omega$ 이기 때문이다. 그래서 둘째 항 $2\cdot3^2+2\cdot3+2$ 는 $\omega^2\cdot2+\omega\cdot2+2$ 이고, 이 서수는 $\omega^3$ 보다 작고 $\omega^3\le\omega^\omega$ 이므로 첫 항의 서수보다 작다.

서수의 순서는 정렬순서, 곧 공집합이 아닌 서수 집합마다 최솟값이 있는 순서다. 그래서 서수가 계속 줄어드는 수열은 유한하고, 항이 아무리 커져도 대응하는 서수가 줄어드는 한 수열은 끝난다.

# 정의

## 유전적 밑 n 표기

자연수 $x$ 를 계수 $c$ 가 $1\le c\le n-1$ 인 항 $c\cdot n^k$ 들의 합으로 쓴 것이 밑 $n$ 표기다[^3]. 나타난 지수 $k$ 를 다시 밑 $n$ 표기로 쓰고, 모든 지수가 $n$ 보다 작아질 때까지 되풀이한 것이 **유전적 밑 n 표기(hereditary base-n notation)** 다. 예를 들어 $26=2\cdot3^2+2\cdot3+2$ 는 $26$ 의 유전적 밑 $3$ 표기이고, 밑 $2$ 에서는 다음과 같다.

$$
266=2^8+2^3+2=2^{2^{2+1}}+2^{2+1}+2
$$

## Goodstein 수열

$G_1(m)=m$ 으로 두고, $G_n(m)$ 이 $0$ 이 아니면 그것을 유전적 밑 $n+1$ 표기로 쓴 뒤 표기에 나타난 모든 $n+1$ 을 $n+2$ 로 바꾸고 $1$ 을 뺀 값을 $G_{n+1}(m)$ 으로 둔다. $G_n(m)=0$ 이면 이후 항도 $0$ 이다. 이 수열이 $m$ 의 **Goodstein 수열(Goodstein sequence)** 이다. 직관 절의 계산으로 $3$ 의 Goodstein 수열은 $3,3,3,2,1,0$ 이고, $4$ 의 Goodstein 수열은 $4,26,41,60,83,\dots$ 로 시작한다.

## 서수 대응

$n\ge 2$ 와 자연수 $x$ 에 대해, $x$ 의 유전적 밑 $n$ 표기에서 밑 $n$ 을 모두 $\omega$ 로 바꾸고 각 항의 계수 $c$ 를 항의 오른쪽에 곱한 서수를 $\alpha_n(x)$ 로 적는다. 위 예에서는 다음과 같다.

$$
\alpha_2(266)=\omega^{\omega^{\omega+1}}+\omega^{\omega+1}+\omega
$$

$4$ 의 Goodstein 수열에서는 $\alpha_2(4)=\omega^\omega$, $\alpha_3(26)=\omega^2\cdot 2+\omega\cdot 2+2$ 다. 여기서 $\varepsilon_0$ 는 $\omega^\alpha=\alpha$ 를 만족하는 가장 작은 서수이고, $\omega,\omega^\omega,\omega^{\omega^\omega},\dots$ 의 상한이다. 유전적 표기에서 지수는 유한한 높이까지만 쌓이므로, $\alpha_n(x)$ 는 이 수열의 어느 항보다 작고 따라서 $\varepsilon_0$ 보다 작다.

# 성질

## 종료

Goodstein 정리. 모든 $m$ 에 대해 $G_n(m)=0$ 인 $n$ 이 있다. Goodstein 이 1944 년에 증명했다[^2].

$a_n=\alpha_{n+1}(G_n(m))$ 으로 둔다. 밑을 $n+1$ 에서 $n+2$ 로 올리는 조작은 표기의 모양을 바꾸지 않으므로 대응하는 서수가 그대로다.

$1$ 을 빼는 조작에서는 밑 $b$ 를 고정하면 $x\lt y$ 일 때 $\alpha_b(x)\lt\alpha_b(y)$ 라는 사실을 쓴다. 두 수의 유전적 밑 $b$ 표기를 가장 높은 항부터 견주면 처음 다른 항에서 크기가 정해지고, 서수의 Cantor 표준형(Cantor normal form)도 같은 방식으로 견주어지기 때문이다. 밑을 올린 수를 $y$ 라 하면 $G_{n+1}(m)=y-1$ 이므로 다음이 나온다.

$$
a_{n+1}=\alpha_{n+2}(y-1)\lt\alpha_{n+2}(y)=\alpha_{n+1}(G_n(m))=a_n
$$

예를 들어 $27=3^3$ 에서 $1$ 을 빼면 $26=2\cdot3^2+2\cdot3+2$ 가 되어 항이 셋 생기지만, 서수는 $\omega^\omega$ 에서 $\omega^2\cdot2+\omega\cdot2+2$ 로 줄어든다. 그러므로 $G_n(m)$ 이 $0$ 이 아닌 동안 $a_n$ 이 강하게 감소한다. $\varepsilon_0$ 미만의 서수에는 무한 감소 수열이 없으므로 어떤 $n$ 에서 $G_n(m)=0$ 이다.

이 증명은 $\varepsilon_0$ 미만의 서수에 대한 초한귀납법(transfinite induction), 곧 $\varepsilon_0$ 미만에 무한 감소열이 없다는 사실을 쓴다. 진술은 자연수만 다루는데 증명에는 무한 서수가 들어간다.

## 수열의 길이

$m=4$ 의 Goodstein 수열은 $G_1(4)=4$ 부터 세어 $3\cdot2^{402653211}-2$ 번째 항에서 처음 $0$ 이 된다[^3]. 수열이 처음 $0$ 이 되는 항의 번호를 $m$ 의 함수로 보면 [빠르게 자라는 계층](fast-growing-hierarchy.md)의 $F\_{\varepsilon_0}$ 와 거의 같은 속도로 자란다[^3].

## Peano 산술에서의 독립성

[Peano 공리](peano-axioms.md)계의 1차 이론인 Peano 산술(Peano arithmetic)은 Goodstein 정리를 증명하지 않는다(Kirby–Paris, 1982).[^1]

Peano 산술이 모든 입력에서 값을 가진다고 증명하는 [재귀함수](recursive-functions.md)는 어떤 $\alpha\lt\varepsilon_0$ 에 대해 $F_\alpha$ 에 결국 눌린다. 수열이 처음 $0$ 이 되는 항의 번호를 주는 함수는 그런 모든 $F_\alpha$ 보다 빨리 자란다. 그러므로 Peano 산술은 이 함수가 모든 $m$ 에서 값을 가진다는 것, 곧 Goodstein 정리를 증명하지 못한다[^4]. Goodstein 이 1944 년에 다룬 원래 명제는 $\varepsilon_0$ 미만의 초한귀납법과 동치다[^5].

# 활용

- 자기 지시(self-reference) 없는 독립 명제. [Gödel 불완전성 정리](godel-incompleteness.md)의 Gödel 문장(Gödel sentence)은 자기 자신이 증명되지 않는다고 말하지만, Goodstein 정리는 자연수의 계산만으로 적힌다. [Paris–Harrington 정리](paris-harrington.md)도 같은 성격의 조합론 명제다. 두 명제의 증명에는 모두 $\varepsilon_0$ 미만의 초한귀납법이 쓰이고, $\varepsilon_0$ 는 Peano 산술의 증명론적 서수(proof-theoretic ordinal)다.
- 초한귀납법의 쓰임. 유한한 대상에 대한 진술의 증명에 초한 서수가 필요한 예다. 서수를 감소하는 양으로 삼아 종료를 보이는 논증은 항 다시 쓰기(term rewriting)의 종료 증명에서도 쓰인다.
- 증명 강도의 비교. 체계가 증명하는 전 함수의 증가 속도로 그 체계의 세기를 잰다. [2차 산술](second-order-arithmetic.md)의 부분체계 $\mathrm{ACA}\_0$ 는 산술적 내포 공리(arithmetical comprehension axiom, ACA)에, 귀납법을 집합에 대한 귀납 공리 하나로 제한한 체계다. 이 체계는 산술 문장에 대해 Peano 산술의 보존적 확대(conservative extension), 곧 Peano 산술이 증명하지 못하는 산술 문장은 증명하지 못하는 체계이므로 Goodstein 정리를 증명하지 않는다.

[^1]: L. Kirby and J. Paris, "Accessible Independence Results for Peano Arithmetic", Bull. London Math. Soc. 14 (1982), 285–293, DOI 10.1112/blms/14.4.285.
[^2]: R. L. Goodstein, "On the restricted ordinal theorem", J. Symbolic Logic 9 (1944), 33–41, DOI 10.2307/2268019.
[^3]: Wikipedia 의 Goodstein 정리 항목, https://en.wikipedia.org/wiki/Goodstein_sequence
[^4]: E. A. Cichon, "A short proof of two recently discovered independence results using recursion theoretic methods", Proc. Amer. Math. Soc. 87 (1983), 704–706, DOI 10.1090/S0002-9939-1983-0687646-0.
[^5]: arXiv:2102.13141. Kirby–Paris 1982 의 287쪽을 인용해 이 동치를 전한다.

# 연관 문서

## 선수지식

- [Peano 공리](peano-axioms.md)
- [서수](ordinals.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #set_theory
