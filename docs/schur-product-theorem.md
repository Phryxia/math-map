# Schur 곱 정리

# 개요

**Schur 곱 정리(Schur product theorem)** 는 양의 정부호 행렬 두 개의 성분별 곱이 다시 양의 정부호라는 정리다[^1]. 성분별 곱은 Hadamard 곱(Hadamard product)이라고도 하며, 같은 크기의 두 행렬에서 같은 위치의 성분끼리 곱해 만든 행렬이다.

두 유사도 행렬을 합치는 상황을 보자. 같은 대상 $n$ 개에 대해 두 가지 기준으로 유사도를 재어 행렬 $A$ 와 $B$ 를 얻었고, 두 행렬은 각각 어떤 벡터들의 내적을 늘어놓은 [Gram 행렬](gram-matrix.md)이라 양의 반정부호다. 두 기준을 함께 쓰려고 성분마다 곱한 $A\circ B$ 를 만들면, 이것도 어떤 벡터들의 내적인지가 문제가 된다. 보통의 행렬곱 $AB$ 는 대칭조차 아닐 수 있다. Schur 곱 정리는 성분별 곱이 양의 (반)정부호성을 지킨다고 답한다.

# 직관

다음 두 행렬을 보자.

$$
A=\begin{pmatrix}2&1\cr 1&2\end{pmatrix},\qquad B=\begin{pmatrix}1&-1\cr -1&2\end{pmatrix}
$$

$A$ 는 대각합이 $4$, 행렬식이 $3$ 이고, $B$ 는 대각합이 $3$, 행렬식이 $1$ 이다. $2\times 2$ 대칭행렬은 대각합과 행렬식이 모두 양수이면 두 고윳값이 양수이므로 둘 다 양의 정부호다.

보통의 곱은 다음과 같다.

$$
AB=\begin{pmatrix}1&0\cr -1&3\end{pmatrix}
$$

이 행렬은 대칭이 아니다. 성분별 곱은 다음과 같다.

$$
A\circ B=\begin{pmatrix}2&-1\cr -1&4\end{pmatrix}
$$

대각합이 $6$, 행렬식이 $7$ 이라 양의 정부호다.

확률로 보면 왜 그런지 보인다. 평균이 $0$ 인 확률벡터 $X$ 와 $Y$ 가 서로 독립이고 [공분산](covariance.md) 행렬이 각각 $A$, $B$ 라 하자. 성분마다 곱한 벡터 $Z_i=X_iY_i$ 의 공분산은 독립성으로 다음과 같이 갈라진다.

$$
\mathrm{Cov}(Z_i,Z_j)=\mathbb E\lbrack X_iX_j\rbrack\thinspace\mathbb E\lbrack Y_iY_j\rbrack=a_{ij}b_{ij}
$$

곧 $A\circ B$ 는 $Z$ 의 공분산 행렬이고, 공분산 행렬은 양의 반정부호다.

# 정의

$A=(a_{ij})$ 와 $B=(b_{ij})$ 가 $n\times n$ 행렬일 때 **성분별 곱(entrywise product)** $A\circ B$ 는 $(i,j)$ 성분이 $a_{ij}b_{ij}$ 인 $n\times n$ 행렬이다. 직관 절의 $A\circ B$ 에서 $(1,2)$ 성분은 $1\cdot(-1)=-1$ 이다.

Schur 곱 정리는 다음 두 문장이다[^1].

1. $A$ 와 $B$ 가 양의 반정부호 대칭행렬이면 $A\circ B$ 도 양의 반정부호다.
2. $A$ 와 $B$ 가 양의 정부호 대칭행렬이면 $A\circ B$ 도 양의 정부호다.

직관 절의 예는 둘째 문장의 경우다. $A$ 와 $B$ 가 양의 정부호이고 $A\circ B$ 의 고윳값 $3\pm\sqrt{2}$ 가 모두 양수다.

# 성질

## Kronecker 곱의 주부분행렬

$A\circ B$ 는 [Kronecker 곱](kronecker-product.md) $A\otimes B$ 의 주부분행렬이다. $A\otimes B$ 의 행과 열을 $(i,k)$ 쌍으로 번호 매기면 $((i,k),(j,l))$ 성분이 $a_{ij}b_{kl}$ 이고, $k=i$, $l=j$ 인 행과 열만 남기면 $a_{ij}b_{ij}$ 가 된다. $n=2$ 이면 $4\times 4$ 행렬 $A\otimes B$ 의 첫째와 넷째 행과 열이다.

이것으로 둘째 문장을 증명한다. $A$ 와 $B$ 의 고윳값을 $\lambda_i$, $\mu_j$ 라 하면 $A\otimes B$ 의 고윳값은 $\lambda_i\mu_j$ 이고 모두 양수다. $A\otimes B$ 는 대칭이므로 양의 정부호다. 주부분행렬 $M_S$ 에 벡터 $x$ 를 넣은 값은, $x$ 를 남긴 자리에 놓고 나머지를 $0$ 으로 채운 벡터 $y$ 를 큰 행렬에 넣은 값 $y^{\mathsf T}(A\otimes B)y$ 와 같다. $x\ne 0$ 이면 $y\ne 0$ 이므로 이 값은 양수다. 반정부호의 경우도 같은 논증에서 양수를 음이 아닌 수로 바꾸면 된다.

## 계수 1 행렬의 합

$B$ 를 [스펙트럼 정리](spectral-theorem.md)로 정규직교 고유벡터 $w_1,\dots,w_n$ 과 고윳값 $\mu_1,\dots,\mu_n$ 으로 나누면 다음 식이 나온다.

$$
x^{\mathsf T}(A\circ B)x=\sum_k\mu_k\thinspace(x\circ w_k)^{\mathsf T}A\thinspace(x\circ w_k)
$$

합은 $k=1$ 부터 $n$ 까지 걸친다. $b_{ij}$ 가 $\mu_k(w_k)\_i(w_k)\_j$ 들의 합이므로 양변의 $x_ix_ja_{ij}b_{ij}$ 를 모두 더하면 같아진다. $\mu_k\ge 0$ 이고 $A$ 가 양의 반정부호이면 각 항이 음이 아니다. 이 식은 양의 정부호에서 $0$ 이 언제 나오는지도 보인다. $A$ 와 $B$ 가 양의 정부호이고 값이 $0$ 이면 모든 $k$ 에서 $x\circ w_k=0$ 이다. $w_k$ 들을 열로 둔 직교행렬의 $i$ 번째 행은 $0$ 이 아니므로, 어떤 $k$ 에서 $(w_k)\_i\ne 0$ 이고 그래서 $x_i=0$ 이다. 곧 $x=0$ 이다.

## 성분별 거듭제곱과 지수

$A$ 가 양의 반정부호이면 성분별 거듭제곱 $A^{\circ m}$, 곧 성분이 $a_{ij}^m$ 인 행렬도 양의 반정부호다. 첫째 문장을 $m-1$ 번 쓰면 된다. 성분이 $e^{a_{ij}}$ 인 행렬은 $A^{\circ m}/m!$ 들의 합이고, 양의 반정부호 행렬의 합과 극한은 양의 반정부호이므로 이것도 양의 반정부호다.

다음 행렬을 보자.

$$
C=\begin{pmatrix}1&-1\cr -1&1\end{pmatrix}
$$

$C$ 는 고윳값이 $0$, $2$ 라 양의 반정부호이고, 성분별 지수는 대각성분이 $e$, 비대각성분이 $e^{-1}$ 인 행렬이다. 행렬식이 $e^2-e^{-2}\gt 0$ 이라 양의 정부호다.

# 활용

- 핵의 곱. [재생핵 Hilbert 공간](reproducing-kernel-hilbert-space.md)에서 양의 준정부호 핵 두 개의 곱이 다시 양의 준정부호 핵인 까닭이 이 정리다. 유한 점 집합 위에서 곱 핵의 행렬은 두 핵의 행렬의 성분별 곱이다.
- Gauss 핵. $e^{-\Vert x-y\Vert^2}$ 는 $e^{-\Vert x\Vert^2}$, $e^{2\langle x,y\rangle}$, $e^{-\Vert y\Vert^2}$ 의 곱이다. 가운데 인수의 행렬은 점들의 Gram 행렬에 $2$ 를 곱해 성분별 지수를 취한 것이라 양의 반정부호이고, 양 끝 인수는 양의 대각행렬 $D$ 로 $DMD$ 꼴을 만들어 양의 반정부호성을 지킨다. 그래서 Gauss 핵의 행렬은 양의 반정부호다.
- 방사 핵. [Schoenberg 정리](schoenberg-theorem.md)에서 완전 단조 함수로 만든 핵은 폭이 다른 Gauss 핵 $e^{-s\Vert x-y\Vert^2}$ 들을 음이 아닌 측도로 섞은 것이다. 폭이 $s$ 인 Gauss 핵은 점을 $\sqrt s$ 배 한 뒤 위 논증을 쓰면 양의 반정부호이고, 섞어도 양의 반정부호가 남는다.

[^1]: "Schur product theorem", Wikipedia, https://en.wikipedia.org/wiki/Schur_product_theorem. 양의 반정부호와 양의 정부호 판본의 진술, Schur 가 1911 년 Journal für die reine und angewandte Mathematik 에 발표한 경위, 여러 증명을 다룬다.

# 연관 문서

## 선수지식

- [Gram 행렬](gram-matrix.md)
- [Kronecker 곱](kronecker-product.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #probability #machine_learning
