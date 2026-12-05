# 무작위 이진 탐색 트리

# 개요

**무작위 이진 탐색 트리(random binary search tree)** 는 키 $1,2,\dots,n$ 을 고르게 섞은 순서로 빈 이진 탐색 트리에 넣어 만든 트리다. 키 하나를 찾는 데 드는 비교 횟수는 평균 $2\ln n$ 정도이지만, 가장 깊은 키를 찾는 비교 횟수는 그보다 훨씬 클 수 있다. 가장 깊은 마디의 깊이, 곧 트리의 높이가 $n$ 에 대해 얼마나 자라는지를 묻는다.

마디마다 그 마디가 맡은 키 구간의 길이를 기록하면 깊이를 따라 내려가는 길이의 로그가 [분지 무작위 걷기](branching-random-walk.md)가 되고, 높이는 그 걷기의 가장 왼쪽 개체의 속도로 계산된다.

# 직관

키를 넣는 순서가 고르게 섞였으므로 뿌리는 $1$ 부터 $n$ 가운데 고르게 뽑힌 키다. 뿌리가 $k$ 이면 왼쪽 부분 트리에 $k-1$ 개, 오른쪽에 $n-k$ 개가 가고, 두 부분 트리는 각자 다시 무작위 이진 탐색 트리다. 그래서 뿌리가 나누는 비율은 $[0,1]$ 의 균등분포를 따르는 $U$ 로 어림할 수 있다.

깊이 $d$ 의 마디가 맡은 키의 수는 대략 $n U_1U_2\cdots U_d$ 이다. 여기서 $U_i$ 는 뿌리에서 그 마디까지 내려가며 만난 비율이다. 이 수가 $1$ 이상이어야 그 자리에 마디가 있다. 로그를 취하면 조건은 다음과 같다.

$$\sum_{i=1}^d(-\ln U_i)\le\ln n$$

마디마다 두 자식이 있고, 왼쪽 자식에는 $-\ln U$, 오른쪽 자식에는 $-\ln(1-U)$ 가 더해진다. 이것은 개체가 늘 둘로 갈라지고 두 자식이 $-\ln U$ 와 $-\ln(1-U)$ 만큼 옮겨 가는 분지 무작위 걷기다. 높이는 $d$ 세대의 가장 왼쪽 개체의 위치가 $\ln n$ 이하인 가장 큰 $d$ 다.

키 하나의 깊이는 가계 하나를 따라간 것이다. $-\ln U$ 의 평균이 $1$ 이므로 한 가계는 대략 $\ln n$ 세대에서 $\ln n$ 에 닿는다. 높이는 모든 가계 가운데 가장 느리게 오르는 가계가 정하므로 $\ln n$ 보다 몇 배 크다.

# 정의

$\pi$ 가 $\lbrace 1,\dots,n\rbrace$ 의 고르게 뽑은 순열일 때, $\pi(1),\pi(2),\dots,\pi(n)$ 을 차례로 [균형 이진 탐색 트리](balanced-binary-search-trees.md) 문서의 이진 탐색 트리 삽입으로 넣어 만든 트리를 $T_n$ 이라 한다. 이 트리를 **무작위 이진 탐색 트리** 라 한다. [트립](treaps.md)의 모양은 $T_n$ 과 분포가 같다.

$T_n$ 에서 마디의 깊이는 뿌리에서 그 마디까지의 간선 수이고, 깊이의 최댓값을 **높이(height)** $H_n$ 이라 한다.

예를 들어 키 $3,1,4,5,2$ 를 이 순서로 넣으면 뿌리 $3$ 아래 왼쪽에 $1$, 오른쪽에 $4$ 가 붙고, $5$ 는 $4$ 의 오른쪽에, $2$ 는 $1$ 의 오른쪽에 붙는다. 높이는 $2$ 다.

# 성질

## 평균 깊이

키 $j$ 의 깊이를 $D_j$ 라 하면 트립 문서의 조상 확률 $1/(\vert i-j\vert+1)$ 을 $i\ne j$ 에 대해 더해 다음을 얻는다.

$$\mathbb E\lbrack D_j\rbrack=h_j+h_{n-j+1}-2$$

여기서 $h_k$ 는 [조화급수](harmonic-series.md)의 처음 $k$ 항을 더한 조화수다. $j$ 가 가운데 있으면 이 값은 $2\ln n+O(1)$ 이다.

## 높이

정리(Devroye)[^1]. 다음이 확률수렴으로 성립한다.

$$\frac{H_n}{\ln n}\to c,\qquad c\approx 4.311$$

$c$ 는 방정식 $c\ln(2e/c)=1$ 의 해 가운데 $2$ 보다 큰 것이다.

증명의 요지. 직관 절의 분지 무작위 걷기에서 두 자식의 위치로 만든 함수는 다음과 같다.

$$\mathbb E\lbrack U^\theta+(1-U)^\theta\rbrack=\frac{2}{1+\theta}$$

분지 무작위 걷기 문서의 속도 정리를 위치의 부호를 바꾸어 적용하면 $d$ 세대의 가장 왼쪽 개체의 위치는 $\gamma d$ 에 가깝고, $\gamma$ 는 다음 값이다.

$$\gamma=\sup_{\theta\gt 0}\frac{\ln(1+\theta)-\ln 2}{\theta}$$

최대가 되는 $\theta$ 에서 미분이 $0$ 이라는 조건은 $\gamma=1/(1+\theta)$ 이고 $\theta/(1+\theta)=\ln((1+\theta)/2)$ 다. $c=1+\theta$ 로 두면 $1-1/c=\ln(c/2)$, 곧 $c\ln(2e/c)=1$ 이다. 가장 왼쪽 개체가 $\ln n$ 에 닿는 세대가 $\ln n/\gamma=c\ln n$ 이므로 높이가 $c\ln n$ 이다. 연속 근사 $nU_1\cdots U_d$ 와 실제 정수 분할의 차이는 상계와 하계 양쪽에서 따로 처리한다.

## 정밀한 어림

정리(Reed)[^2]. $\beta=\frac{3}{2\ln(c/2)}\approx 1.953$ 으로 두면 다음이 성립하고, $H_n$ 의 분산은 $n$ 에 상관없이 유계다.

$$\mathbb E\lbrack H_n\rbrack=c\ln n-\beta\ln\ln n+O(1)$$

$\ln\ln n$ 항은 분지 무작위 걷기에서 가장 앞선 개체가 속도보다 로그만큼 뒤처지는 경계 보정에서 나온다.

## 채움 수준

깊이 $d$ 까지의 마디가 모두 있는 가장 큰 $d$ 를 **채움 수준(saturation level)** 이라 한다. 채움 수준은 $c'\ln n$ 에 가깝고, $c'\approx 0.373$ 은 같은 방정식 $c\ln(2e/c)=1$ 의 다른 해다[^1]. 가장 빨리 $\ln n$ 에 닿는 가계가 이것을 정한다.

# 활용

- 무작위 quicksort 의 재귀 깊이. 트립 문서의 대응으로 quicksort 의 재귀 트리는 $T_n$ 과 분포가 같다. 재귀 깊이는 $H_n$ 이므로 호출 스택의 깊이가 $c\ln n$ 규모다.
- 균형 트리와의 비교. 균형 이진 탐색 트리의 높이는 $\log_2 n\approx 1.443\ln n$ 규모이고, 무작위 순서로 넣은 균형을 잡지 않는 트리의 최악 탐색은 그 약 $3$ 배다.
- 무작위 분할로 만드는 다른 트리. $m$ 갈래 탐색 트리, 무작위 재귀 트리, [k-d 트리](k-d-trees.md)의 높이도 마디의 분할 비율을 이동으로 한 분지 무작위 걷기로 같은 꼴의 상수를 얻는다[^3].

[^1]: L. Devroye, *A note on the height of binary search trees*, J. ACM **33** (1986), 489–498.

[^2]: B. Reed, *The height of a random binary search tree*, J. ACM **50** (2003), 306–332.

[^3]: L. Devroye, *Branching processes and their applications in the analysis of tree structures and tree algorithms*, in Probabilistic Methods for Algorithmic Discrete Mathematics, Springer (1998), 249–314.

# 연관 문서

## 선수지식

- [트립](treaps.md)
- [분지 무작위 걷기](branching-random-walk.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #data_structures #algorithms
