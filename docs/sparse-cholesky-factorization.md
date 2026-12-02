# 희소 Cholesky 분해

# 개요

**희소 Cholesky 분해(sparse Cholesky factorization)** 는 대부분의 성분이 0 인 양의 정부호 행렬을 $A=LL^{\mathrm T}$ 로 분해하면서, $L$ 에서 0 이 아닌 성분만 저장하고 계산하는 방법이다. 막대 위 일곱 점의 온도를 구하는 연립방정식은 행렬 성분 49 개 가운데 0 아닌 것이 19 개이지만, 그대로 분해하는 프로그램은 $L$ 의 아래삼각 28 칸을 모두 채운다.

희소 Cholesky 분해는 $L$ 의 어느 칸이 0 이 아닐지를 숫자를 계산하기 전에 [소거 나무](elimination-trees.md)로 정해 두고, 그 칸만 계산한다.

# 직관

소거 나무 문서의 막대에서 일곱 점에 소거 순서 $1,3,2,7,4,6,5$ 를 왼쪽부터 붙인다. 이웃한 두 점의 번호 쌍은 $1\text{–}3$, $3\text{–}2$, $2\text{–}7$, $7\text{–}4$, $4\text{–}6$, $6\text{–}5$ 이고, $A$ 의 대각 아래에서 0 이 아닌 칸은 이 여섯 쌍이다.

$L$ 의 $j$ 열에서 0 이 아닌 행 번호를 열 $j$ 의 구조라 하자. 열 $1$ 의 구조는 $A$ 에서 그대로 $\lbrace 1,3\rbrace$ 이다. $1$ 을 소거하면 $1$ 의 큰 이웃 $3$ 의 식만 바뀌므로, 열 $1$ 은 열 $3$ 에 새 칸을 만들지 않는다. 열 $2$ 의 구조는 $\lbrace 2,3,7\rbrace$ 이고, $2$ 를 소거하면 $3$ 과 $7$ 이 이어져 열 $3$ 에 칸 $7$ 이 생긴다.

그래서 열 $3$ 의 구조는 $A$ 의 열 $3$ 에서 온 $\lbrace 3\rbrace$ 에, 열 $1$ 과 열 $2$ 에서 자기 번호를 뺀 $\lbrace 3\rbrace$ 과 $\lbrace 3,7\rbrace$ 을 합친 $\lbrace 3,7\rbrace$ 이다. 열 $1$ 과 열 $2$ 는 소거 나무에서 $3$ 의 자식이다. 같은 계산으로 열 $4$ 는 $\lbrace 4,6,7\rbrace$, 열 $5$ 는 $\lbrace 5,6\rbrace$, 열 $6$ 은 $\lbrace 6,7\rbrace$, 열 $7$ 은 $\lbrace 7\rbrace$ 이다.

아래 그림은 $L$ 의 아래삼각 28 칸이고, 회색 칸이 $A$ 에서 이미 0 이 아니던 자리, 빨간 칸이 소거 도중 새로 생기는 자리다.

![7 행 7 열 아래삼각 격자에서 대각 일곱 칸과 (3,1), (3,2), (7,2), (6,4), (6,5), (7,4) 가 회색이고 (7,3), (7,6) 이 빨간색이며 나머지가 흰색인 그림](figures/sparse-cholesky-factorization-pattern.svg)

$L$ 의 대각 아래에서 0 아닌 칸은 여덟 개이고, $A$ 에 없던 것은 칸 $(7,3)$ 과 $(7,6)$ 둘이다. 숫자를 계산하기 전에 이 여덟 칸의 자리를 마련해 두면, 수치 계산은 그 칸만 채운다.

# 정의

## 기호 분해와 수치 분해

$A$ 를 $n\times n$ 양의 정부호 희소 행렬, $G$ 를 그 그래프, $T$ 를 순서 $1,\dots,n$ 의 소거 나무라 한다. $L$ 의 열 $j$ 에서 0 이 아닌 행 번호의 집합 $\mathcal L\_j$ 를 대각 $j$ 를 포함해 **열 구조(column structure)** 라 하고, $A$ 의 열 $j$ 에서 0 이 아닌 행 가운데 $j$ 이상인 것의 집합을 $\mathcal A\_j$ 라 한다.

모든 $\mathcal L\_j$ 를 구하는 단계를 **기호 분해(symbolic factorization)**, 정해진 자리에 $L$ 의 값을 계산하는 단계를 **수치 분해(numerical factorization)** 라 한다. 희소 Cholesky 분해는 순서 정하기, 기호 분해, 수치 분해의 세 단계로 이루어진다.

## 기호 분해

다음 식으로 $j=1,\dots,n$ 의 차례로 열 구조를 구한다. 합집합은 $T$ 에서 $j$ 의 자식 $c$ 를 모두 훑는다.

$$
\mathcal L\_j=\mathcal A\_j\cup\bigcup\_{\mathrm{parent}(c)=j}\bigl(\mathcal L\_c\setminus\lbrace c\rbrace\bigr)
$$

직관 절의 열 $3$ 은 $\mathcal A\_3=\lbrace 3\rbrace$ 이고 자식이 $1$, $2$ 인 경우다. 자식은 부모보다 번호가 작으므로 다음 절차에서 열 $j$ 를 끝낸 뒤 그 구조를 부모 열에 보태면 된다.

```javascript
// lowerAdj[j]: A 의 열 j 에서 j 보다 큰 행 번호, parent[j]: 소거 나무의 부모(뿌리는 -1)
function symbolicFactorization(n, lowerAdj, parent) {
  const struct = [];
  for (let j = 0; j < n; j++) struct.push(new Set([j, ...lowerAdj[j]]));
  for (let j = 0; j < n; j++) {
    const p = parent[j];
    if (p === -1) continue;
    for (const i of struct[j]) if (i !== j) struct[p].add(i);
  }
  return struct;
}
```

## 수치 분해

$\mathcal L\_j$ 가 정해지면 $L$ 의 열 $j$ 는 다음 식으로 계산한다. 합은 $l\_{jk}\ne 0$ 인 $k\lt j$ 만 훑는다.

$$
\begin{aligned}
l\_{jj}&=\Bigl(a\_{jj}-\sum\_{k\lt j}l\_{jk}^2\Bigr)^{1/2},\cr
l\_{ij}&=\frac{1}{l\_{jj}}\Bigl(a\_{ij}-\sum\_{k\lt j}l\_{ik}l\_{jk}\Bigr)\qquad(i\in\mathcal L\_j,\thinspace i\gt j)
\end{aligned}
$$

열 $j$ 를 계산할 때 앞 열들을 읽는 이 꼴을 **왼쪽 보기(left-looking)** 방식이라 한다. $l\_{jk}\ne 0$ 인 $k$ 는 소거 나무 문서의 행 부분나무를 이루므로, 열 $j$ 마다 그 부분나무의 열만 읽는다.

# 성질

## 구조 정리

정리. 소거 도중 우연한 상쇄가 없으면 정의 절의 식으로 구한 $\mathcal L\_j$ 는 $L$ 의 열 $j$ 의 0 아닌 행 번호와 같다.[^1]

증명의 요지. $k$ 를 소거하면 $\mathcal L\_k$ 의 큰 원소들이 모두 서로 이어진다. 그 가운데 가장 작은 것이 $\mathrm{parent}(k)$ 이므로 나머지는 모두 $\mathrm{parent}(k)$ 의 큰 이웃이 되어 $\mathcal L\_k\setminus\lbrace k\rbrace\subseteq\mathcal L\_{\mathrm{parent}(k)}$ 다. 거꾸로 $\mathcal A\_j$ 밖의 $i\in\mathcal L\_j$ 는 어떤 $k\lt j$ 의 소거에서 생기고, 소거 나무 문서의 조상 정리로 $k$ 는 $j$ 의 자손이므로 $k$ 에서 $j$ 로 올라가는 경로를 따라 $j$ 의 자식 열에 이미 $i$ 가 있다.

## 계산 비용

$c\_j=\vert\mathcal L\_j\vert$ 라 하면 $L$ 의 저장량은 $\sum\_jc\_j$ 이고, 수치 분해의 곱셈 횟수는 $\sum\_jc\_j^2$ 에 비례한다. 직관 절에서 $c\_j$ 는 열 $1$ 부터 $2,3,2,3,2,2,1$ 이고, 합은 $15$ 다.

$c\_j$ 들은 열 구조를 다 만들지 않고 $A$ 의 0 아닌 성분 수에 거의 비례하는 시간에 셀 수 있다.[^2] 그래서 순서를 몇 가지 시험해 저장량과 계산량을 비교한 뒤 하나를 고를 수 있다.

## 위로 보기 방식

$L$ 을 열이 아니라 행으로 한 줄씩 계산할 수도 있다. $L\_{k-1}$ 을 $L$ 의 왼쪽 위 $(k-1)\times(k-1)$ 블록, $a$ 를 $A$ 의 $k$ 열에서 위쪽 $k-1$ 성분이라 하면 $L$ 의 $k$ 행은 다음으로 정해진다.

$$
L\_{k-1}\thinspace x=a,\qquad l\_{kj}=x\_j\quad(j\lt k),\qquad l\_{kk}=\bigl(a\_{kk}-x^{\mathrm T}x\bigr)^{1/2}
$$

이 꼴을 **위로 보기(up-looking)** 방식이라 한다.[^3] $a$ 가 희소하므로 삼각 방정식의 해 $x$ 에서 0 이 아닌 자리는 소거 나무 문서의 행 부분나무이고, 그 자리만 계산한다. 직관 절의 $k=7$ 에서 $a$ 는 자리 $2$, $4$ 만 0 이 아니고, $x$ 는 자리 $2,3,4,6$ 에서 0 이 아니다.

## 초절점

연속한 열 $j,\dots,j+m$ 에서 대각 블록이 모두 0 이 아니고 그 아래의 행 구조가 같으면, 이 열들을 **초절점(supernode)** 이라 한다. 직관 절의 열 $6$, $7$ 은 대각 블록 $2\times 2$ 가 모두 0 이 아니고 그 아래가 비어 있어 초절점이다.

초절점의 열들은 하나의 밀집 블록으로 저장하고, 앞 열들이 이 블록에 주는 갱신을 행렬 곱셈 한 번으로 계산한다. 같은 곱셈 횟수라도 밀집 행렬 곱셈은 캐시를 잘 쓰므로 열 하나씩 계산할 때보다 빠르다.

## 완화 초절점

행 구조가 조금 다른 이웃 열도 0 을 몇 칸 저장하기로 하고 한 초절점에 넣은 것을 **완화 초절점(relaxed supernode)** 이라 한다.[^4] 직관 절의 열 $5$ 는 구조가 $\lbrace 5,6\rbrace$ 이라 초절점 $\lbrace 6,7\rbrace$ 에 들지 않는다. 칸 $(7,5)$ 에 0 을 저장하기로 하면 열 $5,6,7$ 의 대각 블록이 $3\times 3$ 아래삼각 전체가 되어 한 초절점으로 묶인다.

저장하는 0 이 한 칸 늘고 그 칸에 대한 곱셈도 늘지만, 초절점의 수가 줄고 블록이 커진다. 작은 초절점이 많으면 블록마다 드는 고정 비용과 작은 행렬 곱셈의 낮은 효율이 커지므로, 늘어나는 0 의 수에 상한을 두고 소거 나무의 부모와 자식 초절점을 합친다. 대개 0 이 조금 늘어도 전체 분해 시간이 준다.[^4]

# 활용

- 순서 고르기. 저장량 $\sum\_jc\_j$ 는 순서에 따라 달라지므로, [최소 차수 순서](minimum-degree-ordering.md)나 [중첩 분할](nested-dissection.md)로 순서를 정한 뒤 기호 분해를 한다. 막대를 왼쪽 끝부터 소거하면 채움이 없지만 소거 나무가 한 줄이 되어 열들을 동시에 계산할 수 없다.
- [다전선 방법](multifrontal-method.md). 수치 분해를 소거 나무의 자식에서 부모로 가는 밀집 전선 행렬의 갱신으로 계산하는 방식이다. 기호 분해가 정한 구조가 전선 행렬의 크기를 정한다.
- 유한요소와 최적화. 유한요소 강성 행렬과 내점법의 정규 방정식처럼 구조가 같은 행렬을 여러 번 분해할 때는 순서 정하기와 기호 분해를 한 번만 하고 수치 분해만 되풀이한다.[^3]

[^1]: Joseph W. H. Liu, "The role of elimination trees in sparse factorization", *SIAM Journal on Matrix Analysis and Applications* 11 (1990), 134–172.
[^2]: John R. Gilbert, Esmond G. Ng, Barry W. Peyton, "An efficient algorithm to compute row and column counts for sparse Cholesky factorization", *SIAM Journal on Matrix Analysis and Applications* 15 (1994), 1075–1091.
[^3]: Timothy A. Davis, *Direct Methods for Sparse Linear Systems*, SIAM, 2006.
[^4]: Cleve Ashcraft, Roger Grimes, "The influence of relaxed supernode partitions on the multifrontal method", *ACM Transactions on Mathematical Software* 15 (1989), 291–309.

# 연관 문서

## 선수지식

- [소거 나무](elimination-trees.md)

## 더 알아보기

- [열 소거 나무](column-elimination-trees.md)

#graph_theory #linear_algebra #algorithms
