# 빠르게 자라는 계층

# 개요

**빠르게 자라는 계층(fast-growing hierarchy)** 은 [서수](ordinals.md)마다 자연수 함수 하나를 붙여 증가 속도의 순서를 만든 함수족이다. 앞 함수를 $n$ 번 되풀이해 다음 함수를 만들면 $n+1$, $2n$, $2^n n$ 처럼 자연수 번호가 붙은 함수열이 나온다. 그런데 $n$ 에서 $n$ 번째 함수의 값을 계산하는 함수는 이 함수열의 어느 함수보다 빨리 자라므로, 그 함수에 붙일 자연수 번호가 없다. 이 계층은 번호로 서수를 써서 증가 속도를 줄 세우고, 형식 체계가 모든 입력에서 값을 가짐을 증명할 수 있는 함수가 이 계층의 어디까지인지로 그 체계의 세기를 잰다.

# 직관

증가 속도가 다른 함수를 늘어놓는다. $n+1$, $2n$, $2^n$, 그리고 $2$ 를 $n$ 번 쌓은 탑이다. 늘어놓은 순서에 규칙이 있다.

각 함수는 앞 함수를 $n$ 번 되풀이한 것이다. $n+1$ 을 $n$ 번 되풀이하면 $2n$ 쯤이 되고, $2n$ 을 $n$ 번 되풀이하면 $2^n n$ 쯤이 되며, 그것을 다시 $n$ 번 되풀이하면 탑이 된다.

되풀이를 한 번 더 할 때마다 번호를 하나 올려 $F_0,F_1,F_2,\dots$ 로 적는다. 자연수 번호를 다 써도 더 빠른 함수가 있다. $n\gt k$ 이면 $F_n$ 은 $F_k$ 를 여러 번 되풀이해 얻은 함수이므로 $F_n(n)\gt F_k(n)$ 이다. 그래서 $n\mapsto F_n(n)$ 은 어느 $F_k$ 보다도 결국 크다. 이 함수에 $F_\omega$ 라는 번호를 준다.

$F_\omega$ 에서 다시 되풀이를 시작하면 $F_{\omega+1},F_{\omega+2},\dots$ 가 나오고, $n$ 에서 $F_{\omega+n}(n)$ 을 계산하는 함수는 이 모두보다 빨리 자란다. 이 함수에 $F_{\omega\cdot2}$ 라는 번호를 준다. 번호는 서수를 세는 순서로 붙는다.

# 정의

## 기본열

극한 서수(limit ordinal) $\lambda$ 에 대해 $\lambda$ 로 수렴하는 증가 수열 $\lambda\lbrack 0\rbrack\lt\lambda\lbrack 1\rbrack\lt\cdots$ 를 하나 골라 $\lambda$ 의 **기본열(fundamental sequence)** 이라 한다. $\varepsilon_0$ 는 $\omega^\alpha=\alpha$ 를 만족하는 가장 작은 서수이고, $\omega,\omega^\omega,\omega^{\omega^\omega},\dots$ 의 상한이다. $\varepsilon_0$ 미만의 서수에는 Cantor 표준형(Cantor normal form)으로 다음 기본열을 쓴다.

$$
\omega\lbrack n\rbrack=n,\qquad(\omega^{\alpha+1})\lbrack n\rbrack=\omega^\alpha\cdot n,\qquad(\omega^\lambda)\lbrack n\rbrack=\omega^{\lambda\lbrack n\rbrack}
$$

극한 서수 $\alpha$ 의 Cantor 표준형이 항 둘 이상의 합이면 마지막 항만 기본열로 바꾼다[^2].

$$
\begin{aligned}
\alpha&=\omega^{\alpha_1}+\cdots+\omega^{\alpha_k},\cr
\alpha\lbrack n\rbrack&=\omega^{\alpha_1}+\cdots+\omega^{\alpha_{k-1}}+(\omega^{\alpha_k})\lbrack n\rbrack
\end{aligned}
$$

여기서 $\alpha_1\ge\cdots\ge\alpha_k$ 이고 $k\ge 2$ 다. 예를 들어 $(\omega\cdot2)\lbrack n\rbrack=\omega+n$ 이다. $\varepsilon_0$ 자신은 $\varepsilon_0\lbrack 0\rbrack=1$ 과 $\varepsilon_0\lbrack n+1\rbrack=\omega^{\varepsilon_0\lbrack n\rbrack}$ 으로 둔다.

이 규칙으로 $(\omega^2)\lbrack 3\rbrack=\omega\cdot 3$ 이고 $(\omega^\omega)\lbrack 2\rbrack=\omega^2$ 이다. 직관 절의 $F_\omega$ 는 $\omega\lbrack n\rbrack=n$ 을 쓴 것이다.

## 계층

기본열을 고정하고 다음으로 정의한다.

$$
F_0(n)=n+1,\qquad F_{\alpha+1}(n)=F_\alpha^{n+1}(n),\qquad F_\lambda(n)=F_{\lambda\lbrack n\rbrack}(n)
$$

$F_\alpha^{k}$ 는 $F_\alpha$ 를 $k$ 번 합성한 것이고, 셋째 식의 $\lambda$ 는 극한 서수다. 이 함수족 $(F_\alpha)$ 를 빠르게 자라는 계층이라 한다. 직관 절과 달리 $n+1$ 번 되풀이하는 것은 $n=0$ 에서도 한 번은 되풀이가 일어나게 하려는 것이다.

$F_1(2)=F_0^3(2)=5$ 이고, $F_\omega(2)=F_{\omega\lbrack 2\rbrack}(2)=F_2(2)$ 다. $F_2(2)=F_1^3(2)$ 는 $2\mapsto 5\mapsto 11\mapsto 23$ 으로 $23$ 이다.

# 성질

## 작은 번호의 값

$F_1(n)=F_0^{n+1}(n)=2n+1$ 이다. $k$ 에 대한 귀납으로 $F_1^k(n)=2^k(n+1)-1$ 이고, $k=n+1$ 을 넣으면 $F_2(n)=2^{n+1}(n+1)-1$ 이다. $2\uparrow\uparrow n$ 을 $2\uparrow\uparrow 0=1$, $2\uparrow\uparrow(n+1)=2^{2\uparrow\uparrow n}$ 으로 정의하면, $n\ge 1$ 에서 $F_3(n)\gt 2\uparrow\uparrow n$ 이다.

두 함수가 같은 속도로 자란다는 것은 각각이 다른 쪽을 정해진 횟수만큼 합성한 함수에 결국 눌린다는 뜻이다. $F_\omega(n)=F_n(n)$ 은 [재귀함수](recursive-functions.md) 문서의 Ackermann 함수(Ackermann function)를 한 변수로 줄인 것이다[^2].

## 순서

위에서 정한 기본열을 쓰면 $\alpha\lt\beta$ 일 때 $F_\beta$ 가 $F_\alpha$ 를 결국 넘는다. 곧 충분히 큰 모든 $n$ 에서 $F_\alpha(n)\lt F_\beta(n)$ 이다. 아무 기본열에서나 이 성질이 성립하지는 않고, 기본열이 Bachmann 성질(Bachmann property)을 만족할 때 성립한다[^2].

증명은 $\beta$ 에 대한 초한귀납이다. 후속 서수에서는 정의가 $F_\alpha$ 를 $n+1$ 번 합성하므로 값이 커진다. 극한 서수 $\lambda$ 에서는 $\alpha\lt\lambda$ 가 주어지면 충분히 큰 $n$ 에서 $\alpha\lt\lambda\lbrack n\rbrack$ 이고, 이때 $F_\alpha(n)\lt F_{\lambda\lbrack n\rbrack}(n)=F_\lambda(n)$ 이 기본열의 Bachmann 성질에서 나온다.

## 체계가 증명하는 전 함수

$f$ 를 계산하는 절차가 모든 입력에서 멈춘다는 명제를 [Peano 공리](peano-axioms.md)계의 논리식으로 적어 증명할 수 있으면, $f$ 를 Peano 산술이 전역성(totality)을 증명하는 전 함수(provably total function)라 한다. 그런 함수 $f$ 마다 어떤 $\alpha\lt\varepsilon_0$ 가 있어 충분히 큰 모든 $n$ 에서 $f(n)\lt F_\alpha(n)$ 이다. Kreisel 이 이 함수들을 $\varepsilon_0$ 미만의 서수 재귀로 특징짓고, Wainer 와 Schwichtenberg 가 이 계층으로 분류했다[^1][^3].

거꾸로 $\alpha\lt\varepsilon_0$ 마다 Peano 산술이 $F_\alpha$ 의 전역성을 증명한다. 그러므로 $F\_{\varepsilon_0}$ 는 Peano 산술이 전역성을 증명하지 못하는 첫 함수다[^2]. 이 서수 $\varepsilon_0$ 는 Peano 산술이 초한귀납법을 증명하는 서수들의 상한, 곧 Peano 산술의 증명론적 서수(proof-theoretic ordinal)와 같다.

## 기본열 의존성

계층의 각 함수는 고른 기본열에 따라 달라진다. 서수 하나에 붙는 함수가 하나로 정해지지 않는다. 예를 들어 $\omega\lbrack n\rbrack=n$ 대신 $\omega\lbrack n\rbrack=2n$ 을 고르면 $F_\omega(n)$ 은 $F_n(n)$ 대신 $F_{2n}(n)$ 이 되어 값이 바뀐다. 그래도 두 함수 모두 $F_{\omega+1}$ 에 결국 눌린다.

# 활용

- 독립 명제의 증가 속도. [Goodstein 정리](goodstein-theorem.md)의 수열이 끝나는 데 걸리는 단계 수를 주는 함수는 $F\_{\varepsilon_0}$ 와 거의 같은 속도로 자라고, $F\_{\varepsilon_0}$ 는 이 계층에서 그 함수를 지배하는 첫 함수다[^2]. [Paris–Harrington 정리](paris-harrington.md)에서 최소 $N$ 을 주는 함수는 Peano 산술이 전역성을 증명하는 모든 함수를 결국 넘는다[^4]. 그러므로 앞 절의 분류에 따라 Peano 산술은 두 명제를 증명하지 못한다.
- 체계의 비교. 원시재귀 산술(primitive recursive arithmetic, PRA)이 전역성을 증명하는 함수는 원시 재귀 함수이고 모두 $F_\omega$ 에 결국 눌린다[^2]. Peano 산술이 전역성을 증명하는 함수는 모두 $F\_{\varepsilon_0}$ 에 결국 눌린다. [2차 산술](second-order-arithmetic.md)의 부분체계를 포함해, 체계가 전역성을 증명하는 함수의 한계로 체계의 세기를 비교한다.
- 알고리즘의 복잡도 상한. [정렬 준순서](well-quasi-orders.md)(well-quasi-order)를 쓰는 종료 증명에서 단계 수의 상한이 이 계층으로 표현된다. 예를 들어 [벡터 덧셈 계](vector-addition-systems.md)의 도달 가능성 문제는 원시 재귀 함수로는 판정 시간을 누를 수 없는 Ackermann 급 문제다.

[^1]: S. S. Wainer, "A classification of the ordinal recursive functions", Arch. Math. Logik Grundlag. 13 (1970), 136–153, DOI 10.1007/BF01973619.
[^2]: "Fast-growing hierarchy", Wikipedia, https://en.wikipedia.org/wiki/Fast-growing_hierarchy
[^3]: W. Buchholz, S. S. Wainer, "Provably computable functions and the fast growing hierarchy", Logic and Combinatorics, Contemporary Mathematics 65 (1987), https://epub.ub.uni-muenchen.de/3843/1/3843.pdf
[^4]: "Paris–Harrington theorem", Wikipedia, https://en.wikipedia.org/wiki/Paris%E2%80%93Harrington_theorem

# 연관 문서

## 선수지식

- [서수](ordinals.md)
- [재귀함수](recursive-functions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #computation
