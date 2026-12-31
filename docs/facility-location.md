# 시설 배치 문제

# 개요

**시설 배치 문제(facility location problem)** 는 어느 후보지에 시설을 열고 각 고객을 어느 시설에 이을지 정해 개설 비용(opening cost)과 연결 비용(connection cost)의 합을 가장 작게 하는 문제다. 후보지 두 곳과 고객 세 명만 있어도 한 곳만 열면 연결 비용이 크고 둘 다 열면 개설 비용이 커서, 세 조합의 비용을 하나씩 비교해야 한다. 후보지가 많으면 조합이 후보지 수의 지수만큼 많으므로, 정수계획(integer program)의 선형 완화(linear relaxation)를 써서 최적의 상수배 이내인 해를 만든다.

# 직관

후보지가 둘, 고객이 셋인 예를 본다. 후보지 $1$ 의 개설 비용은 $3$, 후보지 $2$ 는 $2$ 이다. 고객 $a,b$ 는 후보지 $1$ 까지 거리 $1$, 후보지 $2$ 까지 거리 $3$ 이고, 고객 $c$ 는 후보지 $1$ 까지 $3$, 후보지 $2$ 까지 $1$ 이다.

후보지 $1$ 만 열면 개설 비용 $3$ 에 연결 비용 $1$, $1$, $3$ 을 더해 $8$ 이다. 후보지 $2$ 만 열면 개설 비용 $2$ 에 $3$, $3$, $1$ 을 더해 $9$ 이고, 둘 다 열면 개설 비용 $5$ 에 $1$, $1$, $1$ 을 더해 $8$ 이다. 시설을 많이 열수록 연결 비용이 줄고 개설 비용이 는다. 어느 후보지 조합을 열지 고르는 선택이 $2^{(\text{후보지 수})}$ 가지라서 문제가 어려워진다.

연결 비용이 거리라는 점을 쓰면 먼 시설에 잇는 비용을 위로 묶을 수 있다. 고객 $c$ 가 후보지 $1$ 에 이어질 때 비용 $3$ 은 $c$ 에서 후보지 $2$ 까지, 후보지 $2$ 에서 고객 $a$ 까지, $a$ 에서 후보지 $1$ 까지의 거리 합 $1+3+1=5$ 이하다. [근사 알고리즘](approximation-algorithms.md)은 이 삼각부등식(triangle inequality)으로 "가까운 시설을 닫고 조금 먼 시설에 잇는" 손실을 상수배로 막는다.

# 정의

시설 후보지 집합 $F$, 고객 집합 $C$, 시설 $i\in F$ 의 개설 비용 $f_i\ge 0$, 고객 $j\in C$ 를 시설 $i$ 에 잇는 연결 비용 $c_{ij}\ge 0$ 가 주어진다. **용량 제한 없는 시설 배치 문제(uncapacitated facility location problem)** 는 열 시설 집합 $S\subseteq F$ 를 골라

$$
\sum_{i\in S}f_i+\sum_{j\in C}\min_{i\in S}c_{ij}
$$

를 최소화하는 문제다. $F\cup C$ 위의 [거리 공간](metric-spaces.md)의 거리 $d$ 가 있어 $c_{ij}=d(i,j)$ 이면 **거리 시설 배치(metric facility location)** 라 한다. 직관 절의 예에서 $S=\lbrace 1\rbrace$ 과 $S=\lbrace 1,2\rbrace$ 가 비용 $8$ 로 최소다.

이 문제는 NP-난해(NP-hard, NP 는 nondeterministic polynomial time)다. 집합을 시설, 원소를 고객으로 두고 원소가 그 집합에 들 때만 연결 비용을 $0$, 아니면 매우 크게 두면, [집합 덮개 문제](set-cover.md)가 이 문제의 특수한 경우가 되기 때문이다.

정수계획으로는 $y_i$ 를 시설 $i$ 를 여는지, $x_{ij}$ 를 고객 $j$ 를 시설 $i$ 에 잇는지로 두고 다음을 푼다.

$$
\min\ \sum_if_iy_i+\sum_{i,j}c_{ij}x_{ij}\quad\text{s.t.}\quad\sum_ix_{ij}=1,\quad x_{ij}\le y_i,\quad x_{ij},y_i\in\lbrace 0,1\rbrace
$$

여는 시설 수를 $k$ 이하로 제한하고 개설 비용을 없앤 판본이 [k-중앙값 문제](k-median.md)(k-median problem)다.

# 성질

## 집합 덮개로의 환원과 로그 근사

시설 하나와 그 시설에 잇는 고객들의 집합을 한 집합으로 보고 비용을 개설 비용과 연결 비용의 합으로 두면 집합 덮개 문제의 가중 판본이 된다. 집합이 지수 개이지만, 아직 덮지 않은 고객 한 명당 비용이 가장 작은 집합을 고르는 탐욕(greedy) 선택은 시설마다 가까운 고객부터 하나씩 더해 보며 그 최솟값을 계산할 수 있다. 가중 집합 덮개의 탐욕 근사비가 $O(\log\lvert C\rvert)$ 이므로 같은 근사비가 나온다. 거리 조건이 없으면 정의 절에서 본 대로 집합 덮개가 이 문제의 특수한 경우이므로, 이 문제의 근사비는 집합 덮개의 근사비보다 좋을 수 없다.

## LP 반올림의 상수 근사

최적 비용을 $\mathrm{OPT}$ 로 쓴다. 거리 시설 배치에서 $0$, $1$ 조건을 $x_{ij},y_i\ge 0$ 으로 푼 선형 완화의 최적해(분수해, fractional solution)를 [LP 반올림](lp-rounding.md)(LP rounding, LP 는 linear programming)해 비용 $3.16\cdot\mathrm{OPT}$ 이하의 해를 다항시간에 얻는다[^1].

증명의 요지. 고객마다 분수해가 잇는 시설들의 거리를 보고, 그 거리가 짧은 고객부터 하나씩 골라 주변 시설 가운데 가장 싼 것을 연다. 고른 고객과 분수해를 공유하는 다른 고객은 그 시설에 잇는다. 삼각부등식으로 그런 고객의 연결 비용은 자기 반경의 세 배 이하이고, 필터링 매개변수 $\alpha$ 를 고정하면 4 배 근사가 된다[^1]. $\alpha$ 를 무작위로 골라 기댓값을 묶으면 $3/(1-e^{-3})\lt 3.16$ 이 되고, 이 선택은 탈무작위화된다[^1].

## 원시-쌍대 3-근사

거리 시설 배치에서 [원시-쌍대 방법](primal-dual-method.md)으로 얻은 알고리즘의 해는 $3\cdot\mathrm{OPT}$ 이하다[^2].

증명의 요지. 선형 완화의 쌍대(dual)는 다음이다.

$$
\max\thinspace\sum_j\alpha_j\quad\text{s.t.}\quad\alpha_j-\beta_{ij}\le c_{ij},\quad\sum_j\beta_{ij}\le f_i,\quad\beta_{ij}\ge 0
$$

고객마다 쌍대 변수 $\alpha_j$ 를 같은 속도로 키운다. $\alpha_j\ge c_{ij}$ 가 되면 고객 $j$ 가 시설 $i$ 의 개설 비용에 $\beta_{ij}=\alpha_j-c_{ij}$ 만큼 보탠다. 보탠 합이 $f_i$ 에 닿으면 시설을 임시로 연다. 고객이 임시로 열린 시설에 닿으면 그 고객의 $\alpha_j$ 는 더 키우지 않는다[^6].

끝에 같은 고객이 보탠 두 시설은 함께 열지 않게 골라 내면, 고른 시설에서 먼 고객은 삼각부등식으로 $3\alpha_j$ 이하의 거리에 이어진다. 개설 비용은 쌍대 변수로 정확히 지불되고 연결 비용이 세 배 안에 든다.

## 근사의 한계

거리 시설 배치에서 $1.463$ 보다 작은 근사비(approximation ratio)를 다항시간에 얻으면 $\mathrm{NP}\subseteq\mathrm{DTIME}(n^{O(\log\log n)})$ 이다[^3]. 여기서 $\mathrm{DTIME}(t(n))$ 은 결정적 시간 $t(n)$ 에 풀리는 문제의 모임이다. Byrka 의 LP 반올림을 무작위로 고른 매개변수로 돌리거나 Jain–Mahdian–Saberi 의 탐욕 알고리즘을 돌리는 것을 확률적으로 고르면 $1.488$ 근사가 나온다[^4].

## 국소 탐색

열린 시설 집합에서 시설 하나를 더하거나 빼거나 바꾸어 비용이 줄면 옮기는 국소 탐색(local search)은 국소 최적해의 비용이 $3\cdot\mathrm{OPT}$ 이하다[^5]. 개설 비용에 배율을 곱해 같은 탐색을 돌리면 $1+\sqrt 2\approx 2.414$ 근사가 나온다[^5].

# 활용

- 물류와 망 설계. 창고, 기지국, 캐시 서버의 위치를 정하는 문제가 이 꼴이다.
- 군집. $k$-중앙값은 고객을 자료점, 시설을 군집 중심으로 둔 판본이다. [k 평균 군집화](k-means.md)는 거리 대신 거리의 제곱을 더하고 중심을 공간 어디에나 두는 비슷한 문제다.
- [Lagrange 쌍대성](lagrange-duality.md)과의 결합. 개설 비용에 공통 값 $\lambda$ 를 두고 시설 배치를 풀어 $\lambda$ 를 조정하면 $k$-중앙값의 상수 근사가 나온다[^2].

[^1]: D. B. Shmoys, É. Tardos, K. Aardal, "Approximation algorithms for facility location problems", Proceedings of the 29th ACM Symposium on Theory of Computing (1997), 265–274.
[^2]: K. Jain, V. V. Vazirani, "Approximation algorithms for metric facility location and k-median problems using the primal-dual schema and Lagrangian relaxation", Journal of the ACM 48 (2001), no. 2, 274–296, DOI 10.1145/375827.375845.
[^3]: S. Guha, S. Khuller, "Greedy strikes back: improved facility location algorithms", Journal of Algorithms 31 (1999), no. 1, 228–248, DOI 10.1006/jagm.1998.0993.
[^4]: S. Li, "A 1.488 approximation algorithm for the uncapacitated facility location problem", Information and Computation (2013), https://tcs.nju.edu.cn/shili/papers/UFL-IC2013.pdf
[^5]: V. Arya, N. Garg, R. Khandekar, A. Meyerson, K. Munagala, V. Pandit, "Local search heuristics for k-median and facility location problems", SIAM Journal on Computing 33 (2004), no. 3, 544–562, DOI 10.1137/S0097539702416402.
[^6]: Cornell CS 684 강의 노트 10(2001), https://www.cs.cornell.edu/courses/cs684/2001fa/lec10.pdf

# 연관 문서

## 선수지식

- [원시-쌍대 방법](primal-dual-method.md)

## 더 알아보기

- [k-중앙값 문제](k-median.md)

#algorithms #optimization #complexity
