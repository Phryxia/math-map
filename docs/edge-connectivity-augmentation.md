# 간선 연결도 증강

# 개요

**간선 연결도 증강(edge-connectivity augmentation)** 은 그래프에 간선을 가장 적게 더해, 어느 간선 몇 개가 끊겨도 이어져 있는 그래프로 만드는 문제다. 가운데 지점 하나에 세 지점이 한 줄씩 이어진 통신망은 선 하나만 끊겨도 끝 지점이 떨어진다. 선 하나가 끊겨도 모두 이어져 있게 하려면 새 선을 몇 개 깔아야 하는지 묻는다.

새 선 하나는 떨어지기 쉬운 지점 묶음 두 곳까지만 보강할 수 있다. 이 셈에서 나오는 하한이 언제나 정확한 답이고, 그 답만큼의 선은 [Lovász 떼어내기 정리](lovasz-splitting-off-theorem.md)로 찾는다.

# 직관

가운데 정점 $c$ 에 정점 $l\_1$, $l\_2$, $l\_3$ 을 하나씩 이은 별 모양 그래프를 본다. 잎 $l\_i$ 마다 간선이 하나뿐이므로, 간선 하나가 끊겨도 이어져 있으려면 잎마다 간선이 하나 더 닿아야 한다. 새 간선 하나는 끝점이 둘이므로 잎 둘까지만 채운다. 잎이 셋이므로 새 간선은 둘 이상 있어야 한다.

둘로 충분한지는 다음 순서로 찾는다. 새 정점 $s$ 를 두고 잎마다 $s$ 와 잇는다. $s$ 의 간선 수가 홀수이므로 $sl\_1$ 을 하나 더 잇는다. 그러고 $s$ 의 간선을 둘씩 짝지어 $sl\_1$, $sl\_2$ 를 $l\_1l\_2$ 로, $sl\_1$, $sl\_3$ 을 $l\_1l\_3$ 으로 바꾼 뒤 $s$ 를 지운다.

아래 그림의 왼쪽은 $s$ 와 주황 점선 간선 넷을 더한 그래프이고, 오른쪽은 짝지어 바꾼 뒤의 그래프다. 오른쪽의 파란 간선 둘이 더한 간선이고, 어느 간선 하나가 끊겨도 나머지는 이어져 있다.

![왼쪽은 c 에 l1, l2, l3 을 이은 별과 위쪽의 새 정점 s 에서 l1 로 두 줄, l2 와 l3 으로 한 줄씩 그은 주황 점선이고, 오른쪽은 같은 별에 l1 에서 l2 와 l3 으로 파란 간선 둘을 더한 그래프](figures/edge-connectivity-augmentation-star.svg)

# 정의

$G=(V,E)$ 는 다중 간선을 허용하는 유한 그래프이고, 정점 집합 $X$ 에 대해 $X$ 의 경계를 지나는 간선의 수를 $d(X)$ 로 쓴다. 공집합도 $V$ 도 아닌 모든 $X$ 에서 $d(X)\ge k$ 이면 $G$ 는 간선 $k$ 연결이다.

간선 $k$ 연결 증강 문제는 $V$ 의 정점 쌍을 잇는 간선의 다중집합 $F$ 가운데 $G+F$ 가 간선 $k$ 연결인 것의 최소 크기 $\gamma\_k(G)$ 를 구하는 문제다.

$V$ 의 서로소이고 비어 있지 않으며 $V$ 와 다른 부분집합 $X\_1,\dots,X\_t$ 를 **부분 분할(subpartition)** 이라 하고, 그 **결손(deficiency)** 을 다음 값으로 둔다.

$$
\mathrm{def}(X\_1,\dots,X\_t)=\sum_{i=1}^t\max\bigl(0,\thinspace k-d(X\_i)\bigr)
$$

직관 절의 별에서 $k=2$ 이고 부분 분할 $\lbrace l\_1\rbrace,\lbrace l\_2\rbrace,\lbrace l\_3\rbrace$ 의 결손은 $3$ 이다.

# 성질

## 하한

새 간선 하나는 서로소인 $X\_1,\dots,X\_t$ 가운데 많아야 두 집합의 경계를 지나므로 결손을 많아야 $2$ 줄인다. 따라서 모든 부분 분할에서 다음이 성립한다.

$$
\gamma\_k(G)\ge\Bigl\lceil\frac12\mathrm{def}(X\_1,\dots,X\_t)\Bigr\rceil
$$

## Watanabe–Nakamura–Frank 정리

정리. $k\ge 2$ 이면 $\gamma\_k(G)$ 는 모든 부분 분할에서 잡은 $\lceil\mathrm{def}/2\rceil$ 의 최댓값과 같다.[^1][^2]

증명의 요지. 새 정점 $s$ 를 두고 $s$ 와 $V$ 의 정점을 잇는 간선을 충분히 많이 넣어, $V$ 의 공집합 아닌 모든 진부분집합 $X$ 에서 $d(X)\ge k$ 가 되게 한다. 이 성질을 지키는 동안 $s$ 의 간선을 하나씩 지워 더 지울 수 없게 만든다. 그러면 남은 간선 $sv$ 마다 $v$ 를 포함하고 $d(X)=k$ 인 $X\subseteq V$ 가 있다.

이런 $X$ 들 가운데서, [극소 k 연결 그래프](minimally-k-connected-graphs.md) 문서의 교차 부등식 두 개를 써서 서로소이고 $s$ 의 간선을 모두 받는 $X\_1,\dots,X\_t$ 를 고를 수 있다.[^2] 겹치는 두 집합의 합집합이 $V$ 가 아니면 첫 부등식으로 합집합도 $d=k$ 이고, 합집합이 $V$ 이면 둘째 부등식으로 두 차집합이 $d=k$ 다. $X\_i$ 로 가는 $s$ 의 간선 수는 $k-d\_G(X\_i)$ 이므로 $s$ 의 차수는 이 부분 분할의 결손이다.

$s$ 의 차수가 홀수이면 간선을 하나 더한다. $k\ge 2$ 이고 차수가 짝수이므로 Lovász 떼어내기 정리로 $s$ 의 간선을 모두 짝지어 떼어낼 수 있고, 떼어내기로 생긴 간선 $\lceil\mathrm{def}/2\rceil$ 개를 $G$ 에 더하면 간선 $k$ 연결이다.

## k = 1 의 예외

$k=1$ 에서는 정리가 성립하지 않는다. 간선이 없는 정점 네 개에서 부분 분할의 결손은 많아야 $4$ 이므로 하한은 $2$ 인데, 네 정점을 잇는 데는 간선이 셋 있어야 한다. 정점을 잇는 문제는 연결 성분이 $c$ 개이면 $\gamma\_1=c-1$ 이고, 이 차이는 Lovász 떼어내기 정리가 $k\ge 2$ 를 가정하는 것과 같은 이유에서 생긴다.

# 활용

- 나무의 간선 $2$ 연결 증강. 잎이 $\ell$ 개인 나무에서는 잎마다 결손이 $1$ 인 부분 분할이 최대이고, 더할 간선의 최소 수는 $\lceil\ell/2\rceil$ 이다. Eswaran 과 Tarjan 이 이 경우와 다리가 있는 일반 그래프의 경우를 선형 시간에 풀었고, 간선마다 비용이 다른 판본은 [NP-완전](np-completeness.md)(nondeterministic polynomial time complete)임을 보였다.[^3]
- 다항 시간 알고리즘. 증명의 각 단계, 곧 $s$ 의 간선을 지울 수 있는지의 판정과 떼어낼 짝의 선택은 최소 절단 계산으로 할 수 있으므로, 전체가 다항 시간에 끝난다.[^2]
- 통신망 설계. 이미 깔린 망에 선을 가장 적게 더해 선 $k-1$ 개가 끊겨도 통신이 되게 하는 문제가 이 꼴이다.

[^1]: Toshimasa Watanabe, Akira Nakamura, "Edge-connectivity augmentation problems", *Journal of Computer and System Sciences* 35 (1987), 96–144.
[^2]: András Frank, "Augmenting graphs to meet edge-connectivity requirements", *SIAM Journal on Discrete Mathematics* 5 (1992), 25–53.
[^3]: Kapali P. Eswaran, R. Endre Tarjan, "Augmentation problems", *SIAM Journal on Computing* 5 (1976), 653–665.

# 연관 문서

## 선수지식

- [Lovász 떼어내기 정리](lovasz-splitting-off-theorem.md)
- [극소 k 연결 그래프](minimally-k-connected-graphs.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #combinatorics #algorithms
