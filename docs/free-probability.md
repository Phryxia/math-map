# 자유확률

# 개요

**자유확률(free probability)** 은 곱의 순서를 바꾸면 값이 달라지는 [확률변수](random-variables.md)를 다루는 확률론이다. 큰 무작위 [행렬](matrices.md) $A,B$ 의 [고윳값](eigenvalues.md) 분포를 각각 알 때 $A+B$ 의 고윳값 분포를 구하려 하면, 행렬의 곱이 교환하지 않아 보통의 독립 변수처럼 분포를 [합성곱](convolution.md)할 수 없다. 자유확률은 이런 행렬 쌍이 크기가 커질 때 만족하는 자유독립이라는 조건을 세우고, 그 조건에서 합의 분포를 계산하는 규칙을 준다.

# 직관

독립인 확률변수 $X,Y$ 의 합의 분포는 합성곱이다. 적률은 $E\lbrack(X+Y)^n\rbrack$ 을 전개한 뒤 혼합항을 다음처럼 쪼개면 나온다.

$$
E\lbrack X^aY^b\rbrack=E\lbrack X^a\rbrack E\lbrack Y^b\rbrack
$$

같은 일을 큰 무작위 행렬 두 개에 한다. $A,B$ 가 $N\times N$ 대칭행렬이고 각자의 고윳값 분포가 정해져 있을 때 $A+B$ 의 고윳값 분포를 구하려 한다. 기댓값의 자리에는 규격화한 대각합 $\tau(M)=N^{-1}\mathrm{tr}\thinspace M$ 을 둔다. 행렬은 교환하지 않으므로 $\tau\lbrack(A+B)^n\rbrack$ 을 전개하면 $\tau(ABAB)$ 처럼 번갈아 나오는 항이 남고, 이 항은 $\tau(A^2)\tau(B^2)$ 로 쪼개지지 않는다.

$A$ 와 $B$ 의 고유벡터가 서로 무작위한 방향을 향하면 그 항의 값을 계산할 수 있다. $N\to\infty$ 에서 다음이 된다.

$$
\tau(ABAB)=\tau(A)^2\tau(B^2)+\tau(A^2)\tau(B)^2-\tau(A)^2\tau(B)^2
$$

평균이 $0$ 인 경우 이 값은 $0$ 이다. $A,B$ 가 교환하는 독립 변수였다면 $ABAB=A^2B^2$ 여서 같은 항이 $\tau(A^2)\tau(B^2)$ 였을 것이다. 독립일 때 혼합적률이 곱으로 쪼개지던 자리에 다른 규칙이 들어선 것이고, 그 규칙을 적률로 적은 것이 [비교차 분할](noncrossing-partitions.md)의 합이다.

# 정의

## 비교환 확률공간

단위원을 갖는 대수 $\mathcal A$ 와 선형함수 $\tau:\mathcal A\to\mathbb C$ 가 $\tau(1)=1$ 을 만족하는 쌍 $(\mathcal A,\tau)$ 를 **비교환 확률공간(non-commutative probability space)** 이라 한다. $\mathcal A$ 의 원소를 확률변수라 부르고 $\tau(a^n)$ 을 적률이라 한다. $\mathcal A$ 가 교환하는 함수들의 대수이고 $\tau$ 가 적분이면 보통의 확률공간이다. $2\times2$ 행렬 전체에 대각합의 절반 $\tau(M)=\mathrm{tr}\thinspace M/2$ 를 준 쌍도 비교환 확률공간이고, $M=\mathrm{diag}(1,-1)$ 이면 $\tau(M)=0$, $\tau(M^2)=1$ 이다.

## 자유독립

부분대수 $\mathcal A_1,\mathcal A_2\subset\mathcal A$ 가 **자유독립(free independence)** 이라는 것은, 번갈아 고른 원소들의 중심화된 곱의 $\tau$ 값이 $0$ 이라는 뜻이다. $a_1,\dots,a_k$ 가 번갈아 두 부분대수에서 오고 각각 $\tau(a_i)=0$ 이면 다음이 성립한다.

$$
\tau(a_1a_2\cdots a_k)=0
$$

자유군 $F_2$ 의 군대수에서 $\tau$ 를 항등원의 계수로 두면, 생성원 $u$ 와 $v$ 가 각각 생성하는 부분대수는 자유독립이다. $\tau(u)=\tau(v)=0$ 이고 $uvuv$ 는 항등원이 아니므로 $\tau(uvuv)=0$ 이다. 직관 절의 큰 행렬 $A,B$ 는 $N\to\infty$ 에서 이 조건을 만족한다.

## 자유 누적량

적률 $m_n=\tau(a^n)$ 에 대해 비교차 분할의 합으로 정의되는 수열 $\kappa_n$ 을 $a$ 의 **자유 누적량(free cumulant)** 이라 한다.

$$
m_n=\sum_{\pi\in\mathrm{NC}(n)}\prod_{V\in\pi}\kappa_{\vert V\vert}
$$

$\mathrm{NC}(n)$ 은 $\lbrace 1,\dots,n\rbrace$ 의 비교차 분할 전체이고, 각 분할의 블록 $V$ 마다 크기에 맞는 누적량을 곱한다. $m_1=\kappa_1$, $m_2=\kappa_2+\kappa_1^2$ 이다. $\kappa_2=1$ 이고 나머지가 모두 $0$ 이면 두 원소짜리 블록만 남는다. $\lbrace1,2,3,4\rbrace$ 의 짝 분할 셋 가운데 $\lbrace1,3\rbrace\lbrace2,4\rbrace$ 가 교차하므로 $m_4=2$ 다. 교차를 허용하는 고전 누적량에서는 같은 조건이 $m_4=3$ 을 준다.

# 성질

## 혼합 자유 누적량

두 변수가 자유독립인 것은 혼합 자유 누적량이 모두 $0$ 인 것과 같다[^1]. 따라서 자유독립인 변수의 합에서는 자유 누적량이 더해진다.

## R 변환

$a$ 의 R 변환(R-transform)을 자유 누적량의 [생성함수](generating-functions.md)로 둔다.

$$
R_a(z)=\sum_{n\ge 1}\kappa_nz^{n-1}
$$

$a$ 와 $b$ 가 자유독립이면 다음이 성립한다.

$$
R_{a+b}(z)=R_a(z)+R_b(z)
$$

고전 확률에서 누적량의 생성함수인 로그 특성함수가 독립인 합에서 더해지는 것에 대응한다. 분포는 Cauchy 변환(Cauchy transform) $G_a(z)=\tau\bigl((z-a)^{-1}\bigr)$ 로 적는다. $R$ 은 $G$ 의 역함수에서 $1/z$ 를 뺀 것이다.

$$
R_a(z)=G_a^{-1}(z)-\frac1z
$$

반원분포는 $\kappa_2=1$ 만 남으므로 $R(z)=z$ 다.

## 자유 중심극한정리

$a_1,a_2,\dots$ 가 자유독립이고 평균 $0$, 분산 $1$ 이면 $(a_1+\dots+a_n)/\sqrt n$ 의 분포가 [Wigner 반원법칙](wigner-semicircle.md)의 반원분포로 수렴한다.

자유 누적량이 더해지므로 $n$ 개를 더한 합의 $k$ 번째 자유 누적량은 $n\kappa_k$ 다. 변수를 $\sqrt n$ 으로 나누면 $k$ 번째 누적량에 $n^{-k/2}$ 가 곱해진다.

$$
\kappa_k\Bigl(\frac{a_1+\dots+a_n}{\sqrt n}\Bigr)=n^{1-k/2}\kappa_k
$$

$k=1$ 은 평균이 $0$ 이어서 $0$ 이고, $k=2$ 에서 $1$ 로 남으며 $k\ge 3$ 에서 $0$ 으로 간다. $\kappa_2$ 만 $0$ 이 아닌 분포가 반원분포다. 고전 [중심극한정리](central-limit-theorem.md)에서 같은 계산이 [정규분포](normal-distribution.md)를 주는 것과 다른 점은 분할의 범위뿐이다.

## 자유 합성곱

자유독립인 두 변수의 합의 분포를 두 분포의 자유 합성곱(free convolution) $\mu\boxplus\nu$ 라 한다. $R$ 변환의 덧셈이 이 연산을 계산한다. 반원분포는 자유 합성곱에서 안정분포다. 고전 합성곱에서는 정규분포가 이 성질을 갖는다.

## 무작위 행렬과의 대응

고유벡터의 방향이 서로 무작위한 두 큰 대칭행렬은 $N\to\infty$ 에서 자유독립이 된다[^2]. 그래서 두 행렬의 합의 고윳값 분포가 각 분포의 자유 합성곱으로 나온다. 직관 절의 $\tau(ABAB)$ 계산이 이 수렴의 가장 짧은 경우다.

# 활용

- 두 큰 행렬의 합이나 신호에 잡음을 더한 행렬의 고윳값 분포를 $R$ 변환의 덧셈으로 계산한다. [Marchenko–Pastur 법칙](marchenko-pastur.md)도 자유 곱셈 합성곱(free multiplicative convolution)으로 다시 얻는다.
- 자유군의 [von Neumann 대수](von-neumann-algebras.md)를 자유독립인 생성원으로 적고, 자유 엔트로피(free entropy)와 자유 차원(free dimension)으로 그 대수를 구분한다.
- 관측 행렬의 고윳값 가운데 어느 것이 잡음의 분포를 벗어나는지를 자유 합성곱이 예측한 경계로 판정한다.
- 비교차 분할의 격자 구조에 대한 항등식이 자유 누적량의 관계식으로 옮겨지고, 그 반대 방향으로 세기 문제의 답이 나온다.

[^1]: R. Speicher, "Multiplicative functions on the lattice of non-crossing partitions and free convolution", Mathematische Annalen **298** (1994), 611–628.

[^2]: D. Voiculescu, "Limit laws for random matrices and free products", Inventiones Mathematicae **104** (1991), 201–220.

# 연관 문서

## 선수지식

- [비교차 분할](noncrossing-partitions.md)
- [Wigner 반원법칙](wigner-semicircle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #combinatorics #functional_analysis
