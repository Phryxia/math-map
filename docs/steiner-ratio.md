# Steiner 비

# 개요

**Steiner 비(Steiner ratio)** 는 점들을 잇는 선에 중간 점을 더해 길이를 줄일 수 있는 비율의 한계다. 정삼각형 꼭짓점에 놓인 세 마을을 도로로 이을 때 마을끼리만 이으면 두 변의 길이가 들고, 삼각형 가운데에 교차로를 하나 두면 더 짧아진다. Steiner 비는 교차로를 더해 얻는 가장 짧은 길이가 마을끼리만 이은 [최소 신장트리](minimum-spanning-tree.md)의 길이의 몇 배까지 내려가는지를 모든 점 배치에 걸쳐 재고, 그 역수가 최소 신장트리로 [Steiner 나무 문제](steiner-tree-problem.md)의 답을 대신할 때 길이가 늘어나는 배수의 상한이다.

# 직관

한 변의 길이가 $1$ 인 정삼각형의 세 꼭짓점을 잇는다. 꼭짓점끼리만 이으면 변 둘을 써서 길이가 $2$ 다. 삼각형의 중심에 점 하나를 더해 세 꼭짓점을 그 점에 이으면, 중심에서 꼭짓점까지의 거리가 $1/\sqrt3$ 이므로 길이가 $3/\sqrt3=\sqrt3\approx 1.732$ 다. 점을 더해서 길이가 $2$ 에서 $\sqrt3$ 으로 줄었고, 비는 $\sqrt3/2\approx 0.866$ 이다.

![한 변이 1 인 정삼각형에서 두 변으로 이은 최소 신장트리와, 중심의 점 s 에 세 꼭짓점을 이은 Steiner 나무](figures/steiner-ratio-triangle.svg)

왼쪽은 꼭짓점끼리만 이은 길이 $2$ 의 나무이고, 오른쪽은 중심 $s$ 를 더한 길이 $\sqrt3$ 의 나무다. 오른쪽에서 $s$ 에 모인 세 선분은 서로 $120^\circ$ 를 이룬다. 점선은 쓰지 않은 변이다.

점을 더하는 방법을 아무리 잘 골라도 길이가 꼭짓점끼리만 이은 길이의 몇 배 아래로는 내려가지 않는지 묻는다. 정삼각형에서는 중심이 가장 좋은 점이므로 이 배수가 $\sqrt3/2$ 이다. 점이 많아지면 더할 점의 선택이 많아지지만, 정삼각형보다 비가 작은 점 집합은 알려져 있지 않다[^5].

# 정의

[거리 공간](metric-spaces.md) $(X,d)$ 의 유한집합 $P$ 의 점과 $X$ 의 다른 점 몇 개를 정점으로 하고 $P$ 의 점을 모두 잇는 나무를 $P$ 의 **Steiner 나무(Steiner tree)** 라 하고, 더한 점을 **Steiner 점(Steiner point)** 이라 한다. 나무의 길이는 간선 양 끝 사이 거리의 합이다. $\mathrm{SMT}(P)$ 를 $P$ 를 잇는 가장 짧은 Steiner 나무의 길이, $\mathrm{MST}(P)$ 를 $P$ 의 최소 신장트리의 길이라 한다.

앞의 것은 **최소 Steiner 나무(Steiner minimal tree)** 의 길이이고 $X$ 의 어느 점이든 Steiner 점으로 쓸 수 있다. Steiner 비는 다음 값이다.

$$
\rho(X)=\inf_{P\subseteq X,\thinspace 2\le\lvert P\rvert\lt\infty}\frac{\mathrm{SMT}(P)}{\mathrm{MST}(P)}
$$

신장트리도 Steiner 점이 없는 Steiner 나무이므로 $\rho(X)\le 1$ 이다.

직관 절의 정삼각형 꼭짓점 $P$ 에서 $\mathrm{MST}(P)=2$, $\mathrm{SMT}(P)=\sqrt3$ 이고, 중심 $s$ 가 Steiner 점이다. 그래서 Euclid 평면 $\mathbb R^2$ 에서 $\rho(\mathbb R^2)\le\sqrt3/2$ 다.

# 성질

## 일반 거리 공간의 하한

모든 거리 공간에서 $\rho\ge 1/2$ 이다.

증명의 요지. 최소 Steiner 나무를 한 바퀴 도는 길은 길이가 $2\thinspace\mathrm{SMT}(P)$ 이고 $P$ 의 점을 모두 지난다. 그 길에서 $P$ 의 점을 처음 만나는 순서로 이으면 삼각부등식으로 길이가 $2\thinspace\mathrm{SMT}(P)$ 이하인 $P$ 의 신장 경로가 나온다. 따라서 $\mathrm{MST}(P)\le 2\thinspace\mathrm{SMT}(P)$ 이다. Steiner 나무 문제의 거리 폐포(metric closure) 2-근사가 이 부등식을 쓴다.

그래프의 [최단경로](shortest-paths.md) 거리에서는 이 값이 최선이다. 별 모양 그래프에서 가운데 정점에서 단말 $k$ 개로 비용 $1$ 인 간선을 두면 $\mathrm{SMT}=k$, $\mathrm{MST}=2(k-1)$ 이고 비가 $1/2$ 로 간다.

## 직교 거리

평면의 직교 거리(rectilinear distance)는 두 점의 좌표 차의 절댓값을 더한 거리다. Hwang 은 이 거리에서 $\rho=2/3$ 임을 보였고, 이것을 Hwang 정리(Hwang's theorem)라 한다[^1].

네 점 $(\pm1,0)$, $(0,\pm1)$ 에서 최소 신장트리는 길이 $2$ 인 변 셋으로 $6$ 이고, 원점을 Steiner 점으로 쓰면 $4$ 이므로 비가 $2/3$ 이다.

## Euclid 평면

Euclid 평면에서 최소 Steiner 나무의 Steiner 점은 차수가 $3$ 이고 세 선분이 $120^\circ$ 로 만난다. 점이 $k$ 개이면 Steiner 점은 $k-2$ 개 이하다[^2].

Chung 과 Graham 은 Euclid 평면에서 $\rho\ge 0.824$ 임을 증명했다[^3].

E. N. Gilbert 와 H. O. Pollak 은 Euclid 평면의 Steiner 비가 정삼각형의 값 $\sqrt3/2$ 라고 추측했다. 이것이 Gilbert–Pollak 추측(Gilbert–Pollak conjecture)이다[^2]. D.-Z. Du 와 F. K. Hwang 이 1990 년에 증명을 발표했으나[^4], A. O. Ivanov 와 A. A. Tuzhilin 은 그 증명에 빈틈이 있어 추측이 열려 있다고 지적했다[^5].

## 고차원

Gilbert 와 Pollak 은 $\mathbb R^n$ 에서도 정단체가 가장 작은 비를 준다고 추측했으나, Du 와 Smith 가 $n\ge 3$ 에서 정단체보다 비가 작은 점 집합을 찾아 이 고차원 판본을 반증했다[^6].

# 활용

- 근사비(approximation ratio). 최소 신장트리는 다항시간에 구하므로, 이것을 Steiner 나무의 근사로 쓰면 근사비가 $1/\rho$ 다. Euclid 평면에서는 Chung 과 Graham 의 하한으로 근사비가 $1/0.824\approx 1.214$ 이하다.
- 회로 배선. 집적회로의 배선은 가로와 세로 선분으로만 이으므로 직교 거리의 Steiner 나무 문제이고, 신장트리로 근사할 때 Hwang 의 정리에 따라 손실이 $3/2$ 배 이하다.

[^1]: F. K. Hwang, "On Steiner minimal trees with rectilinear distance", SIAM Journal on Applied Mathematics 30 (1976), 104–114.
[^2]: E. N. Gilbert, H. O. Pollak, "Steiner minimal trees", SIAM Journal on Applied Mathematics 16 (1968), 1–29.
[^3]: F. R. K. Chung, R. L. Graham, "A new bound for Euclidean Steiner minimal trees", Annals of the New York Academy of Sciences 440 (1985), 328–346.
[^4]: D.-Z. Du, F. K. Hwang, "A proof of the Gilbert–Pollak conjecture on the Steiner ratio", Algorithmica 7 (1992), 121–135.
[^5]: A. O. Ivanov, A. A. Tuzhilin, "The Steiner ratio Gilbert–Pollak conjecture is still open", Algorithmica 62 (2012), 630–632.
[^6]: D.-Z. Du, W. D. Smith, "Disproofs of generalized Gilbert–Pollak conjecture on the Steiner ratio in three or more dimensions", Journal of Combinatorial Theory, Series A 74 (1996), 115–130.

# 연관 문서

## 선수지식

- [Steiner 나무 문제](steiner-tree-problem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #optimization #combinatorics
