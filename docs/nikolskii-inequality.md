# Nikolskii 부등식

# 개요

**Nikolskii 부등식(Nikolskii inequality)** 은 차수 $n$ 이하의 삼각다항식에서, 큰 지수 $q$ 의 노름이 작은 지수 $p$ 의 노름의 $Cn^{1/p-1/q}$ 배를 넘지 않는다는 부등식이다[^1]. 신호 크기의 제곱평균제곱근(root mean square)이 $1$ 이라는 것만 알면 그 신호의 최댓값은 얼마든지 클 수 있다. 짧은 순간에 크기를 몰아넣으면 되기 때문이다. 주파수가 $n$ 이하인 신호는 그렇게 몰 수 없고, 이 부등식은 최댓값이 제곱평균제곱근의 $\sqrt{2n+1}$ 배를 넘지 않는다는 것처럼 지수 사이의 비를 차수로 막는다.

# 직관

차수 $n$ 의 삼각다항식 가운데 한 점에 가장 높이 솟는 것은 Dirichlet 핵이다.

$$
D_n(x)=\sum_{k=-n}^ne^{ikx}=1+2\sum_{k=1}^n\cos kx
$$

$x=0$ 에서 $D_n(0)=2n+1$ 이다. 계수가 모두 $1$ 이라 제곱평균은 계수의 제곱합 $2n+1$ 이고, 제곱평균제곱근은 $\sqrt{2n+1}$ 이다. 최댓값과 제곱평균제곱근의 비가 $(2n+1)/\sqrt{2n+1}=\sqrt{2n+1}$ 이다.

$n=1$ 이면 $D_1(x)=1+2\cos x$ 다. 최댓값은 $3$ 이고, 제곱평균은 $1+1+1=3$ 이라 비가 $\sqrt3$ 이다. 차수를 높이면 더 좁고 높게 솟을 수 있지만, 솟는 폭이 대략 $1/n$ 이하로 좁아지지는 못해서 비가 $\sqrt n$ 꼴로만 자란다.

# 정의

$\mathbb T=\mathbb R/2\pi\mathbb Z$ 위의 함수 $f$ 와 $0\lt p\lt\infty$ 에 대해 정규화한 노름을 다음으로 둔다.

$$
\Vert f\Vert_p=\Bigl(\frac1{2\pi}\int_0^{2\pi}\lvert f(x)\rvert^p\thinspace dx\Bigr)^{1/p}
$$

$\Vert f\Vert_\infty$ 는 $\lvert f\rvert$ 의 상한이다. 정규화 때문에 상수함수 $1$ 은 모든 $p$ 에서 노름이 $1$ 이다. 차수 $n$ 이하의 삼각다항식은 $T(x)=\sum_{\lvert k\rvert\le n}c_ke^{ikx}$ 꼴의 함수다.

[Fourier 급수](fourier-series.md) 문서의 Parseval 등식은 이 정규화에서 다음이 된다.

$$
\Vert T\Vert_2^2=\sum_{\lvert k\rvert\le n}\lvert c_k\rvert^2
$$

직관 절의 $D_n$ 은 $c_k=1$ 이므로 $\Vert D_n\Vert_2^2=2n+1$ 이다.

# 성질

## 부등식

$0\lt p\lt q\le\infty$ 이면 $p,q$ 에만 따르는 상수 $C$ 가 있어, 차수 $n\ge 1$ 이하의 모든 삼각다항식 $T$ 에 대해 다음이 성립한다[^1].

$$
\Vert T\Vert_q\le C\thinspace n^{1/p-1/q}\Vert T\Vert_p
$$

$1\lt p$ 이면 Dirichlet 핵의 $\Vert D_n\Vert_p$ 가 $n^{1-1/p}$ 크기로 자라 두 노름의 비가 $n^{1/p-1/q}$ 크기가 되므로, 지수 $1/p-1/q$ 는 줄일 수 없다. 높고 좁은 봉우리가 큰 $q$ 의 노름을 키운다.

## 제곱 노름에서 최댓값으로

$p=2$, $q=\infty$ 에서는 상수까지 정확한 형태가 짧게 나온다. 점 $x$ 에서 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 계수에 쓴다.

$$
\lvert T(x)\rvert\le\sum_{\lvert k\rvert\le n}\lvert c_k\rvert\le\sqrt{2n+1}\thinspace\Bigl(\sum_{\lvert k\rvert\le n}\lvert c_k\rvert^2\Bigr)^{1/2}=\sqrt{2n+1}\thinspace\Vert T\Vert_2
$$

그래서 $\Vert T\Vert_\infty\le\sqrt{2n+1}\Vert T\Vert_2$ 이다. Cauchy–Schwarz 의 등호는 $\lvert c_k\rvert$ 가 모두 같을 때이고, 직관 절의 $D_n$ 이 $x=0$ 에서 등호를 이룬다.

## 한 노름에서 최댓값으로

$p=1$, $q=\infty$ 는 앞 절의 결과에서 나온다. $\lvert T\rvert^2\le\Vert T\Vert_\infty\lvert T\rvert$ 를 평균하면 $\Vert T\Vert_2^2\le\Vert T\Vert_\infty\Vert T\Vert_1$ 이다. 앞 절의 부등식을 제곱해 넣으면 다음이 된다.

$$
\Vert T\Vert_\infty^2\le(2n+1)\Vert T\Vert_2^2\le(2n+1)\Vert T\Vert_\infty\Vert T\Vert_1
$$

양변을 $\Vert T\Vert_\infty$ 로 나누면 $\Vert T\Vert_\infty\le(2n+1)\Vert T\Vert_1$ 이고, 지수 $1/1-0=1$ 과 맞는다.

## 도함수와 함께 쓴 꼴

[삼각다항식의 Bernstein 부등식](bernstein-trigonometric-inequality.md)과 합치면 도함수의 노름도 다른 지수로 옮겨 막을 수 있다. $s$ 번 미분한 $T^{(s)}$ 에 대해 $\Vert T^{(s)}\Vert_q\le Cn^{s+1/p-1/q}\Vert T\Vert_p$ 꼴이 성립하고, $s=0$ 이 Nikolskii 부등식이다[^1].

# 활용

- 함수 공간의 매장. 함수를 주파수 띠마다 나눈 조각은 띠의 폭이 정한 차수의 삼각다항식처럼 다룰 수 있다. 조각마다 이 부등식을 쓰면 작은 지수의 공간에서 큰 지수의 공간으로 옮길 때 띠의 폭의 거듭제곱만큼만 잃는다는 것이 나오고, [Besov 공간](besov-spaces.md)의 매장이 이 계산으로 이어진다.
- 계수로 최댓값 어림. $\Vert T\Vert_2$ 는 계수의 제곱합이므로 Fourier 계수만 알면 바로 계산된다. 이 부등식은 계수만으로 신호의 최댓값의 상한 $\sqrt{2n+1}\Vert T\Vert_2$ 를 준다.

[^1]: M. I. Ganzburg, M. Saucedo, S. Tikhonov, "Bernstein–Nikolskii inequality: optimality with respect to the smoothness parameter", arXiv:2403.13149.

# 연관 문서

## 선수지식

- [Fourier 급수](fourier-series.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis #signal_processing #theorem
