# 섭동된 선도자 따르기

# 개요

**섭동된 선도자 따르기(follow the perturbed leader)** 는 같은 선택을 되풀이할 때, 선택지마다 지금까지의 손실 합에 무작위 수를 더한 뒤 그 값이 가장 작은 선택지를 고르는 규칙이다. 두 길 가운데 하나로 출근하는데 지금까지 덜 막힌 길만 고르면, 막히는 길이 날마다 번갈아 바뀔 때 매일 막히는 길을 고르게 된다. 손실 합에 무작위 수를 더하면 날씨가 내 선택을 예측해 골탕먹일 수 없고, 가장 작은 값을 찾는 계산만 있으면 되므로 경로처럼 선택지가 엄청나게 많은 문제에도 쓴다.

# 직관

날마다 길 A 와 길 B 가운데 하나로 출근하고, 도착한 뒤 두 길이 얼마나 막혔는지 본다. 첫날 막힌 정도는 A $0.5$, B $0$ 이고, 둘째 날부터는 A $0$, B $1$ 과 A $1$, B $0$ 이 번갈아 나온다. 지금까지 덜 막힌 길을 고르는 [온라인 볼록 최적화](online-convex-optimization.md)의 선도자 따르기를 쓴다.

첫날 뒤 합은 A $0.5$, B $0$ 이라 둘째 날 B 를 고르고 B 가 $1$ 막힌다. 그 뒤 합은 A $0.5$, B $1$ 이라 셋째 날 A 를 고르고 A 가 $1$ 막힌다. 이렇게 매일 그날 막히는 길을 골라 $T$ 일 동안 약 $T$ 를 잃는다. 늘 A 로 다닌 사람은 약 $T/2$ 를 잃는다.

두 합의 차이가 $\pm 0.5$ 사이를 오가서 매일 선택이 뒤집혔다. 그러니 매일 아침 두 합에 각각 $0$ 과 $c$ 사이의 균등한 무작위 수를 더하고 작은 쪽을 고른다. $c$ 가 크면 두 무작위 수의 차이가 합의 차이를 덮어서, 선택이 어제의 막힘에 거의 휘둘리지 않는다.

잃는 양을 두 가지로 센다. 하루치 막힘은 두 합의 차이를 $1$ 이하만큼 옮기고, 두 무작위 수의 차이가 그 폭 $1$ 의 구간에 떨어질 확률은 $1/c$ 이하다. 그래서 "오늘의 막힘까지 알고 골랐더라면" 과 선택이 달라지는 날은 기댓값으로 $T/c$ 일 이하다.

오늘까지 알고 고르는 사람은 늘 A 나 늘 B 보다 나쁘지 않은데, 무작위 수가 그 비교를 $c$ 이하만큼 흐린다. 차이의 합은 $T/c+c$ 이고, $c=\sqrt T$ 로 잡으면 $2\sqrt T$ 다.

# 정의

## 선형 손실의 온라인 문제

선택지의 집합 $\mathcal D\subset\mathbb R^n$ 이 유한하거나 콤팩트하다. 회 $t$ 마다 $x_t\in\mathcal D$ 를 고르고, 그 뒤 손실벡터 $\ell_t\in\mathbb R^n$ 이 공개되어 손실 $\langle\ell_t,x_t\rangle$ 를 낸다. $L_t=\ell_1+\dots+\ell_t$ 라 한다.

손실이 $n$ 개 선택지마다 따로 매겨지는 경우는 $\mathcal D$ 를 표준기저 $e_1,\dots,e_n$ 으로 두면 된다. 직관 절은 $n=2$ 이고 $\ell_1=(0.5,0)$ 이다.

## 섭동된 선도자 따르기

벡터 $v$ 를 받아 다음을 돌려주는 **최소화 신탁(minimization oracle)** $M$ 이 주어졌다고 하자.

$$
M(v)=\arg\min_{x\in\mathcal D}\langle v,x\rangle
$$

회 $t$ 마다 분포 $\mathcal P$ 에서 섭동 $Z_t\in\mathbb R^n$ 을 뽑아 다음과 같이 고르는 규칙을 **섭동된 선도자 따르기** 라 한다.

$$
x_t=M\bigl(L_{t-1}+Z_t\bigr)
$$

Kalai–Vempala 는 $Z_t$ 를 정육면체 $\lbrack 0,1/\varepsilon\rbrack^n$ 의 균등분포에서 뽑았다[^1]. 직관 절은 $n=2$ 이고 $1/\varepsilon=c$ 인 경우다. 손실이 내 선택에 반응하지 않으면 매 회의 기대 손실이 $Z_t$ 의 분포에만 달려 있으므로, 섭동을 처음에 한 번 뽑아 계속 써도 기대 손실은 같다.

# 성질

## 선도자 되기 보조정리

보조정리(Kalai–Vempala)[^1]. 회 $t$ 의 손실까지 알고 고르는 규칙 $x_t=M(L_t)$ 는 다음을 만족한다.

$$
\sum_{t=1}^T\langle\ell_t,M(L_t)\rangle\le\min_{x\in\mathcal D}\langle L_T,x\rangle
$$

$T$ 에 대한 귀납법으로 보인다. $T-1$ 까지의 부등식에서 오른쪽의 최소를 $x=M(L_T)$ 에서의 값으로 바꾸면 커지고, 양변에 $\langle\ell_T,M(L_T)\rangle$ 를 더하면 $T$ 의 부등식이다. 섭동이 있으면 첫 회 손실에 섭동을 넣어 같은 논증을 쓰고, 오른쪽에 섭동의 크기에서 오는 항이 붙는다.

## Kalai–Vempala 정리

정리(Kalai–Vempala)[^1]. $D$ 를 $\mathcal D$ 의 $\ell^1$ 지름, $R$ 을 $\vert\langle\ell_t,x\rangle\vert$ 의 상한, $A$ 를 $\Vert\ell_t\Vert_1$ 의 상한이라 하자. 균등 섭동 $\lbrack 0,1/\varepsilon\rbrack^n$ 을 쓰면 다음이 성립한다.

$$
\mathbb E\sum_{t=1}^T\langle\ell_t,x_t\rangle\le\min_{x\in\mathcal D}\langle L_T,x\rangle+\varepsilon RAT+\frac D\varepsilon
$$

$\varepsilon=\sqrt{D/(RAT)}$ 로 잡으면 후회가 $2\sqrt{DRAT}$ 다.

증명의 요지. 오른쪽 둘째 항은 직관 절의 $T/c$ 다. $L_{t-1}+Z$ 와 $L_t+Z$ 의 분포는 정육면체를 $\ell_t$ 만큼 옮긴 것이라 겹치지 않는 부피의 비율이 $\varepsilon\Vert\ell_t\Vert_1$ 이하이고, 그 부분에서만 두 규칙의 선택이 다르다. 셋째 항은 직관 절의 $c$ 에 해당한다. 섭동이 있는 선도자 되기 보조정리에서 섭동의 크기가 비교를 $D/\varepsilon$ 이하만큼 흐린다. 직관 절은 $D=2$ 라 이 항이 $2c$ 이지만, 섭동의 성분이 모두 $0$ 이상이라 실제로는 $c$ 로 충분하다.

## Gumbel 섭동과 곱셈 가중치

정리. 선택지가 $n$ 개일 때 $Z_t$ 의 성분을 표준 Gumbel 분포에서 독립으로 뽑아 $-Z_t/\eta$ 를 더하면, 섭동된 선도자 따르기가 선택지 $i$ 를 고를 확률은 다음과 같다.

$$
\Pr(x_t=e_i)=\frac{e^{-\eta L_{t-1,i}}}{\sum_je^{-\eta L_{t-1,j}}}
$$

이는 [곱셈 가중치 절차](multiplicative-weights.md)의 Hedge 판본이 고르는 확률이다. [극값 분포](extreme-value-distributions.md)의 하나인 Gumbel 분포에서는 독립인 $G_j$ 에 대해 $\max_j(a_j+G_j)$ 를 주는 $j$ 의 분포가 $e^{a_j}$ 에 비례하고, $a_j=-\eta L_{t-1,j}$ 로 두면 된다. 섭동 분포를 바꾸면 다른 정칙화를 쓴 정칙화된 선도자 따르기와 기댓값이 같아진다[^2].

## 계산

정칙화된 선도자 따르기는 매 회 $\mathcal D$ 의 볼록 껍질 위에서 볼록 최적화를 풀고, 곱셈 가중치 절차는 선택지마다 가중치를 둔다. 섭동된 선도자 따르기는 선형 최소화 $M$ 을 한 번 부르면 된다. $\mathcal D$ 가 그래프의 경로 전체처럼 선택지 개수가 지수적이어도 $M$ 이 다항시간이면 매 회가 다항시간이다.

# 활용

- 온라인 [최단경로](shortest-paths.md). 날마다 출발점에서 도착점까지의 경로를 고르고 그 뒤 간선마다 지연이 공개되는 문제에서, 간선의 누적 지연에 섭동을 더해 최단경로 알고리즘을 한 번 돌린다. 경로 개수가 지수적이어도 후회가 간선 수의 다항식에 $\sqrt T$ 를 곱한 크기다[^1].
- 조합 구조의 온라인 선택. 신장 트리, 완전 매칭, 집합 덮개의 선형 최소화 신탁이 있으면 같은 방식으로 쓴다.
- Hannan 일관성. 섭동을 더해 선도자를 따르는 생각은 Hannan 이 반복 게임에서 회차당 후회가 $0$ 으로 가는 전략을 처음 만들 때 쓴 것이다[^3].
- Gumbel 최댓값 표집. 로그 확률에 Gumbel 잡음을 더해 가장 큰 것을 고르면 정규화 상수 없이 범주형 분포에서 표집한다. 위의 정리와 같은 계산이다.

[^1]: A. Kalai, S. Vempala, "Efficient algorithms for online decision problems", Journal of Computer and System Sciences 71 (2005), 291–307, https://doi.org/10.1016/j.jcss.2004.10.016
[^2]: J. Abernethy, C. Lee, A. Sinha, A. Tewari, "Online linear optimization via smoothing", Proceedings of the 27th Conference on Learning Theory, Proceedings of Machine Learning Research 35 (2014), 807–823
[^3]: J. Hannan, "Approximation to Bayes risk in repeated play", Contributions to the Theory of Games III, Annals of Mathematics Studies 39 (1957), 97–139

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #algorithms #probability
