# 최선 팔 식별

# 개요

**최선 팔 식별(best-arm identification)** 은 결과를 모르는 선택지 여럿을 시험해 평균이 가장 큰 선택지를 정해진 확률 이상으로 맞히는 문제다. 제약회사가 후보 약 세 개를 시험하고 하나를 출시하려 할 때, 시험 중에 환자가 얻는 효과는 따지지 않고 마지막에 고른 약이 실제로 가장 좋은지만 따진다. 시험이 끝나면 시험 중의 성적은 따지지 않으므로, 이 문제는 이미 뒤진 것이 확실한 선택지를 일찍 빼고 남은 선택지에 시험을 몰아 같은 정확도를 더 적은 시험으로 얻는다.

# 직관

앞면 확률이 $0.6$, $0.5$, $0.1$ 인 동전 세 개가 있고, 어느 것이 $0.6$ 인지는 모른다. 던져 보고 앞면 확률이 가장 큰 동전을 틀릴 확률 $0.05$ 이하로 맞히려고 한다. 앞의 두 동전은 차이가 $0.1$ 이라 둘을 가르려면 [집중부등식](concentration-inequalities.md)으로 따져 동전마다 약 $20000$ 번을 던져야 한다. 세 동전을 똑같이 던지면 셋째 동전도 $20000$ 번 던진다.

셋째 동전은 첫째와 차이가 $0.5$ 다. 세 동전을 한 번씩 돌아가며 던지다 보면 약 $600$ 번째 바퀴에서 셋째 동전의 앞면 비율이 첫째 동전의 비율보다 확실히 낮아진다. 그때 셋째 동전을 빼고 나머지 둘만 계속 던지면, 셋째 동전에 쓸 $19000$ 번 남짓을 아낀다.

[다중 슬롯머신](multi-armed-bandits.md)에서는 던질 때마다 얻는 앞면 수가 목표라서 둘째 동전도 $\log T$ 규모로만 던진다. 최선 팔 식별은 목표가 마지막 답 하나라서 둘째 동전과 첫째 동전을 끝까지 비슷한 횟수로 던진다.

# 정의

## 고정 신뢰도

팔 $i=1,\dots,K$ 의 보상은 $\lbrack 0,1\rbrack$ 에 값을 갖는 평균 $\mu_i$ 의 분포를 따르고, 최선 팔 $a^\ast=\arg\max_i\mu_i$ 는 하나뿐이다. 알고리즘은 회차마다 팔을 하나 골라 보상을 보고, 관측만으로 정해지는 시각 $\tau$ 에 멈춰 답 $\hat a$ 를 낸다. 주어진 $\delta\in(0,1)$ 에 대해 모든 $\mu$ 에서 다음이 성립하면 이 알고리즘을 **$\delta$-PAC(probably approximately correct)** 라 한다.

$$
P(\tau\lt\infty,\quad\hat a=a^\ast)\ge 1-\delta
$$

**고정 신뢰도(fixed confidence)** 문제는 $\delta$-PAC 알고리즘 가운데 기대 표본 수 $\mathbb E\lbrack\tau\rbrack$ 를 줄이는 문제다. 직관 절은 $K=3$, $\mu=(0.6,0.5,0.1)$, $\delta=0.05$ 다.

## 고정 예산

시험 횟수 $n$ 이 미리 정해져 있고 $n$ 번 뒤에 답 $\hat a$ 를 낸다. 오답 확률 $P(\hat a\ne a^\ast)$ 를 줄이는 문제를 **고정 예산(fixed budget)** 문제라 한다. 손해폭 $\Delta_i=\mu_{a^\ast}-\mu_i$ 를 두면 $\mathbb E\lbrack\Delta_{\hat a}\rbrack$ 를 **단순 후회(simple regret)** 라 한다.

## 연속 제거

회차를 바퀴 단위로 센다. 바퀴 $r$ 마다 남은 팔을 한 번씩 고르고, 팔마다 $r$ 개 표본의 평균 $\hat\mu_i(r)$ 를 둔다. 반경을 다음으로 정한다.

$$
c_r=\sqrt{\frac{\log(4Kr^2/\delta)}{2r}}
$$

남은 팔 가운데 표본평균이 가장 큰 값을 $\hat\mu_{\max}(r)$ 라 할 때 $\hat\mu_{\max}(r)-\hat\mu_i(r)\ge 2c_r$ 인 팔 $i$ 를 뺀다. 팔이 하나 남으면 멈추고 그 팔을 답으로 낸다. 이 규칙을 **연속 제거(successive elimination)** 라 한다.[^1] 직관 절의 예에서 셋째 동전은 늦어도 $583$ 번째 바퀴에, 둘째 동전은 늦어도 $20250$ 번째 바퀴에 빠진다.

```javascript
function successiveElimination(K, delta, pull) {
  let active = [...Array(K).keys()]
  const sum = new Array(K).fill(0)
  for (let r = 1; active.length > 1; r++) {
    for (const i of active) sum[i] += pull(i)
    const radius = Math.sqrt(Math.log((4 * K * r * r) / delta) / (2 * r))
    const best = Math.max(...active.map((i) => sum[i] / r))
    active = active.filter((i) => best - sum[i] / r < 2 * radius)
  }
  return active[0]
}
```

# 성질

## 연속 제거의 정확성

연속 제거는 $\delta$-PAC 이다. Hoeffding 부등식으로 한 팔의 $r$ 개 표본평균이 참값에서 $c_r$ 이상 벗어날 확률은 $2e^{-2rc_r^2}=\delta/(2Kr^2)$ 이하이고, 모든 팔과 모든 $r$ 에 대해 더하면 $\delta\pi^2/12\lt\delta$ 이하다. 이 사건 밖에서는 $\hat\mu_{\max}(r)\le\mu_{a^\ast}+c_r$ 이고 $\hat\mu_{a^\ast}(r)\ge\mu_{a^\ast}-c_r$ 이므로 최선 팔과 최댓값의 차이가 $2c_r$ 보다 작아 최선 팔은 빠지지 않는다.

## 연속 제거의 표본 수

같은 사건에서 팔 $i\ne a^\ast$ 는 $4c_r\le\Delta_i$ 가 되는 첫 바퀴까지 빠진다. 이 바퀴는 $r_i=O\bigl(\Delta_i^{-2}\log(K/(\delta\Delta_i))\bigr)$ 이하이고, 최선 팔은 가장 작은 손해폭 $\Delta_{\min}$ 에 대한 바퀴까지 남는다. 그래서 전체 표본 수는 다음 규모다.[^1]

$$
\tau=O\Bigl(\sum_{i\ne a^\ast}\frac{1}{\Delta_i^2}\log\frac{K}{\delta\Delta_i}+\frac{1}{\Delta_{\min}^2}\log\frac{K}{\delta\Delta_{\min}}\Bigr)
$$

모든 팔을 똑같이 던지면 $K\Delta_{\min}^{-2}\log(K/\delta)$ 규모가 든다. 직관 절의 예에서 이 차이가 셋째 동전의 $19000$ 번 남짓이다.

## 하한

> **정리(Kaufmann–Cappé–Garivier).** 보상이 Bernoulli 인 모든 $\delta$-PAC 알고리즘은 다음을 만족한다.[^2]

$$
\mathbb E\lbrack\tau\rbrack\ge T^\ast(\mu)\log\frac{1}{2.4\thinspace\delta}
$$

$T^\ast(\mu)$ 는 팔마다 표본 비율 $w_i$ 를 배분했을 때, 최선 팔이 바뀌는 다른 평균 벡터 $\lambda$ 와 $\mu$ 를 가르는 KL(Kullback–Leibler) 발산의 가중합 $\sum_iw_i\mathrm{KL}(\mu_i\Vert\lambda_i)$ 를 가장 나쁜 $\lambda$ 에서 재고, 그 값을 가장 크게 하는 $w$ 에서의 역수다. 평균이 $\lbrack 0,1\rbrack$ 의 가운데 쪽에 있으면 $T^\ast(\mu)$ 는 $\sum_{i\ne a^\ast}\Delta_i^{-2}+\Delta_{\min}^{-2}$ 의 상수배다. 그래서 연속 제거의 상한은 $\log(K/\Delta_i)$ 인수를 빼고 하한과 같은 규모다.

증명은 정답이 다른 평균 벡터 $\lambda$ 로 바꿨을 때 관측의 분포가 바뀌는 정도를 KL 발산으로 잰다. 알고리즘이 두 경우를 확률 $1-\delta$ 로 가르려면 그 발산의 기댓값이 $\log(1/(2.4\delta))$ 이상이어야 하고, 발산은 팔마다 표본 수와 한 표본의 발산을 곱해 더한 값이다.

## 연속 기각

고정 예산에서는 $n$ 번을 $K-1$ 단계로 나누어, 단계마다 남은 팔을 같은 횟수씩 던지고 표본평균이 가장 작은 팔 하나를 뺀다. 이 **연속 기각(successive rejects)** 의 오답 확률은 다음 이하다.[^3]

$$
P(\hat a\ne a^\ast)\le\frac{K(K-1)}{2}\exp\Bigl(-\frac{n-K}{\overline{\log}K\cdot H_2}\Bigr)
$$

$\overline{\log}K=\tfrac12+\sum_{i=2}^K\tfrac1i$ 이고, $\Delta_{(i)}$ 를 손해폭을 작은 순서로 늘어놓은 것($\Delta_{(1)}=\Delta_{(2)}$ 로 둔다)이라 할 때 $H_2=\max_i i\thinspace\Delta_{(i)}^{-2}$ 다. 손해폭을 몰라도 쓸 수 있고, 지수의 분모가 고정 신뢰도의 표본 수 $\sum_i\Delta_i^{-2}$ 와 $\log K$ 배 안에서 같다.

## 누적 후회와의 상충

누적 후회가 작은 규칙은 단순 후회가 크다. 다중 슬롯머신의 UCB(upper confidence bound) 규칙처럼 누적 후회를 $\log n$ 규모로 누르는 규칙은 단순 후회가 $n$ 의 거듭제곱 역수 규모로만 줄고, 모든 팔을 똑같이 던지는 규칙은 누적 후회가 $n$ 에 비례하지만 단순 후회가 $n$ 에 대해 지수적으로 준다.[^4] 누적 후회를 줄이려면 나빠 보이는 팔을 덜 던져야 하고, 그러면 둘째로 좋은 팔과 최선 팔을 가르는 표본이 모자란다.

# 활용

- **A/B 실험의 결정.** 웹 페이지 판본 여럿 가운데 하나를 채택하는 실험은 실험 중의 전환이 아니라 채택한 판본의 성적이 목표이므로 최선 팔 식별이다. 실험을 언제 멈춰도 되는지를 $\delta$-PAC 의 멈춤 규칙이 정한다.
- **하이퍼파라미터 탐색.** 설정 여럿을 적은 예산으로 학습시키고 성적이 나쁜 절반을 버리며 남은 설정에 예산을 두 배씩 주는 [연속 절반](successive-halving.md)(successive halving)은 연속 기각의 변형이고, Hyperband 가 이것을 여러 예산 수준에서 돌린다.[^5]
- **선택 절차.** 처리법 $K$ 개 가운데 평균이 가장 큰 것을 확률 $1-\delta$ 로 고르는 통계학의 순위·선택 절차는 같은 문제를 정규분포에서 다룬다. 두 팔이면 [순차확률비 검정](sequential-probability-ratio-test.md)이 멈춤 규칙을 준다.
- **게임 트리 탐색의 뿌리.** 몬테카를로 트리 탐색에서 뿌리의 수를 고르는 단계는 마지막에 둘 수 하나를 정하는 문제라서, 뿌리에서만 누적 후회 대신 단순 후회를 줄이는 규칙을 쓰기도 한다.

[^1]: E. Even-Dar, S. Mannor, Y. Mansour, "Action elimination and stopping conditions for the multi-armed bandit and reinforcement learning problems", Journal of Machine Learning Research 7 (2006), 1079–1105.

[^2]: E. Kaufmann, O. Cappé, A. Garivier, "On the complexity of best-arm identification in multi-armed bandit models", Journal of Machine Learning Research 17 (2016), 1–42.

[^3]: J.-Y. Audibert, S. Bubeck, R. Munos, "Best arm identification in multi-armed bandits", Proceedings of the 23rd Conference on Learning Theory (2010), 41–53.

[^4]: S. Bubeck, R. Munos, G. Stoltz, "Pure exploration in multi-armed bandits problems", Algorithmic Learning Theory (2009), 23–37.

[^5]: L. Li, K. Jamieson, G. DeSalvo, A. Rostamizadeh, A. Talwalkar, "Hyperband: a novel bandit-based approach to hyperparameter optimization", Journal of Machine Learning Research 18 (2018), 1–52.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)

## 더 알아보기

- [Track-and-Stop](track-and-stop.md)
- [연속 절반](successive-halving.md)

#machine_learning #statistics #probability #algorithms
