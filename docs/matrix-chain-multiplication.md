# 행렬 연쇄 곱셈

# 개요

**행렬 연쇄 곱셈(matrix chain multiplication)** 문제는 행렬 여러 개를 차례로 곱할 때 어느 곱셈부터 할지 괄호를 정해, 수의 곱셈 횟수를 가장 적게 만드는 문제다. 크기가 $10\times 30$, $30\times 5$, $5\times 60$ 인 행렬 $A,B,C$ 의 곱 $ABC$ 는 $(AB)C$ 로 계산하든 $A(BC)$ 로 계산하든 결과가 같지만, 앞의 것은 곱셈 $4500$ 번, 뒤의 것은 $27000$ 번이 든다. [동적 계획법](dynamic-programming.md)으로 연속한 행렬 구간마다 가장 싼 비용을 짧은 구간부터 표에 적으면, 행렬 $n$ 개의 최적 괄호를 $O(n^3)$ 시간에 찾는다.

# 직관

$p\times q$ 행렬과 $q\times r$ 행렬을 곱하면 결과의 칸 $pr$ 개마다 곱셈을 $q$ 번 하므로 곱셈은 $pqr$ 번이다. $(AB)C$ 는 $AB$ 에 $10\cdot 30\cdot 5=1500$ 번, 그 결과인 $10\times 5$ 행렬과 $C$ 의 곱에 $10\cdot 5\cdot 60=3000$ 번이 들어 모두 $4500$ 번이다. $A(BC)$ 는 $BC$ 에 $30\cdot 5\cdot 60=9000$ 번, $A$ 와 $30\times 60$ 행렬의 곱에 $10\cdot 30\cdot 60=18000$ 번이 들어 모두 $27000$ 번이다.

행렬이 넷이면 괄호를 치는 방법은 $5$ 가지이고, 행렬이 $n$ 개이면 [Catalan 수](catalan-numbers.md) $C_{n-1}$ 가지라 $n$ 에 대해 지수적으로 늘어난다. 모두 계산해 보는 방법은 행렬이 스무 개만 되어도 쓸 수 없다.

어떤 괄호든 마지막에 하는 곱셈이 하나 있고, 그 곱셈은 앞쪽 구간 $A_1\cdots A_k$ 의 곱과 뒤쪽 구간 $A_{k+1}\cdots A_n$ 의 곱을 곱한다. 두 구간을 각각 가장 싸게 계산해 두면, 마지막 곱셈의 자리 $k$ 만 $n-1$ 가지로 바꿔 보면 된다. 두 구간도 같은 방법으로 쪼개지므로, 연속한 구간마다 가장 싼 비용을 짧은 구간부터 적어 나간다.

# 정의

## 문제

행렬 $A_1,\dots,A_n$ 에서 $A_i$ 의 크기가 $p_{i-1}\times p_i$ 라 하자. 곱 $A_1A_2\cdots A_n$ 을 두 행렬의 곱을 되풀이해 계산하는 순서는 괄호 묶기 하나로 정해지고, 비용은 각 곱셈의 $pqr$ 을 더한 것이다. 행렬 연쇄 곱셈 문제는 크기의 수열 $p_0,p_1,\dots,p_n$ 이 주어질 때 비용이 가장 작은 괄호 묶기를 찾는 문제다.

예. 개요의 $A,B,C$ 는 $p=(10,30,5,60)$ 이고, 괄호 묶기는 $(AB)C$ 와 $A(BC)$ 두 가지다.

## 구간 비용의 점화식

$1\le i\le j\le n$ 에 대해 $m\lbrack i,j\rbrack$ 를 $A_i\cdots A_j$ 를 계산하는 가장 작은 비용으로 두면 다음이 성립한다.

$$
m\lbrack i,j\rbrack=
\begin{cases}
0 & i=j \cr
\displaystyle\min_{i\le k\lt j}\bigl(m\lbrack i,k\rbrack+m\lbrack k+1,j\rbrack+p_{i-1}\thinspace p_k\thinspace p_j\bigr) & i\lt j
\end{cases}
$$

최솟값을 주는 $k$ 를 $s\lbrack i,j\rbrack$ 에 적어 두면, $s\lbrack 1,n\rbrack$ 에서 시작해 괄호를 되짚어 만든다.

```typescript
function matrixChainOrder(p: number[]): { m: number[][]; s: number[][] } {
  const n = p.length - 1;
  const m = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  const s = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      m[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        const cost = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];
        if (cost < m[i][j]) {
          m[i][j] = cost;
          s[i][j] = k;
        }
      }
    }
  }
  return { m, s };
}
```

예. $p=(10,30,5,60)$ 에서 길이 $2$ 인 구간은 $m\lbrack 1,2\rbrack=1500$, $m\lbrack 2,3\rbrack=9000$ 이다. $m\lbrack 1,3\rbrack$ 은 $k=1$ 이면 $0+9000+18000=27000$, $k=2$ 이면 $1500+0+3000=4500$ 이므로 $4500$ 이고 $s\lbrack 1,3\rbrack=2$ 다. 마지막 곱셈이 $A_2$ 뒤에 오므로 괄호는 $(AB)C$ 다.

# 성질

## 최적 부분구조

정리. 최적 괄호 묶기의 마지막 곱셈이 $(A_i\cdots A_k)(A_{k+1}\cdots A_j)$ 이면, 두 구간의 괄호 묶기도 각 구간에서 최적이다[^1].

증명의 요지. 앞쪽 구간을 더 싼 괄호 묶기로 바꾸면 마지막 곱셈의 비용 $p_{i-1}p_kp_j$ 는 그대로이므로 전체 비용이 줄어 최적성에 어긋난다. 그래서 위의 점화식이 맞다.

## 시간과 공간

점화식의 표는 칸이 $n(n+1)/2$ 개이고 칸마다 $k$ 를 많아야 $n-1$ 번 본다. 그래서 시간은 $O(n^3)$, 공간은 $O(n^2)$ 이다[^1].

Hu 와 Shing 은 행렬 연쇄를 볼록 $(n+1)$ 각형의 삼각분할로 바꾸어 $O(n\log n)$ 시간 알고리즘을 주었다[^2]. 다각형의 꼭짓점에 $p_0,\dots,p_n$ 을 붙이고, 삼각형 하나의 비용을 세 꼭짓점의 값의 곱으로 두면, 삼각분할의 비용의 합이 괄호 묶기의 비용과 같다.

## 괄호 묶기의 개수

행렬 $n$ 개의 괄호 묶기의 수 $P(n)$ 은 마지막 곱셈의 자리로 나누어 다음을 만족한다.

$$
P(1)=1,\qquad P(n)=\sum_{k=1}^{n-1}P(k)\thinspace P(n-k)
$$

이 점화식의 해는 $P(n)=C_{n-1}$ 이고, $C_{n-1}$ 은 $4^n/n^{3/2}$ 의 상수배로 자란다. 그래서 모든 괄호 묶기를 열거하는 방법은 지수 시간이다.

# 활용

연속한 구간을 마지막으로 나누는 자리로 쪼개는 같은 꼴의 점화식이 다른 문제에도 쓰인다. 키마다 찾는 빈도가 주어질 때 평균 비교 횟수가 가장 작은 [최적 이진 탐색 트리](optimal-binary-search-trees.md)는 뿌리 $k$ 로 키의 구간을 나누는 점화식으로 $O(n^3)$ 에 구하고, Knuth 는 최적 뿌리가 구간에 대해 단조라는 성질로 이를 $O(n^2)$ 로 줄였다[^3].

[^1]: T. H. Cormen, C. E. Leiserson, R. L. Rivest, C. Stein, *Introduction to Algorithms*, 3rd ed., MIT Press (2009), 15.2 절.
[^2]: T. C. Hu, M. T. Shing, "Computation of matrix chain products. Part I", SIAM Journal on Computing 11 (1982), 362–373; "Part II", SIAM Journal on Computing 13 (1984), 228–251.
[^3]: D. E. Knuth, "Optimum binary search trees", Acta Informatica 1 (1971), 14–25.

# 연관 문서

## 선수지식

- [동적 계획법](dynamic-programming.md)

## 더 알아보기

- [최적 이진 탐색 트리](optimal-binary-search-trees.md)

#algorithms #computation #combinatorics
