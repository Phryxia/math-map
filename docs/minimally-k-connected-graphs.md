# 극소 k 연결 그래프

# 개요

**극소 k 연결 그래프(minimally k-connected graph)** 는 연결이 끊어지지 않을 만큼 튼튼하되, 간선을 하나라도 빼면 그 튼튼함이 깨지는 그래프다. 통신망에서 어느 선 하나가 끊겨도 모든 지점이 이어져 있게 하려고 선을 깔았는데, 비용을 줄이려고 빼도 되는 선을 하나씩 뺀다고 하자. 더 뺄 선이 없게 되었을 때 선이 딱 둘만 남은 지점이 반드시 있는가를 묻는다.

Mader 의 정리는 그런 지점이 언제나 있다고 답한다. 그 지점을 출발점으로 삼아 그래프를 작게 줄이는 귀납법이 연결도에 관한 정리의 증명에 쓰인다.

# 직관

정점 $a$, $b$ 와 정점 $x$, $y$, $z$ 를 두고 $x$, $y$, $z$ 를 각각 $a$ 와 $b$ 에 이은 그래프를 본다. 아래 그림에서 파란 정점이 $x$, $y$, $z$ 다.

![정점 a 를 위에, b 를 아래에, 파란 정점 x, y, z 를 가운데 한 줄에 두고 x, y, z 를 각각 a 와 b 에 이은 그래프](figures/minimally-k-connected-graphs-k23.svg)

어느 간선 하나가 끊겨도 나머지는 이어져 있다. 예를 들어 $ax$ 가 끊기면 $x$ 에서 $b$ 를 거쳐 $a$ 로 간다.

간선 $ax$ 를 아예 빼 버리면 $x$ 에는 간선 $xb$ 하나만 남고, 그 $xb$ 가 끊기면 $x$ 가 떨어진다. 그러므로 $ax$ 는 뺄 수 없다. 다른 간선도 모두 $x$, $y$, $z$ 가운데 하나에 닿아 있으므로 같은 일이 생긴다. 이 그래프는 뺄 간선이 없고, 간선이 둘뿐인 정점 $x$, $y$, $z$ 가 있다.

정점 네 개를 모두 이은 완전그래프 $K\_4$ 는 모든 정점에 간선이 셋이다. $K\_4$ 에서 간선 하나를 빼도 남은 그래프는 어느 간선 하나가 끊겨도 이어져 있으므로, $K\_4$ 에는 뺄 간선이 있다. 빼도 되는 간선이 없을 때까지 빼야 간선이 둘인 정점이 생긴다.

# 정의

$G=(V,E)$ 는 고리가 없고 다중 간선을 허용하는 유한 그래프다. 정점 집합 $S$ 에 대해 $S$ 의 정점과 $S$ 밖의 정점을 잇는 간선의 수를 $d(S)$ 로 쓰고, 정점 $v$ 의 차수는 $d(\lbrace v\rbrace)$ 다.

공집합도 $V$ 도 아닌 모든 $S$ 에서 $d(S)\ge k$ 이면 $G$ 를 **간선 k 연결(k-edge-connected)** 이라 한다. [Menger 정리](menger-theorem.md)에 따라 이것은 어느 두 정점 사이에도 간선을 공유하지 않는 경로가 $k$ 개 있는 것과 같다. 직관 절의 그래프는 간선 $2$ 연결이다.

간선 $k$ 연결이고 어느 간선 $e$ 를 지운 $G-e$ 도 간선 $k$ 연결이 아니면 $G$ 를 **극소 간선 k 연결(minimally k-edge-connected)** 이라 한다. 직관 절의 그래프는 극소 간선 $2$ 연결이고, $K\_4$ 는 간선 $3$ 연결이므로 간선 $2$ 연결이지만 극소 간선 $2$ 연결은 아니다. $k=1$ 이면 극소 간선 $1$ 연결 그래프는 나무다.

$d(S)=k$ 인 $S$ 를 **꽉 찬 집합(tight set)** 이라 한다. 직관 절의 그래프에서 $\lbrace x\rbrace$ 는 꽉 찬 집합이고, $\lbrace a,x\rbrace$ 는 $d=3$ 이라 꽉 찬 집합이 아니다.

정점을 하나 지워도 연결되어 있는 정점 수의 기준으로 같은 정의를 한 것이 **극소 k 연결 그래프** 다. 정점이 $k+1$ 개 이상이고, 정점을 $k-1$ 개 이하로 어떻게 지워도 연결되어 있으며, 어느 간선을 지우면 이 성질이 깨지는 그래프다. 직관 절의 그래프는 극소 $2$ 연결 그래프이기도 하다.

# 성질

## 꽉 찬 집합의 교차

간선 수 $d$ 는 정점 집합 $X$, $Y$ 에 대해 다음 두 부등식을 만족한다.

$$
\begin{aligned}
d(X)+d(Y)&\ge d(X\cap Y)+d(X\cup Y),\cr
d(X)+d(Y)&\ge d(X\setminus Y)+d(Y\setminus X)
\end{aligned}
$$

증명. 간선마다 양변에서 세는 횟수를 비교한다. 예를 들어 $X\setminus Y$ 와 $Y\setminus X$ 를 잇는 간선은 왼쪽에서 두 번, 첫 식의 오른쪽에서 $0$ 번 세어진다. 나머지 간선은 양변에서 같은 횟수로 세어지거나 왼쪽에서 더 많이 세어진다.

## Mader 정리

정리. 극소 간선 $k$ 연결 그래프에는 차수가 정확히 $k$ 인 정점이 있다.[^1]

증명. 극소성 때문에 간선 $uv$ 마다 꽉 찬 집합 $Y$ 가 있어 $u\in Y$, $v\notin Y$ 다. $G-uv$ 에서 $d(Y)\le k-1$ 인 $Y$ 를 잡으면 $uv$ 가 $Y$ 의 경계를 지나야 하기 때문이다. 이제 포함관계로 극소인 꽉 찬 집합 $X$ 를 하나 잡고 $\vert X\vert=1$ 임을 보인다.

$\vert X\vert\ge 2$ 라 하자. $X$ 안에 간선이 없으면 정점의 차수가 모두 $k$ 이상이므로 $d(X)\ge 2k\gt k$ 여서 모순이다. 그러므로 $X$ 안에 간선 $uv$ 가 있고, 그 간선을 가르는 꽉 찬 집합 $Y$ 가 있다. $X\cap Y$ 와 $X\setminus Y$ 는 $u$, $v$ 가운데 하나를 포함하므로 비어 있지 않다.

$X\cup Y\ne V$ 이면 첫 부등식에서 $2k\ge d(X\cap Y)+d(X\cup Y)$ 이고 두 항이 모두 $k$ 이상이므로 $d(X\cap Y)=k$ 다. $X\cup Y=V$ 이면 $Y\setminus X=V\setminus X$ 가 비어 있지 않으므로 둘째 부등식에서 같은 셈으로 $d(X\setminus Y)=k$ 다. 어느 쪽이든 $X$ 보다 작은 꽉 찬 집합이 생겨 모순이다. 따라서 $X=\lbrace s\rbrace$ 이고 $s$ 의 차수가 $k$ 다.

직관 절의 그래프에서 극소인 꽉 찬 집합은 $\lbrace x\rbrace$, $\lbrace y\rbrace$, $\lbrace z\rbrace$ 이고 차수가 $2$ 인 정점이 이 셋이다. $k=1$ 이면 이 정리는 나무에 잎이 있다는 사실이다.

## Halin 정리

정리. 극소 $k$ 연결 그래프에는 차수가 정확히 $k$ 인 정점이 있다.[^2]

정점 연결도에서는 경계 간선의 수 $d$ 대신 두 부분을 가르는 정점의 수를 다루므로 위의 두 부등식을 그대로 쓸 수 없고, 증명은 정점 분리 집합의 교차를 따로 다룬다.

## 차수 k 정점의 수와 간선 수

정리. 정점이 $n$ 개인 극소 $k$ 연결 그래프에는 차수가 $k$ 인 정점이 $((k-1)n+2)/(2k-1)$ 개 이상 있다.[^3]

정리. 정점이 $n\ge 3k-2$ 개인 극소 $k$ 연결 그래프의 간선은 $k(n-k)$ 개 이하이고, 같은 것은 완전 이분 그래프(complete bipartite graph) $K\_{k,n-k}$ 뿐이다.[^4]

직관 절의 그래프는 $K\_{2,3}$ 이고 $k=2$, $n=5$ 다. 차수 $2$ 인 정점은 $x$, $y$, $z$ 셋이고 하한 $7/3$ 을 올림한 값과 같다. 간선은 $6=2\cdot 3$ 개라 둘째 정리의 등호가 성립한다.

# 활용

- [Nash-Williams 방향 정리](nash-williams-orientation-theorem.md)의 증명. 간선 $2k$ 연결 그래프에서 간선을 지워도 간선 $2k$ 연결이면 그 간선을 지우고, 극소가 되면 Mader 정리로 차수가 $2k$ 인 정점을 찾아 [Lovász 떼어내기 정리](lovasz-splitting-off-theorem.md)로 그 정점을 없앤다.
- 연결도에 관한 귀납법. 간선 $k$ 연결 그래프에 대한 정리를 보일 때, 빼도 되는 간선을 지워 극소 그래프로 줄인 뒤 차수가 $k$ 인 정점에서 귀납법을 시작한다.

[^1]: W. Mader, "Minimale n-fach kantenzusammenhängende Graphen", *Mathematische Annalen* 191 (1971), 21–28.
[^2]: R. Halin, "A theorem on n-connected graphs", *Journal of Combinatorial Theory* 7 (1969), 150–154.
[^3]: W. Mader, "Ecken vom Grad n in minimalen n-fach zusammenhängenden Graphen", *Archiv der Mathematik* 23 (1972), 219–224.
[^4]: W. Mader, "Zur Struktur minimal n-fach zusammenhängender Graphen", *Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg* 49 (1979), 49–69.

# 연관 문서

## 선수지식

- [Menger 정리](menger-theorem.md)

## 더 알아보기

- [Nash-Williams 방향 정리](nash-williams-orientation-theorem.md)
- [간선 연결도 증강](edge-connectivity-augmentation.md)

#graph_theory #combinatorics
