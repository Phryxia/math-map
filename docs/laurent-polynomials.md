# Laurent 다항식

# 개요

**Laurent 다항식(Laurent polynomial)** 은 변수의 음의 거듭제곱도 허용한 다항식, 곧 $x^{-2}+3+5x$ 처럼 지수가 정수인 단항식 유한 개를 더한 식이다. $\cos\theta$ 와 $\cos 2\theta$ 가 섞인 식을 곱해 정리하려 하면 삼각함수의 곱셈 공식을 거듭 써야 한다.

$z=e^{i\theta}$ 로 두면 $\cos\theta=(z+z^{-1})/2$ 이고, 이런 식은 $z$ 의 Laurent 다항식이 되어 곱셈이 지수의 덧셈으로 바뀐다.

# 직관

$\cos^2\theta$ 를 $\cos 2\theta$ 로 적으려 한다. $z=e^{i\theta}$ 이면 $z^{-1}=e^{-i\theta}$ 이고 $\cos\theta=(z+z^{-1})/2$ 이므로 다음이 나온다.

$$
\cos^2\theta=\frac{(z+z^{-1})^2}{4}=\frac{z^2+2+z^{-2}}{4}
$$

$z^2+z^{-2}=2\cos 2\theta$ 이므로 $\cos^2\theta=(1+\cos 2\theta)/2$ 다. 전개에서 쓴 것은 $z^m\cdot z^n=z^{m+n}$ 뿐이고, 지수가 음수여도 다항식의 곱과 같은 방법으로 계산된다.

# 정의

## Laurent 다항식환

가환환 $R$ 위의 Laurent 다항식은 정수 $n$ 마다 계수 $a_n\in R$ 를 주되 유한 개만 $0$ 이 아닌 형식적 합 $\sum_{n\in\mathbb Z}a_nx^n$ 이다. 덧셈은 계수별로, 곱셈은 $x^mx^n=x^{m+n}$ 과 분배법칙으로 정한다. 이 환을 $R\lbrack x,x^{-1}\rbrack$ 로 쓴다.

직관 절의 $z+z^{-1}$ 과 $z^2+2+z^{-2}$ 는 $\mathbb C\lbrack z,z^{-1}\rbrack$ 의 원소다.

## 여러 변수

$R\lbrack x_1^{\pm1},\dots,x_n^{\pm1}\rbrack$ 은 지수 벡터 $a\in\mathbb Z^n$ 마다 단항식 $x^a=x_1^{a_1}\cdots x_n^{a_n}$ 을 두고 그 유한 일차결합을 모은 환이다. 계수가 $0$ 이 아닌 지수 벡터의 집합을 **지지집합(support)** 이라 한다.

# 성질

## 국소화로서의 Laurent 다항식환

$R\lbrack x,x^{-1}\rbrack$ 은 [다항식환](polynomial-rings.md) $R\lbrack x\rbrack$ 을 곱셈 집합 $\lbrace 1,x,x^2,\dots\rbrace$ 로 [국소화](localization-rings.md)한 환이다. 모든 원소가 $f\in R\lbrack x\rbrack$ 와 $k\ge 0$ 으로 $f(x)/x^k$ 꼴이고, 개요의 예는 다음과 같다.

$$
x^{-2}+3+5x=\frac{1+3x^2+5x^3}{x^2}
$$

같은 이유로 $R\lbrack x,x^{-1}\rbrack$ 은 정수의 덧셈군 $\mathbb Z$ 의 [군환](group-rings.md)이다.

체 $k$ 위의 $k\lbrack x,x^{-1}\rbrack$ 은 주 아이디얼 정역의 국소화이므로 주 아이디얼 정역이다.

## 가역원

$R$ 이 정역이면 $R\lbrack x,x^{-1}\rbrack$ 의 가역원은 $ux^n$ 꼴뿐이다. 여기서 $u$ 는 $R$ 의 가역원이고 $n$ 은 정수다.

0 이 아닌 $f$ 에서 가장 큰 지수와 가장 작은 지수의 차를 $\mathrm{span}(f)$ 라 하면, 정역에서는 두 끝의 계수의 곱이 $0$ 이 아니어서 $\mathrm{span}(fg)=\mathrm{span}(f)+\mathrm{span}(g)$ 다. $fg=1$ 이면 두 값이 모두 $0$ 이라 $f$ 와 $g$ 가 단항식이다. $\mathbb Z\lbrack t,t^{-1}\rbrack$ 의 가역원은 $\pm t^n$ 이다.

## 대칭인 Laurent 다항식

$f(x^{-1})=f(x)$ 를 만족하는 Laurent 다항식은 $x+x^{-1}$ 의 다항식이다. $x^n+x^{-n}$ 이 $x+x^{-1}$ 의 정수 계수 다항식이라는 것을 $n$ 에 대한 귀납법으로 보이면 된다. 다음 식이 그 귀납 단계다.

$$
x^{n+1}+x^{-n-1}=(x+x^{-1})(x^n+x^{-n})-(x^{n-1}+x^{-n+1})
$$

$x=e^{i\theta}$ 를 넣으면 $\cos n\theta$ 가 $\cos\theta$ 의 다항식이라는 것이 된다.

# 활용

- 매듭 불변량. [Alexander 다항식](alexander-polynomial.md)은 $\mathbb Z\lbrack t,t^{-1}\rbrack$ 의 원소이고, 가역원 $\pm t^n$ 을 곱하는 것만큼의 차이를 빼고 정해진다.
- 클러스터 변수. [클러스터 대수](cluster-algebras.md)의 Laurent 현상(Laurent phenomenon)은 변이로 얻는 모든 변수가 처음 변수들의 Laurent 다항식이라는 정리다.
- 해의 개수. [Bernstein–Kushnirenko 정리](bernstein-kushnirenko.md)는 계수가 일반적인 $n$ 변수 Laurent 다항식 $n$ 개의 공통 해의 개수를 지지집합의 볼록 껍질의 혼합 부피로 센다.
- 무한 급수. 양의 지수 쪽으로 무한히 많은 항을 허용하면 [형식적 Laurent 급수](formal-laurent-series.md)의 체가 되고, Laurent 다항식은 그 체에서 $t$ 진 거리로 조밀하다.
- 유한 길이 신호. 유한 개의 표본만 $0$ 이 아닌 신호의 [z 변환](z-transform.md)은 $z$ 의 Laurent 다항식이다.

# 연관 문서

## 선수지식

- [다항식환](polynomial-rings.md)
- [환의 국소화](localization-rings.md)

## 더 알아보기

- [클러스터 대수](cluster-algebras.md)
- [Bernstein–Kushnirenko 정리](bernstein-kushnirenko.md)
- [형식적 Laurent 급수](formal-laurent-series.md)

#ring_theory #algebra #combinatorics
