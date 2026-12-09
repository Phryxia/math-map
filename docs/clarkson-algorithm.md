# Clarkson 알고리즘

# 개요

**Clarkson 알고리즘(Clarkson's algorithm)** 은 제약이 아주 많은 최적화 문제를 제약 몇 개만 뽑은 작은 문제를 되풀이해 풀어서 해결하는 무작위 알고리즘이다. 변수가 둘이고 부등식 제약이 백만 개인 선형계획법에서 최적점을 정하는 제약은 둘뿐이지만, 어느 둘인지 모르므로 모든 제약을 다루어야 한다.

이 알고리즘은 제약을 조금 뽑아 작은 문제를 풀고, 그 답을 어기는 제약에 가중치를 두 배로 주어 다음 표본에 뽑히기 쉽게 한다. 답을 정하는 제약들은 표본의 답이 틀릴 때마다 가중치가 늘어나므로 곧 표본에 함께 뽑힌다.

# 직관

답을 정하는 제약이 하나뿐인 가장 단순한 경우로 $1$ 부터 $100$ 까지의 수 가운데 가장 큰 수를 찾는 문제를 본다. 수 $9$ 개를 무작위로 뽑아 그 가운데 가장 큰 수를 구하고, 전체에서 그보다 큰 수를 센다. 그런 수가 없으면 뽑은 수의 최댓값이 답이다.

그보다 큰 수가 평균 몇 개인지는 다음처럼 센다. 뽑히지 않은 수 $91$ 개 가운데 하나를 $x$ 라 하면, $x$ 와 뽑힌 $9$ 개를 합친 $10$ 개 가운데 $x$ 가 가장 클 확률은 $1/10$ 이다. 그래서 뽑힌 최댓값보다 큰 수는 평균 $91/10=9.1$ 개다. 수 $9$ 개만 보고도 후보가 $100$ 개에서 평균 $9.1$ 개로 준다.

남은 후보에서 다시 뽑는 대신 가중치를 쓴다. 수마다 가중치 $1$ 을 주고, 가중치에 비례하는 확률로 $6$ 개를 뽑는다. 뽑은 최댓값보다 큰 수들의 가중치 합이 전체의 $1/3$ 이하이면 그 수들의 가중치를 두 배로 한다. 답인 $100$ 은 뽑히지 않는 한 늘 그보다 큰 수에 들므로, 가중치를 두 배로 할 때마다 $100$ 의 가중치도 두 배가 된다.

두 배로 한 횟수를 $k$ 라 하면 $100$ 의 가중치는 $2^k$ 이고, 전체 가중치는 매번 $1/3$ 이하만 늘어나므로 $100\cdot(4/3)^k$ 이하다. 부분이 전체보다 클 수 없으므로 $2^k\le 100\cdot(4/3)^k$, 곧 $(3/2)^k\le 100$ 이고 $k\le 11$ 이다. 그래서 두 배로 하기를 $11$ 번 넘게 하기 전에 $100$ 이 표본에 뽑힌다.

# 정의

## 위반 집합

[LP 형 문제](lp-type-problems.md)(linear programming) $(H,w)$ 의 조합 차원을 $\delta$, 제약의 수를 $n=\lvert H\rvert$ 라 한다. $R\subseteq H$ 에 대해 $R$ 의 기저를 어기는 제약의 집합을 $R$ 의 **위반 집합(violator set)** $V(R)$ 이라 한다.

$$
V(R)=\lbrace h\in H : w(R\cup\lbrace h\rbrace)\gt w(R)\rbrace .
$$

직관 절에서 $H=\lbrace 1,\dots,100\rbrace$, $w(G)=\max G$ 이고 $\delta=1$ 이다. 뽑은 $9$ 개가 $R$ 이면 $V(R)$ 은 $\max R$ 보다 큰 수들이다.

## 가중치를 쓰는 반복 판

제약마다 양의 정수 가중치 $\mu(h)$ 를 두고 $\mu(G)=\sum_{h\in G}\mu(h)$ 라 한다. $H$ 를 $h$ 가 $\mu(h)$ 개씩 들어 있는 중복집합으로 보고 거기서 $r$ 개를 뽑는 것을 가중 표본이라 한다. 다음이 Clarkson 의 반복 판이다.[^1] 직관 절의 가중치 방법은 $\delta=1$, $r=6$ 인 경우다.

```javascript
// H: 제약, delta: 조합 차원, basisOf: 작은 문제를 푸는 기본 알고리즘
function clarksonIterative(H, delta, basisOf) {
  const r = 6 * delta * delta;
  const mu = new Map(H.map((h) => [h, 1]));
  for (;;) {
    const R = weightedSample(H, mu, r);
    const B = basisOf(R);
    const V = H.filter((h) => violates(h, B));
    if (V.length === 0) return B; // B 가 H 전체의 기저다
    if (weight(V, mu) <= weight(H, mu) / (3 * delta)) {
      for (const h of V) mu.set(h, 2 * mu.get(h));
    }
  }
}
```

위반 집합의 가중치가 기준 이하여서 가중치를 두 배로 한 반복을 **성공한 반복** 이라 한다.

# 성질

## 표본 보조정리

정리. $\lvert R\rvert=r$ 인 $R$ 을 $H$ 에서 고르게 뽑으면 다음이 성립한다.

$$
E\lbrack\lvert V(R)\rvert\rbrack\le\delta\cdot\frac{n-r}{r+1}.
$$

증명의 요지. $h\notin R$ 인 짝 $(R,h)$ 는 크기 $r+1$ 인 집합 $Q=R\cup\lbrace h\rbrace$ 와 그 원소 $h$ 의 짝과 같다. $h$ 가 $R$ 을 어기면 $h$ 는 $Q$ 의 모든 기저에 들어 있으므로, $Q$ 하나에서 이런 $h$ 는 $\delta$ 개 이하다. 그래서 어기는 짝의 수는 $\delta\binom{n}{r+1}$ 이하이고, $\binom{n}{r}$ 로 나누면 위 식이 나온다.

$\delta=1$ 이면 $Q$ 마다 그런 $h$ 가 정확히 하나여서 등호가 성립한다. 직관 절의 $9.1$ 이 $n=100$, $r=9$ 의 등호다. 가중 표본에서는 $n$ 을 $\mu(H)$ 로, $\lvert V(R)\rvert$ 를 $\mu(V(R))$ 로 바꾸어 같은 식이 성립한다.

## 성공 확률

$r=6\delta^2$ 이면 표본 보조정리에서 $E\lbrack\mu(V(R))\rbrack\le\mu(H)/(6\delta)$ 다. [집중부등식](concentration-inequalities.md) 문서의 [Markov 부등식](markov-inequality.md)으로 $\mu(V(R))\gt\mu(H)/(3\delta)$ 일 확률은 $1/2$ 이하다. 그래서 각 반복은 확률 $1/2$ 이상으로 성공하거나 답을 낸다.

## 위반 집합에 드는 기저 원소

정리. $B^\ast$ 를 $H$ 의 기저라 하자. $V(R)$ 이 비어 있지 않으면 $V(R)\cap B^\ast$ 도 비어 있지 않다.

증명의 요지. $B^\ast$ 의 어느 원소도 $R$ 을 어기지 않는다고 하자. 국소성을 원소 하나씩 써서 $w(R\cup B^\ast)=w(R)$ 이 나온다. 단조성으로 $w(R)=w(R\cup B^\ast)\ge w(B^\ast)=w(H)\ge w(R)$ 이므로 $w(R)=w(H)$ 다. 그러면 어떤 $h$ 도 $w(R\cup\lbrace h\rbrace)\gt w(H)$ 를 만족할 수 없어 $V(R)$ 이 비어 있다.

## 반복 횟수

정리. 성공한 반복은 $3\delta\ln n$ 번을 넘지 않는다. 그래서 반복 판은 기대 $6\delta\ln n$ 번 이하의 반복으로 끝나고, 위반 검사 기대 $O(\delta n\log n)$ 번과 크기 $6\delta^2$ 인 문제 풀이 기대 $O(\delta\log n)$ 번을 쓴다.[^1]

증명의 요지. 성공한 반복이 $k$ 번이면 앞 절에 따라 매번 $B^\ast$ 의 원소 하나 이상이 두 배가 되므로, 어느 원소는 $k/\delta$ 번 이상 두 배가 되어 $\mu(B^\ast)\ge 2^{k/\delta}$ 다. 전체 가중치는 매번 $1+1/(3\delta)$ 배 이하로 늘어 $\mu(H)\le n\thinspace e^{k/(3\delta)}$ 다. $\mu(B^\ast)\le\mu(H)$ 에서 $(k/\delta)(\ln 2-1/3)\le\ln n$ 이고, $\ln 2-1/3\gt 1/3$ 이므로 $k\lt 3\delta\ln n$ 이다. 직관 절의 $k\le 11$ 은 $\delta=1$ 에서 $(3/2)^k\le 100$ 을 바로 푼 것이다.

## 재귀 판

Clarkson 은 반복 판 앞에 표본 크기 $r=\delta\sqrt n$ 인 재귀 판을 두었다.[^1] 집합 $G=\varnothing$ 에서 시작해 $R\cup G$ 의 기저를 구하고, 위반 집합이 $2\sqrt n$ 개 이하이면 $G$ 에 더한다. 위반 집합이 비면 끝난다.

표본 보조정리로 위반 집합의 기대 크기는 $\sqrt n$ 이하이고, 앞의 정리로 $G$ 에 더할 때마다 $B^\ast$ 의 새 원소가 들어가므로 $G$ 에 더하는 일은 $\delta$ 번 이하다. 그래서 크기 $O(\delta\sqrt n)$ 인 문제를 기대 $O(\delta)$ 번 풀고 위반 검사를 기대 $O(\delta n)$ 번 한다. 그 작은 문제들을 반복 판으로 풀면, 변수가 $d$ 개인 선형계획법은 기대 $O(d^2n)$ 에 $n$ 의 로그와 $d$ 에만 의존하는 항을 더한 시간에 풀린다.[^1]

# 활용

- 저차원 선형계획법. 재귀 판과 반복 판으로 크기를 줄인 뒤 남은 작은 문제를 Matoušek, Sharir, Welzl 의 알고리즘으로 풀면 기대 $O(d^2n)+e^{O(\sqrt{d\log d})}$ 시간이다.[^2]
- 위반 검사만 되는 문제. 반복 판은 값 $w$ 를 비교하지 않고 위반 검사와 작은 문제의 기저만 쓴다. Gärtner, Matoušek, Rüst, Škovroň 는 위반 관계만 주어진 위반 공간(violator space)에서도 Clarkson 알고리즘이 같은 횟수로 끝남을 보였다.[^3]
- 가중치를 두 배로 하는 반복은 [곱셈 가중치 절차](multiplicative-weights.md)와 같은 꼴의 분석을 쓴다. 틀린 답을 낼 때마다 답을 정하는 원소의 몫이 커진다는 것을 전체 가중치의 상한과 맞대어 횟수를 묶는다.

[^1]: K. L. Clarkson, "Las Vegas algorithms for linear and integer programming when the dimension is small", *Journal of the ACM* **42** (1995), 488–499.
[^2]: J. Matoušek, M. Sharir, E. Welzl, "A subexponential bound for linear programming", *Algorithmica* **16** (1996), 498–516.
[^3]: B. Gärtner, J. Matoušek, L. Rüst, P. Škovroň, "Violator spaces: structure and algorithms", *Discrete Applied Mathematics* **156** (2008), 2124–2141.

# 연관 문서

## 선수지식

- [LP 형 문제](lp-type-problems.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #optimization #computation #probability
