# Potts 모형

# 개요

**Potts 모형(Potts model)** 은 [그래프](graphs.md)의 정점마다 $q$ 가지 색 가운데 하나를 칠하고, 이웃한 정점끼리 색이 같을수록 확률이 커지게 한 확률 모형이다. 자석의 원자마다 방향이 $q$ 가지 가운데 하나이고 이웃 원자끼리 방향이 같으면 에너지가 낮다고 하자. 온도가 낮으면 넓은 영역이 같은 방향으로 맞춰지고 온도가 높으면 흩어진다. Potts 모형은 칠하는 방법 전체에 대한 가중합인 분배함수로 이 변화가 일어나는 온도를 계산한다.

# 직관

그래프 $G=(V,E)$ 의 정점에 $q$ 가지 색을 배정한다. 인접한 두 정점이 같은 색인 것을 금지하면 적절한 색칠이고, 그 개수가 색다항식(chromatic polynomial) $P(q)$ 다.

금지하는 대신 벌점을 주면 색칠의 개수를 세는 문제가 달라진다. 배정 자체는 $q^{\vert V\vert}$ 개 전부 허용하고, 같은 색인 변 하나마다 가중치 $1+v$ 를 곱한다. $v\gt 0$ 이면 같은 색이 많은 배정에 큰 가중치가 가고, $v=-1$ 이면 같은 색인 변이 하나라도 있는 배정의 가중치가 $0$ 이 되어 적절한 색칠만 남는다.

가중치의 총합을 계산한다. 변마다 곱하는 인자가 "같은 색이면 $1+v$, 다르면 $1$", 곧 $1+v\delta$ 꼴이다. 곱을 전개하면 각 항은 $v$ 를 고른 변들의 집합 $A$ 하나에 대응하고, 다음 등식을 얻는다.

$$
\sum_\sigma\prod_{uv\in E}\big(1+v\thinspace\delta_{\sigma(u),\sigma(v)}\big)=\sum_{A\subseteq E}v^{\vert A\vert}\sum_\sigma\prod_{uv\in A}\delta_{\sigma(u),\sigma(v)}
$$

안쪽 합에서 $A$ 의 변으로 이어진 정점들은 색이 같아야 하므로, 배정은 $A$ 의 연결성분마다 색 하나를 고르는 것이다. 성분이 $k(A)$ 개면 그런 배정이 $q^{k(A)}$ 개다. 따라서 총합은 변의 부분집합 $A$ 마다 $v^{\vert A\vert}q^{k(A)}$ 를 더한 값이고, 색칠 하나하나를 세던 문제가 변의 부분집합을 세는 문제로 바뀐다. [Tutte 다항식](tutte-polynomial.md)도 변의 부분집합에 대한 이런 합으로 정의한다.

# 정의

## Potts 측도

상태 배정 $\sigma:V\to\lbrace 1,\dots,q\rbrace$ 에 다음 확률을 준다.

$$
\pi(\sigma)=\frac{1}{Z}\prod_{uv\in E}\big(1+v\thinspace\delta_{\sigma(u),\sigma(v)}\big)
$$

$\delta$ 는 Kronecker 기호(Kronecker delta)이고, $v=e^{\beta}-1$ 에서 $\beta$ 는 역온도(inverse temperature)다. $v\gt 0$ 인 경우를 **강자성(ferromagnetic)**, $-1\le v\lt 0$ 인 경우를 **반강자성(antiferromagnetic)** 이라 한다.

정점 $a,b$ 와 변 $ab$ 하나로 된 그래프에서 $q=2$ 이면 배정이 네 개다. 두 정점이 같은 색인 배정 둘은 가중치가 $1+v$, 다른 색인 배정 둘은 가중치가 $1$ 이다.

## 분배함수

**분배함수(partition function)** 는 다음 가중치의 총합이다.

$$
Z_G(q,v)=\sum_{\sigma}\prod_{uv\in E}\big(1+v\thinspace\delta_{\sigma(u),\sigma(v)}\big)
$$

위의 변 하나짜리 그래프에서 $Z=2(1+v)+2$, 곧 $2v+4$ 이고, 같은 색일 확률은 $(2+2v)/(2v+4)$ 다. $v=0$ 이면 $1/2$ 이고 $v$ 가 커지면 $1$ 에 다가간다.

## 무작위 클러스터 모형

같은 매개변수로 변의 부분집합 $A\subseteq E$ 에 다음 확률을 주는 모형을 **무작위 클러스터 모형(random cluster model)** 이라 한다.

$$
\phi(A)=\frac{v^{\vert A\vert}q^{k(A)}}{Z_G(q,v)}
$$

$k(A)$ 는 $A$ 를 변 집합으로 하는 부분그래프의 연결성분 수이고 고립된 정점도 센다. $q$ 가 양의 정수가 아니어도 정의할 수 있다. 변 하나짜리 그래프에서 $\phi(\varnothing)=q^2/Z=4/(2v+4)$, $\phi(\lbrace ab\rbrace)=vq/Z=2v/(2v+4)$ 다.

# 성질

## Fortuin–Kasteleyn 등식

Fortuin–Kasteleyn 등식(Fortuin–Kasteleyn identity)은 다음이다.

$$
Z_G(q,v)=\sum_{A\subseteq E}v^{\vert A\vert}q^{k(A)}
$$

증명은 직관 절의 전개다. 변마다 두 항 가운데 하나를 고르는 것이 $A$ 를 고르는 것이고, 안쪽 합이 $A$ 의 성분마다 색 하나를 고르는 수 $q^{k(A)}$ 다. 좌변은 $q$ 가 정수일 때만 뜻이 있고 우변은 모든 $q$ 에서 다항식이므로, 이 등식이 Potts 모형을 [실수](real-numbers.md) $q$ 로 연장한다.

## Tutte 다항식과 대응

$k(A)=\vert V\vert-\vert A\vert+c(A)$ 에서 $c(A)$ 가 순환 차원이므로 랭크 [생성함수](generating-functions.md) 꼴로 바꾸면 다음이 성립한다[^1].

$$
Z_G(q,v)=q^{k(E)}v^{\vert V\vert-k(E)}\thinspace T\Big(\frac{q+v}{v},\thinspace 1+v\Big)
$$

$T$ 는 $G$ 의 Tutte 다항식이다. 쌍곡선 $(x-1)(y-1)=q$ 가 $q$ 를 고정한 Potts 모형의 궤적이고, $v$ 가 그 곡선 위를 움직인다. 강자성 $v\gt 0$ 이 $y\gt 1$ 에 대응한다.

## 특수한 값

- $v=-1$ 에서 같은 색인 변이 있는 배정의 가중치가 $0$ 이므로 $Z_G(q,-1)=P(q)$ 다. 반강자성 영도 극한이 [그래프 색칠](graph-coloring.md)의 수 세기다.
- $q=2$ 는 [Ising 모형](ising-model.md)이다. 상태 둘을 $\pm 1$ 로 적으면 $\delta_{\sigma(u),\sigma(v)}=(1+\sigma(u)\sigma(v))/2$ 이므로 가중치 $e^{\beta\delta}$ 가 $\exp(\beta\sigma(u)\sigma(v)/2)$ 의 상수배가 된다.
- $q=1$ 에서 $Z_G(1,v)=(1+v)^{\vert E\vert}$ 이고 무작위 클러스터 모형은 변을 독립으로 고르는 [무작위 그래프](erdos-renyi-graphs.md)다.

## 계산 복잡도

고정된 $q\ge 3$ 과 일반 그래프에서 $Z_G$ 를 계산하는 문제는 #P-난해다. Tutte 다항식의 값매김이 쌍곡선 $(x-1)(y-1)=q$ 위의 점에서 어렵다는 결과에서 나온다. [평면 그래프](planar-graphs.md)의 $q=2$ 는 Pfaffian 으로 다항시간에 계산할 수 있다.

# 활용

## Tutte 다항식의 값매김

Tutte 다항식의 $(x,y)$ 평면에서 신뢰도 다항식(reliability polynomial)과 흐름 다항식(flow polynomial)은 각각 직선 $x=1$ 과 $x=0$ 위의 값이고, Potts 분배함수는 쌍곡선 $(x-1)(y-1)=q$ 위의 값이다.

## 상전이

무작위 클러스터 표현에서 무한 성분이 생기는지가 상전이의 기준이다. 이 표현은 $q$ 가 정수가 아닐 때도 정의되고, $q\ge 1$ 이면 변의 집합에 대한 단조성이 성립해 결합 논법(coupling argument)을 쓸 수 있다.

## 표본추출

무작위 클러스터 표현의 변 집합과 색 배정을 번갈아 갱신하는 [Swendsen–Wang 알고리즘](swendsen-wang-algorithm.md)은 임계점 근처에서 한 정점씩 갱신하는 방법보다 [혼합시간](mixing-time.md)이 짧다. 성분 하나의 색을 통째로 바꾸므로 큰 덩어리가 한 단계에서 움직인다.

[^1]: Sokal, A. D. "The multivariate Tutte polynomial", in *Surveys in Combinatorics 2005*, Cambridge University Press, 2005, 173–226.

# 연관 문서

## 선수지식

- [Tutte 다항식](tutte-polynomial.md)

## 더 알아보기

- [Ising 모형](ising-model.md)
- [Swendsen–Wang 알고리즘](swendsen-wang-algorithm.md)

#combinatorics #graph_theory #probability
