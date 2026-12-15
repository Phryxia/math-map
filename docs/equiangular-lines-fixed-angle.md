# 고정 각의 등각 직선

# 개요

**고정 각의 등각 직선(equiangular lines with a fixed angle)** 은 두 직선이 이루는 각을 하나로 정해 두고, 차원이 커질 때 그 각의 [등각 직선](equiangular-lines.md)을 몇 개까지 놓을 수 있는지 묻는 문제다. 정육면체의 네 대각선은 3 차원에서 서로 같은 각 $\arccos(1/3)$ 을 이루고, 같은 각을 지키며 차원을 늘리면 직선 수가 차원의 몇 배까지 늘어나는지가 물음이다. 직선의 쌍마다 내적의 부호를 간선으로 적은 그래프를 만들고, 그 그래프의 가장 큰 고윳값을 보아 답한다.

# 직관

정육면체의 대각선 방향을 다음 네 벡터로 잡는다.

$$
v_1=(1,1,1),\ v_2=(-1,-1,1),\ v_3=(1,-1,1),\ v_4=(-1,1,1)
$$

길이의 제곱은 모두 $3$ 이다. $v_1$ 과 $v_2$ 의 내적, $v_3$ 과 $v_4$ 의 내적은 $-1$ 이고 나머지 네 쌍의 내적은 $1$ 이다. 길이를 $1$ 로 맞추면 내적의 절댓값은 모두 $1/3$ 이므로 3 차원에 각 $\arccos(1/3)$ 의 직선 네 개가 있다.

내적이 $-1/3$ 인 쌍을 간선으로 이으면 서로 떨어진 간선 두 개로 된 그래프가 나온다. 이 그래프의 인접행렬(adjacency matrix)을 $A$, 성분이 모두 $1$ 인 $4\times 4$ 행렬을 $J$ 로 두면 단위 벡터들의 [Gram 행렬](gram-matrix.md)은 다음 식으로 쓴다.

$$
G=\frac23 I+\frac13 J-\frac23 A=\frac23(I-A)+\frac13 J
$$

간선 하나에 해당하는 $I-A$ 의 블록은 다음 행렬이고 계수가 $1$ 이다.

$$
\begin{pmatrix}1&-1\cr -1&1\end{pmatrix}
$$

그래서 $I-A$ 의 계수는 간선 수 $2$ 이고, 계수 $1$ 인 $J$ 를 더한 $G$ 의 계수는 $3$ 이하다. Gram 행렬의 계수는 벡터들이 차지하는 공간의 차원이므로 네 직선이 3 차원에 들어간다.

간선 하나가 차원 하나를 아낀다. 간선을 $m$ 개 두면 같은 계산으로 직선 $2m$ 개가 $m+1$ 차원에 들어가고, 차원 $d$ 에서 각 $\arccos(1/3)$ 의 직선을 $2(d-1)$ 개 놓을 수 있다. 각이 다르면 간선 대신 가장 큰 고윳값이 그 각에 맞는 작은 그래프를 되풀이해 놓는다.

# 정의

$0\lt\alpha\lt 1$ 을 고정하고 $\mathbb R^d$ 에서 각 $\arccos\alpha$ 인 등각 직선의 최대 개수를 $N_\alpha(d)$ 로 적는다. 단위 방향 벡터 $v_1,\dots,v_N$ 에 대해 $\langle v_i,v_j\rangle=-\alpha$ 인 쌍을 간선으로 하는 그래프를 이 벡터들의 그래프라 하고, 그 인접행렬을 $A$ 로 적는다. 직관 절의 네 벡터의 그래프는 서로 떨어진 간선 두 개다.

다음 값을 $\lambda$ 로 둔다.

$$
\lambda=\frac{1-\alpha}{2\alpha}
$$

그러면 Gram 행렬은 다음 식으로 쓴다.

$$
G=(1-\alpha)I+\alpha J-2\alpha A=2\alpha\Bigl(\lambda I-A+\frac12 J\Bigr)
$$

직관 절의 $\alpha=1/3$ 에서 $\lambda=1$ 이다. $v_i$ 를 $-v_i$ 로 바꾸는 Seidel 전환(Seidel switching)은 직선을 바꾸지 않고, 그래프에서 정점 $i$ 의 이웃과 비이웃을 맞바꾼다.

그래프의 인접행렬의 가장 큰 고윳값을 그 그래프의 스펙트럼 반지름(spectral radius)이라 한다. **스펙트럼 반지름 차수(spectral radius order)** $k(\lambda)$ 는 스펙트럼 반지름이 정확히 $\lambda$ 인 그래프의 정점 수의 최솟값이다. 그런 그래프가 없으면 $k(\lambda)=\infty$ 로 둔다[^1].

- 간선 하나의 스펙트럼 반지름은 $1$ 이므로 $k(1)=2$ 다. $\lambda=1$ 은 $\alpha=1/3$ 이다.
- 삼각형의 스펙트럼 반지름은 $2$ 이므로 $k(2)=3$ 이다. $\lambda=2$ 는 $\alpha=1/5$ 이다.
- $\lambda=3/2$ 는 정수 행렬의 고윳값이 될 수 없으므로 $k(3/2)=\infty$ 다. $\lambda=3/2$ 는 $\alpha=1/4$ 이다.

# 성질

## 구성에서 나오는 하한

$k=k(\lambda)$ 가 유한이면 모든 $d\ge 1$ 에서 다음 부등식이 성립한다[^1].

$$
N_\alpha(d)\ge\Bigl\lfloor\frac{k(d-1)}{k-1}\Bigr\rfloor
$$

스펙트럼 반지름이 $\lambda$ 인 정점 $k$ 개의 그래프 $H$ 를 잡는다. 정점 수가 최소이므로 $H$ 는 연결되어 있고, [Perron–Frobenius 정리](perron-frobenius.md)로 $\lambda$ 는 $H$ 의 단순 고윳값이다.

$d-1=m(k-1)+r$, $0\le r\lt k-1$ 로 쓰고 $H$ 의 복사본 $m$ 개와 고립 정점 $r$ 개로 된 그래프의 인접행렬을 $A$ 로 둔다. $\lambda I-A$ 는 양의 준정부호이고 영공간의 차원이 $m$ 이다. 정의 절의 $G=2\alpha(\lambda I-A+J/2)$ 는 대각이 $1$ 이고 나머지가 $\pm\alpha$ 인 양의 준정부호 행렬이며 계수가 $(mk+r)-m+1=d$ 이하다.

$G$ 를 $B^{\mathsf T}B$ 로 분해하면 $B$ 의 열이 $\mathbb R^d$ 의 등각 직선 $mk+r=\lfloor k(d-1)/(k-1)\rfloor$ 개를 준다. 직관 절은 $H$ 가 간선 하나, $m=2$, $r=0$ 인 경우다.

## Jiang–Tidor–Yao–Zhang–Zhao 정리

$\alpha$ 마다 $d_0$ 이 있어서 $d\ge d_0$ 이면 다음이 성립한다[^1].

$$
N_\alpha(d)=\begin{cases}\Bigl\lfloor\dfrac{k(d-1)}{k-1}\Bigr\rfloor & k=k(\lambda)\lt\infty,\cr d+o(d) & k(\lambda)=\infty.\end{cases}
$$

$k=2$ 인 $\alpha=1/3$ 에서는 $N_{1/3}(d)=2(d-1)$ 이고, Lemmens 와 Seidel 이 $d\ge 15$ 에서 먼저 증명했다[^2]. $k=3$ 인 $\alpha=1/5$ 에서는 $N_{1/5}(d)=\lfloor 3(d-1)/2\rfloor$ 다. 어느 $\alpha$ 에서나 $N_\alpha(d)/d$ 는 $k/(k-1)$ 로 수렴하고, $k=\infty$ 이면 $1$ 로 수렴한다.

이 정리 전에는 Balla, Dräxler, Keevash, Sudakov 가 $\alpha\ne 1/3$ 이면 큰 $d$ 에서 $N_\alpha(d)\le 1.93d$ 임을 보였다[^3].

## 상한 증명의 요지

$G$ 가 양의 준정부호이고 계수가 $d$ 이하이면 $\lambda I-A+J/2$ 의 영공간의 차원은 $N-d$ 이상이다. $J/2$ 는 계수 $1$ 이므로 다음이 성립한다.

- $A$ 는 고윳값 $\lambda$ 를 중복도 $N-d-1$ 이상으로 갖는다.
- $A$ 의 고윳값 가운데 $\lambda$ 보다 큰 것은 많아야 하나다.

1. [Ramsey 이론](ramsey-theory.md)의 Ramsey 정리(Ramsey's theorem)로 내적의 부호가 한쪽으로 고른 큰 직선 묶음을 찾고, 그 묶음을 기준으로 Seidel 전환을 하면 그래프의 최대 차수가 $\alpha$ 에만 의존하는 상수 $\Delta$ 이하가 된다[^1][^3].
2. 최대 차수가 $\Delta$ 이하인 연결 그래프에서 두 번째로 큰 고윳값의 중복도는 정점 수 $n$ 에 대해 $O(n/\log\log n)$ 이다[^1]. 정점 근처의 작은 공 안에서 닫힌 걸음의 수를 세어 증명한다.
3. 그래프를 연결 성분으로 나눈다. 스펙트럼 반지름이 $\lambda$ 보다 큰 성분은 많아야 하나이고, 그 성분에서 $\lambda$ 가 고윳값이면 두 번째로 큰 고윳값이므로 2 단계로 중복도가 $o(N)$ 이다. 스펙트럼 반지름이 정확히 $\lambda$ 인 성분은 정점이 $k$ 개 이상이고 $\lambda$ 를 한 번씩 가지므로 $N/k$ 개 이하다. 나머지 성분은 $\lambda$ 를 갖지 않는다.

세 단계를 합치면 $N-d-1\le N/k+o(N)$ 이고, 이를 풀면 $N\le kd/(k-1)+o(d)$ 다. 정확한 내림 꼴은 이 계산을 더 다듬어 얻는다[^1].

# 활용

- 상대 상한을 쓸 수 없는 범위. [등각 직선](equiangular-lines.md) 문서의 상대 상한은 $d\alpha^2\lt 1$ 일 때만 쓸 수 있으므로 $\alpha$ 를 고정하고 $d$ 를 키우면 쓸 수 없다. 이 정리가 그 범위에서 $N_\alpha(d)$ 를 정한다.
- 구면 두 거리 집합(spherical two-distance set). 단위 구면 위에서 두 점의 내적이 두 값 $a,b$ 만 나오는 점 집합의 최대 크기를, 같은 저자들이 부호 그래프(signed graph)의 고윳값 중복도로 바꾸어 정했다[^4].
- 그래프의 고윳값 중복도. 2 단계의 상한은 그 자체로 최대 차수가 유계인 연결 그래프의 두 번째 고윳값에 관한 정리로 쓰인다.

[^1]: Z. Jiang, J. Tidor, Y. Yao, S. Zhang, Y. Zhao, "Equiangular lines with a fixed angle", *Annals of Mathematics* 194 (2021), 729–743.
[^2]: P. W. H. Lemmens, J. J. Seidel, "Equiangular lines", *Journal of Algebra* 24 (1973), 494–512.
[^3]: I. Balla, F. Dräxler, P. Keevash, B. Sudakov, "Equiangular lines and spherical codes in Euclidean space", *Inventiones Mathematicae* 211 (2018), 179–212.
[^4]: Z. Jiang, J. Tidor, Y. Yao, S. Zhang, Y. Zhao, "Spherical two-distance sets and eigenvalues of signed graphs", *Combinatorica* 43 (2023), 203–232.

# 연관 문서

## 선수지식

- [등각 직선](equiangular-lines.md)
- [Perron–Frobenius 정리](perron-frobenius.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #linear_algebra #graph_theory
