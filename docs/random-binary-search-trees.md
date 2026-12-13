# 무작위 이진 탐색 트리

# 개요

**무작위 이진 탐색 트리(random binary search tree)** 는 키 $1,2,\dots,n$ 을 고르게 섞은 순서로 빈 이진 탐색 트리에 넣어 만든 트리다. 키 하나를 찾는 데 드는 비교 횟수는 평균 $2\ln n$ 정도이지만, 가장 깊은 키를 찾는 비교 횟수는 그보다 훨씬 클 수 있다. 가장 깊은 마디의 깊이, 곧 트리의 높이가 $n$ 에 대해 얼마나 자라는지를 묻는다.

마디마다 그 마디가 맡은 키 구간의 길이를 기록하면 깊이를 따라 내려가는 길이의 로그가 [분지 무작위 걷기](branching-random-walk.md)가 되고, 높이는 그 걷기의 가장 왼쪽 개체의 속도로 계산된다.

# 직관

키를 넣는 순서가 고르게 섞였으므로 뿌리는 $1$ 부터 $n$ 가운데 고르게 뽑힌 키다. 뿌리가 $k$ 이면 왼쪽 부분 트리에 $k-1$ 개, 오른쪽에 $n-k$ 개가 가고, 두 부분 트리는 각자 다시 무작위 이진 탐색 트리다. 그래서 뿌리가 나누는 비율은 $[0,1]$ 의 균등분포를 따르는 $U$ 로 어림할 수 있다.

깊이 $d$ 의 마디가 맡은 키의 수는 대략 $n U_1U_2\cdots U_d$ 이다. 여기서 $U_i$ 는 뿌리에서 그 마디까지 내려가며 만난 비율이다. 이 수가 $1$ 이상이어야 그 자리에 마디가 있다. 로그를 취하면 $\ln n+\sum_i\ln U_i\ge 0$ 이고, $\ln U_i\lt 0$ 이므로 부호를 바꿔 옮기면 조건은 다음과 같다.

$$
\begin{aligned}
\sum_{i=1}^d(-\ln U_i)\le\ln n
\end{aligned}
$$

마디마다 두 자식이 있고, 왼쪽 자식에는 $-\ln U$, 오른쪽 자식에는 $-\ln(1-U)$ 가 더해진다. 이것은 개체가 늘 둘로 갈라지고 두 자식이 $-\ln U$ 와 $-\ln(1-U)$ 만큼 옮겨 가는 분지 무작위 걷기다. 높이는 $d$ 세대의 가장 왼쪽 개체의 위치가 $\ln n$ 이하인 가장 큰 $d$ 다.

키 하나의 깊이는 가계 하나를 따라간 것이다. $-\ln U$ 의 평균은 $\int_0^1(-\ln u)\thinspace du=1$ 이므로 한 가계는 대략 $\ln n$ 세대에서 $\ln n$ 에 닿는다. 높이는 모든 가계 가운데 가장 느리게 오르는 가계가 정한다. $d$ 세대에는 가계가 $2^d$ 개 있어서, 그 가운데 평균보다 훨씬 느린 가계가 나올 기회가 많다. 그래서 높이는 $\ln n$ 보다 몇 배 크다.

# 정의

$\pi$ 가 $\lbrace 1,\dots,n\rbrace$ 의 고르게 뽑은 순열일 때, $\pi(1),\pi(2),\dots,\pi(n)$ 을 차례로 [균형 이진 탐색 트리](balanced-binary-search-trees.md) 문서의 이진 탐색 트리 삽입으로 넣어 만든 트리를 $T_n$ 이라 한다. 이 트리를 **무작위 이진 탐색 트리** 라 한다. [트립](treaps.md)의 모양은 $T_n$ 과 분포가 같다.

$T_n$ 에서 마디의 깊이는 뿌리에서 그 마디까지의 간선 수이고, 깊이의 최댓값을 **높이(height)** $H_n$ 이라 한다.

예를 들어 키 $3,1,4,5,2$ 를 이 순서로 넣으면 뿌리 $3$ 아래 왼쪽에 $1$, 오른쪽에 $4$ 가 붙고, $5$ 는 $4$ 의 오른쪽에, $2$ 는 $1$ 의 오른쪽에 붙는다. 높이는 $2$ 다.

# 성질

## 평균 깊이

키 $j$ 의 깊이를 $D_j$ 라 하자. $D_j$ 는 $j$ 의 조상의 수이므로, 키 $i$ 가 $j$ 의 조상이면 $1$ 인 지시변수를 $i\ne j$ 에 대해 더한 값이다. 트립 문서에 따르면 $i$ 가 $j$ 의 조상인 것은 $i$ 와 $j$ 사이의 키 $\vert i-j\vert+1$ 개 가운데 $i$ 가 가장 먼저 들어간 것과 같고, 그 확률은 $1/(\vert i-j\vert+1)$ 이다. $i\lt j$ 쪽과 $i\gt j$ 쪽을 따로 더한다.

$$
\begin{aligned}
\mathbb E\lbrack D_j\rbrack
&=\sum_{k=2}^{j}\frac1k+\sum_{k=2}^{n-j+1}\frac1k\cr
&=h_j+h_{n-j+1}-2
\end{aligned}
$$

여기서 $h_k$ 는 [조화급수](harmonic-series.md)의 처음 $k$ 항을 더한 조화수다. 각 합에 $k=1$ 항이 빠져 있어서 $1$ 씩, 모두 $2$ 를 뺀다. $n=5$, $j=3$ 이면 $2h_3-2=2\cdot 11/6-2=5/3$ 이다. $j$ 가 가운데 있으면 두 조화수가 각각 $\ln(n/2)+O(1)$ 이므로 이 값은 $2\ln n+O(1)$ 이다.

## 높이

정리(Devroye)[^1]. 다음이 확률수렴으로 성립한다.

$$
\begin{aligned}
\frac{H_n}{\ln n}\to c\approx 4.311
\end{aligned}
$$

$c$ 는 방정식 $c\ln(2e/c)=1$ 의 해 가운데 $2$ 보다 큰 것이다.

증명의 요지. 직관 절의 분지 무작위 걷기에서 자식이 $x$ 만큼 옮겨 가면 $e^{-\theta x}$ 를 매기고 두 자식에 대해 더한 평균을 쓴다. 왼쪽 자식은 $x=-\ln U$ 라 $e^{-\theta x}=U^\theta$ 이고 오른쪽은 $(1-U)^\theta$ 다. $U$ 와 $1-U$ 는 분포가 같으므로 다음과 같다.

$$
\begin{aligned}
\mathbb E\lbrack U^\theta+(1-U)^\theta\rbrack
&=2\int_0^1u^\theta\thinspace du\cr
&=\frac{2}{1+\theta}
\end{aligned}
$$

분지 무작위 걷기 문서의 속도 정리를 위치의 부호를 바꾸어 적용하면 $d$ 세대의 가장 왼쪽 개체의 위치는 $\gamma d$ 에 가깝고, $\gamma$ 는 위 평균의 로그에 부호를 바꾸고 $\theta$ 로 나눈 값의 상한이다.

$$
\begin{aligned}
\gamma
&=\sup_{\theta\gt 0}\frac{-\ln\bigl(2/(1+\theta)\bigr)}{\theta}\cr
&=\sup_{\theta\gt 0}\frac{\ln(1+\theta)-\ln 2}{\theta}
\end{aligned}
$$

분자는 $\theta\lt 1$ 에서 음수이고 $\theta$ 가 커지면 로그로만 자라므로, 이 비는 중간의 한 $\theta$ 에서 최대가 된다. 그 $\theta$ 에서 미분이 $0$ 이라는 조건을 정리하면 다음 두 식이다.

$$
\begin{aligned}
\gamma&=\frac{1}{1+\theta}\cr
\frac{\theta}{1+\theta}&=\ln\frac{1+\theta}{2}
\end{aligned}
$$

$c=1+\theta$ 로 두면 둘째 식은 $1-1/c=\ln(c/2)$ 다. 양변에 $c$ 를 곱하면 $c-1=c\ln(c/2)$, 곧 $c(1-\ln(c/2))=1$ 이고, $1=\ln e$ 이므로 $c\ln(2e/c)=1$ 이다. 수치로 풀면 $c\approx 4.311$ 이고 $\gamma=1/c\approx 0.232$ 다. 가장 왼쪽 개체가 $\ln n$ 에 닿는 세대가 $\ln n/\gamma=c\ln n$ 이므로 높이가 $c\ln n$ 이다. 연속 근사 $nU_1\cdots U_d$ 와 실제 정수 분할의 차이는 상계와 하계 양쪽에서 따로 처리한다.

## 정밀한 어림

정리(Reed)[^2]. $\beta=\frac{3}{2\ln(c/2)}\approx 1.953$ 으로 두면 다음이 성립하고, $H_n$ 의 분산은 $n$ 에 상관없이 유계다.

$$
\begin{aligned}
\mathbb E\lbrack H_n\rbrack=c\ln n-\beta\ln\ln n+O(1)
\end{aligned}
$$

$\ln\ln n$ 항은 분지 무작위 걷기에서 가장 앞선 개체가 속도보다 로그만큼 뒤처지는 경계 보정에서 나온다.

## 채움 수준

깊이 $d$ 까지의 마디가 모두 있는 가장 큰 $d$ 를 **채움 수준(saturation level)** 이라 한다. 채움 수준은 $c'\ln n$ 에 가깝고, $c'\approx 0.373$ 은 같은 방정식 $c\ln(2e/c)=1$ 의 다른 해다[^1]. 가장 빨리 $\ln n$ 에 닿는 가계가 이것을 정한다. 깊이 $d$ 의 자리가 모두 차려면 $2^d$ 개 가계가 모두 $d$ 세대에서 아직 $\ln n$ 아래에 있어야 하고, 가장 빨리 오르는 가계의 속도가 $1/c'$ 이기 때문이다. 높이 절의 $\theta$ 를 음수 쪽에서 같은 계산으로 최적화하면 같은 방정식이 나오고, 그 작은 해가 $c'$ 다.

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
