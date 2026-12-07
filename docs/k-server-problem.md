# k 서버 문제

# 개요

**k 서버 문제(k-server problem)** 는 여러 지점에 흩어진 일꾼 $k$ 명 가운데 누구를 보내 새 요청을 처리할지, 다음 요청이 어디서 올지 모르는 채 정하는 문제다. 구급차 두 대가 도시 양 끝에 있고 한쪽 끝 근처에서 신고가 거듭 들어오면, 매번 가까운 차만 보내는 규칙은 같은 짧은 길을 끝없이 오간다. 먼 차도 조금씩 요청 쪽으로 당겨 오는 규칙을 쓰면, 앞으로의 요청을 모두 아는 최선의 배차와 비교해 이동 거리가 $k$ 배를 넘지 않게 할 수 있다.

# 직관

수직선 위의 점 $0$ 과 $10$ 에 서버가 하나씩 있다. 요청이 점 $1, 0, 1, 0, \dots$ 으로 번갈아 온다. 요청마다 가장 가까운 서버를 보내면 점 $0$ 의 서버가 $0$ 과 $1$ 사이를 오가고, 요청마다 거리 $1$ 을 움직인다. 요청이 $m$ 번이면 이동 거리는 $m$ 이다.

요청을 미리 알면 첫 요청에 점 $10$ 의 서버를 점 $1$ 로 옮긴다. 이동 거리는 $9$ 이고, 그 뒤로는 두 서버가 $0$ 과 $1$ 에 있어 움직일 일이 없다. $m$ 이 커지면 가까운 서버만 보내는 규칙의 이동 거리는 최선의 몇 배로도 묶이지 않는다.

가까운 서버만 움직여서 막혔으니, 요청이 두 서버 사이에 오면 두 서버를 같은 속도로 요청 쪽으로 움직인다. 점 $1$ 의 요청에 두 서버가 거리 $1$ 씩 움직여 $1$ 과 $9$ 에 선다.

점 $0$ 의 요청은 두 서버 바깥이므로 가까운 서버만 $0$ 으로 간다. 다시 점 $1$ 의 요청에 두 서버가 $1$ 과 $8$ 로 간다. 한 바퀴마다 먼 서버가 $1$ 씩 다가오고, 아홉 바퀴 뒤에는 두 서버가 $0$ 과 $1$ 에 서서 더 움직이지 않는다.

# 정의

## k 서버 문제

[거리 공간](metric-spaces.md) $(M, d)$ 의 점에 서버 $k$ 개가 놓여 있다. 서버들이 놓인 자리의 모임을 배치(configuration)라 한다. 요청열 $\sigma=r_1 r_2\cdots r_m$ 의 각 요청 $r_t$ 는 $M$ 의 점이다. 요청 $r_t$ 가 오면 서버 하나가 $r_t$ 에 있어야 하고, 서버를 움직인 거리의 합이 비용이다.

[온라인 알고리즘](online-algorithms.md)은 $r_t$ 를 받을 때 그 뒤의 요청을 모른다. $\mathrm{OPT}(\sigma)$ 는 요청열 전체를 미리 알고 같은 처음 배치에서 시작해 낼 수 있는 가장 작은 비용이다.

예. 직관 절은 $M$ 이 수직선, $k=2$, 처음 배치가 $\lbrace 0, 10\rbrace$ 인 경우이고, 요청 $1, 0, 1, 0, \dots$ 의 $\mathrm{OPT}$ 는 $9$ 다.

예. 모든 서로 다른 두 점의 거리가 $1$ 인 공간에서 서버를 페이지로, 점을 요청된 페이지로 보면 k 서버 문제는 크기 $k$ 인 메모리의 페이지 교체 문제와 같다.

## 이중 덮기

**이중 덮기(double coverage)** 는 수직선 위의 k 서버 문제에서 다음과 같이 움직이는 규칙이다.

- 요청이 모든 서버의 왼쪽이나 오른쪽에 있으면 가장 가까운 서버만 요청으로 간다.
- 요청이 이웃한 두 서버 사이에 있으면 그 두 서버를 같은 속도로 요청 쪽으로 움직이고, 한쪽이 요청에 닿으면 멈춘다.

예. 직관 절의 세 번째 문단이 $k=2$ 인 이중 덮기다.

## 일 함수

요청 $r_1, \dots, r_t$ 를 처리한 뒤 배치 $X$ 에 이르는 가장 작은 비용을 $w_t(X)$ 로 쓰고, 이 함수를 **일 함수(work function)** 라 한다.

**일 함수 알고리즘(work function algorithm)** 은 요청 $r_t$ 가 오면 현재 배치 $X$ 의 서버 $s$ 가운데 다음 값을 가장 작게 하는 것을 $r_t$ 로 보낸다.

$$
w_t(X-s+r_t)+d(s,r_t)
$$

여기서 $X-s+r_t$ 는 $X$ 에서 $s$ 를 $r_t$ 로 바꾼 배치다. 첫째 항은 지난 요청까지의 최적 비용을 따르려는 몫이고, 둘째 항은 가까운 서버만 보내려는 몫이다.

# 성질

## 결정적 하한

정리. 점이 $k+1$ 개 이상인 거리 공간에서 결정적 온라인 알고리즘의 경쟁비는 $k$ 보다 작을 수 없다[^1].

증명의 요지. 점 $k+1$ 개만 쓰고, 매번 알고리즘의 서버가 없는 유일한 점을 요청한다. 알고리즘은 요청 $r_{t+1}$ 에 서버를 $r_{t+2}$ 자리에서 옮겨 오므로 비용 $d(r_{t+2}, r_{t+1})$ 을 낸다.

비교할 오프라인 알고리즘 $k$ 개는 $r_1$ 을 포함하는 서로 다른 $k$ 점 배치로 시작한다. 요청 $r_{t+1}$ 이 오면 그 점이 없는 배치 하나만 $r_t$ 의 서버를 $r_{t+1}$ 로 옮긴다. 그러면 $k$ 개의 배치는 늘 서로 다르고 모두 방금 요청된 점을 포함하며, 요청마다 정확히 하나가 $d(r_t, r_{t+1})$ 을 낸다.

$k$ 개의 비용을 더한 값은 처음과 끝의 한 항을 빼면 알고리즘의 비용과 같으므로, 그중 하나의 비용은 알고리즘 비용의 $1/k$ 에 요청열과 상관없는 상수를 더한 값 이하다.

## Manasse–McGeoch–Sleator 정리와 k 서버 추측

정리. 서버가 $2$ 개이면 어떤 거리 공간에서도 $2$ 경쟁적인 결정적 알고리즘이 있다. 점이 $k+1$ 개인 공간에서도 $k$ 경쟁적인 결정적 알고리즘이 있다[^1].

Manasse, McGeoch, Sleator 는 모든 거리 공간에서 $k$ 경쟁적인 결정적 알고리즘이 있다고 추측했다. 이 진술을 **k 서버 추측(k-server conjecture)** 이라 한다.

## 직선 위의 이중 덮기

정리. 수직선에서 이중 덮기는 $k$ 경쟁적이다[^2]. 나무 위로 옮긴 같은 규칙도 $k$ 경쟁적이다[^3].

증명의 요지. 이중 덮기의 서버와 최적 알고리즘의 서버를 짝지어 거리의 합이 가장 작게 한 값을 $D$, 이중 덮기의 서버끼리의 거리를 모두 더한 값을 $S$ 로 두고 퍼텐셜을 $\Phi=kD+S$ 로 둔다. 최적 알고리즘이 서버를 거리 $\delta$ 만큼 옮기면 $D$ 가 많아야 $\delta$ 늘어 $\Phi$ 는 많아야 $k\delta$ 늘어난다.

요청이 모든 서버 바깥이고 이중 덮기가 거리 $\delta$ 를 움직이면, 요청 위의 최적 서버와 짝지어진 서버가 다가가 $D$ 가 $\delta$ 줄고 $S$ 는 많아야 $(k-1)\delta$ 늘어 $\Phi$ 가 $\delta$ 이상 준다. 요청이 두 서버 사이이고 두 서버가 $\delta$ 씩 움직이면, 하나는 짝에 다가가 $D$ 가 늘지 않고, 두 서버 사이 거리가 $2\delta$ 줄고 다른 서버까지의 거리는 늘고 준 것이 지워져 $\Phi$ 가 $2\delta$ 이상 준다. 어느 경우든 이중 덮기의 비용과 $\Phi$ 의 변화의 합은 최적 비용의 $k$ 배 이하다.

## Koutsoupias–Papadimitriou 정리

정리. 일 함수 알고리즘은 모든 거리 공간에서 $2k-1$ 경쟁적이다[^4].

이 정리가 모든 거리 공간에서 알려진 가장 좋은 결정적 경쟁비다. 일 함수 알고리즘은 수직선과 점이 $k+2$ 개인 공간에서는 $k$ 경쟁적이다[^5].

## 무작위 알고리즘

무작위 알고리즘의 기대 비용에 대해서는 경쟁비가 $O(\log k)$ 인 알고리즘이 모든 거리 공간에 있다는 무작위 k 서버 추측(randomized k-server conjecture)이 있었다. Bansal, Buchbinder, Madry, Naor 는 점이 $n$ 개인 공간에서 경쟁비 $O(\log^2 k\cdot\log^3 n)$ 인 알고리즘을 [확률적 나무 매장](probabilistic-tree-embedding.md)으로 얻었다[^6]. Bubeck, Coester, Rabani 는 경쟁비가 $\Omega(\log^2 k)$ 이상일 수밖에 없는 거리 공간을 만들어 무작위 k 서버 추측이 거짓임을 증명했다[^7].

# 활용

- 페이지 교체. 정의 절의 예대로 페이지 교체는 모든 거리가 $1$ 인 공간의 k 서버 문제다. 페이지마다 불러오는 비용이 다른 가중 페이지 교체(weighted paging)는 별 모양 나무 위의 k 서버 문제이고, 나무 위의 이중 덮기가 그대로 $k$ 경쟁적인 알고리즘을 준다.
- 배차. 구급차, 택시, 수리 기사처럼 요청이 오면 위치가 정해진 일꾼 하나를 보내는 문제는 도로망의 최단 거리를 거리로 둔 k 서버 문제다.
- 디스크 헤드. 헤드 두 개가 한 축 위를 움직이며 읽기 요청을 처리하는 디스크는 수직선 위의 $k=2$ 인 경우다.

[^1]: M. S. Manasse, L. A. McGeoch, D. D. Sleator, "Competitive algorithms for server problems", Journal of Algorithms 11 (1990), 208–230.
[^2]: M. Chrobak, H. Karloff, T. Payne, S. Vishwanathan, "New results on server problems", SIAM Journal on Discrete Mathematics 4 (1991), 172–181.
[^3]: M. Chrobak, L. L. Larmore, "An optimal on-line algorithm for k servers on trees", SIAM Journal on Computing 20 (1991), 144–148.
[^4]: E. Koutsoupias, C. H. Papadimitriou, "On the k-server conjecture", Journal of the ACM 42 (1995), 971–983.
[^5]: Y. Bartal, E. Koutsoupias, "On the competitive ratio of the work function algorithm for the k-server problem", Theoretical Computer Science 324 (2004), 337–345.
[^6]: N. Bansal, N. Buchbinder, A. Madry, J. Naor, "A polylogarithmic-competitive algorithm for the k-server problem", Journal of the ACM 62 (2015), 40.
[^7]: S. Bubeck, C. Coester, Y. Rabani, "The randomized k-server conjecture is false!", Proceedings of the 55th ACM Symposium on Theory of Computing (2023).

# 연관 문서

## 선수지식

- [온라인 알고리즘](online-algorithms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #computation
