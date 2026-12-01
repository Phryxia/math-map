# Nowhere dense 그래프 모임

# 개요

**Nowhere dense 그래프 모임(nowhere dense graph class)** 은 가까운 정점끼리 묶어 한 점으로 합치는 일만으로는 큰 완전 그래프를 만들 수 없는 그래프들의 모임이다. 간선 수가 정점 수의 몇 배 안쪽인 그래프도, 완전 그래프 $K_n$ 의 간선마다 정점 하나를 끼워 넣은 것이면 끼운 정점을 한쪽 끝에 합쳐 $K_n$ 이 되살아난다. 이 개념은 합치는 범위의 반지름마다 만들 수 있는 완전 그래프의 크기가 유계인지로 성김을 재고, 부분그래프에 대해 닫힌 그래프 모임에서 1차 논리 문장을 빠르게 판정할 수 있는 경계가 이 조건과 일치한다.

# 직관

[Seese 정리](seese-theorem.md)는 정점의 이웃 수가 상수 이하인 그래프에서 1차 문장을 선형 시간에 판정한다. [평면 그래프](planar-graphs.md)에는 이웃이 많은 정점이 있지만 간선 수가 $3n$ 보다 작아 여전히 성기다. 그래서 간선 수가 정점 수의 상수배 이하인 것을 성김으로 삼으면 되는지 본다.

완전 그래프 $K_n$ 의 간선마다 가운데에 새 정점을 하나씩 넣은 그래프를 $K_n$ 의 1번 세분이라 한다. 정점은 $n+n(n-1)/2$ 개, 간선은 $n(n-1)$ 개이므로 간선 수가 정점 수의 두 배보다 작다. 그런데 새 정점마다 양 끝 가운데 하나에 합치면 $K_n$ 이 되살아난다.

아래 그림의 왼쪽은 $K_4$ 의 1번 세분이고, 작은 점이 끼워 넣은 정점이다. 같은 색의 정점을 한 점으로 합치면 오른쪽의 $K_4$ 가 된다.

![왼쪽에 꼭짓점 네 개 사이의 간선 여섯 개에 작은 정점을 하나씩 끼운 그래프, 오른쪽에 그 작은 정점들을 같은 색의 꼭짓점에 합친 완전 그래프 K4](figures/nowhere-dense-graph-classes-subdivided-k4.svg)

합친 덩어리는 꼭짓점 하나와 그 이웃 몇 개로, 반지름이 $1$ 이다. 그래서 성김은 반지름 $r$ 이하의 덩어리를 합친 뒤에도 남아야 한다. 간선마다 정점을 $n$ 개씩 끼운 $K_n$ 들의 모임에서는, 반지름 $r$ 의 덩어리가 끼운 길을 $2r$ 개 정점까지만 덮으므로 $n\gt 2r$ 이면 $K_n$ 의 간선을 되살리지 못한다. 반지름마다 되살릴 수 있는 완전 그래프의 크기가 유계인 모임이 nowhere dense 모임이다.

# 정의

## 얕은 마이너

그래프 $H$ 가 그래프 $G$ 의 **$r$ 얕은 마이너(r-shallow minor)** 라는 것은, $H$ 의 정점 $v$ 마다 $G$ 의 연결된 부분그래프 $B_v$ 가 있어 다음을 만족한다는 뜻이다.

- 서로 다른 $u,v$ 에서 $B_u$ 와 $B_v$ 는 정점을 공유하지 않는다.
- 각 $B_v$ 에는 다른 모든 정점까지의 거리가 $r$ 이하인 정점이 있다.
- $H$ 의 간선 $uv$ 마다 $B_u$ 의 정점과 $B_v$ 의 정점을 잇는 $G$ 의 간선이 있다.

$G$ 의 $r$ 얕은 마이너 전체를 $G\mathbin{\nabla}r$ 로 쓰고, 그래프 모임 $\mathcal C$ 에 대해 $\mathcal C\mathbin{\nabla}r$ 은 $G\in\mathcal C$ 인 $G\mathbin{\nabla}r$ 전체의 합이다. $0$ 얕은 마이너는 부분그래프이고, 반지름 제한을 없애면 [그래프 마이너](graph-minors.md)다.

직관 절의 그림에서 $B_a$ 는 꼭짓점 $a$ 와 파란 작은 점 셋, $B_b$ 는 $b$ 와 빨간 작은 점 둘, $B_c$ 는 $c$ 와 초록 작은 점 하나, $B_d$ 는 $d$ 하나다. 각 덩어리는 꼭짓점에서 거리 $1$ 안에 있으므로 $K_4$ 는 $K_4$ 의 1번 세분의 $1$ 얕은 마이너다.

## Nowhere dense 와 유계 확장

그래프 모임 $\mathcal C$ 가 **nowhere dense** 라는 것은 모든 $r$ 에 대해 $K_t\notin\mathcal C\mathbin{\nabla}r$ 인 $t$ 가 있다는 뜻이다. nowhere dense 가 아닌 모임을 **somewhere dense** 라 한다.

$\mathcal C$ 가 **유계 확장(bounded expansion)** 을 가진다는 것은 모든 $r$ 에 대해 다음 값이 유한하다는 뜻이다.

$$
\sup\thinspace\left\lbrace\frac{\vert E(H)\vert}{\vert V(H)\vert} : H\in\mathcal C\mathbin{\nabla}r\right\rbrace
$$

$K_n$ 의 1번 세분 전체의 모임은 $K_n$ 을 모두 $1$ 얕은 마이너로 가지므로 somewhere dense 다. 간선마다 정점을 $n$ 개씩 끼운 $K_n$ 전체의 모임은 직관 절의 논법으로 $K_{2r+3}$ 을 $r$ 얕은 마이너로 갖지 않으므로 nowhere dense 다.

# 성질

## 모임 사이의 포함

정점의 이웃 수가 $\Delta$ 이하인 그래프의 모임과 평면 그래프의 모임은 유계 확장을 가진다. 이웃 수가 $\Delta$ 이하이고 $\Delta\ge 2$ 이면 반지름 $r$ 덩어리의 정점은 $\Delta^{r+1}$ 개 이하이고, 덩어리에서 나가는 간선도 그 $\Delta$ 배 이하다. 평면 그래프의 마이너는 평면 그래프이고 간선 수가 $3\vert V\vert$ 보다 작다. 같은 논법으로 어떤 고정된 그래프를 마이너로 갖지 않는 그래프의 모임도 유계 확장을 가진다.[^1]

유계 확장을 가지는 모임은 nowhere dense 다. $K_t$ 의 간선 수를 정점 수로 나눈 값은 $(t-1)/2$ 이므로, 그 값이 유계이면 $t$ 도 유계다. 역은 성립하지 않는다. nowhere dense 이지만 유계 확장을 가지지 않는 모임이 있다.[^1]

## 간선 수

$\mathcal C$ 가 부분그래프에 대해 닫힌 nowhere dense 모임이면, 모든 $\varepsilon\gt 0$ 에 대해 상수 $c$ 가 있어 $\mathcal C$ 의 정점 $n$ 개인 그래프는 간선이 $c\cdot n^{1+\varepsilon}$ 개 이하다.[^2] 유계 확장 모임에서는 $\varepsilon=0$ 으로 둘 수 있다.

## somewhere dense 모임의 세분

$\mathcal C$ 가 부분그래프에 대해 닫힌 somewhere dense 모임이면, 어떤 $r$ 이 있어 모든 그래프의 간선마다 정점을 $r$ 개씩 끼운 그래프가 $\mathcal C$ 에 들어 있다.[^1] 직관 절의 $K_n$ 의 1번 세분 전체가 이 꼴이다.

## 1차 논리 모델 검사의 경계

$\mathcal C$ 가 부분그래프에 대해 닫힌 모임이라 한다. $\mathcal C$ 가 nowhere dense 이면, 1차 문장 $\varphi$ 와 $\mathcal C$ 의 정점 $n$ 개인 그래프 $G$ 에 대해 $G\models\varphi$ 를 $f(\vert\varphi\vert,\varepsilon)\cdot n^{1+\varepsilon}$ 시간에 판정한다.[^3] $\mathcal C$ 가 somewhere dense 이면, 위 성질의 세분 위에서 "크기 $k$ 의 완전 그래프가 세분되어 들어 있다" 를 1차 문장으로 적어 크기 $k$ 의 완전 부분그래프 찾기를 $\mathcal C$ 위의 모델 검사로 옮긴다. 그래서 표준적인 복잡도 가정 아래 $f(\vert\varphi\vert)\cdot n^{c}$ 꼴의 시간에 판정하는 알고리즘이 없다.[^3]

# 활용

- 1차 논리 모델 검사. [Seese 정리](seese-theorem.md)의 유계 차수 그래프, 평면 그래프, 금지 마이너 그래프에서의 거의 선형 시간 판정이 nowhere dense 모임에서의 판정 하나에 포함된다.[^3]
- 고정된 부분그래프 세기. 유계 확장 모임에서는 고정된 그래프 $H$ 가 부분그래프로 들어 있는지와 그 개수를 정점 수에 선형인 시간에 구한다.[^1] 정점을 상수 개의 색으로 칠해 색 몇 개만 고른 부분그래프가 단순한 꼴이 되게 하는 분해가 이 계산에 쓰인다.
- 희소 그래프 이론의 정리를 한꺼번에 증명하는 틀. 유계 차수, 평면, 금지 마이너 모임에서 따로 증명하던 성질을 유계 확장이나 nowhere dense 조건 하나에서 증명한다.[^1]

[^1]: J. Nešetřil, P. Ossona de Mendez, Sparsity: Graphs, Structures, and Algorithms, Algorithms and Combinatorics 28, Springer (2012).

[^2]: J. Nešetřil, P. Ossona de Mendez, "On nowhere dense graphs", European Journal of Combinatorics 32 (2011), 600–617.

[^3]: M. Grohe, S. Kreutzer, S. Siebertz, "Deciding first-order properties of nowhere dense graphs", Journal of the ACM 64 (2017), Article 17.

# 연관 문서

## 선수지식

- [Seese 정리](seese-theorem.md)
- [그래프 마이너](graph-minors.md)

## 더 알아보기

- [나무 깊이](tree-depth.md)

#graph_theory #computation #logic #combinatorics
