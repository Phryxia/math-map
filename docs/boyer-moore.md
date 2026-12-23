# Boyer–Moore 알고리즘

# 개요

**Boyer–Moore 알고리즘(Boyer–Moore algorithm)** 은 패턴을 본문 위에 겹쳐 놓고 패턴의 오른쪽 끝부터 왼쪽으로 비교하며, 어긋난 글자를 보고 패턴을 여러 칸씩 건너뛰는 문자열 검색 방법이다. 문서에서 단어 하나를 찾을 때 본문의 글자를 하나씩 다 보면 본문 길이만큼 비교한다. Boyer–Moore 알고리즘은 본문의 글자가 패턴에 없으면 그 글자를 지나 패턴 길이만큼 한 번에 옮기므로, 본문의 글자 대부분을 보지 않고 지나간다.

# 직관

본문 $\mathtt{HERE.IS.A.SIMPLE.EXAMPLE}$ 에서 패턴 $\mathtt{EXAMPLE}$ 을 찾는다. 글자의 자리는 $0$ 부터 센다.

패턴을 본문의 자리 $0$ 에 겹치면 패턴의 끝 글자 $\mathtt{E}$ 아래에 본문의 $\mathtt{S}$ 가 온다. $\mathtt{S}$ 는 패턴에 없으므로, 패턴의 어느 글자도 이 $\mathtt{S}$ 와 겹치는 동안은 맞을 수 없다. 그래서 패턴을 $\mathtt{S}$ 너머로 $7$ 칸 옮긴다.

자리 $7$ 에서는 끝 글자 아래에 $\mathtt{P}$ 가 온다. $\mathtt{P}$ 는 패턴의 자리 $4$ 에 있으므로 그 $\mathtt{P}$ 를 본문의 $\mathtt{P}$ 아래로 맞추도록 $2$ 칸 옮긴다. 이 표는 어긋난 글자만 보고 옮긴 경우다. 다음 정렬부터 끝까지는 다음 표와 같다.

| 정렬 자리 | 비교한 글자 수 | 어긋난 본문 글자 | 옮긴 칸 수 |
| --------- | -------------- | ---------------- | ---------- |
| 0         | 1              | S                | 7          |
| 7         | 1              | P                | 2          |
| 9         | 5              | I                | 3          |
| 12        | 1              | X                | 5          |
| 17        | 7              | 일치             |            |

비교는 모두 $15$ 번이다. 패턴을 한 칸씩 옮기면 정렬 자리 $0$ 부터 $17$ 까지 $18$ 번 겹쳐 보아야 하는데, 여기서는 $5$ 번만 겹쳤다.

# 정의

## 정렬과 비교

길이 $n$ 인 본문 $T=t_0\cdots t_{n-1}$ 과 길이 $m$ 인 패턴 $P=p_0\cdots p_{m-1}$ 에서, 정렬 자리 $s$ 는 $p_i$ 를 $t_{s+i}$ 에 겹친 것이다. Boyer–Moore 알고리즘은 $i=m-1,m-2,\dots$ 의 순서로 $p_i$ 와 $t_{s+i}$ 를 비교하고, 모두 같으면 자리 $s$ 를 보고한다. 처음 어긋나는 자리를 $j$ 라 하면 아래 두 규칙이 주는 이동 가운데 큰 쪽만큼 $s$ 를 늘린다. Boyer 와 Moore 가 1977 년에 제안했다[^1].

## 나쁜 글자 규칙

글자 $c$ 에 대해 $\mathrm{last}(c)$ 를 $P$ 에서 $c$ 가 나오는 가장 오른쪽 자리로 두고, 나오지 않으면 $-1$ 로 둔다. 어긋난 본문 글자가 $c=t_{s+j}$ 일 때 **나쁜 글자 규칙(bad character rule)** 의 이동은 다음과 같다.

$$
\max\bigl(1,\thinspace j-\mathrm{last}(c)\bigr)
$$

예. 직관 절의 패턴에서 $\mathrm{last}(\mathtt{E})=6$, $\mathrm{last}(\mathtt{P})=4$, $\mathrm{last}(\mathtt{X})=1$ 이고 $\mathrm{last}(\mathtt{S})=-1$ 이다. 자리 $0$ 에서 $j=6$, $c=\mathtt{S}$ 이므로 이동은 $7$ 이다. 자리 $9$ 에서는 $j=2$, $c=\mathtt{I}$ 이므로 이동은 $3$ 이다.

## 좋은 접미사 규칙

어긋나기 전에 맞은 부분 $u=p_{j+1}\cdots p_{m-1}$ 을 일치한 접미사라 한다. **좋은 접미사 규칙(good suffix rule)** 은 패턴을 다음 두 경우 가운데 먼저 성립하는 것에 맞추는 가장 작은 이동을 준다.

- $P$ 안의 다른 자리에 $u$ 가 다시 나오고 그 바로 앞 글자가 $p_j$ 와 다르면, 그 가운데 가장 오른쪽의 $u$ 를 본문의 $u$ 아래로 맞춘다.
- 그런 자리가 없으면, $u$ 의 접미사이면서 $P$ 의 접두사인 가장 긴 문자열 $v$ 를 본문의 $u$ 의 끝에 맞춘다. 이동은 $m-\lvert v\rvert$ 다.

둘째 경우의 $v$ 는 $P$ 의 경계(border)이므로 [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)의 실패 함수로 구한다. 첫째 경우는 거꾸로 쓴 패턴의 실패 함수로 구하므로, 이동 표 전체를 $O(m)$ 시간에 만든다.

예. 직관 절의 자리 $9$ 에서 일치한 접미사는 $u=\mathtt{MPLE}$ 이다. $\mathtt{MPLE}$ 는 패턴의 다른 자리에 없고, 그 접미사 가운데 패턴의 접두사인 가장 긴 것은 $\mathtt{E}$ 다. 이동은 $7-1=6$ 이고 나쁜 글자 규칙의 $3$ 보다 크므로, 두 규칙을 함께 쓰면 자리 $9$ 에서 자리 $15$ 로 간다.

# 성질

## 최선의 경우

정리. 본문의 글자가 모두 패턴에 없으면 정렬마다 비교가 한 번이고 이동이 $m$ 이므로, 비교 횟수는 $\lfloor n/m\rfloor$ 이다.

패턴이 길수록 비교가 줄어든다. Knuth–Morris–Pratt 알고리즘은 본문의 글자를 하나도 건너뛰지 않으므로 이런 경우에도 $n$ 번 이상 비교한다.

## 최악의 경우

정리. 패턴의 첫 출현을 찾거나 출현이 없을 때, Boyer–Moore 알고리즘의 비교 횟수는 $3n$ 이하다[^2].

모든 출현을 찾도록 일치 뒤에도 계속 옮기면 원래 판은 $P=\mathtt{a}^m$, $T=\mathtt{a}^n$ 에서 정렬마다 $m$ 번 비교해 $\Theta(nm)$ 이 걸린다. Galil 은 일치를 찾은 뒤 이미 맞았다고 아는 앞부분을 다시 비교하지 않는 규칙을 더해 이 경우도 $O(n+m)$ 으로 만들었다[^3].

## Horspool 판

Horspool 은 좋은 접미사 규칙을 버리고, 나쁜 글자 규칙의 글자를 어긋난 글자 대신 정렬의 끝에 놓인 본문 글자 $t_{s+m-1}$ 로 바꾸었다[^4]. 이동은 $p_0\cdots p_{m-2}$ 에서 그 글자가 나오는 가장 오른쪽 자리를 $m-1$ 에서 뺀 값이고, 나오지 않으면 $m$ 이다. 표가 글자마다 값 하나라서 $O(m+\sigma)$ 시간에 만든다. $\sigma$ 는 글자 종류의 수다.

# 활용

패턴 여러 개를 찾을 때 [Aho–Corasick 알고리즘](aho-corasick.md)은 글자를 건너뛰지 않고 모든 패턴을 한 번에 본다. Commentz-Walter 알고리즘(Commentz-Walter algorithm)은 패턴들을 거꾸로 넣은 [트라이](tries.md)에 나쁜 글자 규칙과 좋은 접미사 규칙을 옮겨, 패턴 여러 개에서도 본문의 글자를 건너뛴다[^5].

[^1]: R. S. Boyer, J. S. Moore, "A fast string searching algorithm", Communications of the ACM 20 (1977), 762–772.
[^2]: R. Cole, "Tight bounds on the complexity of the Boyer–Moore string matching algorithm", SIAM Journal on Computing 23 (1994), 1075–1091.
[^3]: Z. Galil, "On improving the worst case running time of the Boyer–Moore string matching algorithm", Communications of the ACM 22 (1979), 505–508.
[^4]: R. N. Horspool, "Practical fast searching in strings", Software: Practice and Experience 10 (1980), 501–506.
[^5]: B. Commentz-Walter, "A string matching algorithm fast on the average", Automata, Languages and Programming (ICALP 1979), Lecture Notes in Computer Science 71, Springer (1979), 118–132.

# 연관 문서

## 선수지식

- [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #computation
