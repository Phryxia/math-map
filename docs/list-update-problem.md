# 목록 갱신 문제

# 개요

**목록 갱신 문제(list update problem)** 는 항목들을 한 줄로 늘어놓은 목록에서 요청된 항목을 앞에서부터 찾을 때, 찾을 때마다 목록의 순서를 어떻게 바꿔야 찾는 비용의 합이 작은지를 묻는 문제다. 전화번호 목록을 위에서부터 훑어 이름을 찾는다면 자주 거는 사람이 위에 있을수록 빨리 찾지만, 앞으로 누구에게 자주 걸지는 미리 모른다. 찾은 항목을 맨 앞으로 옮기는 규칙 하나로, 앞으로의 요청을 모두 아는 최선의 순서 바꾸기와 비교해 비용이 두 배를 넘지 않게 할 수 있다.

# 직관

목록이 $a, b, c$ 순서이고 요청이 $c, c, c, c$ 로 온다. 앞에서부터 찾으므로 $c$ 를 한 번 찾는 데 비교 $3$ 번이 든다. 순서를 그대로 두면 비용은 $3\cdot 4=12$ 다.

찾은 항목을 맨 앞으로 옮기면 첫 요청에 $3$ 이 들고 목록이 $c, a, b$ 가 된다. 남은 세 요청은 $1$ 씩 들어 비용은 $3+3\cdot 1=6$ 이다.

같은 규칙이 손해를 보는 요청도 있다. 목록 $a, b, c$ 에 요청이 $c, b, a, c, b, a$ 로 오면, $c$ 를 앞으로 옮긴 목록 $c, a, b$ 에서 $b$ 가 맨 뒤에 있고, $b$ 를 옮긴 목록 $b, c, a$ 에서는 $a$ 가 맨 뒤에 있다. 요청마다 $3$ 이 들어 비용은 $18$ 이다. 순서를 그대로 두면 한 바퀴에 $3+2+1=6$ 이 들어 비용은 $12$ 다.

두 목록이 얼마나 다른지를 순서가 엇갈린 항목 쌍의 수로 센다. 맨 앞으로 옮기는 규칙이 비싼 요청을 만나면 그 요청이 엇갈린 쌍을 많이 없앤다. 이 수를 [분할상환 분석](amortized-analysis.md)의 퍼텐셜로 쓰면, 어떤 요청이 와도 이 규칙의 비용이 최선의 두 배를 넘지 않는다는 것이 증명된다.

# 정의

## 목록 갱신 문제

항목 $n$ 개를 한 줄로 늘어놓은 목록과 요청열 $\sigma=\sigma_1\sigma_2\cdots\sigma_m$ 이 주어진다. 각 요청 $\sigma_t$ 는 항목 하나다. 목록의 $i$ 번째 자리에 있는 항목을 요청받으면 비용 $i$ 를 낸다.

요청받은 항목은 비용 없이 목록의 더 앞 아무 자리로 옮길 수 있다. 이 이동을 무료 교환(free exchange)이라 한다. 그 밖에 이웃한 두 항목을 맞바꾸면 한 번에 비용 $1$ 을 낸다. 이 맞바꿈을 유료 교환(paid exchange)이라 한다.

[온라인 알고리즘](online-algorithms.md)은 $\sigma_t$ 를 받을 때 그 뒤의 요청을 모른다. $\mathrm{OPT}(\sigma)$ 는 요청열 전체를 미리 알고 같은 처음 목록에서 시작하는 알고리즘이 낼 수 있는 가장 작은 비용이다.

예. 직관 절의 요청열 $c, c, c, c$ 에서 $\mathrm{OPT}$ 는 첫 요청 뒤 $c$ 를 맨 앞으로 옮기는 것과 같아 $6$ 이다.

## 맨 앞으로 옮기기

**맨 앞으로 옮기기(move-to-front, MTF)** 는 요청받은 항목을 무료 교환으로 목록의 맨 앞으로 옮기는 규칙이다. 다른 항목의 상대 순서는 바꾸지 않는다.

```javascript
// list: 항목의 배열, x: 요청된 항목. 비용은 x 의 자리(1부터 센다)
function moveToFront(list, x) {
  const i = list.indexOf(x);
  list.splice(i, 1);
  list.unshift(x);
  return i + 1;
}
```

예. 직관 절에서 $c, c, c, c$ 의 비용은 $6$, $c, b, a, c, b, a$ 의 비용은 $18$ 이다.

## 다른 규칙

- 맞바꾸기(transpose)는 요청받은 항목을 바로 앞 항목과 맞바꾼다.
- 빈도 세기(frequency count)는 항목마다 요청 횟수를 세어 두고, 목록을 횟수가 큰 순서로 유지한다.

## 엇갈린 쌍

두 목록 $L$ 과 $L'$ 이 같은 항목들로 되어 있을 때, 항목 쌍 $\lbrace x, y\rbrace$ 가 $L$ 에서는 $x$ 가 앞이고 $L'$ 에서는 $y$ 가 앞이면 그 쌍을 **엇갈린 쌍(inversion)** 이라 한다.

예. $L=(c, a, b)$ 와 $L'=(a, b, c)$ 의 엇갈린 쌍은 $\lbrace a, c\rbrace$ 와 $\lbrace b, c\rbrace$ 둘이다.

# 성질

## Sleator–Tarjan 정리

정리. 모든 요청열 $\sigma$ 에서 다음이 성립한다[^1].

$$
\mathrm{MTF}(\sigma)\le 2\cdot\mathrm{OPT}(\sigma)-m
$$

그러므로 MTF 는 $2$ 경쟁적이다.

증명의 요지. 최적 알고리즘의 목록과 MTF 의 목록 사이의 엇갈린 쌍의 수를 퍼텐셜 $\Phi$ 로 둔다. 두 목록이 같은 데서 시작하므로 처음 값은 $0$ 이고, $\Phi\ge 0$ 이다.

항목 $x$ 가 MTF 목록의 $k$ 번째, 최적 목록의 $i$ 번째에 있다. MTF 목록에서 $x$ 앞에 있는 항목 가운데 최적 목록에서도 $x$ 앞에 있는 것이 $p$ 개, 최적 목록에서는 $x$ 뒤에 있는 것이 $q$ 개다. 그러면 $p+q=k-1$ 이고 $p\le i-1$ 이다.

$x$ 를 맨 앞으로 옮기면 앞의 $p$ 개와는 새로 엇갈리고 뒤의 $q$ 개와는 엇갈림이 풀린다. 분할상환 비용은 다음과 같다.

$$
k+p-q=2p+1\le 2i-1
$$

최적 알고리즘이 $x$ 를 무료 교환으로 앞으로 옮기면, $x$ 가 MTF 목록의 맨 앞에 있으므로 엇갈린 쌍이 늘지 않는다. 유료 교환 한 번은 $\Phi$ 를 많아야 $1$ 늘리고 최적 알고리즘에 비용 $1$ 을 지운다. 이를 모두 더하면 MTF 의 비용은 요청마다 $2i-1$ 을, 유료 교환마다 $1$ 을 더한 값 이하이고, 이 값은 $2\cdot\mathrm{OPT}(\sigma)-m$ 이하다.

## 결정적 알고리즘의 하한

정리. 결정적 온라인 알고리즘은 항목이 $n$ 개일 때 다음보다 작은 경쟁비를 얻지 못한다[^2].

$$
2-\frac{2}{n+1}
$$

증명의 요지. 상대는 매번 알고리즘의 목록에서 맨 뒤에 있는 항목을 요청한다. 알고리즘은 요청마다 $n$ 을 내고 $m$ 번에 $mn$ 을 낸다.

한편 처음 목록을 $n!$ 가지 순서 가운데 하나로 바꾸고 그대로 두는 알고리즘을 생각한다. 순서를 고르게 고르면 한 요청의 기대 비용은 $(n+1)/2$ 이므로, 어떤 순서는 요청열 전체에 $m(n+1)/2$ 이하를 낸다. 순서를 바꾸는 유료 교환은 $n(n-1)/2$ 번 이하이고 $m$ 에 매이지 않으므로, $m$ 이 커지면 비가 $2n/(n+1)$ 에 다가간다.

$n=3$ 이면 하한은 $3/2$ 이고, 직관 절의 $c, b, a, c, b, a$ 에서 MTF 와 고정 순서의 비 $18/12$ 가 이 값이다.

## 맞바꾸기와 빈도 세기

맞바꾸기와 빈도 세기는 어떤 상수 $c$ 에 대해서도 $c$ 경쟁적이 아니다[^2]. 맞바꾸기에서는 목록의 마지막 두 항목을 번갈아 요청하면 두 항목이 서로 자리만 바꾸어 요청마다 $n$ 을 낸다. 최적 알고리즘은 두 항목을 처음 두 요청에서 맨 앞으로 옮기고 그 뒤 요청마다 $2$ 이하를 낸다.

## 무작위 알고리즘

- BIT 알고리즘은 항목마다 비트 하나를 고르게 무작위로 정해 두고, 요청받을 때마다 그 비트를 뒤집어 $1$ 이 되면 맨 앞으로 옮긴다. 기대 비용의 경쟁비는 $7/4$ 이다[^3].
- BIT 와 TIMESTAMP 알고리즘을 확률로 섞은 COMB 알고리즘은 경쟁비 $1.6$ 을 얻는다[^4].
- 무작위 알고리즘의 경쟁비는 $1.5$ 보다 작을 수 없다[^5].

## 오프라인 최적의 계산

요청열 전체가 주어질 때 $\mathrm{OPT}(\sigma)$ 를 구하는 문제는 [NP-완전성](np-completeness.md)의 뜻에서 NP-어렵다(NP-hard)[^6].

# 활용

- 압축. [Burrows–Wheeler 변환](burrows-wheeler-transform.md) 뒤의 앞으로 옮기기 부호화(move-to-front coding)는 각 글자를 MTF 목록에서의 자리로 바꾼다. 최근에 나온 글자가 작은 수가 되므로 같은 글자가 몰린 문자열이 작은 수의 열이 된다. Bentley, Sleator, Tarjan, Wei 가 이 부호화를 국소 적응 압축(locally adaptive compression)으로 제안했다[^7].
- 자기 조정 자료구조. 해시 표의 각 칸에 매단 연결 목록을 MTF 로 유지하면 자주 찾는 키가 앞에 온다. [Splay 트리](splay-trees.md)는 찾은 키를 뿌리로 올리는 같은 생각을 이진 탐색 트리에 적용한 것이고, Sleator 와 Tarjan 이 같은 퍼텐셜 방법으로 분석했다.
- 경쟁 분석. Sleator–Tarjan 정리는 [온라인 알고리즘](online-algorithms.md)의 페이지 교체 결과와 같은 논문에 실린 경쟁 분석의 첫 결과다[^1].

[^1]: D. D. Sleator, R. E. Tarjan, "Amortized efficiency of list update and paging rules", Communications of the ACM 28 (1985), 202–208.
[^2]: A. Borodin, R. El-Yaniv, *Online Computation and Competitive Analysis*, Cambridge University Press (1998), 1장.
[^3]: N. Reingold, J. Westbrook, D. D. Sleator, "Randomized competitive algorithms for the list update problem", Algorithmica 11 (1994), 15–32.
[^4]: S. Albers, B. von Stengel, R. Werchner, "A combined BIT and TIMESTAMP algorithm for the list update problem", Information Processing Letters 56 (1995), 135–139.
[^5]: B. Teia, "A lower bound for randomized list update algorithms", Information Processing Letters 47 (1993), 5–9.
[^6]: C. Ambühl, "Offline list update is NP-hard", Algorithms – ESA 2000, Lecture Notes in Computer Science 1879 (2000), 42–51.
[^7]: J. L. Bentley, D. D. Sleator, R. E. Tarjan, V. K. Wei, "A locally adaptive data compression scheme", Communications of the ACM 29 (1986), 320–330.

# 연관 문서

## 선수지식

- [온라인 알고리즘](online-algorithms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #computation #data_structures
