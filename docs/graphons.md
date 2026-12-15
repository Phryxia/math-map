# 그래폰

# 개요

**그래폰(graphon)** 은 정점 수가 커지는 그래프 열의 극한으로 나타나는 대칭 가측함수 $W\colon\lbrack 0,1\rbrack^2\to\lbrack 0,1\rbrack$ 이다. 정점이 양쪽에 $n$ 개씩인 완전이분그래프와 $2n$ 개씩인 완전이분그래프는 같은 모양인데, 정점 수가 달라 정점끼리 짝지어 비교할 수 없다. 인접행렬을 단위 정사각형 위의 흑백 그림으로 바꾸면 두 그래프가 같은 그림이 되고, 정점 수가 한없이 커지는 그래프 열의 극한도 이런 그림으로 적힌다.

# 직관

정점 수가 다른 두 그래프가 얼마나 닮았는지 재려고 한다. 양쪽이 각각 $n$ 개 정점인 완전이분그래프(complete bipartite graph)와 양쪽이 각각 $2n$ 개인 완전이분그래프는 같은 모양이지만 정점 집합의 크기가 달라 정점끼리 짝지을 수 없다.

정점을 짝짓는 대신 작은 그래프를 집어넣는 방법의 수를 센다. 고정 그래프 $H$ 마다 $H$ 의 정점을 $G$ 의 정점으로 보내 간선을 간선으로 보내는 사상의 비율을 $t(H,G)$ 라 하면, 두 완전이분그래프는 모든 $H$ 에 대해 같은 값을 준다. 삼각형에서는 둘 다 $0$ 이고 간선에서는 둘 다 $1/2$ 다.

그러면 그래프 열 $G_1,G_2,\dots$ 의 정점 수가 커지면서 모든 $H$ 에 대해 $t(H,G_n)$ 이 수렴할 때 그 극한이 무엇인지 물을 수 있다. 정점 수가 무한히 커지므로 극한은 그래프가 아니다.

인접행렬을 정사각형 그림으로 옮긴다. $n$ 정점 그래프의 $n\times n$ 인접행렬에서 $(i,j)$ 칸을 $\lbrack 0,1\rbrack^2$ 안의 변 $1/n$ 인 정사각형으로 놓고, 간선이면 그 정사각형에서 $1$, 아니면 $0$ 인 함수를 만든다. 완전이분그래프에서 이 함수는 $\lbrack 0,1/2\rbrack\times\lbrack 1/2,1\rbrack$ 과 그 대칭 위치에서 $1$ 이고 나머지에서 $0$ 이며, 정점 수 $n$ 이 무엇이든 같은 함수다. 정점 수가 다른 두 그래프가 하나의 함수로 모였다.

간선이 확률 $1/2$ 로 독립으로 놓인 그래프 열에서는 이 함수가 $n$ 이 커져도 $0$ 과 $1$ 만 취하고 상수 $1/2$ 에 점마다 가까워지지 않는다. 그러나 $t(H,G_n)$ 은 모든 $H$ 에 대해 상수함수 $1/2$ 가 주는 값으로 간다. 그래서 극한은 점마다 수렴하는지로 정하지 않고 밀도가 수렴하는지로 정한다.

# 정의

## 그래폰

**그래폰** 은 대칭 [가측함수](measurable-functions.md) $W\colon\lbrack 0,1\rbrack^2\to\lbrack 0,1\rbrack$ 이다. 대칭이란 거의 모든 $(x,y)$ 에서 $W(x,y)=W(y,x)$ 인 것이다. 그래폰 전체를 $\mathcal W_0$ 이라 쓴다. 상수함수 $W\equiv 1/2$ 는 그래폰이다.

$n$ 정점 그래프 $G$ 의 정점에 $1,\dots,n$ 으로 번호를 매기고 구간을 $I_i=\lbrack (i-1)/n,i/n\rbrack$ 으로 자른다. $x\in I_i$ 와 $y\in I_j$ 에서 $ij\in E(G)$ 이면 $1$, 아니면 $0$ 인 함수를 $W_G$ 라 하고, 이것을 $G$ 의 **계단 그래폰(step graphon)** 이라 한다. 직관 절의 완전이분그래프 $K_{n,n}$ 에서 정점 $1,\dots,n$ 을 한쪽, $n+1,\dots,2n$ 을 다른 쪽으로 번호를 매기면 $W_{K_{n,n}}$ 은 $\lbrack 0,1/2\rbrack\times\lbrack 1/2,1\rbrack$ 과 $\lbrack 1/2,1\rbrack\times\lbrack 0,1/2\rbrack$ 에서 $1$ 이고 나머지에서 $0$ 이다.

## 준동형 밀도

유한 단순그래프 $H$ 와 그래폰 $W$ 에 대해 다음 값을 $H$ 의 **준동형 밀도(homomorphism density)** 라 한다.

$$
t(H,W)=\int_{\lbrack 0,1\rbrack^{V(H)}}\thinspace\prod_{ij\in E(H)}W(x_i,x_j)\thinspace\prod_{i\in V(H)}dx_i
$$

그래프 $G$ 에 대해서는 $t(H,G)=t(H,W_G)$ 이고, 이 값은 $V(H)$ 에서 $V(G)$ 로 가는 사상 가운데 간선을 간선으로 보내는 것, 곧 [그래프 준동형](graph-homomorphisms.md)의 비율이다. $W=W_{K_{n,n}}$ 에서 간선 $K_2$ 의 밀도는 $1$ 인 영역의 넓이 $1/2$ 이고, 삼각형 $K_3$ 의 밀도는 세 점 가운데 둘이 같은 쪽에 놓이므로 $0$ 이다. 상수 그래폰 $1/2$ 에서는 $t(H,1/2)=2^{-\lvert E(H)\rvert}$ 이다.

## 좌 수렴

그래프 열 $(G_n)$ 이 그래폰 $W$ 로 **좌 수렴(left convergence)** 한다는 것은 모든 유한 단순그래프 $H$ 에 대해 $t(H,G_n)\to t(H,W)$ 인 것이다. $(K_{n,n})$ 은 $W_{K_{1,1}}$ 로 좌 수렴하고, 직관 절의 간선 확률 $1/2$ 인 무작위 그래프 열은 확률 $1$ 로 상수 그래폰 $1/2$ 로 좌 수렴한다.

## cut 노름과 cut 거리

가측함수 $U\colon\lbrack 0,1\rbrack^2\to\mathbb R$ 의 **cut 노름(cut norm)** 은 다음과 같고, 상한은 가측집합 $S,T$ 에 대해 잡는다.

$$
\Vert U\Vert_\square=\sup_{S,T\subseteq\lbrack 0,1\rbrack}\thinspace\left\vert\int_{S\times T}U(x,y)\thinspace dx\thinspace dy\right\vert
$$

$U=W_{K_{1,1}}-1/2$ 는 대각 두 칸에서 $-1/2$, 나머지 두 칸에서 $1/2$ 이다. $S$ 가 왼쪽 절반과 오른쪽 절반을 차지하는 길이를 $s_1,s_2$, $T$ 의 것을 $t_1,t_2$ 라 하면 적분은 $(s_1-s_2)(t_2-t_1)/2$ 이므로 $\Vert U\Vert_\square=1/8$ 이다.

측도보존 전단사(measure-preserving bijection) $\varphi\colon\lbrack 0,1\rbrack\to\lbrack 0,1\rbrack$ 에 대해 $W^\varphi(x,y)=W(\varphi(x),\varphi(y))$ 로 두면, 두 그래폰의 **cut 거리(cut distance)** 는 다음과 같다.

$$
\delta_\square(W,W')=\inf_\varphi\thinspace\Vert W-W'^{\thinspace\varphi}\Vert_\square
$$

$\delta_\square(W,W')=0$ 인 그래폰을 같은 것으로 보아 얻은 공간을 $\widetilde{\mathcal W_0}$ 이라 쓴다. $K_{n,n}$ 의 정점을 양쪽이 번갈아 오게 번호를 매긴 계단 그래폰은 $W_{K_{n,n}}$ 과 넓이 $1/2$ 의 영역에서 다르지만, 번호를 되맞추는 측도보존 전단사가 있으므로 cut 거리는 $0$ 이다.

# 성질

## 좌 수렴과 cut 거리의 동치

정리. 그래프 열 $(G_n)$ 이 $W$ 로 좌 수렴하는 것과 $\delta_\square(W_{G_n},W)\to 0$ 인 것은 같다[^1].

증명의 요지. 한 방향은 준동형 밀도가 cut 거리에 대해 Lipschitz 라는 추정에서 나온다. $H$ 의 간선마다 $W$ 를 하나씩 $W'$ 로 바꾸어 가면 다음이 나온다.

$$
\vert t(H,W)-t(H,W')\vert\le\vert E(H)\vert\thinspace\delta_\square(W,W')
$$

반대 방향은 아래 [콤팩트성](compactness.md)과 샘플링으로 얻는다. 모든 $H$ 에서 밀도가 같은 두 그래폰은 cut 거리가 $0$ 이므로, 밀도가 수렴하는 열의 cut 거리 집적점이 하나뿐이다.

## 콤팩트성

정리. $(\widetilde{\mathcal W_0},\delta_\square)$ 는 콤팩트하다[^1].

증명의 요지. 아래 약 정규성 보조정리가 모든 그래폰을 조각 수 $m(\varepsilon)$ 인 계단 그래폰으로 $\varepsilon$ 안에 근사한다. 조각 수가 $\varepsilon$ 에만 의존하므로, 조각 사이 밀도값을 $\varepsilon$ 격자로 반올림하면 각 $\varepsilon$ 마다 유한 집합인 $\varepsilon$ 그물을 얻는다. 완비성은 cut 노름 Cauchy 열에서 약수렴 부분열을 뽑아 얻는다.

## 약 정규성 보조정리

정리(약 정규성 보조정리, weak regularity lemma). 모든 $\varepsilon\gt 0$ 과 모든 그래폰 $W$ 에 대해 조각 수가 $2^{O(\varepsilon^{-2})}$ 이하인 계단 그래폰 $W'$ 가 있어 $\Vert W-W'\Vert_\square\le\varepsilon$ 이다[^2].

증명의 요지. 조각 쌍마다 밀도를 맞춘 계단함수가 cut 노름에서 $\varepsilon$ 보다 멀면, 그 거리를 증언하는 집합 쌍 $(S,T)$ 로 분할을 쪼개어 $\Vert W'\Vert_2^2$ 를 $\varepsilon^2$ 이상 늘릴 수 있다. 이 값이 $1$ 을 넘지 못하므로 $\varepsilon^{-2}$ 번 안에 멈춘다. 쪼갤 때마다 조각 수가 두 배가 되므로 조각 수 상한이 지수이고, [정규성 보조정리](szemeredi-regularity-lemma.md)의 탑 함수보다 작다. 조각 쌍마다 밀도를 맞추는 조건이 정규성보다 약한 대신 조각 수가 줄었다.

## 샘플링

그래폰 $W$ 에서 $\mathbb G(k,W)$ 를 다음으로 뽑는다. $x_1,\dots,x_k$ 를 $\lbrack 0,1\rbrack$ 에서 독립 균등하게 뽑고, 각 쌍 $ij$ 를 확률 $W(x_i,x_j)$ 로 독립으로 잇는다.

정리. $k\to\infty$ 일 때 $\delta_\square(W_{\mathbb G(k,W)},W)\to 0$ 이 확률 $1$ 로 성립한다[^1].

증명의 요지. $t(H,\mathbb G(k,W))$ 의 기댓값이 $t(H,W)$ 와 $O(\vert V(H)\vert^2/k)$ 안에서 같고, [집중부등식](concentration-inequalities.md)이 편차를 누른다. 모든 $H$ 에서 밀도가 수렴하므로 위 동치 정리가 cut 거리 수렴을 준다.

## 유일성

정리. 두 그래폰이 모든 유한 단순그래프에서 같은 준동형 밀도를 가지면 측도보존 변환으로 서로 옮겨지는 것과 거의 같고, 곧 $\delta_\square$ 가 $0$ 이다[^3].

증명의 요지. 밀도가 모두 같으면 샘플링 분포 $\mathbb G(k,W)$ 가 모든 $k$ 에서 일치한다. 두 그래폰에서 뽑은 표본의 분포가 같으므로 위 샘플링 정리의 극한이 같고, 그 극한이 cut 거리에서 유일하다.

# 활용

- 극단 그래프 이론(extremal graph theory). 간선 밀도를 고정했을 때 삼각형 밀도의 최솟값 같은 문제를 그래폰 공간의 최소화로 적는다. 콤팩트성이 최소점의 존재를 주고, 최소점의 모양에서 극단 그래프 열의 구조가 읽힌다. [Turán 정리](turan-theorem.md)의 밀도 상수와 [Erdős–Stone 정리](erdos-stone-theorem.md)의 극단 밀도는 $t(H,W)=0$ 인 그래폰 가운데 간선 밀도를 최대화하는 문제의 답이다.
- 정규성 보조정리. 약 정규성 보조정리의 그래폰 꼴이 조각 수를 지수로 줄인다. [정규성 보조정리](szemeredi-regularity-lemma.md)의 결론을 쓰는 곳에서 조각 쌍마다 잰 밀도만 필요하면 이 꼴로 바꿀 수 있다.
- 교환 가능 무작위 그래프(exchangeable random graph). 정점의 번호를 바꾸어도 분포가 변하지 않는 무한 무작위 그래프는 그래폰 하나와 $\mathbb G(\infty,W)$ 로 적힌다. Aldous–Hoover 표현 정리(Aldous–Hoover representation theorem)가 이 대응을 준다[^4].
- 속성 검사(property testing). 그래프의 속성을 그래폰 공간의 부분집합으로 보면, 그 부분집합이 닫혀 있을 때 정점 상수 개를 뽑아 보는 검사가 가능하다. 샘플링 정리가 뽑은 부분그래프와 전체의 cut 거리를 눌러 준다.

[^1]: C. Borgs, J. T. Chayes, L. Lovász, V. T. Sós, K. Vesztergombi, "Convergent sequences of dense graphs I: Subgraph frequencies, metric properties and testing", Adv. Math. 219 (2008), 1801–1851.
[^2]: A. Frieze, R. Kannan, "Quick approximation to matrices and applications", Combinatorica 19 (1999), 175–220.
[^3]: C. Borgs, J. T. Chayes, L. Lovász, "Moments of two-variable functions and the uniqueness of graph limits", Geom. Funct. Anal. 19 (2010), 1597–1619.
[^4]: D. J. Aldous, "Representations for partially exchangeable arrays of random variables", J. Multivariate Anal. 11 (1981), 581–598.

# 연관 문서

## 선수지식

- [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md)
- [그래프 준동형](graph-homomorphisms.md)

## 더 알아보기

- [Sidorenko 추측](sidorenko-conjecture.md)

#combinatorics #graph_theory #measure_theory
