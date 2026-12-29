# Z 알고리즘

# 개요

**Z 알고리즘(Z algorithm)** 은 문자열의 각 자리에서 시작하는 부분이 문자열의 맨 앞부분과 몇 글자 같은지를 모든 자리에 대해 선형 시간에 구하는 방법이다. 패턴 $\mathtt{aab}$ 가 본문 $\mathtt{xaabaab}$ 의 어디에 나오는지 찾으려면, 둘을 구분 글자로 이은 $\mathtt{aab.xaabaab}$ 에서 맨 앞과 세 글자가 같은 자리를 찾으면 된다. Z 알고리즘은 이미 맞춰 본 구간의 정보를 다시 써서 자리마다 처음부터 비교하지 않고 이 값을 모두 구한다.

# 직관

$S=\mathtt{aab.xaabaab}$ 의 자리를 $0$ 부터 센다. 자리 $i$ 마다 $S$ 의 맨 앞과 자리 $i$ 부터를 한 글자씩 비교해 같은 글자 수를 센다. 자리 $5$ 에서는 $\mathtt{aab}$ 세 글자가 같고, 넷째 글자에서 $\mathtt{.}$ 와 $\mathtt{a}$ 가 달라 멈춘다. 값이 $3$ 인 자리는 $5$ 와 $8$ 이고, 본문에서는 자리 $1$ 과 $4$ 다.

자리마다 처음부터 비교하면 $S=\mathtt{aaaaaaaa}$ 같은 문자열에서 자리 $i=1,\dots,7$ 마다 $8-i$ 번씩, 모두 $28$ 번 비교한다. 길이의 제곱에 비례한다.

자리 $5$ 에서 세 글자가 같았으므로 $S$ 의 자리 $5,6,7$ 은 자리 $0,1,2$ 와 같다. 그래서 자리 $6$ 에서 시작하는 비교는 구간 안에서는 자리 $1$ 에서 시작하는 비교와 같다. 자리 $1$ 의 값은 $1$ 이고 $6+1=7$ 이 구간의 끝 $8$ 보다 작으므로, 자리 $6$ 의 값도 비교 없이 $1$ 이다. 같은 이유로 자리 $7$ 의 값은 자리 $2$ 의 값 $0$ 이다.

구간의 끝까지 맞는다고 나올 때만 끝 너머의 글자를 새로 비교한다. 새로 맞는 글자마다 구간의 끝이 오른쪽으로 한 칸 가고 끝은 왼쪽으로 돌아오지 않으므로, 비교는 문자열 길이에 비례하는 횟수로 끝난다.

# 정의

## Z 배열

길이 $n$ 인 문자열 $S=s_0s_1\cdots s_{n-1}$ 의 **Z 배열(Z array)** 은 $1\le i\lt n$ 마다 $Z\lbrack i\rbrack$ 를 $S$ 와 $s_i s_{i+1}\cdots s_{n-1}$ 의 가장 긴 공통 접두사의 길이로 둔 배열이다. $Z\lbrack 0\rbrack$ 은 쓰지 않는다.

예. $S=\mathtt{aab.xaabaab}$ 의 Z 배열은 자리 $1$ 부터 $1,0,0,0,3,1,0,3,1,0$ 이다.

## Z 상자

$Z\lbrack i\rbrack\gt 0$ 인 자리 $i$ 의 구간 $\lbrack i,\thinspace i+Z\lbrack i\rbrack)$, 곧 자리 $i$ 부터 $i+Z\lbrack i\rbrack-1$ 까지를 Z 상자(Z-box)라 한다. Z 알고리즘은 지금까지 찾은 Z 상자 가운데 오른쪽 끝 $r$ 이 가장 큰 것 $\lbrack l,r)$ 을 기억해 두고, $i=1,\dots,n-1$ 의 순서로 다음을 한다. Gusfield 의 교재가 이 꼴로 정리했다[^1].

- $i\lt r$ 이면 $Z\lbrack i\rbrack$ 를 $\min(Z\lbrack i-l\rbrack,\thinspace r-i)$ 로 시작하고, $i\ge r$ 이면 $0$ 으로 시작한다.
- $i+Z\lbrack i\rbrack\ge r$ 이면, $i+Z\lbrack i\rbrack\lt n$ 이고 $s_{Z\lbrack i\rbrack}$ 와 $s_{i+Z\lbrack i\rbrack}$ 가 같은 동안 $Z\lbrack i\rbrack$ 를 늘린다.
- $i+Z\lbrack i\rbrack\gt r$ 이면 $l=i$, $r=i+Z\lbrack i\rbrack$ 로 바꾼다.

```typescript
function zArray(s: string): number[] {
  const n = s.length;
  const z: number[] = new Array(n).fill(0);
  let l = 0;
  let r = 0;
  for (let i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(z[i - l], r - i);
    if (i + z[i] >= r) {
      while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
      if (i + z[i] > r) {
        l = i;
        r = i + z[i];
      }
    }
  }
  return z;
}
```

예. 직관 절의 $S$ 에서 자리 $5$ 의 비교로 상자가 $\lbrack 5,8)$ 이 된다. 자리 $6$ 은 $\min(Z\lbrack 1\rbrack,\thinspace 2)=1$ 로 시작하고 $6+1\lt 8$ 이므로 비교하지 않는다. 자리 $8$ 은 $8\ge r$ 이라 $0$ 에서 시작해 세 글자를 비교하고, 상자가 $\lbrack 8,11)$ 로 바뀐다.

# 성질

## 선형 시간

정리. Z 알고리즘은 글자 비교를 $2n$ 번 이하로 하고 Z 배열을 $O(n)$ 시간에 구한다[^1].

증명의 요지. $i\lt r$ 이면 $s_i\cdots s_{r-1}=s_{i-l}\cdots s_{r-l-1}$ 이므로 $Z\lbrack i\rbrack\ge\min(Z\lbrack i-l\rbrack,\thinspace r-i)$ 다. $Z\lbrack i-l\rbrack\lt r-i$ 이면, 자리 $i-l+Z\lbrack i-l\rbrack$ 에서 어긋난 글자가 상자 안의 자리 $i+Z\lbrack i-l\rbrack$ 에도 그대로 있으므로 등호가 성립한다. 같다는 비교는 $r$ 이상인 자리의 글자에서만 일어나고, 그 수만큼 새 $r$ 이 옛 $r$ 보다 커진다. $r$ 은 줄지 않고 $r\le n$ 이므로 같다는 비교는 $n$ 번 이하다. 다르다는 비교는 자리마다 많아야 한 번이다.

## 문자열 검색

패턴 $P$ 와 본문 $T$ 에 없는 글자 $c$ 로 $S=PcT$ 를 만들면, $T$ 의 자리 $k$ 에서 $P$ 가 나오는 것은 $Z\lbrack\lvert P\rvert+1+k\rbrack=\lvert P\rvert$ 와 동치다. $c$ 가 $T$ 에 없으므로 Z 값은 $\lvert P\rvert$ 를 넘지 않는다. 그래서 모든 출현을 $O(\lvert P\rvert+\lvert T\rvert)$ 시간에 찾는다.

## 실패 함수와의 관계

[Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)의 실패 함수 $\pi$ 는 Z 배열에서 나온다. 길이 $q$ 접두사의 경계(border)의 길이가 $b\gt 0$ 인 것은 $i=q-b$ 에서 $i+Z\lbrack i\rbrack\ge q$ 인 것과 동치다. 그래서 $1\le i\lt q$ 에서 $i+Z\lbrack i\rbrack\ge q$ 인 가장 작은 $i$ 를 고르면 $\pi(q)=q-i$ 이고, 그런 $i$ 가 없으면 $\pi(q)=0$ 이다.

## 주기

$S$ 의 가장 짧은 주기는 $i+Z\lbrack i\rbrack=n$ 인 가장 작은 $i$ 이고, 그런 $i$ 가 없으면 $n$ 이다. $i+Z\lbrack i\rbrack=n$ 은 $s_j=s_{j+i}$ 가 모든 $j\lt n-i$ 에서 성립한다는 뜻이다.

예. $S=\mathtt{abcabcab}$ 은 $Z\lbrack 3\rbrack=5$ 이고 $3+5=8$ 이며 $i=1,2$ 에서는 $Z\lbrack i\rbrack=0$ 이므로 가장 짧은 주기는 $3$ 이다.

# 활용

[Boyer–Moore 알고리즘](boyer-moore.md)의 좋은 접미사 표를 만드는 데 쓴다. 패턴을 거꾸로 쓴 문자열의 Z 배열에서 패턴의 각 접미사가 패턴 안에 다시 나오는 가장 오른쪽 자리를 읽어, 표를 패턴 길이 $m$ 에 대해 $O(m)$ 시간에 만든다[^1].

[^1]: D. Gusfield, *Algorithms on Strings, Trees, and Sequences: Computer Science and Computational Biology*, Cambridge University Press (1997), 1 장과 2 장.

# 연관 문서

## 선수지식

- [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)

## 더 알아보기

- [Manacher 알고리즘](manacher-algorithm.md)

#algorithms #computation
