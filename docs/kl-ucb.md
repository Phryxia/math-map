# KL-UCB

# 개요

**KL-UCB(Kullback–Leibler upper confidence bound)** 는 결과를 모르는 선택지 여럿 가운데 하나를 되풀이해 고를 때, 각 선택지의 평균이 가능한 범위의 위쪽 끝을 [KL divergence](kl-divergence.md)로 재고 그 값이 가장 큰 선택지를 고르는 규칙이다. 동전을 $40$ 번 던져 앞면이 $4$ 번 나왔으면 앞면 확률이 $0.58$ 일 리는 거의 없는데, [다중 슬롯머신](multi-armed-bandits.md)의 UCB 규칙은 이 동전의 위쪽 끝을 $0.58$ 로 잡아 쓸데없이 더 던진다. KL-UCB 는 앞면 확률이 $q$ 인 동전에서 지금의 결과가 나올 가능성으로 위쪽 끝을 정해 이 동전의 끝을 $0.30$ 으로 잡고, 그만큼 덜 던진다.

# 직관

$100$ 번째 회차에 동전 A 는 $40$ 번 던져 앞면 $4$ 번, 동전 B 는 $40$ 번 던져 앞면 $20$ 번이다. UCB 규칙은 비율에 $\sqrt{2\log t/N}=\sqrt{2\log 100/40}\approx 0.48$ 을 더해 A 는 $0.58$, B 는 $0.98$ 을 위쪽 끝으로 쓴다. 더하는 폭이 비율과 상관없이 같다.

앞면 확률이 $0.58$ 인 동전을 $40$ 번 던지면 앞면 수의 평균이 $23$ 이고 표준편차가 $3$ 남짓이라, 앞면이 $4$ 번 이하로 나오는 일은 거의 없다. 앞면 확률이 $0$ 근처인 동전은 결과가 덜 흩어지므로, 비율이 $0.1$ 이면 참값이 $0.1$ 에서 멀리 있을 수 없다. 더하는 폭은 비율이 $0$ 이나 $1$ 에 가까울수록 좁아야 한다.

앞면 확률이 $q$ 일 때 비율 $\hat\mu$ 가 나올 가능성은 $e^{-N\mathrm{kl}(\hat\mu,q)}$ 규모다. 여기서 $\mathrm{kl}$ 은 두 Bernoulli 분포의 KL divergence 이다. 이 가능성이 $1/t$ 이상인 $q$ 가운데 가장 큰 것을 위쪽 끝으로 쓰면 A 는 $0.30$, B 는 $0.73$ 이다. A 는 UCB 규칙에서보다 훨씬 낮은 값을 받아 덜 뽑힌다.

# 정의

## Bernoulli KL divergence

$p,q\in\lbrack 0,1\rbrack$ 에 대해 다음을 앞면 확률이 $p$, $q$ 인 Bernoulli 분포 사이의 KL divergence 라 한다.

$$
\mathrm{kl}(p,q)=p\log\frac pq+(1-p)\log\frac{1-p}{1-q}
$$

$p$ 를 고정하면 $q\mapsto\mathrm{kl}(p,q)$ 는 $q=p$ 에서 $0$ 이고 $\lbrack p,1)$ 에서 증가한다. 직관 절의 A 는 $\hat\mu=0.1$, $N=40$ 이고, $40\thinspace\mathrm{kl}(0.1,q)=\log 100$ 의 해가 $q\approx 0.30$ 이다.

## KL-UCB

팔 $i$ 의 표본평균을 $\hat\mu_i(t)$, 고른 횟수를 $N_i(t)$ 라 하고 상수 $c\ge 0$ 을 둔다. 회차 $t$ 의 지표를 다음으로 정한다.

$$
U_i(t)=\max\Bigl\lbrace q\in\lbrack\hat\mu_i,1\rbrack:\ N_i\thinspace\mathrm{kl}(\hat\mu_i,q)\le\log t+c\log\log t\Bigr\rbrace
$$

각 팔을 한 번씩 고른 뒤 $U_i(t-1)$ 이 가장 큰 팔을 고르는 규칙을 **KL-UCB** 라 한다.[^1] $\mathrm{kl}(\hat\mu_i,\cdot)$ 이 증가하므로 $U_i$ 는 [이분법](bisection-method.md)으로 구한다. 직관 절은 $c=0$, $t=100$ 이다.

```javascript
function klBernoulli(p, q) {
  const eps = 1e-12
  q = Math.min(Math.max(q, eps), 1 - eps)
  let v = 0
  if (p > 0) v += p * Math.log(p / q)
  if (p < 1) v += (1 - p) * Math.log((1 - p) / (1 - q))
  return v
}

function klIndex(mean, count, level) {
  let lo = mean
  let hi = 1
  for (let k = 0; k < 50; k++) {
    const mid = (lo + hi) / 2
    if (count * klBernoulli(mean, mid) <= level) lo = mid
    else hi = mid
  }
  return lo
}
```

# 성질

## UCB 지표와의 비교

Pinsker 부등식(Pinsker's inequality)으로 $\mathrm{kl}(p,q)\ge 2(p-q)^2$ 이다. 그래서 $N\mathrm{kl}(\hat\mu,q)\le L$ 이면 $q-\hat\mu\le\sqrt{L/(2N)}$ 이고, KL-UCB 의 지표는 Hoeffding 부등식으로 만든 지표 $\hat\mu+\sqrt{L/(2N)}$ 이하다. 두 지표의 차이는 $\hat\mu$ 가 $0$ 이나 $1$ 에 가까울 때 커진다. 직관 절의 A 에서 $L=\log 100$ 이면 Hoeffding 지표는 $0.34$, KL-UCB 지표는 $0.30$ 이다.

## 후회 한계

> **정리(Garivier–Cappé).** 보상이 Bernoulli 이고 $c=3$ 이면, 최선이 아닌 팔 $i$ 와 임의의 $\varepsilon\gt 0$ 에 대해 다음이 성립한다.[^1]

$$
\mathbb E\lbrack N_i(T)\rbrack\le\frac{(1+\varepsilon)\log T}{\mathrm{kl}(\mu_i,\mu^\ast)}+O(\log\log T)+C(\varepsilon)
$$

그래서 후회는 다음을 만족한다.

$$
\limsup\_{T\to\infty}\frac{R_T}{\log T}\le\sum_{i:\Delta_i\gt 0}\frac{\Delta_i}{\mathrm{kl}(\mu_i,\mu^\ast)}
$$

우변은 [다중 슬롯머신](multi-armed-bandits.md)의 [Lai–Robbins 하한](lai-robbins-lower-bound.md)과 같다. UCB 규칙의 상한 $8\log T/\Delta_i$ 은 $\mathrm{kl}(\mu_i,\mu^\ast)\ge 2\Delta_i^2$ 이므로 하한보다 크다. 증명은 두 사건으로 나눈다. 최선 팔의 지표가 $\mu^\ast$ 아래로 떨어지는 회차 수는 자기 정규화 편차 부등식으로 $O(\log\log T)$ 이하이고, 팔 $i$ 를 $\log T/\mathrm{kl}(\mu_i,\mu^\ast)$ 의 $(1+\varepsilon)$ 배보다 많이 고른 뒤에는 그 팔의 지표가 $\mu^\ast$ 를 넘을 확률이 작다.

## 지수족으로의 확장

보상이 한 매개변수 지수족(정규분포, 지수분포, [Poisson 분포](poisson-distribution.md))을 따르면 $\mathrm{kl}$ 을 그 족의 두 분포 사이의 KL divergence 로 바꾼 지표가 같은 한계를 준다.[^2] 분산이 $\sigma^2$ 로 알려진 정규분포에서는 $\mathrm{kl}(p,q)=(p-q)^2/(2\sigma^2)$ 이라 지표가 UCB 꼴의 $\hat\mu+\sigma\sqrt{2L/N}$ 이 된다.

# 활용

- **클릭률 실험.** 광고나 추천 항목의 클릭률은 대개 $0.01$ 규모라 Hoeffding 폭이 클릭률보다 훨씬 크다. KL-UCB 는 이런 작은 확률에서 폭을 좁혀 클릭률이 낮은 항목을 덜 보인다.
- **[최선 팔 식별](best-arm-identification.md).** 멈춤 규칙과 제거 규칙의 신뢰구간을 Hoeffding 대신 KL divergence 로 만들면 필요한 표본 수가 Kaufmann–Cappé–Garivier 하한의 $T^\ast(\mu)$ 에 가까워진다.
- **몬테카를로 트리 탐색.** 승패가 $0$ 과 $1$ 인 게임에서 노드의 승률 지표를 KL-UCB 로 바꿔 쓴다.

[^1]: A. Garivier, O. Cappé, "The KL-UCB algorithm for bounded stochastic bandits and beyond", Proceedings of the 24th Annual Conference on Learning Theory (2011), 359–376.

[^2]: O. Cappé, A. Garivier, O.-A. Maillard, R. Munos, G. Stoltz, "Kullback–Leibler upper confidence bounds for optimal sequential allocation", Annals of Statistics 41 (2013), 1516–1541.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)
- [KL divergence](kl-divergence.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #probability #statistics #algorithms
