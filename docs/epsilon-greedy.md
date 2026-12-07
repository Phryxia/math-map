# ε-탐욕 규칙

# 개요

**ε-탐욕 규칙(epsilon-greedy rule)** 은 결과를 모르는 선택지 여럿 가운데 하나를 되풀이해 고를 때, 대부분의 회차에는 지금까지 평균이 가장 높은 선택지를 고르고 작은 확률 $\varepsilon$ 으로만 아무 선택지나 고르는 규칙이다. 앞면 확률을 모르는 동전 두 개를 $1000$ 번 던질 때 늘 비율이 높은 쪽만 던지면 처음 몇 번의 운에 묶여 나쁜 동전을 끝까지 던질 수 있다. ε-탐욕 규칙은 열 번에 한 번꼴로 동전을 무작위로 골라 두 비율을 계속 고치고, $\varepsilon$ 을 회차에 따라 줄여 나쁜 동전에 쓰는 횟수를 $\log T$ 규모로 누른다.

# 직관

동전 A 의 앞면 확률은 $0.6$, B 는 $0.5$ 다. 두 동전을 한 번씩 던졌더니 A 는 뒷면, B 는 앞면이 나왔다. 비율이 높은 쪽만 던지는 규칙은 B 를 계속 던지고, B 의 비율이 $0.5$ 근처로 내려와도 A 의 비율 $0$ 보다 높으므로 A 를 다시 던지지 않는다. 손해는 회차마다 $0.1$ 씩 쌓인다.

회차마다 확률 $0.1$ 로 동전을 무작위로 고르면 A 도 가끔 던져져 비율이 $0.6$ 근처로 올라오고, 그 뒤로는 A 를 주로 던진다. 그러나 무작위로 고른 회차의 절반은 B 를 던지므로 $1000$ 번 가운데 $50$ 번 남짓은 늘 B 에 쓰이고, $T$ 가 늘면 이 수도 $T$ 에 비례해 는다.

A 의 비율이 B 보다 높다는 것이 확실해질수록 무작위로 고를 필요가 줄어든다. 그래서 $\varepsilon$ 을 $1/t$ 규모로 줄이면 무작위로 고르는 회차의 합이 $\log T$ 규모가 되고, 손해도 $\log T$ 규모가 된다.

# 정의

## ε-탐욕 규칙

[다중 슬롯머신](multi-armed-bandits.md)에서 팔 $i$ 의 표본평균을 $\hat\mu_i(t)$ 라 한다. 수열 $\varepsilon_t\in\lbrack 0,1\rbrack$ 을 정해 두고 회차 $t$ 마다 다음을 한다.

1. 확률 $\varepsilon_t$ 로 팔 $K$ 개 가운데 하나를 똑같은 확률로 고른다.
2. 나머지 확률로 $\hat\mu_i(t-1)$ 이 가장 큰 팔을 고른다.

$\varepsilon_t=\varepsilon$ 이 상수이면 **ε-탐욕 규칙**, 줄어드는 수열이면 **감소 ε-탐욕 규칙(decaying epsilon-greedy)** 이라 한다. 직관 절의 둘째 문단은 $\varepsilon=0.1$, 셋째 문단은 감소 규칙이다.

## 시험 후 고정

$\varepsilon_t$ 를 처음 $mK$ 회차 동안 $1$ 로, 그 뒤로 $0$ 으로 두되 처음 $mK$ 회차에는 팔마다 정확히 $m$ 번씩 고르는 규칙을 **시험 후 고정(explore-then-commit)** 이라 한다. 시험이 끝나면 표본평균이 가장 큰 팔 하나만 남은 회차 내내 고른다. 직관 절의 동전에서 $m=230$ 으로 두면 처음 $460$ 번을 반씩 던지고 남은 $540$ 번을 한 동전에 쓴다.

# 성질

## 상수 ε 의 후회

$\varepsilon$ 이 상수이면 팔 $i$ 는 적어도 $\varepsilon T/K$ 번 무작위로 뽑힌다. 그래서 손해폭의 평균을 $\bar\Delta=\sum_i\Delta_i/K$ 라 하면 후회는 $\varepsilon\bar\Delta T$ 이상이고, $T$ 에 비례한다. 직관 절에서 $\varepsilon\bar\Delta T=0.1\cdot 0.05\cdot 1000=5$ 다.

## 감소 ε 의 후회

> **정리(Auer–Cesa-Bianchi–Fischer).** 보상이 $\lbrack 0,1\rbrack$ 에 들고 $0\lt d\le\min_{i:\Delta_i\gt 0}\Delta_i$, $c\gt 5$ 일 때 $\varepsilon_t=\min(1,cK/(d^2t))$ 로 두면, $t\ge cK/d^2$ 인 회차에 최선이 아닌 팔을 고를 확률이 $c/(d^2t)$ 규모로 줄어든다.[^1]

이 확률을 $t$ 에 대해 더하면 최선이 아닌 팔을 고르는 횟수가 $(c/d^2)\log T$ 규모이고, 후회가 $\log T$ 규모다. 무작위로 고르는 회차는 $\sum_t cK/(d^2t)$ 로 $\log T$ 규모이고, 탐욕으로 고르는 회차의 실수는 팔마다 $\log t$ 규모의 무작위 표본이 쌓여 표본평균이 손해폭 $d$ 안쪽으로 모이므로 드물다. 이 규칙은 손해폭의 하한 $d$ 를 미리 알아야 하고, $d$ 를 너무 작게 잡으면 무작위 회차가 늘고, 실제 최소 손해폭보다 크게 잡으면 정리의 가정이 깨진다.

## 시험 후 고정의 후회

팔이 둘이고 보상이 $\sigma$ 부분 Gauss(sub-Gaussian) 이며 손해폭 $\Delta$ 를 알면, 다음과 같이 두었을 때 후회가 다음 이하다.[^2]

$$
m=\Bigl\lceil\frac{4\sigma^2}{\Delta^2}\log\frac{T\Delta^2}{4\sigma^2}\Bigr\rceil,\qquad R_T\le\Delta+\frac{4\sigma^2}{\Delta}\Bigl(1+\log\frac{T\Delta^2}{4\sigma^2}\Bigr)
$$

시험 단계의 손해는 $m\Delta$ 이고, 고정 단계의 손해는 두 표본평균이 뒤집힐 확률 $e^{-m\Delta^2/(4\sigma^2)}$ 에 $T\Delta$ 를 곱한 값이다. 두 항의 합을 $m$ 에 대해 최소로 하면 위 $m$ 이 나온다. 동전은 $\sigma=1/2$ 이므로 직관 절의 동전에서 $m\approx 230$ 이고 $R_{1000}\le 33.1$ 이다. 손해폭을 모르면 $m$ 을 정할 수 없고, $\Delta$ 를 모르는 채 가장 나쁜 경우를 대비하면 후회가 $T^{2/3}$ 규모다.

# 활용

- **[Q 학습](q-learning.md)의 탐색.** 상태마다 추정 가치가 가장 큰 행동을 고르되 확률 $\varepsilon$ 으로 무작위 행동을 고른다. 심층 Q 신경망(deep Q-network)은 학습 초반의 $\varepsilon=1$ 에서 시작해 정해진 단계 동안 $0.1$ 이나 $0.01$ 까지 선형으로 줄인다.
- **A/B 실험.** 방문자의 고정된 일부를 무작위 판본에, 나머지를 지금까지 성적이 좋은 판본에 보낸다. 무작위로 보낸 방문자의 자료만으로 판본별 효과를 편향 없이 추정할 수 있다.
- **비교 기준.** UCB(upper confidence bound) 규칙, [Thompson 표집](thompson-sampling.md), [KL-UCB](kl-ucb.md)의 실험 성적을 비교할 때 가장 단순한 기준선으로 쓴다.

[^1]: P. Auer, N. Cesa-Bianchi, P. Fischer, "Finite-time analysis of the multiarmed bandit problem", Machine Learning 47 (2002), 235–256.

[^2]: T. Lattimore, Cs. Szepesvári, *Bandit Algorithms*, Cambridge University Press (2020), 6 장.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #probability #algorithms #optimization
