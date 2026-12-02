# Leja 점

# 개요

**Leja 점(Leja points)** 은 보간 마디를 하나씩 더해 갈 때, 새 마디를 이미 고른 마디들까지의 거리의 곱이 가장 큰 자리에 놓아 만든 점의 수열이다. 함수를 [다항식 보간](polynomial-interpolation.md)으로 근사하면서 정확도가 모자라 마디를 하나 더하려고 한다. 마디를 고르게 늘어놓으면 차수가 높아질 때 구간 끝에서 오차가 커지고, Chebyshev 마디는 차수마다 마디 전체가 바뀌어 앞서 계산한 값을 버려야 한다.

Leja 점은 앞의 마디를 그대로 두고 하나씩 더하면서도, 마디가 Chebyshev 마디처럼 구간 끝 쪽에 빽빽하게 놓인다. 그래서 Newton 꼴 보간에 마디를 하나씩 더하며 차수를 올릴 수 있다.

# 직관

구간 $\lbrack -1,1\rbrack$ 에서 첫 마디를 $z_0=1$ 로 둔다. 둘째 마디는 $\lvert z-1\rvert$ 가 가장 큰 $z_1=-1$ 이다.

셋째 마디는 $\lvert z-1\rvert\lvert z+1\rvert=1-z^2$ 이 가장 큰 $z_2=0$ 이다. 넷째 마디는 $\lvert z\rvert(1-z^2)$ 이 가장 큰 자리이고, $z=\pm 1/\sqrt3$ 에서 같은 값이므로 그 가운데 하나 $z_3=-0.5774$ 를 고른다.

같은 계산을 이어 가면 다음 마디는 $0.6587$, $-0.8393$, $0.8700$ 이다. 새 마디는 이미 있는 마디들 사이의 가장 넓은 틈에 들어가되, 마디에서 먼 쪽인 구간 끝에 가까운 틈을 먼저 채운다.

# 정의

$K$ 를 복소평면의 콤팩트 집합이라 한다. $z_0\in K$ 를 $\lvert z_0\rvert=\max_{z\in K}\lvert z\rvert$ 로 고르고, $n\ge 1$ 이면 다음을 만족하는 $z_n\in K$ 를 고른다.

$$
\prod\_{j=0}^{n-1}\lvert z_n-z_j\rvert=\max\_{z\in K}\prod\_{j=0}^{n-1}\lvert z-z_j\rvert
$$

이렇게 고른 수열 $z_0,z_1,\dots$ 를 $K$ 의 **Leja 수열(Leja sequence)** 이라 하고, 그 원소를 Leja 점이라 한다. 최댓값을 주는 $z$ 가 여럿이면 아무것이나 고른다. 직관 절은 $K=\lbrack -1,1\rbrack$ 이다.

# 성질

## 극한 분포

$K$ 의 로그 용량(logarithmic capacity)을 $\mathrm{cap}(K)$ 라 하면 다음이 성립한다[^1].

$$
\lim\_{n\to\infty}\Bigl(\prod\_{j=0}^{n-1}\lvert z_n-z_j\rvert\Bigr)^{1/n}=\mathrm{cap}(K)
$$

또 처음 $n$ 개 점에 질량 $1/n$ 씩 준 분포는 $K$ 의 평형 측도(equilibrium measure)로 수렴한다. $K=\lbrack -1,1\rbrack$ 이면 $\mathrm{cap}(K)=1/2$ 이고, 평형 측도의 밀도는 $1/(\pi\sqrt{1-x^2})$ 이다. [Chebyshev 다항식](chebyshev-polynomials.md)의 근도 같은 밀도로 분포하므로, Leja 점은 고정된 마디 수 없이 Chebyshev 마디와 같은 배치를 얻는다.

## Lebesgue 상수

$K=\lbrack -1,1\rbrack$ 의 Leja 점 처음 $n$ 개로 보간할 때의 Lebesgue 상수(Lebesgue constant), 곧 보간 연산자의 최대 노름은 $n$ 에 대해 지수보다 느리게 자란다[^2]. 그래서 $K$ 근방에서 해석적인 함수는 Leja 점에서의 보간 다항식이 $K$ 위에서 지수적으로 빠르게 수렴한다. 고르게 놓은 마디는 Lebesgue 상수가 지수적으로 자란다.

## Newton 꼴의 안정성

Newton 꼴 보간 다항식은 마디를 하나 더할 때 항 하나만 더한다.

$$
p_n(z)=p\_{n-1}(z)+c_n\prod\_{j=0}^{n-1}(z-z_j)
$$

마디를 Leja 순서로 놓으면 곱 $\prod\_{j\lt n}\lvert z-z_j\rvert$ 이 $K$ 위에서 지나치게 커지거나 작아지지 않아, 계수 $c_n$ 을 차분몫으로 구하는 계산과 다항식 값의 계산에서 반올림 오차가 덜 커진다[^3]. 마디 집합이 미리 정해져 있어도 그 마디들을 Leja 순서로 다시 늘어놓아 같은 효과를 얻는다.

# 활용

- 차수를 올려 가는 보간과 구적. 오차가 목표보다 작아질 때까지 Leja 점을 하나씩 더하며 Newton 꼴 보간 다항식과 그 적분을 갱신한다. 앞서 계산한 함숫값은 버리지 않고 그대로 쓴다.
- [혼합 GMRES 방법](hybrid-gmres.md)과 Richardson 반복([정지 반복법](stationary-iterative-methods.md)). 잔차 다항식의 근을 Leja 순서로 늘어놓아 근 하나씩 곱하는 중간 단계의 다항식이 고윳값 영역에서 너무 커지지 않게 한다.
- 고차원 희소 격자. 한 변수의 Leja 점은 차수를 하나 올릴 때 점이 하나만 늘어나므로, 이것을 변수마다 쓴 희소 격자는 수준을 올릴 때 새로 계산할 점이 적다.

[^1]: F. Leja, "Sur certaines suites liées aux ensembles plans et leur application à la représentation conforme", *Annales Polonici Mathematici* 4 (1957), 8–13.
[^2]: R. Taylor, V. Totik, "Lebesgue constants for Leja points", *IMA Journal of Numerical Analysis* 30 (2010), 462–486.
[^3]: L. Reichel, "Newton interpolation at Leja points", *BIT* 30 (1990), 332–346.

# 연관 문서

## 선수지식

- [다항식 보간](polynomial-interpolation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #algorithms #complex_analysis
