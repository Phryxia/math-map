# Thompson 표집

# 개요

**Thompson 표집(Thompson sampling)** 은 결과를 모르는 선택지 여럿 가운데 하나를 되풀이해 고를 때, 각 선택지가 최선일 확률만큼 그 선택지를 고르는 규칙이다. 앞면 확률을 모르는 동전 두 개를 번갈아 던져 앞면을 많이 얻으려 할 때, 지금까지 앞면 비율이 높은 동전만 던지면 두 번밖에 안 던진 다른 동전이 실은 더 나은지 영영 알 수 없다. Thompson 표집은 동전마다 앞면 확률이 어디쯤일지를 확률분포로 들고 있다가, 각 분포에서 값을 하나씩 뽑아 큰 값이 나온 동전을 던지고, 결과를 보고 분포를 고친다.

# 직관

동전 A 는 $10$ 번 던져 앞면이 $7$ 번, 동전 B 는 $2$ 번 던져 앞면이 $1$ 번 나왔다. 비율은 $0.7$ 과 $0.5$ 이므로 비율만 보면 앞으로 A 만 던진다. 그러면 B 의 비율은 $2$ 번의 결과에 묶여 바뀌지 않고, B 의 참 확률이 $0.8$ 이어도 그 사실이 드러나지 않는다.

앞면 확률에 아무 정보가 없을 때를 $[0,1]$ 위의 [균등분포](uniform-distribution.md)로 두고 [Bayes 추론](bayesian-inference.md)으로 결과를 반영하면, A 의 앞면 확률은 $\mathrm{Beta}(8,4)$ 를, B 의 앞면 확률은 $\mathrm{Beta}(2,2)$ 를 따른다. A 의 분포는 $2/3$ 근처에 좁게 몰려 있고 B 의 분포는 $1/2$ 을 가운데로 넓게 퍼져 있다. 두 분포에서 값을 하나씩 뽑으면 B 의 값이 A 의 값보다 클 확률은 $25/91\approx 0.27$ 이다.

그래서 B 를 확률 $0.27$ 로 던진다. 이 수는 지금까지의 결과로 보아 B 가 A 보다 나을 확률이다. B 를 더 던질수록 B 의 분포가 좁아지고, B 가 실제로 못하면 B 가 이길 확률이 $0$ 으로 줄어 B 는 드물게만 뽑힌다.

# 정의

## Thompson 표집

[다중 슬롯머신](multi-armed-bandits.md)의 팔 $i=1,\dots,K$ 가 매개변수 $\theta_i$ 를 갖는 보상 분포를 따르고, $\theta=(\theta_1,\dots,\theta_K)$ 에 사전분포가 있다. 팔 $i$ 의 평균 보상을 $\mu_i(\theta)$, 회차 $t$ 직전까지의 선택과 보상을 $H_{t-1}$ 이라 한다.

**Thompson 표집** 은 회차 $t$ 마다 다음 세 단계를 하는 규칙이다.[^1]

1. 사후분포 $P(\theta\mid H_{t-1})$ 에서 $\tilde\theta$ 를 하나 뽑는다.
2. $A_t=\arg\max_i\mu_i(\tilde\theta)$ 를 고르고 보상 $X_t$ 를 본다.
3. $H_t=H_{t-1}\cup\lbrace(A_t,X_t)\rbrace$ 로 사후분포를 고친다.

직관 절에서 $\theta$ 는 두 동전의 앞면 확률이고 $\mu_i(\theta)=\theta_i$ 다.

## Beta–Bernoulli 판

보상이 $0$ 또는 $1$ 이고 팔 $i$ 의 앞면 확률이 $\theta_i$ 이며, 사전분포가 서로 독립인 $\mathrm{Beta}(1,1)$ 이면 사후분포도 팔마다 독립인 [베타분포](beta-distribution.md)다. 팔 $i$ 에서 성공을 $S_i$ 번, 실패를 $F_i$ 번 보았으면 사후분포는 $\mathrm{Beta}(S_i+1,F_i+1)$ 이고, 보상 하나가 들어올 때마다 $S_i$ 나 $F_i$ 에 $1$ 을 더하면 갱신이 끝난다. 직관 절의 A 는 $S=7$, $F=3$ 이라 $\mathrm{Beta}(8,4)$ 다.

```javascript
function thompsonBernoulli(K, T, pull, sampleBeta) {
  const success = new Array(K).fill(0)
  const failure = new Array(K).fill(0)
  for (let t = 1; t <= T; t++) {
    let arm = 0
    let best = -Infinity
    for (let i = 0; i < K; i++) {
      const draw = sampleBeta(success[i] + 1, failure[i] + 1)
      if (draw > best) { best = draw; arm = i }
    }
    if (pull(arm) === 1) success[arm] += 1
    else failure[arm] += 1
  }
  return { success, failure }
}
```

## Bayes 후회

[다중 슬롯머신](multi-armed-bandits.md)의 후회 $R_T(\theta)$ 는 $\theta$ 를 고정하고 잰 값이다. $\theta$ 를 사전분포에서 뽑아 그 기댓값을 잰 $\mathbb E_\theta\lbrack R_T(\theta)\rbrack$ 를 **Bayes 후회(Bayesian regret)** 라 한다. 사전분포가 균등분포인 동전 두 개라면 두 앞면 확률을 균등하게 뽑아 그때마다 후회를 재고 평균한 값이다.

# 성질

## 확률 맞추기

회차 $t$ 에 팔 $i$ 를 고를 확률은 지금까지의 관측으로 보아 팔 $i$ 가 최선일 사후확률과 같다. $A^\ast=\arg\max_i\mu_i(\theta)$ 라 하면 다음이 성립한다.

$$
P(A_t=i\mid H_{t-1})=P(A^\ast=i\mid H_{t-1})
$$

$\tilde\theta$ 와 $\theta$ 는 $H_{t-1}$ 이 주어졌을 때 같은 분포를 따르고, $A_t$ 와 $A^\ast$ 는 각각 $\tilde\theta$ 와 $\theta$ 에 같은 함수를 적용한 값이므로 등식이 나온다. 직관 절의 $25/91$ 이 B 가 최선일 사후확률이다. 이 성질을 **확률 맞추기(probability matching)** 라 한다.

## 신뢰상한과의 관계

확률 맞추기에서 Bayes 후회를 상한 신뢰구간 규칙의 분석으로 옮길 수 있다. $U_t(i)$ 를 $H_{t-1}$ 만으로 정해지는 임의의 수열이라 하면 다음이 성립한다.[^2]

$$
\mathbb E\lbrack R_T\rbrack=\mathbb E\sum_{t=1}^T\bigl(U_t(A_t)-\mu_{A_t}\bigr)+\mathbb E\sum_{t=1}^T\bigl(\mu_{A^\ast}-U_t(A^\ast)\bigr)
$$

$A_t$ 와 $A^\ast$ 가 $H_{t-1}$ 에 대해 같은 조건부 분포를 가지므로 $\mathbb E\lbrack U_t(A_t)\rbrack=\mathbb E\lbrack U_t(A^\ast)\rbrack$ 이고, 이것을 후회의 각 항에 더하고 빼면 위 식이다. $U_t$ 를 UCB(upper confidence bound) 규칙의 신뢰상한으로 두면 첫 합은 신뢰폭의 합이고 둘째 합은 참값이 신뢰상한을 넘는 사건에서만 양수다. 그래서 UCB 의 후회 분석이 Thompson 표집의 Bayes 후회에 그대로 쓰이고, $K$ 개의 팔에서 $O(\sqrt{KT\log T})$ 가 나온다. Thompson 표집 자신은 $U_t$ 를 계산하지 않는다.

## 문제별 후회 한계

> **정리(Agrawal–Goyal).** Bernoulli 팔에 $\mathrm{Beta}(1,1)$ 사전분포를 둔 Thompson 표집은 고정된 $\theta$ 에서 임의의 $\varepsilon\gt 0$ 에 대해 다음을 만족한다.[^3]

$$
R_T\le(1+\varepsilon)\sum_{i:\Delta_i\gt 0}\frac{\Delta_i\log T}{\mathrm{KL}(\mu_i\Vert\mu^\ast)}+O\Bigl(\frac{K}{\varepsilon^2}\Bigr)
$$

여기서 $\mathrm{KL}(p\Vert q)$ 는 앞면 확률이 $p$ 와 $q$ 인 Bernoulli 분포 사이의 KL(Kullback–Leibler) 발산이다. 증명은 최선이 아닌 팔 $i$ 를 고른 횟수를 두 사건으로 나누어 잰다. 팔 $i$ 를 $\log T/\mathrm{KL}(\mu_i\Vert\mu^\ast)$ 규모보다 많이 고른 뒤에는 그 팔의 표본값이 $\mu^\ast$ 근처를 넘을 확률이 $1/T$ 규모로 작아지고, 최선 팔의 표본값이 $\mu^\ast-\varepsilon$ 아래로 떨어지는 회차 수의 기댓값은 $T$ 와 무관한 상수로 유계다.

이 상한은 [다중 슬롯머신](multi-armed-bandits.md)의 [Lai–Robbins 하한](lai-robbins-lower-bound.md)과 $\log T$ 의 계수까지 같다. 같은 문제에서 UCB 규칙의 상한 $8\log T/\Delta_i$ 은 차수만 같고 계수는 하한보다 크다.

## 문제와 무관한 한계

손해폭에 의존하지 않는 꼴로는 같은 알고리즘의 후회가 $O(\sqrt{KT\log T})$ 이하이고, 사전분포를 정규분포로 바꾸면 $O(\sqrt{KT\log K})$ 이하다.[^3] 정보 비율(information ratio)로 분석하면 Bayes 후회는 $\sqrt{\tfrac12 KT\log K}$ 이하다.[^4] 적대적 판의 [EXP3](exp3.md) 상한 $\sqrt{2TK\log K}$ 와 $\log$ 인수 안에서 같은 차수다.

# 활용

- **온라인 실험.** 웹 페이지의 두 판본 가운데 하나를 방문자마다 보이는 A/B 실험에서, 판본별 전환 수를 성공 횟수로 두고 Beta–Bernoulli 판을 돌리면 성적이 나쁜 판본으로 가는 방문자가 실험 도중에 줄어든다. 광고 클릭률 실험에서 UCB 와 견준 결과가 Chapelle–Li 에 있다.[^5]
- **[문맥 밴딧](contextual-bandits.md).** 보상이 문맥 벡터 $x$ 의 선형함수 $\theta^\top x$ 이면 $\theta$ 에 정규 사전분포를 두고 사후분포에서 $\tilde\theta$ 를 뽑아 $\tilde\theta^\top x$ 가 가장 큰 팔을 고른다. $d$ 차원 문맥에서 후회가 $\log$ 인수를 빼고 $O(d^{3/2}\sqrt T)$ 이하다.[^6]
- **강화학습의 탐색.** [Markov 결정 과정](markov-decision-process.md)의 전이확률과 보상에 사후분포를 두고, 에피소드마다 모형 하나를 뽑아 그 모형의 최적 정책을 따르는 절차를 사후 표집 강화학습(posterior sampling for reinforcement learning, PSRL)이라 한다.
- **[Bayes 추론](bayesian-inference.md)의 계산.** 사후분포에서 표본 하나만 있으면 규칙을 돌릴 수 있으므로, 사후분포가 닫힌 꼴이 아닐 때는 [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)나 근사 사후분포에서 뽑은 표본으로 대신한다.

[^1]: W. R. Thompson, "On the likelihood that one unknown probability exceeds another in view of the evidence of two samples", Biometrika 25 (1933), 285–294.

[^2]: D. Russo, B. Van Roy, "Learning to optimize via posterior sampling", Mathematics of Operations Research 39 (2014), 1221–1243.

[^3]: S. Agrawal, N. Goyal, "Near-optimal regret bounds for Thompson sampling", Journal of the ACM 64 (2017), Article 30.

[^4]: D. Russo, B. Van Roy, "An information-theoretic analysis of Thompson sampling", Journal of Machine Learning Research 17 (2016), 1–30.

[^5]: O. Chapelle, L. Li, "An empirical evaluation of Thompson sampling", Advances in Neural Information Processing Systems 24 (2011).

[^6]: S. Agrawal, N. Goyal, "Thompson sampling for contextual bandits with linear payoffs", Proceedings of the 30th International Conference on Machine Learning (2013), 127–135.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)
- [Bayes 추론](bayesian-inference.md)

## 더 알아보기

- [정보 지향 표집](information-directed-sampling.md)

#machine_learning #probability #statistics #algorithms
