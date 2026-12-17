# Hankel 행렬

# 개요

**Hankel 행렬(Hankel matrix)** 은 $(i,j)$ 성분이 $i+j$ 에만 의존해서 오른쪽 위에서 왼쪽 아래로 가는 대각선마다 값이 같은 행렬이다. 측정값 $1,1,2,3,5,8$ 을 받았을 때 이 수열이 앞의 두 항으로 다음 항을 정하는 규칙을 따르는지 알고 싶다고 하자.

수열을 한 칸씩 밀어 가며 행으로 쌓으면 Hankel 행렬이 되고, 그 행렬의 계수가 수열이 따르는 가장 짧은 점화식의 길이다.

# 직관

수열 $1,1,2,3,5$ 를 길이 $3$ 인 창으로 한 칸씩 밀어 행으로 쌓으면 다음 행렬이 된다.

$$
H=\begin{pmatrix}1&1&2\cr 1&2&3\cr 2&3&5\end{pmatrix}
$$

$\det H=1\cdot 1-1\cdot(-1)+2\cdot(-1)=0$ 이고, 왼쪽 위 $2\times 2$ 행렬식은 $1$ 이다. $H$ 의 계수는 $2$ 다.

$H$ 에 $(1,1,-1)$ 을 곱하면 행마다 연속한 세 항에서 셋째를 뺀 합이 나오고 모두 $0$ 이다. 행렬의 핵에 있는 이 벡터가 다음 점화식의 계수다.

$$
h_{n+2}=h_{n+1}+h_n
$$

계수가 $2$ 이므로 길이 $1$ 인 점화식 $h_{n+1}=ch_n$ 은 없다.

# 정의

수열 $h_0,h_1,h_2,\dots$ 에 대해 $(i,j)$ 성분이 $h_{i+j}$ 인 $m\times n$ 행렬을 **Hankel 행렬** 이라 한다. 성분의 첨자는 $0$ 부터 센다. 행과 열이 끝없이 이어지는 것을 무한 Hankel 행렬이라 한다.

직관 절의 $H$ 는 $h=(1,1,2,3,5)$ 로 만든 $3\times 3$ Hankel 행렬이다. 행의 순서를 뒤집으면 성분이 $i-j$ 에만 의존하는 [Toeplitz 행렬](toeplitz-matrices.md)이 된다.

# 성질

## Kronecker 정리

무한 Hankel 행렬의 계수가 유한한 $r$ 인 것과, [생성함수](generating-functions.md), 곧 $n\ge 0$ 에 걸친 $h_nz^{-n-1}$ 들의 합이 극점을 중복도까지 세어 $r$ 개 가진 유리함수인 것이 동치다. 이것을 **Kronecker 정리(Kronecker's theorem)** 라 한다.

유리함수인 것은 수열이 $n=0$ 부터 차수 $r$ 인 [선형 점화식](linear-recurrences.md)을 만족하는 것과 같다. 점화식이 있으면 $r+1$ 번째 열부터 각 열이 앞의 $r$ 개 열의 일차결합이라 계수가 $r$ 이하이고, 최소 점화식의 차수가 정확히 $r$ 이면 앞의 $r$ 개 열이 일차독립이다. Fibonacci 수열의 생성함수는 분모가 $z^2-z-1$ 이라 극점이 두 개다.

## 적률 행렬

$h_n$ 이 실수 위 확률측도 $\mu$ 의 적률 $\int x^n\thinspace d\mu$ 이면 모든 벡터 $c$ 에서 다음 부등식이 성립하므로 Hankel 행렬은 양의 준정부호다.

$$
c^{\mathsf T}Hc=\int\Bigl(\sum c_ix^i\Bigr)^2\thinspace d\mu\ge 0
$$

합은 $H$ 의 행 번호 $i$ 전체에 걸친다.

역으로 모든 Hankel 행렬이 양의 준정부호인 수열은 적률 수열이고, 이것이 [Hamburger 적률 문제](hamburger-moment-problem.md)의 답이다.

표준정규분포의 적률 $1,0,1,0,3$ 으로 만든 $3\times 3$ Hankel 행렬의 행렬식은 $3-1=2$ 로 양수다.

## 나쁜 조건수

$h_n=1/(n+1)$ 은 $\lbrack 0,1\rbrack$ 위 균등분포의 적률이고, 이 수열의 Hankel 행렬이 [Hilbert 행렬](hilbert-matrix.md) $1/(i+j+1)$ 이다. $5\times 5$ Hilbert 행렬의 조건수는 약 $4.8\times 10^5$ 이고, 크기가 커지면 지수적으로 커진다. 단항식 $1,x,x^2,\dots$ 이 $\lbrack 0,1\rbrack$ 에서 서로 거의 평행해서 생기는 현상이다.

## 빠른 곱셈

Hankel 행렬과 벡터의 곱은 두 수열의 합성곱의 일부다. [고속 Fourier 변환](fft.md)으로 $n\times n$ Hankel 행렬과 벡터의 곱을 $O(n\log n)$ 에 계산한다.

# 활용

- [최소 실현](minimal-realization.md). 선형계의 임펄스 응답으로 만든 Hankel 행렬의 계수가 같은 응답을 내는 상태공간 모형의 가장 작은 차원이다.
- [균형 절단](balanced-truncation.md). 안정한 계의 Hankel 연산자의 특이값을 Hankel 특이값이라 하고, 작은 Hankel 특이값에 해당하는 상태를 버린다.
- [Nehari 정리](nehari-theorem.md). 유계 함수로 근사할 때의 최소 거리가 Hankel 연산자의 노름과 같다.
- 지수 신호의 분해. 측정값을 Hankel 행렬로 쌓고 핵이나 특이값 분해로 점화식의 계수를 구해, 신호를 감쇠하는 지수함수의 합으로 쓴다.

# 연관 문서

## 선수지식

- [행렬](matrices.md)
- [생성함수](generating-functions.md)

## 더 알아보기

- [Hilbert 행렬](hilbert-matrix.md)

#linear_algebra #combinatorics #analysis
