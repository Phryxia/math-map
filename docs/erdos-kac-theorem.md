# Erdős–Kac 정리

# 개요

**Erdős–Kac 정리(Erdős–Kac theorem)** 는 자연수 $n$ 의 서로 다른 소인수의 개수 $\omega(n)$ 이 평균 $\log\log n$, 분산 $\log\log n$ 인 정규분포를 따른다는 정리다[^1]. $1{,}000{,}000{,}003=23\times 307\times 141623$ 은 서로 다른 소인수가 셋이고[^1], 열 자리 정도의 수는 대개 소인수가 서넛이다. 수가 커질수록 소인수가 늘기는 하지만 아주 느리게 늘고, 그 개수가 수마다 얼마나 흩어지는지는 소인수분해를 하나하나 해서는 알 수 없다. 이 정리는 "소수 $p$ 로 나누어떨어진다" 는 사건들을 거의 독립인 동전 던지기로 보고, 그 합에 [중심극한정리](central-limit-theorem.md)를 적용한 것이 실제로 맞음을 보인다.

# 직관

$1$ 부터 $x$ 까지에서 수 하나를 고르게 뽑는다. 소수 $p$ 의 배수는 대략 $p$ 개 중 하나이므로, $n$ 이 $p$ 로 나누어떨어질 확률은 $1/p$ 쯤이다. 서로 다른 소수 $p,q$ 에 대해 $pq$ 로 나누어떨어질 확률은 $1/(pq)$ 쯤이어서, 두 사건은 거의 독립이다.

$\omega(n)$ 은 $p\le x$ 마다 $p$ 가 $n$ 을 나누면 $1$, 나누지 않으면 $0$ 인 값을 모두 더한 것이다. 이 값들이 정말 독립이라면 합의 평균과 분산은 다음이다.

$$
\sum\_{p\le x}\frac1p,\qquad\sum\_{p\le x}\frac1p\Bigl(1-\frac1p\Bigr)
$$

[Mertens 정리](mertens-theorem.md)에 따라 첫째 합은 $\log\log x$ 에 상수를 더한 것이고, 둘째 합은 첫째와 수렴하는 급수 $\sum 1/p^2$ 만큼 차이 나므로 역시 $\log\log x+O(1)$ 이다. 독립인 작은 값들을 많이 더한 합은 정규분포에 가까워지므로, $\omega(n)$ 은 평균과 분산이 모두 $\log\log x$ 인 정규분포를 따를 것이다.

$\log\log x$ 는 매우 느리게 자란다. $\omega(n)$ 의 평균은 $n=10^3$ 근처에서 약 $2$, $10^9$ 에서 약 $3$, $10^{25}$ 에서 약 $4$, $10^{65}$ 에서 약 $5$ 다[^1]. 예를 들어 $\log\log 10^9=\log(9\log 10)=\log 20.7\approx 3.03$ 이다.

# 정의

자연수 $n$ 의 서로 다른 소인수의 개수를 $\omega(n)$ 으로 쓴다. $\omega(1)=0$, $\omega(12)=\omega(2^2\cdot 3)=2$, $\omega(30)=3$ 이다. 로그는 자연로그다.

**Erdős–Kac 정리** 는 모든 실수 $a\lt b$ 에서 다음이 성립한다는 진술이다[^1].

$$
\lim\_{x\to\infty}\frac1x\left\lvert\left\lbrace n\le x:\ a\le\frac{\omega(n)-\log\log n}{\sqrt{\log\log n}}\le b\right\rbrace\right\rvert=\frac1{\sqrt{2\pi}}\int\_a^b e^{-t^2/2}\thinspace dt
$$

곧 $x$ 이하에서 고르게 뽑은 $n$ 에 대해 표준화한 $\omega(n)$ 의 분포가 표준정규분포로 수렴한다.

산술 함수 $f$ 의 **정규 차수(normal order)** 가 $g$ 라는 것은, 모든 $\varepsilon\gt 0$ 에서 $(1-\varepsilon)g(n)\lt f(n)\lt(1+\varepsilon)g(n)$ 인 $n$ 이 밀도 $1$ 로 있다는 뜻이다. $\omega(n)$ 의 정규 차수는 $\log\log n$ 이고, 이것이 Hardy–Ramanujan 정리다[^1]. 예를 들어 $n=2^{10}$ 은 $\omega(n)=1$ 로 $\log\log n\approx 1.94$ 에서 멀지만, 이런 수는 밀도 $0$ 이다.

# 성질

## 분산 계산으로 얻는 정규 차수

Hardy–Ramanujan 정리는 $\omega(n)$ 의 평균과 분산을 직접 세어 얻는다. $\omega(n)=\sum\_{p\mid n}1$ 의 합을 바꾸면 다음이 나온다.

$$
\sum\_{n\le x}\omega(n)=\sum\_{p\le x}\Bigl\lfloor\frac xp\Bigr\rfloor=x\sum\_{p\le x}\frac1p+O(x)
$$

내림으로 생기는 오차는 소수마다 $1$ 미만이고 $x$ 이하의 소수는 $x$ 개보다 적으므로 $O(x)$ 다. Mertens 정리로 이것은 $x\log\log x+O(x)$ 다.

제곱을 세면 $\omega(n)^2=\sum\_{p\mid n}\sum\_{q\mid n}1$ 이고, $p\ne q$ 인 쌍에서는 $p$ 와 $q$ 가 모두 $n$ 을 나누는 것과 $pq$ 가 $n$ 을 나누는 것이 같다.

$$
\sum\_{n\le x}\omega(n)^2=\sum\_{\substack{p\ne q\cr pq\le x}}\Bigl\lfloor\frac x{pq}\Bigr\rfloor+\sum\_{n\le x}\omega(n)\le x\Bigl(\sum\_{p\le x}\frac1p\Bigr)^2+O(x\log\log x)
$$

두 식에서 $L=\log\log x$ 로 두면 $\sum\_{n\le x}(\omega(n)-L)^2=O(xL)$ 이 나온다. 그래서 $\lvert\omega(n)-L\rvert\gt L^{1/2+\varepsilon}$ 인 $n\le x$ 는 많아야 $O(xL^{-2\varepsilon})$ 개이고, 그 비율이 $0$ 으로 간다. $\sqrt x\lt n\le x$ 에서 $\log\log n$ 과 $L$ 은 $\log 2$ 보다 덜 차이 나므로, $L$ 대신 $\log\log n$ 을 써도 같다.

이 계산은 분산이 $\log\log x$ 정도라는 것까지 보여 주지만, 분포의 모양은 주지 않는다. 정규분포라는 것이 Erdős–Kac 정리의 몫이다.

## 독립성의 근사와 체

직관 절의 동전 던지기는 정확하지 않다. $p$ 와 $q$ 가 둘 다 $\sqrt x$ 보다 크면 $pq\gt x$ 이므로 둘이 함께 $n\le x$ 를 나누는 일이 없다. Erdős 의 증명은 [체 방법](sieve-methods.md)으로 작은 소수들의 나눗셈이 거의 독립임을 보이고, 큰 소수가 $\omega(n)$ 에 주는 몫이 무시할 만함을 보여 이 차이를 처리한다[^1]. 독립인 지표 변수들의 합으로 바꾼 뒤에는 Lindeberg 조건을 만족하므로 Lindeberg 판 중심극한정리가 정규분포를 준다[^1].

## 수렴의 느림

수렴은 $\log\log n$ 의 척도로 일어나므로, 정규분포의 모양은 매우 큰 수에서만 보인다[^1]. $10{,}000$ 자리 수에서 $\log\log n\approx\log 23026\approx 10.04$ 이고 표준편차는 $\sqrt{10.04}\approx 3.17$ 이다. 그런 수 가운데 약 68% 가 서로 다른 소인수를 $7$ 개부터 $13$ 개 사이로 갖는데[^1], 이것이 평균에서 표준편차 하나 안쪽의 비율이다. 정규분포로 근사할 때 오차의 가장 좋은 균등 한계는 Rényi 와 Turán 이 구했다[^1].

# 활용

- 전형적인 정수의 모양. 거의 모든 $n$ 에서 $\omega(n)$ 이 $\log\log n$ 근처이므로, $n$ 의 제곱 인수 없는 약수의 개수 $2^{\omega(n)}$ 은 거의 모든 $n$ 에서 $2^{(1+o(1))\log\log n}=(\log n)^{(1+o(1))\log 2}$ 이다. $\log 2\approx 0.69$ 이므로 이 개수는 거의 모든 $n$ 에서 $\log n$ 보다 훨씬 작다.
- 확률론적 정수론. 이 정리는 확률론적 정수론의 기본 정리라고도 불리고[^1], 덧셈 함수 $f(n)=\sum\_{p\mid n}f(p)$ 에 대한 같은 꼴의 정리로 일반화된다[^1].

[^1]: Wikipedia, Erdős–Kac theorem, https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Kac_theorem

# 연관 문서

## 선수지식

- [Mertens 정리](mertens-theorem.md)
- [중심극한정리](central-limit-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #probability #analysis #theorem
