# Menger 정리

# 개요

**Menger 정리(Menger's theorem)** 는 그래프에서 인접하지 않은 두 정점 $s,t$ 를 잇고 중간 정점을 함께 쓰지 않는 경로의 최대 개수가, 지우면 $s$ 와 $t$ 가 끊기는 정점의 최소 개수와 같다는 정리다. 통신망의 두 도시가 중계소 몇 곳의 고장까지 견디는지 알려면, 고장 낼 중계소의 조합을 모두 시험하는 대신 중계소를 함께 쓰지 않는 경로가 몇 개인지 세면 된다. 그런 경로는 [네트워크 흐름](network-flow.md)의 증가 경로로 찾는다.

# 직관

통신망의 두 도시 $s,t$ 가 중계소 몇 곳이 고장 나도 이어져 있는지를 묻는다. $s$ 에서 $t$ 로 가는 경로가 중계소를 공유하지 않고 $k$ 개 있으면, 중계소가 $k-1$ 곳 고장 나도 경로 하나는 남는다. 거꾸로 $s$ 와 $t$ 를 끊는 중계소 $m$ 곳이 있으면 경로마다 그 가운데 한 곳을 지나고, 경로끼리 중계소를 공유하지 않으므로 경로는 $m$ 개 이하다.

경로를 하나씩 탐욕적으로 고르면 막힐 수 있다. 정점 $s,a,b,t$ 와 간선 $sa$, $ab$, $bt$, $sb$, $at$ 가 있는 그래프에서 처음에 $s\text{–}a\text{–}b\text{–}t$ 를 고르면 $a$ 와 $b$ 를 모두 써서 둘째 경로를 고를 수 없다. 그런데 $s\text{–}a\text{–}t$ 와 $s\text{–}b\text{–}t$ 는 중계소를 공유하지 않는 경로 두 개이고, $s$ 와 $t$ 를 끊으려면 $a$ 와 $b$ 를 모두 지워야 한다. 아래 왼쪽 그림의 굵은 선이 탐욕적으로 고른 경로이고, 오른쪽 그림의 굵은 선이 두 경로다.

![탐욕적으로 고른 경로 하나와 중계소를 함께 쓰지 않는 경로 두 개를 나란히 그린 그림](figures/menger-theorem-rerouting.svg)

막힌 이유는 첫 경로가 $a$ 에서 $b$ 로 돌아간 것이다. 둘째 경로를 $s$ 에서 $b$ 로 보낸 뒤 첫 경로의 간선 $ab$ 를 거꾸로 타 $a$ 에 가고 $a$ 에서 $t$ 로 가게 하면, 두 경로가 $ab$ 를 서로 지워 $s\text{–}a\text{–}t$ 와 $s\text{–}b\text{–}t$ 가 된다. 흐름의 증가 경로가 이 고쳐 고르기이고, 고쳐 고를 수 없을 때 끊는 집합이 나타난다는 것이 이 정리다.

# 정의

그래프 $G=(V,E)$ 의 서로 다른 두 정점 $s,t$ 를 잇는 경로들이 끝점 말고는 정점을 공유하지 않으면 **내부 서로소 경로(internally disjoint paths)** 라 한다. $s,t$ 가 인접하지 않을 때, $S\subseteq V\setminus\lbrace s,t\rbrace$ 를 지운 그래프에 $s$ 에서 $t$ 로 가는 경로가 없으면 $S$ 를 **분리 집합(separating set)** 이라 한다.

직관 절의 그래프에서 $s\text{–}a\text{–}t$ 와 $s\text{–}b\text{–}t$ 는 내부 서로소 경로이고, $s\text{–}a\text{–}b\text{–}t$ 와 $s\text{–}b\text{–}t$ 는 $b$ 를 공유하므로 내부 서로소가 아니다. $\lbrace a,b\rbrace$ 는 분리 집합이고, $\lbrace a\rbrace$ 를 지우면 $s\text{–}b\text{–}t$ 가 남으므로 분리 집합이 아니다.

Menger 정리의 정점 판본은 $s,t$ 가 인접하지 않으면 내부 서로소 $s\text{–}t$ 경로의 최대 개수가 분리 집합의 최소 크기와 같다는 정리다. K. Menger 가 1927 년에 증명했다[^1]. 간선 판본은 간선을 공유하지 않는 $s\text{–}t$ 경로의 최대 개수가, 지우면 $s$ 에서 $t$ 로 가는 경로가 없어지는 간선 집합의 최소 크기와 같다는 정리다. 직관 절의 그래프에서는 두 판본의 값이 모두 $2$ 이고, 정점 판본에서는 $\lbrace a,b\rbrace$ 가, 간선 판본에서는 $\lbrace sa,sb\rbrace$ 가 최소 집합이다.

정점이 $k+1$ 개 이상이고 정점을 $k$ 개 미만으로 지우면 언제나 연결 그래프가 남는 그래프를 **$k$ 연결(k-connected)** 이라 하고, $k$ 연결인 가장 큰 $k$ 를 **연결도(connectivity)** $\kappa(G)$ 라 한다. 간선을 $k$ 개 미만으로 지우면 언제나 연결 그래프가 남는 가장 큰 $k$ 를 **간선 연결도(edge connectivity)** $\lambda(G)$ 라 한다.

직관 절의 그래프는 정점 하나를 지우면 연결 그래프가 남고 $a,b$ 를 지우면 끊기므로 $\kappa=2$ 다. 간선 하나를 지워도 순환 $s,a,t,b,s$ 의 나머지가 남아 연결이고 $sa,sb$ 를 지우면 $s$ 가 떨어지므로 $\lambda=2$ 다.

# 성질

## 흐름으로 하는 증명

두 판본은 유향 그래프에서도 성립하고, 흐름으로 증명된다. 간선 판본은 유향 그래프의 간선마다 용량 $1$ 을 두고 최대유량 최소절단 정리(max-flow min-cut theorem)를 쓴다. 정수 최대 흐름은 간선을 공유하지 않는 경로들로 나뉘고, 최소 절단을 건너는 간선이 끊는 간선 집합이다. 무향 그래프는 간선마다 두 방향의 간선을 둔다.

정점 판본은 $s,t$ 가 아닌 정점 $v$ 를 두 정점 $v_{\mathrm{in}},v_{\mathrm{out}}$ 으로 나누고 그 사이에 용량 $1$ 의 간선을 하나 둔다. $v$ 로 들어오던 간선은 $v_{\mathrm{in}}$ 으로, $v$ 에서 나가던 간선은 $v_{\mathrm{out}}$ 에서 나가게 하고 용량을 무한대로 둔다. 그러면 최소 절단은 나눈 간선들만 건너고, 그 간선들의 정점이 분리 집합이다.

## Whitney 정리

Whitney 정리(Whitney's theorem)는 정점이 $k+1$ 개 이상인 그래프가 $k$ 연결인 것과 서로 다른 어느 두 정점도 내부 서로소 경로 $k$ 개로 이어지는 것이 동치라는 정리다[^2].

증명의 요지. 인접하지 않은 두 정점에는 정점 판본을 바로 쓴다. 인접한 $u,v$ 에서는 $G-uv$ 의 분리 집합이 $k-1$ 개 이상의 정점을 가짐을 보이면, 경로 $k-1$ 개에 간선 $uv$ 를 더해 $k$ 개가 된다. $G-uv$ 에서 $u$ 와 $v$ 를 가르는 $S$ 가 $k-2$ 개 이하라 하자. $S\cup\lbrace u,v\rbrace$ 밖의 정점 $w$ 는 $u$ 와 $v$ 가운데 하나, 예컨대 $u$ 와 갈라지므로 $G$ 에서 $S\cup\lbrace v\rbrace$ 가 $w$ 와 $u$ 를 가르고 크기가 $k-1$ 이하라 모순이다.

간선 판본에서도 같은 방식으로 $\lambda(G)\ge k$ 인 것과 어느 두 정점도 간선을 공유하지 않는 경로 $k$ 개로 이어지는 것이 동치다. 최소 차수(minimum degree)를 $\delta(G)$ 라 하면 $\kappa(G)\le\lambda(G)\le\delta(G)$ 이다. 차수가 가장 작은 정점의 간선을 모두 지우면 그 정점이 떨어지므로 둘째 부등식이 나온다.

## 부채 보조정리

부채 보조정리(fan lemma)는 $G$ 가 $k$ 연결이고 $v\notin U$, $\lvert U\rvert\ge k$ 이면 $v$ 에서 $U$ 의 서로 다른 정점 $k$ 개로 가는 경로가 존재해, 경로끼리 $v$ 에서만 만나고 끝점 말고는 $U$ 를 지나지 않는다는 보조정리다.

증명의 요지. $U$ 의 모든 정점과 인접한 새 정점 $w$ 를 더한 그래프도 $k$ 연결이므로, Whitney 정리로 $v$ 와 $w$ 를 잇는 내부 서로소 경로 $k$ 개를 잡고 $w$ 를 지운다.

G. A. Dirac 은 이 보조정리로 $k\ge 2$ 인 $k$ 연결 그래프에서 어느 정점 $k$ 개도 한 순환 위에 놓인다는 것을 증명했다[^3].

## 연결도의 계산

최소 간선 절단은 정점 $s$ 를 어떤 정점 $t$ 와 가르므로, $s$ 하나를 고정하고 나머지 정점 $t$ 마다 구한 $s\text{–}t$ 최대 흐름의 최솟값이 $\lambda(G)$ 다. M. Stoer 와 F. Wagner 는 흐름을 쓰지 않고 정점을 차례로 합치는 [Stoer–Wagner 알고리즘](stoer-wagner-algorithm.md)으로 무향 그래프의 최소 절단을 $O(\lvert V\rvert\lvert E\rvert+\lvert V\rvert^2\log\lvert V\rvert)$ 시간에 구했다[^4]. $\kappa(G)$ 는 정점을 나눈 그래프에서 정점 쌍마다 최대 흐름을 구해 얻는다.

# 활용

- [Chvátal–Erdős 정리](chvatal-erdos-theorem.md). 가장 긴 순환 밖의 정점에서 부채 보조정리로 경로 $\kappa(G)$ 개를 내어 순환을 늘린다.
- [매칭](matchings.md). 이분 그래프 $(X\cup Y,E)$ 에 $X$ 의 모든 정점과 인접한 $s$ 와 $Y$ 의 모든 정점과 인접한 $t$ 를 더하면, 내부 서로소 $s\text{–}t$ 경로가 매칭의 간선이고 분리 집합이 정점 덮개다. 정점 판본에서 König 정리(Kőnig's theorem)가 나온다.
- 망 신뢰성(network reliability). 통신망과 회로망에서 $k-1$ 곳의 고장을 견디는지는 연결도나 간선 연결도가 $k$ 이상인지와 같고, 위의 흐름 계산으로 판정한다.

[^1]: K. Menger, "Zur allgemeinen Kurventheorie", Fundamenta Mathematicae 10 (1927), 96–115.
[^2]: H. Whitney, "Congruent graphs and the connectivity of graphs", American Journal of Mathematics 54 (1932), 150–168.
[^3]: G. A. Dirac, "In abstrakten Graphen vorhandene vollständige 4-Graphen und ihre Unterteilungen", Mathematische Nachrichten 22 (1960), 61–85.
[^4]: M. Stoer, F. Wagner, "A simple min-cut algorithm", Journal of the ACM 44 (1997), 585–591.

# 연관 문서

## 선수지식

- [네트워크 흐름](network-flow.md)

## 더 알아보기

### 연결도와 구조

- [귀 분해](ear-decomposition.md)
- [Lovász 떼어내기 정리](lovasz-splitting-off-theorem.md)
- [극소 k 연결 그래프](minimally-k-connected-graphs.md)
- [Chvátal–Erdős 정리](chvatal-erdos-theorem.md)
- [Balinski 정리](balinski-theorem.md)

### 최소 절단 알고리즘

- [Gomory–Hu 나무](gomory-hu-tree.md)
- [Karger 축약 알고리즘](karger-min-cut.md)
- [Stoer–Wagner 알고리즘](stoer-wagner-algorithm.md)

#graph_theory #combinatorics #algorithms
