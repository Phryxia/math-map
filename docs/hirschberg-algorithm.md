# Hirschberg 알고리즘

# 개요

**Hirschberg 알고리즘(Hirschberg's algorithm)** 은 두 문자열의 최적 정렬, 곧 한 문자열을 다른 문자열로 바꾸는 편집 연산의 열을 두 문자열 길이의 합에 비례하는 메모리로 구하는 분할정복 방법이다. 길이가 각각 십만인 두 DNA(deoxyribonucleic acid) 서열의 [편집 거리](edit-distance.md) 표는 칸이 백억 개라, 표를 모두 두고 거꾸로 따라가 정렬을 찾으면 메모리가 모자란다. Hirschberg 알고리즘은 첫 문자열을 반으로 자르고 두 번째 문자열을 어디서 자를지를 거리 계산 두 번으로 찾은 뒤 양쪽을 따로 풀어, 표의 한 행 정도의 메모리만 쓴다.

# 직관

$s=\mathtt{kitten}$ 을 $t=\mathtt{sitting}$ 으로 바꾸는 최적 정렬을 구한다. 편집 거리는 $3$ 이다. 최적 정렬은 $s$ 의 앞 절반 $\mathtt{kit}$ 을 $t$ 의 어떤 앞부분으로, 뒤 절반 $\mathtt{ten}$ 을 $t$ 의 나머지로 보낸다. 그 자르는 자리를 알면 두 쪽을 따로 정렬하면 된다.

$t$ 를 앞에서 $j$ 글자로 자를 때, $\mathtt{kit}$ 과 $t$ 의 앞 $j$ 글자의 거리를 $F(j)$, $\mathtt{ten}$ 과 $t$ 의 나머지의 거리를 $B(j)$ 라 하자. $j=0,1,\dots,7$ 에 대해 다음 표가 나온다.

| j       | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| ------- | - | - | - | - | - | - | - | - |
| $F(j)$  | 3 | 3 | 2 | 1 | 2 | 3 | 4 | 5 |
| $B(j)$  | 5 | 4 | 3 | 2 | 3 | 3 | 3 | 3 |
| 합      | 8 | 7 | 5 | 3 | 5 | 6 | 7 | 8 |

합이 가장 작은 $j=3$ 에서 합이 편집 거리 $3$ 과 같다. 그래서 $\mathtt{kit}$ 을 $\mathtt{sit}$ 으로, $\mathtt{ten}$ 을 $\mathtt{ting}$ 으로 따로 정렬하면 된다.

$F$ 의 한 행은 편집 거리 표를 앞에서부터 한 행씩만 들고 계산하고, $B$ 의 한 행은 두 문자열을 뒤집어 같은 계산을 하면 나온다. 표 전체를 두지 않으므로 메모리는 행 하나 정도다.

# 정의

길이 $m$, $n$ 인 문자열 $s,t$ 와 $h=\lfloor m/2\rfloor$ 에 대해 다음 두 행을 둔다. $D$ 는 편집 거리다.

$$
\begin{aligned}
F(j) &= D(s_1\cdots s_h,\thinspace t_1\cdots t_j), \cr
B(j) &= D(s_{h+1}\cdots s_m,\thinspace t_{j+1}\cdots t_n)
\end{aligned}
$$

Hirschberg 알고리즘은 $m\le 1$ 이면 정렬을 바로 만들고, 아니면 $F(j)+B(j)$ 가 가장 작은 $j$ 를 찾아 $(s_1\cdots s_h,\thinspace t_1\cdots t_j)$ 와 $(s_{h+1}\cdots s_m,\thinspace t_{j+1}\cdots t_n)$ 을 재귀로 정렬한 뒤 이어 붙인다. Hirschberg 가 1975 년에 최장 공통 부분수열에 대해 제안했다[^1].

```typescript
function hirschberg(s: string, t: string): string[] {
  if (s.length === 0) return [...t].map((c) => "insert " + c);
  if (s.length === 1) return alignOneChar(s, t); // 표 전체로 풀어도 O(n) 공간
  const h = Math.floor(s.length / 2);
  const F = lastRow(s.slice(0, h), t); // 길이 n+1
  const Brev = lastRow(reverse(s.slice(h)), reverse(t));
  let best = 0;
  for (let j = 0; j <= t.length; j++) {
    if (F[j] + Brev[t.length - j] < F[best] + Brev[t.length - best]) best = j;
  }
  return hirschberg(s.slice(0, h), t.slice(0, best)).concat(hirschberg(s.slice(h), t.slice(best)));
}
```

`lastRow` 는 편집 거리 문서의 한 행씩 계산하는 함수가 마지막 행 전체를 돌려주게 한 것이다.

예. 직관 절의 표에서 $h=3$ 이고 $j=3$ 이 고른 자리다. 다음 단계는 $(\mathtt{kit},\mathtt{sit})$ 과 $(\mathtt{ten},\mathtt{ting})$ 을 각각 같은 방법으로 자른다.

# 성질

## 자르는 자리의 정당성

정리. $\min_j\bigl(F(j)+B(j)\bigr)=D(s,t)$ 이고, 최솟값을 주는 $j$ 에서 자른 두 쪽의 최적 정렬을 이으면 $s$ 와 $t$ 의 최적 정렬이다[^1].

증명의 요지. $s$ 와 $t$ 의 어느 정렬이든 $s_h$ 까지의 연산과 그 뒤의 연산으로 나뉘고, 앞쪽은 $t$ 의 어떤 앞부분 $t_1\cdots t_j$ 를 만든다. 그래서 정렬의 비용은 $F(j)+B(j)$ 이상이고 $D(s,t)\ge\min_j(F(j)+B(j))$ 다. 거꾸로 어떤 $j$ 에서든 두 쪽의 정렬을 이으면 $s$ 와 $t$ 의 정렬이므로 $D(s,t)\le F(j)+B(j)$ 다.

## 시간과 공간

정리. Hirschberg 알고리즘은 $O(mn)$ 시간과 $O(m+n)$ 공간을 쓴다[^1].

증명의 요지. 크기 $m\times n$ 인 문제에서 두 행의 계산은 $O(mn)$ 이고, 두 하위 문제의 크기는 $(m/2)\times j$ 와 $(m/2)\times(n-j)$ 라 넓이의 합이 $mn/2$ 다. 단계마다 넓이가 반으로 줄어 넓이의 총합은 $2mn$ 이하이고, 전체 시간은 그 상수배다. 행은 한 번에 두 개만 들고, 재귀 깊이는 $\log_2 m$ 이며 결과 정렬의 길이는 $m+n$ 이하다.

표를 모두 두는 방법보다 시간은 두 배 정도 더 들지만, 공간은 $mn$ 에서 $m+n$ 으로 준다.

# 활용

생물정보학의 서열 정렬에 쓴다. Myers 와 Miller 는 간격(gap)을 여는 비용과 늘리는 비용을 따로 두는 정렬에 같은 분할정복을 적용해 선형 공간에 최적 정렬을 구했다[^2].

[^1]: D. S. Hirschberg, "A linear space algorithm for computing maximal common subsequences", Communications of the ACM 18 (1975), 341–343.
[^2]: E. W. Myers, W. Miller, "Optimal alignments in linear space", Computer Applications in the Biosciences 4 (1988), 11–17.

# 연관 문서

## 선수지식

- [편집 거리](edit-distance.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #computation #combinatorics
