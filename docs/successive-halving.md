# 연속 절반

# 개요

**연속 절반(successive halving)** 은 후보 여럿에 시험 예산을 똑같이 나눠 준 뒤 성적이 나쁜 절반을 버리고, 남은 절반에 같은 크기의 예산을 다시 나눠 주기를 후보가 하나 남을 때까지 되풀이하는 선택 절차다. 신경망 설정 $8$ 개 가운데 하나를 고르는데 학습 에포크를 모두 합해 $24$ 번밖에 돌릴 수 없으면, 설정마다 $3$ 에포크씩 나누어서는 비슷한 설정 둘을 가를 수 없다. 연속 절반은 첫 에포크에서 이미 뒤진 설정을 버리고 그 예산을 마지막까지 남은 설정의 학습에 몰아, 끝까지 다투는 설정들이 더 오래 학습된 상태에서 비교되게 한다.

# 직관

설정 $8$ 개를 각각 $1$ 에포크씩 학습시키면 $8$ 에포크를 쓴다. 검증 손실이 작은 $4$ 개를 남기고 각각 $2$ 에포크씩 더 학습시키면 다시 $8$ 에포크를 쓴다. 남은 $4$ 개 가운데 $2$ 개를 남겨 $4$ 에포크씩 더 학습시키면 또 $8$ 에포크다. 합해서 $24$ 에포크로, 마지막 두 설정은 $1+2+4=7$ 에포크까지 학습된 손실로 비교된다.

첫 바퀴에서 버린 설정은 $1$ 에포크의 손실만 보고 버렸다. 학습 초반 손실이 크게 뒤진 설정은 끝까지 뒤지는 일이 많아서 이 판단이 맞는 경우가 많다. 끝까지 다툰 두 설정은 손실 차이가 작아 $1$ 에포크로는 가를 수 없지만, $7$ 에포크까지 학습되어 있어 순서가 굳은 뒤에 비교된다.

[최선 팔 식별](best-arm-identification.md)로 보면 설정 하나가 팔 하나이고, 에포크 하나가 팔을 한 번 고르는 것이다. 차이가 큰 팔은 적은 표본으로, 차이가 작은 팔은 많은 표본으로 가른다는 원리를 손해폭을 모르는 채로 따른다.

# 정의

## 연속 절반

팔 $n$ 개와 전체 예산 $T$ 가 주어진다. $S_0$ 을 모든 팔의 집합으로 두고, 바퀴 $r=0,1,\dots,\lceil\log_2 n\rceil-1$ 마다 다음을 한다.

1. $S_r$ 의 팔마다 다음 횟수만큼 표본을 더 뽑는다.
2. 지금까지 뽑은 표본의 평균이 큰 순서로 $\lceil\lvert S_r\rvert/2\rceil$ 개를 남겨 $S_{r+1}$ 로 둔다.

1단계의 횟수는 다음이다.

$$
t_r=\Bigl\lfloor\frac{T}{\lvert S_r\rvert\lceil\log_2 n\rceil}\Bigr\rfloor
$$

마지막에 남은 팔을 답으로 낸다. 바퀴마다 쓰는 예산이 $T/\lceil\log_2 n\rceil$ 로 같다. 직관 절은 $n=8$, $T=24$ 이고 바퀴마다 $8$ 에포크를 쓴다.

```javascript
function successiveHalving(arms, budget, pull) {
  let active = arms.slice()
  const rounds = Math.ceil(Math.log2(arms.length))
  const sum = new Map(arms.map((a) => [a, 0]))
  const count = new Map(arms.map((a) => [a, 0]))
  for (let r = 0; r < rounds; r++) {
    const t = Math.floor(budget / (active.length * rounds))
    for (const a of active) {
      for (let j = 0; j < t; j++) sum.set(a, sum.get(a) + pull(a))
      count.set(a, count.get(a) + t)
    }
    active.sort((a, b) => sum.get(b) / count.get(b) - sum.get(a) / count.get(a))
    active = active.slice(0, Math.ceil(active.length / 2))
  }
  return active[0]
}
```

## Hyperband

하이퍼파라미터 조정에서는 설정 하나에 줄 수 있는 자원(에포크 수, 자료 크기)의 상한 $R$ 과 버리는 비율 $\eta\gt 1$ 을 정한다. 여기서는 바퀴마다 절반 대신 $1/\eta$ 만 남기는 연속 절반을 쓴다. 예산이 같을 때 처음 후보 수 $m$ 을 늘리면 후보마다 받는 첫 자원이 줄어든다. $m$ 을 크게 잡을지 첫 자원을 크게 잡을지는 손실 곡선이 얼마나 일찍 순서를 굳히는지에 달렸고, 이것은 미리 모른다.

**Hyperband** 는 $s_{\max}=\lfloor\log_\eta R\rfloor$ 로 두고 $s=s_{\max},\dots,0$ 마다 연속 절반을 한 번씩 돌리는 절차다.[^1] 단계 $s$ 에서는 무작위 설정 $m_s$ 개를 첫 자원 $R\eta^{-s}$ 로 시작하고, $m_s$ 는 다음이다.

$$
m_s=\Bigl\lceil\frac{s_{\max}+1}{s+1}\eta^s\Bigr\rceil
$$

$s=s_{\max}$ 는 후보를 많이 두고 일찍 버리는 단계이고, $s=0$ 은 후보 몇 개를 처음부터 자원 $R$ 로 학습시키는 무작위 탐색이다. $R=81$, $\eta=3$ 이면 $s_{\max}=4$ 이고, 단계 $4$ 는 설정 $81$ 개를 $1$ 에포크로, 단계 $0$ 은 설정 $5$ 개를 $81$ 에포크로 시작한다.

# 성질

## 고정 예산 오답 확률

정리(Karnin–Koren–Somekh). 보상이 $\lbrack 0,1\rbrack$ 에 들면 연속 절반이 최선 팔을 놓칠 확률은 다음 이하다.[^2]

$$
P(\hat a\ne a^\ast)\le 3\log_2 n\cdot\exp\Bigl(-\frac{T}{8H_2\log_2 n}\Bigr)
$$

$H_2=\max_i i\thinspace\Delta_{(i)}^{-2}$ 는 [최선 팔 식별](best-arm-identification.md)의 연속 기각에 나오는 양과 같다. 바퀴 $r$ 에서 최선 팔이 버려지려면 남은 팔의 $3/4$ 가운데 적어도 $1/3$ 이 최선 팔보다 높은 표본평균을 보여야 하고, Hoeffding 부등식으로 이 확률을 바퀴마다 $3\exp(-t_r\Delta^2/8)$ 규모로 누른다. 바퀴 수 $\log_2 n$ 에 걸쳐 더하면 위 식이다.

연속 기각의 상한은 지수의 분모에 $\overline{\log}K$ 가 있어 $\log_2 n$ 과 같은 규모이고, 연속 절반은 바퀴 수가 $n-1$ 이 아니라 $\log_2 n$ 이라 남은 팔을 한꺼번에 모아 평가하기 쉽다.

## 확률 모형이 없는 판

하이퍼파라미터 조정의 손실 곡선은 같은 확률분포에서 뽑은 표본의 평균이 아니라, 자원 $k$ 를 쓴 뒤의 손실 $\ell_i(k)$ 가 극한 $\nu_i=\lim_k\ell_i(k)$ 로 다가가는 수열이다. 연속 절반은 이 판에서도 쓸 수 있다. 바퀴마다 남은 설정에 준 자원에서의 손실 순서가 극한의 순서와 같아지면 최선 설정을 돌려준다.[^3] 모든 설정에서 $\lvert\ell_i(j)-\nu_i\rvert\le\gamma(k)$ ($j\ge k$) 인 감소함수 $\gamma$ 를 두고, $\gamma(k)$ 가 $(\nu_i-\nu_{a^\ast})/2$ 이하가 되는 첫 자원을 $k_i$ 라 하자. 극한이 작은 순서로 설정에 번호를 붙이면, 필요한 예산은 $2\lceil\log_2 n\rceil\max_i i\thinspace k_i$ 규모다.

## Hyperband 의 손실

Hyperband 는 단계 $s_{\max}+1$ 개를 모두 돌리므로, 가장 알맞은 단계 하나만 알고 돌린 경우와 견주어 자원을 $s_{\max}+1$ 배, 곧 $\log_\eta R$ 배 남짓 더 쓴다.[^1] 그 대가로 손실 곡선이 순서를 일찍 굳히는지 늦게 굳히는지 모르는 채로 쓸 수 있다.

# 활용

- 하이퍼파라미터 조정. 학습률, 가중치 감쇠, 층의 폭을 무작위로 뽑은 설정들을 에포크 단위로 학습시키며 버린다. 같은 시간에 무작위 탐색보다 훨씬 많은 설정을 시험한다.[^1]
- 비동기 판. 계산 장치 여럿이 따로 학습시킬 때 바퀴가 끝나기를 기다리지 않고, 한 설정이 자원 단계에 닿으면 그 단계에서 지금까지 본 설정 가운데 상위 $1/\eta$ 에 드는지만 보고 승격시킨다. 이것을 ASHA(asynchronous successive halving algorithm)라 한다.
- [Bayes 최적화](bayesian-optimization.md)와 결합. Hyperband 의 무작위 설정 표본을 Bayes 최적화의 모형에서 뽑은 설정으로 바꾸면, 일찍 버리는 장점과 다음 설정을 모형으로 고르는 장점을 함께 얻는다.

[^1]: L. Li, K. Jamieson, G. DeSalvo, A. Rostamizadeh, A. Talwalkar, "Hyperband: a novel bandit-based approach to hyperparameter optimization", Journal of Machine Learning Research 18 (2018), 1–52.

[^2]: Z. Karnin, T. Koren, O. Somekh, "Almost optimal exploration in multi-armed bandits", Proceedings of the 30th International Conference on Machine Learning (2013), 1238–1246.

[^3]: K. Jamieson, A. Talwalkar, "Non-stochastic best arm identification and hyperparameter optimization", Proceedings of the 19th International Conference on Artificial Intelligence and Statistics (2016), 240–248.

# 연관 문서

## 선수지식

- [최선 팔 식별](best-arm-identification.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #optimization #algorithms #statistics
