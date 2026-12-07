# Grothendieck 부등식

# 개요

**Grothendieck 부등식(Grothendieck's inequality)** 은 행렬의 행과 열에 $\pm 1$ 을 붙여 얻는 최댓값과, $\pm 1$ 대신 단위벡터를 붙여 얻는 최댓값의 비가 행렬의 크기와 무관한 상수 이하라는 정리다. 부호 $n$ 개와 $m$ 개를 고르는 경우의 수는 $2^{n+m}$ 이어서 첫째 최댓값은 크기가 커지면 직접 구할 수 없지만, 둘째 최댓값은 [반정부호 계획법](semidefinite-programming.md)으로 다항시간에 구한다.

이 부등식은 계산할 수 있는 둘째 값이 첫째 값을 상수배 안에서 어림한다는 것을 보장하고, 벡터를 무작위 초평면으로 다시 부호로 바꾸는 방법까지 준다.

# 직관

다음 행렬 $A$ 에서 행 $i$ 에 $s_i\in\lbrace -1,1\rbrace$, 열 $j$ 에 $t_j\in\lbrace -1,1\rbrace$ 을 붙여 $\sum_{i,j}a\_{ij}s_it_j$ 를 크게 하려고 한다.

$$
A=\begin{pmatrix}1&1\cr 1&-1\end{pmatrix}
$$

합은 $s_1(t_1+t_2)+s_2(t_1-t_2)$ 이다. $t_1+t_2$ 와 $t_1-t_2$ 가운데 하나는 $0$ 이고 다른 하나는 $\pm 2$ 이므로 최댓값은 $2$ 다.

부호 대신 평면의 단위벡터 $x_1,x_2,y_1,y_2$ 를 붙이고 곱 $s_it_j$ 를 내적 $\langle x_i,y_j\rangle$ 로 바꾼다. $x_1=(1,0)$, $x_2=(0,1)$, $y_1=(1,1)/\sqrt 2$, $y_2=(1,-1)/\sqrt 2$ 로 두면 네 내적이 모두 $1/\sqrt 2$ 이고 부호를 붙인 합이 $4/\sqrt 2=2\sqrt 2$ 다.

부호는 $1$ 차원 단위벡터이므로 벡터로 바꾼 최댓값은 언제나 부호의 최댓값 이상이다. 이 예에서는 그 비가 $\sqrt 2$ 다. 행렬이 커질 때 이 비가 한없이 커질 수 있는지가 물음이고, Grothendieck 부등식은 그 비가 크기와 무관한 상수 이하라고 답한다. 알려진 상한은 $1.79$ 보다 작다.

# 정의

## 두 값

실수 $n\times m$ 행렬 $A=(a\_{ij})$ 에 대해 다음 두 값을 둔다.

$$
\Vert A\Vert\_{\infty\to 1}=\max_{s_i,t_j\in\lbrace -1,1\rbrace}\sum_{i,j}a\_{ij}s_it_j,\qquad \mathrm{SDP}(A)=\sup\sum_{i,j}a\_{ij}\langle x_i,y_j\rangle
$$

둘째 상한은 실 [Hilbert 공간](hilbert-spaces.md)의 단위벡터 $x_1,\dots,x_n,y_1,\dots,y_m$ 전체에 걸친다. 벡터가 $n+m$ 개이므로 $\mathbb R^{n+m}$ 에서 잡아도 같다. $\mathrm{SDP}$(semidefinite programming)라는 이름은 내적들의 [Gram 행렬](gram-matrix.md)을 변수로 하면 이 값이 반정부호 계획의 최적값이 되기 때문에 붙었다.

$\Vert A\Vert\_{\infty\to 1}$ 은 $A$ 를 $\ell^\infty_m$ 에서 $\ell^1_n$ 으로 가는 작용소로 본 노름과 같다. 직관 절의 행렬에서는 $\Vert A\Vert\_{\infty\to 1}=2$, $\mathrm{SDP}(A)\ge 2\sqrt 2$ 다.

## Grothendieck 상수

모든 $n,m$ 과 모든 실수 행렬 $A$ 에서 $\mathrm{SDP}(A)\le K\Vert A\Vert\_{\infty\to 1}$ 이 성립하는 가장 작은 $K$ 를 **Grothendieck 상수(Grothendieck constant)** $K_G$ 라 한다.

# 성질

## Grothendieck 부등식

정리(Grothendieck)[^1]. $K_G$ 는 유한하다. 행렬 꼴의 진술은 Lindenstrauss 와 Pełczyński 가 정리했다[^2].

직관 절의 예에서 $K_G\ge\sqrt 2$ 다. Krivine 은 다음 상한을 증명했다[^3].

$$
K_G\le\frac{\pi}{2\ln(1+\sqrt 2)}\approx 1.782
$$

Braverman, Makarychev, Makarychev, Naor 는 $K_G$ 가 이 값보다 엄격히 작음을 보였다[^4].

## Grothendieck 항등식

$g$ 가 표준정규분포를 따르는 무작위 벡터이고 $u,v$ 가 단위벡터이면 다음이 성립한다.

$$
\mathbb E\bigl\lbrack\mathrm{sign}\langle g,u\rangle\thinspace\mathrm{sign}\langle g,v\rangle\bigr\rbrack=\frac{2}{\pi}\arcsin\langle u,v\rangle
$$

$u,v$ 사이의 각이 $\theta$ 이면, $g$ 에 수직인 초평면이 $u$ 와 $v$ 를 가르는 확률이 $\theta/\pi$ 이다. 그래서 기댓값은 $1-2\theta/\pi$ 이고, $\theta=\pi/2-\arcsin\langle u,v\rangle$ 를 넣으면 위 식이 나온다.

## Krivine 상한의 증명

$c=\ln(1+\sqrt 2)$ 로 두면 $\sinh c=1$ 이다. 단위벡터 $x_i,y_j$ 가 주어지면 다음 성질의 단위벡터 $x_i',y_j'$ 을 만든다.

$$
\langle x_i',y_j'\rangle=\sin\bigl(c\langle x_i,y_j\rangle\bigr)
$$

$a_k=\sqrt{c^{2k+1}/(2k+1)!}$ 로 두고 $x'=\bigoplus_k a_k\thinspace x^{\otimes(2k+1)}$, $y'=\bigoplus_k(-1)^ka_k\thinspace y^{\otimes(2k+1)}$ 로 잡는다. $\langle x',y'\rangle$ 은 $\sin(c\langle x,y\rangle)$ 의 Taylor 급수이고, 두 벡터의 길이는 다음과 같이 $1$ 이다.

$$
\Vert x'\Vert^2=\Vert y'\Vert^2=\sum_k\frac{c^{2k+1}}{(2k+1)!}=\sinh c=1
$$

$s_i=\mathrm{sign}\langle g,x_i'\rangle$, $t_j=\mathrm{sign}\langle g,y_j'\rangle$ 로 부호를 뽑는다. $\vert c\langle x_i,y_j\rangle\vert\le c\lt\pi/2$ 이므로 항등식에서 $\mathbb E\lbrack s_it_j\rbrack=(2c/\pi)\langle x_i,y_j\rangle$ 이다. 부호의 합은 언제나 $\Vert A\Vert\_{\infty\to 1}$ 이하이므로 다음이 나온다.

$$
\frac{2c}{\pi}\sum_{i,j}a\_{ij}\langle x_i,y_j\rangle=\mathbb E\Bigl\lbrack\sum_{i,j}a\_{ij}s_it_j\Bigr\rbrack\le\Vert A\Vert\_{\infty\to 1}
$$

## 양의 반정부호 행렬

$A$ 가 $n\times n$ 양의 반정부호 행렬이고 행과 열에 같은 부호 $s_i=t_i$, 같은 벡터 $x_i=y_i$ 를 붙이면 비는 $\pi/2$ 이하다[^5]. $X=(\langle x_i,x_j\rangle)$ 에 대해 성분마다 $\arcsin$ 을 취한 행렬에서 $X$ 를 뺀 것이 양의 반정부호이므로, 무작위 초평면으로 뽑은 부호의 기댓값이 $(2/\pi)\sum a\_{ij}\langle x_i,x_j\rangle$ 이상이다.

# 활용

- 절단 노름의 근사. 행렬의 절단 노름(cut norm)은 행 집합과 열 집합을 골라 그 부분행렬의 성분 합의 절댓값을 최대로 한 값이고 $\Vert A\Vert\_{\infty\to 1}$ 과 상수배 안에서 같다. Alon 과 Naor 는 반정부호 계획과 Krivine 의 반올림으로 절단 노름을 상수배 안에서 다항시간에 어림했고[^6], 이것이 [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)의 약한 판본인 Frieze–Kannan 분할(weak regularity partition)을 다항시간에 찾는 데 쓰인다.
- 최대 절단. [최대 절단](max-cut.md)의 Goemans–Williamson 반올림은 같은 항등식으로 벡터를 부호로 바꾼다. 최대 절단은 $s_i=t_i$ 인 이차식 문제이고, Grothendieck 부등식은 행과 열의 부호를 따로 고르는 이분 판본이다.
- 양자 상관. [Bell 부등식](bell-inequality.md)의 CHSH(Clauser–Horne–Shimony–Holt) 놀이에서 고전 전략의 값 $2$ 와 양자 전략의 값 $2\sqrt 2$ 는 직관 절의 행렬에 대한 $\Vert A\Vert\_{\infty\to 1}$ 과 $\mathrm{SDP}(A)$ 다. Tsirelson 은 두 사람의 답의 곱으로 점수를 매기는 놀이에서 양자 값이 고전 값의 $K_G$ 배 이하임을 보였다[^7].

[^1]: A. Grothendieck, "Résumé de la théorie métrique des produits tensoriels topologiques", Boletim da Sociedade de Matemática de São Paulo 8 (1953), 1–79.
[^2]: J. Lindenstrauss, A. Pełczyński, "Absolutely summing operators in Lp-spaces and their applications", Studia Mathematica 29 (1968), 275–326.
[^3]: J.-L. Krivine, "Constantes de Grothendieck et fonctions de type positif sur les sphères", Advances in Mathematics 31 (1979), 16–30.
[^4]: M. Braverman, K. Makarychev, Y. Makarychev, A. Naor, "The Grothendieck constant is strictly smaller than Krivine's bound", Forum of Mathematics, Pi 1 (2013), e4.
[^5]: Y. Nesterov, "Semidefinite relaxation and nonconvex quadratic optimization", Optimization Methods and Software 9 (1998), 141–160.
[^6]: N. Alon, A. Naor, "Approximating the cut-norm via Grothendieck's inequality", SIAM Journal on Computing 35 (2006), 787–803.
[^7]: B. S. Tsirelson, "Quantum analogues of the Bell inequalities. The case of two spatially separated domains", Journal of Soviet Mathematics 36 (1987), 557–570.

# 연관 문서

## 선수지식

- [Hilbert 공간](hilbert-spaces.md)
- [반정부호 계획법](semidefinite-programming.md)

## 더 알아보기

- [절대합 작용소](absolutely-summing-operators.md)
- [XOR 놀이](xor-games.md)

#functional_analysis #optimization #complexity #probability
