# Schauder 기저

# 개요

**Schauder 기저(Schauder basis)** 는 [Banach 공간](banach-spaces.md)의 모든 원소를 정해진 벡터들의 수렴하는 급수로 한 가지 방법으로 쓰게 하는 벡터열이다. 수열 $(1,1/2,1/3,\dots)$ 를 단위벡터 $e_1,e_2,\dots$ 의 무한합으로 쓰려고 하면, 앞의 $N$ 항만 더한 근사가 원래 수열에 가까워지는지가 거리를 재는 방법에 따라 달라진다. Schauder 기저는 이 근사가 공간의 노름으로 수렴할 것을 요구하고, 그런 벡터열이 있는 공간에서는 원소를 계수의 수열로 다룬다.

# 직관

수열 $x=(1,1/2,1/3,\dots)$ 를 [Lᵖ 공간](lp-spaces.md)의 한 경우인 $\ell^2$ 의 원소로 본다. $e_n$ 을 $n$ 번째 성분만 $1$ 인 수열이라 하고 $e_n/n$ 을 $n=1$ 부터 $N$ 까지 더한 벡터를 $S_N$ 이라 하면, $x-S_N$ 은 $N$ 번째 뒤의 성분만 남은 수열이다. 그 노름은 다음 값이다.

$$
\Vert x-S_N\Vert_2=\Bigl(\sum\frac1{n^2}\Bigr)^{1/2}
$$

합은 $n=N+1$ 부터 $\infty$ 까지 걸치고, 이 값은 $N\to\infty$ 에서 $0$ 으로 간다. 그래서 $\ell^2$ 에서 $x$ 는 $e_n/n$ 들의 급수와 같다. 같은 계산을 모든 항이 $1$ 인 수열 $y=(1,1,1,\dots)$ 에 최댓값 노름으로 하면, $y-S_N$ 은 $N$ 번째 뒤의 성분이 모두 $1$ 이어서 노름이 늘 $1$ 이다. 최댓값 노름의 공간 $\ell^\infty$ 에서는 $y$ 가 단위벡터의 급수로 쓰이지 않는다.

무한차원 공간에서 "기저" 는 유한 일차결합이 아니라 노름으로 수렴하는 급수로 원소를 적는 벡터열이다. 그런 벡터열이 있는지, 더하는 순서를 바꿔도 수렴하는지는 공간마다 다르다.

# 정의

## Schauder 기저

Banach 공간 $X$ 의 벡터열 $(e_n)$ 이 있고, 모든 $x\in X$ 에 대해 스칼라열 $(a_n)$ 이 하나뿐으로 존재해 다음 급수가 노름으로 수렴한다고 하자.

$$
x=\sum a_ne_n
$$

합은 $n=1$ 부터 $\infty$ 까지 걸친다. 이때 $(e_n)$ 을 **Schauder 기저** 라 한다.

$1\le p\lt\infty$ 에서 단위벡터열은 $\ell^p$ 의 Schauder 기저이고, $a_n$ 은 $x$ 의 $n$ 번째 성분이다. 수렴하는 수열의 극한이 $0$ 인 수열들의 공간 $c_0$ 에서도 단위벡터열이 Schauder 기저다.

## 좌표 범함수와 기저 상수

$a_n$ 을 $x$ 에 대응시키는 함수를 $e_n^\ast$ 로 쓰고 **좌표 범함수(coordinate functional)** 라 한다. $x$ 의 급수에서 앞 $N$ 항까지 더한 벡터를 $P_Nx$ 로 쓰고, $P_N$ 을 **부분합 사영(partial sum projection)** 이라 한다. 그 항은 $e_n^\ast(x)e_n$ 이다. $\ell^2$ 에서 $P_N$ 은 $N$ 번째 뒤의 성분을 $0$ 으로 바꾸는 사상이다.

$K=\sup_N\Vert P_N\Vert$ 를 **기저 상수(basis constant)** 라 한다. 아래 성질 절의 정리가 $K$ 가 유한함을 보인다. $\ell^p$ 와 $c_0$ 의 단위벡터열은 $K=1$ 이다.

## 무조건 기저

Schauder 기저 $(e_n)$ 에서 모든 $x$ 의 급수가 항의 순서를 어떻게 바꿔도 수렴하면 $(e_n)$ 을 **무조건 기저(unconditional basis)** 라 한다. 이것은 각 항 $a_ne_n$ 에 부호 $\varepsilon_n\in\lbrace -1,1\rbrace$ 를 곱한 급수가 모든 부호열에 대해 수렴하는 것과 동치다. $\ell^p$ 의 단위벡터열은 부호를 바꿔도 노름이 같으므로 무조건 기저다.

# 성질

## 좌표 범함수의 연속성

Schauder 기저의 부분합 사영은 유계이고 $\sup_N\Vert P_N\Vert\lt\infty$ 다. 그래서 $e_n^\ast$ 도 유계 선형범함수다. Banach 가 증명했다[^1].

증명은 새 노름 $\vert\vert\vert x\vert\vert\vert=\sup_N\Vert P_Nx\Vert$ 를 두는 데서 시작한다. 급수가 수렴하므로 이 값은 유한하고 $\Vert x\Vert\le\vert\vert\vert x\vert\vert\vert$ 다. 이 노름으로도 $X$ 가 완비임을 계수열의 Cauchy 성으로 확인한다. 항등사상이 두 완비 노름 사이의 연속 전단사이므로 [열린 사상 정리](open-mapping-theorem.md)로 역도 연속이고, $\Vert P_Nx\Vert\le\vert\vert\vert x\vert\vert\vert\le C\Vert x\Vert$ 다.

무조건 기저에서는 같은 논법으로 상수 $K_u$ 가 있어 모든 부호열에 대해 다음 부등식이 성립한다.

$$
\Bigl\Vert\sum\varepsilon_na_ne_n\Bigr\Vert\le K_u\Bigl\Vert\sum a_ne_n\Bigr\Vert
$$

두 합은 모든 $n$ 에 걸친다. $K_u$ 를 **무조건 상수(unconditional constant)** 라 한다.

## 분리 가능성과 기저 문제

Schauder 기저가 있는 공간은 분리 가능하다. 계수가 유리수인 유한합 전체가 셀 수 있는 조밀 집합이다. 직관 절의 $\ell^\infty$ 는 분리 가능하지 않으므로 어떤 Schauder 기저도 갖지 않는다.

모든 분리 가능한 Banach 공간이 Schauder 기저를 갖는지는 Banach 가 물은 기저 문제(basis problem)였다. Enflo 는 [근사 성질](approximation-property.md)이 없는 분리 가능한 Banach 공간을 만들어 부정적으로 답했다[^2]. Schauder 기저가 있는 공간은 근사 성질을 가지므로 그 공간은 기저가 없다.

## Haar 계

$[0,1)$ 위의 Haar 계는 상수함수 $h_0=1$ 과, 이진 구간 $I=\lbrack k2^{-j},(k+1)2^{-j})$ 의 왼쪽 절반에서 $1$, 오른쪽 절반에서 $-1$, 밖에서 $0$ 인 함수 $h_I$ 들을 구간이 긴 것부터 늘어놓은 것이다. $1\le p\lt\infty$ 에서 Haar 계는 $L^p\lbrack 0,1)$ 의 Schauder 기저이고 기저 상수가 $1$ 이다. 앞의 $N$ 항까지의 합 $P_Nf$ 는 $[0,1)$ 을 이진 구간 몇 개로 나누고 각 조각에서 $f$ 의 평균을 취한 계단함수이기 때문이다.

$f(x)=x$ 이면 $h_0$ 의 계수는 평균 $1/2$ 이고 $h_{\lbrack 0,1)}$ 의 계수는 다음 값이다.

$$
\int_0^{1/2}x\thinspace dx-\int_{1/2}^1x\thinspace dx=\frac18-\frac38=-\frac14
$$

$P_2f=1/2-h_{\lbrack 0,1)}/4$ 는 $[0,1/2)$ 에서 $1/4$, $[1/2,1)$ 에서 $3/4$ 이고, 두 반쪽에서 $f$ 의 평균이다.

$1\lt p\lt\infty$ 에서 Haar 계는 무조건 기저다. 부분합 $P_Nf$ 들은 이진 구간으로 만든 여과에 대한 [martingale](martingales.md)이고, 각 항의 부호를 바꾼 급수는 그 martingale 의 변환이다. [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md) 문서의 Burkholder 부등식이 무조건 상수를 $\max(p,p/(p-1))-1$ 이하로 누르고, 이 값이 최선이다[^3]. $p=1$ 에서 Haar 계는 무조건 기저가 아니다.

## 삼각함수계

$1\lt p\lt\infty$ 에서 삼각함수계 $e^{inx}$ 를 $0,1,-1,2,-2,\dots$ 의 순서로 늘어놓으면 $L^p\lbrack 0,2\pi\rbrack$ 의 Schauder 기저다. 부분합 사영이 고르게 유계라는 것은 [Fourier 급수](fourier-series.md)의 부분합이 $L^p$ 에서 고르게 유계라는 M. Riesz 의 정리(M. Riesz theorem)다. 삼각함수계가 무조건 기저인 것은 $p=2$ 뿐이다. $p=1$ 에서는 부분합이 고르게 유계가 아니어서 Schauder 기저도 아니다.

# 활용

- 콤팩트 작용소의 근사. Schauder 기저가 있는 공간 $X$ 로 가는 [콤팩트 작용소](compact-operators.md) $T$ 는 $\Vert P_NT-T\Vert\to 0$ 이어서 유한 계수 작용소의 노름 극한이다. 콤팩트 집합 위에서 $P_N$ 이 고르게 항등사상으로 수렴하기 때문이다.
- 계수의 선택. 무조건 기저에서는 계수 일부를 $0$ 으로 바꾼 급수가 늘 수렴하고, 그 노름은 원래 노름의 $K_u$ 배 이하다. [웨이블릿 변환](wavelet-transform.md)에서 작은 계수를 버리는 문턱값 처리가 이 성질을 쓴다.
- 함수 공간의 분류. Haar 계로 $L^p$ $(1\lt p\lt\infty)$ 의 노름을 Haar 계수의 제곱함수로 적는 것이 이진 [Littlewood–Paley 이론](littlewood-paley.md)이다. $L^1\lbrack 0,1\rbrack$ 과 $C\lbrack 0,1\rbrack$ 은 어떤 무조건 기저도 갖지 않으므로 무조건 기저가 있는 공간과 구별된다[^4].

[^1]: S. Banach, *Théorie des opérations linéaires*, Monografie Matematyczne 1, Warszawa (1932).
[^2]: P. Enflo, "A counterexample to the approximation problem in Banach spaces", Acta Mathematica 130 (1973), 309–317.
[^3]: D. L. Burkholder, "Boundary value problems and sharp inequalities for martingale transforms", Annals of Probability 12 (1984), 647–702.
[^4]: F. Albiac, N. J. Kalton, *Topics in Banach Space Theory*, 2nd ed., Springer (2016), 3장.

# 연관 문서

## 선수지식

- [Banach 공간](banach-spaces.md)
- [Lᵖ 공간](lp-spaces.md)

## 더 알아보기

- [근사 성질](approximation-property.md)
- [James 기저 정리](james-basis-theorem.md)

#functional_analysis #analysis #probability
