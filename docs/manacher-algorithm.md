# Manacher 알고리즘

# 개요

**Manacher 알고리즘(Manacher's algorithm)** 은 문자열의 모든 자리에 대해 그 자리를 가운데로 하는 가장 긴 회문의 길이를 선형 시간에 구하는 방법이다. 회문(palindrome)은 $\mathtt{abacaba}$ 처럼 거꾸로 읽어도 같은 문자열이다. $\mathtt{abacabax}$ 에서 가장 긴 회문 부분 문자열을 찾으려고 가운데 자리마다 양쪽으로 넓혀 보면, $\mathtt{aaaa\cdots}$ 같은 문자열에서는 비교가 길이의 제곱만큼 든다. Manacher 알고리즘은 큰 회문 안의 오른쪽 절반에서 왼쪽 절반의 결과를 거울로 옮겨 써서 이 비교를 줄인다.

# 직관

$S=\mathtt{abacabax}$ 의 자리를 $0$ 부터 센다. 자리 $3$ 의 $\mathtt{c}$ 를 가운데로 양쪽을 한 글자씩 넓히면 $\mathtt{aca}$, $\mathtt{bacab}$, $\mathtt{abacaba}$ 까지 맞고, 자리 $0$ 의 왼쪽에는 글자가 없어 멈춘다. 이 회문은 자리 $0$ 부터 $6$ 까지다.

이 회문을 자리 $3$ 에서 접으면 자리 $4,5,6$ 은 자리 $2,1,0$ 과 겹친다. 자리 $2$ 를 가운데로 하는 가장 긴 회문은 $\mathtt{a}$ 한 글자이고, 이 회문 양옆의 글자 $s_1$, $s_3$ 까지 큰 회문 안에 있다. 자리 $4$ 주변의 글자는 자리 $2$ 주변의 글자를 뒤집은 것이므로, 자리 $4$ 의 답도 한 글자이고 이를 확인하는 비교 한 번으로 끝난다.

자리 $1$ 의 가장 긴 회문은 $\mathtt{aba}$ 이고 왼쪽 끝이 큰 회문의 왼쪽 끝인 자리 $0$ 과 같다. 그래서 자리 $5$ 에는 $\mathtt{aba}$ 까지만 확실하고, 큰 회문 바깥인 자리 $7$ 부터는 새로 비교한다. 자리 $3$ 의 $\mathtt{c}$ 와 자리 $7$ 의 $\mathtt{x}$ 가 달라 자리 $5$ 의 답은 $\mathtt{aba}$ 다.

새로 비교해 맞는 글자는 큰 회문의 오른쪽 끝을 한 칸씩 밀고, 그 끝은 왼쪽으로 돌아오지 않는다. 그래서 비교 횟수는 문자열 길이에 비례한다.

# 정의

## 회문 반지름

길이 $n$ 인 문자열 $S=s_0\cdots s_{n-1}$ 의 자리 $i$ 에서 **회문 반지름(palindrome radius)** $d\lbrack i\rbrack$ 는 $s_{i-k}\cdots s_{i+k}$ 가 회문인 가장 큰 $k\ge 0$ 이다. 이 회문의 길이는 $2d\lbrack i\rbrack+1$ 이다.

예. $S=\mathtt{abacabax}$ 에서 $d$ 는 자리 $0$ 부터 $0,1,0,3,0,1,0,0$ 이다.

짝수 길이 회문은 글자 사이를 가운데로 한다. 글자 사이마다 $S$ 에 없는 글자를 끼운 문자열 $s_0\thinspace c\thinspace s_1\thinspace c\cdots c\thinspace s_{n-1}$ 에서 홀수 길이 회문을 구하면, 끼운 글자를 가운데로 하는 회문이 원래 문자열의 짝수 길이 회문에 대응한다.

## 알고리즘

Manacher 알고리즘은 지금까지 찾은 회문 가운데 오른쪽 끝 $r$ 이 가장 큰 것의 범위 $\lbrack l,r\rbrack$ 를 기억해 두고, $i=0,\dots,n-1$ 의 순서로 다음을 한다. Manacher 가 1975 년에 문자열의 가장 짧은 회문 접두사를 찾는 데 이 방법을 썼고[^1], 모든 자리의 회문 반지름을 구하는 꼴은 Apostolico, Breslauer, Galil 이 정리했다[^2].

- $i\le r$ 이면 거울 자리 $j=l+r-i$ 를 써서 $d\lbrack i\rbrack$ 를 $\min(d\lbrack j\rbrack,\thinspace r-i)$ 로 시작하고, $i\gt r$ 이면 $0$ 으로 시작한다.
- $s_{i-d\lbrack i\rbrack-1}$ 와 $s_{i+d\lbrack i\rbrack+1}$ 가 있고 같은 동안 $d\lbrack i\rbrack$ 를 늘린다.
- $i+d\lbrack i\rbrack\gt r$ 이면 $l=i-d\lbrack i\rbrack$, $r=i+d\lbrack i\rbrack$ 로 바꾼다.

```typescript
function palindromeRadii(s: string): number[] {
  const n = s.length;
  const d: number[] = new Array(n).fill(0);
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i], r - i);
    while (i - k - 1 >= 0 && i + k + 1 < n && s[i - k - 1] === s[i + k + 1]) k++;
    d[i] = k;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
  }
  return d;
}
```

예. 직관 절에서 자리 $3$ 이 끝나면 $\lbrack l,r\rbrack=\lbrack 0,6\rbrack$ 이다. 자리 $4$ 는 $\min(d\lbrack 2\rbrack,\thinspace 2)=0$ 으로 시작해 $s_3=\mathtt{c}$ 와 $s_5=\mathtt{b}$ 를 한 번 비교하고 멈춘다. 자리 $5$ 는 $\min(d\lbrack 1\rbrack,\thinspace 1)=1$ 로 시작해 $s_3$ 과 $s_7$ 을 한 번 비교한다.

# 성질

## 선형 시간

정리. Manacher 알고리즘은 글자 비교를 $2n$ 번 이하로 하고 회문 반지름을 모두 $O(n)$ 시간에 구한다[^2].

증명의 요지. $i\le r$ 이면 범위 $\lbrack l,r\rbrack$ 가 회문이므로 $i$ 의 주변은 $j$ 의 주변을 뒤집은 것이고, $d\lbrack i\rbrack\ge\min(d\lbrack j\rbrack,\thinspace r-i)$ 다. 같다는 비교가 나올 때마다 $i+d\lbrack i\rbrack$ 가 $r$ 을 넘어 늘고 $r\le n-1$ 이므로 같다는 비교는 $n$ 번 이하다. 다르다는 비교는 자리마다 많아야 한 번이다.

## 서로 다른 회문의 개수

정리. 길이 $n$ 인 문자열의 비어 있지 않은 회문 부분 문자열은 서로 다른 것이 $n$ 개 이하다[^3].

증명의 요지. 문자열에 글자를 하나 덧붙일 때 새로 생기는 회문은 끝을 포함하는 회문, 곧 회문 접미사다. 가장 긴 회문 접미사 $w$ 보다 짧은 회문 접미사 $u$ 는 회문 $w$ 의 접두사이기도 하므로 이미 앞에 나타나 있다. 그래서 새 회문은 많아야 $w$ 하나이고, 글자 $n$ 개에서 많아야 $n$ 개가 생긴다.

예. $\mathtt{abacabax}$ 의 서로 다른 회문은 한 글자짜리 넷과 $\mathtt{aba}$, $\mathtt{aca}$, $\mathtt{bacab}$, $\mathtt{abacaba}$ 의 $8$ 개다.

# 활용

가장 긴 회문 부분 문자열은 $2d\lbrack i\rbrack+1$ 이 가장 큰 자리 $i$ 에서 읽는다. 짝수 길이 회문까지 보려면 정의 절의 글자를 끼운 문자열에 적용한다. 양 끝에도 글자를 끼워 $c\thinspace s_0\thinspace c\cdots c\thinspace s_{n-1}\thinspace c$ 로 두면, 끼운 문자열의 회문 반지름이 그 자리를 가운데로 하는 원래 회문의 길이와 같다. $\mathtt{aab}$ 이면 $c\mathtt{a}c\mathtt{a}c\mathtt{b}c$ 의 두 $\mathtt{a}$ 사이 $c$ 에서 반지름이 $2$ 이고, 원래 회문 $\mathtt{aa}$ 의 길이가 $2$ 다. 회문 접두사와 회문 접미사의 길이도 끼운 문자열에서 회문이 왼쪽 끝이나 오른쪽 끝에 닿는 자리에서 읽으므로, 문자열의 앞이나 뒤에 글자를 가장 적게 붙여 회문으로 만드는 문제를 선형 시간에 푼다.

[^1]: G. Manacher, "A new linear-time 'on-line' algorithm for finding the smallest initial palindrome of a string", Journal of the ACM 22 (1975), 346–351.
[^2]: A. Apostolico, D. Breslauer, Z. Galil, "Parallel detection of all palindromes in a string", Theoretical Computer Science 141 (1995), 163–173.
[^3]: X. Droubay, J. Justin, G. Pirillo, "Episturmian words and some constructions of de Luca and Rauzy", Theoretical Computer Science 255 (2001), 539–553.

# 연관 문서

## 선수지식

- [Z 알고리즘](z-algorithm.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #computation #combinatorics
