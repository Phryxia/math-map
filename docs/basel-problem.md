# Basel 문제

# 개요

**Basel 문제(Basel problem)** 는 자연수의 제곱의 역수를 모두 더한 값을 구하는 문제다. $1, 1/4, 1/9, 1/16, \dots$ 을 차례로 더한 부분합은 $1, 1.25, 1.361, 1.424, \dots$ 로 커지며 $1.6449\cdots$ 근처로 모이지만, 이 수가 무엇인지는 부분합을 보아서는 알 수 없다. 사인 함수가 $0$ 이 되는 자리 $\pm\pi, \pm 2\pi, \dots$ 를 이용하면 합이 $\pi^2/6$ 임이 나온다.

# 직관

근이 $\pm r_1,\pm r_2,\dots,\pm r_m$ 이고 상수항이 $1$ 인 다항식은 다음과 같이 인수분해된다.

$$
\left(1-\frac{x^2}{r_1^2}\right)\left(1-\frac{x^2}{r_2^2}\right)\cdots\left(1-\frac{x^2}{r_m^2}\right)
$$

전개하면 $x^2$ 의 계수는 $-(1/r_1^2+\cdots+1/r_m^2)$ 이다. 근의 제곱의 역수의 합이 $x^2$ 의 계수로 읽힌다.

$\sin x/x$ 는 $x=0$ 에서 $1$ 이고 $0$ 이 되는 자리가 $\pm\pi,\pm 2\pi,\pm 3\pi,\dots$ 이다. [삼각함수](trigonometric-functions.md)의 급수로 쓰면 다음과 같다.

$$
\frac{\sin x}{x}=1-\frac{x^2}{6}+\frac{x^4}{120}-\cdots
$$

Euler 는 이 함수를 근이 $\pm k\pi$ 인 다항식처럼 다루었다. 그러면 $x^2$ 의 계수를 견주어 $\sum 1/(k\pi)^2=1/6$, 곧 $\sum 1/k^2=\pi^2/6$ 이 나온다. 무한 개의 인수로 된 곱을 다항식처럼 다뤄도 되는지는 따로 증명해야 하므로, 성질 절은 유한 개의 근만 쓰는 증명을 적는다.

# 정의

Basel 문제의 답은 다음 등식이다.

$$
\sum_{k=1}^{\infty}\frac{1}{k^2}=\frac{\pi^2}{6}=1.6449340\cdots
$$

급수는 [급수의 수렴판정](series-convergence.md)의 적분판정으로 수렴한다. 이 합은 [Riemann zeta 함수](riemann-zeta.md)의 $s=2$ 에서의 값 $\zeta(2)$ 다. 이름은 이 문제를 이어서 다룬 Bernoulli 집안과 Euler 가 살던 도시 Basel 에서 왔다.

# 성질

## 유한 개의 근으로 하는 증명

$n=2m+1$ 이라 한다. [복소수](complex-numbers.md)의 de Moivre 공식 $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ 의 좌변을 이항정리로 펼치면, 허수부는 $i\sin\theta$ 가 홀수 번 곱해진 항들이다. $(i\sin\theta)^{2j+1}=i(-1)^j\sin^{2j+1}\theta$ 이므로 다음이 성립한다.

$$
\sin n\theta=\sum_{j=0}^{m}(-1)^j\binom{n}{2j+1}\cos^{n-2j-1}\theta\thinspace\sin^{2j+1}\theta
$$

양변을 $\sin^n\theta$ 로 나누면 다음이 나온다.

$$
\frac{\sin n\theta}{\sin^n\theta}=\sum_{j=0}^{m}(-1)^j\binom{n}{2j+1}\cot^{n-2j-1}\theta
$$

$\theta_k=k\pi/n$ $(k=1,\dots,m)$ 에서 좌변이 $0$ 이다. 그래서 $\cot^2\theta_k$ 는 $m$ 차 다항식 $\sum_j(-1)^j\binom{n}{2j+1}t^{m-j}$ 의 근이다. $\theta_k$ 는 모두 $(0,\pi/2)$ 에 있고 그 구간에서 $\cot^2$ 은 순감소하므로 $m$ 개의 값이 서로 다르고, 따라서 $m$ 차 다항식의 근 전부다. 근과 계수의 관계로 다음이 성립한다.

$$
\sum_{k=1}^{m}\cot^2\theta_k=\binom{n}{3}\Big/\binom{n}{1}=\frac{m(2m-1)}{3}
$$

## 부등식으로 끼우기

$0\lt x\lt\pi/2$ 에서 $\sin x\lt x\lt\tan x$ 이므로 $\cot^2x\lt 1/x^2\lt 1+\cot^2x$ 이다. $x=\theta_k$ 를 넣고 $k=1,\dots,m$ 에 대해 더한 뒤 $\pi^2/n^2$ 을 곱하면 다음이 나온다.

$$
\frac{\pi^2}{(2m+1)^2}\cdot\frac{m(2m-1)}{3}\lt\sum_{k=1}^{m}\frac{1}{k^2}\lt\frac{\pi^2}{(2m+1)^2}\cdot\frac{m(2m+2)}{3}
$$

$m\to\infty$ 이면 양쪽 끝이 모두 $\pi^2\cdot 2/12=\pi^2/6$ 으로 가므로 합은 $\pi^2/6$ 이다[^1].

## Fourier 급수로 하는 증명

$(-\pi,\pi)$ 에서 $f(x)=x$ 의 [Fourier 급수](fourier-series.md)는 사인 계수 $b_k=2(-1)^{k+1}/k$ 를 갖는다. Parseval 등식(Parseval's identity)에 따라 다음이 성립하고, 정리하면 $\sum 1/k^2=\pi^2/6$ 이다.

$$
\frac{1}{\pi}\int_{-\pi}^{\pi}x^2\thinspace dx=\frac{2\pi^2}{3}=\sum_{k=1}^{\infty}\frac{4}{k^2}
$$

## 곱 공식으로 하는 증명

직관 절의 Euler 의 계산은 사인의 곱 공식으로 정당화된다. [Weierstrass 인수분해 정리](weierstrass-factorization.md)에 따라 다음이 성립한다.

$$
\frac{\sin\pi z}{\pi z}=\prod_{k=1}^{\infty}\left(1-\frac{z^2}{k^2}\right)
$$

곱이 원점 근처에서 균등수렴하므로 $z^2$ 의 계수를 항별로 견줄 수 있고, 좌변의 계수 $-\pi^2/6$ 이 우변의 계수 $-\sum 1/k^2$ 과 같다.

# 활용

- 짝수에서의 zeta 값. 같은 계수 비교를 $x^4$, $x^6$, … 의 계수로 이어 가면 $\zeta(4)=\pi^4/90$ 이 나오고, 일반 짝수의 값은 [Bernoulli 수](bernoulli-numbers.md)로 적힌다.
- 서로소일 확률. $1$ 부터 $N$ 까지의 정수에서 두 수를 고를 때 둘이 서로소일 비율은 $N\to\infty$ 에서 $6/\pi^2\approx 0.608$ 로 간다. 소수 $p$ 마다 둘 다 $p$ 의 배수가 아닐 비율이 $1-1/p^2$ 이고, 그 곱이 zeta 함수의 Euler 곱에 따라 $1/\zeta(2)$ 다.
- [Apéry 정리](apery-theorem.md). 홀수 $3$ 에서의 값 $\zeta(3)$ 은 계수 비교로 얻어지지 않는다. 그 값이 무리수라는 것이 Apéry 정리다.

[^1]: 이 증명은 A. L. Cauchy, *Cours d'analyse*, 1821 에 있다. 현대적 서술은 M. Aigner, G. M. Ziegler, *Proofs from THE BOOK*, 6th ed., Springer, 2018.

# 연관 문서

## 선수지식

- [삼각함수](trigonometric-functions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #number_theory
