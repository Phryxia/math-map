# 유효저항

# 개요

**유효저항(effective resistance)** 은 [그래프](graphs.md)를 전기 회로로 보고 간선 가중치를 전도도로 삼아, 두 정점 사이에 단위 전류를 흘릴 때의 전위차다. 두 도시 사이의 도로망이 얼마나 튼튼한지 볼 때 가장 짧은 길의 길이만으로는 우회로가 몇 개인지 알 수 없다. 길이 여럿이면 전류가 나뉘어 흘러 저항이 낮아지므로, 유효저항은 두 정점 사이의 경로가 얼마나 많고 짧은지를 한 수로 나타낸다. 값은 [그래프 Laplacian](graph-laplacian.md)의 선형방정식 하나를 풀어 구한다.

# 직관

모든 간선의 저항이 1 인 두 그래프를 비교한다.

![저항 1 인 간선 둘로 된 경로와, 그런 경로 둘을 병렬로 이은 그래프](figures/effective-resistance-series-parallel.svg)

그림의 양 끝 정점을 $u,v$ 라 하고 $u$ 에 전류 $1$ 을 넣어 $v$ 에서 뺀다. 왼쪽 경로 $u,x,v$ 에서는 전류 $1$ 이 두 간선을 차례로 지나고, 간선마다 전위가 $1$ 씩 떨어지므로 $u$ 와 $v$ 의 전위차가 $2$ 다. 오른쪽에서는 전류가 두 경로 $u,x,v$ 와 $u,y,v$ 로 $1/2$ 씩 나뉘고, 간선마다 전위가 $1/2$ 씩 떨어져 전위차가 $1$ 이다. 두 그래프 모두 $u$ 와 $v$ 사이 최단 경로의 길이는 $2$ 지만, 길이 여럿인 오른쪽의 전위차가 작다.

이 전위차가 유효저항이다. 우회로가 없는 간선에서는 모든 전류가 그 간선을 지나므로 유효저항이 그 간선의 저항과 같다.

# 정의

## 전위 방정식

연결된 유한 무향 그래프의 간선 가중치 $w_{ij}\gt 0$ 을 전도도로 보면 간선의 저항은 $1/w_{ij}$ 다. 간선 $(i,j)$ 의 전류는 Ohm 법칙(Ohm's law)으로 $w_{ij}(\varphi_i-\varphi_j)$ 이므로, 정점 $i$ 에서 흘러 나가는 전류는 다음 합이다.

$$
\sum_{j\sim i} w_{ij}(\varphi_i-\varphi_j)
$$

이 합은 그래프 Laplacian $L$ 로 쓴 $L\varphi$ 의 $i$ 번째 성분이다. $u \ne v$ 를 두 정점, $b = e_u - e_v$ 라 하자. 전위 $\varphi$ 는 다음 방정식을 만족한다.

$$
L\varphi=b
$$

$u$ 에서 전류 1 을 넣고 $v$ 에서 1 을 빼며 나머지 정점의 순유입이 0 이라는 조건이고, Kirchhoff 의 전류 법칙(Kirchhoff's current law)이다. 유효저항은 그때의 전위차, 곧 다음 값이다.

$$
R(u,v)=\varphi_u-\varphi_v
$$

직관 절의 왼쪽 경로에서 $\varphi=(\varphi_u,\varphi_x,\varphi_v)=(2,1,0)$ 이면 $L\varphi$ 의 $u$, $x$, $v$ 성분이 차례로 $2-1=1$, $(1-2)+(1-0)=0$, $0-1=-1$ 이라 방정식을 만족하므로 $R(u,v)=2$ 다. 오른쪽 그래프에서는 $\varphi_u=1$, $\varphi_x=\varphi_y=1/2$, $\varphi_v=0$ 이 방정식을 만족하고 $R(u,v)=1$ 이다.

# 성질

## 유일성

$L$ 이 특이행렬이므로 $\varphi$ 는 유일하지 않다. 그래프가 연결되어 있으면 $L$ 의 핵이 상수 벡터뿐이고 $b$ 가 상수 벡터와 직교하므로 해가 존재한다. 두 해는 상수만큼 다르므로 전위차는 유일하고, 기준 정점의 전위를 0 으로 고정하면 $\varphi$ 도 유일하다.

## 의사역행렬 표현

$L^+$ 를 [Moore–Penrose 의사역행렬](moore-penrose-pseudoinverse.md)이라 하면 $\varphi = L^+ b$ 를 택할 수 있고, 유효저항은 다음과 같다.

$$
R(u,v)=b^{\mathsf T}L^{+}b=L^+_{uu}-2L^+_{uv}+L^+_{vv}
$$

$L$ 을 고윳값 $\lambda_k$ 와 단위 고유벡터 $q_k$ 로 고유분해하면 다음 식을 얻는다.

$$
R(u,v)=\sum_{k:\lambda_k\gt 0}\frac{\left(q_k(u)-q_k(v)\right)^2}{\lambda_k}
$$

그래서 작은 [고윳값](eigenvalues.md)의 고유벡터가 두 정점에서 크게 다른 값을 가질수록 저항이 커진다.

## 에너지 해석

전위 방정식에서 다음 등식이 나온다.

$$
\varphi^{\mathsf T}L\varphi=\varphi^{\mathsf T}b=\varphi_u-\varphi_v=R(u,v)
$$

왼쪽은 간선마다 $w_{ij}(\varphi_i-\varphi_j)^2$ 을 더한 값, 곧 회로가 소비하는 에너지이므로 단위 전류를 흘릴 때의 소비 에너지가 유효저항이다.

Thomson 원리(Thomson's principle)에 따르면 유효저항은 $u$ 에서 $v$ 로 단위 전류를 보내는 모든 흐름 가운데 최소 에너지다. [Dirichlet 원리](dirichlet-principle.md)에 따르면 그 역수는 전위 함수에 대한 다음 최소화로 얻어진다.

$$
R(u,v)^{-1}=\min\Big\lbrace\varphi^{\mathsf T}L\varphi\ :\ \varphi_u-\varphi_v=1\Big\rbrace
$$

## Rayleigh 단조성

Rayleigh 단조성(Rayleigh monotonicity)은 다음이다. 간선을 추가하거나 전도도를 높이면 유효저항은 증가하지 않는다. 직관 절의 왼쪽 경로에 경로 $u,y,v$ 를 더하면 $2$ 가 $1$ 로 줄어든다.

기존 최적 흐름이 새 회로에서도 가능한 흐름이고 최솟값을 취하는 집합이 넓어졌기 때문이다. 간선을 끊으면 저항이 줄지 않는다. 이 단조성이 유효저항을 연결성의 척도로 쓰는 근거다.

## 거리 성질

$R$ 은 정점 집합 위의 거리함수다. 대칭성과 $R(u,v) = 0 \iff u = v$ 는 정의에서 나오고, 다음 삼각부등식은 에너지의 [볼록성](convexity.md)에서 따라온다.

$$
R(u,w)\le R(u,v)+R(v,w)
$$

$x_v=(L^+)^{1/2}e_v$ 로 두면 $R(u,v)=\lVert x_u-x_v\rVert^2$ 이므로 $R$ 은 제곱 유클리드 거리로 매장된다. 저항 기반 차원 축소와 임베딩이 이 성질을 쓴다.

## 신장트리와 견주기

Kirchhoff 의 [행렬-트리 정리](matrix-tree-theorem.md)를 쓰면 간선 $e=(u,v)$ 에 대해 다음이 성립한다.

$$
w_e\thinspace R(u,v)=\Pr[\thinspace e\in T\thinspace]
$$

$T$ 는 가중치에 비례하는 확률로 뽑은 무작위 신장트리이고, 전도도 곱하기 유효저항이 그 간선이 신장트리에 포함될 확률이다.

신장트리의 간선 수가 $n-1$ 이므로 모든 간선에 대해 더하면 다음 Foster 정리(Foster's theorem)가 나온다.

$$
\sum_{e=(u,v)\in E}w_e\thinspace R(u,v)=n-1
$$

중요도의 총합이 정점 수로 고정되므로 저항 기반 샘플링의 표본 수가 간선 수가 아니라 정점 수에 비례한다.

## 무작위 걷기와 견주기

$u$ 에서 출발해 $v$ 를 방문하고 돌아오는 기대 왕복시간 $C(u,v)$ 가 유효저항에 비례한다. 모든 간선 가중치의 합을 $m$ 이라 하면 다음이 성립한다.

$$
C(u,v)=2\thinspace m\thinspace R(u,v)
$$

왕복시간과 전위가 같은 [조화함수](harmonic-functions.md) 방정식을 만족하므로 이 등식이 나온다. 두 대상 사이의 대응은 [무작위 걷기](random-walks.md)에서 다룬다.

# 활용

- $w_eR(u,v)$ 가 간선의 중요도다. 값이 1 에 가까울수록 대체 불가능하고 0 에 가까울수록 잉여다. 이것이 [스펙트럼 희소화](spectral-sparsification.md)의 샘플링 확률이 되어, 유효저항에 비례해 간선을 뽑으면 $O(n \log n / \epsilon^2)$ 개의 간선으로 Laplacian [이차형식](quadratic-forms.md)을 근사한다[^1].
- 전염, 정보 확산, 혼잡처럼 흐름이 여러 경로로 분산되는 문제에서는 유효저항 거리가 최단 경로보다 적절하다. 모든 정점 쌍의 저항을 더한 값을 Kirchhoff 지표(Kirchhoff index)라 하며 네트워크의 견고함을 재는 값으로 쓴다.
- 정확한 계산은 $L^+$ 를 요구해 큰 그래프에서 비싸다. [Johnson–Lindenstrauss 사영](johnson-lindenstrauss-lemma.md)과 Laplacian 방정식의 빠른 해법을 결합해 모든 간선의 저항을 근사하고 그 값으로 샘플링한다.

[^1]: Spielman, Srivastava, *Graph Sparsification by Effective Resistances* (2008), https://arxiv.org/abs/0803.0929. 전기적 해석과 저항 기반 샘플링의 연결, Foster 정리의 역할. 전위 방정식과 [Schur 보수](schur-complement.md)의 관계는 Spielman 의 강의 노트 https://www.cs.yale.edu/homes/spielman/561/lect08-15.pdf 를 참고했다.

# 연관 문서

## 선수지식

- [그래프 Laplacian](graph-laplacian.md)

## 더 알아보기

- [스펙트럼 희소화](spectral-sparsification.md)
- [무작위 걷기](random-walks.md)

#graph_theory #linear_algebra
