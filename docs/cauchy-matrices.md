# Cauchy 행렬

# 개요

**Cauchy 행렬(Cauchy matrix)** 은 수 두 묶음 $x_1,\dots,x_m$ 과 $y_1,\dots,y_n$ 을 골라 $(i,j)$ 성분을 $1/(x_i-y_j)$ 로 둔 행렬이다. 극이 $0$ 과 $1$ 에 있는 분수식 $c_1/x+c_2/(x-1)$ 가운데 $x=2$ 와 $x=3$ 에서 값이 모두 $1$ 인 것을 찾으면, 두 계수가 이 꼴의 행렬을 계수로 하는 연립방정식의 해로 나온다.

Cauchy 행렬은 행렬식과 역행렬이 두 묶음의 차의 곱으로 바로 적히므로, 이런 연립방정식을 소거 없이 푼다.

# 직관

$f(x)=c_1/x+c_2/(x-1)$ 이 $f(2)=1$, $f(3)=1$ 을 만족해야 하므로 다음 연립방정식이 나온다.

$$
\begin{pmatrix}1/2&1\cr 1/3&1/2\end{pmatrix}\begin{pmatrix}c_1\cr c_2\end{pmatrix}=\begin{pmatrix}1\cr 1\end{pmatrix}
$$

첫 식에서 $c_2=1-c_1/2$ 를 둘째 식에 넣으면 $c_1/12=1/2$ 이므로 $c_1=6$, $c_2=-2$ 다. $f(x)=6/x-2/(x-1)$ 이고, $f(2)=3-2=1$, $f(3)=2-1=1$ 이다.

계수 행렬의 $(i,j)$ 성분은 $i$ 번째 점 $2$ 또는 $3$ 에서 $j$ 번째 극 $0$ 또는 $1$ 을 뺀 값의 역수다. 이 행렬의 [행렬식](determinants.md)은 $1/4-1/3=-1/12$ 다.

$-1/12$ 의 분자와 분모는 점과 극의 차로 적힌다. 분모 $12$ 는 점과 극의 차 네 개 $2,1,3,2$ 의 곱이다. 분자 $-1$ 은 두 점의 차 $3-2$ 와 두 극의 차 $0-1$ 의 곱이다.

# 정의

$x_1,\dots,x_m$ 이 서로 다르고, $y_1,\dots,y_n$ 이 서로 다르고, 모든 $i,j$ 에서 $x_i\ne y_j$ 라 한다. 성분이 다음 값인 $m\times n$ 행렬을 **Cauchy 행렬** 이라 한다.

$$
C_{ij}=\frac{1}{x_i-y_j}
$$

직관 절의 계수 행렬은 $x=(2,3)$, $y=(0,1)$ 인 $2\times 2$ Cauchy 행렬이다. 행과 열을 몇 개씩 골라 만든 부분행렬은 고른 $x_i$ 와 $y_j$ 로 만든 Cauchy 행렬이다.

# 성질

## Cauchy 행렬식

정사각 Cauchy 행렬의 행렬식은 다음 값이다. 이것을 **Cauchy 행렬식(Cauchy determinant)** 이라 한다[^1].

$$
\det C=\frac{\prod(x_j-x_i)(y_i-y_j)}{\prod(x_i-y_j)}
$$

분자의 곱은 $i\lt j$ 인 모든 쌍에, 분모의 곱은 모든 $i,j$ 에 걸친다. 직관 절의 행렬에서 분자는 $(3-2)(0-1)=-1$, 분모는 $2\cdot 1\cdot 3\cdot 2=12$ 다.

증명은 분모를 곱해 다항식으로 바꾸는 데서 시작한다. $\det C$ 에 모든 $x_i-y_j$ 의 곱을 곱하면 $x$ 와 $y$ 의 다항식이 된다. 두 $x_i$ 가 같거나 두 $y_j$ 가 같으면 두 행이나 두 열이 같아져 이 다항식이 $0$ 이므로, 분자의 차들로 나누어떨어진다. 두 다항식의 차수가 $n(n-1)$ 로 같으므로 상수배만 남고, 상수는 $n$ 에 대한 귀납법으로 $1$ 임을 보인다.

정의의 가정에서 분자와 분모가 모두 $0$ 이 아니므로 정사각 Cauchy 행렬은 가역이다. 부분행렬도 Cauchy 행렬이므로, 정사각 부분행렬도 전부 가역이다.

## 역행렬

$A(t)$ 를 모든 $t-x_k$ 의 곱, $B(t)$ 를 모든 $t-y_k$ 의 곱으로 둔다. 그러면 $n\times n$ Cauchy 행렬의 역행렬 $C^{-1}=(d_{ij})$ 는 다음 식으로 주어진다[^1].

$$
d_{ij}=\frac{A(y_i)\thinspace B(x_j)}{(y_i-x_j)\thinspace A'(x_j)\thinspace B'(y_i)}
$$

직관 절의 행렬에 넣으면 다음 역행렬이 나온다.

$$
C^{-1}=\begin{pmatrix}-6&12\cr 4&-6\end{pmatrix}
$$

우변 $(1,1)$ 에 곱하면 $(6,-2)$ 이고, 직관 절의 $c_1$, $c_2$ 와 같다. 공식은 [부분분수 분해](partial-fraction-decomposition.md)의 유수 계산에서 나온다. $1/A(t)$ 를 부분분수로 쓰면 $1/(t-x_j)$ 의 계수가 $1/A'(x_j)$ 이다.

## 변위 계수

$D_x=\mathrm{diag}(x_1,\dots,x_n)$, $D_y=\mathrm{diag}(y_1,\dots,y_n)$ 이라 하면 다음 등식이 성립한다.

$$
D_xC-CD_y=\mathbf 1\mathbf 1^{\mathsf T}
$$

좌변의 $(i,j)$ 성분은 $(x_i-y_j)/(x_i-y_j)=1$ 이다. 우변은 성분이 모두 $1$ 인 계수 $1$ 행렬이고, 이 계수를 **변위 계수(displacement rank)** 라 한다. 이 꼴을 쓰는 Gauss 소거는 행렬 전체 대신 생성 벡터만 갱신하므로, $n\times n$ Cauchy 계를 $O(n^2)$ 연산으로 푼다[^2]. 일반 행렬의 소거는 $O(n^3)$ 이다.

## 양의 정부호인 경우

$x_1,\dots,x_n$ 이 서로 다른 양수이면 성분이 $1/(x_i+x_j)$ 인 행렬은 양의 정부호다. $y_j=-x_j$ 로 둔 Cauchy 행렬이다. 양수 $a$, $b$ 에서 다음 등식이 성립한다.

$$
\frac{1}{a+b}=\int_0^\infty e^{-ta}e^{-tb}\thinspace dt
$$

따라서 벡터 $c\ne 0$ 에서 다음 값이 양수다.

$$
c^{\mathsf T}Cc=\int_0^\infty\Bigl(\sum c_ie^{-tx_i}\Bigr)^2\thinspace dt
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. $x_i=i-1/2$ 이면 성분이 $1/(i+j-1)$ 이 되어 [Hilbert 행렬](hilbert-matrix.md)이 나온다.

# 활용

- Hilbert 행렬의 행렬식과 정수 역행렬. 위의 두 공식에 $x_i=i$, $y_j=1-j$ 를 넣어 얻는다.
- 최대 거리 분리 부호(maximum distance separable code, MDS code). 유한체 위 Cauchy 행렬 $C$ 로 생성 행렬 $\lbrack I\mid C\rbrack$ 를 만들면, 정사각 부분행렬이 모두 가역이라 어느 $k$ 개의 열도 일차독립이다. 그래서 최소거리가 Singleton 한계(Singleton bound)의 등호를 이룬다. [Reed–Solomon 부호](reed-solomon-codes.md)를 저장 장치의 지움 복구에 쓰는 Cauchy Reed–Solomon 부호가 이 구성이다.
- 유리함수 보간. 극 $y_1,\dots,y_n$ 을 정한 분수식, 곧 $c_j/(x-y_j)$ 들의 합을 $n$ 개 점의 값에 맞추는 문제가 Cauchy 계이고, 계수는 위의 역행렬 공식으로 바로 적힌다.

[^1]: A. L. Cauchy, "Mémoire sur les fonctions alternées et sur les sommes alternées", *Exercices d'analyse et de physique mathématique* 2 (1841), 151–159.
[^2]: I. Gohberg, T. Kailath, V. Olshevsky, "Fast Gaussian elimination with partial pivoting for matrices with displacement structure", *Mathematics of Computation* 64 (1995), 1557–1576.

# 연관 문서

## 선수지식

- [행렬식](determinants.md)
- [부분분수 분해](partial-fraction-decomposition.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algebra #algorithms
