# 열 소거 나무

# 개요

**열 소거 나무(column elimination tree)** 는 대칭이 아닌 희소 행렬 $A$ 에 대해 $A^{\mathrm T}A$ 의 [소거 나무](elimination-trees.md)를 잡은 것이다. 대칭이 아닌 연립방정식을 [Gauss 소거법](gaussian-elimination.md)으로 풀 때는 수치 안정성을 위해 소거 도중 행을 바꾸므로, 어느 칸이 0 이 아닐지가 소거를 해 보기 전에는 정해지지 않는다.

열 소거 나무는 행을 어떻게 바꾸든 0 이 아닐 수 있는 칸을 모두 미리 정하고, 어느 열들을 서로 기다리지 않고 계산할 수 있는지 알려 준다.

# 직관

다음 $4\times 4$ 행렬에서 행 $i$ 의 0 아닌 열은 행 $1$ 이 $\lbrace 1,4\rbrace$, 행 $2$ 가 $\lbrace 1,2\rbrace$, 행 $3$ 과 행 $4$ 가 $\lbrace 3,4\rbrace$ 다. 아래 그림의 왼쪽이 이 행렬의 0 아닌 칸이고, 오른쪽이 이 문서가 만드는 나무다.

![왼쪽은 4 행 4 열 격자에서 (1,1), (1,4), (2,1), (2,2), (3,3), (3,4), (4,3), (4,4) 가 회색인 그림이고, 오른쪽은 4 를 뿌리로 2 와 3 이 자식이고 2 아래에 1 이 있는 나무](figures/column-elimination-trees-example.svg)

첫 열을 소거할 때 피벗으로 행 $1$ 을 고르면 행 $2$ 에서 행 $1$ 의 상수배를 빼므로 행 $2$ 에 열 $4$ 의 칸이 생긴다. 행 $2$ 를 고르면 행 $1$ 에 열 $2$ 의 칸이 생긴다. 어느 쪽이든 피벗 행은 열 $\lbrace 1,2,4\rbrace$ 안에 있고, 남은 행은 열 $\lbrace 2,4\rbrace$ 안에 있다.

두 행이 같은 열에 0 아닌 칸을 가지면 그 두 행은 어느 쪽이 피벗이 되든 섞인다. 그래서 열 $j$ 와 열 $k$ 를 0 아닌 칸을 공유하는 행이 있을 때 잇는다. 열 $1$ 과 $2$ 는 행 $2$ 로, 열 $1$ 과 $4$ 는 행 $1$ 로, 열 $3$ 과 $4$ 는 행 $3$ 으로 이어진다.

이 그래프에서 열 $1$ 을 소거하면 이웃 $2$ 와 $4$ 가 이어지고, 소거 나무 문서의 규칙으로 부모를 정하면 $1\to 2\to 4$, $3\to 4$ 가 된다. 열 $1,2$ 의 계산과 열 $3$ 의 계산은 서로 기다리지 않는다.

# 정의

$A$ 를 $n\times n$ 희소 행렬이라 한다. 열 $j$ 와 열 $k$ 가 어느 행에서 함께 0 이 아니면 $j$ 와 $k$ 를 잇는 그래프를 $A$ 의 **열 교차 그래프(column intersection graph)** 라 한다. 이 그래프는 우연한 상쇄가 없으면 $A^{\mathrm T}A$ 의 그래프와 같다. $A^{\mathrm T}A$ 의 $(j,k)$ 성분은 모든 행 $i$ 에 걸친 $a_{ij}a_{ik}$ 의 합이기 때문이다.

열 교차 그래프의 순서 $1,\dots,n$ 에 대한 소거 나무를 $A$ 의 열 소거 나무라 한다. 직관 절의 행렬에서 열 교차 그래프는 간선 $\lbrace 1,2\rbrace$, $\lbrace 1,4\rbrace$, $\lbrace 3,4\rbrace$ 로 된 그래프이고, 열 소거 나무는 $\mathrm{parent}(1)=2$, $\mathrm{parent}(2)=4$, $\mathrm{parent}(3)=4$ 다.

$A^{\mathrm T}A$ 의 Cholesky 인수를 $R^{\mathrm T}R$ 로 쓴다. $R$ 은 위삼각 행렬이고 그 구조는 [희소 Cholesky 분해](sparse-cholesky-factorization.md)의 기호 분해로 구한다. 직관 절에서 $R$ 의 행 $1$ 은 열 $\lbrace 1,2,4\rbrace$, 행 $2$ 는 $\lbrace 2,4\rbrace$, 행 $3$ 은 $\lbrace 3,4\rbrace$, 행 $4$ 는 $\lbrace 4\rbrace$ 에서 0 이 아니다.

# 성질

## 구조 한계

George 와 Ng 는 다음을 보였다. $A$ 가 정칙이고 부분 피벗 Gauss 소거법으로 LU 분해(lower–upper decomposition) $PA=LU$ 를 얻으면, 행을 어떻게 고르든 $U$ 의 0 아닌 칸은 $R$ 의 0 아닌 칸 안에 있다. $L$ 의 0 아닌 칸도 행의 순서를 바꾼 꼴로 $R^{\mathrm T}$ 의 구조에 들어간다.[^1]

직관 절에서 $U$ 의 첫 행은 피벗에 따라 $\lbrace 1,4\rbrace$ 이거나 $\lbrace 1,2\rbrace$ 이고 둘 다 $R$ 의 행 $1$ 인 $\lbrace 1,2,4\rbrace$ 안에 있다. 그래서 $R$ 의 구조만큼 저장 공간을 마련하면 소거 도중 행을 바꿔도 공간이 모자라지 않는다.

## 열 사이의 의존

$U$ 의 열 $j$ 에서 $u_{kj}\ne 0$ $(k\lt j)$ 이면 구조 한계로 $r_{kj}\ne 0$ 이고, 소거 나무 문서의 조상 정리로 $j$ 는 열 소거 나무에서 $k$ 의 조상이다. 그래서 $L$ 과 $U$ 의 열 $j$ 를 계산할 때 쓰는 앞 열은 모두 $j$ 의 자손이고, 어느 쪽도 다른 쪽의 조상이 아닌 두 열은 동시에 계산할 수 있다.

## 행렬 곱 없이 계산하기

$A$ 의 행 하나에서 0 아닌 열들은 열 교차 그래프에서 모두 서로 이어져 있다. 이 연결을 행마다 번호순으로 이웃한 열끼리만 이은 경로로 바꿔도 소거 나무가 같다.[^2] 그래서 $A^{\mathrm T}A$ 를 만들지 않고 $A$ 의 0 아닌 성분 수에 거의 비례하는 시간에 열 소거 나무를 구한다.

## QR 분해와 견주기

$A=QR$ 이면 $A^{\mathrm T}A=R^{\mathrm T}Q^{\mathrm T}QR=R^{\mathrm T}R$ 이므로, 직교 행렬 $Q$ 와 위삼각 행렬 $R$ 의 곱으로 쓰는 QR 분해(QR decomposition)의 $R$ 은 대각의 부호를 빼면 $A^{\mathrm T}A$ 의 Cholesky 인수와 같다. 그러므로 열 소거 나무와 그 기호 분해는 희소 QR 분해의 $R$ 의 구조를 정확히 정한다.

# 활용

- 부분 피벗 희소 LU 분해. 열 소거 나무로 $L$ 과 $U$ 의 저장 공간의 한계를 미리 정하고, 서로 자손이 아닌 열들을 병렬로 계산한다. 열 순서는 $A^{\mathrm T}A$ 에 [최소 차수 순서](minimum-degree-ordering.md)를 쓴 것처럼 열 교차 그래프로 정한다.
- 희소 최소제곱. 정규 방정식 대신 QR 분해로 최소제곱 문제를 풀 때, $R$ 의 구조와 계산 순서를 열 소거 나무로 정한다.

[^1]: Alan George, Esmond Ng, "Symbolic factorization for sparse Gaussian elimination with partial pivoting", *SIAM Journal on Scientific and Statistical Computing* 8 (1987), 877–898.
[^2]: Timothy A. Davis, *Direct Methods for Sparse Linear Systems*, SIAM, 2006, 4장.

# 연관 문서

## 선수지식

- [희소 Cholesky 분해](sparse-cholesky-factorization.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #linear_algebra #algorithms
