# 반사실적 후회 최소화

# 개요

**반사실적 후회 최소화(counterfactual regret minimization, CFR)** 는 상대의 패를 모르는 채 여러 번 수를 두는 게임에서, 수를 두는 자리마다 따로 후회를 쌓고 줄여 균형을 근사하는 반복 알고리즘이다. 포커에서 내 패를 모르는 상대가 내 베팅을 보고 따라갈지 접을지 정할 때, 상대가 고를 수 있는 전략은 자리마다 행동을 하나씩 정한 조합이라 자리 수에 대해 지수적으로 많다. CFR 은 전략 전체 대신 자리마다 "그 자리에 왔다면" 얻었을 값으로 후회를 계산하고, 그 후회들의 합이 전체 후회를 넘지 않는다는 사실로 자리 수에 비례하는 계산만으로 균형에 다가간다.

# 직관

두 사람이 하는 작은 포커를 본다. 참가자 1 이 높은 패나 낮은 패를 확률 $1/2$ 씩 받아 자기만 본다. 참가자 1 은 확인이나 베팅을 고르고, 확인하면 바로 패를 열어 높은 패면 $1$ 을 따고 낮은 패면 $1$ 을 잃는다.

베팅하면 패를 보지 못한 참가자 2 가 접거나 따라간다. 접으면 참가자 1 이 $1$ 을 따고, 따라가면 패를 열어 높은 패면 $2$ 를 따고 낮은 패면 $2$ 를 잃는다.

참가자 2 는 베팅을 보았을 때 두 마디 가운데 어디에 있는지 모른다. 참가자 1 이 높은 패로는 늘 베팅하고 낮은 패로는 절반만 베팅한다고 둔다. 높은 패의 베팅 마디에 올 확률은 $1/2$, 낮은 패의 베팅 마디에 올 확률은 $1/2\cdot 1/2=1/4$ 다. 참가자 2 가 따라갈 때의 값을 이 확률로 무게를 주어 더하면 다음과 같다.

$$
\begin{aligned}
\text{따라가기} &: \tfrac12\cdot(-2)+\tfrac14\cdot 2=-\tfrac12 \cr
\text{접기} &: \tfrac12\cdot(-1)+\tfrac14\cdot(-1)=-\tfrac34
\end{aligned}
$$

참가자 2 가 지금 반반으로 고르고 있으면 지금의 값은 $-5/8$ 이다. 늘 따라갔다면 $1/8$ 을 더 받았고 늘 접었다면 $1/8$ 을 덜 받았다. 이 차이가 그 자리의 후회이고, [후회 맞추기](regret-matching.md)는 양의 후회에 비례해 다음 회의 확률을 정한다.

이 계산에는 참가자 2 자신의 다른 선택이 들어가지 않는다. 마디에 올 확률은 패를 나누는 우연과 참가자 1 의 선택으로만 정해졌다. 참가자 2 가 그 자리에 오려고 했다고 치고 계산하므로 이 값을 반사실적 값이라 한다. 참가자 1 의 두 자리(높은 패, 낮은 패)도 같은 방법으로 따로 계산한다.

# 정의

## 차례 게임과 도달 확률

유한 차례 게임에서 시작부터 어느 마디까지의 수의 열을 **이력(history)** $h$ 라 하고, 끝 마디를 $z$ 로 쓴다. 참가자 $i$ 의 결정 마디들은 [부분게임 완전 균형](subgame-perfect-equilibrium.md) 문서의 정보집합으로 묶이고, 정보집합 $I$ 에서 고를 수 있는 행동의 집합을 $A(I)$ 라 한다. 모든 참가자가 자기가 앞서 둔 수와 본 것을 잊지 않는다고 놓는다. 이 가정을 **완전 기억(perfect recall)** 이라 한다.

**행동전략(behavior strategy)** $\sigma_i$ 는 정보집합 $I$ 마다 $A(I)$ 위의 확률분포 $\sigma_i(I)$ 를 준다. 전략 조합 $\sigma$ 에서 이력 $h$ 에 이를 확률 $\pi^\sigma(h)$ 는 $h$ 에 든 모든 수의 확률의 곱이다. 그 가운데 참가자 $i$ 의 수를 뺀 곱을 $\pi^\sigma_{-i}(h)$, $i$ 의 수만의 곱을 $\pi^\sigma_i(h)$ 로 쓴다.

직관 절에서 참가자 2 의 정보집합은 높은 패의 베팅 마디와 낮은 패의 베팅 마디 둘로 되어 있다. 두 마디의 $\pi^\sigma_{-2}$ 는 $1/2$ 과 $1/4$ 이다.

## 반사실적 값과 후회

참가자 $i$ 의 정보집합 $I$ 의 **반사실적 값(counterfactual value)** 은 다음이다. $\pi^\sigma(h,z)$ 는 $h$ 에서 $z$ 로 갈 확률이고 $u_i(z)$ 는 $z$ 에서 $i$ 가 받는 값이다.

$$
v_i(\sigma,I)=\sum_{h\in I}\sum_{z\sqsupseteq h}\pi^\sigma_{-i}(h)\thinspace\pi^\sigma(h,z)\thinspace u_i(z)
$$

$\sigma_{I\to a}$ 는 $I$ 에서만 행동 $a$ 를 확률 $1$ 로 고르도록 $\sigma$ 를 바꾼 것이다. 전략 조합의 열 $\sigma^1,\dots,\sigma^T$ 에 대해 $I$ 에서 행동 $a$ 의 **반사실적 후회(counterfactual regret)** 는 다음이다.

$$
R^T(I,a)=\sum_{t=1}^T\bigl(v_i(\sigma^t_{I\to a},I)-v_i(\sigma^t,I)\bigr)
$$

직관 절의 한 회에서 따라가기의 반사실적 후회는 $-1/2-(-5/8)=1/8$, 접기의 것은 $-3/4-(-5/8)=-1/8$ 이다.

## 알고리즘

CFR 은 균등한 행동전략에서 시작해 회 $t$ 마다 다음을 한다.

1. 모든 참가자의 모든 정보집합 $I$ 와 행동 $a$ 에 대해 $v_i(\sigma^t_{I\to a},I)$ 와 $v_i(\sigma^t,I)$ 를 게임 나무를 한 번 훑어 계산하고 $R^t(I,a)$ 를 갱신한다.
2. $R^t(I,a)^{+}=\max(R^t(I,a),0)$ 에 비례해 $\sigma^{t+1}(I)(a)$ 를 정한다. 양의 후회가 없으면 균등분포를 쓴다.
3. 평균 전략을 자기 도달 확률로 무게를 주어 쌓는다.

$$
\bar\sigma^T_i(I)(a)=\frac{\sum_{t=1}^T\pi^{\sigma^t}\_i(I)\thinspace\sigma^t_i(I)(a)}{\sum_{t=1}^T\pi^{\sigma^t}\_i(I)}
$$

여기서 $\pi^\sigma_i(I)$ 는 $I$ 의 마디에 이르는 데 $i$ 의 수가 주는 확률이고, 완전 기억 때문에 $I$ 의 모든 마디에서 같다.

```javascript
// 한 회: 나무를 훑으며 참가자 i 의 정보집합마다 반사실적 후회를 쌓는다
function cfr(h, i, reachI, reachOthers) {
  if (isTerminal(h)) return utility(h, i)
  if (isChance(h)) {
    let v = 0
    for (const [a, p] of chanceOutcomes(h)) v += p * cfr(child(h, a), i, reachI, reachOthers * p)
    return v
  }
  const I = infoSet(h), sigma = currentStrategy(I)   // 양의 후회에 비례한 분포
  const actionValue = {}
  let v = 0
  for (const a of actions(I)) {
    actionValue[a] = player(h) === i
      ? cfr(child(h, a), i, reachI * sigma[a], reachOthers)
      : cfr(child(h, a), i, reachI, reachOthers * sigma[a])
    v += sigma[a] * actionValue[a]
  }
  if (player(h) === i) {
    for (const a of actions(I)) {
      regret[I][a] += reachOthers * (actionValue[a] - v)
      strategySum[I][a] += reachI * sigma[a]
    }
  }
  return v
}
```

# 성질

## 후회의 분해

참가자 $i$ 의 전체 후회 $R^T_i$ 는 전략 전체를 하나로 바꾸었을 때 더 받았을 값의 최댓값이다.

정리(Zinkevich–Johanson–Bowling–Piccione)[^1]. 완전 기억 아래 다음이 성립한다. $\mathcal I_i$ 는 $i$ 의 정보집합 전체다.

$$
R^T_i\le\sum_{I\in\mathcal I_i}\max_{a\in A(I)}R^T(I,a)^{+}
$$

증명의 요지. $i$ 가 바꾼 전략의 값을 나무의 위에서 아래로 정보집합마다 나눈다. 완전 기억이면 $i$ 의 정보집합들이 나무 모양으로 늘어서므로, 한 정보집합에서 바꾼 효과는 그 아래 정보집합들의 반사실적 값으로 적힌다. 귀납하면 전체 이득이 정보집합마다의 후회의 합을 넘지 않는다.

각 정보집합에서 후회 맞추기는 $\max_aR^T(I,a)^{+}\le\Delta\sqrt{\lvert A(I)\rvert T}$ 를 준다. $\Delta$ 는 값의 범위다. 그래서 전체 후회는 다음으로 묶인다.

$$
\frac{R^T_i}{T}\le\frac{\Delta\thinspace\lvert\mathcal I_i\rvert\sqrt{\max_I\lvert A(I)\rvert}}{\sqrt T}
$$

이 상한은 정보집합 수에 비례한다. 순수전략의 수는 정보집합 수에 대해 지수적이므로 전략 전체에 후회 맞추기를 쓰면 계산이 그만큼 커진다.

## 평균 전략의 수렴

정리. 두 사람의 영합 게임(zero-sum game)에서 두 참가자의 평균 후회 $R^T_i/T$ 가 모두 $\varepsilon$ 이하이면, 평균 전략 조합 $(\bar\sigma^T_1,\bar\sigma^T_2)$ 는 어느 참가자도 혼자 바꾸어 $2\varepsilon$ 넘게 더 받지 못하는 근사 [Nash 균형](nash-equilibrium.md)이다.

증명의 요지. 완전 기억이면 $\bar\sigma^T_i$ 는 $\sigma^1_i,\dots,\sigma^T_i$ 를 고르게 섞은 것과 모든 끝 마디에 같은 확률을 준다. 평균 전략의 정의에서 자기 도달 확률로 무게를 준 것이 이 때문이다. 상대의 평균 전략에 대한 최선 응답의 값은 평균 후회만큼만 실제 평균값보다 크고, [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)로 두 값이 게임의 값을 사이에 둔다.

직관 절의 게임에서 균형은 참가자 1 이 높은 패로 늘 베팅하고 낮은 패로 확률 $1/3$ 로 베팅하며, 참가자 2 가 확률 $2/3$ 로 따라가는 것이다. 이 확률에서 참가자 2 의 반사실적 값은 따라가기와 접기가 같고, 참가자 1 의 낮은 패에서 확인($-1$)과 베팅($1-3\cdot 2/3=-1$)이 같다. 게임의 값은 참가자 1 에게 $1/3$ 이다. CFR 의 평균 전략은 이 균형으로 다가간다.

세 사람 이상의 게임이나 합이 $0$ 이 아닌 게임에서는 평균 전략이 Nash 균형으로 수렴한다는 보장이 없다. 이때 평균 전략의 경험 분포는 거친 상관균형(coarse correlated equilibrium)으로 다가간다.

## 변형

- CFR+. 후회를 쌓을 때마다 $0$ 아래로 내려가지 않게 자르고, 두 참가자를 번갈아 갱신하고, 평균에서 뒤 회차에 큰 무게를 준다. 실제 수렴이 CFR 보다 빠르다[^2].
- 표본 CFR. 매 회 나무 전체 대신 우연의 결과나 상대의 행동을 표본으로 뽑아 한 갈래만 훑고, 뽑힐 확률로 나눈 값으로 후회를 갱신한다. 기댓값이 원래의 반사실적 값과 같다[^3].

# 활용

- 포커. Bowling 등은 CFR+ 로 두 사람 고정 베팅 Texas Hold'em 의 근사 균형을 계산했고, 이 전략을 아는 상대가 최선으로 응해도 한 판에 $0.001$ 빅 블라인드(big blind) 미만만 더 딸 수 있다[^4].
- [Blackwell 접근 가능성 정리](blackwell-approachability.md). 정보집합마다의 후회 벡터가 음의 직교 영역으로 다가가게 하는 전략이 후회 맞추기이고, CFR 은 이것을 정보집합마다 따로 쓴다.
- 영합 게임의 균형 계산. 정보집합 수가 많아 [열 형식](sequence-form.md)의 선형계획으로도 풀 수 없는 불완전 정보 게임에서 근사 균형을 얻는 주된 방법이다.

[^1]: M. Zinkevich, M. Johanson, M. Bowling, C. Piccione, "Regret minimization in games with incomplete information", Advances in Neural Information Processing Systems 20 (2007), 1729–1736
[^2]: O. Tammelin, "Solving large imperfect information games using CFR+", arXiv:1407.5042 (2014)
[^3]: M. Lanctot, K. Waugh, M. Zinkevich, M. Bowling, "Monte Carlo sampling for regret minimization in extensive games", Advances in Neural Information Processing Systems 22 (2009), 1078–1086
[^4]: M. Bowling, N. Burch, M. Johanson, O. Tammelin, "Heads-up limit hold'em poker is solved", Science 347 (2015), 145–149, https://doi.org/10.1126/science.1259433

# 연관 문서

## 선수지식

- [후회 맞추기](regret-matching.md)
- [부분게임 완전 균형](subgame-perfect-equilibrium.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #algorithms
