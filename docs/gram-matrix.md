# Gram 행렬

# 개요

**Gram 행렬(Gram matrix)** 은 벡터 몇 개를 두 개씩 짝지어 구한 내적을 모두 모아 정사각형으로 늘어놓은 행렬이다. 공간의 두 벡터 $(1,0,1)$ 과 $(0,1,1)$ 이 만드는 평행사변형의 넓이를 구하려 하면, 평면에서 쓰던 $2\times 2$ 행렬식은 좌표가 셋이라 쓸 수 없다.

Gram 행렬은 좌표 대신 내적만 모은 행렬이고, 그 행렬식이 넓이의 제곱이다. 같은 방법이 벡터가 몇 개이든, 공간의 차원이 얼마이든 그대로 쓰인다.

# 직관

평면의 두 벡터 $(a,b)$, $(c,d)$ 가 만드는 평행사변형의 넓이는 $\vert ad-bc\vert$ 다. 공간의 $u=(1,0,1)$, $v=(0,1,1)$ 에는 이 식을 쓸 수 없다. 성분이 셋씩이라 $2\times 2$ 행렬이 만들어지지 않는다.

넓이는 밑변 $\Vert u\Vert$ 와 높이 $\Vert v\Vert\sin\theta$ 의 곱이고, $\theta$ 는 두 벡터 사이의 각이다. [내적 공간](inner-product-spaces.md)에서 $\cos\theta=\langle u,v\rangle/(\Vert u\Vert\Vert v\Vert)$ 이므로 넓이의 제곱은 내적만으로 다음 식처럼 적힌다.

$$
\Vert u\Vert^2\Vert v\Vert^2\sin^2\theta=\Vert u\Vert^2\Vert v\Vert^2-\langle u,v\rangle^2
$$

$\langle u,u\rangle=2$, $\langle u,v\rangle=1$, $\langle v,v\rangle=2$ 이므로 넓이의 제곱은 $2\cdot 2-1^2=3$ 이고 넓이는 $\sqrt 3$ 이다. 우변은 내적 네 개를 늘어놓은 다음 행렬의 [행렬식](determinants.md)이다.

$$
G=\begin{pmatrix}\langle u,u\rangle&\langle u,v\rangle\cr \langle v,u\rangle&\langle v,v\rangle\end{pmatrix}=\begin{pmatrix}2&1\cr 1&2\end{pmatrix}
$$

이 행렬이 $u$, $v$ 의 Gram 행렬이다. 두 벡터를 함께 돌려도 내적은 바뀌지 않으므로 $G$ 와 넓이도 바뀌지 않는다.

# 정의

## Gram 행렬

내적 공간의 벡터 $v_1,\dots,v_k$ 의 Gram 행렬은 $(i,j)$ 성분이 다음 내적인 $k\times k$ 행렬 $G$ 다.

$$
G_{ij}=\langle v_i,v_j\rangle
$$

$V=\mathbb R^n$ 에 표준 내적을 쓰고 $v_1,\dots,v_k$ 를 열로 하는 $n\times k$ 행렬을 $A$ 로 두면 $G=A^{\mathsf T}A$ 다. 직관 절의 $u$, $v$ 를 열로 하는 $3\times 2$ 행렬 $A$ 에서 $A^{\mathsf T}A$ 를 계산하면 위의 $G$ 가 나온다. 복소 벡터에서는 $G=A^\ast A$ 이다.

## Gram 행렬식

$\det G$ 를 **Gram 행렬식(Gram determinant)** 이라 한다. 직관 절의 $u$, $v$ 에서 Gram 행렬식은 $3$ 이다.

# 성질

## 반정부호성

Gram 행렬은 대칭이고, 모든 실수 벡터 $x=(x_1,\dots,x_k)$ 에 대해 다음 식이 성립한다.

$$
x^{\mathsf T}Gx=\sum x_ix_j\langle v_i,v_j\rangle=\Big\Vert\sum x_iv_i\Big\Vert^2\ge 0
$$

첫 합은 모든 $i,j$ 에, 둘째 합은 $i=1$ 부터 $k$ 까지 걸친다. 곧 Gram 행렬은 양의 반정부호(positive semidefinite)다. 직관 절의 $G$ 에서 $x=(1,-1)$ 이면 $x^{\mathsf T}Gx=2-1-1+2=2$ 이고, 이것은 $u-v=(1,-1,0)$ 의 길이의 제곱이다.

## 일차독립 판정

$G$ 가 가역인 것은 $v_1,\dots,v_k$ 가 일차독립인 것과 동치다. $Gx=0$ 이면 $x^{\mathsf T}Gx=0$ 이라 위 식에서 $x_iv_i$ 들의 합이 $0$ 이고, 거꾸로 그 합이 $0$ 이면 모든 $j$ 에서 $x_i\langle v_i,v_j\rangle$ 들을 $i$ 에 걸쳐 더한 값이 $0$ 이다. 일반적으로 $G$ 의 계수는 $v_1,\dots,v_k$ 가 생성하는 부분공간의 차원이다.

$u=(1,2)$, $w=(2,4)$ 이면 Gram 행렬은 성분이 $5$, $10$, $10$, $20$ 이고 행렬식이 $0$ 이다. $w=2u$ 라 일차종속이다.

## 부피

Gram 행렬식은 $v_1,\dots,v_k$ 가 만드는 $k$ 차원 평행체의 부피의 제곱이다.

$v_1,\dots,v_k$ 에 Gram–Schmidt 과정을 쓰면 $A=QR$ 이고, $Q$ 의 열은 정규직교이며 $R$ 은 대각 성분이 양수인 위삼각행렬이다. $Q^{\mathsf T}Q=I$ 이므로 $G=R^{\mathsf T}R$ 이고 $\det G=(\det R)^2$ 은 $r_{ii}^2$ 들의 곱이다. $r_{ii}$ 는 $v_i$ 에서 $v_1,\dots,v_{i-1}$ 이 생성하는 부분공간까지의 거리, 곧 $i$ 번째 높이다.

$k=2$ 이면 $\det G\ge 0$ 이 $\langle u,v\rangle^2\le\Vert u\Vert^2\Vert v\Vert^2$ 이고, 이것이 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)이다.

## Hadamard 부등식

높이 $r_{ii}$ 는 $\Vert v_i\Vert$ 를 넘지 않으므로 다음 **Hadamard 부등식(Hadamard's inequality)** 이 나온다.

$$
\det G\le\prod\Vert v_i\Vert^2
$$

곱은 $i=1$ 부터 $k$ 까지 걸친다. 등호는 $v_i$ 가 서로 직교하거나 그중 하나가 $0$ 일 때 성립한다. 직관 절에서는 $3\le 2\cdot 2$ 이고, 두 벡터가 직교하지 않아 등호가 아니다.

## 반정부호 행렬의 Gram 표현

양의 반정부호 대칭행렬 $M$ 은 모두 어떤 벡터들의 Gram 행렬이다. [스펙트럼 정리](spectral-theorem.md)로 $M=U\Lambda U^{\mathsf T}$ 로 쓰고 $B=\Lambda^{1/2}U^{\mathsf T}$ 로 두면 $M=B^{\mathsf T}B$ 이고, $M$ 은 $B$ 의 열들의 Gram 행렬이다. 벡터는 직교변환만큼의 차이를 빼고 하나로 정해진다.

# 활용

- 최소제곱. [선형회귀](linear-regression.md)의 정규방정식 $A^{\mathsf T}Ax=A^{\mathsf T}b$ 의 계수 행렬은 설계 행렬의 열들의 Gram 행렬이고, 열이 일차독립이면 가역이라 해가 하나다.
- 핵 방법. [재생핵 Hilbert 공간](reproducing-kernel-hilbert-space.md)의 양의 정부호 핵은 모든 유한 점 집합에서 핵 값을 늘어놓은 행렬이 Gram 행렬인 함수다.
- 방사형 핵. [Schoenberg 정리](schoenberg-theorem.md)는 거리의 함수로 정한 핵의 Gram 행렬이 모든 차원과 모든 점 배치에서 양의 준정부호일 조건을 완전 단조성으로 정한다.
- 통신을 줄인 반복법. [s 단계 공액기울기법](s-step-conjugate-gradient.md)은 내적 여러 개를 Krylov 기저의 Gram 행렬 하나로 모아 전역 축약을 한 번만 한다.
- 격자의 부피. [격자](lattices.md)의 기저로 만든 Gram 행렬의 행렬식의 제곱근이 기본 영역의 부피다.
- 가제어성. [가제어성](controllability.md)의 가제어성 Gram 행렬은 행렬 $\lbrack B\mid AB\mid\cdots\rbrack$ 의 행벡터들의 Gram 행렬이고, 가역인 것이 가제어성과 동치다.
- 등각 직선. [등각 직선](equiangular-lines.md)의 개수 상한은 단위 벡터들의 Gram 행렬의 계수가 공간의 차원 이하라는 데서 나온다.

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)
- [행렬식](determinants.md)

## 더 알아보기

### 양의 반정부호 행렬

- [Schur 곱 정리](schur-product-theorem.md)
- [Schoenberg 정리](schoenberg-theorem.md)
- [Hilbert 행렬](hilbert-matrix.md)

### 기하와 계산

- [유한 프레임](finite-frames.md)
- [등각 직선](equiangular-lines.md)
- [s 단계 공액기울기법](s-step-conjugate-gradient.md)

#linear_algebra #analysis #functional_analysis
