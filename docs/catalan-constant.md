# Catalan 상수

# 개요

**Catalan 상수(Catalan's constant)** 는 홀수 제곱의 역수에 부호를 번갈아 붙여 더한 값 $G\approx 0.915966$ 이다. [Leibniz 의 π 공식](leibniz-pi-formula.md)은 홀수의 역수의 교대합이 $\pi/4$ 라고 한다. 같은 합을 제곱의 역수로 바꾸면 $\pi$ 로 적히는가가 물음이다. 그런 식은 알려져 있지 않고, $G$ 가 무리수인지도 아직 모른다.

$$
G=1-\frac19+\frac1{25}-\frac1{49}+\frac1{81}-\cdots
$$

이 합에는 이름을 따로 붙여 부르고, 이 값은 적분, 도미노 깔기의 수, 쌍곡 공간의 부피에 나타난다.

# 직관

자연수 제곱의 역수의 합은 $\pi^2/6$ 이고, 홀수 제곱의 역수만 모은 합은 그 $3/4$ 인 $\pi^2/8$ 이다. 부호를 번갈아 붙인 자연수 쪽 $1-1/4+1/9-\cdots$ 도 $\pi^2/12$ 다. 이 셋은 모두 [Basel 문제](basel-problem.md)의 $\pi^2/6$ 에서 홀짝을 가르거나 부호를 바꿔 얻는다.

홀수에 부호를 번갈아 붙이는 것은 법 $4$ 의 나머지로 부호를 정하는 것이고, 이 부호는 홀짝 가르기로 얻을 수 없다. $1$ 거듭제곱에서는 이 부호가 아크탄젠트 급수와 맞아 $\pi/4$ 가 나왔다. $2$ 거듭제곱에서는 아크탄젠트 급수를 $x$ 로 나눠 한 번 더 적분한 값이 된다.

# 정의

Catalan 상수는 다음 값이다.

$$
G=\sum_{k=0}^{\infty}\frac{(-1)^k}{(2k+1)^2}=0.9159655941\ldots
$$

자연수 $n$ 에 대해 $\chi(n)$ 을 $n$ 이 짝수이면 $0$, $4$ 로 나눈 나머지가 $1$ 이면 $1$, $3$ 이면 $-1$ 로 둔다. 이 $\chi$ 를 법 $4$ 의 비자명 지표라 한다. 그 $L$ 함수 $L(s,\chi)$ 는 $\chi(n)/n^s$ 를 모든 자연수 $n$ 에 대해 더한 것이다. 그러면 $G=L(2,\chi)$ 이고, Leibniz 의 π 공식은 $L(1,\chi)=\pi/4$ 다.

# 성질

## 적분 표현

$G$ 는 다음 적분과 같다.

$$
G=\int_0^1\frac{\arctan x}{x}\thinspace dx
$$

아크탄젠트 급수 $\arctan x=x-x^3/3+x^5/5-\cdots$ 를 $x$ 로 나누고 항마다 적분하면 $k$ 째 항이 $(-1)^k/(2k+1)^2$ 이 된다. 같은 적분에 $x=\tan\theta$ 를 넣으면 $dx=d\theta/\cos^2\theta$ 이고 $\arctan x/x=\theta/\tan\theta$ 이므로 다음 꼴이 나온다.

$$
G=\int_0^{\pi/4}\frac{\theta}{\sin\theta\cos\theta}\thinspace d\theta
$$

$1/(\sin\theta\cos\theta)$ 는 $\ln\tan\theta$ 의 도함수다. 그래서 [부분적분](integration-by-parts.md)을 하면 경계항 $\theta\ln\tan\theta$ 가 $\theta=\pi/4$ 에서 $\ln 1=0$, $\theta\to0$ 에서 $0$ 이 되어 사라진다.

$$
\begin{aligned}
G&=0-\int_0^{\pi/4}\ln\tan\theta\thinspace d\theta\cr
&=\int_0^{\pi/4}\ln\cot\theta\thinspace d\theta
\end{aligned}
$$

## 수렴의 빠르기

$G$ 를 정의하는 교대급수는 항이 $1/(2k+1)^2$ 로 줄어 Leibniz 의 π 공식보다 빠르게 수렴하지만, 오차가 다음 항의 절반쯤이어서 열 자리를 맞추려면 항이 수만 개 필요하다. 계산에는 항이 기하급수적으로 줄어드는 다른 급수를 쓴다.

# 활용

- 도미노 깔기. $2n\times 2n$ 바둑판을 $1\times 2$ 도미노로 덮는 방법의 수는 $n\to\infty$ 에서 $e^{4Gn^2/\pi}$ 의 규모로 자란다. 칸 하나당 엔트로피가 $G/\pi$ 라는 이 결과는 [Kasteleyn 정리](kasteleyn-theorem.md)의 Pfaffian 계산에서 나온다[^1].
- 쌍곡 부피. [Bianchi 군](bianchi-groups.md) 가운데 Gauss 정수로 만든 Picard 군의 기본 영역의 부피가 $G/3$ 이다.
- 정적분 표. $\int_0^{\pi/4}\ln\cot\theta\thinspace d\theta$ 처럼 초등함수로 원시함수가 적히지 않는 적분의 값이 $G$ 로 적힌다.

[^1]: P. W. Kasteleyn, "The statistics of dimers on a lattice: I. The number of dimer arrangements on a quadratic lattice", Physica 27 (1961), 1209–1225.

# 연관 문서

## 선수지식

- [Leibniz 의 π 공식](leibniz-pi-formula.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #number_theory #combinatorics
