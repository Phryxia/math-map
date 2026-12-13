# 미국형 옵션

# 개요

**미국형 옵션(American option)** 은 보유자가 만기까지 아무 때나 한 번 행사할 수 있는 계약이다. 행사가 $100$ 인 풋을 가진 사람은 주가가 $80$ 으로 떨어졌을 때 지금 $20$ 을 받고 행사할지 더 떨어지기를 기다릴지 정해야 하고, 그 판단이 계약의 값을 바꾼다. 미국형 옵션의 가격은 언제 행사할지를 고르는 규칙 가운데 할인된 보수의 기댓값이 가장 큰 것으로 정해지고, 행사하는 주가의 범위를 가격과 함께 구해야 한다.

# 직관

유럽형 옵션은 만기 $T$ 에만 행사하므로 가격이 만기 보수의 위험중립 기댓값을 할인한 값 하나로 정해진다. 미국형 옵션은 행사 시각도 보유자가 고른다. 그 시각을 미리 한 값으로 정해 둘 수는 없다. 주가가 떨어진 뒤에 행사할지 더 기다릴지는 그때까지의 주가를 보고 정하는 것이므로, 고를 대상은 시각이 아니라 정지시각이다.

행사가 $K=100$ 인 풋을 두 기간 [이항모형](binomial-options-pricing-model.md)에서 계산한다. $S_0=100$ 이고 한 기간에 주가가 $1.2$ 배 또는 $0.8$ 배가 되며 무위험 수익률이 기간당 $1.05$ 이면 위험중립 확률은 $q=(1.05-0.8)/(1.2-0.8)=0.625$ 다. 만기 주가는 $144$, $96$, $64$ 이고 보수는 $0$, $4$, $36$ 이다.

한 기간 뒤의 두 노드에서 보유 가치는 다음 노드의 값을 위험중립 확률로 평균해 할인한 것이다.

$$
\begin{aligned}
S=120:&\quad\frac{0.625\cdot 0+0.375\cdot 4}{1.05}=1.43\cr
S=80:&\quad\frac{0.625\cdot 4+0.375\cdot 36}{1.05}=15.24
\end{aligned}
$$

$S=120$ 에서 즉시 행사값은 $0$ 이므로 보유한다. $S=80$ 에서는 즉시 행사값 $20$ 이 보유 가치 $15.24$ 보다 크므로 행사하고, 그 노드의 값은 $20$ 이다. 이 두 값으로 출발 노드의 가치를 구한다.

$$
V_0=\frac{0.625\cdot 1.43+0.375\cdot 20}{1.05}=7.99
$$

같은 격자에서 유럽형 풋은 만기 보수의 위험중립 기댓값을 두 기간 할인한 값이다. 가운데 보수 $4$ 에 이르는 경로는 두 갈래여서 확률이 $2q(1-q)$ 다.

$$
\frac{2\cdot 0.625\cdot 0.375\cdot 4+0.375^2\cdot 36}{1.05^2}=6.29
$$

차이 $1.70$ 은 $S=80$ 에서 앞당겨 행사한 몫이다[^1].

노드마다 즉시 행사값과 보유 가치를 비교한 결과는 주가로 갈린다. 한 기간 뒤 두 노드 가운데 주가가 낮은 쪽에서만 행사하므로, 그 시각에 행사하는 주가에 상한이 있다. 격자를 촘촘하게 하고 연속시간으로 가면 이 상한은 시각마다 다른 값이 되어 미지의 곡선 $b(t)$ 가 된다. 가격함수를 구하려면 그 곡선을 함께 구해야 하고, 곡선을 구하려면 가격함수가 필요하다.

# 정의

## 미국형 옵션의 가격

주가가 위험중립 측도 $\mathbb Q$ 아래에서 $dS_t=rS_t\thinspace dt+\sigma S_t\thinspace dW_t$ 를 따르고 보수함수가 $h$ 라 하자. $\mathcal T_{t,T}$ 를 $\lbrack t,T\rbrack$ 에 값을 갖는 정지시각 전체라 하면 미국형 옵션의 가격은 다음이다.

$$
V(t,s)=\sup_{\tau\in\mathcal T_{t,T}}\mathbb E^{\mathbb Q}\bigl\lbrack e^{-r(\tau-t)}h(S_\tau)\mid S_t=s\bigr\rbrack
$$

$\mathbb Q$ 는 할인된 주가를 martingale 로 만드는 측도이고 [Girsanov 정리](girsanov.md)로 실세계 측도에서 옮겨 얻는다. 풋은 $h(s)=(K-s)^+$, 콜은 $h(s)=(s-K)^+$ 다. 정지시각에 $\tau=T$ 도 들므로 미국형 가격은 같은 조건의 유럽형 가격보다 작지 않다.

## 계속 영역과 정지 영역

가격이 즉시 행사값보다 큰 곳과 같은 곳을 나눈다.

$$
\begin{aligned}
\mathcal C&=\lbrace (t,s):V(t,s)\gt h(s)\rbrace\cr
\mathcal S&=\lbrace (t,s):V(t,s)=h(s)\rbrace
\end{aligned}
$$

$\mathcal C$ 를 **계속 영역(continuation region)**, $\mathcal S$ 를 **정지 영역(stopping region)** 이라 한다. 풋에서는 $\mathcal S=\lbrace (t,s):s\le b(t)\rbrace$ 꼴이고 이 $b$ 를 **행사 경계(exercise boundary)** 라 한다. 직관 절의 격자에서 한 기간 뒤의 노드 $S=80$ 은 $V=h=20$ 이라 정지 영역에, $S=120$ 은 $V=1.43\gt h=0$ 이라 계속 영역에 든다. 최적 정지시각은 주가가 처음 경계 아래로 내려가는 시각이고, 그런 일이 없으면 $T$ 다.

$$
\tau^\ast=\min\bigl(\inf\lbrace u\ge t:S_u\le b(u)\rbrace,\thinspace T\bigr)
$$

## 변분 부등식

Black–Scholes 작용소를 다음으로 둔다.

$$
\mathcal LV=\partial_tV+rs\thinspace\partial_sV+\frac{\sigma^2s^2}{2}\partial_s^2V-rV
$$

가격함수는 $\lbrack 0,T)\times(0,\infty)$ 에서 다음 **변분 부등식(variational inequality)** 의 해다[^2].

$$
\begin{aligned}
\max\lbrace \mathcal LV,\thinspace h-V\rbrace&=0\cr
V(T,\cdot)&=h
\end{aligned}
$$

이 식은 $\mathcal LV\le 0$ 과 $V\ge h$ 가 어디서나 성립하고 각 점에서 둘 가운데 하나가 등호라는 뜻이다. 계속 영역에서 $\mathcal LV=0$ 이고 정지 영역에서 $V=h$ 다. $\mathcal LV\le 0$ 은 할인된 가격이 시간에 따라 기댓값으로 늘지 않는다는 조건이다. 기다려서 얻는 값이 지금 값보다 기댓값으로 크다면 그 값이 가격이 되어야 하기 때문이다.

## 평활 맞춤

행사 경계에서 다음 두 식이 성립한다는 조건을 평활 맞춤(smooth fit)이라 하고, 이것이 $b$ 를 결정한다.

$$
\begin{aligned}
V(t,b(t))&=h(b(t))\cr
\partial_sV(t,b(t))&=h'(b(t))
\end{aligned}
$$

값만 맞추는 조건은 $b$ 를 하나로 정하지 못하고, 1 차 도함수까지 맞추는 조건이 더 붙어야 정해진다. 영구 풋 절의 계산에서 두 조건이 각각 하나의 식이 되어, 미지수인 상수와 경계를 함께 정한다.

# 성질

## 콜의 조기 행사

배당이 없고 $r\ge 0$ 이면 미국형 콜의 가격이 같은 조건의 유럽형 콜과 같다[^3]. 즉 $\tau^\ast=T$ 이고 정지 영역이 비어 있다.

증명의 요지. $\tau\le T$ 이고 $r\ge 0$ 이면 $e^{-r\tau}K\ge e^{-rT}K$ 이므로, 지금 행사해 받는 할인 보수가 행사가를 만기에 낸다고 친 값보다 크지 않다.

$$
e^{-r\tau}(S_\tau-K)^+\le(e^{-r\tau}S_\tau-e^{-rT}K)^+
$$

$e^{-rt}S_t$ 가 $\mathbb Q$-martingale 이므로 $e^{-r\tau}S_\tau=\mathbb E^{\mathbb Q}\lbrack e^{-rT}S_T\mid\mathcal F_\tau\rbrack$ 이다. 오른쪽의 괄호 안을 조건부 기댓값으로 쓰고 볼록함수 $x\mapsto x^+$ 에 조건부 [Jensen 부등식](jensen-inequality.md)을 쓴다.

$$
\begin{aligned}
(e^{-r\tau}S_\tau-e^{-rT}K)^+&=\bigl(\mathbb E^{\mathbb Q}\lbrack e^{-rT}S_T-e^{-rT}K\mid\mathcal F_\tau\rbrack\bigr)^+\cr
&\le\mathbb E^{\mathbb Q}\bigl\lbrack e^{-rT}(S_T-K)^+\mid\mathcal F_\tau\bigr\rbrack
\end{aligned}
$$

양변의 기댓값을 취하면 모든 정지시각 $\tau$ 에서 다음이 성립한다.

$$
\mathbb E^{\mathbb Q}\lbrack e^{-r\tau}(S_\tau-K)^+\rbrack\le\mathbb E^{\mathbb Q}\lbrack e^{-rT}(S_T-K)^+\rbrack
$$

## 영구 풋

$T=\infty$ 이고 $h(s)=(K-s)^+$ 이면 가격과 행사 경계가 닫힌 식으로 나온다[^3]. $\gamma=2r/\sigma^2$ 로 두면 다음이다.

$$
\begin{aligned}
b&=\frac{\gamma}{\gamma+1}K\cr
V(s)&=K-s\quad(s\le b)\cr
V(s)&=\frac{K}{\gamma+1}\Bigl(\frac{s}{b}\Bigr)^{-\gamma}\quad(s\gt b)
\end{aligned}
$$

$K=100$, $r=0.05$, $\sigma=0.2$ 이면 $\gamma=2.5$, $b\approx 71.4$ 이다. 주가가 $71.4$ 이하로 내려가면 바로 행사하고, 지금 주가가 $100$ 이면 가격은 $V(100)\approx 12.3$ 이다.

증명의 요지. 시간에 의존하지 않으므로 계속 영역에서 $\mathcal LV=0$ 이 [상미분방정식](ordinary-differential-equations.md) $\sigma^2s^2V''/2+rsV'-rV=0$ 이 된다. $V=s^\alpha$ 를 넣으면 $\sigma^2\alpha(\alpha-1)/2+r\alpha-r=0$ 이고, 이는 $(\alpha-1)(\sigma^2\alpha/2+r)=0$ 으로 묶여 $\alpha=1$ 과 $\alpha=-\gamma$ 가 나온다. $s\to\infty$ 에서 $V\to 0$ 이어야 하므로 $V=As^{-\gamma}$ 다.

여기에 평활 맞춤 두 식을 적용한다.

$$
\begin{aligned}
Ab^{-\gamma}&=K-b\cr
-\gamma Ab^{-\gamma-1}&=-1
\end{aligned}
$$

둘째 식에 $b$ 를 곱하면 $\gamma Ab^{-\gamma}=b$ 이고, 첫째 식을 넣으면 $\gamma(K-b)=b$ 에서 $b$ 가 나온다. 그러면 $A=Kb^\gamma/(\gamma+1)$ 이다.

## 행사 경계

풋의 행사 경계 $b$ 는 증가함수이고 $b(T^-)=K$ 다. 만기 직전에는 기다려서 얻을 것이 거의 없어 내가격이면 바로 행사하고, 만기가 멀수록 더 떨어지기를 기다릴 값어치가 커서 경계가 낮다. 유한 만기에서 $b$ 는 비선형 Volterra 적분방정식을 만족하고, 그 방정식은 정지 영역에서 $V=h$ 를 [Itô 공식](ito-integral.md)에 넣어 얻는다[^4].

## Stefan 문제

미지 경계를 편미분방정식의 해와 함께 구하고 경계에서 값과 1 차 도함수를 맞추는 구조는 얼음과 물의 경계를 미지로 두는 Stefan 문제와 같다. 두 문제에서 경계 조건의 형태가 일치하므로 자유경계 문제의 정칙성 이론을 그대로 쓴다.

# 활용

- 조기 행사 프리미엄. 미국형 풋 가격은 유럽형 풋 가격과 조기 행사 프리미엄의 합으로 쪼개진다. 그 프리미엄은 정지 영역 위에서 $-\mathcal Lh$ 를 적분한 값이다.
- 격자 수치해. 직관 절의 역방향 귀납을 $n$ 기간 격자에 적용한다. 격자 간격을 $0$ 으로 보내면 값이 변분 부등식의 해로 수렴한다.
- 실물 옵션. 투자 비용 $I$ 를 치르고 가치 $S$ 인 사업을 얻는 결정은 보수 $(S-I)^+$ 인 영구 콜의 행사 문제다. 투자 시점의 문턱이 행사 경계의 값이다.
- 최적 정지의 연속시간 판. [최적 정지](optimal-stopping.md)의 Snell 포락이 이산시간에서 $V$ 를 주고, 그 포락을 연속시간으로 옮긴 것이 변분 부등식이다.

아래 코드는 직관 절의 계산을 $n$ 기간으로 늘린 것이다. `americanBinomial(100, 1.2, 0.8, 1.05, 2, s => Math.max(100 - s, 0))` 은 $7.99$ 를 준다.

```javascript
// n 기간 이항 격자의 미국형 옵션 가격. payoff 는 보수함수 h.
function americanBinomial(S0, u, d, R, n, payoff) {
  const q = (R - d) / (u - d);
  let V = [];
  for (let i = 0; i <= n; i++) V.push(payoff(S0 * Math.pow(u, i) * Math.pow(d, n - i)));
  for (let t = n - 1; t >= 0; t--) {
    const next = [];
    for (let i = 0; i <= t; i++) {
      const hold = (q * V[i + 1] + (1 - q) * V[i]) / R;
      const exercise = payoff(S0 * Math.pow(u, i) * Math.pow(d, t - i));
      next.push(Math.max(hold, exercise));
    }
    V = next;
  }
  return V[0];
}
```

[^1]: J. C. Cox, S. A. Ross, M. Rubinstein, *Option pricing: a simplified approach*, Journal of Financial Economics **7** (1979), 229–263. 이항 격자의 역방향 귀납과 연속시간 극한을 다룬다.
[^2]: P. Jaillet, D. Lamberton, B. Lapeyre, *Variational inequalities and the pricing of American options*, Acta Applicandae Mathematicae **21** (1990), 263–289.
[^3]: R. C. Merton, *Theory of rational option pricing*, Bell Journal of Economics and Management Science **4** (1973), 141–183. 배당 없는 콜의 조기 행사가 최적이 아니라는 명제와 영구 풋의 닫힌 식이 있다.
[^4]: I. J. Kim, *The analytic valuation of American options*, Review of Financial Studies **3** (1990), 547–572.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)
- [최적 정지](optimal-stopping.md)

## 더 알아보기

- [반사 후방 확률미분방정식](reflected-bsdes.md)
- [Longstaff–Schwartz 방법](longstaff-schwartz.md)

#probability #optimization
