# Hopcroft–Karp 알고리즘

# 개요

**Hopcroft–Karp 알고리즘(Hopcroft–Karp algorithm)** 은 이분그래프의 최대 [매칭](matchings.md)을 정점 수 $n$, 간선 수 $m$ 에 대해 $O(m\sqrt n)$ 시간에 찾는 알고리즘이다. 작업자 $a\_1,a\_2,a\_3$ 과 일 $b\_1,b\_2,b\_3$ 이 있고 각 작업자가 할 수 있는 일이 정해져 있을 때, 한 사람에게 일 하나씩 최대한 많이 맡기는 문제가 이 꼴이다. 증가 경로를 하나 찾을 때마다 그래프 전체를 훑으면 $O(nm)$ 시간이 들고, 이 알고리즘은 가장 짧은 증가 경로 여러 개를 한 번 훑어 한꺼번에 찾아 훑는 횟수를 $O(\sqrt n)$ 으로 줄인다.

# 직관

$a\_1$ 은 $b\_1,b\_2$ 를, $a\_2$ 는 $b\_1$ 을, $a\_3$ 은 $b\_2,b\_3$ 을 할 수 있다. 위에서부터 할 수 있는 첫 일을 맡기면 $a\_1$ 에게 $b\_1$, $a\_3$ 에게 $b\_2$ 가 간다. $a\_2$ 는 할 수 있는 $b\_1$ 이 이미 찼고, $b\_3$ 을 할 수 있는 $a\_3$ 은 이미 일이 있어 더 늘릴 수 없어 보인다.

매칭 문서의 증가 경로를 찾으면 늘어난다. $a\_2$ 가 $b\_1$ 을 받고, $b\_1$ 을 내준 $a\_1$ 이 $b\_2$ 를 받고, $b\_2$ 를 내준 $a\_3$ 이 $b\_3$ 을 받는다. 경로 $a\_2,b\_1,a\_1,b\_2,a\_3,b\_3$ 의 간선 다섯 개 가운데 매칭 밖의 셋을 넣고 매칭의 둘을 빼면 세 쌍이 다 맺어진다.

아래 그림의 왼쪽은 처음 매칭(굵은 선)과 증가 경로의 매칭 밖 간선(빨간 점선)이고, 오른쪽은 바꾼 뒤의 매칭이다.

![작업자 세 명과 일 세 개의 이분그래프에서 증가 경로로 매칭을 하나 늘리는 그림](figures/hopcroft-karp-algorithm-augmenting-path.svg)

정점이 수천 개이면 증가 경로 하나를 찾는 데 그래프를 한 번 다 훑고, 매칭이 하나 늘 때마다 이것을 되풀이한다. 처음 매칭을 만든 단계는 길이 $1$ 인 증가 경로, 곧 양 끝이 비어 있는 간선을 겹치지 않게 여러 개 한꺼번에 넣은 것이었다. 이것을 길이 $3,5,\dots$ 에서도 한다. 한 번 훑을 때 가장 짧은 증가 경로들을 서로 겹치지 않게 더 넣을 수 없을 때까지 모아 한꺼번에 바꾼다.

# 정의

## 층 그래프

이분그래프 $G$ 의 정점이 두 쪽 $X$, $Y$ 로 나뉘고 매칭 $M$ 이 있다. $M$ 에 덮이지 않은 정점을 **빈 정점(free vertex)** 이라 한다. $M$ 증가 경로 가운데 가장 짧은 것의 간선 수를 $\ell$ 로 쓴다.

**층 그래프(layered graph)** 는 $X$ 의 빈 정점 전체에서 [그래프 탐색](graph-search.md)의 너비 우선 탐색을 한 결과다. $X$ 에서 $Y$ 로는 $M$ 밖의 간선을, $Y$ 에서 $X$ 로는 $M$ 의 간선을 따라가고, 빈 정점으로부터 걸음 수가 한 층씩 늘어나는 간선만 남긴다. $Y$ 의 빈 정점이 처음 나오는 층에서 멈추고, 그 층의 깊이가 $\ell$ 이다.

직관 절의 처음 매칭에서 층은 $\lbrace a\_2\rbrace$, $\lbrace b\_1\rbrace$, $\lbrace a\_1\rbrace$, $\lbrace b\_2\rbrace$, $\lbrace a\_3\rbrace$, $\lbrace b\_3\rbrace$ 이고 $\ell=5$ 다.

## 단계

**단계(phase)** 는 다음 두 일이다.

- 층 그래프를 만든다.
- 층 그래프에서 길이 $\ell$ 인 $M$ 증가 경로 $P\_1,\dots,P\_k$ 를 서로 정점을 공유하지 않고 더 넣을 수 없을 때까지 모은다. 깊이 우선 탐색으로 경로를 찾고, 막다른 정점은 층 그래프에서 지운다. 그 뒤 $M$ 을 $M\thinspace\triangle\thinspace(P\_1\cup\dots\cup P\_k)$ 로 바꾼다.

**Hopcroft–Karp 알고리즘** 은 증가 경로가 없을 때까지 단계를 되풀이한다. 다음은 그 절차다.

```javascript
function hopcroftKarp(X, adj) {
  // adj.get(x): x 와 이웃한 Y 의 정점들
  const mateX = new Map();
  const mateY = new Map();
  let dist;
  let limit;

  function buildLayers() {
    dist = new Map();
    limit = Infinity;
    const queue = [];
    for (const x of X) {
      if (!mateX.has(x)) {
        dist.set(x, 0);
        queue.push(x);
      }
    }
    for (let head = 0; head < queue.length; head++) {
      const x = queue[head];
      if (dist.get(x) >= limit) continue;
      for (const y of adj.get(x)) {
        const next = mateY.get(y);
        if (next === undefined) {
          limit = Math.min(limit, dist.get(x) + 1);
        } else if (!dist.has(next)) {
          dist.set(next, dist.get(x) + 1);
          queue.push(next);
        }
      }
    }
    return limit !== Infinity;
  }

  function augment(x) {
    for (const y of adj.get(x)) {
      const next = mateY.get(y);
      const ok =
        next === undefined
          ? dist.get(x) + 1 === limit
          : dist.get(next) === dist.get(x) + 1 && augment(next);
      if (ok) {
        mateX.set(x, y);
        mateY.set(y, x);
        return true;
      }
    }
    dist.set(x, Infinity); // 막다른 정점을 지운다
    return false;
  }

  let size = 0;
  while (buildLayers()) {
    for (const x of X) {
      if (!mateX.has(x) && augment(x)) size++;
    }
  }
  return size;
}
```

# 성질

## 단계 하나의 시간

층 그래프는 너비 우선 탐색 한 번이고, 경로 모으기에서 각 간선은 막다른 정점을 지우기 전까지 한 번만 살핀다. 그래서 단계 하나는 $O(m)$ 시간이다.

## 최단 길이의 증가

정리. 한 단계를 마친 매칭 $M'$ 의 가장 짧은 증가 경로는 $\ell$ 보다 길다[^1].

증명의 요지. $P$ 를 $M'$ 증가 경로라 하고 $Q=P\_1\cup\dots\cup P\_k$ 로 둔다. $M\thinspace\triangle\thinspace M'=Q$ 이므로 $M\thinspace\triangle\thinspace(M'\thinspace\triangle\thinspace P)=Q\thinspace\triangle\thinspace P$ 이고, 매칭 $M'\thinspace\triangle\thinspace P$ 는 $M$ 보다 $k+1$ 개 크다. 매칭 문서의 Berge 정리 증명대로 $Q\thinspace\triangle\thinspace P$ 에는 서로 정점을 공유하지 않는 $M$ 증가 경로가 $k+1$ 개 있고, 각각 길이가 $\ell$ 이상이므로 다음이 성립한다.

$$
k\ell+\vert P\vert-2\vert P\cap Q\vert=\vert Q\thinspace\triangle\thinspace P\vert\ge(k+1)\ell
$$

그래서 $\vert P\vert\ge\ell+2\vert P\cap Q\vert$ 다. $P$ 가 $Q$ 의 어느 정점도 지나지 않으면 $P$ 는 $M$ 증가 경로이고, 모은 경로들이 더 넣을 수 없는 모임이므로 길이가 $\ell$ 일 수 없다. $P$ 가 $Q$ 의 정점을 지나면, 그 정점은 $M'$ 에 덮여 있으므로 $P$ 가 그 정점의 $M'$ 간선, 곧 $Q$ 의 간선을 쓰고 $\vert P\vert\ge\ell+2$ 다.

## 단계 수

정리. 단계는 $2\sqrt n$ 번 이하이고, 알고리즘 전체는 $O(m\sqrt n)$ 시간이다[^1].

증명의 요지. $\sqrt n$ 번의 단계가 지나면 가장 짧은 증가 경로의 길이가 $\sqrt n$ 보다 길다. 이때 최대 매칭 $M^\ast$ 와의 크기 차가 $d$ 이면, $M\thinspace\triangle\thinspace M^\ast$ 에 정점을 공유하지 않는 $M$ 증가 경로가 $d$ 개 있고 그 정점 수의 합이 $n$ 이하이므로 $d\sqrt n\lt n$, 곧 $d\lt\sqrt n$ 이다. 단계마다 매칭이 하나 이상 늘므로 남은 단계는 $\sqrt n$ 번보다 적다.

## 단위 용량 흐름

[네트워크 흐름](network-flow.md) 문서처럼 원천에서 $X$ 로, $Y$ 에서 싱크로 용량 $1$ 인 간선을 붙이면, 이 네트워크에서 [Dinic 알고리즘](dinic-algorithm.md)이 하는 일이 단계마다 Hopcroft–Karp 알고리즘과 같다. Even 과 Tarjan 은 같은 논법으로 단위 용량 네트워크의 Dinic 알고리즘이 $O(m\sqrt n)$ 시간임을 보였다[^2].

# 활용

- [병목 할당 문제](bottleneck-assignment-problem.md). 문턱 $t$ 를 이분 탐색하며 문턱 이하의 간선만 남긴 그래프에 완전 매칭이 있는지를 이 알고리즘으로 판정한다.
- 일반 그래프의 최대 매칭. [Micali–Vazirani 알고리즘](micali-vazirani-algorithm.md)은 홀수 순환을 다루며 같은 $O(m\sqrt n)$ 시간을 얻었다[^3].
- 정규 이분그래프의 간선 색칠. 최대 차수가 $\Delta$ 인 정규 이분그래프에서 완전 매칭을 하나씩 빼면 [Vizing 정리](vizing-theorem.md) 문서의 König 간선 색칠 정리대로 $\Delta$ 색 칠하기가 나오고, 매칭마다 이 알고리즘을 쓴다.

[^1]: J. E. Hopcroft, R. M. Karp, "An n⁵ᐟ² algorithm for maximum matchings in bipartite graphs", SIAM Journal on Computing 2 (1973), 225–231.
[^2]: S. Even, R. E. Tarjan, "Network flow and testing graph connectivity", SIAM Journal on Computing 4 (1975), 507–518.
[^3]: S. Micali, V. V. Vazirani, "An O(√|V|·|E|) algorithm for finding maximum matching in general graphs", 21st Annual Symposium on Foundations of Computer Science (1980), 17–27.

# 연관 문서

## 선수지식

- [매칭](matchings.md)

## 더 알아보기

- [Micali–Vazirani 알고리즘](micali-vazirani-algorithm.md)

#graph_theory #algorithms #combinatorics
