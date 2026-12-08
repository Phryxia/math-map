# Cauchy 곱

# 개요

**Cauchy 곱(Cauchy product)** 은 두 급수를 곱할 때 번호의 합이 같은 항의 곱끼리 모아 만든 급수다. $\sum a_n=A$ 와 $\sum b_n=B$ 를 곱하면 $a_ib_j$ 꼴의 곱이 무한히 많이 생기고, 이것을 어떤 순서로 더해야 $AB$ 가 나오는지는 정해져 있지 않다. Cauchy 곱은 $i+j=n$ 인 곱을 한 항으로 묶어 순서를 정하고, 한쪽 급수가 절대수렴하면 그 합이 $AB$ 라는 것을 보장한다.

# 직관

[지수함수](exponential-function.md)의 급수 두 개를 곱한다.

$$
e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!},\qquad e^y=\sum_{n=0}^{\infty}\frac{y^n}{n!}
$$

두 급수를 다항식처럼 곱하면 $x^ky^m/(k!\thinspace m!)$ 꼴의 곱이 모든 $k,m$ 에 대해 나온다. 차수 $k+m$ 이 같은 것끼리 모으면 차수 $n$ 의 묶음은 다음과 같다.

$$
\sum_{k=0}^{n}\frac{x^k}{k!}\cdot\frac{y^{n-k}}{(n-k)!}=\frac{1}{n!}\sum_{k=0}^{n}\binom{n}{k}x^ky^{n-k}=\frac{(x+y)^n}{n!}
$$

묶음을 차수 순으로 더하면 $e^{x+y}$ 의 급수다. 이 묶는 방법이 곱의 합 $e^xe^y$ 를 주면 지수법칙 $e^xe^y=e^{x+y}$ 가 나온다. 지수함수의 급수는 모든 $x$ 에서 절대수렴하므로 성질 절의 Mertens 의 곱 정리에 따라 실제로 그렇다.

# 정의

두 급수 $\sum_{n\ge 0}a_n$ 과 $\sum_{n\ge 0}b_n$ 의 Cauchy 곱은 다음 $c_n$ 을 항으로 하는 급수 $\sum_{n\ge 0}c_n$ 이다.

$$
c_n=\sum_{k=0}^{n}a_kb_{n-k}=a_0b_n+a_1b_{n-1}+\cdots+a_nb_0
$$

직관 절에서는 $a_k=x^k/k!$, $b_m=y^m/m!$ 이고 $c_n=(x+y)^n/n!$ 이다. $a_n=x^n$, $b_n=y^n$ 인 [멱급수](power-series.md)에서는 $c_n$ 이 $x^n$ 의 계수들의 합성곱이므로, 두 멱급수의 곱의 계수가 Cauchy 곱의 항이다.

# 성질

## Mertens 의 곱 정리

$\sum a_n=A$ 가 절대수렴하고 $\sum b_n=B$ 가 수렴하면 Cauchy 곱은 $AB$ 로 수렴한다[^1]. 이것을 Mertens 의 곱 정리(Mertens' theorem on Cauchy products)라 한다.

증명의 요지. 부분합을 $A_N$, $B_N$, $C_N$ 으로 쓰고 $e_m=B_m-B$ 로 두면 다음이 성립한다.

$$
C_N=\sum_{k=0}^{N}a_kB_{N-k}=A_NB+\sum_{k=0}^{N}a_ke_{N-k}
$$

첫째 항은 $AB$ 로 간다. 둘째 항에서 $N-k$ 가 큰 항은 $\vert e_{N-k}\vert$ 가 작고 $\sum\vert a_k\vert$ 가 유한하므로 합이 작다. $N-k$ 가 작은 항은 개수가 정해져 있고 $a_k\to 0$, $e_m$ 은 유계이므로 $0$ 으로 간다.

## 절대수렴이 빠진 반례

두 급수가 모두 조건수렴이면 Cauchy 곱이 발산할 수 있다. $a_n=b_n=(-1)^n/\sqrt{n+1}$ 은 교대급수 판정으로 수렴한다. Cauchy 곱의 항은 다음과 같다.

$$
c_n=(-1)^n\sum_{k=0}^{n}\frac{1}{\sqrt{(k+1)(n-k+1)}}
$$

두 수 $k+1$ 과 $n-k+1$ 의 합이 $n+2$ 이므로, [산술-기하 평균 부등식](am-gm-inequality.md)에 따라 두 수의 곱의 제곱근은 $(n+2)/2$ 이하다. 그래서 합의 각 항은 $2/(n+2)$ 이상이다. 항이 $n+1$ 개이므로 $\vert c_n\vert\ge 2(n+1)/(n+2)\ge 1$ 이다. 항이 $0$ 으로 가지 않으므로 Cauchy 곱은 발산한다.

## Abel 의 곱 정리

$\sum a_n=A$, $\sum b_n=B$, $\sum c_n=C$ 가 모두 수렴하면 $C=AB$ 다. 세 급수를 계수로 한 멱급수는 $\vert x\vert\lt 1$ 에서 절대수렴하므로 Mertens 의 곱 정리에 따라 곱셈이 성립한다. 멱급수의 Abel 정리(Abel's theorem)로 $x\to 1^-$ 의 극한을 취하면 $C=AB$ 가 나온다.

## Cesàro 평균

$\sum a_n=A$ 와 $\sum b_n=B$ 가 수렴하기만 하면 Cauchy 곱이 발산하더라도 그 부분합 $C_N$ 의 Cesàro 평균은 $AB$ 로 간다[^2]. 반례 절의 급수에서도 $C_N$ 의 평균은 $AB$ 로 간다. Cesàro 평균이 수렴하는 수열의 극한을 바꾸지 않는다는 것은 [Silverman–Toeplitz 정리](silverman-toeplitz-theorem.md)의 예다.

# 활용

- [생성함수](generating-functions.md)의 곱. 두 생성함수의 곱의 계수가 Cauchy 곱의 항이므로, 두 종류의 대상을 합쳐 크기 $n$ 을 만드는 방법의 수가 곱의 $x^n$ 계수다.
- 정수값 확률변수의 합. 독립인 두 확률변수가 값 $k$ 를 가질 확률이 $a_k$, $b_k$ 이면 합이 $n$ 일 확률은 $c_n$ 이다.
- 지수함수의 지수법칙. 직관 절의 계산이 지수함수의 덧셈 법칙의 증명이다.

[^1]: F. Mertens, "Ueber die Multiplicationsregel für zwei unendliche Reihen", Journal für die reine und angewandte Mathematik 79 (1875), 182–184. 교과서 서술은 W. Rudin, *Principles of Mathematical Analysis*, 3rd ed., McGraw-Hill, 1976, Theorem 3.50.
[^2]: E. Cesàro, "Sur la multiplication des séries", Bulletin des Sciences Mathématiques 14 (1890), 114–120. G. H. Hardy, *Divergent Series*, Oxford, 1949, 10장.

# 연관 문서

## 선수지식

- [급수의 수렴판정](series-convergence.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #combinatorics #probability
