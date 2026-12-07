# AdaBoost

# 개요

**AdaBoost(adaptive boosting)** 는 정답률이 절반보다 조금 나은 단순한 분류 규칙들을 차례로 골라 가중 다수결로 묶어, 훈련 자료를 정확히 맞히는 분류기를 만드는 절차다. 수직선 위의 점 여섯 개가 왼쪽부터 $+,+,-,-,+,+$ 로 표시되어 있으면, 기준점 하나의 왼쪽과 오른쪽을 가르는 규칙은 어느 것을 골라도 점 두 개 이상을 틀린다. AdaBoost 는 앞 규칙이 틀린 점의 가중치를 올려 다음 규칙이 그 점을 맞히게 하고, 이렇게 고른 규칙 세 개의 가중 다수결로 여섯 점을 모두 맞힌다.

# 직관

점 $x=1,\dots,6$ 의 표시가 $+,+,-,-,+,+$ 다. 쓸 수 있는 규칙은 기준점 $\theta$ 하나를 잡아 그 왼쪽에 한 부호, 오른쪽에 다른 부호를 주는 것뿐이다. $x\lt 2.5$ 에서만 $+$ 를 주는 규칙 $h\_1$ 은 점 $5,6$ 을 틀리고, $x\gt 4.5$ 에서만 $+$ 를 주는 규칙 $h\_2$ 는 점 $1,2$ 를 틀리고, 언제나 $+$ 를 주는 규칙 $h\_3$ 은 점 $3,4$ 를 틀린다. 이 셋이 가장 좋은 규칙이고 각각 여섯 점 가운데 둘을 틀린다.

셋을 같은 무게로 투표시키면 여섯 점이 모두 맞는다. 점 $1,2$ 에서는 $+,-,+$ 가 나와 $+$, 점 $3,4$ 에서는 $-,-,+$ 가 나와 $-$, 점 $5,6$ 에서는 $-,+,+$ 가 나와 $+$ 다. 세 규칙이 틀리는 점이 서로 겹치지 않아서 투표가 맞는다.

규칙을 하나씩 고를 때 틀리는 점이 겹치지 않게 하려면, 앞 규칙이 틀린 점을 다음 규칙이 맞히도록 그 점의 무게를 올리고 무게를 단 오차가 가장 작은 규칙을 고른다. 첫 규칙으로 $h\_1$ 을 고른 뒤 점 $5,6$ 의 무게를 올리면, 다음에는 점 $5,6$ 을 맞히는 규칙이 더 작은 오차를 가진다. 정의 절에서 이 무게를 정하는 식을 적고 이 예를 끝까지 계산한다.

# 정의

## 약한 학습기

훈련 표본은 $(x\_1,y\_1),\dots,(x\_m,y\_m)$ 이고 $y\_i\in\lbrace -1,+1\rbrace$ 다. 표본 위의 확률분포 $D$ 가 주어질 때 분류 규칙 $h$ 의 **가중 오차(weighted error)** 는 틀린 표본의 확률을 더한 것이다.

$$
\varepsilon\_D(h)=\sum_{i:\thinspace h(x\_i)\ne y\_i}D(i)
$$

**약한 학습기(weak learner)** 는 분포 $D$ 를 받아 $\varepsilon\_D(h)\le 1/2-\gamma$ 인 규칙 $h$ 를 돌려주는 절차다. $\gamma\gt 0$ 을 이점(edge)이라 한다. 직관 절의 예에서 규칙은 기준점 하나로 가르는 규칙이고, 약한 학습기는 그 가운데 가중 오차가 가장 작은 것을 돌려준다.

## AdaBoost 절차

AdaBoost 는 $D\_1(i)=1/m$ 에서 시작해 $t=1,\dots,T$ 마다 다음을 한다[^1]. 먼저 약한 학습기에 $D\_t$ 를 넣어 규칙 $h\_t$ 를 받고 $\varepsilon\_t=\varepsilon\_{D\_t}(h\_t)$ 로 둔다. 그 규칙의 투표 무게는 다음과 같다.

$$
\alpha\_t=\frac12\ln\frac{1-\varepsilon\_t}{\varepsilon\_t}
$$

그다음 표본의 무게를 다음과 같이 갱신한다. $Z\_t$ 는 합이 $1$ 이 되게 하는 정규화 상수다.

$$
D\_{t+1}(i)=\frac{D\_t(i)\thinspace e^{-\alpha\_t y\_i h\_t(x\_i)}}{Z\_t}
$$

최종 분류기는 $H(x)=\mathrm{sign}\thinspace F(x)$ 이고 $F(x)=\sum\_t\alpha\_t h\_t(x)$ 다. 맞힌 표본은 $y\_ih\_t(x\_i)=1$ 이어서 무게가 $e^{-\alpha\_t}$ 배로 줄고, 틀린 표본은 $e^{\alpha\_t}$ 배로 는다. 갱신 뒤에는 $h\_t$ 가 틀린 표본의 무게 합이 정확히 $1/2$ 이 된다.

예. 직관 절의 여섯 점에서 계산은 다음과 같다.

- $t=1$. 무게가 모두 $1/6$ 이고 $h\_1$ 의 오차는 $\varepsilon\_1=1/3$, 투표 무게는 $\alpha\_1=\frac12\ln 2$ 다. 갱신 뒤 점 $1,2,3,4$ 의 무게는 $1/8$, 점 $5,6$ 의 무게는 $1/4$ 다.
- $t=2$. $h\_2$ 는 점 $1,2$ 만 틀려 $\varepsilon\_2=1/4$, $\alpha\_2=\frac12\ln 3$ 이다. 갱신 뒤 점 $1,2$ 의 무게는 $1/4$, 점 $3,4$ 는 $1/12$, 점 $5,6$ 은 $1/6$ 이다.
- $t=3$. $h\_3$ 은 점 $3,4$ 만 틀려 $\varepsilon\_3=1/6$, $\alpha\_3=\frac12\ln 5$ 다.

세 규칙의 가중합 $F$ 는 점 $1,2$ 에서 $\frac12\ln\frac{10}{3}\gt 0$, 점 $3,4$ 에서 $\frac12\ln\frac56\lt 0$, 점 $5,6$ 에서 $\frac12\ln\frac{15}{2}\gt 0$ 이어서 여섯 점을 모두 맞힌다.

```typescript
type Rule = (x: number) => number; // +1 또는 -1 을 돌려준다

function adaBoost(xs: number[], ys: number[], T: number,
                  weakLearner: (d: number[]) => Rule): { alpha: number; h: Rule }[] {
  const m = xs.length;
  let d = xs.map(() => 1 / m);
  const votes: { alpha: number; h: Rule }[] = [];
  for (let t = 0; t !== T; t++) {
    const h = weakLearner(d);
    const eps = d.reduce((s, di, i) => (h(xs[i]) !== ys[i] ? s + di : s), 0);
    const alpha = 0.5 * Math.log((1 - eps) / eps);
    d = d.map((di, i) => di * Math.exp(-alpha * ys[i] * h(xs[i])));
    const z = d.reduce((s, di) => s + di, 0);
    d = d.map((di) => di / z);
    votes.push({ alpha, h });
  }
  return votes;
}
```

# 성질

## 훈련 오차의 지수 감소

정리. $\gamma\_t=1/2-\varepsilon\_t$ 라 하면 최종 분류기의 훈련 오차는 다음을 만족한다[^1].

$$
\frac1m\thinspace\Bigl\lvert\lbrace i : H(x\_i)\ne y\_i\rbrace\Bigr\rvert\le\prod_{t=1}^T 2\sqrt{\varepsilon\_t(1-\varepsilon\_t)}\le\exp\Bigl(-2\sum_{t=1}^T\gamma\_t^2\Bigr)
$$

증명의 요지. $H(x\_i)\ne y\_i$ 이면 $y\_iF(x\_i)\le 0$ 이므로 $e^{-y\_iF(x\_i)}\ge 1$ 이다. 그래서 훈련 오차는 $\frac1m\sum\_i e^{-y\_iF(x\_i)}$ 이하다. 갱신식을 $T$ 번 펼치면 이 평균이 $\prod\_t Z\_t$ 와 같다. $\alpha\_t$ 를 위의 값으로 잡으면 다음이 나온다.

$$
Z\_t=2\sqrt{\varepsilon\_t(1-\varepsilon\_t)}=\sqrt{1-4\gamma\_t^2}\le e^{-2\gamma\_t^2}
$$

약한 학습기의 이점이 매 회차 $\gamma$ 이상이면 훈련 오차가 $e^{-2\gamma^2T}$ 이하이고, $T\gt\ln m/(2\gamma^2)$ 이면 훈련 오차가 $1/m$ 보다 작아 $0$ 이다.

## 곱셈 가중치와 지수 손실

표본의 무게 갱신은 표본을 선택지로 둔 [곱셈 가중치 절차](multiplicative-weights.md)의 Hedge 갱신이다. 표본 $i$ 가 받는 손실을 "규칙이 그 표본을 맞혔는지" 로 두면, 맞힌 표본의 무게가 줄고 틀린 표본의 무게가 늘어 다음 회차의 분포가 어려운 표본에 몰린다.

같은 절차를 손실 함수의 최소화로도 쓴다. AdaBoost 는 지수 손실(exponential loss) $\sum\_i e^{-y\_iF(x\_i)}$ 을 규칙 하나의 계수씩 고쳐 줄이는 좌표 하강법이다. 회차 $t$ 에서 $h\_t$ 의 계수를 바꿀 때 이 손실을 가장 작게 하는 값이 $\alpha\_t$ 다[^3].

## 약한 학습과 마진

정리. 모든 분포 $D$ 에 가중 오차가 $1/2-\gamma$ 이하인 규칙이 있는 것은, 규칙들의 볼록결합 $f=\sum\_j c\_jh\_j$ 가운데 모든 표본에서 $y\_if(x\_i)\ge 2\gamma$ 인 것이 있는 것과 동치다.

증명의 요지. 행이 표본, 열이 규칙이고 성분이 $y\_ih\_j(x\_i)$ 인 행렬 게임을 둔다. 표본을 고르는 쪽은 이 값을 작게, 규칙을 고르는 쪽은 크게 하려 한다. 앞의 조건은 표본 쪽의 혼합전략마다 규칙 쪽의 응수가 $2\gamma$ 이상을 얻는다는 것이고, 뒤의 조건은 규칙 쪽의 혼합전략 하나가 표본 쪽의 모든 응수에 $2\gamma$ 이상을 얻는다는 것이다. 두 조건은 [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)로 동치다.

$y\_if(x\_i)$ 를 표본 $i$ 의 **마진(margin)** 이라 한다. 기본 규칙들의 족의 [VC 차원](vc-dimension.md)이 $d$ 이면, 확률 $1-\delta$ 이상으로 모든 $\theta\gt 0$ 에 대해 다음이 성립한다[^2]. 여기서 $\tilde O$ 는 로그 인자를 생략한 표기다.

$$
\Pr\bigl(yf(x)\le 0\bigr)\le\frac1m\Bigl\lvert\lbrace i : y\_if(x\_i)\le\theta\rbrace\Bigr\rvert+\tilde O\Bigl(\sqrt{\frac{d}{m\theta^2}}+\sqrt{\frac{\ln(1/\delta)}{m}}\Bigr)
$$

이 상한은 회차 수 $T$ 에 의존하지 않는다. 훈련 오차가 $0$ 이 된 뒤에도 AdaBoost 를 더 돌리면 작은 마진이 커져 우변의 첫 항이 줄어든다. 이 상한은 [Rademacher 복잡도](rademacher-complexity.md)로도 증명된다.

# 활용

- 결정 그루터기 부스팅. 기준점 하나로 가르는 규칙을 특성마다 두고 AdaBoost 로 묶는다. Viola–Jones 얼굴 검출기가 사각형 밝기 차 특성마다 그루터기를 두고 이 방법으로 특성을 골랐다.
- 기울기 부스팅(gradient boosting). 지수 손실 대신 제곱 손실이나 로그 손실의 기울기를 다음 규칙의 목표로 삼는 일반화이고, 좌표 하강법 해석에서 나왔다[^3].
- 부스팅 가능성. Schapire 는 약한 학습이 가능한 개념류는 강한 학습도 가능하다는 것을 보였고, AdaBoost 는 이 변환을 이점 $\gamma\_t$ 를 미리 알지 못해도 하는 판본이다[^1].

[^1]: Y. Freund, R. E. Schapire, "A decision-theoretic generalization of on-line learning and an application to boosting", Journal of Computer and System Sciences 55 (1997), 119–139.
[^2]: R. E. Schapire, Y. Freund, P. Bartlett, W. S. Lee, "Boosting the margin: a new explanation for the effectiveness of voting methods", Annals of Statistics 26 (1998), 1651–1686.
[^3]: J. Friedman, T. Hastie, R. Tibshirani, "Additive logistic regression: a statistical view of boosting", Annals of Statistics 28 (2000), 337–407.

# 연관 문서

## 선수지식

- [곱셈 가중치 절차](multiplicative-weights.md)
- [von Neumann 최소최대 정리](von-neumann-minimax-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #optimization #statistics
