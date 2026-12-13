# 최초 통과 침투

# 개요

**최초 통과 침투(first-passage percolation)** 는 격자의 변마다 무작위 통과 시간을 주고, 두 점 사이의 가장 빠른 경로가 얼마나 걸리는지 보는 모형이다. 바둑판 모양 도로의 구간마다 동전을 던져 $1$ 분이나 $2$ 분을 정하면, 원점에서 동쪽으로 $n$ 칸 떨어진 곳까지 가장 빠른 길은 $n$ 분 이상 $2n$ 분 이하가 걸리고 그 사이 어느 값인지는 동전에 따라 다르다. 이 모형은 가장 빠른 시간이 앞 구간과 뒤 구간의 시간 합 이하라는 부등식으로 $n$ 으로 나눈 시간이 상수로 수렴함을 보이고, 그 상수와 그 둘레의 흔들림을 연구한다.

# 직관

정수 격자 $\mathbb Z^2$ 의 원점에서 감염이 시작된다고 한다. 감염된 점은 이웃한 점에게 변마다 무작위로 걸리는 시간 뒤에 감염을 옮긴다. 시각 $t$ 까지 감염된 점의 집합이 어떤 모양으로 얼마나 빨리 커지는지 알고 싶다. 점 $x$ 가 감염되는 시각은 원점에서 $x$ 로 가는 경로들 가운데 변의 시간 합이 가장 작은 것의 시간 합이다.

원점에서 $(m+n,0)$ 까지 가는 가장 빠른 길은 $(m,0)$ 을 지나는 길보다 느리지 않다. 따라서 $(m+n,0)$ 까지의 시간은 $(m,0)$ 까지의 시간과 $(m,0)$ 에서 $(m+n,0)$ 까지의 시간의 합 이하다. 둘째 시간은 출발점만 옮긴 것이라 $(n,0)$ 까지의 시간과 분포가 같고, 이 부등식이 [Kingman 부분가법 에르고딕 정리](kingman-subadditive-ergodic.md)의 조건이다. 그러면 거리 $n$ 까지의 시간을 $n$ 으로 나눈 값이 거의 확실히 상수로 수렴하고, 감염 영역은 시간에 비례하는 속도로 커진다.

# 정의

## 통과 시간

$\mathbb Z^d$ 의 이웃한 두 점을 잇는 변 $e$ 마다 음이 아닌 [확률변수](random-variables.md) $\tau_e$ 를 독립하게 분포 $F$ 로 준다. 경로 $\gamma$ 의 통과 시간은 $\sum_{e\in\gamma}\tau_e$ 이고, 두 점 사이의 **통과 시간(passage time)** 은

$$
T(x,y)=\inf\Bigl\lbrace\sum_{e\in\gamma}\tau_e : \gamma \text{ 는 } x \text{ 와 } y \text{ 를 잇는 경로}\Bigr\rbrace
$$

이다. $x$ 에서 $y$ 로 가는 경로 뒤에 $y$ 에서 $z$ 로 가는 경로를 이으면 $x$ 에서 $z$ 로 가는 경로가 되므로, $T$ 는 삼각부등식 $T(x,z)\le T(x,y)+T(y,z)$ 를 만족한다. 그래서 $T$ 는 무작위 거리다. 개요의 동전 모형은 $d=2$ 이고 $\tau_e$ 가 $1$ 이나 $2$ 를 반씩 취한다.

동전 모형에서 원점과 $(n,0)$ 을 잇는 경로는 적어도 $n$ 개의 변을 지나고 변마다 $1$ 분 이상이 걸린다. 가로로 곧게 가는 길은 변 $n$ 개를 지나고 변마다 $2$ 분 이하다. 그래서 $n\le T(0,(n,0))\le 2n$ 이다. 이 모형은 Hammersley 와 Welsh 가 1965 년에 도입했다.[^1]

## 시간 상수

$x\in\mathbb Z^d$ 에 대해 극한

$$
\mu(x)=\lim_{n\to\infty}\frac{T(0,nx)}{n}
$$

을 **시간 상수(time constant)** 라 한다. 동전 모형에서 위의 부등식을 $n$ 으로 나누면 $1\le\mu((1,0))\le 2$ 다. 위 끝은 더 줄일 수 있다. 곧은 길의 시간은 변 $n$ 개의 시간 합이고 그 기댓값은 $1.5n$ 이므로 $\mathbb E\thinspace T(0,(n,0))\le 1.5n$ 이다. 다음 절의 $L^1$ 수렴에서 $\mu$ 는 $\mathbb E\thinspace T(0,(n,0))/n$ 의 극한이기도 하므로 $\mu((1,0))\le 1.5$ 다. 시각 $t$ 까지 도달하는 점의 집합 $B(t)=\lbrace x : T(0,x)\le t\rbrace$ 를 **도달 집합(reached set)** 이라 한다.

# 성질

## 시간 상수의 존재

$\mathbb E\tau_e\lt\infty$ 이면 모든 $x\in\mathbb Z^d$ 에서 $T(0,nx)/n$ 이 거의 확실히, 그리고 $L^1$ 에서 상수 $\mu(x)$ 로 수렴한다.

직관 절의 다음 부등식을 쓴다.

$$
T(0,(m+n)x)\le T(0,mx)+T(mx,(m+n)x)
$$

격자를 $x$ 만큼 옮기는 사상을 $\sigma$ 라 하면, 오른쪽 둘째 항은 $T(0,nx)$ 를 $m$ 번 옮긴 $T(0,nx)\circ\sigma^m$ 이다. 그러면 $g_n=T(0,nx)$ 가 다음을 만족한다.

$$
\begin{aligned}
g_{m+n}&\le g_m+g_n\circ\sigma^m\cr
0\le\mathbb E g_1&\le\vert x\vert_1\thinspace\mathbb E\tau_e\lt\infty
\end{aligned}
$$

둘째 줄은 원점에서 $x$ 로 가는 변 $\vert x\vert_1$ 개짜리 경로 하나의 시간을 위 한계로 쓴 것이다. 변들이 독립이고 분포가 같으므로 $\sigma$ 는 에르고딕이다. 이것이 Kingman 정리의 조건이다.

$\mu$ 는 $\mu(kx)=k\mu(x)$ 를 만족한다. 다음 식의 오른쪽이 $k\mu(x)$ 로 가기 때문이다.

$$
\frac{T(0,n(kx))}{n}=k\cdot\frac{T(0,(nk)x)}{nk}
$$

$\mu(x+y)\le\mu(x)+\mu(y)$ 도 만족한다. 다음 삼각부등식을 $n$ 으로 나누면,

$$
\begin{aligned}
T(0,n(x+y))
&\le T(0,nx)\cr
&\quad+T(nx,nx+ny)
\end{aligned}
$$

둘째 항은 $T(0,ny)$ 와 분포가 같아 $\mu(y)$ 로 확률수렴한다. 이 두 성질로 $\mu$ 가 $\mathbb R^d$ 위의 연속인 반노름으로 확장된다.

## 시간 상수가 양수일 조건

Kesten 정리는 다음이다. $\mu$ 가 노름인 것과 $F(0)\lt p_c(d)$ 인 것은 동치다. 여기서 $p_c(d)$ 는 $\mathbb Z^d$ 의 변 [침투](percolation.md)의 임계 확률이다.[^2]

$F(0)=P(\tau_e=0)$ 은 시간이 $0$ 인 변의 비율이다. 시간이 $0$ 인 변을 열린 변으로 보면 이것은 확률 $F(0)$ 의 변 침투다.

$F(0)\gt p_c$ 이면 시간 $0$ 인 변으로 이루어진 무한 클러스터가 있다. 원점과 $nx$ 근처에서 그 클러스터까지 가는 데만 시간이 들고 나머지는 시간 $0$ 으로 가므로 $T(0,nx)/n\to 0$ 이고 $\mu=0$ 이다. $F(0)=p_c$ 이면 무한 클러스터는 없지만 임계점에서는 아주 큰 유한 클러스터가 곳곳에 있다. 그 클러스터들을 짧은 다리로 이어 가면 시간이 드는 변의 수가 $n$ 보다 느리게 늘므로 역시 $\mu=0$ 이다.

$F(0)\lt p_c$ 이면 시간 $0$ 인 변의 클러스터가 지수적으로 작다. 그래서 변 $n$ 개를 지나는 경로는 시간이 양수인 변을 $n$ 에 비례하는 개수만큼 지나야 하고, $\mu(x)\gt 0$ 이다.

## 모양 정리

모양 정리(shape theorem)는 다음이다. $\tau_1,\dots,\tau_{2d}$ 가 독립이고 분포가 $F$ 일 때 $\mathbb E\min(\tau_1,\dots,\tau_{2d})^d\lt\infty$ 이고 $F(0)\lt p_c(d)$ 라 한다. $B_\mu=\lbrace x\in\mathbb R^d:\mu(x)\le 1\rbrace$ 로 두면 모든 $\varepsilon\gt 0$ 에 대해 거의 확실히, 충분히 큰 $t$ 에서

$$
(1-\varepsilon)B_\mu\subseteq\frac{\tilde B(t)}{t}\subseteq(1+\varepsilon)B_\mu
$$

이다. $\tilde B(t)$ 는 $B(t)$ 의 각 점에 단위 정육면체를 붙인 집합이다.[^3]

Cox 와 Durrett 가 1981 년에 $d=2$ 에서, Kesten 이 1986 년에 일반 $d$ 에서 증명했다.

적률 조건이 변 $2d$ 개의 최솟값에 걸리는 까닭은 한 점을 떠나는 데 걸리는 시간이 그 점에 붙은 변 $2d$ 개의 시간 가운데 가장 작은 값 이상이기 때문이다. 이 최솟값의 $d$ 차 적률이 무한하면 멀리 떨어진 점들 가운데 빠져나가는 데 $t$ 에 비례하는 시간 이상이 걸리는 점이 계속 나타나고, 그런 점은 $B(t)$ 에 늦게 들어가 왼쪽 포함 관계가 깨진다.

$B_\mu$ 를 **극한 모양(limit shape)** 이라 한다. $\mu$ 가 노름이면 $B_\mu$ 는 그 노름의 단위공이므로 볼록한 콤팩트 집합이다. 좌표축을 뒤집거나 좌표를 바꾸어도 격자와 변 시간의 분포가 그대로이므로 $\mu$ 가 바뀌지 않고, $B_\mu$ 는 그 변환들에 대해 대칭이다.

# 활용

- $\tau_e$ 가 [지수분포](exponential-distribution.md)이면 지수분포의 무기억성으로 도달 집합이 연속시간 Markov 과정이 되고, 감염되지 않은 점이 감염된 이웃의 수에 비례하는 비율로 감염되는 Richardson 성장 모형(Richardson growth model)과 같다. 모양 정리가 이 모형의 극한 모양을 준다.
- Hammersley 와 Welsh 가 이 모형의 시간 상수를 다루려고 부분가법 과정을 정의했고, Kingman 정리는 그 문제의 답으로 증명되었다.

[^1]: J. M. Hammersley, D. J. A. Welsh, "First-passage percolation, subadditive processes, stochastic networks, and generalized renewal theory", *Bernoulli–Bayes–Laplace Anniversary Volume*, Springer (1965), 61–110. 개관은 A. Auffinger, M. Damron, J. Hanson, *50 Years of First-Passage Percolation*, AMS University Lecture Series 68 (2017).

[^2]: H. Kesten, "Aspects of first passage percolation", *École d'Été de Probabilités de Saint-Flour XIV*, Lecture Notes in Mathematics 1180, Springer (1986), 125–264.

[^3]: J. T. Cox, R. Durrett, "Some limit theorems for percolation processes with necessary and sufficient conditions", *Annals of Probability* 9 (1981), 583–603.

# 연관 문서

## 선수지식

- [Kingman 부분가법 에르고딕 정리](kingman-subadditive-ergodic.md)
- [침투](percolation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #combinatorics #measure_theory
