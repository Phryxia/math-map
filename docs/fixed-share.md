# Fixed Share

# 개요

**Fixed Share** 는 여러 조언자의 말을 섞어 따르되, 가장 잘 맞히는 조언자가 도중에 바뀌어도 따라가도록 매 회 가중치의 일부를 모든 조언자에게 고르게 나누어 주는 규칙이다. 날씨 예보관 두 명 가운데 상반기에는 A 가, 하반기에는 B 가 늘 맞힌다면, 지금까지 덜 틀린 쪽에 무게를 주는 규칙은 하반기에도 한참 동안 A 를 따른다. Fixed Share 는 B 의 가중치가 일정 비율 아래로 떨어지지 않게 해서, 최선의 조언자가 바뀐 뒤 짧은 시간 안에 새 조언자로 옮겨 간다.

# 직관

예보관 A, B 의 손실이 회마다 $0$ 이나 $1$ 이다. 처음 $T/2$ 회는 A 가 $0$, B 가 $1$ 이고, 나머지 $T/2$ 회는 A 가 $1$, B 가 $0$ 이다. [곱셈 가중치 절차](multiplicative-weights.md)는 조언자마다 누적 손실 $L$ 에 대해 가중치를 $e^{-\eta L}$ 에 비례하게 둔다.

중간 지점에서 누적 손실은 A $0$, B $T/2$ 라 B 의 가중치는 A 의 $e^{-\eta T/2}$ 배다. 하반기에 A 의 누적 손실이 늘어 B 와 같아지는 것은 마지막 회이고, 그때까지 대부분의 회에서 A 에 무게가 쏠려 하반기 동안 약 $T/2$ 를 잃는다. 도중에 한 번 A 에서 B 로 갈아탄 사람은 $0$ 을 잃는다.

B 의 가중치가 $e^{-\eta T/2}$ 배까지 내려간 것이 회복을 늦췄다. 그래서 매 회 갱신한 뒤 가중치의 $\alpha$ 몫을 떼어 두 예보관에게 반씩 나누어 준다. B 의 가중치는 늘 $\alpha/2$ 이상이고, 하반기에 B 가 A 를 따라잡는 데 약 $\log(2/\alpha)/\eta$ 회면 된다.

# 정의

## 전환 비교 대상

조언자가 $n$ 명이고 회 $t$ 마다 손실벡터 $\ell_t\in\lbrack 0,1\rbrack^n$ 이 정해진다. 조언자의 수열 $i_1,\dots,i_T$ 에서 $i_t\ne i\_{t+1}$ 인 $t$ 의 수가 $k$ 이하이면 **k 번 전환하는 비교 대상(k-switch comparator)** 이라 한다. 알고리즘이 분포 $p_t$ 를 쓸 때 **추적 후회(tracking regret)** 는 다음이다.

$$
R_T(k)=\sum_{t=1}^T\langle p_t,\ell_t\rangle-\min_{i_1,\dots,i_T}\sum_{t=1}^T\ell_{t,i_t}
$$

최소는 $k$ 번 이하로 전환하는 수열 전체에서 잡는다. $k=0$ 이면 보통의 외부 후회다. 직관 절의 비교 대상은 $k=1$ 이다.

## Fixed Share 갱신

학습률 $\eta\gt 0$ 과 공유 비율 $\alpha\in\lbrack 0,1\rbrack$ 을 둔다. $p_1$ 은 균등분포이고, 회 $t$ 마다 다음을 한다.

$$
\begin{aligned}
v_{t+1,i}&=\frac{p_{t,i}e^{-\eta\ell_{t,i}}}{\sum_jp_{t,j}e^{-\eta\ell_{t,j}}}\cr
p_{t+1,i}&=(1-\alpha)v_{t+1,i}+\frac\alpha n
\end{aligned}
$$

첫 줄은 곱셈 가중치 절차의 Hedge 갱신이고, 둘째 줄이 가중치의 $\alpha$ 몫을 고르게 나누는 단계다. $\alpha=0$ 이면 Hedge 와 같다. Herbster–Warmuth 가 이 규칙을 제안했다[^1].

# 성질

## Markov 사전분포의 혼합

Fixed Share 의 $p_t$ 는 조언자 수열 전체 위의 사전분포를 두고 Bayes 혼합을 한 것과 같다. 사전분포는 첫 조언자를 균등하게 고르고, 매 회 확률 $1-\alpha$ 로 그대로 두거나 확률 $\alpha$ 로 균등하게 다시 고르는 [Markov 연쇄](markov-chains.md)다. 이 연쇄 아래에서 $k$ 번 전환하는 특정 수열의 사전확률은 다음 이상이다.

$$
\frac1n\Bigl(\frac\alpha n\Bigr)^k(1-\alpha)^{T-1-k}
$$

## 추적 후회의 상한

정리. Fixed Share 는 $k$ 번 이하로 전환하는 모든 비교 대상에 대해 다음을 만족한다.

$$
R_T(k)\le\frac1\eta\Bigl(\log n+k\log\frac n\alpha+(T-1)\log\frac1{1-\alpha}\Bigr)+\frac{\eta T}8
$$

증명의 요지. 지수 가중 혼합의 후회는 비교 대상의 사전확률의 음의 로그를 $\eta$ 로 나눈 것과 $\eta T/8$ 의 합 이하다. 둘째 항은 손실이 $\lbrack 0,1\rbrack$ 에 있을 때 Hoeffding 보조정리에서 온다. 위의 사전확률 하한을 넣으면 된다.

$\alpha=k/(T-1)$ 로 두면 마지막 항이 $k$ 정도이고, $\eta$ 를 맞추면 후회는 다음 규모다.

$$
O\Bigl(\sqrt{T\bigl(k\log n+k\log(T/k)+\log n\bigr)}\Bigr)
$$

Hedge 로 같은 비교 대상을 상대하면 직관 절처럼 $T$ 에 비례하는 후회가 생긴다.

## 계산량

매 회의 계산은 Hedge 와 같은 $O(n)$ 이다. 사전분포가 조언자 수열 $n^T$ 개 위에 있지만, Markov 연쇄라서 혼합이 조언자마다 가중치 하나로 줄어든다. 전환 확률을 시간에 따라 바꾸거나 과거에 좋았던 조언자에게 더 많이 나누어 주는 판본도 같은 계산량을 갖는다[^2].

# 활용

- 비정상 환경의 예측. 가장 좋은 예측 모형이 시기마다 바뀌는 수요 예측, 망 부하 예측에서 여러 모형의 가중 평균을 낸다.
- [적응 후회](adaptive-regret.md). 모든 구간 $\lbrack r,s\rbrack$ 에서 그 구간의 최선 조언자와 견준 후회를 작게 하는 문제이고, Fixed Share 가 그 상한을 준다.
- 캐시 교체와 자원 배분. 어느 정책이 좋은지가 작업 부하에 따라 바뀔 때 정책들을 조언자로 두고 쓴다.

[^1]: M. Herbster, M. K. Warmuth, "Tracking the best expert", Machine Learning 32 (1998), 151–178, https://doi.org/10.1023/A:1007424614876
[^2]: O. Bousquet, M. K. Warmuth, "Tracking a small set of experts by mixing past posteriors", Journal of Machine Learning Research 3 (2002), 363–396

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)

## 더 알아보기

- [적응 후회](adaptive-regret.md)

#optimization #machine_learning #algorithms
