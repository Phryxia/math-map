# 군의 증가

# 개요

**군의 증가(growth of a group)** 는 생성원을 $n$ 번 이하 곱해서 얻는 원소의 개수가 $n$ 에 따라 얼마나 빨리 늘어나는지를 말한다. 정수 격자에서 가로세로로 한 칸씩 $n$ 번 이하 움직여 이를 수 있는 점이 $2n^2+2n+1$ 개다. 갈림길마다 길이 넷으로 갈라지는 나무에서는 $n$ 걸음 안에 $2\cdot 3^n-1$ 개의 꼭짓점에 이른다. 두 군이 같은 군인지, 어떤 부분군을 갖는지 가리려 할 때 이 개수의 자라는 빠르기가 생성원을 바꿔도 변하지 않는 불변량이 된다.

# 직관

$\mathbb Z^2$ 을 $(\pm1,0)$, $(0,\pm1)$ 로 생성한다. $n$ 걸음 안에 이를 수 있는 점은 $\vert a\vert+\vert b\vert\le n$ 인 $(a,b)$ 이고, 원점을 중심으로 한 마름모 안의 격자점 $2n^2+2n+1$ 개다.

두 문자 $a$, $b$ 로 생성한 자유군에서는 $a$ 바로 뒤에 $a^{-1}$ 이 오지 않는 낱말이 서로 다른 원소다. 길이 $1$ 인 낱말은 $4$ 개이고, 길이가 하나 늘 때마다 직전 글자를 지우는 글자 하나를 빼고 $3$ 가지로 이어진다. 그래서 길이 $k\ge1$ 인 원소가 $4\cdot 3^{k-1}$ 개이고, 길이 $n$ 이하인 원소는 $2\cdot3^n-1$ 개다.

$\mathbb Z^2$ 의 생성원에 $(1,1)$ 을 더하면 마름모가 육각형으로 바뀌고 개수도 바뀐다. 그래도 새 생성원 $(1,1)$ 이 옛 생성원 두 개의 곱이므로, 새 생성원으로 $n$ 걸음 안에 이를 수 있는 점은 옛 생성원으로 $2n$ 걸음 안에 이를 수 있다. 개수가 $n^2$ 의 상수배로 자란다는 사실은 생성원을 바꿔도 남는다.

# 정의

## 증가 함수

$G$ 를 유한집합 $S$ 로 생성되는 군이라 하고, [Cayley 그래프](cayley-graphs.md) 문서의 낱말 거리로 항등원과 $g$ 의 거리를 $\vert g\vert_S$ 로 적는다. $S$ 에 대한 **증가 함수(growth function)** 는 다음 함수다.

$$
\beta_S(n)=\vert\lbrace g\in G:\vert g\vert_S\le n\rbrace\vert
$$

직관 절에서 $\mathbb Z^2$ 의 $\beta_S(n)$ 은 $2n^2+2n+1$ 이고, 자유군의 $\beta_S(n)$ 은 $2\cdot3^n-1$ 이다.

## 증가의 비교

두 함수 $\beta,\beta'$ 에 대해 상수 $C$ 가 있어 모든 $n$ 에서 $\beta(n)\le\beta'(Cn)$ 이면 $\beta\preceq\beta'$ 로 적는다. $\beta\preceq\beta'$ 이고 $\beta'\preceq\beta$ 이면 두 함수가 **동치(equivalent)** 다. $2n^2+2n+1$ 과 $n^2$ 은 동치이고, $2\cdot3^n-1$ 과 $2^n$ 도 동치다.

## 다항식 증가와 지수 증가

상수 $C$, $d$ 가 있어 모든 $n\ge1$ 에서 $\beta_S(n)\le Cn^d$ 이면 $G$ 가 **다항식 증가(polynomial growth)** 를 한다고 한다. $\beta_S$ 가 $2^n$ 과 동치이면 **지수 증가(exponential growth)** 를 한다고 하고, 어느 쪽도 아니면 **중간 증가(intermediate growth)** 를 한다고 한다. $\mathbb Z^2$ 은 다항식 증가, 두 문자의 자유군은 지수 증가를 한다.

# 성질

## 생성집합에 대한 불변성

$S$, $S'$ 이 둘 다 $G$ 의 유한 생성집합이면 $\beta_S$ 와 $\beta_{S'}$ 은 동치다. $S$ 의 원소마다 $S'$ 의 낱말 길이의 최댓값을 $C$ 로 두면 $\vert g\vert_{S'}\le C\vert g\vert_S$ 이므로 $\beta_S(n)\le\beta_{S'}(Cn)$ 이다. 반대쪽도 같다. 그래서 증가의 동치류는 군만의 불변량이다.

## 지수 증가율

$\vert gh\vert_S\le\vert g\vert_S+\vert h\vert_S$ 이므로 길이 $m+n$ 이하인 원소는 길이 $m$ 이하인 원소와 길이 $n$ 이하인 원소의 곱이고, $\beta_S(m+n)\le\beta_S(m)\beta_S(n)$ 이다. [Fekete 보조정리](fekete-lemma.md)를 $\log\beta_S$ 에 쓰면 다음 극한이 존재한다.

$$
\lambda_S=\lim_{n\to\infty}\beta_S(n)^{1/n}
$$

$G$ 가 지수 증가를 하는 것은 $\lambda_S\gt 1$ 과 동치이고, 이 조건은 $S$ 에 의존하지 않는다. 직관 절의 자유군에서 $\lambda_S=3$ 이다.

## 부분군과 몫

유한 지표 부분군은 원래 군과 동치인 증가를 한다. 유한생성 부분군의 증가는 원래 군의 증가 이하이고, 몫군의 증가도 원래 군의 증가 이하다. 그래서 두 문자의 자유군을 부분군으로 갖는 유한생성군은 지수 증가를 한다.

## 멱영군의 증가

[가해군](solvable-groups.md) 문서의 하강 중심열 $\gamma_k(G)$ 가 끝나는 유한생성 멱영군은 다항식 증가를 하고, 차수는 다음 Bass–Guivarc'h 공식(Bass–Guivarc'h formula)이 준다[^1].

$$
d(G)=\sum k\cdot\mathrm{rank}\bigl(\gamma_k(G)/\gamma_{k+1}(G)\bigr)
$$

합은 $k\ge1$ 에 걸친다. $\mathrm{rank}$ 는 유한생성 가환군의 꼬임 없는 부분의 계수다. 상수 $0\lt c\lt C$ 가 있어 $cn^{d(G)}\le\beta_S(n)\le Cn^{d(G)}$ 이다. $\mathbb Z^d$ 에서는 $d(G)=d$ 이고, [Heisenberg 군](heisenberg-group.md) 문서의 이산 Heisenberg 군에서는 몫이 $\mathbb Z^2$ 과 $\mathbb Z$ 이므로 $d(G)=1\cdot2+2\cdot1=4$ 다.

## Milnor–Wolf 정리

유한생성 가해군은 유한 지표의 멱영 부분군을 갖거나 지수 증가를 한다. 이것이 **Milnor–Wolf 정리(Milnor–Wolf theorem)** 다[^2]. 가해군 안에서는 중간 증가가 나타나지 않는다.

## Gromov 다항식 증가 정리

유한생성군 $G$ 가 다항식 증가를 하는 것은 $G$ 가 유한 지표의 멱영 부분군을 갖는 것과 동치다. 이것이 **Gromov 다항식 증가 정리(Gromov's polynomial growth theorem)** 다[^3]. 멱영 부분군이 있으면 다항식 증가를 한다는 쪽은 Bass–Guivarc'h 공식과 유한 지표 부분군의 불변성에서 나온다. 반대쪽의 증명은 $G$ 의 Cayley 그래프를 $1/n$ 로 줄인 거리 공간의 극한을 잡고, 그 극한의 등거리변환군이 [Lie 군](lie-groups.md)임을 보여 $G$ 에서 Lie 군으로 가는 준동형을 얻는 것이다.

## 중간 증가

Grigorchuk 는 이진 나무에 작용하는 유한생성군 가운데 증가 함수가 모든 다항식보다 빠르고 $2^n$ 보다 느린 것을 만들었다[^4]. 그래서 다항식 증가, 중간 증가, 지수 증가의 세 경우가 모두 나타난다.

## 순종성

지수 증가를 하지 않는 유한생성군은 [순종군](amenable-groups.md)이다. $\lambda_S=1$ 이면 $\beta_S(n+1)/\beta_S(n)$ 의 하극한이 $1$ 이므로, 그 비가 $1$ 에 가까운 $n$ 에서 공 $B(n)$ 은 경계에 놓인 원소의 비율이 작은 집합이고 이런 공들이 불변 평균을 준다.

# 활용

- 다양체의 기본군. 콤팩트 [Riemann 다양체](riemannian-metrics.md)의 기본군의 증가는 보편 덮개의 공의 부피가 자라는 빠르기와 동치다. Milnor 는 단면곡률이 음인 콤팩트 다양체의 기본군이 지수 증가를 함을 이것으로 보였고, [측지선의 비교정리](geodesic-comparison-theorems.md)의 Bishop–Gromov 부피 비교에서 Ricci 곡률이 음이 아닌 콤팩트 다양체의 기본군은 다항식 증가를 한다[^2].
- 쌍곡군. [쌍곡군](hyperbolic-groups.md) 가운데 유한 지표의 순환 부분군을 갖지 않는 것은 두 문자의 자유군을 부분군으로 가지므로 지수 증가를 한다.
- 무작위 걷기. Cayley 그래프 위의 단순 [무작위 걷기](random-walks.md)가 출발점으로 무한히 자주 되돌아오는 것은 군이 유한 지표의 부분군 $\mathbb Z$ 나 $\mathbb Z^2$ 을 갖거나 유한군인 것과 동치다. 이것이 Varopoulos 의 정리다[^5]. 증가가 $n^3$ 의 상수배 이상이면 $n$ 걸음 뒤 출발점에 있을 확률이 $n^{-3/2}$ 의 상수배 이하로 줄어 합이 유한하므로 되돌아옴이 유한 번이다. 증가 차수가 $2$ 이하인 군은 Gromov 정리로 위의 세 경우 가운데 하나다.
- 거리 공간의 차원. 이산 Heisenberg 군의 증가 차수 $4$ 는 Heisenberg 군에 Carnot–Carathéodory 거리를 준 공간의 [Hausdorff 차원](hausdorff-dimension.md)과 같다.

[^1]: H. Bass, *The degree of polynomial growth of finitely generated nilpotent groups*, Proceedings of the London Mathematical Society 25 (1972), 603–614.

[^2]: J. Milnor, *A note on curvature and fundamental group*, Journal of Differential Geometry 2 (1968), 1–7. J. A. Wolf, *Growth of finitely generated solvable groups and curvature of Riemannian manifolds*, Journal of Differential Geometry 2 (1968), 421–446.

[^3]: M. Gromov, *Groups of polynomial growth and expanding maps*, Publications Mathématiques de l'IHÉS 53 (1981), 53–73.

[^4]: R. I. Grigorchuk, *Degrees of growth of finitely generated groups and the theory of invariant means*, Izvestiya Akademii Nauk SSSR, Seriya Matematicheskaya 48 (1984), 939–985.

[^5]: W. Woess, *Random Walks on Infinite Graphs and Groups*, Cambridge University Press (2000), 3 장과 14 장.

# 연관 문서

## 선수지식

- [Cayley 그래프](cayley-graphs.md)
- [가해군](solvable-groups.md)

## 더 알아보기

- [등불지기 군](lamplighter-groups.md)
- [Poisson 경계](poisson-boundary.md)
- [Følner 함수](folner-functions.md)

#group_theory #differential_geometry #combinatorics #probability
