# 온라인 알고리즘

# 개요

**온라인 알고리즘(online algorithm)** 은 입력을 한 조각씩 받으면서 앞으로 올 입력을 모르는 채 조각마다 결정을 내리는 알고리즘이다. 스키장에 며칠 다닐지 모르는 사람이 하루 $1$ 만 원에 스키를 빌릴지 $10$ 만 원에 살지를 매일 아침 정해야 한다. 온라인 알고리즘은 미래를 아는 최적 결정과 비용을 비교해, 어떤 입력이 와도 그 비의 최댓값이 작은 전략을 고른다.

# 직관

스키를 탈 날이 며칠인지 모른다. 첫날 사면, 하루만 타고 그만두는 경우 $10$ 만 원을 써서 미래를 알았을 때의 $1$ 만 원의 $10$ 배가 된다. 끝까지 빌리면, $100$ 일을 타는 경우 $100$ 만 원을 써서 처음부터 산 $10$ 만 원의 $10$ 배가 된다.

빌리는 데 쓴 돈이 구입비에 가까워지면 사는 전략을 쓴다. $9$ 일 동안 빌리고 $10$ 일째에 산다.

스키를 탄 날이 $9$ 일 이하이면 미래를 알았을 때와 비용이 같다. $10$ 일 이상이면 $9+10=19$ 만 원을 쓰고, 미래를 알았다면 처음부터 사서 $10$ 만 원을 썼다. 어느 경우든 비용은 미래를 아는 최적의 $1.9$ 배를 넘지 않는다.

# 정의

## 경쟁비

입력 $\sigma$ 를 미리 아는 최적 비용을 $\mathrm{OPT}(\sigma)$, 온라인 알고리즘 $A$ 의 비용을 $A(\sigma)$ 라 하자. 상수 $b$ 가 있어 모든 입력 $\sigma$ 에서 다음이 성립하면 $A$ 를 $c$ 경쟁적(c-competitive)이라 한다.

$$
A(\sigma)\le c\cdot\mathrm{OPT}(\sigma)+b
$$

이런 $c$ 의 하한을 **경쟁비(competitive ratio)** 라 한다. 비용을 이렇게 최악의 입력에 대해 최적과 비교하는 분석을 경쟁 분석(competitive analysis)이라 하고, Sleator 와 Tarjan 이 1985 년에 페이지 교체와 [목록 갱신](list-update-problem.md)에 대해 시작했다[^1].

예. 직관 절의 전략은 $b=0$ 으로 $1.9$ 경쟁적이다.

## 스키 대여 문제

**스키 대여 문제(ski rental problem)** 는 하루 대여비 $1$, 구입비 $B$ 이고 스키를 탈 날 수 $d$ 를 모를 때, 매일 빌릴지 살지를 정하는 문제다. 최적 비용은 $\min(d,B)$ 이다. $k$ 일 빌린 뒤 $k+1$ 일째에 사는 전략의 비용은 $d\le k$ 이면 $d$, $d\gt k$ 이면 $k+B$ 다.

예. 직관 절은 $B=10$, $k=9$ 인 경우다.

# 성질

## 결정적 스키 대여의 경쟁비

정리. 결정적 온라인 알고리즘이 얻을 수 있는 가장 작은 경쟁비는 $2-1/B$ 이고, $k=B-1$ 인 전략이 이를 얻는다[^2].

증명의 요지. 결정적 알고리즘은 스키를 계속 타는 동안 사는 날 하나로 정해지므로, $k$ 일 빌린 뒤 사는 전략들만 보면 된다. 그 전략에서 가장 나쁜 입력은 $d=k+1$ 이고, 비는 $(k+B)/\min(k+1,B)$ 다. $k\lt B-1$ 이면 분모가 $k+1$ 이라 비가 $1+(B-1)/(k+1)\gt 2-1/B$ 이고, $k\ge B-1$ 이면 분모가 $B$ 라 비가 $(k+B)/B\ge 2-1/B$ 다.

## 무작위 스키 대여

사는 날을 무작위로 고르면 기대 비용의 경쟁비를 $B$ 가 커질 때 $e/(e-1)\approx 1.58$ 까지 낮출 수 있고, 무작위 알고리즘도 이보다 나을 수 없다[^2]. 무작위 알고리즘의 하한은 [Yao 최소최대 원리](yao-minimax-principle.md)로 입력의 분포 하나를 골라 보인다.

## 페이지 교체

크기 $k$ 인 빠른 메모리에 페이지를 두고, 없는 페이지가 요청되면 페이지 하나를 내보내고 불러오는 횟수를 센다.

- 미래의 요청을 알면, 다음 요청이 가장 늦게 오는 페이지를 내보내는 Belady 의 규칙이 최적이다[^3].
- 가장 오래전에 쓰인 페이지를 내보내는 LRU(least recently used) 규칙은 $k$ 경쟁적이다[^1].
- 결정적 알고리즘은 $k$ 보다 작은 경쟁비를 얻지 못한다. 페이지 $k+1$ 개만 쓰는 입력에서 매번 알고리즘의 메모리에 없는 페이지를 요청하면 알고리즘은 매번 불러오지만, 최적은 $k$ 번에 한 번 이하로 불러온다[^1].
- 무작위 마킹 알고리즘은 경쟁비 $2H_k$ 를 얻고, 무작위 알고리즘의 경쟁비는 $H_k$ 이상이다. $H_k$ 는 $k$ 번째 조화수다[^4].

# 활용

캐시와 운영체제의 페이지 교체처럼 다음 요청을 모른 채 결정해야 할 때, 알고리즘을 입력의 분포에 대한 가정 없이 비교하는 데 쓴다. 자료구조 쪽에서는 [Splay 트리](splay-trees.md)의 동적 최적성 추측이, 접근 열을 미리 아는 최적 이진 탐색 트리에 견준 경쟁비가 상수라는 진술이다.

[^1]: D. D. Sleator, R. E. Tarjan, "Amortized efficiency of list update and paging rules", Communications of the ACM 28 (1985), 202–208.
[^2]: A. Borodin, R. El-Yaniv, *Online Computation and Competitive Analysis*, Cambridge University Press (1998).
[^3]: L. A. Belady, "A study of replacement algorithms for a virtual-storage computer", IBM Systems Journal 5 (1966), 78–101.
[^4]: A. Fiat, R. M. Karp, M. Luby, L. A. McGeoch, D. D. Sleator, N. E. Young, "Competitive paging algorithms", Journal of Algorithms 12 (1991), 685–699.

# 연관 문서

## 선수지식

- [분할상환 분석](amortized-analysis.md)

## 더 알아보기

- [목록 갱신 문제](list-update-problem.md)
- [k 서버 문제](k-server-problem.md)

#algorithms #computation #probability
