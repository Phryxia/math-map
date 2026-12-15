# Leonard 쌍

# 개요

**Leonard 쌍(Leonard pair)** 은 두 선형사상이 서로의 고유벡터 기저에서 삼중대각 행렬이 되는 짝이다. 정사각형의 꼭짓점 위 함수에서 이웃의 값을 더하는 사상과 꼭짓점마다 정해진 수를 곱하는 사상을 보면, 앞의 것은 곱하는 수의 고유벡터들로 적으면 삼중대각이고 뒤의 것은 앞의 것의 고유벡터들로 적어도 삼중대각이다. 이런 짝을 모두 분류하면 [거리 정칙 그래프](distance-regular-graphs.md)와 [연관 체계](association-schemes.md)의 고윳값 계산에 나오는 [직교다항식](orthogonal-polynomials.md)이 어떤 꼴일 수 있는지 알 수 있다.

# 직관

정사각형의 꼭짓점을 두 비트 문자열 $00,01,10,11$ 로 두고 한 비트만 다른 둘을 잇는다. $00$ 까지의 거리가 $0,1,2$ 인 꼭짓점의 모임을 $\Gamma_0,\Gamma_1,\Gamma_2$ 라 하고, 층마다 같은 값을 갖는 함수만 본다. 그런 함수는 층의 값 $(u_0,u_1,u_2)$ 로 정해지므로 3 차원 공간을 이룬다.

이웃의 값을 더하는 사상을 $A$ 라 한다. $\Gamma_0$ 의 $00$ 은 $\Gamma_1$ 에 이웃이 $2$ 개, $\Gamma_1$ 의 꼭짓점은 $\Gamma_0$ 과 $\Gamma_2$ 에 하나씩, $\Gamma_2$ 의 $11$ 은 $\Gamma_1$ 에 $2$ 개다. 그래서 층의 값으로 적으면 $A$ 는 다음 행렬이다.

$$
A=\begin{pmatrix}0&2&0\cr 1&0&1\cr 0&2&0\end{pmatrix}
$$

꼭짓점 $y$ 의 값에 $00$ 과 같은 비트의 수에서 다른 비트의 수를 뺀 값 $2-2\thinspace\mathrm{dist}(00,y)$ 를 곱하는 사상을 $A^\ast$ 라 한다. 층의 값으로 적으면 $A^\ast=\mathrm{diag}(2,0,-2)$ 다. 이 기저는 $A^\ast$ 의 고유벡터들이고, 그 기저에서 $A$ 는 대각선 바로 위아래 성분이 모두 $0$ 이 아닌 삼중대각 행렬이다.

기저를 $A$ 의 고유벡터로 바꾼다. $A$ 의 [고윳값](eigenvalues.md)은 $2,0,-2$ 이고 고유벡터는 $w_0=(1,1,1)$, $w_1=(1,0,-1)$, $w_2=(1,-1,1)$ 이다. $A^\ast$ 를 곱하면 $A^\ast w_0=(2,0,-2)=2w_1$, $A^\ast w_1=(2,0,2)=w_0+w_2$, $A^\ast w_2=2w_1$ 이다. 그래서 $w_0,w_1,w_2$ 로 적으면 $A^\ast$ 는 다음 행렬이다.

$$
\begin{pmatrix}0&1&0\cr 2&0&2\cr 0&1&0\end{pmatrix}
$$

이것도 대각선 바로 위아래가 모두 $0$ 이 아닌 삼중대각 행렬이다. $A$ 는 $A^\ast$ 의 고유벡터 기저에서, $A^\ast$ 는 $A$ 의 고유벡터 기저에서 삼중대각이다.

$A$ 의 고유벡터 성분은 고윳값 $\theta$ 의 다항식이다. $Au=\theta u$ 의 첫 행 $2u_1=\theta u_0$ 와 둘째 행 $u_0+u_2=\theta u_1$ 에서 $u_0=1$ 로 두면 $u_1=\theta/2$, $u_2=\theta^2/2-1$ 이다. $\theta=2,0,-2$ 를 넣으면 $w_0,w_1,w_2$ 가 나오고, 이 세 다항식은 $n=2$ 인 [Krawtchouk 다항식](krawtchouk-polynomials.md) $K_i$ 를 $\binom 2i$ 로 나눈 것이다.

# 정의

## 기약 삼중대각 행렬

정사각행렬 $T$ 의 $(i,j)$ 성분이 $\vert i-j\vert\gt 1$ 일 때마다 $0$ 이면 $T$ 를 **삼중대각 행렬(tridiagonal matrix)** 이라 한다. 삼중대각 행렬의 $(i,i+1)$ 성분과 $(i+1,i)$ 성분이 모두 $0$ 이 아니면 **기약(irreducible)** 이라 한다. 직관 절의 두 $3\times 3$ 행렬은 대각 성분이 모두 $0$ 이고 바로 위아래 성분이 $2,1$ 과 $1,2$ 또는 $1,2$ 와 $2,1$ 이므로 기약 삼중대각이다.

## Leonard 쌍

체 $K$ 위의 $d+1$ 차원 벡터 공간 $V$ 에서 선형사상의 짝 $(A,A^\ast)$ 가 다음 두 조건을 만족하면 **Leonard 쌍** 이라 한다[^1].

- $A$ 의 행렬이 기약 삼중대각이고 $A^\ast$ 의 행렬이 대각인 $V$ 의 기저가 있다.
- $A^\ast$ 의 행렬이 기약 삼중대각이고 $A$ 의 행렬이 대각인 $V$ 의 기저가 있다.

직관 절에서는 $d=2$ 이고, 첫째 조건의 기저가 층의 지시함수들, 둘째 조건의 기저가 $w_0,w_1,w_2$ 다.

## 표준 순서

$A$ 의 고윳값을 $\theta_0,\dots,\theta_d$ 로 늘어놓고 그 순서대로 고유벡터 기저를 잡았을 때 $A^\ast$ 의 행렬이 기약 삼중대각이면 그 순서를 **표준 순서(standard ordering)** 라 한다. $A^\ast$ 의 고윳값 $\theta^\ast_0,\dots,\theta^\ast_d$ 의 표준 순서도 같이 정한다. 직관 절에서 $\theta$ 의 순서 $2,0,-2$ 는 표준이다. $0,2,-2$ 로 늘어놓으면 $A^\ast w_1=w_0+w_2$ 가 첫째 기저벡터를 셋째 기저벡터로 보내므로 표준이 아니다.

# 성질

## 고윳값의 중복 없음

Leonard 쌍의 $A$ 와 $A^\ast$ 는 각각 서로 다른 고윳값 $d+1$ 개를 갖는다[^1]. 기약 삼중대각 행렬 $T$ 와 수 $\lambda$ 에 대해 $T-\lambda I$ 에서 첫 행과 마지막 열을 지우면 대각 성분이 $T$ 의 $(i+1,i)$ 성분인 하삼각 행렬이 남고, 이 성분들은 $0$ 이 아니다. 그래서 $T-\lambda I$ 의 계수는 $d$ 이상이고 고유공간은 모두 1 차원이다. $A$ 는 다른 기저에서 대각이므로 대각화할 수 있고, 고유공간이 모두 1 차원이므로 고윳값이 $d+1$ 개다.

## 두 표준 순서

$\theta_0,\dots,\theta_d$ 가 표준 순서이면 뒤집은 순서 $\theta_d,\dots,\theta_0$ 도 표준이고, 그 밖의 순서는 표준이 아니다[^1]. 그래서 Leonard 쌍의 고윳값은 양 끝을 고르는 것 말고는 순서가 정해진다.

## 고윳값의 점화식

$d\ge 3$ 이면 모든 $2\le i\le d-1$ 에서 다음 식을 만족하는 수 $\beta$ 가 있다[^1].

$$
\theta_{i-2}-\theta_{i+1}=(\beta+1)(\theta_{i-1}-\theta_i)
$$

같은 $\beta$ 로 $\theta^\ast$ 도 같은 식을 만족한다. $\beta=q+q^{-1}$ 이고 $q\ne\pm 1$ 이면 $\theta_i=a+bq^i+cq^{-i}$ 꼴이다. $\beta=2$ 이면 $\theta_i$ 는 $i$ 의 이차 이하 다항식이고, $\beta=-2$ 이면 $\theta_i=a+b(-1)^i+ci(-1)^i$ 꼴이다. $d$ 차원 [초입방체 그래프](hypercube-graphs.md)의 고윳값 $\theta_i=d-2i$ 는 $\beta=2$ 인 경우다.

## 삼중대각 관계

Leonard 쌍은 위의 $\beta$ 와 어떤 수 $\gamma,\gamma^\ast,\varrho,\varrho^\ast$ 에 대해 다음 두 식을 만족한다[^1]. 이 두 식을 **삼중대각 관계(tridiagonal relations)** 라 한다.

$$
\begin{aligned}
\lbrack A,\thinspace A^2A^\ast-\beta AA^\ast A+A^\ast A^2-\gamma(AA^\ast+A^\ast A)-\varrho A^\ast\rbrack&=0\cr
\lbrack A^\ast,\thinspace A^{\ast 2}A-\beta A^\ast AA^\ast+AA^{\ast 2}-\gamma^\ast(A^\ast A+AA^\ast)-\varrho^\ast A\rbrack&=0
\end{aligned}
$$

$\lbrack X,Y\rbrack=XY-YX$ 다. 직관 절의 두 행렬은 $\beta=2$, $\gamma=\gamma^\ast=0$, $\varrho=\varrho^\ast=4$ 에서 괄호 안의 식 자체가 $0$ 이 된다. 곧 $A^2A^\ast-2AA^\ast A+A^\ast A^2=4A^\ast$ 이고, $A$ 와 $A^\ast$ 를 바꾼 식도 성립한다.

## 다항식과 쌍대성

표준 순서를 잡고 $A^\ast$ 의 고유벡터 기저에서 $A$ 의 고유벡터를 적으면, 직관 절처럼 $i$ 번째 성분이 고윳값의 $i$ 차 다항식 $u_i$ 다. $A$ 와 $A^\ast$ 의 역할을 바꾸면 $\theta^\ast$ 의 다항식 $u^\ast_j$ 가 나온다. $u_i(\theta_0)=u^\ast_i(\theta^\ast_0)=1$ 로 맞추면 모든 $0\le i,j\le d$ 에서 다음 등식이 성립한다[^1].

$$
u_i(\theta_j)=u^\ast_j(\theta^\ast_i)
$$

이 등식을 **Askey–Wilson 쌍대성(Askey–Wilson duality)** 이라 한다. 직관 절에서 $u_i(\theta_j)$ 를 $j$ 행 $i$ 열에 놓은 표는 행이 $w_0,w_1,w_2$ 인 대칭 행렬이다.

## Leonard 정리

Leonard 는 다항식 열 $u_0,\dots,u_d$ 와 $u^\ast_0,\dots,u^\ast_d$ 가 각각 삼항 점화식을 만족하고 위의 쌍대성으로 이어져 있으면 두 열이 q-Racah 다항식(q-Racah polynomial)이거나 그 극한, 또는 Bannai–Ito 다항식(Bannai–Ito polynomial)임을 보였다[^2][^3]. 이것을 **Leonard 정리(Leonard's theorem)** 라 한다. q-Racah 의 극한에는 q-Hahn, 쌍대 q-Hahn, q-Krawtchouk 꼴들, Racah, [Hahn 다항식](hahn-polynomials.md), 쌍대 Hahn, Krawtchouk 다항식이 있다. Terwilliger 는 Leonard 쌍을 고윳값 두 열과 수 두 열로 된 매개변수 배열(parameter array)로 분류했고, 그 분류의 각 꼴이 이 다항식 꼴과 하나씩 대응한다[^4].

## Q-다항식 거리 정칙 그래프

거리 정칙 그래프의 연관 체계가 Q-다항식이고, $E_1$ 이 Q-다항식 순서의 첫 사영이라 하자. 정점 $x$ 를 고정하고, 정점 $y$ 의 값에 $E_1$ 의 $(x,y)$ 성분의 $\vert X\vert$ 배를 곱하는 대각 사상을 $A^\ast$ 라 하자. 그러면 $\Gamma_0,\dots,\Gamma_d$ 의 지시함수가 펼치는 공간에서 인접행렬 $A$ 와 $A^\ast$ 는 Leonard 쌍이다[^5]. $A^\ast$ 를 $x$ 에 대한 쌍대 인접행렬(dual adjacency matrix)이라 한다. 초입방체 그래프에서는 곱하는 값이 $d-2\thinspace\mathrm{dist}(x,y)$ 이고, 직관 절의 $A^\ast$ 가 $d=2$ 인 경우다.

# 활용

- Q-다항식 거리 정칙 그래프의 분류. 위 절의 Leonard 쌍에 Leonard 정리를 쓰면 그래프의 고윳값과 교차 배열이 q-Racah 꼴과 그 극한 가운데 하나로 정해진다. [Hamming 그래프](hamming-graphs.md)는 Krawtchouk 꼴, [Johnson 그래프](johnson-graphs.md)는 Hahn 과 쌍대 Hahn 의 짝이다[^3].
- 직교다항식의 선형대수적 특성화. Askey 도식(Askey scheme)에서 유한 개로 끝나는 다항식 꼴들을 Leonard 쌍의 매개변수 배열로 한꺼번에 적을 수 있고, 극한 관계는 매개변수의 극한이 된다[^4].
- [Terwilliger 대수](terwilliger-algebra.md). 연관 체계의 인접행렬들과 쌍대 인접행렬들이 생성하는 대수의 얇은 기약 가군마다 위 절과 같은 방식으로 Leonard 쌍이 생긴다[^5]. 가군의 구조를 Leonard 쌍의 매개변수로 적는다.

[^1]: P. Terwilliger, Two linear transformations each tridiagonal with respect to an eigenbasis of the other, *Linear Algebra Appl.* **330** (2001), 149–203.
[^2]: D. A. Leonard, Orthogonal polynomials, duality and association schemes, *SIAM J. Math. Anal.* **13** (1982), 656–663.
[^3]: E. Bannai, T. Ito, *Algebraic Combinatorics I: Association Schemes*, Benjamin/Cummings (1984), 3 장.
[^4]: P. Terwilliger, Two linear transformations each tridiagonal with respect to an eigenbasis of the other; comments on the parameter array, *Des. Codes Cryptogr.* **34** (2005), 307–332.
[^5]: P. Terwilliger, The subconstituent algebra of an association scheme I, *J. Algebraic Combin.* **1** (1992), 363–388.

# 연관 문서

## 선수지식

- [연관 체계](association-schemes.md)
- [직교다항식](orthogonal-polynomials.md)

## 더 알아보기

- [Terwilliger 대수](terwilliger-algebra.md)

#combinatorics #linear_algebra #graph_theory
