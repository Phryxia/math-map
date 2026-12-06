# 최적 이진 탐색 트리

# 개요

**최적 이진 탐색 트리(optimal binary search tree)** 는 키마다 찾는 확률이 주어질 때 키를 찾는 비교 횟수의 기댓값이 가장 작은 이진 탐색 트리다. 키 $a,b,c$ 를 찾는 확률이 $0.5,0.1,0.4$ 이면, 가운데 키 $b$ 를 뿌리에 둔 균형 트리는 평균 $1.9$ 번 비교하지만 $a$ 를 뿌리에 두고 그 아래에 $c$, 다시 그 아래에 $b$ 를 둔 트리는 평균 $1.6$ 번 비교한다. 이 트리는 [행렬 연쇄 곱셈](matrix-chain-multiplication.md)과 같은 꼴의 구간 점화식으로, 키 구간마다 가장 좋은 뿌리를 짧은 구간부터 표에 적어 찾는다.

# 직관

키 $a\lt b\lt c$ 를 담는 이진 탐색 트리는 모양이 $5$ 가지다. 키를 찾을 때 비교 횟수는 그 키의 깊이에 $1$ 을 더한 값이므로, 트리의 비용은 키마다 찾는 확률과 비교 횟수를 곱해 더한 값이다.

$b$ 를 뿌리에 두면 $a$ 와 $c$ 가 둘째 층에 와서 비용은 $0.1\cdot 1+0.5\cdot 2+0.4\cdot 2=1.9$ 다. $a$ 를 뿌리에, $c$ 를 둘째 층에, $b$ 를 셋째 층에 두면 비용은 $0.5\cdot 1+0.4\cdot 2+0.1\cdot 3=1.6$ 이다. 자주 찾는 $a$ 와 $c$ 를 위로 올리고 드물게 찾는 $b$ 를 아래로 내린 쪽이 싸다.

뿌리를 $r$ 로 정하면 $r$ 보다 작은 키들은 왼쪽 부분 트리에, 큰 키들은 오른쪽 부분 트리에 간다. 두 부분 트리는 각자의 키 구간에서 따로 가장 싸게 만들면 되고, 뿌리 아래로 내려가면서 모든 키의 비교가 한 번씩 늘어난다. 그래서 키 구간마다 가장 싼 비용을 짧은 구간부터 적고, 뿌리 $r$ 을 구간의 모든 키로 바꿔 본다.

# 정의

## 기대 비용

키 $k_1\lt\cdots\lt k_n$ 과 확률 $p_1,\dots,p_n$ 이 주어졌다고 하자. 키를 담는 이진 탐색 트리 $T$ 에서 $k_i$ 의 깊이를 $\mathrm{depth}\_T(k_i)$ 로 두면 $T$ 의 기대 비용은 다음과 같다.

$$
\mathrm{cost}(T)=\sum_{i=1}^{n}p_i\bigl(\mathrm{depth}\_T(k_i)+1\bigr)
$$

기대 비용이 가장 작은 트리가 최적 이진 탐색 트리다. 없는 키를 찾는 확률 $q_0,\dots,q_n$ 까지 주어지면 키 사이의 빈 자리를 잎으로 더해 그 깊이도 비용에 넣는다[^1].

예. 직관 절의 키에서 $p=(0.5,0.1,0.4)$ 이고, 최적 트리의 비용은 $1.6$ 이다.

## 구간 점화식

$1\le i\le j\le n$ 에 대해 $e\lbrack i,j\rbrack$ 를 $k_i,\dots,k_j$ 를 담는 트리의 가장 작은 기대 비용으로, $w(i,j)=p_i+\cdots+p_j$ 로 두고, 빈 구간은 $e\lbrack i,i-1\rbrack=0$ 으로 둔다. 그러면 다음이 성립한다[^1].

$$
e\lbrack i,j\rbrack=\min_{i\le r\le j}\bigl(e\lbrack i,r-1\rbrack+e\lbrack r+1,j\rbrack\bigr)+w(i,j)
$$

$w(i,j)$ 는 뿌리 아래로 내려가면서 구간의 모든 키의 비교가 한 번씩 늘어난 몫이다. 최솟값을 주는 $r$ 을 $\mathrm{root}\lbrack i,j\rbrack$ 에 적어 두면 트리를 되짚어 만든다.

예. $e\lbrack 2,3\rbrack$ 은 $r=2$ 이면 $0+0.4+0.5=0.9$, $r=3$ 이면 $0.1+0+0.5=0.6$ 이므로 $0.6$ 이다. $e\lbrack 1,2\rbrack=0.7$ 이고, $e\lbrack 1,3\rbrack$ 은 $r=1,2,3$ 에서 각각 $1.6$, $1.9$, $1.7$ 이므로 $1.6$ 이며 $\mathrm{root}\lbrack 1,3\rbrack=1$ 이다.

# 성질

## 세제곱 시간

구간이 $O(n^2)$ 개이고 구간마다 뿌리 후보가 $O(n)$ 개이므로, 점화식을 그대로 계산하면 $O(n^3)$ 시간이 든다. $w(i,j)$ 는 앞부분 합의 차로 상수 시간에 얻는다.

## Knuth 의 단조성

정리. 다음 부등식을 만족하는 최적 뿌리가 있다[^2].

$$
\mathrm{root}\lbrack i,j-1\rbrack\le\mathrm{root}\lbrack i,j\rbrack\le\mathrm{root}\lbrack i+1,j\rbrack
$$

그래서 구간 $\lbrack i,j\rbrack$ 에서는 $r$ 을 $\mathrm{root}\lbrack i,j-1\rbrack$ 부터 $\mathrm{root}\lbrack i+1,j\rbrack$ 까지만 본다. 길이가 같은 구간들에 대해 이 범위의 길이를 더하면 망원합이 되어 $O(n)$ 이므로 전체 시간은 $O(n^2)$ 이다.

F. Yao 는 $i\le i'\le j\le j'$ 에서 다음 사각 부등식(quadrangle inequality)을 만족하고 구간에 대해 단조인 $w$ 를 더하는 점화식이면 같은 단조성이 성립함을 보였다[^3].

$$
w(i,j)+w(i',j')\le w(i',j)+w(i,j')
$$

## 키를 잎에만 두는 경우

키 사이의 빈 자리만 찾고 키 자체의 확률이 $0$ 이면, 문제는 잎의 순서가 정해진 이진 부호를 찾는 문제가 된다. Hu 와 Tucker 는 이 경우를 $O(n\log n)$ 시간에 풀었다[^4].

## Splay 트리와의 비교

[Splay 트리](splay-trees.md)는 확률을 모른 채 접근할 때마다 트리를 고치지만, 정적 최적성 정리에 따라 접근 열이 길면 최적 이진 탐색 트리의 비용의 상수배 안에 든다.

# 활용

키가 고정되고 찾는 빈도가 미리 알려진 사전에 쓴다. 일부 키를 훨씬 자주 찾으면 [균형 이진 탐색 트리](balanced-binary-search-trees.md)보다 평균 비교 횟수가 작은 트리를 한 번 만들어 두고 계속 쓴다.

[^1]: D. E. Knuth, *The Art of Computer Programming*, Vol. 3, 2nd ed., Addison-Wesley (1998), 6.2.2 절.
[^2]: D. E. Knuth, "Optimum binary search trees", Acta Informatica 1 (1971), 14–25.
[^3]: F. F. Yao, "Efficient dynamic programming using quadrangle inequalities", Proceedings of the 12th Annual ACM Symposium on Theory of Computing (1980), 429–435.
[^4]: T. C. Hu, A. C. Tucker, "Optimal computer search trees and variable-length alphabetical codes", SIAM Journal on Applied Mathematics 21 (1971), 514–532.

# 연관 문서

## 선수지식

- [균형 이진 탐색 트리](balanced-binary-search-trees.md)
- [행렬 연쇄 곱셈](matrix-chain-multiplication.md)

## 더 알아보기

아직 연결한 문서가 없다.

#data_structures #algorithms #computation
