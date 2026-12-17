# Hilbert 행렬

# 개요

**Hilbert 행렬(Hilbert matrix)** 은 $(i,j)$ 성분이 $1/(i+j-1)$ 인 정사각행렬이다. 구간 $\lbrack 0,1\rbrack$ 에서 함수 $x^2$ 에 가장 가까운 직선을 구하려고 하면, 직선의 두 계수가 이 행렬을 계수로 하는 연립방정식의 해로 나온다.

차수를 올려 다항식으로 근사하면 같은 꼴의 행렬이 커지고, 행렬이 커질수록 우변의 작은 오차가 계수에서 크게 벌어진다. Hilbert 행렬은 이 벌어짐이 얼마나 빨리 커지는지 정확히 계산되는 예라서, 연립방정식 풀이의 정확도를 시험하는 데 쓰인다.

# 직관

$\lbrack 0,1\rbrack$ 에서 $x^2$ 를 직선 $c_0+c_1x$ 로 근사한다. 두 그래프 사이 거리의 제곱을 구간 전체에서 적분한 값을 가장 작게 하는 $c_0$, $c_1$ 을 찾는다.

$$
E(c_0,c_1)=\int_0^1\bigl(c_0+c_1x-x^2\bigr)^2\thinspace dx
$$

$E$ 를 $c_0$ 과 $c_1$ 로 각각 미분해 $0$ 으로 놓는다. $\int_0^1x^k\thinspace dx=1/(k+1)$ 이므로 다음 연립방정식이 나온다.

$$
\begin{pmatrix}1&1/2\cr 1/2&1/3\end{pmatrix}\begin{pmatrix}c_0\cr c_1\end{pmatrix}=\begin{pmatrix}1/3\cr 1/4\end{pmatrix}
$$

해는 $c_0=-1/6$, $c_1=1$ 이고, 가장 가까운 직선은 $x-1/6$ 이다. 계수 행렬의 성분은 $x^i$ 와 $x^j$ 를 곱해 적분한 값 $1/(i+j+1)$ 이다.

이차식 $c_0+c_1x+c_2x^2$ 로 $\lbrack 0,1\rbrack$ 위의 어떤 함수를 근사하면 같은 방법으로 $3\times 3$ 행렬이 나온다. 이 행렬의 역행렬을 구하면 다음 등식이 나온다.

$$
\begin{pmatrix}1&1/2&1/3\cr 1/2&1/3&1/4\cr 1/3&1/4&1/5\end{pmatrix}^{-1}=\begin{pmatrix}9&-36&30\cr -36&192&-180\cr 30&-180&180\end{pmatrix}
$$

우변의 둘째 성분이 적분을 계산하다 $0.001$ 틀리면 계수는 역행렬의 둘째 열에 $0.001$ 을 곱한 만큼, 곧 $(-0.036,\thinspace 0.192,\thinspace -0.18)$ 만큼 움직인다. 우변의 오차가 $c_1$ 에서 $192$ 배가 된다.

배율이 커지는 이유는 $\lbrack 0,1\rbrack$ 에서 $x^4$ 와 $x^5$ 의 그래프가 거의 겹친다는 데 있다. 두 함수를 벡터로 보고 위의 적분을 내적으로 쓰면 사잇각의 코사인은 다음 값이다.

$$
\frac{1/10}{\sqrt{(1/9)(1/11)}}=\frac{\sqrt{99}}{10}\approx 0.995
$$

거의 평행한 두 방향의 결합으로 함수를 적으면, 결합 계수는 함수의 작은 차이에도 크게 바뀐다.

# 정의

$n\times n$ **Hilbert 행렬** $H_n=(h_{ij})$ 은 $(i,j)$ 성분이 다음 값인 행렬이다.

$$
h_{ij}=\frac{1}{i+j-1}
$$

여기서 $i$ 와 $j$ 는 $1$ 부터 $n$ 까지다. 직관 절의 두 계수 행렬이 $H_2$ 와 $H_3$ 이다. $H_n$ 은 $\lbrack 0,1\rbrack$ 위의 내적 $\langle f,g\rangle=\int_0^1fg\thinspace dx$ 에 대한 단항식 $1,x,\dots,x^{n-1}$ 의 [Gram 행렬](gram-matrix.md)이고, 수열 $1,1/2,1/3,\dots$ 으로 만든 [Hankel 행렬](hankel-matrices.md)이다. 이 수열은 $\lbrack 0,1\rbrack$ 위 균등분포의 적률 $\int_0^1x^k\thinspace dx$ 다.

# 성질

## 양의 정부호성

$H_n$ 은 양의 정부호다. 벡터 $c$ 의 성분을 계수로 하는 다항식을 다음 $p$ 로 둔다.

$$
p(x)=c_1+c_2x+\cdots+c_nx^{n-1}
$$

$c\ne 0$ 이면 $p$ 가 $0$ 이 아니므로 다음 값이 양수다.

$$
c^{\mathsf T}H_nc=\int_0^1p(x)^2\thinspace dx
$$

## 행렬식

$H_n$ 은 성분이 $1/(x_i-y_j)$ 꼴인 [Cauchy 행렬](cauchy-matrices.md)에서 $x_i=i$, $y_j=1-j$ 인 경우다. Cauchy 행렬의 [행렬식](determinants.md) 공식에 넣으면 다음 두 식이 나온다[^1].

$$
\begin{gathered}
\det H_n=\frac{c_n^4}{c_{2n}} \cr
c_n=1!\thinspace 2!\cdots(n-1)!
\end{gathered}
$$

$n=2$ 이면 $c_2=1$, $c_4=1!\thinspace 2!\thinspace 3!=12$ 이므로 $\det H_2=1/12$ 이고, 직접 계산한 $1/3-1/4$ 와 같다. $n=3$ 이면 $\det H_3=2^4/34560=1/2160$ 이다.

## 정수 역행렬

역행렬을 $H_n^{-1}=(g_{ij})$ 로 적으면 그 성분은 모두 정수이고, 다음 식으로 주어진다[^1].

$$
g_{ij}=(-1)^{i+j}(i+j-1)\binom{n+i-1}{n-j}\binom{n+j-1}{n-i}\binom{i+j-2}{i-1}^2
$$

$n=2$ 이면 역행렬은 $4$, $-6$, $-6$, $12$ 를 성분으로 한다. 역행렬 성분을 모두 더하면 $n^2$ 이다. 직관 절의 $H_3^{-1}$ 에서 아홉 성분의 합이 $9$ 다.

## 노름의 상한

모든 $n$ 에서 2 노름이 $\Vert H_n\Vert_2\lt\pi$ 이고, $n\to\infty$ 일 때 $\pi$ 에 다가간다. 무한 Hilbert 행렬이 수열 공간 $\ell^2$ 위의 유계 작용소이고 노름이 $\pi$ 라는 [Hilbert 부등식](hilbert-inequality.md)에서 나온다. $h_{11}=1$ 이므로 $\Vert H_n\Vert_2\ge 1$ 이다.

## 조건수의 증가

$H_n$ 은 대칭이고 양의 정부호이므로 2 노름 조건수는 가장 큰 [고윳값](eigenvalues.md)을 가장 작은 고윳값으로 나눈 값이다. 가장 큰 고윳값은 $1$ 과 $\pi$ 사이에 있으므로, 조건수가 커지는 것은 가장 작은 고윳값이 $0$ 으로 가기 때문이다.

조건수는 다음 비율로 커진다[^2]. $C$ 는 $n$ 에 의존하지 않는 상수다.

$$
\begin{gathered}
\kappa_2(H_n)\approx C\frac{(1+\sqrt2)^{4n}}{\sqrt n} \cr
(1+\sqrt2)^4\approx 34
\end{gathered}
$$

| 크기 | 2 노름 조건수 |
| --- | --- |
| 2 | 약 $19.3$ |
| 3 | 약 $524$ |
| 5 | 약 $4.8\times 10^5$ |
| 10 | 약 $1.6\times 10^{13}$ |

크기가 하나 늘 때마다 조건수가 30 배 넘게 커진다. 배정밀도의 단위 반올림은 약 $1.1\times 10^{-16}$ 이므로, $H_{10}x=b$ 를 [후방 오차 분석](backward-error-analysis.md)에서 말하는 후방 안정인 방법으로 풀어도 해의 유효숫자 16 자리 가운데 13 자리쯤을 잃는다.

# 활용

- [행렬 분해](matrix-factorizations.md)의 시험 행렬. 역행렬과 행렬식을 정확히 알고 조건수가 크기만으로 정해지므로, LU 분해(lower-upper decomposition)와 Cholesky 분해로 푼 해의 오차를 참값과 비교하는 데 쓴다. 다만 $H_n$ 의 성분 $1/3$, $1/5$ 는 이진 부동소수점으로 정확히 적히지 않아서, 저장하는 순간 이미 다른 행렬이 된다.
- 다항식 최소제곱 근사. 직관 절의 연립방정식은 단항식 기저를 쓴 정규방정식이다. [직교다항식](orthogonal-polynomials.md)을 기저로 쓰면 Gram 행렬이 대각행렬이 되어 계수를 하나씩 따로 구한다. $\lbrack 0,1\rbrack$ 로 옮긴 [Legendre 다항식](legendre-polynomials.md)이 그 기저다.
- 적률 문제. $H_n$ 은 균등분포의 적률로 만든 Hankel 행렬이라, 적률에서 분포를 복원하는 계산이 이 행렬의 조건수 때문에 차수가 높으면 수치적으로 불안정하다.

[^1]: M.-D. Choi, "Tricks or treats with the Hilbert matrix", *American Mathematical Monthly* 90 (1983), 301–312.
[^2]: J. Todd, "The condition of the finite segments of the Hilbert matrix", *National Bureau of Standards Applied Mathematics Series* 39 (1954), 109–116.

# 연관 문서

## 선수지식

- [행렬 분해](matrix-factorizations.md)
- [Gram 행렬](gram-matrix.md)
- [Hankel 행렬](hankel-matrices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #analysis #algorithms
