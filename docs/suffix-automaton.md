# 접미사 오토마톤

# 개요

**접미사 오토마톤(suffix automaton)** 은 본문의 접미사를 인식하는 가장 작은 결정적 유한 오토마타이고, 본문의 모든 부분문자열이 시작 상태에서 나가는 경로로 읽힌다. 본문 $\mathtt{abcbc}$ 에 $\mathtt{cb}$ 가 들어 있는지, $\mathtt{ca}$ 가 들어 있는지 묻는 질의가 많이 오면 질의마다 본문을 훑을 수 없고, 부분문자열을 모두 담은 트라이는 본문 길이의 제곱만큼 커진다. 접미사 오토마톤은 뒤에 이어 붙을 수 있는 글자열이 같은 부분문자열들을 한 상태로 합쳐 상태를 본문 길이의 두 배 아래로 줄이고, 패턴의 글자를 따라 전이하는 것만으로 질의에 답한다.

# 직관

본문 $\mathtt{abcbc}$ 의 비어 있지 않은 부분문자열은 $12$ 개다. 이것들을 모두 [트라이](tries.md)에 넣으면 뿌리를 합쳐 마디가 $13$ 개이고, 패턴을 뿌리에서부터 한 글자씩 따라가다 길이 끊기지 않으면 부분문자열이다. 본문의 글자가 모두 다르면 부분문자열이 $n(n+1)/2$ 개여서 마디 수가 본문 길이의 제곱으로 늘어난다.

트라이에서 $\mathtt c$ 의 마디와 $\mathtt{bc}$ 의 마디를 본다. $\mathtt c$ 는 본문의 셋째와 다섯째 글자에서 끝나고, $\mathtt{bc}$ 도 셋째와 다섯째 글자에서 끝난다. 끝나는 자리가 같으므로 두 문자열 뒤에 이어 붙어 다시 부분문자열이 되는 글자열도 $\mathtt b$, $\mathtt{bc}$ 로 같고, 두 마디 아래의 부분트리는 글자까지 똑같다.

그래서 끝나는 자리의 집합이 같은 부분문자열들을 한 상태로 합친다. $\mathtt{abcbc}$ 에서는 $13$ 개의 마디가 다음 여덟 상태로 줄어든다.

$$
\begin{aligned}&\lbrace\varepsilon\rbrace,\quad \lbrace \mathtt a\rbrace,\quad \lbrace \mathtt b\rbrace,\quad \lbrace \mathtt{ab}\rbrace,\quad \lbrace \mathtt c,\mathtt{bc}\rbrace,\quad \lbrace \mathtt{abc}\rbrace,\cr &\lbrace \mathtt{cb},\mathtt{bcb},\mathtt{abcb}\rbrace,\quad \lbrace \mathtt{cbc},\mathtt{bcbc},\mathtt{abcbc}\rbrace\end{aligned}
$$

합친 뒤에도 각 상태에서 글자 하나를 읽고 가는 상태는 하나로 정해진다. 그 결과가 결정적 유한 오토마타이고, 패턴을 시작 상태에서 따라가는 방법은 트라이에서와 같다.

# 정의

## endpos 동치류

본문을 $T=t\_1t\_2\cdots t\_n$ 이라 한다. 부분문자열 $u$ 의 **끝 자리 집합(endpos)** 은 $u$ 가 끝나는 자리의 집합이다.

$$
\mathrm{endpos}(u)=\lbrace i : t\_{i-\lvert u\rvert+1}\cdots t\_i=u\rbrace
$$

빈 문자열은 모든 자리 $0,1,\dots,n$ 에서 끝난다고 둔다. 두 부분문자열의 끝 자리 집합이 같으면 같은 **endpos 동치류(endpos equivalence class)** 에 넣는다.

예. $T=\mathtt{abcbc}$ 에서 $\mathrm{endpos}(\mathtt c)=\mathrm{endpos}(\mathtt{bc})=\lbrace 3,5\rbrace$ 이고 $\mathrm{endpos}(\mathtt{abc})=\lbrace 3\rbrace$ 이다. 그래서 $\mathtt c$ 와 $\mathtt{bc}$ 는 같은 동치류이고 $\mathtt{abc}$ 는 다른 동치류다.

## 접미사 오토마톤

본문 $T$ 의 **접미사 오토마톤** 은 다음 [유한 오토마타](finite-automata.md)다.

- 상태는 $T$ 의 부분문자열의 endpos 동치류다. 부분문자열 $u$ 의 동치류를 $\lbrack u\rbrack$ 라 쓴다.
- 시작 상태는 빈 문자열의 동치류 $\lbrack\varepsilon\rbrack$ 다.
- 글자 $a$ 에 대해 $ua$ 가 $T$ 의 부분문자열이면 $\delta(\lbrack u\rbrack,a)=\lbrack ua\rbrack$ 다. 부분문자열이 아니면 전이가 없다.
- 수용 상태는 $T$ 의 접미사를 담은 동치류다.

상태 $v$ 에 든 가장 긴 문자열의 길이를 $\mathrm{len}(v)$ 라 한다. 상태 $v$ 의 가장 긴 문자열에서 앞 글자를 하나씩 떼다 처음으로 다른 동치류에 드는 문자열이 나오면, 그 동치류를 $v$ 의 **접미사 링크(suffix link)** $\mathrm{link}(v)$ 라 한다. 시작 상태에는 접미사 링크가 없다.

예. $T=\mathtt{abcbc}$ 의 접미사 오토마톤은 직관 절의 여덟 상태로 된다.

| 상태 | 담긴 문자열 | endpos | len | link |
| --- | --- | --- | --- | --- |
| $s\_0$ | $\varepsilon$ | $\lbrace 0,\dots,5\rbrace$ | $0$ | 없음 |
| $s\_1$ | $\mathtt a$ | $\lbrace 1\rbrace$ | $1$ | $s\_0$ |
| $s\_2$ | $\mathtt b$ | $\lbrace 2,4\rbrace$ | $1$ | $s\_0$ |
| $s\_3$ | $\mathtt{ab}$ | $\lbrace 2\rbrace$ | $2$ | $s\_2$ |
| $s\_4$ | $\mathtt c$, $\mathtt{bc}$ | $\lbrace 3,5\rbrace$ | $2$ | $s\_0$ |
| $s\_5$ | $\mathtt{abc}$ | $\lbrace 3\rbrace$ | $3$ | $s\_4$ |
| $s\_6$ | $\mathtt{cb}$, $\mathtt{bcb}$, $\mathtt{abcb}$ | $\lbrace 4\rbrace$ | $4$ | $s\_2$ |
| $s\_7$ | $\mathtt{cbc}$, $\mathtt{bcbc}$, $\mathtt{abcbc}$ | $\lbrace 5\rbrace$ | $5$ | $s\_4$ |

전이는 다음 그림과 같이 아홉 개다. 접미사 $\mathtt c$, $\mathtt{bc}$, $\mathtt{cbc}$ 와 빈 문자열이 든 $s\_0$, $s\_4$, $s\_7$ 이 수용 상태다.

```mermaid
stateDiagram-v2
  direction LR
  s0 --> s1 : a
  s0 --> s2 : b
  s0 --> s4 : c
  s1 --> s3 : b
  s3 --> s5 : c
  s2 --> s4 : c
  s4 --> s6 : b
  s5 --> s6 : b
  s6 --> s7 : c
```

패턴 $\mathtt{cb}$ 는 $s\_0\to s\_4\to s\_6$ 으로 끝까지 읽히므로 부분문자열이다. 패턴 $\mathtt{ca}$ 는 $s\_4$ 에서 $\mathtt a$ 의 전이가 없으므로 부분문자열이 아니다.

# 성질

## 끝 자리 집합의 포함관계

정리. 부분문자열 $u,w$ 가 $\lvert u\rvert\le\lvert w\rvert$ 이고 $\mathrm{endpos}(u)\cap\mathrm{endpos}(w)$ 가 비어 있지 않으면, $u$ 는 $w$ 의 접미사이고 $\mathrm{endpos}(w)\subseteq\mathrm{endpos}(u)$ 다.

증명의 요지. 두 문자열이 같은 자리 $i$ 에서 끝나므로 짧은 $u$ 는 $w$ 의 마지막 $\lvert u\rvert$ 글자다. 그러면 $w$ 가 끝나는 자리마다 $u$ 도 끝난다.

따름정리. 상태 $v$ 에 든 문자열들은 가장 긴 문자열의 접미사들이고, 그 길이가 $\mathrm{len}(\mathrm{link}(v))+1$ 부터 $\mathrm{len}(v)$ 까지 빠짐없이 하나씩이다. 표의 $s\_6$ 은 길이 $2,3,4$ 의 $\mathtt{cb},\mathtt{bcb},\mathtt{abcb}$ 를 담고 $\mathrm{len}(s\_2)=1$ 이다.

## 최소성

정리. 접미사 오토마톤은 $T$ 의 접미사들의 언어를 인식하는 DFA(deterministic finite automaton) 가운데 상태가 가장 적다. 단, 부분문자열이 아닌 문자열이 가는 죽은 상태는 세지 않는다[^1].

증명의 요지. 이 언어의 Myhill–Nerode 동치관계에서 $x\equiv y$ 는 $xz$ 와 $yz$ 가 동시에 접미사가 되는 $z$ 들이 같다는 뜻이다. 부분문자열 $x$ 에 대해 $xz$ 가 접미사인 $z$ 들은 $x$ 가 끝나는 자리 $i$ 마다 $t\_{i+1}\cdots t\_n$ 이므로, 이 집합은 $\mathrm{endpos}(x)$ 로 정해지고 $\mathrm{endpos}(x)$ 를 정한다. 그래서 Myhill–Nerode 동치류가 endpos 동치류와 같고, 상태 수가 가장 적은 DFA 의 상태가 이 동치류들이다.

## 상태와 전이의 개수

정리. 길이 $n\ge 2$ 인 본문의 접미사 오토마톤은 상태가 $2n-1$ 개 이하다. $n\ge 3$ 이면 전이가 $3n-4$ 개 이하다[^1].

아래 구성에서 글자 하나를 덧붙일 때 상태가 하나나 둘 늘고 처음 두 글자에서는 하나씩만 늘므로, 상태는 $1+1+1+2(n-2)=2n-1$ 개 이하다. $\mathtt a$ 뒤에 $\mathtt b$ 를 $n-1$ 개 붙인 본문에서 상태 수가 $2n-1$ 이 되어 이 상한은 더 줄어들지 않는다.

## 온라인 선형 시간 구성

$T$ 의 접미사 오토마톤을 알 때 글자 $c$ 를 덧붙인 $Tc$ 의 접미사 오토마톤을 만든다. $T$ 전체가 든 상태를 $\mathrm{last}$ 라 한다.

1. 새 상태 $\mathrm{cur}$ 를 만들고 $\mathrm{len}(\mathrm{cur})=\mathrm{len}(\mathrm{last})+1$ 로 둔다. $Tc$ 전체가 이 상태에 든다.
2. $p=\mathrm{last}$ 에서 시작해 접미사 링크를 따라가며, $c$ 의 전이가 없는 상태마다 $c$ 의 전이를 $\mathrm{cur}$ 로 둔다. $c$ 의 전이가 이미 있는 상태 $p$ 를 만나면 멈춘다.
3. 그런 $p$ 가 없으면 $\mathrm{link}(\mathrm{cur})$ 는 시작 상태다.
4. $q=\delta(p,c)$ 라 한다. $\mathrm{len}(p)+1=\mathrm{len}(q)$ 이면 $\mathrm{link}(\mathrm{cur})=q$ 다.
5. 그렇지 않으면 $q$ 에는 새 자리 $n+1$ 에서 끝나지 않는 긴 문자열이 섞여 있다. $q$ 의 전이와 접미사 링크를 복사한 상태 $\mathrm{clone}$ 을 만들어 $\mathrm{len}(\mathrm{clone})=\mathrm{len}(p)+1$ 로 두고, $p$ 에서 접미사 링크를 따라가며 $c$ 의 전이가 $q$ 인 동안 그 전이를 $\mathrm{clone}$ 으로 바꾼다. 마지막으로 $\mathrm{link}(q)=\mathrm{link}(\mathrm{cur})=\mathrm{clone}$ 이다.

```typescript
type State = { len: number; link: number; next: { [c: string]: number } };

function suffixAutomaton(text: string): State[] {
  const st: State[] = [{ len: 0, link: -1, next: {} }];
  let last = 0;
  for (const c of text) {
    const cur = st.length;
    st.push({ len: st[last].len + 1, link: 0, next: {} });
    let p = last;
    while (p !== -1 && st[p].next[c] === undefined) {
      st[p].next[c] = cur;
      p = st[p].link;
    }
    if (p !== -1) {
      const q = st[p].next[c];
      if (st[p].len + 1 === st[q].len) {
        st[cur].link = q;
      } else {
        const clone = st.length;
        st.push({ len: st[p].len + 1, link: st[q].link, next: { ...st[q].next } });
        while (p !== -1 && st[p].next[c] === q) {
          st[p].next[c] = clone;
          p = st[p].link;
        }
        st[q].link = clone;
        st[cur].link = clone;
      }
    }
    last = cur;
  }
  return st;
}
```

정리. 알파벳 크기가 상수이면 이 구성은 전체 $O(n)$ 시간에 끝난다[^1].

증명의 요지. 2단계에서 더하는 전이는 상태와 전이의 개수 상한으로 모두 합쳐 $O(n)$ 개다. 5단계에서 전이를 바꾸는 반복의 횟수는 $\mathrm{last}$ 에서 시작하는 접미사 링크 사슬의 길이가 글자마다 얼마나 늘고 주는지로 상각하면 합이 $O(n)$ 이다.

## 접미사 링크 트리

접미사 링크를 간선으로 보면 상태들이 시작 상태를 뿌리로 한 트리를 이룬다. 끝 자리 집합의 포함관계에 따라 자식의 끝 자리 집합은 부모의 끝 자리 집합에 들어 있다. 이 트리는 뒤집은 본문의 접미사 트리(suffix tree)와 같은 모양이다[^1]. 접미사 트리와 [접미사 배열](suffix-arrays.md)은 서로 $O(n)$ 시간에 변환되므로, 접미사 오토마톤을 만들면 뒤집은 본문의 접미사 배열도 선형 시간에 얻는다.

# 활용

- 부분문자열 판정. 패턴 $P$ 를 시작 상태에서 따라가 전이가 끊기지 않으면 부분문자열이다. 질의 하나에 $O(\lvert P\rvert)$ 시간이 든다.
- 서로 다른 부분문자열의 수. 따름정리로 상태 $v$ 는 $\mathrm{len}(v)-\mathrm{len}(\mathrm{link}(v))$ 개의 문자열을 담으므로, 이것을 시작 상태 밖의 모든 상태에 대해 더한다. $\mathtt{abcbc}$ 에서는 $1+1+1+2+1+3+3=12$ 다. 접미사 배열에서는 LCP(longest common prefix) 배열로 같은 수를 센다.
- 출현 횟수. $\mathrm{endpos}(v)$ 의 크기는 접미사 링크 트리에서 $v$ 를 뿌리로 한 부분트리에 든 "처음 만든 상태"(복사본이 아닌 상태)의 개수다. 트리를 잎부터 훑어 모든 상태의 출현 횟수를 $O(n)$ 시간에 구한다.
- 두 문자열의 최장 공통 부분문자열. $S$ 의 접미사 오토마톤에서 $W$ 를 한 글자씩 읽고, 전이가 없으면 접미사 링크를 따라 물러나 다시 읽는다. 읽는 동안 유지한 일치 길이의 최댓값이 답이고 $O(\lvert S\rvert+\lvert W\rvert)$ 시간이 든다. [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)의 실패 함수가 하는 일을 접미사 링크가 한다.

[^1]: A. Blumer, J. Blumer, D. Haussler, A. Ehrenfeucht, M. T. Chen, J. Seiferas, "The smallest automaton recognizing the subwords of a text", Theoretical Computer Science 40 (1985), 31–55.

# 연관 문서

## 선수지식

- [유한 오토마타](finite-automata.md)
- [접미사 배열](suffix-arrays.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #data_structures #computation
