# 초그래프 Turán 문제

# 개요

**초그래프 Turán 문제(hypergraph Turán problem)** 는 세 점씩 묶은 모임을 되도록 많이 고르되 정해진 모양이 생기지 않게 할 때 몇 개까지 고를 수 있는지 묻는 문제다. 정점 $n$ 개에서 세 점짜리 묶음을 고르는데, 어느 네 정점을 보아도 그 안의 세 점 묶음 네 개가 모두 골라져 있지는 않게 해야 한다고 하자. 그래프에서는 [Erdős–Stone 정리](erdos-stone-theorem.md)가 이런 물음의 답을 색칠수 하나로 주지만, 세 점 묶음에서는 같은 방법이 통하지 않는다. 이 문제는 정점을 몇 덩어리로 나누고 덩어리 사이의 규칙으로 묶음을 고르는 구성으로 하한을 얻고, 평균 논법과 국소 밀도 계산으로 상한을 얻어 둘을 맞추려 한다.

# 직관

그래프에서 삼각형을 금지하면 정점을 두 쪽으로 나누고 두 쪽 사이의 간선을 모두 넣는 것이 최선이다. 간선이 전체 쌍의 절반이고, 한쪽 안에 간선이 없으므로 삼각형이 생기지 않는다.

세 점 묶음에서 네 정점 위의 묶음 네 개가 모두 있는 모양을 금지한다. 같은 생각으로 정점을 두 쪽으로 나누고 두 쪽에 모두 걸친 묶음을 전부 고른다. 그런데 한쪽에서 두 점, 다른 쪽에서 두 점을 잡으면 그 네 점 위의 세 점 묶음은 모두 두 쪽에 걸쳐 있다. 금지한 모양이 생기므로 이 구성은 쓸 수 없다.

두 쪽에서 막혔으니 세 쪽 $V_1,V_2,V_3$ 로 나눈다. 세 쪽에서 한 점씩 고른 묶음과, $V_i$ 에서 두 점, $V_{i+1}$ 에서 한 점을 고른 묶음($V_4=V_1$)을 넣는다. 네 점을 어떻게 잡아도 그 위의 묶음 가운데 하나는 빠지므로 금지한 모양이 없다. 세 쪽의 크기가 같으면 고른 묶음은 전체의 $5/9$ 다.

이 구성은 Turán 이 1941 년에 제시했고, 이보다 나은 구성은 아직 찾지 못했다. 상한은 $5/9$ 보다 큰 값까지만 증명되어 있다. 그래프에서는 구성과 상한이 색칠수 하나로 맞았지만, 세 점 묶음에서는 하한과 상한 사이에 간격이 남는다[^1].

# 정의

## 균일 초그래프

정점 집합 $V$ 와, $V$ 의 $k$ 원소 부분집합들의 모임 $E$ 의 쌍 $(V,E)$ 를 **$k$ 균일 초그래프($k$-uniform hypergraph)** 라 하고 $E$ 의 원소를 간선이라 한다. $k=2$ 이면 그래프다. 직관 절의 세 점 묶음은 $3$ 균일 초그래프의 간선이다.

정점 $t$ 개 위의 $k$ 원소 부분집합을 모두 간선으로 둔 것을 완전 $k$ 균일 초그래프 $K_t^{(k)}$ 라 한다. 직관 절에서 금지한 모양은 $K_4^{(3)}$ 다.

## 극단 함수와 Turán 밀도

$k$ 균일 초그래프 $F$ 를 부분 초그래프로 담지 않는 $n$ 정점 $k$ 균일 초그래프의 간선 수의 최댓값을 $\mathrm{ex}(n,F)$ 라 한다. $F$ 의 **Turán 밀도(Turán density)** 는 다음이다.

$$
\pi(F)=\lim_{n\to\infty}\frac{\mathrm{ex}(n,F)}{\binom nk}
$$

직관 절의 구성은 $\pi(K_4^{(3)})\ge 5/9$ 를 준다.

# 성질

## 극한의 존재

정리. $\mathrm{ex}(n,F)/\binom nk$ 는 $n$ 에 대해 증가하지 않는다. 그러므로 Turán 밀도가 존재한다[^2].

증명의 요지. $F$ 를 담지 않는 $n$ 정점 초그래프 $G$ 에서 정점 하나를 지운 $n$ 개의 초그래프를 본다. 간선 하나는 그 가운데 $n-k$ 개에 남으므로, 지운 초그래프들의 간선 수 평균은 $\lvert E(G)\rvert(n-k)/n$ 이다. 각각이 $\mathrm{ex}(n-1,F)$ 이하이므로 다음이 나온다.

$$
\frac{\mathrm{ex}(n,F)}{\binom nk}\le\frac{\mathrm{ex}(n-1,F)}{\binom{n-1}k}
$$

## 밀도가 0 인 경우

정리. $\pi(F)=0$ 일 필요충분조건은 $F$ 가 $k$ 분할 가능하다는 것, 곧 정점을 $k$ 덩어리로 나누어 모든 간선이 각 덩어리에서 한 점씩 갖게 할 수 있다는 것이다[^3].

$F$ 가 $k$ 분할 가능하지 않으면, 정점을 $k$ 덩어리로 고르게 나누고 각 덩어리에서 한 점씩 고른 간선을 모두 넣은 초그래프에 $F$ 가 없으므로 $\pi(F)\ge k!/k^k$ 다. $k$ 분할 가능하면 Erdős 가 완전 $k$ 분할 초그래프의 극단 함수가 $n^k$ 보다 작은 차수임을 보였다. $k=2$ 에서 이것은 이분그래프의 Turán 밀도가 $0$ 이라는 Erdős–Stone 정리의 경우다.

## Fano 평면

Fano 평면(Fano plane)은 정점 $7$ 개와, 각 정점 쌍을 정확히 하나씩 담는 세 점 간선 $7$ 개로 된 $3$ 균일 초그래프다. 정점을 두 덩어리로 나누면 어느 한 덩어리 안에 간선이 생기므로, 두 덩어리에 모두 걸친 간선만 넣은 초그래프에는 Fano 평면이 없다. 이 구성은 간선을 $3/4$ 의 비율로 가진다.

정리. Fano 평면 $F_7$ 에 대해 $\pi(F_7)=3/4$ 다[^4].

$K_4^{(3)}$ 에서 실패한 두 덩어리 구성이 Fano 평면에서는 최적이다.

## 밀도 값의 도약

그래프의 Turán 밀도는 Erdős–Stone 정리로 $1-1/r$ 꼴의 값만 가진다. 같은 정리로, 간선 밀도가 $\alpha$ 보다 조금 큰 큰 그래프는 언제나 밀도가 $\alpha+c$ 이상인 큰 부분그래프를 담는다. 여기서 $c\gt 0$ 은 $\alpha$ 에만 의존한다. 이 성질을 가진 $\alpha$ 를 **도약(jump)** 이라 하고, 그래프에서는 $\lbrack 0,1)$ 의 모든 값이 도약이다.

Erdős 는 $3$ 균일 초그래프에서 $\lbrack 2/9,1)$ 의 모든 값이 도약인지 물었다. Frankl 과 Rödl 은 도약이 아닌 값이 있음을 보였다[^5].

## 상한의 계산

$\pi(K_4^{(3)})$ 의 상한은 작은 초그래프에서 각 국소 모양이 나오는 비율 사이의 부등식을 모아 반정부호 계획(semidefinite programming)으로 푸는 깃발 대수(flag algebra)로 얻는다. Razborov 는 이 방법으로 $\pi(K_4^{(3)})\le 0.5617$ 을 얻었다[^6].

# 활용

- [블록 설계](block-designs.md). Fano 평면은 정점 $7$ 개 위의 Steiner 삼중계(Steiner triple system)다. Fano 평면의 Turán 밀도는 Steiner 삼중계를 부분으로 담지 않는 $3$ 균일 초그래프의 최대 크기를 정한 첫 경우다.
- 깃발 대수의 계산. $K_4^{(3)}$ 과 그 변형의 상한 계산에 쓴 깃발 대수가 그래프의 삼각형 밀도처럼 국소 모양의 비율 사이의 극단 문제에 쓰인다.

[^1]: P. Keevash, "Hypergraph Turán problems", *Surveys in Combinatorics 2011*, London Math. Soc. Lecture Note Ser. 392 (2011), 83–140. Turán 의 구성과 Turán 추측 π(K₄⁽³⁾)=5/9 가 열려 있다고 적는다.
[^2]: G. O. H. Katona, T. Nemetz, M. Simonovits, "On a problem of Turán in the theory of graphs", *Matematikai Lapok* 15 (1964), 228–238.
[^3]: P. Erdős, "On extremal problems of graphs and generalized graphs", *Israel Journal of Mathematics* 2 (1964), 183–190.
[^4]: D. de Caen, Z. Füredi, "The maximum size of 3-uniform hypergraphs not containing a Fano plane", *Journal of Combinatorial Theory, Series B* 78 (2000), 274–276.
[^5]: P. Frankl, V. Rödl, "Hypergraphs do not jump", *Combinatorica* 4 (1984), 149–159.
[^6]: A. A. Razborov, "On 3-hypergraphs with forbidden 4-vertex configurations", *SIAM Journal on Discrete Mathematics* 24 (2010), 946–963.

# 연관 문서

## 선수지식

- [Erdős–Stone 정리](erdos-stone-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #graph_theory
