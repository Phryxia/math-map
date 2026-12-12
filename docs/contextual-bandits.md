# 문맥 밴딧

# 개요

**문맥 밴딧(contextual bandit)** 은 매 회차 상황에 대한 정보를 먼저 보고 나서 선택지 하나를 고르고, 고른 선택지의 결과만 보는 문제다. 뉴스 사이트가 방문자마다 기사 두 개 가운데 하나를 첫 화면에 올린다고 하자. 젊은 방문자는 스포츠 기사를, 나이 든 방문자는 경제 기사를 더 누르는데, 방문자를 가리지 않고 기사 하나를 고르는 규칙은 이 차이를 쓰지 못한다. 문맥 밴딧은 방문자의 특징 벡터와 기사의 클릭률 사이에 선형 관계를 두고, 그 관계를 회귀로 추정하면서 추정이 덜 된 방향에 가산점을 주어 고른다.

# 직관

방문자의 절반은 젊고 절반은 나이가 많다. 스포츠 기사의 클릭률은 젊은 방문자에게 $0.8$, 나이 든 방문자에게 $0.2$ 이고, 경제 기사는 $0.3$ 과 $0.7$ 이다. 방문자를 가리지 않으면 두 기사의 클릭률은 모두 $0.5$ 다. 그래서 [다중 슬롯머신](multi-armed-bandits.md)의 규칙을 그대로 쓰면 어느 기사를 골라도 클릭률이 $0.5$ 에 머문다.

젊은 방문자에게 스포츠, 나이 든 방문자에게 경제를 올리면 클릭률은 $(0.8+0.7)/2=0.75$ 다. 나이로 방문자를 두 무리로 나누고 무리마다 따로 다중 슬롯머신을 돌리면 이 값에 다가간다.

특징이 나이 하나가 아니라 예/아니오로 답하는 질문 $20$ 개이면 무리가 $2^{20}$ 개로 늘어나, 한 무리에 방문자가 몇 명 오지 않는다. 그래서 클릭률이 특징의 가중합이라고 가정한다. 기사마다 가중치 벡터 하나만 추정하면 되고, 한 무리에서 본 클릭이 같은 특징을 가진 다른 무리의 추정에도 쓰인다. 가중치는 [선형회귀](linear-regression.md)로 추정하고, 특징 방향 가운데 자료가 적은 방향에 큰 가산점을 준다.

# 정의

## 선형 문맥 밴딧

회차 $t=1,\dots,T$ 마다 팔 $a=1,\dots,K$ 의 특징 벡터 $x_{t,a}\in\mathbb R^d$ 가 주어진다. 알고리즘은 팔 $A_t$ 를 고르고 다음 보상을 본다.

$$
r_t=\theta_\ast^\top x_{t,A_t}+\eta_t
$$

$\theta_\ast\in\mathbb R^d$ 는 모르는 벡터이고, 잡음 $\eta_t$ 는 과거가 주어졌을 때 평균 $0$ 인 부분 Gauss(sub-Gaussian) 확률변수다. 이 문제를 **선형 문맥 밴딧(linear contextual bandit)** 이라 하고, 후회는 다음이다.

$$
R_T=\sum_{t=1}^T\Bigl(\max_a\theta_\ast^\top x_{t,a}-\theta_\ast^\top x_{t,A_t}\Bigr)
$$

직관 절의 예는 $d=4$ 다. 젊은 방문자를 $u=(1,0)$, 나이 든 방문자를 $u=(0,1)$ 로 적고, 스포츠 기사의 특징 벡터를 $(u,0,0)$, 경제 기사의 특징 벡터를 $(0,0,u)$ 로 두면 $\theta_\ast=(0.8,0.2,0.3,0.7)$ 이다.

## 능형 추정량

정규화 상수 $\lambda\gt 0$ 을 두고 회차 $t$ 까지의 자료로 다음을 만든다.

$$
V_t=\lambda I+\sum_{s=1}^t x_{s,A_s}x_{s,A_s}^\top,\qquad\hat\theta_t=V_t^{-1}\sum_{s=1}^t r_s\thinspace x_{s,A_s}
$$

$\hat\theta_t$ 는 제곱오차에 $\lambda\Vert\theta\Vert^2$ 를 더한 값을 최소로 하는 능형회귀(ridge regression) 추정량이다. 직관 절의 예에서 특징 벡터는 좌표 하나만 $1$ 인 벡터이므로 $V_t$ 는 대각행렬이고, 대각성분은 $\lambda$ 에 그 무리에 그 기사를 올린 횟수를 더한 값이다.

## LinUCB

벡터 $x$ 와 양의 정부호(positive definite) 행렬 $V$ 에 대해 $\Vert x\Vert_{V^{-1}}=\sqrt{x^\top V^{-1}x}$ 로 둔다. 신뢰폭 계수 $\beta_t$ 를 정해 두고 회차마다 다음 팔을 고르는 규칙을 **LinUCB(linear upper confidence bound)** 라 한다.[^1]

$$
A_t=\arg\max_a\Bigl(\hat\theta_{t-1}^\top x_{t,a}+\beta_{t-1}\Vert x_{t,a}\Vert_{V_{t-1}^{-1}}\Bigr)
$$

직관 절의 예에서 젊은 방문자에게 스포츠 기사를 $n$ 번 올렸으면 $\Vert x\Vert_{V^{-1}}=1/\sqrt{\lambda+n}$ 이다. 무리와 기사의 쌍마다 [다중 슬롯머신](multi-armed-bandits.md)의 UCB(upper confidence bound) 규칙을 따로 돌린 것과 같은 꼴이다. 특징이 서로 겹치는 일반적인 경우에는 $V^{-1}$ 이 대각이 아니어서, 한 방향에서 얻은 자료가 그 방향과 겹치는 모든 특징 벡터의 신뢰폭을 줄인다.

```javascript
function linUCB(d, T, contexts, pull, lambda, beta) {
  let V = identity(d).map((row) => row.map((v) => lambda * v))
  let b = new Array(d).fill(0)
  for (let t = 1; t <= T; t++) {
    const Vinv = inverse(V)
    const theta = matVec(Vinv, b)
    const xs = contexts(t)
    let arm = 0
    let best = -Infinity
    for (let a = 0; a < xs.length; a++) {
      const x = xs[a]
      const score = dot(theta, x) + beta(t - 1) * Math.sqrt(dot(x, matVec(Vinv, x)))
      if (score > best) { best = score; arm = a }
    }
    const r = pull(t, arm)
    V = addOuter(V, xs[arm])
    b = b.map((v, i) => v + r * xs[arm][i])
  }
}
```

# 성질

## 신뢰 타원체

$\Vert\theta_\ast\Vert\le S$, $\Vert x_{t,a}\Vert\le L$ 이고 잡음이 $\sigma$ 부분 Gauss 이면, 확률 $1-\delta$ 이상으로 모든 $t$ 에서 다음이 동시에 성립한다.[^2]

$$
\Vert\hat\theta_t-\theta_\ast\Vert_{V_t}\le\sigma\sqrt{2\log\frac1\delta+d\log\Bigl(1+\frac{tL^2}{\lambda d}\Bigr)}+\sqrt\lambda\thinspace S
$$

우변을 $\beta_t$ 로 두면 $\theta_\ast$ 는 $\hat\theta_t$ 를 중심으로 한 타원체 안에 있고, [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $\lvert(\hat\theta_t-\theta_\ast)^\top x\rvert\le\beta_t\Vert x\Vert_{V_t^{-1}}$ 이다. 그래서 LinUCB 의 점수는 각 팔의 기대 보상의 상한이다. 증명은 $\sum_s\eta_s x_{s,A_s}$ 가 마팅게일이라는 점에 지수 마팅게일을 적용하고, 모든 $t$ 에서 동시에 성립하게 정지 시각으로 묶는다.

## 타원 퍼텐셜 보조정리

$\Vert x_t\Vert\le L$ 인 벡터열과 $V_t=\lambda I+\sum_{s\le t}x_sx_s^\top$ 에 대해 다음이 성립한다.[^2]

$$
\sum_{t=1}^T\min\Bigl(1,\Vert x_t\Vert_{V_{t-1}^{-1}}^2\Bigr)\le 2d\log\Bigl(1+\frac{TL^2}{\lambda d}\Bigr)
$$

행렬식 보조정리로 $\det V_t=\det V_{t-1}\thinspace(1+\Vert x_t\Vert_{V_{t-1}^{-1}}^2)$ 이고, $\min(1,y)\le 2\log(1+y)$ 를 써서 더하면 좌변이 $2\log(\det V_T/\det\lambda I)$ 이하다. 대각합이 $d\lambda+TL^2$ 이하이므로 산술기하 평균 부등식으로 $\det V_T\le(\lambda+TL^2/d)^d$ 이다.

## 후회 한계

> **정리.** 신뢰 타원체가 성립하는 사건에서 $\beta_t\ge 1$ 이고 보상 차이가 $2$ 이하이면 LinUCB 의 후회는 다음 이하다.[^2]

$$
R_T\le 4\beta_T\sqrt{T\thinspace d\log\Bigl(1+\frac{TL^2}{\lambda d}\Bigr)}
$$

회차 $t$ 의 후회는 두 신뢰상한을 비교해 $2\beta_{t-1}\Vert x_{t,A_t}\Vert_{V_{t-1}^{-1}}$ 이하이고, 후회가 $2$ 이하라는 것과 합쳐 $2\beta_{t-1}\min(1,\Vert x_{t,A_t}\Vert_{V_{t-1}^{-1}})$ 이하다. 이것을 Cauchy–Schwarz 부등식으로 더하고 타원 퍼텐셜 보조정리를 쓰면 위 식이 나온다. $\beta_T$ 가 $\sqrt{d\log T}$ 규모이므로 후회는 $\log$ 인수를 빼고 $d\sqrt T$ 규모다.

## 하한

특징 벡터의 집합이 고정된 선형 밴딧에서도 어떤 알고리즘이든 후회가 $\Omega(d\sqrt T)$ 인 $\theta_\ast$ 가 있다.[^3] 그래서 LinUCB 의 상한은 $\log$ 인수 안에서 줄일 수 없다. 팔의 수 $K$ 는 상한에 나오지 않으므로 팔이 아무리 많아도 차원 $d$ 만 작으면 된다.

## 정책 집합 위의 적대적 판

보상에 선형 모형을 두지 않고, 문맥을 팔로 보내는 정책 $N$ 개 가운데 가장 좋은 것과 견주는 판도 있다. [EXP3](exp3.md)의 가중치를 팔 대신 정책에 두고, 정책들이 권한 팔의 분포를 가중평균해 고르는 EXP4(exponential-weight algorithm for exploration and exploitation using expert advice) 는 다음 후회를 준다.[^4]

$$
R_T\le\sqrt{2TK\log N}
$$

정책 수가 로그로만 들어가므로 정책이 지수적으로 많아도 쓸 수 있지만, 정책마다 가중치를 들고 있어야 해서 계산량은 $N$ 에 비례한다.

# 활용

- **뉴스 추천.** 사용자 특징과 기사 특징을 이어 붙인 벡터로 LinUCB 를 돌려 Yahoo! 첫 화면 기사 추천의 클릭률을 문맥 없는 규칙보다 높였다.[^1] 직관 절의 예가 이 꼴이다.
- **[Thompson 표집](thompson-sampling.md).** $\theta_\ast$ 에 정규 사전분포를 두면 사후분포의 평균이 능형 추정량 $\hat\theta_t$ 이고 공분산이 $V_t^{-1}$ 에 비례한다. 신뢰상한 대신 이 분포에서 $\tilde\theta$ 를 뽑아 $\tilde\theta^\top x_{t,a}$ 가 큰 팔을 고른다.
- **약 용량 조절.** 환자의 체중, 유전형 같은 특징을 문맥으로, 용량 구간을 팔로 두면 이전 환자에게서 배운 관계로 다음 환자의 용량을 고르면서 덜 써 본 구간도 시험한다.
- **선형 근사 강화학습.** 상태–행동 쌍의 특징 벡터로 가치를 선형 근사하는 [Markov 결정 과정](markov-decision-process.md)에서도 같은 신뢰 타원체와 타원 퍼텐셜 보조정리로 탐색 가산점을 준다. 문맥 밴딧은 지평이 $1$ 인 경우다.

[^1]: L. Li, W. Chu, J. Langford, R. E. Schapire, "A contextual-bandit approach to personalized news article recommendation", Proceedings of the 19th International Conference on World Wide Web (2010), 661–670.

[^2]: Y. Abbasi-Yadkori, D. Pál, Cs. Szepesvári, "Improved algorithms for linear stochastic bandits", Advances in Neural Information Processing Systems 24 (2011).

[^3]: V. Dani, T. P. Hayes, S. M. Kakade, "Stochastic linear optimization under bandit feedback", Proceedings of the 21st Conference on Learning Theory (2008), 355–366.

[^4]: P. Auer, N. Cesa-Bianchi, Y. Freund, R. E. Schapire, "The nonstochastic multiarmed bandit problem", SIAM Journal on Computing 32 (2002), 48–77.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)
- [선형회귀](linear-regression.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #statistics #optimization #algorithms
