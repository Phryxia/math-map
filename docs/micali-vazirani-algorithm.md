# Micali–Vazirani 알고리즘

# 개요

**Micali–Vazirani 알고리즘(Micali–Vazirani algorithm)** 은 이분그래프가 아닌 그래프에서 최대 [매칭](matchings.md)을 정점 수 $n$, 간선 수 $m$ 에 대해 $O(m\sqrt n)$ 시간에 찾는 알고리즘이다. 편이 나뉘지 않은 사람 수천 명을 둘씩 짝짓는 문제에서 [꽃 알고리즘](blossom-algorithm.md)은 증가 경로를 하나 찾을 때마다 그래프를 다시 훑는다. 이분그래프라면 [Hopcroft–Karp 알고리즘](hopcroft-karp-algorithm.md)처럼 가장 짧은 증가 경로 여러 개를 한 번에 모으면 되지만, 홀수 고리가 있으면 정점마다 빈 정점에서 떨어진 걸음 수의 짝홀이 하나로 정해지지 않아 그 방법이 막힌다.

이 알고리즘은 정점마다 짝수 걸음과 홀수 걸음의 최단 거리를 따로 기록하고, 두 끝이 같은 짝홀로 닿는 간선에서 양쪽으로 동시에 내려가는 탐색으로 가장 짧은 증가 경로를 찾는다.

# 직관

꽃 알고리즘 문서의 그래프를 다시 본다. 정점 $r,a,b,c,d,e$ 와 간선 $ra$, $ab$, $bc$, $cd$, $dr$, $ce$ 가 있고 매칭은 $M=\lbrace ab,cd\rbrace$ 이며 $r$ 과 $e$ 가 비어 있다. 가장 짧은 증가 경로는 $r,d,c,e$ 다.

이분그래프에서처럼 빈 정점 $r$ 과 $e$ 에서 함께 너비 우선 탐색을 한다. 짝수 걸음에서는 매칭 밖의 간선을, 홀수 걸음에서는 매칭의 간선을 따라간다. 첫 걸음에 $r$ 에서 $a$ 와 $d$ 에, $e$ 에서 $c$ 에 닿는다. 둘째 걸음에 매칭 간선 $ab$ 로 $b$ 에 닿고, 매칭 간선 $cd$ 로 $c$ 에서 $d$ 에, $d$ 에서 $c$ 에 닿는다.

$c$ 는 $e$ 에서 한 걸음에도, $r,d,c$ 로 두 걸음에도 닿는다. 이분그래프의 탐색은 이미 방문한 $c$ 를 다시 기록하지 않으므로 둘째 기록을 버린다. 그런데 증가 경로 $r,d,c,e$ 는 바로 이 두 기록을 이은 것이다. $d$ 에는 $r$ 에서 홀수 걸음 $1$ 로, $c$ 에는 $e$ 에서 홀수 걸음 $1$ 로 닿았고, 둘을 잇는 매칭 간선 $cd$ 를 사이에 두면 $1+1+1=3$ 의 경로가 된다.

그래서 정점마다 짝수 걸음의 최단 거리와 홀수 걸음의 최단 거리를 따로 적고, 매칭 간선 $cd$ 처럼 양 끝이 모두 홀수 걸음으로 닿은 간선을 찾는다. 그 간선의 양 끝에서 걸음 수가 줄어드는 쪽으로 동시에 내려가 서로 다른 빈 정점 $r$ 과 $e$ 에 닿으면 증가 경로가 나온다. 아래 그림의 수는 길이 $2$ 이하의 교대 경로로 닿는 걸음 수이고, 빨간 굵은 선이 간선 $cd$ 다.

![정점 여섯 개의 그래프에서 정점마다 빈 정점에서 닿는 걸음 수를 적고 양 끝이 홀수 걸음인 매칭 간선을 빨갛게 그린 그림](figures/micali-vazirani-algorithm-levels.svg)

# 정의

그래프 $G=(V,E)$ 와 매칭 $M$ 을 둔다. 매칭 문서대로 $M$ 밖의 간선과 $M$ 의 간선이 번갈아 나오는 경로를 교대 경로라 하고, $M$ 에 덮이지 않은 정점을 빈 정점이라 한다.

## 짝수 층과 홀수 층

정점 $v$ 의 **짝수 층(evenlevel)** 은 빈 정점에서 출발해 $v$ 에서 끝나는 짝수 길이의 교대 경로 가운데 가장 짧은 것의 길이이고, **홀수 층(oddlevel)** 은 홀수 길이의 것 가운데 가장 짧은 것의 길이다. 그런 경로가 없으면 $\infty$ 로 둔다. 빈 정점의 짝수 층은 $0$ 이다. 둘 가운데 작은 것을 $\mathrm{minlevel}(v)$, 큰 것을 $\mathrm{maxlevel}(v)$ 라 한다.

직관 절의 그래프에서 $c$ 와 $d$ 는 홀수 층이 $1$, 짝수 층이 $2$ 다. $b$ 는 짝수 층 $2$ 와, $c$ 에서 매칭 밖의 간선 $bc$ 로 닿는 홀수 층 $3$ 을 갖는다. 이분그래프에서는 한 정점에 두 층 가운데 하나만 유한하다.

## 다리와 끈기

다음 둘 가운데 하나인 간선 $uv$ 를 **다리(bridge)** 라 한다.

- $uv\notin M$ 이고 $u$, $v$ 의 짝수 층이 모두 유한하다.
- $uv\in M$ 이고 $u$, $v$ 의 홀수 층이 모두 유한하다.

다리 $uv$ 의 **끈기(tenacity)** 는 첫째 경우 $\mathrm{evenlevel}(u)+\mathrm{evenlevel}(v)+1$, 둘째 경우 $\mathrm{oddlevel}(u)+\mathrm{oddlevel}(v)+1$ 이다. 정점의 끈기는 $\mathrm{evenlevel}(v)+\mathrm{oddlevel}(v)$ 다. 직관 절의 $cd$ 는 끈기 $3$ 인 다리이고, $bc$ 는 끈기 $2+2+1=5$ 인 다리다.

## 이중 깊이 우선 탐색

다리 $uv$ 에서 시작하는 **이중 깊이 우선 탐색(double depth-first search, DDFS)** 은 $u$ 와 $v$ 에서 각각 층이 하나씩 줄어드는 간선을 따라 내려가는 두 탐색을 번갈아 진행한다. 늘 더 높은 층에 있는 쪽이 한 걸음 내려가고, 두 탐색은 같은 정점을 나누어 갖지 않는다. 끝나는 꼴은 둘이다.

- 두 탐색이 서로 다른 빈 정점에 닿는다. 두 내려간 경로와 다리를 이으면 길이가 끈기인 증가 경로다.
- 두 탐색이 한 정점 $w$ 아래로 내려갈 수 없다. $w$ 를 **병목(bottleneck)** 이라 하고, 두 탐색이 지난 정점 전체를 밑점 $w$ 의 **꽃잎(petal)** 이라 한다. 꽃잎은 꽃 알고리즘 문서의 꽃이다.

직관 절에서 다리 $cd$ 의 탐색은 $c$ 에서 $e$ 로, $d$ 에서 $r$ 로 내려가 첫째 꼴로 끝난다.

## 알고리즘

**Micali–Vazirani 알고리즘** 은 Hopcroft–Karp 알고리즘과 같은 단계의 되풀이다. 단계마다 가장 짧은 증가 경로를 서로 정점을 공유하지 않고 더 넣을 수 없을 때까지 모아 한꺼번에 바꾼다. 한 단계 안의 탐색은 층 $i=0,1,2,\dots$ 마다 두 일을 한다[^1].

```javascript
function phase(G, M) {
  const level = initLevels(G, M); // 빈 정점의 짝수 층 0, 나머지는 Infinity
  const paths = [];
  for (let i = 0; ; i++) {
    // MIN: minlevel 이 i 인 정점에서 i 가 짝수면 M 밖의 간선, 홀수면 M 의 간선을 훑는다.
    //      처음 닿은 정점에 층 i+1 을 주고, 발견한 다리마다 끈기를 계산해 둔다.
    const verts = verticesWithMinlevel(level, i);
    if (verts.length === 0) break;
    for (const v of verts) scanEdges(G, M, level, v, i);
    // MAX: 끈기가 2i+1 인 다리마다 이중 깊이 우선 탐색을 한다.
    for (const bridge of bridgesWithTenacity(2 * i + 1)) {
      const r = ddfs(G, level, bridge);
      if (r.kind === "path") {
        paths.push(r.path);
        eraseVertices(G, r.path); // 경로의 정점과, 그 때문에 내려갈 곳이 없어진 정점을 지운다
      } else {
        // 꽃잎의 정점 v 마다 maxlevel(v) = 2i+1 - minlevel(v) 를 준다
        assignMaxlevels(level, r.petal, 2 * i + 1);
      }
    }
    if (paths.length > 0) break;
  }
  return paths;
}
```

꽃잎에서 $\mathrm{maxlevel}(v)=t-\mathrm{minlevel}(v)$ 로 둘째 층을 주는 것이 꽃 축약을 대신한다. $t$ 는 다리의 끈기다. 꽃잎의 정점은 다리를 거쳐 반대쪽으로 돌아 내려가는 경로로 다른 짝홀에 닿고, 그 길이가 $t-\mathrm{minlevel}(v)$ 다.

# 성질

## 단계의 수

정리. 한 단계를 마치면 가장 짧은 증가 경로의 길이가 늘어나고, 단계는 $2\sqrt n$ 번 이하다.

증명은 Hopcroft–Karp 알고리즘 문서의 것이 그대로 쓰인다. 그 논증은 매칭 두 개의 대칭차가 정점을 공유하지 않는 경로와 고리로 나뉜다는 사실만 쓰고, 이 사실은 이분그래프가 아니어도 성립한다. $\sqrt n$ 단계 뒤에는 남은 증가 경로마다 정점이 $\sqrt n$ 개보다 많으므로, 최대 매칭과의 크기 차는 $\sqrt n$ 이하이고 단계도 그만큼만 더 돈다.

## 한 단계의 시간

정리(Micali–Vazirani)[^1]. 한 단계는 $O(m)$ 시간에 끝난다. 따라서 알고리즘 전체는 $O(m\sqrt n)$ 시간이다.

MIN 일은 간선마다 상수 번 훑는다. 이중 깊이 우선 탐색은 두 탐색이 번갈아 내려가므로, 탐색에 든 시간이 새로 꽃잎에 들어가거나 경로로 지워지는 정점의 간선 수에 비례한다. 한 번 꽃잎에 들어간 정점은 다음 탐색에서 그 꽃잎의 밑점으로 건너뛰므로 다시 훑지 않는다.

## 정당성

알고리즘이 단계마다 길이가 최소인 증가 경로를 놓치지 않는다는 증명은 1980 년 발표에 요지만 있었다. Vazirani 가 1994 년에 교대 경로와 꽃의 이론을 세워 완전한 증명을 냈다[^2]. 핵심 보조정리는 정점 $v$ 의 maxlevel 이 $v$ 가 꽃잎에 들어가는 다리의 끈기에서 minlevel 을 뺀 값과 같다는 것이고, 그래서 MAX 일이 끈기 순서로 다리를 처리하면 maxlevel 이 정확히 계산된다.

# 활용

- 일반 그래프의 최대 매칭. 편이 나뉘지 않은 짝짓기, 홀수 차수 정점의 짝짓기처럼 꽃 알고리즘을 쓰던 자리에서, 이분그래프의 Hopcroft–Karp 상한과 같은 $O(m\sqrt n)$ 시간에 푼다.
- 근사 매칭. 단계를 $k$ 번에서 멈추면 남은 증가 경로가 모두 길이 $2k+1$ 이상이어서 매칭의 크기가 최대의 $k/(k+1)$ 이상이다. 시간 $O(km)$ 에 근사 매칭을 얻는다.

[^1]: S. Micali, V. V. Vazirani, "An O(√|V|·|E|) algorithm for finding maximum matching in general graphs", 21st Annual Symposium on Foundations of Computer Science (1980), 17–27.
[^2]: V. V. Vazirani, "A theory of alternating paths and blossoms for proving correctness of the O(√V E) general graph maximum matching algorithm", Combinatorica 14 (1994), 71–109.

# 연관 문서

## 선수지식

- [꽃 알고리즘](blossom-algorithm.md)
- [Hopcroft–Karp 알고리즘](hopcroft-karp-algorithm.md)

## 더 알아보기

아직 연결한 문서가 없다.

#graph_theory #algorithms #combinatorics
