# EXP3

# 개요

**EXP3(exponential-weight algorithm for exploration and exploitation)** 는 여러 선택지 가운데 하나를 되풀이해 고르되, 고른 것의 결과만 보이고 결과가 누군가의 의도대로 바뀔 수도 있을 때 쓰는 선택 규칙이다. 광고 세 개 가운데 하나를 날마다 띄우고 그 광고가 눌렸는지만 볼 때, 띄우지 않은 광고가 눌렸을지는 알 수 없고 광고마다 눌리는 정도도 날마다 달라진다. EXP3 는 본 결과를 그 선택지를 고를 확률로 나누어 보지 못한 결과까지 평균이 맞게 추정하고, 그 추정값으로 [곱셈 가중치 절차](multiplicative-weights.md)를 돌린다.

# 직관

광고 두 개 가운데 하나를 날마다 띄운다. 그날 광고 $i$ 의 손실 $\ell_i$ 는 눌리지 않았으면 $1$, 눌렸으면 $0$ 이고, 띄운 광고의 손실만 본다. 곱셈 가중치 절차는 매일 두 광고의 손실을 다 받아야 가중치를 고칠 수 있다.

보지 못한 손실을 $0$ 으로 적으면 띄운 광고만 손실이 쌓여 가중치가 줄고, 띄우지 않은 광고는 실제 성적과 상관없이 좋아 보인다. 광고 1 을 확률 $0.8$, 광고 2 를 $0.2$ 로 띄운다고 하자. 광고 2 를 띄운 날에는 본 손실을 $0.2$ 로 나눈 $5\ell_2$ 를 적고, 띄우지 않은 날에는 $0$ 을 적는다. 기댓값은 $0.2\cdot 5\ell_2=\ell_2$ 라서, 매일 보지 못하더라도 평균으로는 참 손실을 적는다.

이 추정값을 곱셈 가중치 절차에 넣는다. 드물게 고른 선택지의 추정값은 $5\ell_2$ 처럼 크게 튀고, 그 흔들림의 크기를 확률로 평균한 것이 선택지 개수 $K$ 이하다. 손실을 다 볼 때 후회 상한에 들어가던 $1$ 이 $K$ 로 바뀌어, $T$ 회 뒤 후회가 $\sqrt{2TK\log K}$ 이하다.

# 정의

## 적대적 다중 슬롯머신

선택지가 $K$ 개이고, 회 $t=1,\dots,T$ 마다 손실벡터 $\ell_t\in\lbrack 0,1\rbrack^K$ 가 정해진다. 알고리즘은 분포 $p_t$ 에서 $I_t$ 를 뽑고 $\ell_{t,I_t}$ 만 본다. 손실벡터는 확률분포에서 뽑지 않고 미리 아무렇게나 정해 둔 수열이어도 된다. **의사 후회(pseudo-regret)** 는 다음이다.

$$
\overline R_T=\mathbb E\sum_{t=1}^T\ell_{t,I_t}-\min_i\sum_{t=1}^T\ell_{t,i}
$$

[다중 슬롯머신](multi-armed-bandits.md)의 확률 모형과 달리 선택지마다 고정된 평균이 없다. 직관 절은 $K=2$ 이다.

## 중요도 가중 추정량

다음 $\hat\ell_{t,i}$ 를 **중요도 가중 추정량(importance-weighted estimator)** 이라 한다.

$$
\hat\ell_{t,i}=\frac{\ell_{t,i}}{p_{t,i}}\mathbf 1\lbrace I_t=i\rbrace
$$

보지 못한 성분은 $0$ 이고, $I_t$ 에 대한 기댓값을 취하면 $\mathbb E\hat\ell_{t,i}=\ell_{t,i}$ 다. 직관 절의 $5\ell_2$ 가 $p_{t,2}=0.2$ 일 때의 값이다.

## EXP3

학습률 $\eta\gt 0$ 을 두고 $\hat L_{0,i}=0$ 에서 시작한다. 회 $t$ 마다 다음을 한다.

1. $p_{t,i}\propto e^{-\eta\hat L_{t-1,i}}$ 로 두고 $I_t\sim p_t$ 를 뽑는다.
2. $\ell_{t,I_t}$ 를 보고 중요도 가중 추정량 $\hat\ell_t$ 를 만든다.
3. $\hat L_t=\hat L_{t-1}+\hat\ell_t$ 로 갱신한다.

Auer, Cesa-Bianchi, Freund, Schapire 의 원래 판본은 보상을 쓰고 $p_t$ 에 균등분포를 비율 $\gamma$ 만큼 섞어 모든 확률을 $\gamma/K$ 이상으로 둔다[^1]. 손실을 쓰면 추정량이 음수가 되지 않아 섞지 않아도 된다.

# 성질

## 후회 상한

정리. $\eta=\sqrt{2\log K/(TK)}$ 로 두면 EXP3 의 의사 후회는 다음을 만족한다[^2].

$$
\overline R_T\le\sqrt{2TK\log K}
$$

증명의 요지. 곱셈 가중치 절차의 분석을 추정 손실에 그대로 쓰면, 음이 아닌 손실에 대해 다음이 나온다.

$$
\sum_{t=1}^T\langle p_t,\hat\ell_t\rangle-\sum_{t=1}^T\hat\ell_{t,i}\le\frac{\log K}{\eta}+\frac\eta2\sum_{t=1}^T\sum_{j}p_{t,j}\hat\ell_{t,j}^2
$$

추정량이 불편이므로 왼쪽의 기댓값은 선택지 $i$ 에 대한 의사 후회다. 오른쪽의 이차 항은 회마다 다음을 만족한다.

$$
\mathbb E\sum_jp_{t,j}\hat\ell_{t,j}^2=\sum_j\ell_{t,j}^2\le K
$$

그래서 의사 후회가 $\log K/\eta+\eta TK/2$ 이하이고, $\eta$ 를 위처럼 고르면 상한이 나온다.

## 하한

정리(Auer–Cesa-Bianchi–Freund–Schapire)[^1]. 어떤 알고리즘이든 그 의사 후회가 $c\sqrt{TK}$ 이상인 손실 수열이 있다. 여기서 $c\gt 0$ 은 절대상수다.

선택지 하나만 평균 손실이 $1/2-\varepsilon$ 이고 나머지는 $1/2$ 인 확률 모형에서, $\varepsilon\approx\sqrt{K/T}$ 이면 $T$ 회 안에 좋은 선택지를 가려낼 만큼 표본을 모으지 못한다. EXP3 의 상한과는 $\sqrt{\log K}$ 배 차이이고, Audibert–Bubeck 의 INF(implicitly normalized forecaster)가 지수 가중치 대신 다른 정칙화를 써서 $O(\sqrt{TK})$ 를 얻는다[^3].

## 확률 모형과의 비교

선택지마다 고정된 평균이 있는 확률 모형에서는 UCB(upper confidence bound) 규칙의 후회가 $O(\log T)$ 다. EXP3 는 확률 모형에서도 $O(\sqrt{TK\log K})$ 를 보장하지만 $\log T$ 규모로 줄지는 않는다. 손실 수열에 대한 가정이 없는 대가다.

## 고확률 판본과 문맥 판본

의사 후회는 기댓값이라 한 번의 실행에서 후회가 크게 튈 수 있다. 추정량에 작은 양을 더해 편향을 주는 EXP3.P 는 확률 $1-\delta$ 로 $O(\sqrt{TK\log(K/\delta)})$ 후회를 준다[^1]. 전문가 $N$ 명이 매 회 선택지 위의 분포를 추천하는 문맥 판본 EXP4 는 전문가에 대한 가중치를 두고 같은 추정량을 써서 $O(\sqrt{TK\log N})$ 를 준다[^1].

# 활용

- 비정상 환경의 선택. 광고, 추천, 망 경로 고르기처럼 선택지의 성적이 시간에 따라 바뀌고 고른 것의 결과만 보이는 문제에 쓴다.
- 영합 게임의 학습. 두 참가자가 자기가 고른 수의 보수만 보면서 EXP3 를 쓰면, 평균 전략의 쌍이 [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)의 값에 $O(\sqrt{K\log K/T})$ 이내인 근사 안장점이다.
- 온라인 경로 선택. 고른 경로의 총 지연만 보는 판본에서 경로마다 가중치를 두는 대신 간선 위의 추정량과 탐색 분포를 써서 다항시간으로 같은 꼴의 후회를 얻는다.

[^1]: P. Auer, N. Cesa-Bianchi, Y. Freund, R. E. Schapire, "The nonstochastic multiarmed bandit problem", SIAM Journal on Computing 32 (2002), 48–77, https://doi.org/10.1137/S0097539701398375
[^2]: S. Bubeck, N. Cesa-Bianchi, "Regret analysis of stochastic and nonstochastic multi-armed bandit problems", Foundations and Trends in Machine Learning 5 (2012), 1–122, https://doi.org/10.1561/2200000024
[^3]: J.-Y. Audibert, S. Bubeck, "Minimax policies for adversarial and stochastic bandits", Proceedings of the 22nd Conference on Learning Theory (2009), 217–226

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)
- [다중 슬롯머신](multi-armed-bandits.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #optimization #algorithms #probability
