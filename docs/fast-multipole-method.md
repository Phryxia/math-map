# 빠른 다중극 방법

# 개요

**빠른 다중극 방법(fast multipole method)** 은 입자 $N$ 개가 서로 미치는 힘이나 퍼텐셜의 합을, 모든 쌍을 계산하는 $N^2$ 번 대신 $N$ 에 비례하는 계산으로 원하는 정밀도까지 근사하는 알고리즘이다. 평면 위의 전하 백만 개가 서로 만드는 전기 퍼텐셜을 구하려면 쌍이 $10^{12}$ 개다. 멀리 있는 전하 무리가 만드는 퍼텐셜은 무리의 가운데에 놓인 전하 하나의 퍼텐셜과 짧은 보정 항 몇 개로 적힌다. 빠른 다중극 방법은 평면을 상자로 나눈 나무에서 이 보정 항들을 상자끼리 주고받아, 가까운 쌍만 직접 계산한다.

# 직관

평면의 점 $0.3$, $0.2i$, $-0.1-0.1i$ 에 크기 $1$ 인 전하가 있고, 점 $z=2$ 에서 퍼텐셜 $\sum_j\log\vert z-z_j\vert$ 를 구한다. 세 항을 직접 더하면 $1.97182$ 다. 세 전하를 원점 하나에 모으면 $3\log 2=2.07944$ 이고 오차가 $0.108$ 이다.

세 전하는 원점에서 $0.3$ 안에 있고 $z$ 는 $2$ 만큼 떨어져 있다. $\log(z-z_j)=\log z+\log(1-z_j/z)$ 를 $z_j/z$ 의 거듭제곱으로 전개하면 첫 항 뒤에 $z_j/z$, $(z_j/z)^2,\dots$ 의 항이 붙고, 각 항이 앞 항보다 $0.3/2$ 배 정도 작다. 실제로 둘째 항까지 넣으면 오차가 $0.0076$, 셋째 항까지 $0.0014$, 넷째 항까지 $0.00016$ 이다.

이 전개의 계수는 전하의 위치로만 정해지고 $z$ 와 상관없다. 전하 $N$ 개의 계수 $p$ 개를 한 번 계산해 두면, 멀리 있는 점 $M$ 개에서 퍼텐셜을 구하는 비용이 $NM$ 에서 $Np+Mp$ 로 준다. 모든 전하 무리와 모든 점이 서로 멀지는 않으므로 평면을 상자로 나누고, 멀리 떨어진 상자 사이에서만 전개를 쓰고 이웃한 상자 사이는 직접 더한다.

# 정의

## 다중극 전개

평면을 복소수로 보고, 크기 $q_j$ 인 전하 $m$ 개가 중심 $z_0$, 반지름 $r$ 인 원판 안의 점 $z_j$ 에 있다고 한다. 원판 밖의 $z$ 에서 다음 식을 **다중극 전개(multipole expansion)** 라 한다.

$$
\phi(z)=\sum_{j=1}^m q_j\log(z-z_j)=Q\log(z-z_0)+\sum_{k=1}^{\infty}\frac{a_k}{(z-z_0)^k}
$$

$Q=\sum_j q_j$ 이고 $a_k=-\frac1k\sum_j q_j(z_j-z_0)^k$ 이다. 실제 퍼텐셜은 실수부 $\mathrm{Re}\thinspace\phi(z)=\sum_j q_j\log\vert z-z_j\vert$ 다. 직관 절에서 $z_0=0$, $Q=3$ 이고 $a_1=-(0.2+0.1i)$, $a_2=-0.025-0.01i$ 다.

## 국소 전개

원판 밖의 전하들이 원판 안의 점에 만드는 퍼텐셜은 원판 안에서 정칙이므로 중심 $z_0$ 에서의 [멱급수](power-series.md) $\sum_{l\ge 0}b_l(z-z_0)^l$ 로 적힌다. 이것을 **국소 전개(local expansion)** 라 한다.

## 사분 나무와 상호작용 목록

모든 전하를 덮는 정사각형을 뿌리로 두고, 각 상자를 네 개의 같은 정사각형으로 나눈 나무를 **사분 나무(quadtree)** 라 한다. 같은 층의 두 상자가 변이나 꼭짓점을 공유하면 이웃이다. 상자 $B$ 의 **상호작용 목록(interaction list)** 은 $B$ 의 부모의 이웃의 자식 가운데 $B$ 의 이웃이 아닌 상자들이고, 평면에서 많아야 $27$ 개다.

## 다섯 단계

전개를 $p$ 항에서 자르고 다음 순서로 계산한다.

```javascript
// 위로: 잎 상자의 다중극 계수를 전하에서 만들고, 부모로 옮겨 더한다
for (const box of leavesOf(tree)) box.M = multipoleFromCharges(box, p);
for (const box of levelsBottomUp(tree)) for (const c of box.children) box.M = add(box.M, shiftMultipole(c.M, c.center, box.center));
// 옆으로: 상호작용 목록의 다중극 전개를 국소 전개로 바꾸어 더한다
for (const box of allBoxes(tree)) for (const far of box.interactionList) box.L = add(box.L, multipoleToLocal(far.M, far.center, box.center));
// 아래로: 부모의 국소 전개를 자식의 중심으로 옮겨 더한다
for (const box of levelsTopDown(tree)) for (const c of box.children) c.L = add(c.L, shiftLocal(box.L, box.center, c.center));
// 잎에서: 국소 전개를 계산하고 이웃 잎의 전하는 직접 더한다
for (const leaf of leavesOf(tree)) for (const z of leaf.points) z.phi = evalLocal(leaf.L, z) + directSum(z, neighbours(leaf));
```

# 성질

## 다중극 전개의 오차

$A=\sum_j\vert q_j\vert$ 이고 $\vert z-z_0\vert\gt r$ 이면, 전개를 $p$ 항에서 자른 오차가 다음 값 이하다[^1].

$$
\Bigl\vert\phi(z)-Q\log(z-z_0)-\sum_{k=1}^p\frac{a_k}{(z-z_0)^k}\Bigr\vert\le\frac{A}{p+1}\cdot\frac{\rho^{p+1}}{1-\rho},\qquad\rho=\frac{r}{\vert z-z_0\vert}
$$

증명의 요지. $\log(1-w)=-\sum_{k\ge 1}w^k/k$ 에 $w=(z_j-z_0)/(z-z_0)$ 를 넣으면 다중극 전개가 나오고, 남은 항의 절댓값을 $\vert w\vert\le\rho$ 로 누르면 등비급수의 합이 된다. 직관 절에서 $A=3$, $\rho=0.15$ 이고, 넷째 항까지, 곧 $p=3$ 에서의 오차 $0.00016$ 에 대한 상한은 $\tfrac34\cdot 0.15^4/0.85\approx 0.00045$ 다. 상호작용 목록의 상자 사이에서는 $\rho$ 가 $1/2$ 보다 작아서, 정밀도 $\varepsilon$ 에 $p\approx\log_2(1/\varepsilon)$ 항이면 된다.

## 전개의 이동

중심 $z_0$ 의 다중극 계수 $Q,a_1,\dots$ 를 원점 중심의 다중극 계수로 옮긴 $b_l$ 은 다음과 같다[^1].

$$
b_l=-\frac{Qz_0^l}{l}+\sum_{k=1}^{l}a_kz_0^{l-k}\binom{l-1}{k-1}
$$

무한 급수에서 이 이동은 정확하고, $p$ 항으로 자른 계수에서는 $p\times p$ 행렬 하나를 곱하는 일이다. 다중극 전개를 국소 전개로 바꾸는 이동과 국소 전개의 중심을 옮기는 이동도 같은 꼴의 선형 사상이다.

## 계산량

나무의 잎마다 전하가 상수 개이면 상자의 수가 $O(N)$ 이다. 상자마다 이동이 상수 번이고 이동 하나가 $O(p^2)$ 이므로 전체 계산량은 $O(Np^2)$ 이다. 정밀도 $\varepsilon$ 에 대해 $O(N\log^2(1/\varepsilon))$ 이고, $N$ 에 대해 선형이다.

빠른 다중극 방법을 행렬로 보면, 퍼텐셜 행렬의 멀리 떨어진 블록마다 계수 $p$ 의 저계수 근사를 쓰는 [계층 행렬](hierarchical-matrices.md)이다. 자식 상자의 전개를 부모 상자로 옮겨 다시 쓰므로 블록마다 기저를 따로 저장하지 않고, 이 중첩 기저 때문에 $\log N$ 인수가 없어진다.

# 활용

- 입자 시뮬레이션. 중력의 $N$ 체 문제와 분자동역학의 Coulomb 힘을 시간 단계마다 $O(N)$ 으로 계산한다. 전개의 첫 항만 쓰고 상자의 중심 하나로 모으는 방법이 [Barnes–Hut 알고리즘](barnes-hut-algorithm.md)이고 계산량은 $O(N\log N)$ 이다.
- 적분방정식. [Green 함수](greens-function.md)를 커널로 하는 경계 적분방정식을 반복법으로 풀 때, 반복마다 필요한 행렬-벡터 곱을 빠른 다중극 방법으로 한다.
- 3차원 문제. 커널이 $1/\vert x-y\vert$ 이면 다중극 전개가 [구면조화함수](spherical-harmonics.md)의 전개가 되고, 항의 수가 $p^2$ 개로 는다.
- [Gauss 과정](gaussian-processes.md)과 커널 방법. 매끄러운 커널 행렬과 벡터의 곱을 같은 나무 구조로 빠르게 한다.

[^1]: L. Greengard and V. Rokhlin, "A fast algorithm for particle simulations", *Journal of Computational Physics* 73 (1987), 325–348.

# 연관 문서

## 선수지식

- [계층 행렬](hierarchical-matrices.md)
- [Green 함수](greens-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #linear_algebra #analysis
