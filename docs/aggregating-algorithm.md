# 집계 알고리즘

# 개요

**집계 알고리즘(aggregating algorithm)** 은 여러 예보자의 예측을 받아 매 회차 하나의 예측을 내는 규칙으로, 손실이 혼합 가능하면 최선의 예보자보다 회차 수와 상관없는 상수만큼만 더 잃게 하는 방법이다. 예보자 두 사람이 매일 비 올 확률을 말하고 그 확률로 채점받을 때, 두 사람의 말을 섞은 예측이 몇 년이 지나도 더 나은 예보자보다 일정한 양 이상 뒤지지 않게 하려 한다. 집계 알고리즘은 지금까지 맞힌 정도로 예보자에게 가중치를 주고, 가중치로 섞은 손실을 넘지 않는 예측을 골라 차이를 $\ln n/\eta$ 아래로 묶는다.

# 직관

예보자 A 는 매일 비 올 확률을 $0.9$ 로, 예보자 B 는 $0.5$ 로 말한다. 비 올 확률을 $p$ 로 말한 날 비가 오면 $-\ln p$, 맑으면 $-\ln(1-p)$ 를 손실로 받는다. 날이 갈수록 맞힌 정도가 드러나므로, 매일 두 예보자가 지금까지의 날씨에 준 확률을 가중치로 삼아 두 예측을 섞는다.

첫날은 가중치가 같아서 $(0.9+0.5)/2=0.7$ 을 말하고, 비가 온다. 둘째 날의 가중치는 A 가 첫날 날씨에 준 확률 $0.9$ 와 B 의 $0.5$ 이므로 다음 예측이 나온다.

$$
\frac{0.9\cdot 0.9+0.5\cdot 0.5}{0.9+0.5}=\frac{1.06}{1.4}\approx 0.757
$$

둘째 날은 맑아서 이 예측은 맑음에 $0.243$ 을 준 셈이다. 이틀 동안 내가 실제 날씨에 준 확률을 곱하면 $0.7\times 0.243=0.17$ 이다. 두 예보자가 이틀의 날씨에 준 확률은 A 가 $0.9\times 0.1=0.09$, B 가 $0.5\times 0.5=0.25$ 이고, 그 평균도 $0.17$ 이다.

이 일치는 날이 늘어도 유지된다. 매일 내 예측의 분모가 전날의 분자이므로 곱하면 중간이 모두 지워지고, 내가 날씨 전체에 준 확률은 두 예보자가 준 확률의 평균이 된다. 내 누적 손실은 그 평균에 $-\ln$ 을 씌운 값이다. 평균은 큰 쪽의 절반 이상이므로 내 손실은 더 나은 예보자의 손실에 $\ln 2$ 를 더한 값을 넘지 않는다. 날이 천 일이어도 차이는 $\ln 2$ 이하다.

# 정의

## 예측 게임

결과의 집합 $\Omega$, 예측의 집합 $\Gamma$, 손실함수 $\lambda:\Gamma\times\Omega\to\lbrack 0,\infty\rbrack$ 를 정한다. 회차 $t=1,\dots,T$ 마다 예보자 $i=1,\dots,n$ 이 예측 $\gamma_{t,i}$ 를 내고, 학습자가 그것을 보고 예측 $\gamma_t$ 를 낸 뒤 결과 $y_t$ 가 공개된다. 학습자의 누적 손실을 다음과 같이 쓴다.

$$
L_T=\sum_{t=1}^T\lambda(\gamma_t,y_t)
$$

예보자 $i$ 의 누적 손실도 같은 방식으로 쓴다.

$$
L_{T,i}=\sum_{t=1}^T\lambda(\gamma_{t,i},y_t)
$$

직관 절에서 $\Omega=\lbrace 0,1\rbrace$ 는 맑음과 비, $\Gamma=\lbrack 0,1\rbrack$ 은 비 올 확률이고, 손실은 **로그 손실(log loss)** $\lambda(\gamma,1)=-\ln\gamma$, $\lambda(\gamma,0)=-\ln(1-\gamma)$ 다.

## 혼합 가능성

$\eta\gt 0$ 이다. 예측 $\gamma_1,\dots,\gamma_k$ 와 확률 $q_1,\dots,q_k$ 가 어떻게 주어지든 다음을 모든 $y\in\Omega$ 에서 만족하는 $\gamma\in\Gamma$ 가 있으면 손실 $\lambda$ 가 학습률 $\eta$ 에서 **혼합 가능(mixable)** 하다고 한다.

$$
\lambda(\gamma,y)\le-\frac1\eta\ln\sum_{j=1}^k q_j e^{-\eta\lambda(\gamma_j,y)}
$$

오른쪽을 **일반화된 예측(generalized prediction)** $g(y)$ 라 한다. $\lambda$ 를 $e^{-\eta\lambda}$ 의 평균으로 섞은 값이고, 혼합 가능성은 이 섞은 값보다 손실이 작은 실제 예측이 있다는 조건이다. $\lambda$ 가 혼합 가능한 $\eta$ 의 상한 $\eta^\ast$ 를 **혼합 가능 상수(mixability constant)** 라 한다.

로그 손실은 $\eta=1$ 에서 혼합 가능하다. $\gamma=\sum_j q_j\gamma_j$ 로 두면 $y=1$ 에서 $e^{-\lambda(\gamma,1)}=\gamma=\sum_j q_j e^{-\lambda(\gamma_j,1)}$ 이고 $y=0$ 에서도 같으므로 등호가 성립한다. 직관 절에서 두 예측을 가중 평균한 것이 이 $\gamma$ 다.

## 알고리즘

학습률 $\eta$ 에서 집계 알고리즘은 회차 $t$ 에 다음을 한다.

1. 가중치 $w_{t,i}=e^{-\eta L_{t-1,i}}$ 를 두고 $q_{t,i}=w_{t,i}/\sum_j w_{t,j}$ 로 정규화한다.
2. 예측 $\gamma_{t,i}$ 와 확률 $q_{t,i}$ 로 일반화된 예측 $g_t$ 를 계산한다.
3. 모든 $y$ 에서 $\lambda(\gamma_t,y)\le g_t(y)$ 인 $\gamma_t$ 를 낸다. $g_t$ 에서 $\gamma_t$ 를 고르는 함수를 **대입 함수(substitution function)** 라 한다.

로그 손실과 $\eta=1$ 에서 가중치 $e^{-L_{t-1,i}}$ 는 예보자 $i$ 가 지금까지의 결과에 준 확률이고, 대입 함수는 가중 평균이다. 직관 절의 계산이 이 경우다.

```javascript
function aggregatingAlgorithm(n, T, eta, loss, substitute, getExperts, getOutcome) {
  const L = new Array(n).fill(0)                // 예보자별 누적 손실
  for (let t = 0; t < T; t++) {
    const gammas = getExperts(t)                // 예보자 n 명의 예측
    const w = L.map(Li => Math.exp(-eta * Li))
    const W = w.reduce((a, b) => a + b, 0)
    const q = w.map(wi => wi / W)
    // 일반화된 예측: 결과 y 마다 섞은 손실
    const g = y => -Math.log(q.reduce((s, qi, i) => s + qi * Math.exp(-eta * loss(gammas[i], y)), 0)) / eta
    const prediction = substitute(g)            // 모든 y 에서 loss(prediction, y) <= g(y)
    const y = getOutcome(t, prediction)
    for (let i = 0; i < n; i++) L[i] += loss(gammas[i], y)
  }
}
```

# 성질

## 상수 후회

정리(Vovk)[^1]. $\lambda$ 가 $\eta$ 에서 혼합 가능하면, 학습률 $\eta$ 의 집계 알고리즘은 모든 $T$, 모든 예보자 $i$, 결과와 예측의 모든 열에 대해 다음을 만족한다.

$$
L_T\le L_{T,i}+\frac{\ln n}{\eta}
$$

증명의 요지. $W_t=\sum_i e^{-\eta L_{t-1,i}}$ 로 두면 $g_t(y_t)=-\ln(W_{t+1}/W_t)/\eta$ 다. 대입 함수의 조건에서 $\lambda(\gamma_t,y_t)\le g_t(y_t)$ 이므로 더하면 $L_T\le-\ln(W_{T+1}/W_1)/\eta$ 이다. $W_1=n$ 이고 $W_{T+1}\ge e^{-\eta L_{T,i}}$ 이므로 정리가 나온다.

[곱셈 가중치 절차](multiplicative-weights.md)는 손실이 $\lbrack 0,1\rbrack$ 에 있는 일차 손실에서 후회 $O(\sqrt{T\ln n})$ 을 준다. 혼합 가능한 손실에서는 같은 가중치에 대입 함수를 더해 후회가 $T$ 에 의존하지 않는다.

## 손실함수의 예

| 손실 | 결과와 예측 | 혼합 가능 상수 | 대입 함수 |
| --- | --- | --- | --- |
| 로그 손실 | $y\in\lbrace 0,1\rbrace$, $\gamma\in\lbrack 0,1\rbrack$ | $1$ | 가중 평균 |
| 제곱 손실 $(\gamma-y)^2$ | $y\in\lbrace 0,1\rbrace$, $\gamma\in\lbrack 0,1\rbrack$ | $2$ | $\gamma=(1+g(0)-g(1))/2$ |
| 제곱 손실 $(\gamma-y)^2$ | $y,\gamma\in\lbrack -Y,Y\rbrack$ | $1/(2Y^2)$ | |
| 절댓값 손실 $\lvert\gamma-y\rvert$ | $y\in\lbrace 0,1\rbrace$, $\gamma\in\lbrack 0,1\rbrack$ | $0$ | 없음 |

절댓값 손실은 어떤 $\eta\gt 0$ 에서도 혼합 가능하지 않고, 이 손실에서는 후회가 $\sqrt{T\ln n}$ 규모로 커지는 것을 피할 수 없다[^3]. 혼합 가능성이 후회를 상수로 묶을 수 있는 손실과 그렇지 않은 손실을 가른다.

## 지수 오목성과의 관계

모든 $y$ 에서 $\gamma\mapsto e^{-\eta\lambda(\gamma,y)}$ 가 볼록집합 $\Gamma$ 위에서 오목이면 $\lambda$ 가 학습률 $\eta$ 에서 **지수 오목(exp-concave)** 이라 한다. 지수 오목이면 혼합 가능하고, 대입 함수로 가중 평균 $\gamma=\sum_j q_j\gamma_j$ 를 쓸 수 있다. 오목성과 [Jensen 부등식](jensen-inequality.md)에서 다음이 나오고, 양변에 로그를 취하면 혼합 가능성의 부등식이다.

$$
e^{-\eta\lambda(\gamma,y)}\ge\sum_j q_j e^{-\eta\lambda(\gamma_j,y)}
$$


거꾸로는 성립하지 않는다. 이진 결과의 제곱 손실은 $\eta\le 1/2$ 에서만 지수 오목이지만 $\eta=2$ 까지 혼합 가능하다. 가중 평균 대신 표의 대입 함수를 쓰면 후회 상한의 상수가 $4$ 배 작아진다. 지수 오목 손실을 연속인 예측 공간에서 다루는 방법이 [온라인 Newton 단계](online-newton-step.md)다.

## 하한

결과가 이진이고 손실이 혼합 가능 상수 $\eta^\ast$ 를 가질 때, 예보자 수와 회차 수가 커지면 어떤 알고리즘도 모든 열에서 후회를 $\ln n/\eta^\ast$ 보다 작은 상수로 묶지 못한다[^2]. 이 상수에 대해 집계 알고리즘은 최적이다.

# 활용

- [Bayes 정리](bayes.md). 로그 손실과 $\eta=1$ 에서 가중치 $q_{t,i}$ 는 균등 사전분포에서 출발한 예보자들의 사후확률이고, 집계 알고리즘의 예측은 Bayes 혼합의 예측분포다.
- [보편 포트폴리오](universal-portfolio.md). 고정 비율 포트폴리오들을 예보자로 두고 재산의 로그를 손실로 삼으면, 예보자들이 연속체인 집계 알고리즘이 Cover 의 보편 포트폴리오다.
- [Fixed Share](fixed-share.md). 집계 알고리즘의 가중치에 매 회 일부를 고르게 나누는 단계를 더하면 최선의 예보자가 바뀌는 경우의 후회를 묶는다.
- 온라인 회귀. 선형 예측자들의 연속체를 예보자로 두고 제곱 손실에 집계 알고리즘을 쓰면 [Vovk–Azoury–Warmuth 예측자](vovk-azoury-warmuth.md)가 나오고, 후회는 차원에 $\ln T$ 를 곱한 규모다.

[^1]: V. Vovk, "Aggregating strategies", Proceedings of the Third Annual Workshop on Computational Learning Theory (1990), 371–383
[^2]: D. Haussler, J. Kivinen, M. K. Warmuth, "Sequential prediction of individual sequences under general loss functions", IEEE Transactions on Information Theory 44 (1998), 1906–1925, https://doi.org/10.1109/18.705569
[^3]: N. Cesa-Bianchi, G. Lugosi, *Prediction, Learning, and Games*, Cambridge University Press (2006), 3장

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)

## 더 알아보기

- [Vovk–Azoury–Warmuth 예측자](vovk-azoury-warmuth.md)

#optimization #machine_learning #probability #information_theory
