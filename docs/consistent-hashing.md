# 일관 해싱

# 개요

**일관 해싱(consistent hashing)** 은 키와 서버를 같은 원 위의 점으로 해시하고, 키를 원을 따라 시계 방향으로 가다 처음 만나는 서버에 맡기는 배정 방법이다. 캐시 서버 $3$ 대에 키를 해시값을 $3$ 으로 나눈 나머지로 나눠 두다가 서버를 $4$ 대로 늘리면, 나머지가 바뀐 키 대부분이 다른 서버로 옮겨져 캐시가 거의 다 비워진다. 일관 해싱에서는 새 서버가 원 위에서 차지한 구간의 키만 그 서버로 옮겨진다.

# 직관

해시값이 $0,1,\dots,11$ 인 키 $12$ 개를 서버 $3$ 대에 $h\bmod 3$ 으로 나눠 둔다. 서버를 $4$ 대로 늘려 $h\bmod 4$ 로 다시 나누면, 두 나머지가 같은 키는 $h=0,1,2$ 의 셋뿐이다. 나머지 $9$ 개는 다른 서버로 옮겨야 하고, 그 키들의 캐시는 새 서버에서 처음부터 다시 채워진다.

서버 수가 바뀌면 모든 키의 나머지가 함께 바뀌므로 옮겨지는 키가 많다. 그래서 키의 자리가 서버 수에 따라 바뀌지 않게 한다. 둘레가 $100$ 인 원 위에 서버 A, B, C 를 각각 $10,40,75$ 에 두고, 키를 해시해 원 위의 점으로 놓은 뒤 시계 방향으로 가다 처음 만나는 서버에 맡긴다.

키 k1, k2, k3, k4 의 위치가 $5,20,50,80$ 이면 k1 은 A, k2 는 B, k3 은 C 에 가고, k4 는 $99$ 를 지나 $0$ 으로 돌아와 A 에 간다. 서버 D 를 $60$ 에 더하면 $40$ 과 $60$ 사이에 있던 k3 만 C 에서 D 로 옮겨지고, 다른 키의 서버는 그대로다.

아래 그림은 둘레의 맨 위를 $0$ 으로 둔 원이다. 채운 사각형이 서버 A, B, C, 점선 사각형이 새로 더한 서버 D, 작은 원이 키다.

![맨 위를 0 으로 둔 원 위에 서버 A, B, C, D 와 키 k1, k2, k3, k4 를 시계 방향으로 놓은 그림](figures/consistent-hashing-ring.svg)

# 정의

## 해시 원

서버 집합 $S$ 와 키 집합 $K$ 에 대해 함수 $h_S:S\to\lbrack 0,1)$ 와 $h_K:K\to\lbrack 0,1)$ 를 둔다. $\lbrack 0,1)$ 의 양 끝을 붙인 원을 **해시 원(hash ring)** 이라 한다. 점 $p$ 에서 점 $q$ 까지 시계 방향 거리는 $(q-p)\bmod 1$ 이다.

예. 직관 절의 원은 둘레 $100$ 을 $1$ 로 줄인 것이고, A 의 위치는 $0.10$, k4 의 위치는 $0.80$ 이다. k4 에서 A 까지의 시계 방향 거리는 $(0.10-0.80)\bmod 1=0.30$ 이다.

## 배정

**일관 해싱** 은 키 $k$ 를 다음 서버에 맡기는 배정이다[^1]. 키의 위치에서 시계 방향 거리가 가장 짧은 서버가 주인이다.

$$
\mathrm{owner}(k)=\mathop{\mathrm{arg\thinspace min}}\_{s\in S}\thinspace\bigl(h_S(s)-h_K(k)\bigr)\bmod 1
$$

서버들의 위치를 정렬된 배열이나 [균형 이진 탐색 트리](balanced-binary-search-trees.md)에 두면 키 하나의 서버를 $O(\log\lvert S\rvert)$ 시간에 찾는다.

예. 직관 절에서 k2 의 위치 $0.20$ 에서 A, B, C 까지의 거리는 $0.90,0.20,0.55$ 이므로 k2 는 B 에 간다.

## 가상 노드

서버 하나를 원 위의 여러 점에 두는 것을 **가상 노드(virtual node)** 라 한다. 서버 $s$ 에 함수 $h_1,\dots,h_v$ 로 점 $v$ 개를 두고, 키가 시계 방향으로 처음 만나는 점의 서버에 키를 맡긴다.

예. 직관 절의 A 를 $10$ 과 $55$ 두 점에 두면, $40$ 과 $55$ 사이의 키는 C 대신 A 에 간다.

# 성질

## 옮겨지는 키

정리. 서버를 하나 더하면 옮겨지는 키는 새 서버로만 가고, 그 키는 새 서버의 위치와 시계 반대 방향으로 가장 가까운 서버의 위치 사이에 있던 것이다. 서버를 하나 빼면 그 서버의 키만 시계 방향 다음 서버로 간다[^1].

증명의 요지. 키 $k$ 의 서버는 $k$ 에서 시계 방향으로 처음 만나는 서버의 점이다. 새 점이 생겨도 $k$ 와 원래 서버 사이에 그 점이 끼지 않으면 처음 만나는 점은 그대로다.

서버의 위치가 원 위에 균등하고 독립이면, 서버가 $n$ 대일 때 하나를 더해 옮겨지는 키의 비율은 기댓값이 $1/(n+1)$ 이다. 정리에 따라 옮겨지는 키는 새 서버가 맡게 된 키 전부이므로, 그 비율은 $n+1$ 대 가운데 새 서버의 몫이다. $n+1$ 대의 몫의 합은 $1$ 이고, 위치가 모두 같은 분포를 따르므로 몫의 기댓값이 모두 같아 각각 $1/(n+1)$ 이다.

## 서버의 몫

정리. 서버 $n$ 대의 위치가 원 위에 균등하고 독립이면, 가장 많은 키를 맡는 서버의 몫, 곧 가장 긴 호의 길이는 다음 기댓값을 가진다.

$$
\frac{H_n}{n},\qquad H_n=\sum_{i=1}^{n}\frac 1i\approx\ln n
$$

증명의 요지. 원 위의 균등한 점 $n$ 개가 만드는 호의 길이 $(L_1,\dots,L_n)$ 은 서로 독립인 평균 $1$ 의 [지수분포](exponential-distribution.md) $E_1,\dots,E_n$ 과 합 $T=\sum_i E_i$ 로 $E_i/T$ 와 같은 분포를 가지고, $(E_i/T)\_i$ 는 $T$ 와 독립이다. $\max_i E_i=T\cdot\max_i(E_i/T)$ 이고 두 인수가 독립이므로 기댓값이 곱으로 나뉜다.

$$
\mathbb E\bigl\lbrack\max_i E_i\bigr\rbrack=\mathbb E\lbrack T\rbrack\cdot\mathbb E\bigl\lbrack\max_i L_i\bigr\rbrack=n\thinspace\mathbb E\bigl\lbrack\max_i L_i\bigr\rbrack
$$

지수분포 $n$ 개의 최댓값의 기댓값은 $H_n$ 이다. 남은 것이 $j$ 개일 때 그 가운데 가장 먼저 끝나는 것까지 걸리는 시간은 평균 $1/j$ 의 지수분포이고, 지수분포는 기억이 없어서 끝나지 않은 것들은 그 순간 처음부터 다시 시작하는 것과 같다. 그래서 최댓값의 기댓값은 남은 것이 $n,n-1,\dots,1$ 개일 때의 평균 시간 $1/n,1/(n-1),\dots,1$ 을 모두 더한 $H_n$ 이고, 정리가 나온다.

평균 몫은 $1/n$ 이므로 가장 바쁜 서버는 평균의 약 $\ln n$ 배를 맡는다. 서버마다 가상 노드를 $O(\log n)$ 개 두면 모든 서버의 몫이 높은 확률로 평균의 상수배 이내가 된다[^1].

## 다른 배정 방법

- 랑데부 해싱(rendezvous hashing). 키 $k$ 와 서버 $s$ 의 쌍마다 해시값 $h(k,s)$ 를 계산하고 값이 가장 큰 서버에 키를 맡긴다. 원이 필요 없고 서버를 빼면 그 서버의 키만 옮겨지지만, 키 하나에 서버 수만큼 해시를 계산한다[^2].
- 점프 일관 해싱(jump consistent hash). 서버에 번호 $0,\dots,n-1$ 을 붙이고 서버를 번호의 끝에서만 더하고 뺄 때, 표를 두지 않고 기대 $O(\log n)$ 시간에 서버 번호를 계산한다. 서버를 $n$ 대에서 $n+1$ 대로 늘리면 옮겨지는 키의 비율이 정확히 $1/(n+1)$ 이다[^3].

# 활용

- 분산 캐시. 웹 캐시 서버들 사이에 요청을 나눌 때 일관 해싱을 쓰면, 캐시 서버가 들고 날 때 다른 서버의 캐시가 유지된다[^1].
- 분산 키-값 저장소. Amazon 의 Dynamo 는 가상 노드를 둔 해시 원으로 키를 저장 노드에 나누고, 키를 시계 방향 다음 노드 여러 개에 복제한다[^4].
- 분산 해시 테이블. Chord 는 노드와 키를 같은 원 위에 두고, 각 노드가 원 위의 거리 $2^i$ 마다 다른 노드의 주소를 기억해 키의 노드를 $O(\log n)$ 번의 전달로 찾는다[^5].

[^1]: D. Karger, E. Lehman, T. Leighton, R. Panigrahy, M. Levine, D. Lewin, "Consistent hashing and random trees: distributed caching protocols for relieving hot spots on the World Wide Web", STOC 1997, 654–663.
[^2]: D. G. Thaler, C. V. Ravishankar, "Using name-based mappings to increase hit rates", IEEE/ACM Transactions on Networking 6 (1998), 1–14.
[^3]: J. Lamping, E. Veach, "A fast, minimal memory, consistent hash algorithm", arXiv:1406.2294 (2014).
[^4]: G. DeCandia, D. Hastorun, M. Jampani, G. Kakulapati, A. Lakshman, A. Pilchin, S. Sivasubramanian, P. Vosshall, W. Vogels, "Dynamo: Amazon's highly available key-value store", SOSP 2007, 205–220.
[^5]: I. Stoica, R. Morris, D. Karger, M. F. Kaashoek, H. Balakrishnan, "Chord: a scalable peer-to-peer lookup service for internet applications", SIGCOMM 2001, 149–160.

# 연관 문서

## 선수지식

- [해시 테이블](hash-tables.md)

## 더 알아보기

아직 연결한 문서가 없다.

#data_structures #algorithms #probability
