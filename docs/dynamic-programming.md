# 동적 계획법

# 개요

**동적 계획법(dynamic programming)** 은 문제를 작은 부분문제로 쪼개고, 각 부분문제의 답을 한 번만 구해 적어 두고 다시 쓰는 방법이다. 계단을 한 번에 한 칸이나 두 칸씩 오를 때 $30$ 칸을 오르는 방법의 수는 $29$ 칸을 오르는 방법의 수와 $28$ 칸을 오르는 방법의 수의 합이다. 이 식을 그대로 재귀 호출로 계산하면 같은 칸의 값을 거듭 다시 구해 호출이 백만 번을 넘는다. 동적 계획법은 $1$ 칸부터 $30$ 칸까지 차례로 방법의 수를 표에 적어 덧셈 서른 번 안쪽으로 답을 낸다.

# 직관

## 부분문제의 중복

[Fibonacci 수](fibonacci-numbers.md)를 정의 그대로 재귀로 계산하면 $F(n-2)$ 를 여러 번 다시 계산한다. 호출 트리는 지수적으로 커지지만, 서로 다른 질문은 $F(0)$ 부터 $F(n)$ 까지 $n+1$ 개뿐이다. 트리처럼 보이던 것이 실은 순환이 없는 방향 그래프였고, 같은 정점을 여러 경로로 여러 번 방문하고 있었을 뿐이다. 답을 적어 두면 정점마다 한 번씩만 계산하게 되어 지수 시간이 선형 시간이 된다.

```mermaid
graph TD
  F5["F(5)"] --> F4["F(4)"]
  F5 --> F3["F(3)"]
  F4 --> F3
  F4 --> F2["F(2)"]
  F3 --> F2
  F3 --> F1["F(1)"]
  F2 --> F1
  F2 --> F0["F(0)"]
```

## 두 가지 조건

동적 계획법이 통하려면 두 가지가 필요하다.

- **최적 부분구조(optimal substructure).** 전체의 최적해가 부분문제의 최적해로 조립된다.
- **중복 부분문제(overlapping subproblems).** 같은 부분문제가 여러 번 등장한다.

둘 중 하나만 있어도 소용이 없다. 중복이 없으면 그냥 분할 정복이고, 최적 부분구조가 없으면 부분의 최적을 모아도 전체의 최적이 되지 않는다. 후자의 대표적 반례가 최장 단순경로다.

두 조각 각각에서 가장 긴 경로를 골라 이어 붙이면 정점이 겹쳐 단순경로가 아니게 될 수 있다. 그래서 [최단경로](shortest-paths.md)에는 동적 계획법이 통하고 최장 단순경로에는 통하지 않는다.

# 정의

## 부분문제 그래프와 Bellman 방정식

문제를 상태의 집합으로 기술하고, 각 상태의 값을 다른 상태의 값으로 표현하는 점화식을 세운다. 다음 꼴의 점화식을 Bellman 방정식(Bellman equation)이라 한다.

$$
\mathrm{val}(s)=\min_{a\in A(s)}\Big[c(s,a)+\mathrm{val}(\delta(s,a))\Big]
$$

$s$ 에서 $\delta(s,a)$ 로 간선을 그으면 부분문제 [그래프](graphs.md)가 된다. 이 그래프가 [방향 비순환 그래프](topological-sort.md)(directed acyclic graph, DAG)이면 값은 유일하게 정해지고, 위상순서의 역순으로 한 번씩 계산하면 된다. 계산 시간은 정점 수와 간선 수의 합이다. 순환이 있으면(예: 일반 그래프의 최단경로) 한 번의 순회로는 끝나지 않고 반복법이나 우선순위 큐가 있어야 한다.

개요의 계단에서는 $n$ 칸을 오르는 방법의 수를 상태 $n$ 의 값으로 두고, $\min$ 대신 합을 쓴 점화식 $\mathrm{val}(n)=\mathrm{val}(n-1)+\mathrm{val}(n-2)$, $\mathrm{val}(1)=1$, $\mathrm{val}(2)=2$ 를 세운다. 상태 $n$ 에서 $n-1$ 과 $n-2$ 로 간선을 그은 그래프는 순환이 없고, 표는 $1,2,3,5,8,\dots$ 로 채워져 $\mathrm{val}(30)=1346269$ 다. 직관 절의 Fibonacci 수도 같은 그래프다.

## 두 가지 구현 방향

- **하향식(top-down).** 재귀를 그대로 쓰되 계산한 값을 표에 적어 둔다. 실제로 필요한 부분문제만 방문한다. 이 기법을 메모이제이션(memoization)이라 한다.
- **상향식(bottom-up).** 위상순서를 직접 정해 반복문으로 표를 채운다. 재귀 호출이 없어 빠르고, 이전 몇 줄만 남기는 식으로 메모리를 줄이기 쉽다.

같은 점화식이라면 두 방식의 결과는 같다. 방문하는 정점 집합과 상수 인자만 다르다.

## 시간과 공간 복잡도

부분문제 하나를 푸는 데 드는 시간이 그 정점의 나가는 간선 수에 비례하므로 전체 시간은 다음과 같다.

$$
T=\Theta(\lvert V\rvert+\lvert E\rvert)=\Theta(\text{상태 수}\times\text{상태당 전이 수})
$$

따라서 설계의 핵심은 상태를 무엇으로 잡느냐다. 상태를 너무 많이 잡으면 시간이 지수적으로 늘고, 너무 적게 잡으면 최적 부분구조가 깨진다.

# 성질

## 의사다항시간

[배낭 문제](knapsack-problem.md)의 표준 점화식은 $O(nW)$ 에 끝난다. 그런데 배낭 문제는 NP(nondeterministic polynomial time)-난해다. $W$ 는 입력의 크기가 아니라 입력에 적힌 수이므로 모순이 아니다. $W$ 를 이진수로 적으면 자릿수는 $\log W$ 이므로 $O(nW)$ 는 입력 길이에 대해 지수적이다. 이런 알고리즘을 의사다항시간(pseudo-polynomial time) 알고리즘이라 한다. 수의 크기가 작을 때만 실용적이고, 큰 경우에는 [근사 알고리즘](approximation-algorithms.md)으로 넘어간다. 배낭 문제에 FPTAS(fully polynomial-time approximation scheme)가 있는 것도 이 표를 값 쪽으로 반올림해 크기를 줄이는 발상이다.

## 해의 복원

값만 계산하면 "얼마나 좋은가" 만 알 뿐 "무엇인가" 는 모른다. 각 상태에서 최적을 준 전이를 함께 기록해 두고 역추적하면 실제 해가 나온다. 부분문제 그래프에서 최적 전이만 남긴 부분 그래프를 따라 시작점에서 끝점까지 걸어가는 일이며, 메모리가 부족하면 값만 계산하고 분할 정복으로 경로를 재구성하는 [Hirschberg 알고리즘](hirschberg-algorithm.md)을 쓴다.

## 탐욕법과의 관계

[탐욕 알고리즘](greedy-algorithms.md)은 각 단계에서 하나의 전이만 보고 결정한다. 이것이 정당하려면 교환 논증(exchange argument)이나 매트로이드(matroid) 구조 같은 추가 성질이 필요하다. 동적 계획법은 모든 전이를 살펴보므로 그런 성질 없이도 옳지만 대가로 상태 전체를 저장한다. 동전이 $4,3,1$ 원인 거스름돈 문제처럼 동적 계획법으로는 풀리지만 탐욕법은 최적해를 놓치는 문제가 있다.

# 활용

## 문자열과 생물정보학

[편집 거리](edit-distance.md), 최장 공통 부분수열(longest common subsequence), 서열 정렬(sequence alignment)이 모두 격자 DAG 위의 최단·최장경로다. 유사도 점수를 바꾸면 같은 틀에서 다른 정렬이 나오고, 지역 정렬은 시작점을 자유롭게 두는 변형이다.

## 확률모형의 추론

[은닉 Markov 모형](hidden-markov-model.md)에서 가장 그럴듯한 상태열을 찾는 Viterbi 알고리즘(Viterbi algorithm), 관측 확률을 구하는 전방 알고리즘(forward algorithm)이 동적 계획법이다. 상태 공간 위의 전이 그래프가 시간 축을 따라 펼쳐지면서 DAG 가 되고, 시간마다 상태 수에 비례하는 표를 채운다.

## 제어와 강화학습

Bellman 방정식은 원래 동적 계획법에서 나온 식이고, 유한 시계 문제는 시간 역순으로 한 번에 풀린다. 무한 시계에서는 부분문제 그래프에 순환이 생기므로 한 번의 순회가 불가능해지고, [Markov 결정 과정](markov-decision-process.md)의 가치반복(value iteration)으로 넘어간다. 상태 공간이 너무 크면 표 대신 함수 근사를 쓰는데, 이때 정확성 보장이 약해진다.

# 연관 문서

## 선수지식

- [위상정렬](topological-sort.md)
- [계산 개관](computation-overview.md)

## 더 알아보기

### 고전 문제

- [최단경로](shortest-paths.md)
- [최장 증가 부분수열](longest-increasing-subsequence.md)
- [편집 거리](edit-distance.md)
- [배낭 문제](knapsack-problem.md)
- [행렬 연쇄 곱셈](matrix-chain-multiplication.md)
- [탐욕 알고리즘](greedy-algorithms.md)
- [구간 스케줄링](interval-scheduling.md)

### 상태 공간의 확장

- [나무폭](treewidth.md)
- [은닉 Markov 모형](hidden-markov-model.md)
- [Felsenstein 가지치기 알고리즘](felsenstein-pruning-algorithm.md)
- [최대 절약법](maximum-parsimony.md)
- [Hamilton–Jacobi–Bellman 방정식](hamilton-jacobi-bellman.md)
- [선형 이차 조절기](linear-quadratic-regulator.md)

#algorithms #computation
