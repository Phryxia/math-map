# Vovk–Azoury–Warmuth 예측자

# 개요

**Vovk–Azoury–Warmuth 예측자(Vovk–Azoury–Warmuth forecaster)** 는 입력을 하나씩 받아 그 답을 직선으로 예측하고 곧바로 답을 확인하는 일을 되풀이할 때 쓰는 예측 규칙이다. 어제까지 입력 $1$ 에 답 $1$ 을 보았고 오늘 입력이 $10$ 이면, 어제의 기울기를 그대로 곱해 큰 값을 예측했다가 답이 $-1$ 로 나와 크게 잃을 수 있다. 이 예측자는 오늘 입력의 답을 $0$ 으로 놓고 능형회귀를 풀어 예측하며, 모든 회차를 미리 보고 고른 최선의 직선보다 회차 수의 로그 규모만큼만 더 잃는다.

# 직관

회차마다 실수 입력 $x_t$ 를 보고 답 $y_t$ 를 예측한 뒤 답을 확인하고 $(\hat y_t-y_t)^2$ 을 잃는다. 답은 늘 $-1$ 과 $1$ 사이에 있다. 첫 회차의 입력은 $x_1=1$ 이고 아직 본 자료가 없으므로 $0$ 을 예측하며, 답 $y_1=1$ 을 보고 $1$ 을 잃는다.

둘째 회차의 입력은 $x_2=10$ 이다. 지금까지의 자료로 기울기 $w$ 를 정하는 [정칙화](regularization.md) 문서의 능형회귀는 $(1-w)^2+w^2$ 을 최소로 하는 $w=0.5$ 를 주고 예측은 $0.5\times 10=5$ 다. 답이 $y_2=-1$ 이면 $36$ 을 잃는다. 답이 $1$ 을 넘지 않는데도 입력이 크다는 이유로 예측이 범위 밖으로 나갔다.

오늘 입력의 답을 모르는 채로 기울기를 정할 때, 그 답을 $0$ 으로 놓고 오늘 항까지 넣어 $(1-w)^2+w^2+(10w)^2$ 을 최소로 하면 $w=1/102$ 이고 예측은 $10/102\approx 0.098$ 이다. 답 $-1$ 에 대해 약 $1.21$ 을 잃는다. 입력이 클수록 오늘 항 $(10w)^2$ 이 기울기를 $0$ 쪽으로 당기므로 예측이 덜 튄다.

두 회차를 미리 보고 $(1-u)^2+(-1-10u)^2+u^2$ 을 최소로 하는 직선 $u\approx -0.088$ 을 고르면 그 값은 약 $1.21$ 이다. 이 예측자의 누적 손실 $2.21$ 은 그보다 $1$ 크고, 능형회귀의 $37$ 은 그보다 훨씬 크다.

# 정의

회차 $t=1,\dots,T$ 마다 입력 $x_t\in\mathbb R^d$ 가 주어지고, 학습자가 예측 $\hat y_t$ 를 낸 뒤 답 $y_t\in\mathbb R$ 를 보고 **제곱 손실(square loss)** $(\hat y_t-y_t)^2$ 을 받는다. 고정된 벡터 $u$ 로 예측하는 직선의 누적 손실을 다음과 같이 쓴다.

$$
L_T(u)=\sum_{t=1}^T(u^\top x_t-y_t)^2
$$

## 예측 규칙

$a\gt 0$ 을 정한다. 회차 $t$ 의 행렬 $A_t$ 와 벡터 $b_{t-1}$ 을 다음과 같이 둔다.

$$
A_t=aI+\sum_{s=1}^{t}x_sx_s^\top
$$

$$
b_{t-1}=\sum_{s=1}^{t-1}y_sx_s
$$

**Vovk–Azoury–Warmuth 예측자** 는 다음 값을 예측으로 낸다[^1][^2].

$$
\hat y_t=x_t^\top A_t^{-1}b_{t-1}
$$

$A_t$ 에는 이번 회차의 $x_t$ 가 들어가고 $b_{t-1}$ 에는 이번 회차의 답이 들어가지 않는다. 능형회귀로 예측하면 $A_t$ 대신 $A_{t-1}$ 을 쓴다. 직관 절은 $d=1$, $a=1$ 인 경우이고 $A_2=1+1+100=102$, $b_1=1$ 이다.

## 답을 0 으로 둔 능형회귀

$\hat y_t=w_t^\top x_t$ 의 $w_t$ 는 다음 식을 최소로 하는 벡터다.

$$
\sum_{s=1}^{t-1}(y_s-w^\top x_s)^2+a\Vert w\Vert^2+(w^\top x_t)^2
$$

마지막 항은 이번 회차의 답을 $0$ 으로 놓은 제곱 오차다. 미분해서 $0$ 으로 두면 $A_tw=b_{t-1}$ 이 나온다.

```javascript
// d 차원 입력에 대한 Vovk–Azoury–Warmuth 예측
function vawForecaster(d, a, rounds) {
  let A = scaledIdentity(d, a)          // aI
  let b = zeros(d)                      // 지금까지의 y_s x_s 합
  for (const { getInput, getAnswer } of rounds) {
    const x = getInput()
    A = add(A, outer(x, x))             // 이번 입력을 먼저 넣는다
    const yHat = dot(x, solve(A, b))    // 예측
    const y = getAnswer()
    b = add(b, scale(x, y))             // 답은 예측 뒤에 넣는다
    report(yHat, (yHat - y) ** 2)
  }
}
```

# 성질

## 후회 상한

모든 $t$ 에서 $\vert y_t\vert\le Y$ 이면 모든 $u\in\mathbb R^d$ 에 대해 다음이 성립한다[^2].

$$
\sum_{t=1}^T(\hat y_t-y_t)^2\le L_T(u)+a\Vert u\Vert^2+Y^2\ln\frac{\det A_T}{a^d}
$$

증명의 요지. $\Phi_t=\min_u\bigl(L_t(u)+a\Vert u\Vert^2\bigr)$ 로 두면 회차마다 다음이 성립한다.

$$
(\hat y_t-y_t)^2-(\Phi_t-\Phi_{t-1})\le y_t^2\thinspace x_t^\top A_t^{-1}x_t
$$

이것을 더하면 왼쪽은 누적 손실에서 $\Phi_T$ 를 뺀 값이다. 행렬식 보조정리(matrix determinant lemma)로 $x_t^\top A_t^{-1}x_t=1-\det A_{t-1}/\det A_t$ 이고, 이 값은 $\ln(\det A_t/\det A_{t-1})$ 이하이므로 더하면 로그 행렬식이 남는다.

## 로그 규모

$\Vert x_t\Vert\le X$ 이면 $A_T$ 의 대각합이 $ad+TX^2$ 이하이므로, [산술-기하 평균 부등식](am-gm-inequality.md)에서 다음이 나온다.

$$
\ln\frac{\det A_T}{a^d}\le d\ln\Bigl(1+\frac{TX^2}{ad}\Bigr)
$$

후회는 차원 $d$ 에 $\ln T$ 를 곱한 규모다. 직관 절에서 이 항은 $\ln 102\approx 4.6$ 이고 실제 후회는 $1$ 이다.

## 집계 알고리즘으로 얻기

[집계 알고리즘](aggregating-algorithm.md)에서 모든 직선 $u\mapsto u^\top x$ 를 예보자로 두고 사전분포를 평균 $0$ 인 정규분포로 두면, 제곱 손실과 학습률 $1/(2Y^2)$ 에서 대입 함수가 내는 예측이 이 예측자의 $\hat y_t$ 다. V. Vovk 는 이 경우를 집계 알고리즘 회귀(aggregating algorithm for regression)라 불렀다[^1].

## 능형회귀와 다른 점

능형회귀의 예측 $x_t^\top A_{t-1}^{-1}b_{t-1}$ 에도 로그 규모의 후회 상한이 있지만, 그 상수에는 $Y$ 대신 예측 오차의 최댓값이 들어간다[^3]. 직관 절처럼 새 방향의 큰 입력에서 능형회귀의 예측은 답의 범위를 벗어날 수 있다. Vovk–Azoury–Warmuth 예측자의 상한은 답의 범위 $Y$ 만으로 정해진다.

# 활용

- 온라인 선형 회귀. 시계열의 다음 값을 지난 값들의 일차결합으로 예측하는 문제에서, 계수를 미리 고르지 않고 회차마다 갱신한다. [Sherman–Morrison 공식](sherman-morrison.md)으로 $A_t^{-1}$ 을 갱신하면 회차마다 $O(d^2)$ 연산이 든다.
- [온라인 Newton 단계](online-newton-step.md). 지수 오목 손실에 대해 지난 기울기들의 외적을 더한 같은 꼴의 행렬로 걸음을 정하고, 후회 상한의 로그 행렬식 항도 같은 방식으로 나온다.
- 선형 bandit. 신뢰 타원체로 팔을 고르는 알고리즘이 $A_t$ 와 같은 행렬을 쓰고, 탐색 비용의 상한에 같은 로그 행렬식 항이 나타난다.

[^1]: V. Vovk, "Competitive on-line statistics", *International Statistical Review* 69 (2001), 213–248.

[^2]: K. S. Azoury, M. K. Warmuth, "Relative loss bounds for on-line density estimation with the exponential family of distributions", *Machine Learning* 43 (2001), 211–246.

[^3]: N. Cesa-Bianchi, G. Lugosi, *Prediction, Learning, and Games*, Cambridge University Press (2006), 11장.

# 연관 문서

## 선수지식

- [정칙화](regularization.md)
- [집계 알고리즘](aggregating-algorithm.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #statistics
