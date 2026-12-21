# Heavy-light 분해

# 개요

**Heavy-light 분해(heavy-light decomposition)** 는 뿌리 있는 트리의 간선을 heavy 와 light 로 나눠 트리를 경로 여러 개로 쪼개는 방법이다.[^1] 정점마다 값이 있는 트리에서 두 정점 사이 경로 위 값의 최댓값을 묻고, 그 사이에 값이 바뀌는 문제를 생각한다. 경로를 정점 하나씩 따라가면 질의 하나에 $O(n)$ 이 든다. Heavy-light 분해는 어떤 경로도 쪼갠 경로 $O(\log n)$ 개를 지나게 만들고, 쪼갠 경로마다 [세그먼트 트리](segment-trees.md)의 연속 구간을 주어 질의 하나를 $O(\log^2 n)$ 에 답한다.

# 직관

정점 $1$ 이 뿌리이고, $1$ 의 자식이 $2,3$, $2$ 의 자식이 $4,5$, $4$ 의 자식이 $6$ 인 트리를 본다. 정점 $v$ 를 뿌리로 하는 부분트리의 정점 수를 $s(v)$ 라 하면 다음과 같다.

| 정점 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| 부분트리 크기 | 6 | 4 | 1 | 2 | 1 | 1 |

정점마다 부분트리가 큰 쪽 자식으로 가는 간선을 굵게 칠하면 $1\text{–}2$, $2\text{–}4$, $4\text{–}6$ 이 칠해지고, 트리는 경로 $1,2,4,6$ 과 정점 하나뿐인 경로 $3$, $5$ 로 나뉜다. 정점 $5$ 에서 $3$ 으로 가는 경로 $5,2,1,3$ 은 세 경로의 조각 $\lbrace 5\rbrace$, $\lbrace 2,1\rbrace$, $\lbrace 3\rbrace$ 으로 나뉜다.

칠하지 않은 간선으로 내려가면 부분트리 크기가 절반 이하로 줄어든다. $1$ 에서 $3$ 으로 내려가면 $6$ 이 $1$ 이 되고, $2$ 에서 $5$ 로 내려가면 $4$ 가 $1$ 이 된다. 크기는 $n$ 에서 시작해 $1$ 아래로 내려가지 않으므로, 어떤 경로든 칠하지 않은 간선을 많아야 $\log\_2 n$ 번 지나고 경로 조각도 그만큼만 생긴다.

# 정의

## Heavy 간선과 light 간선

뿌리 있는 트리에서 정점 $v$ 의 부분트리 정점 수를 $s(v)$ 라 한다. $v$ 에서 자식 $c$ 로 가는 간선은 $s(c)\ge s(v)/2$ 이면 **heavy 간선(heavy edge)**, 아니면 **light 간선(light edge)** 이다.[^1]

정점마다 heavy 자식은 많아야 하나다. 두 자식 $c\_1,c\_2$ 가 모두 $s(c\_i)\ge s(v)/2$ 이면 다음이 되어 모순이다.

$$
s(v)\ge 1+s(c\_1)+s(c\_2)\ge 1+s(v)
$$

직관 절의 트리에서 $s(2)=4\ge 6/2$, $s(4)=2\ge 4/2$, $s(6)=1\ge 2/2$ 이므로 $1\text{–}2$, $2\text{–}4$, $4\text{–}6$ 이 heavy 간선이고, $s(3)=1\lt 3$, $s(5)=1\lt 2$ 이므로 $1\text{–}3$, $2\text{–}5$ 는 light 간선이다.

heavy 자식을 부분트리가 가장 큰 자식으로 정하는 판도 많이 쓴다. 이때 heavy 가 아닌 자식 $c$ 는 heavy 자식보다 크지 않고 둘의 크기 합이 $s(v)-1$ 이하이므로 $s(c)\lt s(v)/2$ 이고, 아래 성질은 그대로 성립한다.

## Heavy 경로

heavy 간선만으로 이어진 극대 경로를 **heavy 경로(heavy path)** 라 한다. 정점마다 heavy 자식이 많아야 하나이므로 heavy 간선은 서로 겹치지 않는 경로들을 이루고, 모든 정점은 heavy 경로 정확히 하나에 든다. 경로에서 뿌리에 가장 가까운 정점을 그 경로의 머리라 하고 $\mathrm{head}(v)$ 로 쓴다. 직관 절의 트리에서 $\mathrm{head}(6)=1$, $\mathrm{head}(5)=5$ 다.

## 번호 매기기

깊이 우선 탐색에서 각 정점의 heavy 자식을 다른 자식보다 먼저 방문하며 방문 순서대로 번호 $\mathrm{pos}(v)$ 를 매긴다.[^1] heavy 자식은 부모 바로 다음 번호를 받으므로 heavy 경로 하나가 연속된 번호의 구간을 차지한다. 직관 절의 트리에서 $1,2,4,6,5,3$ 의 순서로 번호 $0$ 부터 $5$ 까지 받고, heavy 경로 $1,2,4,6$ 이 구간 $\lbrack 0,3\rbrack$ 을 차지한다.

```javascript
function decompose(v, h) {
  head[v] = h
  pos[v] = nextPos++
  if (heavy[v] !== -1) decompose(heavy[v], h)
  for (const c of children[v]) {
    if (c !== heavy[v]) decompose(c, c)
  }
}
```

# 성질

## Light 간선의 개수

뿌리에서 어떤 정점으로 내려가는 경로도 light 간선을 많아야 $\log\_2 n$ 개 지난다.[^1] light 간선 $v\to c$ 에서 $s(c)\lt s(v)/2$ 이므로 light 간선을 지날 때마다 부분트리 크기가 절반 아래로 준다. 크기는 $n$ 에서 시작해 $1$ 이상을 유지하므로 절반으로 줄이는 일이 $\log\_2 n$ 번을 넘지 못한다.

뿌리의 heavy 경로가 아닌 heavy 경로는 머리에서 위로 light 간선 하나로 이어진다. 따라서 뿌리에서 내려가는 경로가 heavy 경로를 갈아타는 횟수도 $\log\_2 n$ 이하다.[^1]

## 경로 질의

두 정점 $a,b$ 사이 경로의 값을 묻는다. 두 정점의 머리가 다르면 머리가 더 깊은 쪽을 고르고, 그 정점에서 머리까지의 구간 $\lbrack\mathrm{pos}(\mathrm{head}(a)),\mathrm{pos}(a)\rbrack$ 을 세그먼트 트리에 묻고, 머리의 부모로 올라간다. 두 정점이 같은 heavy 경로에 오면 둘 사이 구간을 묻고 끝낸다.[^1]

```javascript
function queryPath(a, b) {
  let result = -Infinity
  while (head[a] !== head[b]) {
    if (depth[head[a]] < depth[head[b]]) [a, b] = [b, a]
    result = Math.max(result, segmentTree.max(pos[head[a]], pos[a]))
    a = parent[head[a]]
  }
  if (depth[a] > depth[b]) [a, b] = [b, a]
  return Math.max(result, segmentTree.max(pos[a], pos[b]))
}
```

반복이 끝날 때 남은 두 정점 가운데 얕은 쪽이 $a$ 와 $b$ 의 최소 공통 조상(lowest common ancestor)이다. 직관 절의 트리에서 $a=5$, $b=3$ 이면 $5$ 의 구간 $\lbrack 4,4\rbrack$ 을 묻고 $2$ 로 올라가고, $3$ 의 구간 $\lbrack 5,5\rbrack$ 을 묻고 $1$ 로 올라간 뒤, 같은 경로의 구간 $\lbrack 0,1\rbrack$ 을 묻는다.

## 시간

한 정점에서 최소 공통 조상까지 올라가며 지나는 heavy 경로는 $O(\log n)$ 개이고, 경로마다 세그먼트 트리 질의가 $O(\log n)$ 이므로 질의 하나가 $O(\log^2 n)$ 이다.[^1] 정점 값 하나를 바꾸는 것은 $\mathrm{pos}(v)$ 자리 하나를 고치는 것이라 $O(\log n)$ 이다.

최댓값 질의에서는 heavy 경로마다 머리에서부터의 앞부분 최댓값을 따로 저장해 시간을 $O(\log n)$ 으로 줄일 수 있다.[^1] 반복 안에서 묻는 구간은 모두 머리에서 시작하는 앞부분이고, 앞부분이 아닌 구간은 마지막 하나뿐이기 때문이다.

# 활용

- 트리 경로 위 값의 합, 최댓값 질의와 경로 위 정점을 한꺼번에 다시 칠하는 갱신에 쓴다.[^1]
- 트리 모양이 고정일 때만 쓸 수 있다. 간선이 끊기고 이어지면 부분트리 크기가 바뀌어 분해를 다시 해야 하므로, [Link-cut tree](link-cut-trees.md)가 같은 light 간선 논법을 잠재함수로 옮겨 동적 숲에서 경로 질의를 한다.

[^1]: "Heavy-light decomposition", cp-algorithms, https://cp-algorithms.com/graph/hld.html

# 연관 문서

## 선수지식

- [세그먼트 트리](segment-trees.md)

## 더 알아보기

- [Link-cut tree](link-cut-trees.md)

#data_structures #algorithms #graph_theory
