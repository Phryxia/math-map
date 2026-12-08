# Nash 구현

# 개요

**Nash 구현(Nash implementation)** 은 참가자들은 서로의 상태를 다 알지만 설계자는 모를 때, 어떤 규칙을 정하면 그 규칙의 모든 [Nash 균형](nash-equilibrium.md)이 설계자가 원하는 결과를 내는지를 다루는 문제다. 두 여인이 서로 아이의 어머니라고 다투고 왕은 누가 어머니인지 모른다. 두 여인은 누가 어머니인지 알므로, 왕이 원하는 것은 두 여인이 무엇을 말하든 균형에서 아이가 진짜 어머니에게 가는 규칙이다.

Maskin 단조성이라는 조건 하나가 이런 규칙이 있는지를 가른다. 이 조건으로 왕의 문제에는 Nash 균형을 쓰는 규칙이 없다는 것이 나온다.

# 직관

여인 A, B 와 결과 셋이 있다. $a$ 는 아이를 A 에게, $b$ 는 B 에게 주는 것이고, $c$ 는 아무에게도 주지 않는 것이다. 상태 $\alpha$ 에서는 A 가 어머니이고 상태 $\beta$ 에서는 B 가 어머니다.

어머니는 아이를 자기가 받는 것을 가장 바라고, 그다음으로 다른 여인이라도 아이를 키우는 것을 바란다. 어머니가 아닌 여인은 자기가 받는 것을 가장 바라고, 상대가 받는 것을 가장 싫어한다.

| 상태     | A 의 선호         | B 의 선호         | 왕이 원하는 결과 |
| -------- | ----------------- | ----------------- | ---------------- |
| α        | a ≻ b ≻ c         | b ≻ c ≻ a         | a                |
| β        | a ≻ c ≻ b         | b ≻ a ≻ c         | b                |

왕이 어떤 규칙을 정하고, 상태 $\alpha$ 에서 그 규칙의 Nash 균형이 결과 $a$ 를 낸다고 하자. 이 균형에서 A 가 혼자 말을 바꿔 얻을 수 있는 결과는 $\alpha$ 의 A 에게 $a$ 보다 나쁜 $b$ 나 $c$ 뿐이다. B 가 혼자 말을 바꿔 얻을 수 있는 결과는 $\alpha$ 의 B 에게 $a$ 보다 나쁜 것뿐인데, $a$ 가 B 에게 가장 나쁘므로 B 는 말을 바꿔 결과를 $a$ 에서 다른 것으로 옮길 수 없다.

상태가 $\beta$ 여도 같은 말들을 보면, A 는 $\beta$ 에서도 $b$ 와 $c$ 를 $a$ 보다 싫어하므로 말을 바꾸지 않는다. B 는 결과를 $a$ 에서 옮길 수 없으므로 역시 말을 바꾸지 않는다. 그러므로 이 말들은 $\beta$ 에서도 Nash 균형이고 결과는 $a$ 다. 왕은 $\beta$ 에서 $b$ 를 원했으므로, 모든 균형이 원하는 결과를 내는 규칙은 없다.

# 정의

## 사회 선택 대응과 메커니즘

참가자 $i=1,\dots,n$, 결과의 집합 $X$, 상태의 집합 $\Theta$ 가 있다. 상태 $\theta$ 마다 참가자 $i$ 는 $X$ 위의 선호 $\succeq_i^\theta$ 를 갖는다. 상태마다 바라는 결과들의 집합을 주는 함수 $f:\Theta\to 2^X\setminus\lbrace\varnothing\rbrace$ 를 **사회 선택 대응(social choice correspondence)** 이라 한다. 직관 절의 $f$ 는 $f(\alpha)=\lbrace a\rbrace$, $f(\beta)=\lbrace b\rbrace$ 다.

메커니즘은 메시지 집합 $M_i$ 와 결과 함수 $g:M_1\times\cdots\times M_n\to X$ 의 짝이다. 상태 $\theta$ 에서 이 메커니즘이 정하는 전략형 게임의 순수전략 Nash 균형들의 집합을 $N(\theta)$ 라 쓴다.

## Nash 구현

모든 상태 $\theta$ 에서 $g(N(\theta))=f(\theta)$ 이면 메커니즘이 $f$ 를 **Nash 구현한다** 고 한다. 균형이 적어도 하나 있고, 모든 균형의 결과가 $f(\theta)$ 에 들고, $f(\theta)$ 의 모든 결과가 어떤 균형의 결과라는 뜻이다. [계시 원리](revelation-principle.md)는 균형 하나만 맞추면 되지만, Nash 구현은 모든 균형을 맞추어야 한다.

## Maskin 단조성

상태 $\theta$ 에서 참가자 $i$ 가 $x$ 보다 좋아하지 않는 결과들의 집합을 다음과 같이 쓴다.

$$
L_i(x,\theta)=\lbrace y\in X : x\succeq_i^\theta y\rbrace
$$

다음을 만족하는 $f$ 를 **Maskin 단조(Maskin monotonic)** 라 한다. $x\in f(\theta)$ 이고 모든 $i$ 에 대해 $L_i(x,\theta)\subseteq L_i(x,\theta')$ 이면 $x\in f(\theta')$ 이다. $\theta$ 에서 $\theta'$ 으로 갈 때 누구에게도 $x$ 의 순위가 내려가지 않으면 $x$ 가 계속 바라는 결과라는 뜻이다.

직관 절에서 $x=a$, $\theta=\alpha$, $\theta'=\beta$ 로 놓는다. A 에게는 $L_A(a,\alpha)=L_A(a,\beta)=\lbrace a,b,c\rbrace$ 이고, B 에게는 $L_B(a,\alpha)=\lbrace a\rbrace\subseteq\lbrace a,c\rbrace=L_B(a,\beta)$ 다. 그런데 $a\notin f(\beta)$ 이므로 왕의 $f$ 는 Maskin 단조가 아니다.

# 성질

## 필요조건

정리(Maskin)[^1]. Nash 구현할 수 있는 사회 선택 대응은 Maskin 단조다.

증명의 요지. $x\in f(\theta)$ 이면 $g(m)=x$ 인 $\theta$ 의 균형 $m$ 이 있다. 참가자 $i$ 가 혼자 말을 바꿔 얻는 결과 $y$ 는 $L_i(x,\theta)$ 에 들고, 가정에 의해 $L_i(x,\theta')$ 에도 든다. 그래서 $m$ 은 $\theta'$ 에서도 균형이고 $x=g(m)\in g(N(\theta'))=f(\theta')$ 다. 직관 절의 논증이 이 증명이다.

## 충분조건

어떤 결과가 상태 $\theta$ 에서 한 사람을 뺀 모두에게 가장 좋은 결과일 때마다 그 결과가 $f(\theta)$ 에 들면, $f$ 가 **거부권 없음(no veto power)** 을 만족한다고 한다.

정리(Maskin)[^1]. 참가자가 셋 이상이고 $f$ 가 Maskin 단조이며 거부권 없음을 만족하면 $f$ 를 Nash 구현하는 메커니즘이 있다.

증명의 요지. 각자 상태, 결과, 자연수 하나를 말한다. 모두가 같은 $(\theta,x)$ 를 말하고 $x\in f(\theta)$ 이면 $x$ 를 낸다. 한 사람 $j$ 만 다른 것을 말하고 그가 말한 결과 $y$ 가 $L_j(x,\theta)$ 에 들면 $y$ 를, 아니면 $x$ 를 낸다. 그 밖의 경우에는 가장 큰 수를 말한 사람이 말한 결과를 낸다.

셋째 경우의 균형은 모두에게 가장 좋은 결과만 낼 수 있어 거부권 없음으로 처리되고, 첫째 경우의 균형은 Maskin 단조성으로 처리된다.

## Muller–Satterthwaite 정리

정리(Muller–Satterthwaite)[^2]. 결과가 셋 이상이고 모든 선호가 가능하며 모든 결과가 어떤 상태에서 뽑히는 사회 선택 함수가 Maskin 단조이면, 그 함수는 독재다.

전략 방지인 투표 규칙은 Maskin 단조이므로, 이 정리에서 [Gibbard–Satterthwaite 정리](gibbard-satterthwaite-theorem.md)가 나온다.

## 부분게임 완전 구현

Nash 균형 대신 [부분게임 완전 균형](subgame-perfect-equilibrium.md)을 쓰면 Maskin 단조가 아닌 대응도 구현된다. Moore 와 Repullo 는 차례로 말하고 이의를 제기하면 벌금을 내는 메커니즘으로 이것을 보였다[^3].

왕의 문제는 이런 메커니즘으로 풀린다. 먼저 A 에게 어머니인지 묻고, 아니라고 하면 아이를 B 에게 준다. 맞다고 하면 B 에게 묻고, B 가 아니라고 하면 아이를 A 에게 주고, B 도 맞다고 하면 B 가 벌금을 내고 아이를 받되 A 는 더 작은 벌금을 낸다. 벌금의 크기는 어머니가 아이에 두는 가치와 어머니가 아닌 여인이 두는 가치 사이로 잡는다[^4].

# 활용

- 경제 제도의 설계. [Walras 균형](walrasian-equilibrium.md) 대응은 배분이 내부에 있으면 Maskin 단조이고 거부권 없음을 만족하므로, 참가자가 셋 이상이면 Nash 균형으로 구현된다.
- 투표 규칙. Pareto 대응은 Maskin 단조이고, 다수결로 이기는 후보가 있을 때 그 후보를 고르는 대응도 그렇다. Muller–Satterthwaite 정리는 함수로 하나만 고르는 규칙에서는 이것이 독재로 줄어든다는 것을 보인다.
- 계약 이론. 두 당사자가 나중에 둘 다 아는 상태를 법원은 확인하지 못할 때, 상태를 말하게 하는 계약의 설계가 Nash 구현 문제다.

[^1]: E. Maskin, "Nash equilibrium and welfare optimality", The Review of Economic Studies 66 (1999), 23–38, https://doi.org/10.1111/1467-937X.00076
[^2]: E. Muller, M. A. Satterthwaite, "The equivalence of strong positive association and strategy-proofness", Journal of Economic Theory 14 (1977), 412–418, https://doi.org/10.1016/0022-0531(77)90140-5
[^3]: J. Moore, R. Repullo, "Subgame perfect implementation", Econometrica 56 (1988), 1191–1220, https://doi.org/10.2307/1911364
[^4]: J. Glazer, C. A. Ma, "Efficient allocation of a 'prize': King Solomon's dilemma", Games and Economic Behavior 1 (1989), 222–233, https://doi.org/10.1016/0899-8256(89)90010-2

# 연관 문서

## 선수지식

- [계시 원리](revelation-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #order_theory
