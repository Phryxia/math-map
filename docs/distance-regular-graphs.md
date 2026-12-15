# 거리 정칙 그래프

# 개요

**거리 정칙 그래프(distance-regular graph)** 는 어느 정점에서 출발해도 거리별로 정점을 층으로 나눈 모양이 같은 그래프다. 정육면체의 꼭짓점과 모서리로 된 그래프에서는 어느 꼭짓점에서 보아도 거리 $0,1,2,3$ 인 꼭짓점이 $1,3,3,1$ 개이고, 각 꼭짓점이 앞 층, 같은 층, 다음 층에 갖는 이웃 수도 같다. 이 이웃 수들만으로 $4\times 4$ 행렬 하나를 만들면 $8\times 8$ 인접행렬의 고윳값과 중복도가 나온다.

# 직관

아래 그림은 세 비트 문자열을 정점으로 두고 한 비트만 다른 둘을 이은 정육면체 [그래프](graphs.md)를 $000$ 부터 잰 거리로 층을 나누어 그린 것이다. $\Gamma_i$ 는 $000$ 에서 거리 $i$ 인 정점들이다.

![세 비트 문자열 여덟 개를 000 부터 잰 거리 0, 1, 2, 3 에 따라 네 층으로 놓은 정육면체 그래프](figures/distance-regular-graphs-cube.svg)

$\Gamma_1$ 의 정점은 앞 층에 이웃이 $1$ 개, 다음 층에 $2$ 개다. $\Gamma_2$ 의 정점은 앞 층에 $2$ 개, 다음 층에 $1$ 개이고, $\Gamma_3$ 의 $111$ 은 앞 층에 $3$ 개다. 같은 층 안의 이웃은 없다. 출발점을 다른 정점으로 바꾸어도 비트를 뒤집는 대칭으로 옮겨지므로 이 수들은 같다.

인접행렬 $A$ 의 [고윳값](eigenvalues.md)을 구하려 한다. 고유벡터 $x$ 가 거리에만 의존하는 값, 곧 $\Gamma_i$ 위에서 $u_i$ 라 하자. $(Ax)$ 의 $\Gamma_i$ 성분은 이웃의 값의 합이므로 $\Gamma_1$ 에서 $u_0+2u_2$ 다. 층마다 적으면 $Ax=\theta x$ 에서 다음 식이 나온다.

$$
\begin{pmatrix}0&3&0&0\cr 1&0&2&0\cr 0&2&0&1\cr 0&0&3&0\end{pmatrix}\begin{pmatrix}u_0\cr u_1\cr u_2\cr u_3\end{pmatrix}=\theta\begin{pmatrix}u_0\cr u_1\cr u_2\cr u_3\end{pmatrix}
$$

이 $4\times 4$ [행렬](matrices.md)의 고윳값은 $3,1,-1,-3$ 이고 정육면체 그래프의 고윳값도 이 넷이다. $\theta=1$ 의 해는 $u=(1,1/3,-1/3,-1)$ 이다.

# 정의

연결 그래프 $G$ 의 지름이 $d$ 라 하자. 거리 $i$ 인 두 정점 $u,v$ 에 대해 $v$ 의 이웃 $w$ 가운데 $u$ 에서 거리가 $i-1$, $i$, $i+1$ 인 것의 수를 다음 식으로 정한다. $w\sim v$ 는 $w$ 가 $v$ 의 이웃이라는 뜻이다.

$$
\begin{gathered}
c_i=\lvert\lbrace w\sim v : \mathrm{dist}(u,w)=i-1\rbrace\rvert\cr
a_i=\lvert\lbrace w\sim v : \mathrm{dist}(u,w)=i\rbrace\rvert\cr
b_i=\lvert\lbrace w\sim v : \mathrm{dist}(u,w)=i+1\rbrace\rvert
\end{gathered}
$$

이 세 수가 $u,v$ 에 관계없이 $i$ 로만 정해지면 $G$ 를 **거리 정칙 그래프** 라 한다[^1]. 모든 정점의 이웃 수는 $k=b_0$ 이고 $a_i=k-b_i-c_i$ 다. 수열 $\lbrace b_0,b_1,\dots,b_{d-1};c_1,c_2,\dots,c_d\rbrace$ 를 **교차 배열(intersection array)** 이라 한다.

- 직관 절의 정육면체 그래프는 $\lbrace 3,2,1;1,2,3\rbrace$ 이다.
- [강정칙 그래프](strongly-regular-graphs.md) 문서의 [Petersen 그래프](petersen-graph.md)는 $\lbrace 3,2;1,1\rbrace$ 이다.
- 길이 $n$ 인 순환은 지름이 $\lfloor n/2\rfloor$ 이고 $b_0=2$ 이며 나머지 $b_i$ 와 $c_i$ 는 $1$ 이다. 다만 $n$ 이 짝수이면 $c_d$ 는 $2$ 다.
- 길이 $d$ 인 $q$ 진 문자열을 정점으로 두고 한 위치만 다른 둘을 이은 [Hamming 그래프](hamming-graphs.md) $H(d,q)$ 는 $b_i=(d-i)(q-1)$, $c_i=i$ 다. 정육면체 그래프는 $H(3,2)$ 다.

지름이 $2$ 인 거리 정칙 그래프는 연결된 강정칙 그래프와 같고, $k=b_0$, $\lambda=a_1$, $\mu=c_2$ 다.

# 성질

## 층의 크기

한 정점에서 거리 $i$ 인 정점 수 $k_i$ 는 다음 식으로 구한다.

$$
\begin{gathered}
k_0=1\cr
k_{i+1}=\frac{k_ib_i}{c_{i+1}}
\end{gathered}
$$

$\Gamma_i$ 와 $\Gamma_{i+1}$ 사이의 간선 수를 양쪽에서 세면 $k_ib_i=k_{i+1}c_{i+1}$ 이다. 정육면체는 $1,3,3,1$, Petersen 그래프는 $1,3,6$ 이다.

## 거리 행렬의 점화식

$\mathrm{dist}(u,v)=i$ 이면 $1$, 아니면 $0$ 인 행렬을 $A_i$ 라 하자. $A_0=I$, $A_1=A$ 이고 다음 점화식이 성립한다[^1].

$$
AA_i=b_{i-1}A_{i-1}+a_iA_i+c_{i+1}A_{i+1}
$$

좌변의 $(u,v)$ 성분은 $v$ 의 이웃 가운데 $u$ 에서 거리 $i$ 인 것의 수이고, $\mathrm{dist}(u,v)$ 가 $i-1,i,i+1$ 일 때 각각 $b_{i-1},a_i,c_{i+1}$ 이다. 따라서 $A_i$ 는 $A$ 의 $i$ 차 다항식이다.

## 고윳값

거리 정칙 그래프의 인접행렬은 서로 다른 고윳값을 정확히 $d+1$ 개 가진다. 그 값은 교차 배열로 만든 다음 삼중대각 행렬 $L$ 의 고윳값과 같다[^1].

$$
L=\begin{pmatrix}a_0&b_0&&\cr c_1&a_1&b_1&\cr &\ddots&\ddots&\ddots\cr &&c_d&a_d\end{pmatrix}
$$

지름이 $d$ 인 그래프에서는 $I,A,\dots,A^d$ 가 일차독립이어서 서로 다른 고윳값이 $d+1$ 개 이상이다. 거리 정칙 그래프에서는 점화식의 $i=d$ 경우에 $A_{d+1}$ 항이 없으므로 $A$ 가 $d+1$ 차 다항식을 만족한다.

## 중복도

$L$ 의 고윳값 $\theta$ 에 대해 $u_0=1$, $u_1=\theta/k$ 와 다음 점화식으로 $u_i$ 를 정한다.

$$
c_iu_{i-1}+a_iu_i+b_iu_{i+1}=\theta u_i
$$

정점이 $n$ 개이면 $\theta$ 의 중복도는 다음 식으로 나온다[^1].

$$
m(\theta)=\frac{n}{\sum_{i=0}^{d}k_iu_i^2}
$$

이 식을 Biggs 공식(Biggs' formula)이라 한다. 직관 절의 $\theta=1$ 에서 $k_iu_i^2$ 은 $1$, $1/3$, $1/3$, $1$ 이고 합이 $8/3$ 이므로 중복도는 $8\div(8/3)=3$ 이다. 중복도가 정수가 아닌 교차 배열은 어떤 그래프의 것도 아니다.

## Moore 상한

이웃이 $k$ 개이고 지름이 $d$ 인 그래프의 정점 수 $n$ 은 다음 부등식을 만족한다.

$$
n\le 1+k+k(k-1)+\cdots+k(k-1)^{d-1}
$$

등호가 성립하는 그래프를 Moore 그래프(Moore graph)라 한다. 그런 그래프는 $c_1=\cdots=c_{d-1}=1$, $a_0=\cdots=a_{d-1}=0$ 인 거리 정칙 그래프다. $k\ge 3$, $d\ge 3$ 이면 Moore 그래프는 없다[^2]. $d=2$ 의 경우는 강정칙 그래프 문서의 Hoffman–Singleton 정리다.

# 활용

- 부호 이론. Hamming 그래프 $H(n,q)$ 에서 [오류정정부호](error-correcting-codes.md)는 정점의 부분집합이고, 부호어 사이의 거리 분포는 거리 행렬 $A_i$ 로 적을 수 있다. 거리 정칙성에서 이 분포가 만족해야 하는 일차 부등식들이 나오고 부호 크기의 [Delsarte 선형계획 상한](delsarte-lp-bound.md)은 이 부등식들에서 출발한다.
- 그래프의 대칭. 어느 두 정점 쌍이든 거리가 같으면 자기동형사상으로 옮길 수 있는 거리 추이 그래프(distance-transitive graph)는 거리 정칙이다. 정육면체, Petersen 그래프, Hamming 그래프가 그 예다. 거리 추이가 아닌 거리 정칙 그래프도 있다[^1].

[^1]: A. E. Brouwer, A. M. Cohen, A. Neumaier, *Distance-Regular Graphs*, Springer, 1989. 4 장.
[^2]: E. Bannai, T. Ito, "On finite Moore graphs", *Journal of the Faculty of Science, University of Tokyo, Section IA* 20 (1973), 191–208. R. M. Damerell, "On Moore graphs", *Mathematical Proceedings of the Cambridge Philosophical Society* 74 (1973), 227–236.

# 연관 문서

## 선수지식

- [강정칙 그래프](strongly-regular-graphs.md)

## 더 알아보기

- [연관 체계](association-schemes.md)
- [Johnson 그래프](johnson-graphs.md)
- [Hamming 그래프](hamming-graphs.md)

#graph_theory #combinatorics #linear_algebra
