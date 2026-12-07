# 가중 꽃 알고리즘

# 개요

**가중 꽃 알고리즘(weighted blossom algorithm)** 은 간선마다 가중치가 있는 그래프에서 가중치의 합이 가장 큰 [매칭](matchings.md)을 다항 시간에 찾는 Edmonds 의 알고리즘이다. 사람 여럿을 두 명씩 짝지을 때 쌍마다 함께 일한 성과가 점수로 정해져 있고, 사람들이 두 편으로 나뉘지 않으면, 점수 합이 가장 큰 짝짓기를 찾는 문제가 이 꼴이다. 이 알고리즘은 정점마다, 그리고 홀수 개의 정점을 묶은 꽃마다 값을 매기고, 그 값들의 합이 찾은 매칭의 가중치와 같아지게 하여 그 매칭이 최대임을 함께 증명한다.

# 직관

이분그래프에서는 [할당 문제](assignment-problem.md)의 헝가리 방법(Hungarian method)이 정점마다 값 $y_v$ 를 매긴다. 모든 간선 $uv$ 에서 $y_u+y_v\ge w_{uv}$ 이면, 어떤 매칭의 가중치도 그 매칭이 덮는 정점의 값의 합 이하이므로 $\sum_v y_v$ 이하다. 어떤 매칭의 가중치가 $\sum_v y_v$ 와 같으면 그 매칭이 최대다.

정점 $a,b,c$ 의 삼각형에서 세 간선의 가중치가 모두 $1$ 이다. 매칭은 간선 하나뿐이므로 최대 가중치는 $1$ 이다. 그런데 $y_a+y_b\ge 1$, $y_b+y_c\ge 1$, $y_a+y_c\ge 1$ 을 더하면 $2(y_a+y_b+y_c)\ge 3$ 이라 정점 값의 합은 $3/2$ 아래로 내려가지 않는다. 정점 값만으로는 $1$ 이 최대라는 것을 증명할 수 없다.

막힌 것은 세 정점이 홀수 개라서 그 안의 매칭이 간선 $(3-1)/2=1$ 개를 넘지 못한다는 사정이 정점 값에 들어가지 않기 때문이다. 그래서 정점 집합 $\lbrace a,b,c\rbrace$ 에도 값 $z$ 를 매기고, 두 끝이 모두 그 안에 있는 간선에서는 $y_u+y_v+z\ge w_{uv}$ 를 요구한다. 집합의 값은 그 안의 매칭 간선 수의 상한 $1$ 을 곱해 센다. $y_a=y_b=y_c=0$, $z=1$ 로 두면 모든 간선에서 $0+0+1\ge 1$ 이고 값의 합은 $1$ 이어서, 매칭 $\lbrace ab\rbrace$ 가 최대임이 증명된다.

아래 그림의 왼쪽은 가중치가 $1$ 인 삼각형이고, 오른쪽은 매칭 $\lbrace ab\rbrace$(굵은 선)와 값 $z$ 를 받은 꽃 $B$(점선)다.

![가중치가 모두 1 인 삼각형과, 간선 ab 를 매칭으로 고르고 세 정점을 점선으로 묶은 같은 삼각형을 나란히 그린 그림](figures/weighted-blossom-algorithm-triangle.svg)

# 정의

## 선형계획과 쌍대

그래프 $G=(V,E)$ 와 가중치 $w\colon E\to\mathbb R$ 에 대해, [매칭 다면체](matching-polytope.md) 문서의 꼭짓점 부등식과 홀수 집합 부등식으로 만든 선형계획은 다음이다.

$$
\begin{aligned}
\text{최대화}\quad & \sum_{e\in E}w_ex_e \cr
\text{조건}\quad & x(\delta(v))\le 1\quad(v\in V),\qquad x(E(S))\le\frac{\lvert S\rvert-1}{2}\quad(S\in\mathcal O),\qquad x\ge 0
\end{aligned}
$$

$\mathcal O$ 는 크기가 $3$ 이상의 홀수인 정점 집합 전체다. 그 쌍대는 다음이다.

$$
\begin{aligned}
\text{최소화}\quad & \sum_{v\in V}y_v+\sum_{S\in\mathcal O}\frac{\lvert S\rvert-1}{2}z_S \cr
\text{조건}\quad & y_u+y_v+\sum_{S\ni u,v}z_S\ge w_{uv}\quad(uv\in E),\qquad y\ge 0,\quad z\ge 0
\end{aligned}
$$

간선 $uv$ 의 **여유(slack)** 는 쌍대 조건의 좌변에서 $w_{uv}$ 를 뺀 값이고, 여유가 $0$ 인 간선을 **꽉 찬 간선(tight edge)** 이라 한다.

예. 직관 절의 삼각형에서 $y=0$, $z_{\lbrace a,b,c\rbrace}=1$ 은 쌍대 조건을 만족하고, 세 간선이 모두 꽉 찬 간선이다.

## 상보 여유 조건

매칭 $M$ 과 쌍대 해 $(y,z)$ 가 다음 세 조건을 만족하면 [원시-쌍대 방법](primal-dual-method.md)의 상보 여유 조건(complementary slackness)을 만족한다고 한다.

- $M$ 의 간선은 모두 꽉 찬 간선이다.
- $y_v\gt 0$ 이면 $v$ 는 $M$ 에 덮인다.
- $z_S\gt 0$ 이면 $M$ 의 간선 가운데 두 끝이 $S$ 에 있는 것이 $(\lvert S\rvert-1)/2$ 개다.

## 알고리즘

**가중 꽃 알고리즘** 은 $M=\varnothing$, 모든 $v$ 에서 $y_v=\max_e w_e/2$, $z=0$ 에서 시작해 상보 여유 조건의 첫째와 셋째를 유지하면서 둘째가 성립할 때까지 다음을 되풀이한다[^1].

1. 꽉 찬 간선만 쓰는 그래프에서 [꽃 알고리즘](blossom-algorithm.md)의 탐색을 한다. 빈 정점마다 교대 나무를 키우고, 증가 경로를 찾으면 $M$ 을 바꾸고, 꽃을 찾으면 축약한다. $z_S\gt 0$ 인 꽃은 축약한 채로 둔다.
2. 탐색이 막히면 양수 $\delta$ 를 골라 쌍대 값을 바꾼다. 바깥 정점의 $y$ 는 $\delta$ 줄이고 안쪽 정점의 $y$ 는 $\delta$ 늘린다. 바깥 정점이 된 축약 꽃의 $z$ 는 $2\delta$ 늘리고 안쪽 정점이 된 축약 꽃의 $z$ 는 $2\delta$ 줄인다.
3. $\delta$ 는 다음 넷 가운데 가장 작은 값이다. 바깥 정점의 $y$, 바깥 정점과 나무 밖 정점을 잇는 간선의 여유, 두 바깥 정점을 잇는 간선의 여유의 절반, 안쪽 축약 꽃의 $z$ 의 절반. 마지막 값이 $0$ 이 된 꽃은 펼친다.

빈 정점은 모두 바깥 정점이고 처음 값이 같아 $y$ 가 함께 줄어든다. 빈 정점의 $y$ 가 $0$ 이 되면 멈춘다.

예. 직관 절의 삼각형에서 처음 값은 $y_a=y_b=y_c=1/2$ 이고 세 간선이 모두 꽉 찬다. $a$ 와 $b$ 가 서로 다른 빈 정점의 나무에 있으므로 간선 $ab$ 가 증가 경로이고 $M=\lbrace ab\rbrace$ 가 된다. $c$ 의 나무에서 $a$ 가 안쪽, $b$ 가 바깥 정점이 되고, 간선 $bc$ 가 두 바깥 정점을 이어 꽃 $B=\lbrace a,b,c\rbrace$ 를 축약한다. 남은 간선이 없으므로 $\delta=1/2$ 로 세 정점의 $y$ 를 $0$ 으로, $z_B$ 를 $1$ 로 바꾸고 멈춘다.

# 성질

## 정당성

정리. 가중 꽃 알고리즘이 멈출 때 $M$ 은 최대 가중 매칭이고 $(y,z)$ 는 쌍대 최적해다[^1].

증명의 요지. 쌍대 값을 바꾸는 단계에서 두 끝이 모두 같은 축약 꽃 안에 있는 간선은 $y$ 가 두 번 $\delta$ 줄고 $z$ 가 $2\delta$ 늘어 여유가 그대로다. 나무 안의 간선은 한 끝이 바깥, 다른 끝이 안쪽이라 여유가 그대로다. $\delta$ 의 선택으로 다른 간선의 여유는 음수가 되지 않는다. 멈출 때 세 상보 여유 조건이 모두 성립하므로 $M$ 의 가중치와 쌍대 목적함수의 값이 같다.

## 매칭 다면체 정리

알고리즘이 모든 가중치에서 정수해 $x=\chi^M$ 과 같은 값의 쌍대 해를 내므로, 매칭 다면체 문서의 선형계획의 최댓값은 모든 $w$ 에서 매칭으로 달성된다. Edmonds 는 이 논법으로 꼭짓점 부등식과 홀수 집합 부등식이 매칭 다면체를 정의한다는 것을 증명했다[^1].

## 시간

정점 수를 $n$, 간선 수를 $m$ 이라 한다. 증가는 $n/2$ 번 이하이고, 증가 사이에 쌍대 값 바꾸기는 $O(n)$ 번이다. 바꾸기마다 $\delta$ 를 간선 전체에서 구하면 $O(n^2m)$ 시간이다. 정점마다 가장 작은 여유를 기록하면 $O(n^3)$ 시간이 된다[^2]. Gabow 는 꽃의 축약과 가장 가까운 공통 조상을 다루는 자료구조로 $O(nm+n^2\log n)$ 시간을 얻었다[^3].

## 완전 매칭

최대 가중 완전 매칭은 꼭짓점 부등식을 등식으로 바꾼 선형계획이고, 쌍대에서 $y\ge 0$ 조건이 빠진다. 알고리즘은 $\delta$ 의 후보에서 바깥 정점의 $y$ 를 빼고 모든 정점이 덮일 때까지 되풀이한다. 가중치 $w$ 를 큰 상수 $K$ 에서 뺀 $K-w$ 로 바꾸면 최소 가중 완전 매칭을 같은 알고리즘으로 푼다.

# 활용

- [중국인 우편배달부 문제](chinese-postman-problem.md). 홀수 차수 정점들 사이의 최단 거리를 가중치로 둔 완전그래프에서 최소 가중 완전 매칭을 구한다.
- Christofides 알고리즘(Christofides algorithm). [외판원 문제](traveling-salesman-problem.md)의 $3/2$ 근사에서 최소 신장 나무의 홀수 차수 정점들을 최소 가중 완전 매칭으로 잇는다.
- 양자 오류 정정. 표면 부호(surface code)의 복호는 오류 신호가 난 자리들을 최소 가중 완전 매칭으로 짝짓는 문제로 근사하고, 이 알고리즘을 쓴다.

[^1]: J. Edmonds, "Maximum matching and a polyhedron with 0,1-vertices", Journal of Research of the National Bureau of Standards 69B (1965), 125–130.
[^2]: E. L. Lawler, *Combinatorial Optimization: Networks and Matroids*, Holt, Rinehart and Winston (1976), 6장.
[^3]: H. N. Gabow, "Data structures for weighted matching and nearest common ancestors with linking", Proceedings of the First Annual ACM-SIAM Symposium on Discrete Algorithms (1990), 434–443.

# 연관 문서

## 선수지식

- [꽃 알고리즘](blossom-algorithm.md)
- [매칭 다면체](matching-polytope.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #algorithms #optimization
