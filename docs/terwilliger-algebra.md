# Terwilliger 대수

# 개요

**Terwilliger 대수(Terwilliger algebra)** 는 연관 체계의 인접행렬들과, 고정한 한 원소에서의 관계에 따라 성분을 고르는 대각행렬들이 함께 생성하는 행렬 대수다. 정육면체의 꼭짓점 위 함수에서 이웃의 값을 더하는 사상과 $000$ 에서의 거리가 $i$ 인 꼭짓점만 남기는 사상은 서로 가환이 아니어서, 둘을 함께 쓰는 계산은 [연관 체계](association-schemes.md)의 고유공간 분해만으로는 다룰 수 없다. 함수 공간을 두 사상에 함께 닫힌 가장 작은 조각들로 나누면, 조각마다 [Leonard 쌍](leonard-pairs.md) 같은 작은 행렬 짝 하나로 계산이 줄어든다.

# 직관

정육면체의 꼭짓점을 세 비트 문자열로 두고, 한 비트만 다른 둘을 잇는다. 꼭짓점 위 함수는 8 차원 공간을 이룬다. 이웃의 값을 더하는 사상을 $A$, $000$ 에서의 거리가 $i$ 인 꼭짓점의 값만 남기고 나머지를 $0$ 으로 만드는 사상을 $E^\ast_i$ 라 한다.

층마다 같은 값을 갖는 함수는 $A$ 와 모든 $E^\ast_i$ 를 적용해도 층마다 같은 값을 갖는다. 이 함수들이 4 차원 조각 하나를 이룬다.

나머지 4 차원에서 함수 $v=e\_{100}-e\_{010}$ 을 잡는다. $e_y$ 는 $y$ 에서 $1$, 다른 곳에서 $0$ 인 함수다. $100$ 의 이웃은 $000,110,101$ 이고 $010$ 의 이웃은 $000,110,011$ 이므로 $Av=e\_{101}-e\_{011}$ 이다. 같은 계산으로 $A(e\_{101}-e\_{011})=e\_{100}-e\_{010}=v$ 다.

그래서 $v$ 와 $Av$ 가 펼치는 2 차원 공간은 $A$ 에 닫혀 있다. $v$ 는 거리 $1$ 인 층에, $Av$ 는 거리 $2$ 인 층에 놓이므로 $E^\ast_i$ 에도 닫혀 있다. $e\_{100}-e\_{001}$ 로 시작해도 같은 꼴의 2 차원 조각이 나오고, 4 차원 조각 하나와 2 차원 조각 둘을 합치면 $4+2+2=8$ 차원 전체다.

# 정의

## 쌍대 Bose–Mesner 대수

$d$ 류 대칭 연관 체계 $(X,\lbrace R_i\rbrace)$ 와 원소 $x\in X$ 를 고정한다. $E^\ast_i=E^\ast_i(x)$ 는 $(x,y)\in R_i$ 인 $y$ 에서 $1$, 다른 대각 성분과 비대각 성분이 $0$ 인 대각행렬이다. $E^\ast_0,\dots,E^\ast_d$ 가 펼치는 공간을 $x$ 에 대한 **쌍대 Bose–Mesner 대수(dual Bose–Mesner algebra)** $\mathcal A^\ast(x)$ 라 한다[^1].

$E_j$ 가 연관 체계의 원시 멱등원일 때, $y$ 번째 대각 성분이 $\vert X\vert(E_j)\_{xy}$ 인 대각행렬을 $A^\ast_j=A^\ast_j(x)$ 라 한다. $A^\ast_0,\dots,A^\ast_d$ 도 $\mathcal A^\ast(x)$ 의 기저다[^1]. $A^\ast_1$ 을 $x$ 에 대한 쌍대 인접행렬(dual adjacency matrix)이라 한다. 정육면체에서는 $A^\ast_1=\mathrm{diag}(3-2\thinspace\mathrm{dist}(000,y))$ 다.

## Terwilliger 대수

$X$ 의 원소로 번호를 매긴 복소 행렬 가운데, Bose–Mesner 대수 $\mathcal A$ 와 $\mathcal A^\ast(x)$ 를 포함하는 가장 작은 부분대수를 $x$ 에 대한 **Terwilliger 대수** $T=T(x)$ 라 한다[^1]. Terwilliger 는 이 대수를 부분구성 대수(subconstituent algebra)라 불렀다. 거리 정칙 그래프에서는 $T$ 가 인접행렬 $A$ 와 $E^\ast_0,\dots,E^\ast_d$ 로 생성된다.

## T-가군

$\mathbb C^X$ 의 부분공간 $W$ 가 $T$ 의 모든 원소에 닫혀 있으면 **T-가군(T-module)** 이라 한다. $0$ 이 아니고 $0$ 과 자신 말고는 T-가군인 부분공간을 갖지 않는 T-가군을 **기약(irreducible)** 이라 한다. 직관 절의 2 차원 조각들은 기약 T-가군이다. 둘 다 $T$ 가 $v$ 를 $Av$ 로, $Av$ 를 $v$ 로 보내므로 $0$ 이 아닌 벡터 하나에서 조각 전체가 생성되고, 그래서 더 작은 T-가군을 갖지 않는다.

기약 T-가군 $W$ 에서 $E^\ast_iW\ne 0$ 인 가장 작은 $i$ 를 $W$ 의 **끝점(endpoint)** 이라 한다. 모든 $i$ 에서 $\dim E^\ast_iW\le 1$ 이면 $W$ 를 **얇다(thin)** 고 한다. 직관 절의 2 차원 조각은 끝점이 $1$ 이고 얇다.

# 성질

## 기약 가군의 직합

$\mathbb C^X$ 는 기약 T-가군들의 직교 직합이다[^1]. 증명의 요지. $\mathcal A$ 와 $\mathcal A^\ast(x)$ 의 원소는 실대칭이므로 $T$ 는 켤레전치에 닫혀 있다. T-가군 $W$ 의 직교여공간 $W^\perp$ 는 $M\in T$, $u\in W^\perp$, $w\in W$ 에서 $\langle Mu,w\rangle=\langle u,\overline{M}^\top w\rangle=0$ 이므로 T-가군이다. 차원에 대한 귀납법으로 직합 분해가 나온다.

## 주 가군

$e_x$ 에 $\mathcal A$ 를 적용한 공간 $\mathcal Ae_x$ 는 $\mathcal A^\ast(x)\mathbf 1$ 과 같고, 차원이 $d+1$ 인 기약 T-가군이다[^1]. 이 가군을 **주 가군(primary module)** 이라 한다. $A_ie_x$ 와 $E^\ast_i\mathbf 1$ 이 모두 $x$ 와 관계 $R_i$ 에 있는 원소들의 지시함수이므로 두 공간이 같다. 직관 절의 4 차원 조각이 정육면체의 주 가군이다.

## 삼중곱 관계

교차수 $p^h_{ij}$ 와, $E_iE_j$ 의 성분별 곱을 $E_h$ 로 전개한 계수에서 정해지는 Krein 매개변수(Krein parameter) $q^h_{ij}$ 에 대해 다음이 성립한다[^1].

$$
\begin{aligned}
E^\ast_iA_hE^\ast_j=0\quad&\Longleftrightarrow\quad p^h_{ij}=0\cr
E_iA^\ast_hE_j=0\quad&\Longleftrightarrow\quad q^h_{ij}=0
\end{aligned}
$$

거리 정칙 그래프에서는 $\vert i-j\vert\gt 1$ 이면 $p^1_{ij}=0$ 이므로 $A$ 가 층 $i$ 를 층 $i-1,i,i+1$ 로만 보낸다. Q-다항식 체계에서는 같은 이유로 $A^\ast_1$ 이 $E_j$ 의 고유공간을 $E\_{j-1},E_j,E\_{j+1}$ 의 고유공간으로만 보낸다.

## 얇은 가군과 Leonard 쌍

연관 체계가 P-다항식이고 Q-다항식이면, 얇은 기약 T-가군 $W$ 위에서 $A$ 와 $A^\ast_1$ 은 Leonard 쌍이다[^2]. 삼중곱 관계에서 $A$ 는 $E^\ast_iW$ 들의 기저에서 삼중대각이고 $A^\ast_1$ 은 $E_jW$ 들의 기저에서 삼중대각이며, 얇으면 그 조각들이 모두 1 차원이다. 직관 절의 2 차원 조각에서 $A$ 의 행렬은 $v,Av$ 의 기저로 대각선 밖이 $1,1$ 인 $2\times 2$ 행렬이고, $A^\ast_1$ 은 층의 값 $1,-1$ 을 곱하는 $\mathrm{diag}(1,-1)$ 이다.

## 초입방체의 Terwilliger 대수

$d$ 차원 [초입방체 그래프](hypercube-graphs.md)의 기약 T-가군은 모두 얇다. 끝점 $r$ 은 $0\le r\le d/2$ 이고, 끝점이 $r$ 인 가군은 차원이 $d-2r+1$ 이며 $\mathbb C^X$ 안에 $\binom dr-\binom d{r-1}$ 개 나타난다[^3]. 끝점이 같은 가군끼리는 동형이므로 $T$ 는 $(d-2r+1)\times(d-2r+1)$ 행렬 대수들의 직합과 동형이고, 차원은 다음과 같다.

$$
\dim T=\sum_{r=0}^{\lfloor d/2\rfloor}(d-2r+1)^2=\binom{d+3}{3}
$$

정육면체에서는 차원 $4$ 인 가군 하나와 차원 $2$ 인 가군 $\binom 31-\binom 30=2$ 개가 나타나고 $\dim T=16+4=20$ 이다. $d=2$ 인 정사각형에서는 차원 $3$ 인 주 가군과 $e\_{01}-e\_{10}$ 이 펼치는 1 차원 가군이 나타나고 $\dim T=9+1=10$ 이다.

# 활용

- 부호의 크기 상한. 이진 Hamming 체계의 Terwilliger 대수 안에서 세 부호어의 거리 관계를 변수로 둔 [반정부호 계획](semidefinite-programming.md)을 풀면 [Delsarte 선형계획 상한](delsarte-lp-bound.md)보다 작은 상한이 나온다[^4]. 초입방체 절의 블록 대각화로 계획의 행렬 크기가 $2^d$ 에서 $d+1$ 이하로 줄어든다.
- Q-다항식 [거리 정칙 그래프](distance-regular-graphs.md)의 구조. 끝점과 차원이 작은 기약 가군을 분류하면 교차 배열에 조건이 생기고, 얇은 가군마다 Leonard 쌍의 매개변수 배열이 정해진다.

[^1]: P. Terwilliger, The subconstituent algebra of an association scheme I, *J. Algebraic Combin.* **1** (1992), 363–388.
[^2]: P. Terwilliger, Two linear transformations each tridiagonal with respect to an eigenbasis of the other, *Linear Algebra Appl.* **330** (2001), 149–203.
[^3]: J. T. Go, The Terwilliger algebra of the hypercube, *European J. Combin.* **23** (2002), 399–429.
[^4]: A. Schrijver, New code upper bounds from the Terwilliger algebra and semidefinite programming, *IEEE Trans. Inform. Theory* **51** (2005), 2859–2866.

# 연관 문서

## 선수지식

- [연관 체계](association-schemes.md)
- [Leonard 쌍](leonard-pairs.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #linear_algebra #graph_theory #algebra
