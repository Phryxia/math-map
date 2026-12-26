# Aho–Corasick 알고리즘

# 개요

**Aho–Corasick 알고리즘(Aho–Corasick algorithm)** 은 여러 패턴이 글에 나오는 자리를 글을 한 번만 읽어 모두 찾는 문자열 검색 알고리즘이다. 금지어 천 개가 게시글에 들어 있는지 검사할 때 금지어마다 글을 처음부터 읽으면 글을 천 번 읽는다. 금지어들을 앞 글자가 같은 것끼리 묶은 나무 하나로 만들면, 글을 읽으며 나무를 따라 내려가 모든 금지어를 함께 비교할 수 있다. Aho–Corasick 알고리즘은 따라가던 길이 막힐 때 이미 읽은 글자의 끝부분과 맞는 다른 마디로 건너가는 연결을 나무에 미리 달아, 글을 다시 읽지 않는다.

# 직관

패턴 $\mathtt{he}, \mathtt{she}, \mathtt{his}, \mathtt{hers}$ 를 본문 $\mathtt{ushers}$ 에서 찾는다. 패턴마다 [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)을 따로 돌리면 본문을 네 번 읽는다. 패턴이 많으면 읽는 횟수가 패턴 수만큼 늘어난다.

네 패턴을 앞 글자가 같은 것끼리 묶은 나무인 [트라이](tries.md)를 만들고 본문을 따라 트라이를 내려간다. 첫 글자 $\mathtt u$ 로 시작하는 패턴은 없으므로 $\mathtt u$ 를 읽어도 뿌리에 머물고, $\mathtt{ush}$ 를 읽고 나면 $\mathtt{sh}$ 의 마디에 있고, 다음 글자 $\mathtt e$ 로 $\mathtt{she}$ 의 마디에 닿아 $\mathtt{she}$ 를 찾는다. $\mathtt{she}$ 의 접미사 $\mathtt{he}$ 도 패턴이므로 함께 보고한다.

다음 글자 $\mathtt r$ 은 $\mathtt{she}$ 아래에 간선이 없다. 지금까지 읽은 것의 접미사 가운데 트라이에 있는 가장 긴 것은 $\mathtt{he}$ 이므로 $\mathtt{he}$ 의 마디로 옮겨 $\mathtt r$ 과 $\mathtt s$ 를 읽고 $\mathtt{hers}$ 를 찾는다. 본문의 글자는 한 번씩만 읽는다.

# 정의

## 실패 링크

패턴 집합의 트라이에서 마디 $v$ 가 나타내는 문자열을 $w(v)$ 라 한다. 뿌리가 아닌 마디 $v$ 의 **실패 링크(failure link)** $f(v)$ 는, $w(v)$ 의 접미사이면서 $w(v)$ 자신이 아니고 트라이의 어떤 마디가 나타내는 문자열 가운데 가장 긴 것의 마디다. $v$ 가 뿌리의 자식이면 $f(v)$ 는 뿌리다.

직관 절의 트라이에서 $f(\mathtt{she})=\mathtt{he}$, $f(\mathtt{sh})=\mathtt h$ 이고, $\mathtt{hers}$ 와 $\mathtt{his}$ 의 접미사 가운데 트라이에 있는 가장 긴 것이 $\mathtt s$ 이므로 $f(\mathtt{hers})=f(\mathtt{his})=\mathtt s$ 다. 이 실패 링크는 Knuth–Morris–Pratt 알고리즘의 실패 함수(failure function)를 여러 패턴으로 넓힌 것이다.

트라이의 마디 가운데 나타내는 문자열이 패턴인 것에 **끝 표시** 를 해 둔다. 실패 링크만 따라가면 패턴이 아닌 마디도 지나므로, 보고할 마디로 바로 건너뛰는 링크를 따로 둔다. $v$ 에서 실패 링크를 따라가며 처음 만나는 끝 표시 있는 마디를 $v$ 의 **출력 링크(output link)** 라 한다. $w(v)$ 의 접미사인 패턴은 $v$ 자신과 출력 링크의 사슬에서 모두 나온다. $\mathtt{she}$ 의 출력 링크는 끝 표시가 있는 $f(\mathtt{she})=\mathtt{he}$ 이고, 직관 절에서 $\mathtt{she}$ 와 함께 $\mathtt{he}$ 를 보고할 때 따라간 연결이 이 출력 링크다.

## 구성

뿌리에서 너비 우선으로 마디를 차례로 처리한다. 마디 $v$ 에서 글자 $a$ 의 간선으로 자식 $u$ 가 있으면, $f(v)$ 에서 시작해 실패 링크를 따라가며 $a$ 의 간선이 있는 첫 마디 $x$ 를 찾고 $f(u)$ 를 그 간선의 끝으로 둔다. 그런 마디가 없으면 $f(u)$ 는 뿌리다. 너비 우선 순서에서 $f(v)$ 와 그 사슬은 $v$ 보다 얕으므로 이미 처리되어 있다. $f(u)$ 를 정한 뒤 $u$ 의 출력 링크는 $f(u)$ 에 끝 표시가 있으면 $f(u)$, 없으면 $f(u)$ 의 출력 링크로 둔다.

## 검색

본문을 한 글자씩 읽으며 트라이의 마디 $v$ 를 유지한다. 다음 글자 $a$ 의 간선이 $v$ 에 없으면 $v$ 를 $f(v)$ 로 옮기기를 간선이 있거나 뿌리에 닿을 때까지 되풀이하고, 간선이 있으면 따라간다. 옮긴 마디와 그 출력 링크의 사슬에서 끝 표시 있는 마디마다 패턴 하나를 보고한다.

```typescript
interface ACNode {
  next: Map<string, ACNode>;
  fail: ACNode | null;
  out: ACNode | null; // 출력 링크
  pattern: number; // 끝 표시, 없으면 -1
}

function search(root: ACNode, t: string, report: (pos: number, p: number) => void): void {
  let v = root;
  for (let i = 0; i < t.length; i++) {
    const a = t[i];
    while (v !== root && !v.next.has(a)) v = v.fail!;
    v = v.next.get(a) ?? root;
    for (let u: ACNode | null = v.pattern >= 0 ? v : v.out; u !== null; u = u.out) {
      report(i, u.pattern);
    }
  }
}
```

# 성질

## 검색 시간

본문 길이를 $n$, 패턴이 나타난 횟수를 $z$ 라 하자. 본문을 읽는 동안 상태가 바뀌는 횟수는 $2n$ 보다 적다[^1]. 알파벳이 고정되어 있어 자식 마디를 상수 시간에 찾을 수 있으면, 출력 링크로 보고하는 시간을 더해 검색은 $O(n+z)$ 시간이 든다.

증명의 요지. 마디의 깊이는 글자를 하나 읽을 때 많아야 $1$ 늘고, 실패 링크를 한 번 따라갈 때마다 $1$ 이상 준다. 깊이는 음수가 되지 않으므로 실패 링크를 따라가는 횟수의 합은 $n$ 이하다. 출력 링크의 사슬을 따라가면 만나는 마디마다 패턴을 하나씩 보고하므로, 따라간 사슬 길이의 합은 $z$ 다.

## 구성 시간

패턴들을 $P\_1,\dots,P\_k$, 길이의 합을 $L$ 이라 하자. 트라이와 실패 링크는 $L$ 에 비례하는 시간에 만든다[^1]. 출력 링크도 실패 링크를 구할 때 함께 정하면 같은 시간 안에 든다.

증명의 요지. 패턴 $P_j$ 의 경로 위의 마디들만 보면, 경로를 한 글자 내려갈 때 실패 링크가 가리키는 마디의 깊이는 많아야 $1$ 늘고, 사슬을 따라갈 때마다 $1$ 이상 준다. 그래서 $P_j$ 의 경로 위에서 따라가는 횟수의 합은 $\lvert P_j\rvert$ 이하이고, 패턴들에 대해 더하면 $L$ 이하다. 이 계산은 퍼텐셜을 깊이로 둔 [분할상환 분석](amortized-analysis.md)이다. 출력 링크는 구성 절의 규칙대로 마디마다 한 번에 정하므로 시간이 더 들지 않는다.

## 결정적 오토마타

검색 중에 실패 링크를 따라가는 일을 아예 없애려면 전이를 미리 계산해 둔다. 알파벳을 $\Sigma$ 라 하고, 마디마다 모든 글자 $a\in\Sigma$ 에 대해 전이 $\delta(v,a)$ 를 미리 채우면, 간선이 있으면 그 끝으로, 없으면 $\delta(f(v),a)$ 로, 뿌리에서는 뿌리로 두어 언어 $\Sigma^\ast(P_1\mid\cdots\mid P_k)$ 의 끝을 알아보는 [유한 오토마타](finite-automata.md)가 된다. 상태는 $L+1$ 개 이하이고, 표는 $O(L\lvert\Sigma\rvert)$ 칸이며, 검색에서 실패 링크를 따라가지 않는다. 패턴이 하나이면 이 오토마타는 Knuth–Morris–Pratt 알고리즘의 문자열 검색 오토마타와 같다.

# 활용

- 사전 검색. 금지어 거르기, 바이러스 서명 검사, 네트워크 침입 탐지처럼 고정된 패턴 사전으로 긴 입력을 훑는 일에 쓴다.
- 생물 서열. 유전체 서열에서 짧은 염기 서열 여러 개의 위치를 한 번에 찾는다.
- 서지 검색. 서지 목록에서 검색어 여러 개를 한 번에 찾는 데 쓴다[^1].

[^1]: A. V. Aho, M. J. Corasick, "Efficient string matching: an aid to bibliographic search", Communications of the ACM 18 (1975), 333–340.

# 연관 문서

## 선수지식

- [트라이](tries.md)
- [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #data_structures #computation
