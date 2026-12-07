# 짝짓기 힙

# 개요

**짝짓기 힙(pairing heap)** 은 힙 조건을 만족하는 나무 한 그루에 모든 원소를 두고, 최솟값을 꺼낼 때 뿌리의 자식들을 둘씩 짝지어 합치는 우선순위 큐다. [Fibonacci 힙](fibonacci-heaps.md)은 키 감소를 분할상환 상수 시간에 하지만, 마디마다 차수와 표시 비트를 두고 뿌리를 원형 목록으로 이어야 해서 구현이 길다. 짝짓기 힙은 마디마다 키와 포인터 두 개만 두고 모든 연산을 두 나무를 잇는 동작 하나로 처리한다.

# 직관

뿌리 $1$ 아래에 자식 $2,3,4,5,6,7,8$ 이 왼쪽부터 이 순서로 달린 힙에서 최솟값 $1$ 을 꺼낸다. 남은 일곱 그루를 한 그루로 모아야 하고, 두 그루를 모을 때는 뿌리를 비교해 큰 쪽을 작은 쪽의 맨 왼쪽 자식으로 붙인다.

왼쪽부터 차례로 모으면 $2$ 가 $3,4,\dots,8$ 을 차례로 이겨 여섯 번 비교한 뒤 $2$ 아래에 자식 여섯이 달린다. 다음에 $2$ 를 꺼낼 때 다시 이 여섯 그루를 모아야 한다.

짝지어 모으면 먼저 $(2,3),(4,5),(6,7)$ 을 각각 이어 $2,4,6$ 이 뿌리인 세 그루와 홀로 남은 $8$ 을 얻는다. 이 네 그루를 오른쪽부터 하나씩 모으면 $6$ 이 $8$ 을, $4$ 가 $6$ 을, $2$ 가 $4$ 를 이긴다. 비교는 똑같이 여섯 번이고, $2$ 아래에는 자식 $4$ 와 $3$ 둘만 남는다. 다음에 $2$ 를 꺼낼 때는 비교 한 번이면 된다.

아래 그림의 (a) 가 꺼내기 전의 힙, (b) 가 왼쪽부터 모은 결과, (c) 가 짝지어 모은 결과다. (c) 에서 뿌리의 자식 수가 일곱에서 둘로 줄었다.

![뿌리 1 아래 자식 일곱이 달린 힙, 뿌리 2 아래 자식 여섯이 달린 힙, 뿌리 2 아래 자식 4 와 3 이 달리고 4 아래에 6 과 5, 6 아래에 8 과 7 이 달린 힙](figures/pairing-heaps-delete-min.svg)

# 정의

## 구조

짝짓기 힙은 빈 힙이거나, 자식들에 왼쪽부터 순서가 매겨진 뿌리 있는 나무 한 그루로서 모든 마디에서 부모의 키가 자식의 키 이하인 것이다. Fredman, Sedgewick, Sleator, Tarjan 이 1986 년에 제안했다[^1]. 마디마다 맨 왼쪽 자식을 가리키는 포인터와 오른쪽 형제를 가리키는 포인터를 둔다.

예. 직관 절의 (c) 에서 마디 $2$ 의 맨 왼쪽 자식 포인터는 $4$ 를, $4$ 의 오른쪽 형제 포인터는 $3$ 을 가리킨다.

## 잇기

두 짝짓기 힙의 **잇기(link)** 는 두 뿌리를 비교해 키가 큰 뿌리를 작은 뿌리의 맨 왼쪽 자식으로 붙이는 연산이다. 비교 한 번과 포인터 몇 개의 변경으로 끝난다.

예. 뿌리가 $6$ 인 나무 $6[7]$ 과 마디 하나 $8$ 을 이으면 $8$ 이 $6$ 의 맨 왼쪽 자식이 되어 $6[8,7]$ 이 된다. 여기서 $x[a,b]$ 는 뿌리 $x$ 아래에 자식 $a,b$ 가 왼쪽부터 달린 나무다.

## 연산

- 최솟값 보기. 뿌리의 키를 돌려준다.
- 합치기. 두 힙을 잇는다.
- 삽입. 마디 하나로 된 힙을 만들어 합친다.
- 키 감소. 마디 $x$ 의 키를 줄이고, $x$ 가 뿌리가 아니면 $x$ 를 뿌리로 하는 부분트리를 부모에게서 떼어 남은 힙과 잇는다.
- 최솟값 삭제. 뿌리를 지우고 그 자식들을 아래의 두 단계로 모은다.

최솟값 삭제의 두 단계는 다음과 같다. 첫 단계는 자식들을 왼쪽부터 둘씩 짝지어 잇는다. 자식 수가 홀수면 마지막 하나는 그대로 둔다. 둘째 단계는 첫 단계에서 나온 나무들을 오른쪽 끝부터 하나씩 앞의 결과와 잇는다.

```typescript
interface PNode {
  key: number;
  child: PNode | null; // 맨 왼쪽 자식
  sibling: PNode | null; // 오른쪽 형제
}

function link(a: PNode, b: PNode): PNode {
  if (b.key < a.key) [a, b] = [b, a];
  b.sibling = a.child;
  a.child = b;
  return a;
}

function deleteMin(root: PNode): PNode | null {
  const firstPass: PNode[] = [];
  let c = root.child;
  while (c !== null) {
    const a = c;
    const b = c.sibling;
    c = b === null ? null : b.sibling;
    a.sibling = null;
    if (b === null) firstPass.push(a);
    else {
      b.sibling = null;
      firstPass.push(link(a, b));
    }
  }
  let result: PNode | null = null;
  for (let i = firstPass.length - 1; i >= 0; i--) {
    result = result === null ? firstPass[i] : link(firstPass[i], result);
  }
  return result;
}
```

예. 직관 절의 (a) 에서 첫 단계는 $2[3],4[5],6[7],8$ 을 내고, 둘째 단계는 $6[8,7]$, $4[6[8,7],5]$, $2[4[6[8,7],5],3]$ 을 차례로 만든다. 마지막 나무가 (c) 다.

# 성질

## 분할상환 시간

정리. 짝짓기 힙에서 최솟값 삭제의 [분할상환](amortized-analysis.md) 시간은 $O(\log n)$ 이고 삽입의 분할상환 시간은 $O(1)$ 이다[^1][^2].

증명의 요지. 각 마디 $x$ 를 맨 왼쪽 자식과 오른쪽 형제를 두 자식으로 보는 이진 트리로 바꾸고, 그 이진 트리에서 $x$ 아래의 마디 수를 $s(x)$ 라 한다. 퍼텐셜(potential)을 다음과 같이 둔다.

$$
\Phi=\sum_{x}\log_2 s(x)
$$

[Splay 트리](splay-trees.md)의 분석과 같은 퍼텐셜이다. 첫 단계에서 짝 하나를 이을 때마다 퍼텐셜의 변화를 이웃한 짝의 부분트리 크기의 로그 차로 묶으면, 그 합이 망원합이 되어 $2\log_2 n$ 에 상수를 더한 값 이하가 된다. 그래서 자식 $k$ 개를 모으는 실제 비용 $k$ 가 퍼텐셜 감소로 갚아지고 $O(\log n)$ 이 남는다. 원 논문은 모든 연산을 $O(\log n)$ 으로 분석했고, Iacono 가 다른 퍼텐셜로 삽입을 $O(1)$ 로 낮췄다[^2].

## 키 감소의 시간

Fredman, Sedgewick, Sleator, Tarjan 은 키 감소가 Fibonacci 힙처럼 분할상환 $O(1)$ 일 것이라 추측했다[^1]. Fredman 은 짝짓기 힙을 포함하는 자기조정 힙의 모형에서 키 감소의 분할상환 시간이 $\Omega(\log\log n)$ 이어야 하는 연산열을 만들어 이 추측을 반증했다[^3].

상한으로는 Pettie 가 키 감소, 삽입, 합치기를 분할상환 $O(4^{\sqrt{\log\log n}})$ 에, 최솟값 삭제를 $O(\log n)$ 에 하는 것을 증명했다[^4]. 이 상한은 $\log\log n$ 보다 빠르게 자라고 $\log^\varepsilon n$ 보다 느리게 자란다.

| 연산        | 이진 힙     | Fibonacci 힙(분할상환) | 짝짓기 힙(분할상환)                                |
| ----------- | ----------- | ---------------------- | -------------------------------------------------- |
| 삽입        | $O(\log n)$ | $O(1)$                 | $O(1)$                                             |
| 최솟값 보기 | $O(1)$      | $O(1)$                 | $O(1)$                                             |
| 최솟값 삭제 | $O(\log n)$ | $O(\log n)$            | $O(\log n)$                                        |
| 키 감소     | $O(\log n)$ | $O(1)$                 | $\Omega(\log\log n)$, $O(4^{\sqrt{\log\log n}})$ |
| 합치기      | $O(n)$      | $O(1)$                 | $O(4^{\sqrt{\log\log n}})$                         |

# 활용

[최단경로](shortest-paths.md)의 Dijkstra 알고리즘과 [최소 신장트리](minimum-spanning-tree.md)의 Prim 알고리즘에서 우선순위 큐로 쓴다. 키 감소가 $\lvert E\rvert$ 번, 최솟값 삭제가 $\lvert V\rvert$ 번 일어나므로 전체 시간은 다음과 같다.

$$
O\bigl(\lvert E\rvert\cdot 4^{\sqrt{\log\log\lvert V\rvert}}+\lvert V\rvert\log\lvert V\rvert\bigr)
$$

이 상한은 Fibonacci 힙의 $O(\lvert E\rvert+\lvert V\rvert\log\lvert V\rvert)$ 보다 크지만, Stasko 와 Vitter 의 실험에서 짝짓기 힙은 Fibonacci 힙보다 빨랐다[^5].

[^1]: M. L. Fredman, R. Sedgewick, D. D. Sleator, R. E. Tarjan, "The pairing heap: a new form of self-adjusting heap", Algorithmica 1 (1986), 111–129.
[^2]: J. Iacono, "Improved upper bounds for pairing heaps", Algorithm Theory – SWAT 2000, Lecture Notes in Computer Science 1851, Springer (2000), 32–45.
[^3]: M. L. Fredman, "On the efficiency of pairing heaps and related data structures", Journal of the ACM 46 (1999), 473–501.
[^4]: S. Pettie, "Towards a final analysis of pairing heaps", 46th Annual IEEE Symposium on Foundations of Computer Science (2005), 174–183.
[^5]: J. T. Stasko, J. S. Vitter, "Pairing heaps: experiments and analysis", Communications of the ACM 30 (1987), 234–249.

# 연관 문서

## 선수지식

- [Fibonacci 힙](fibonacci-heaps.md)

## 더 알아보기

- [순위 짝짓기 힙](rank-pairing-heaps.md)

#data_structures #algorithms #graph_theory
