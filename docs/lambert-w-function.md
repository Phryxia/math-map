# Lambert W 함수

# 개요

**Lambert W 함수(Lambert W function)** 는 $we^w$ 의 역함수, 곧 $we^w=x$ 를 만족하는 $w$ 를 $x$ 의 함수로 본 것이다. $x^x=4$ 나 $xe^x=1$ 처럼 미지수가 지수와 바깥에 함께 있는 방정식은 로그를 취해도 미지수가 한쪽으로 모이지 않는다.

이런 방정식을 $we^w=c$ 꼴로 바꾸면 해가 $W(c)$ 로 적힌다. $W$ 는 초등함수가 아니지만 급수와 [Newton 법](newton-method.md)으로 값을 계산할 수 있는 함수다.

# 직관

$x^x=4$ 를 풀려고 양변에 로그를 취하면 $x\ln x=\ln 4$ 다. 미지수가 $x$ 와 $\ln x$ 두 곳에 남아 더 정리되지 않는다.

$x=e^{u}$ 로 두면 $x\ln x=ue^{u}$ 이므로 방정식은 $ue^{u}=\ln 4$ 가 된다. 이제 미지수가 $ue^u$ 라는 한 덩어리 안에만 있다. $ue^u$ 의 역함수를 $W$ 로 부르면 $u=W(\ln 4)$, $x=e^{W(\ln 4)}$ 다.

$\ln 4=2\ln 2$ 이고 $\ln 2\cdot e^{\ln 2}=2\ln 2$ 이므로 $W(\ln 4)=\ln 2$ 이고 $x=2$ 다. 실제로 $2^2=4$ 다. 대부분의 $c$ 에서는 $W(c)$ 가 이렇게 깔끔한 값이 아니어서, 이 값을 계산하는 방법이 따로 필요하다.

# 정의

[지수함수](exponential-function.md)로 만든 함수 $g(w)=we^w$ 는 $w=-1$ 에서 최솟값 $-1/e$ 를 갖고, $w\ge -1$ 에서 증가한다. **Lambert W 함수** 는 $x\ge -1/e$ 에 대해 다음을 만족하는 $w\ge -1$ 을 $W(x)$ 로 정한 함수다[^1].

$$
W(x)\thinspace e^{W(x)}=x
$$

$-1/e\lt x\lt 0$ 이면 $we^w=x$ 의 실수해가 하나 더 있고, 그 해는 $w\lt -1$ 에 있다. 이 해를 주는 함수를 $W\_{-1}$ 로, 위의 $W$ 를 $W\_0$ 으로 구별한다.

직관 절의 계산은 $W(2\ln 2)=\ln 2$ 다. $xe^x=1$ 의 해 $W(1)\approx 0.567143$ 은 오메가 상수(omega constant)라 부른다.

# 성질

## 도함수

$we^w=x$ 를 $x$ 로 미분하면 $W'(x)(1+W)e^W=1$ 이다. $e^W=x/W$ 를 넣으면 $x\ne 0$ 에서 다음이 나온다.

$$
W'(x)=\frac{W(x)}{x\thinspace(1+W(x))}
$$

$x=-1/e$ 에서 $W=-1$ 이므로 도함수가 무한대가 되고, 그래프는 이 점에서 수직으로 꺾여 $W\_{-1}$ 로 이어진다.

## 멱급수

$0$ 근처에서 다음 [멱급수](power-series.md)가 성립하고, 수렴반경은 $1/e$ 다.

$$
W(x)=\sum_{n\ge 1}\frac{(-n)^{n-1}}{n!}x^n=x-x^2+\frac32x^3-\frac83x^4+\cdots
$$

$w=xe^{-w}$ 이므로 [Lagrange 반전 공식](lagrange-inversion.md)에 $\varphi(w)=e^{-w}$ 를 넣으면 $x^n$ 의 계수가 $\frac1n\lbrack w^{n-1}\rbrack e^{-nw}=(-n)^{n-1}/n!$ 이다. 수렴반경이 $1/e$ 인 것은 $x=-1/e$ 가 가장 가까운 특이점이기 때문이다.

## 큰 값에서의 크기

$x\to\infty$ 에서 $W(x)=\ln x-\ln\ln x+o(1)$ 이다. $W$ 가 $\ln x$ 보다 조금 느리게 자라는 것은 $we^w$ 가 $e^w$ 보다 조금 빨리 자라기 때문이다.

## 계산

$W(c)$ 는 $f(w)=we^w-c$ 의 근이므로 Newton 법으로 구한다. 반복식은 다음과 같고, $c\gt 0$ 이면 $w_0=\ln(1+c)$ 에서 시작해 빠르게 수렴한다.

$$
w_{k+1}=w_k-\frac{w_ke^{w_k}-c}{(w_k+1)e^{w_k}}
$$

# 활용

- 이름 붙은 뿌리나무의 수. 정점 $n$ 개의 이름 붙은 뿌리나무 수의 지수생성함수 $T(z)$ 는 $T=ze^T$ 를 만족하므로 $T(z)=-W(-z)$ 다. 급수의 계수가 $n^{n-1}/n!$ 인 것이 위 멱급수에서 부호를 바꾼 것이다.
- 지연 미분방정식. $y'(t)=a\thinspace y(t-1)$ 에 $y=e^{\lambda t}$ 를 넣으면 $\lambda e^{\lambda}=a$ 이므로 $\lambda=W(a)$ 이고, 가지마다 해가 하나씩 나온다.
- 물리. 흑체 복사의 세기가 가장 큰 파장을 정하는 방정식 $x=5(1-e^{-x})$ 의 해는 $x=5+W(-5e^{-5})\approx 4.965$ 다.

[^1]: R. M. Corless, G. H. Gonnet, D. E. G. Hare, D. J. Jeffrey, D. E. Knuth, "On the Lambert W function", Advances in Computational Mathematics 5 (1996), 329–359.

# 연관 문서

## 선수지식

- [지수함수](exponential-function.md)
- [Lagrange 반전 공식](lagrange-inversion.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #combinatorics #complex_analysis
