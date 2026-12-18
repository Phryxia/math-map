# Vandermonde 행렬

# 개요

**Vandermonde 행렬(Vandermonde matrix)** 은 수 몇 개를 골라 각 수의 거듭제곱 $1,x,x^2,\dots$ 를 한 행씩 늘어놓은 행렬이다. 세 점 $(1,2)$, $(2,3)$, $(3,6)$ 을 모두 지나는 이차식 $a+bx+cx^2$ 을 찾으면 미지수 셋의 연립방정식 셋이 나오고, 그 계수 행렬이 이 꼴이다.

Vandermonde 행렬의 행렬식은 고른 수들의 차를 모두 곱한 값이다. 이 공식으로 점들의 $x$ 좌표가 서로 다르기만 하면 연립방정식을 풀지 않고도 해가 하나뿐임을 안다.

# 직관

$a+bx+cx^2$ 이 $(1,2)$, $(2,3)$, $(3,6)$ 을 지나야 하므로 $x$ 에 $1,2,3$ 을 넣어 다음 연립방정식을 얻는다.

$$
\begin{gathered}
a+b+c=2\cr
a+2b+4c=3\cr
a+3b+9c=6
\end{gathered}
$$

첫 식을 둘째와 셋째 식에서 빼면 $b+3c=1$, $2b+8c=4$ 이고, 여기서 $c=1$, $b=-2$, $a=3$ 이 나온다. 이차식은 $3-2x+x^2$ 이다.

계수를 모은 행렬은 행마다 $1$, $x$, $x^2$ 이 놓인 다음 행렬이다.

$$
V=\begin{pmatrix}1&1&1\cr 1&2&4\cr 1&3&9\end{pmatrix}
$$

[행렬식](determinants.md)을 첫 행으로 전개하면 $\det V=(18-12)-(9-4)+(3-2)=2$ 이다. 이 값은 $x$ 좌표의 차를 모두 곱한 $(2-1)(3-1)(3-2)$ 와 같다. 두 점의 $x$ 좌표가 같으면 $V$ 의 두 행이 같아져 행렬식이 $0$ 이 되고, 이차식이 하나로 정해지지 않는다.

# 정의

## Vandermonde 행렬

수 $x_1,\dots,x_n$ 의 Vandermonde 행렬은 $(i,j)$ 성분이 $x_i^{j-1}$ 인 $n\times n$ [행렬](matrices.md)이다.

$$
V(x_1,\dots,x_n)=\begin{pmatrix}1&x_1&x_1^2&\cdots&x_1^{n-1}\cr 1&x_2&x_2^2&\cdots&x_2^{n-1}\cr \vdots&\vdots&\vdots&&\vdots\cr 1&x_n&x_n^2&\cdots&x_n^{n-1}\end{pmatrix}
$$

계수가 $c_0,\dots,c_{n-1}$ 인 다음 다항식을 둔다.

$$
p(x)=c_0+c_1x+\cdots+c_{n-1}x^{n-1}
$$

값 $p(x_1),\dots,p(x_n)$ 을 모은 벡터는 $V$ 와 계수 벡터의 곱이다. 직관 절의 $V$ 는 $V(1,2,3)$ 이다.

## Vandermonde 행렬식

$\det V(x_1,\dots,x_n)$ 을 **Vandermonde 행렬식(Vandermonde determinant)** 이라 한다.

# 성질

## 차의 곱 공식

Vandermonde 행렬식에는 다음 등식이 성립한다.

$$
\det V(x_1,\dots,x_n)=\prod(x_j-x_i)
$$

곱은 $1\le i\lt j\le n$ 인 모든 쌍 $(i,j)$ 에 걸친다.

증명은 오른쪽 열부터 차례로, $j$ 번째 열에서 $j-1$ 번째 열의 $x_1$ 배를 빼는 데서 시작한다. 그러면 첫 행은 $(1,0,\dots,0)$ 이 되고, $i$ 번째 행은 다음 행이 된다.

$$
\bigl(1,\ x_i-x_1,\ x_i(x_i-x_1),\ \dots,\ x_i^{n-2}(x_i-x_1)\bigr)
$$

첫 행으로 전개하고 $i\ge 2$ 행에서 $x_i-x_1$ 을 묶어 내면 $\det V(x_2,\dots,x_n)$ 이 남으므로, $n$ 에 대한 귀납법으로 공식이 나온다.

$n=3$ 이면 $(x_2-x_1)(x_3-x_1)(x_3-x_2)$ 이고, 직관 절의 $1,2,3$ 에서 $2$ 다.

## 가역성과 보간

$V(x_1,\dots,x_n)$ 이 가역인 것은 $x_1,\dots,x_n$ 이 서로 다른 것과 동치다. 차의 곱 공식에서 바로 나온다.

따라서 $x$ 좌표가 서로 다른 점 $n$ 개를 지나는 차수 $n-1$ 이하의 다항식은 하나뿐이다. 이것이 [다항식 보간](polynomial-interpolation.md)의 존재와 유일성이다.

## 교대다항식

$x_i$ 와 $x_j$ 를 맞바꾸면 $V$ 의 두 행이 맞바뀌어 행렬식의 부호가 바뀐다. 이런 다항식을 **교대다항식(alternating polynomial)** 이라 한다. 교대다항식 $f$ 는 $x_i=x_j$ 에서 $0$ 이므로 모든 $x_j-x_i$ 로 나누어떨어지고, Vandermonde 행렬식과 대칭다항식의 곱이다.

## 풀이 비용과 조건수

Vandermonde 연립방정식은 일반 [Gauss 소거법](gaussian-elimination.md)으로 $O(n^3)$ 번의 연산이 들지만, 보간 다항식의 Newton 꼴을 쓰는 Björck–Pereyra 알고리즘(Björck–Pereyra algorithm)은 $O(n^2)$ 번으로 푼다[^1].

$\omega=e^{2\pi i/n}$ 이라 하자. 마디점이 $1$ 의 $n$ 제곱근 $\omega^k$ 이면 $V$ 의 두 열의 내적은 $\omega^{k(l-j)}$ 를 $k$ 에 걸쳐 더한 값이고 이 값이 $n\delta_{jl}$ 이므로 $V/\sqrt n$ 이 유니터리이고 조건수(condition number)가 $1$ 이다. 마디점이 모두 실수이면 조건수가 $n$ 에 대해 지수적으로 자란다[^2].

# 활용

- [이산 Fourier 변환](fourier.md). 이산 Fourier 변환의 행렬은 $1$ 의 $n$ 제곱근으로 만든 Vandermonde 행렬이다.
- 부호의 최소 거리. [Reed–Solomon 부호](reed-solomon-codes.md)와 [BCH 부호](bch-codes.md)(Bose–Chaudhuri–Hocquenghem code)는 검사 행렬의 열을 골라 만든 정사각 행렬이 Vandermonde 행렬이라 가역이라는 것으로 최소 거리를 하한한다.
- [Schur 다항식](schur-polynomials.md). Schur 다항식은 교대다항식을 Vandermonde 행렬식으로 나눈 몫으로 정의된다.
- 다항식 항등식의 검사. [Schwartz–Zippel 보조정리](schwartz-zippel-lemma.md)는 Vandermonde 행렬식처럼 전개하면 항이 많은 다항식 항등식을 무작위 점에서 낸 값으로 검사한다.

[^1]: Å. Björck, V. Pereyra, "Solution of Vandermonde systems of equations", *Mathematics of Computation* 24 (1970), 893–903.

[^2]: W. Gautschi, G. Inglese, "Lower bounds for the condition number of Vandermonde matrices", *Numerische Mathematik* 52 (1988), 241–250.

# 연관 문서

## 선수지식

- [행렬식](determinants.md)
- [다항식환](polynomial-rings.md)

## 더 알아보기

- [선형 점화식](linear-recurrences.md)
- [BCH 부호](bch-codes.md)

#linear_algebra #algebra #algorithms
