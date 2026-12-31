# Stanley 부등식

# 개요

**Stanley 부등식(Stanley's inequality)** 은 순서 제약이 있는 일들을 한 줄로 세우는 방법 가운데, 정해 둔 일 하나가 $k$ 번째에 오는 방법의 수 $N_k$ 가, 일이 $n$ 개일 때 $2\le k\le n-1$ 에서 $N_k^2\ge N\_{k-1}N\_{k+1}$ 을 만족한다는 정리다. 일 $a$, $b$, $c$, $x$ 가 있고 $b$ 는 $a$ 와 $x$ 를 끝낸 뒤에만 할 수 있으면, 네 일을 세우는 방법은 여덟 가지이고 $x$ 가 첫째부터 넷째에 오는 방법의 수는 $3, 3, 2, 0$ 이다.

이 수들이 늘다가 줄어드는 모양이 우연인지는 세는 것만으로 알 수 없다. Stanley 는 세는 문제를 [순서 다면체](order-polytope.md)의 단면의 부피로 바꾸고, 볼록체(convex body)의 혼합부피에 관한 Alexandrov–Fenchel 부등식으로 이 모양이 모든 유한 부분순서에서 생긴다는 것을 증명했다.[^1]

# 직관

일 $a$, $b$, $c$, $x$ 가 있고 $b$ 는 $a$ 와 $x$ 를 모두 끝낸 뒤에만 할 수 있다. $b$ 가 넷째이면 앞의 세 일 $a$, $c$, $x$ 의 순서는 $3!=6$ 가지이고, $b$ 가 셋째이면 앞의 두 일이 $a$ 와 $x$ 이고 $c$ 가 넷째여서 $2$ 가지다. 모두 $8$ 가지다.

$x$ 의 자리로 나누어 센다. $b$ 가 넷째인 $6$ 가지에서 $x$ 는 첫째, 둘째, 셋째에 두 번씩 온다. $b$ 가 셋째인 $2$ 가지에서 $x$ 는 첫째와 둘째에 한 번씩 온다. 그래서 $x$ 가 $k$ 번째에 오는 방법의 수는 $N_1=3$, $N_2=3$, $N_3=2$, $N_4=0$ 이다.

가운데 수의 제곱은 양 옆 수의 곱 이상이다. $N_2^2=9\ge N_1N_3=6$ 이고 $N_3^2=4\ge N_2N_4=0$ 이다.

이 계산은 이 예의 수를 줄 뿐이고, 다른 순서 제약에서도 같은 부등식이 성립하는 이유를 주지 않는다. 그 이유를 찾으려고 세는 문제를 부피 문제로 바꾼다. 일 $u$ 마다 $0$ 과 $1$ 사이의 시각 $g_u$ 를 주고, $u$ 를 $v$ 보다 먼저 해야 하면 $g_u\le g_v$ 를 요구한다. 이 조건을 만족하는 $(g_a,g_b,g_c,g_x)$ 전체가 순서 다면체이고, $g_x$ 를 $\lambda$ 로 고정한 단면의 부피를 계산한다.

$x$ 의 시각이 $\lambda$ 이면 $b$ 의 시각 $g_b$ 는 $\lambda$ 와 $1$ 사이이고, $a$ 의 시각은 $0$ 과 $g_b$ 사이이며, $c$ 의 시각은 아무 값이다. 단면의 부피는 다음과 같다.

$$
\int_\lambda^1 g_b\thinspace dg_b=\frac{1-\lambda^2}{2}
$$

이 값은 $N_k$ 를 계수로 다시 쓸 수 있다. $x$ 가 $k$ 번째인 순서에서는 앞의 $k-1$ 개의 시각이 $\lbrack 0,\lambda\rbrack$ 에, 뒤의 $4-k$ 개의 시각이 $\lbrack\lambda,1\rbrack$ 에 정해진 순서로 놓이므로, 그 부피는 다음과 같다.

$$
\frac{\lambda^{k-1}(1-\lambda)^{4-k}}{(k-1)!\thinspace(4-k)!}
$$

이것에 $N_k$ 를 곱해 $k=1,\dots,4$ 에서 더하면 $(1-\lambda^2)/2$ 가 된다. 이 단면은 $\lambda=1$ 의 단면 $K$ 와 $\lambda=0$ 의 단면 $L$ 의 Minkowski 합(Minkowski sum) $\lambda K+(1-\lambda)L$ 과 같다. 그래서 $N_k$ 가 [혼합부피](mixed-volumes.md)가 되고, 혼합부피 사이의 부등식인 [Alexandrov–Fenchel 부등식](alexandrov-fenchel-inequality.md)을 쓸 수 있다.

# 정의

## 선형 확장과 위치의 수

$P$ 가 원소 $n$ 개인 유한 [부분순서](partial-orders.md)일 때, $P$ 의 원소를 $u\lt\_P v$ 이면 $u$ 가 $v$ 보다 앞에 오도록 한 줄로 세운 것을 **선형 확장(linear extension)** 이라 한다. 원소 $x\in P$ 와 $1\le k\le n$ 에 대해 $x$ 가 $k$ 번째에 오는 선형 확장의 수를 $N_k=N_k(P,x)$ 라 쓴다. 직관 절의 $P$ 는 $a\lt b$, $x\lt b$ 이고 $c$ 는 어느 원소와도 비교되지 않는 부분순서이며, $N=(3,3,2,0)$ 이다.

## 정리

Stanley 부등식은 모든 유한 부분순서 $P$, 원소 $x$, $2\le k\le n-1$ 에 대해 다음이 성립한다는 정리다[^1].

$$
N_k^2\ge N_{k-1}N_{k+1}
$$

음이 아닌 수열 $a_1,\dots,a_n$ 이 모든 $2\le k\le n-1$ 에서 $a_k^2\ge a\_{k-1}a\_{k+1}$ 을 만족하면 로그 오목(log-concave)이라 한다. 곧 수열 $N_1,\dots,N_n$ 은 로그 오목이다.

# 성질

## 단면의 혼합부피 표현

$P$ 의 순서 다면체 $\mathcal O(P)$ 는 $u\le_P v$ 이면 $g_u\le g_v$ 인 $g\in\lbrack 0,1\rbrack^P$ 전체다. $\mathcal O(P)$ 의 점 가운데 $x$ 의 좌표가 $\lambda$ 인 것들에서 $x$ 좌표를 뺀 $(n-1)$ 차원 단면을 $S\_\lambda$ 라 한다. $K=S\_1$, $L=S\_0$ 으로 두면 다음이 성립한다[^1].

$$
S_\lambda=\lambda K+(1-\lambda)L\qquad(0\le\lambda\le 1)
$$

$$
N_k=(n-1)!\thinspace V\left(K^{k-1},L^{n-k}\right)
$$

$V(K^{k-1},L^{n-k})$ 는 $\mathbb R^{n-1}$ 에서 $K$ 를 $k-1$ 번, $L$ 을 $n-k$ 번 넣은 혼합부피다. $K$ 는 $x$ 보다 큰 원소의 좌표가 모두 $1$ 인 단면이고, $L$ 은 $x$ 보다 작은 원소의 좌표가 모두 $0$ 인 단면이다.

증명의 요지. 볼록성에서 $S\_\lambda\supseteq\lambda K+(1-\lambda)L$ 이다. 반대 포함은 다음과 같이 보인다. $0\lt\lambda\lt 1$ 이고 $g\in S\_\lambda$ 일 때 원소 $u$ 마다 다음과 같이 둔다.

$$
g'\_u=\min\left(\frac{g_u}{\lambda},1\right),\qquad g''\_u=\max\left(\frac{g_u-\lambda}{1-\lambda},0\right)
$$

두 식 모두 $g_u$ 에 대해 증가하므로 $g'$ 와 $g''$ 는 순서를 지키고, $g'\_x=1$, $g''\_x=0$ 이다. $g_u\le\lambda$ 이면 $\lambda g'\_u+(1-\lambda)g''\_u=g_u+0$ 이고, $g_u\ge\lambda$ 이면 $\lambda+(g_u-\lambda)=g_u$ 이므로 $g=\lambda g'+(1-\lambda)g''$ 이다.

$S\_\lambda$ 의 점에서 좌표들의 크기 순서를 정하면, 원소를 그 순서로 세운 줄이 선형 확장이다. 좌표 두 개가 같은 점들은 부피가 $0$ 이므로 $S\_\lambda$ 는 선형 확장마다 하나인 조각으로 나뉜다. $x$ 가 $k$ 번째인 선형 확장의 조각에서는 앞의 $k-1$ 개 좌표가 $\lbrack 0,\lambda\rbrack$ 에, 뒤의 $n-k$ 개가 $\lbrack\lambda,1\rbrack$ 에 정해진 순서로 놓이므로 부피가 다음과 같다.

$$
\frac{\lambda^{k-1}(1-\lambda)^{n-k}}{(k-1)!\thinspace(n-k)!}
$$

한편 혼합부피의 정의에서 $\mathrm{vol}(\lambda K+(1-\lambda)L)$ 의 $\lambda^{k-1}(1-\lambda)^{n-k}$ 계수는 $\binom{n-1}{k-1}V(K^{k-1},L^{n-k})$ 이다. $1\le k\le n$ 에 대한 $\lambda^{k-1}(1-\lambda)^{n-k}$ 들은 차수 $n-1$ 이하 다항식의 기저이므로, 두 전개의 계수를 하나씩 비교할 수 있다. 비교하면 위 식이 나온다. Stanley 는 $\lambda K+(1-\lambda)L$ 을 선형 확장마다 하나인 단체로 나누어 같은 부피를 셌다.[^1] ∎

## 증명

Alexandrov–Fenchel 부등식은 $\mathbb R^m$ 의 볼록체 $K_1,\dots,K_m$ 에 대해 다음이 성립한다는 정리다.

$$
V(K_1,K_2,K_3,\dots,K_m)^2\ge V(K_1,K_1,K_3,\dots,K_m)\thinspace V(K_2,K_2,K_3,\dots,K_m)
$$

$m=n-1$, $K_1=K$, $K_2=L$ 로 두고 나머지 $n-3$ 자리에 $K$ 를 $k-2$ 번, $L$ 을 $n-k-1$ 번 넣으면 다음이 나온다.

$$
V(K^{k-1},L^{n-k})^2\ge V(K^{k},L^{n-k-1})\thinspace V(K^{k-2},L^{n-k+1})
$$

혼합부피 표현으로 양변에 $((n-1)!)^2$ 을 곱하면 $N_k^2\ge N\_{k+1}N\_{k-1}$ 이다. ∎

## 단봉성

$x$ 보다 작은 원소가 $d$ 개, 큰 원소가 $u$ 개이면 $N_k\gt 0$ 인 것은 $d+1\le k\le n-u$ 와 동치다. $x$ 앞에 올 $k-1$ 개 원소로, $x$ 아래의 $d$ 개를 담고 $x$ 와 그 위의 $u$ 개를 피하며 아래로 닫힌 집합을 고르면 되기 때문이다. $x$ 아래 원소들에서 시작해 $x$ 와 비교되지 않는 원소 가운데 남은 것 중 극소인 것을 하나씩 더하면, 크기 $d$ 부터 $n-u-1$ 까지 모두 만들 수 있다. 그래서 $N_k$ 가 양수인 $k$ 는 연속한 구간을 이룬다. 양수 구간에서 로그 오목이면 $N\_{k+1}/N_k$ 가 $k$ 에 대해 증가하지 않으므로, $N_k$ 는 어느 자리까지는 줄지 않고 그 뒤로는 늘지 않는 단봉(unimodal) 수열이다. 직관 절의 예에서도 $N_1=N_2=3$ 처럼 이웃한 값이 같을 수 있다.

## 등호 조건

Shenfeld 와 van Handel 은 볼록 다면체에 대한 Alexandrov–Fenchel 부등식의 등호 조건을 밝혔다. 그 응용으로 $N_k\gt 0$ 일 때 $N_k^2=N\_{k-1}N\_{k+1}$ 이 $N\_{k-1}=N_k=N\_{k+1}$ 과 동치임을 보였다[^2]. Ma 와 Shenfeld 는 여러 원소의 위치를 함께 고정한 Stanley 부등식으로 이 등호 조건을 넓혔다[^3].

# 활용

- [1/3–2/3 추측](one-third-two-thirds-conjecture.md). 선형 확장을 고르게 하나 뽑을 때 $x$ 가 $y$ 앞에 올 확률을 $\Pr(x\lt y)$ 라 한다. Kahn 과 Saks 는 $y$ 의 위치에서 $x$ 의 위치를 뺀 값이 $k$ 인 선형 확장의 수가 로그 오목이라는 Kahn–Saks 부등식을 Alexandrov–Fenchel 부등식으로 증명했다. 이것으로 전순서(total order)가 아닌 모든 유한 부분순서에 $\Pr(x\lt y)$ 가 $3/11$ 과 $8/11$ 사이인 쌍이 있음을 보였다.
- 부분순서가 주어진 정렬. [비교 정렬](comparison-sorting.md)로 일부 비교 결과를 아는 원소들을 마저 정렬할 때, 위 쌍을 비교하면 어느 결과가 나오든 남은 선형 확장의 수가 $8/11$ 배 이하로 준다. 선형 확장의 수를 $e(P)$ 라 하면 이 비교를 많아야 $\lceil\log_{11/8}e(P)\rceil$ 번 되풀이하면 하나만 남는다.

[^1]: Richard P. Stanley, "Two combinatorial applications of the Aleksandrov–Fenchel inequalities", *Journal of Combinatorial Theory, Series A* **31** (1981), 56–65, 정리 3.1, 3.2, https://klein.mit.edu/~rstan/pubs/pubfiles/48.pdf
[^2]: Yair Shenfeld, Ramon van Handel, "The extremals of the Alexandrov–Fenchel inequality for convex polytopes", *Acta Mathematica* **231** (2023), no. 1, 89–204, DOI 10.4310/acta.2023.v231.n1.a3, arXiv 2011.04059.
[^3]: Zhao Yu Ma, Yair Shenfeld, "The extremals of Stanley's inequalities for partially ordered sets", arXiv 2211.14252.

# 연관 문서

## 선수지식

- [순서 다면체](order-polytope.md)
- [Alexandrov–Fenchel 부등식](alexandrov-fenchel-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#order_theory #combinatorics #analysis
