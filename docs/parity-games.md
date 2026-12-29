# 패리티 게임

# 개요

**패리티 게임(parity game)** 은 두 사람이 그래프 위에서 말 하나를 끝없이 옮기고, 끝없이 되풀이해 지나간 칸에 적힌 수 가운데 가장 큰 것이 짝수인지 홀수인지로 승자를 정하는 게임이다. 제어 프로그램을 만들 때는 환경이 무엇을 하든 요구를 지키는 선택 규칙이 있는지를 묻는데, 프로그램과 환경이 번갈아 상태를 옮기는 이 상황이 패리티 게임 하나로 적힌다. 패리티 게임에서는 이긴 쪽이 언제나 지금 칸만 보고 다음 칸을 고르는 규칙으로 이길 수 있고, 각 칸에서 누가 이기는지는 가장 큰 수의 칸부터 떼어 내는 되풀이 계산으로 구한다.

# 직관

칸 셋 $a,b,c$ 로 된 그래프에서 말을 옮긴다. $a$ 에서는 0번 사람이 $b$ 나 $c$ 로 옮기고, $b$ 와 $c$ 에서는 1번 사람이 $a$ 로 돌려보내거나 그 자리에 둔다. 칸에는 우선순위 $a$ 에 $1$, $b$ 에 $2$, $c$ 에 $3$ 이 적혀 있다. 말이 끝없이 움직인 뒤 무한히 자주 지나간 칸의 우선순위 가운데 가장 큰 것이 짝수이면 0번이, 홀수이면 1번이 이긴다.

아래 그림에서 원은 0번이, 네모는 1번이 말을 옮기는 칸이고 화살표가 옮길 수 있는 방향이다.

![가운데 원 a 에서 왼쪽 네모 b 와 오른쪽 네모 c 로 가는 화살표, b 와 c 에서 a 로 돌아오는 화살표, b 와 c 의 자기 고리가 있는 게임 그래프](figures/parity-games-arena.svg)

0번이 $a$ 에서 $c$ 로 옮기면 1번은 말을 $c$ 에 계속 둔다. 무한히 지나간 우선순위는 $3$ 하나이므로 1번이 이긴다.

0번이 $a$ 에서 언제나 $b$ 로 옮기면 판에 나오는 칸은 $a$ 와 $b$ 뿐이다. $a$ 다음에는 반드시 $b$ 가 오므로 $b$ 를 무한히 지나고, 가장 큰 우선순위는 $2$ 다. 그래서 0번이 $a$ 에서 이기고, 이기는 규칙은 지금 칸이 $a$ 이면 $b$ 로 옮긴다는 것 하나다.

일반적인 그래프에서는 가장 큰 우선순위의 칸부터 본다. 위 그래프에서는 $c$ 의 $3$ 이 가장 크고 홀수이므로 1번은 말을 $c$ 로 끌고 가려 한다. 1번이 말을 반드시 $c$ 에 닿게 할 수 있는 칸은 $c$ 뿐이다. $a$ 에서는 0번이 $b$ 로 피할 수 있다.

그래서 $c$ 를 떼어 낸 그래프 $a,b$ 를 따로 푼다. 남은 그래프에서는 $b$ 의 $2$ 가 가장 크고, 0번은 $a$ 에서도 말을 $b$ 로 보낼 수 있으므로 두 칸 모두에서 이긴다. 원래 그래프로 돌아오면 1번은 $c$ 에서 말을 $c$ 에 계속 두어 이긴다. 승리 영역은 0번이 $\lbrace a,b\rbrace$, 1번이 $\lbrace c\rbrace$ 이다.

# 정의

## 게임과 승리 조건

**패리티 게임** 은 $G=(V_0,V_1,E,\Omega)$ 다. $V=V_0\cup V_1$ 은 서로 겹치지 않는 두 집합의 합으로 된 유한한 칸의 집합이고, $V_i$ 는 $i$ 번 사람이 말을 옮기는 칸이다. $E\subseteq V\times V$ 는 모든 칸에서 나가는 화살표가 하나 이상 있는 관계이고, $\Omega:V\to\mathbb N$ 은 **우선순위 함수(priority function)** 다.

**판(play)** 은 모든 $k$ 에서 $(v_k,v_{k+1})\in E$ 인 무한열 $v_0v_1v_2\cdots$ 이다. 판에 무한히 자주 나오는 칸의 우선순위 가운데 가장 큰 것이 짝수이면 0번이, 홀수이면 1번이 그 판을 이긴다.

직관 절의 게임은 $V_0=\lbrace a\rbrace$, $V_1=\lbrace b,c\rbrace$ 이고, 화살표는 $a\to b$, $a\to c$, $b\to a$, $b\to b$, $c\to a$, $c\to c$ 이며, $\Omega(a)=1$, $\Omega(b)=2$, $\Omega(c)=3$ 이다. 판 $acacac\cdots$ 에 무한히 나오는 우선순위는 $1$ 과 $3$ 이므로 1번이 이긴다.

## 전략과 승리 영역

$i$ 번 사람의 **전략(strategy)** 은 $V_i$ 의 칸에서 끝나는 유한한 판의 앞부분마다, 끝 칸에서 나가는 화살표를 따라 다음 칸을 정하는 함수다. 다음 칸이 지금 칸에만 달린 전략, 곧 모든 $v\in V_i$ 에서 $(v,\sigma(v))\in E$ 인 $\sigma:V_i\to V$ 를 **위치 전략(positional strategy)** 이라 한다. 칸 $v$ 에서 시작해 상대가 어떻게 두든 판을 이기게 하는 $i$ 번의 전략이 있으면 $v$ 가 $i$ 번의 **승리 영역(winning region)** $W_i$ 에 속한다.

직관 절의 $\sigma(a)=b$ 가 0번의 위치 전략이고, $a$ 와 $b$ 에서 이 전략을 따르면 0번이 이기므로 $W_0=\lbrace a,b\rbrace$ 이다.

## 끌개

칸의 집합 $U$ 에 대한 $i$ 번의 **끌개(attractor)** $\mathrm{Attr}\_i(U)$ 는 $i$ 번이 상대가 어떻게 두든 말을 $U$ 에 닿게 할 수 있는 칸 전체다. $U$ 에서 시작해 다음 두 종류의 칸을 더하는 일을 더 더할 것이 없을 때까지 되풀이한다.

- $V_i$ 의 칸 가운데 지금 집합으로 가는 화살표가 하나라도 있는 칸.
- 상대의 칸 가운데 나가는 화살표가 모두 지금 집합으로 가는 칸.

직관 절에서 $\mathrm{Attr}\_1(\lbrace c\rbrace)=\lbrace c\rbrace$ 다. $a$ 는 0번의 칸이고 $b$ 로 가는 화살표가 있으며, $b$ 는 1번의 칸이지만 $c$ 로 가는 화살표가 없다.

# 성질

## 위치 결정성

모든 패리티 게임에서 $W_0\cup W_1=V$ 이고, 두 사람 모두 자기 승리 영역 전체에서 이기는 위치 전략을 가진다.[^1] [결정성](determinacy.md)이 어느 한쪽에 필승 전략이 있다는 성질이라면, 패리티 게임에서는 그 전략을 지금 칸만 보는 꼴로 고를 수 있다.

증명은 아래 Zielonka 알고리즘의 정당성 증명과 같다. 가장 큰 우선순위의 칸에 대한 끌개를 떼어 낸 나머지 게임에 귀납 가정을 쓰고, 끌개 안의 자기 칸에서는, 끌개를 만들 때 그 칸보다 먼저 더해진 칸으로 가는 화살표를 고르는 위치 전략을 쓴다. 그러면 말이 끌개를 만든 순서를 거슬러 내려가 $U$ 에 닿는다.

## Zielonka 알고리즘

말이 가장 큰 우선순위 $p$ 의 칸을 무한히 지나면 이기는 사람을 $i$ 라 한다. $p$ 가 짝수이면 $i=0$, 홀수이면 $i=1$ 이다. 그 칸들의 끌개를 떼어 낸 게임을 되풀이해 풀고, 상대가 이긴 영역이 있으면 그 영역의 상대 끌개를 떼어 다시 푼다.[^2]

```javascript
// game: { V, owner(v), succ(v), priority(v) }. 반환값: [W0, W1]
function solve(game) {
  if (game.V.size === 0) return [new Set(), new Set()];
  const p = Math.max(...[...game.V].map(game.priority));
  const i = p % 2;
  const U = new Set([...game.V].filter((v) => game.priority(v) === p));
  const A = attractor(game, i, U);
  const W = solve(game.without(A));
  if (W[1 - i].size === 0) {
    const Wi = new Set(game.V);
    return i === 0 ? [Wi, new Set()] : [new Set(), Wi];
  }
  const B = attractor(game, 1 - i, W[1 - i]);
  const R = solve(game.without(B));
  const Wopp = new Set([...R[1 - i], ...B]);
  return i === 0 ? [R[0], Wopp] : [Wopp, R[1]];
}
```

직관 절의 계산을 이 절차로 따라가면 다음과 같다. 첫 호출에서 $p=3$, $A=\lbrace c\rbrace$ 이고, 나머지 $\lbrace a,b\rbrace$ 를 풀면 0번이 전부 이긴다. 그래서 $B=\mathrm{Attr}\_0(\lbrace a,b\rbrace)=\lbrace a,b\rbrace$ 이고, 남은 $\lbrace c\rbrace$ 에서 1번이 이긴다.

첫 번째 되풀이 호출은 가장 큰 우선순위의 칸을 모두 떼어 내므로 우선순위의 가짓수를 하나 이상 줄인다. 두 번째 호출은 비어 있지 않은 $B$ 를 떼어 내므로 칸의 수를 하나 이상 줄이지만, 가장 큰 우선순위는 남을 수 있다. 그래서 호출의 깊이가 우선순위의 가짓수로 묶이지 않고, 호출의 수는 칸의 수와 우선순위의 가짓수에 대해 지수적으로 커질 수 있다. Friedmann 은 이 알고리즘이 실제로 지수 시간이 걸리는 게임의 모임을 만들었다.[^3]

## 계산 복잡도

승자 판정은 NP(nondeterministic polynomial time)와 그 여집합 문제의 모임 coNP 에 함께 속한다.[^4] 위치 결정성 덕분에 0번의 위치 전략 하나를 추측하면, 0번의 선택을 그 전략으로 고정한 그래프에서 1번이 가장 큰 우선순위가 홀수인 고리에 닿을 수 있는지를 다항 시간에 확인할 수 있다.

Calude, Jain, Khoussainov, Li, Stephan 은 $n^{\lceil\log d\rceil+6}$ 꼴의 준다항 시간 알고리즘을 주었다.[^5] 다항 시간 알고리즘이 있는지는 열린 문제다.[^5]

# 활용

- [양상 μ 계산](modal-mu-calculus.md)의 모델 검사. 상태와 부분식의 쌍을 칸으로 하는 패리티 게임에서 0번이 이기는지가 식이 그 상태에서 참인지와 같고, 우선순위의 가짓수는 식의 교대 깊이로 정해진다.
- 반응형 시스템의 합성. [선형 시제 논리](linear-temporal-logic.md)의 명세를 결정적 패리티 오토마타로 바꾸고 환경과 프로그램이 번갈아 두는 게임 그래프와 곱하면 패리티 게임이 된다. 0번의 위치 전략이 유한 상태 프로그램이다.
- 무한 나무 오토마타. 나무 오토마타가 나무를 받아들이는지는 오토마타와 경로를 고르는 상대 사이의 게임으로 정해지고, [Rabin 나무 정리](rabin-tree-theorem.md)의 여집합 닫힘 증명이 이 게임의 결정성을 쓴다. 판정 조건을 패리티 조건으로 둔 나무 오토마타의 공허성 판정은 패리티 게임의 승자 판정과 서로 환원된다.

[^1]: E. A. Emerson, C. S. Jutla, "Tree automata, mu-calculus and determinacy", Proceedings of the 32nd IEEE Symposium on Foundations of Computer Science (1991), 368–377.

[^2]: W. Zielonka, "Infinite games on finitely coloured graphs with applications to automata on infinite trees", Theoretical Computer Science 200 (1998), 135–183.

[^3]: O. Friedmann, "Recursive algorithm for parity games requires exponential time", RAIRO Theoretical Informatics and Applications 45 (2011), 449–457.

[^4]: E. A. Emerson, C. S. Jutla, A. P. Sistla, "On model checking for the μ-calculus and its fragments", Theoretical Computer Science 258 (2001), 491–522.

[^5]: C. S. Calude, S. Jain, B. Khoussainov, W. Li, F. Stephan, "Deciding parity games in quasipolynomial time", Proceedings of the 49th ACM Symposium on Theory of Computing (2017), 252–263.

# 연관 문서

## 선수지식

- [양상 μ 계산](modal-mu-calculus.md)
- [결정성](determinacy.md)

## 더 알아보기

- [Büchi–Landweber 정리](buchi-landweber-theorem.md)

#computation #logic #complexity #graph_theory
