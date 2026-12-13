# Longstaff–Schwartz 방법

# 개요

**Longstaff–Schwartz 방법(Longstaff–Schwartz method)** 은 모의한 주가 경로로 [미국형 옵션](american-options.md)의 가격을 계산하는 방법이다. 최소제곱 Monte Carlo(least-squares Monte Carlo)라고도 한다. 이항 격자에서는 노드마다 앞으로 기다렸을 때의 가치를 계산해 즉시 행사값과 비교하지만, 기초자산이 여럿이거나 경로에 의존하는 계약은 격자가 너무 커져 이 계산을 할 수 없다.

이 방법은 같은 시각의 모든 경로를 모아, 기다렸을 때 실제로 받은 돈을 현재 주가에 [선형회귀](linear-regression.md)해서 기다린 가치를 어림한다. 그 어림과 즉시 행사값을 경로마다 비교해 행사 시각을 정한다.

# 직관

행사가 $1.10$ 인 풋을 시각 $1$, $2$, $3$ 에 행사할 수 있고, 한 기간의 할인 인자가 $e^{-0.06}$ 이다. 오늘 주가가 $1$ 이고 다음 경로 여덟 개를 모의했다.[^1]

| 경로 | 시각 1 | 시각 2 | 시각 3 |
| --- | --- | --- | --- |
| 1 | 1.09 | 1.08 | 1.34 |
| 2 | 1.16 | 1.26 | 1.54 |
| 3 | 1.22 | 1.07 | 1.03 |
| 4 | 0.93 | 0.97 | 0.92 |
| 5 | 1.11 | 1.56 | 1.52 |
| 6 | 0.76 | 0.77 | 0.90 |
| 7 | 0.92 | 0.84 | 1.01 |
| 8 | 0.88 | 1.22 | 1.34 |

시각 3 에는 행사할 수 있으면 행사한다. 경로 3, 4, 6, 7 이 $0.07$, $0.18$, $0.20$, $0.09$ 를 받는다.

시각 2 에 경로 4 의 보유자는 지금 $1.10-0.97=0.13$ 을 받을지 기다릴지 정해야 한다. 기다린 가치는 주가가 $0.97$ 에서 출발한 앞날의 기댓값인데, 경로 4 의 앞날은 모의한 하나뿐이어서 기댓값을 계산할 수 없다.

시각 2 에 주가가 비슷한 다른 경로도 앞날을 하나씩 갖고 있다. 이것들을 모아 쓴다. 시각 2 에 행사값이 있는 경로 1, 3, 4, 6, 7 에서 시각 2 의 주가를 $x$, 시각 3 의 보수를 한 기간 할인한 값을 $y$ 로 두고, $y$ 를 $1$, $x$, $x^2$ 에 최소제곱으로 맞추면 다음이 나온다.

$$
\hat C_2(x)=-1.070+2.983x-1.813x^2
$$

이 곡선이 주가가 $x$ 일 때 기다린 가치의 어림이다. 경로 4 는 $\hat C_2(0.97)\approx 0.118$ 이 행사값 $0.13$ 보다 작으므로 시각 2 에 행사한다. 같은 비교로 경로 6, 7 도 시각 2 에 행사하고 경로 1, 3 은 기다린다.

시각 1 에서도 같은 회귀를 한다. 이번 $y$ 는 각 경로가 앞에서 정한 행사 시각에 받는 돈을 시각 1 로 할인한 값이다. 그 결과 경로 4, 6, 7, 8 이 시각 1 에 행사한다.

여덟 경로가 받은 돈을 오늘로 할인해 평균하면 $0.1144$ 다. 만기에만 행사하는 유럽형 풋의 같은 계산은 $0.0564$ 이고, 차이가 일찍 행사할 수 있는 권리의 값이다.

# 정의

## 행사 시각과 보유 가치

시각 $t_0=0\lt t_1\lt\cdots\lt t_m=T$ 에 행사할 수 있는 계약을 둔다. $X_k$ 는 시각 $t_k$ 의 상태이고, 그 시각의 주가처럼 Markov 성을 갖는다. 시각 $t_k$ 의 행사값은 $h(X_k)$ 다.

시각 $t_k$ 의 **보유 가치(continuation value)** $C_k(x)$ 는 그 시각에 행사하지 않고 뒤에서 최적으로 행사했을 때 받는 돈의 할인된 조건부 기댓값이다.

$$
C_k(x)=E\lbrack D_{k,\tau_{k+1}}h(X_{\tau_{k+1}})\mid X_k=x\rbrack
$$

$\tau_{k+1}$ 은 시각 $t_{k+1}$ 이후의 최적 행사 시각이고, $D_{k,j}$ 는 시각 $t_j$ 의 돈을 시각 $t_k$ 로 옮기는 할인 인자다. 최적 행사 규칙은 $h(X_k)\ge C_k(X_k)$ 인 첫 시각에 행사하는 것이다. 직관 절의 예에서 막힌 것은 $C_2(0.97)$ 을 계산할 수 없어서였다.

## Longstaff–Schwartz 방법

기저함수 $\psi_1,\dots,\psi_J$ 를 정하고 경로 $X^{(1)},\dots,X^{(N)}$ 을 모의한다. 경로 $n$ 의 행사 시각 $\tau^{(n)}$ 을 처음에는 만기 $m$ 으로 두고, $k=m-1,\dots,1$ 의 순서로 다음을 한다.[^1]

1. 시각 $t_k$ 에 행사값이 양수인 경로를 고른다.
2. 그 경로들에서 지금 정해진 행사 시각에 받는 돈을 시각 $t_k$ 로 할인한 값 $y^{(n)}$ 을 구하고, $y^{(n)}$ 을 $\psi_j(X_k^{(n)})$ 들에 최소제곱으로 맞춰 계수 $\hat\beta_j$ 를 얻는다.
3. 행사값이 회귀값 $\sum_j\hat\beta_j\psi_j(X_k^{(n)})$ 보다 큰 경로는 $\tau^{(n)}=k$ 로 바꾼다.

가격의 어림은 경로마다 행사 시각에 받은 돈을 오늘로 할인해 평균한 값이다.

$$
\hat V_0=\frac1N\sum_{n=1}^ND_{0,\tau^{(n)}}h\bigl(X_{\tau^{(n)}}^{(n)}\bigr)
$$

직관 절의 예는 $\psi=(1,x,x^2)$, $N=8$, $m=3$ 이다.

```javascript
// paths[n][k]: 경로 n 의 시각 k 상태, payoff(x): 행사값, disc: 한 기간 할인 인자
function longstaffSchwartz(paths, payoff, disc, basis) {
  const m = paths[0].length - 1;
  const tau = paths.map(() => m);
  for (let k = m - 1; k >= 1; k--) {
    const itm = paths.map((_, n) => n).filter((n) => payoff(paths[n][k]) > 0);
    const X = itm.map((n) => basis(paths[n][k]));
    const y = itm.map((n) => payoff(paths[n][tau[n]]) * disc ** (tau[n] - k));
    const beta = leastSquares(X, y);
    itm.forEach((n, i) => {
      if (payoff(paths[n][k]) > dot(beta, X[i])) tau[n] = k;
    });
  }
  return mean(paths.map((p, n) => payoff(p[tau[n]]) * disc ** tau[n]));
}
```

회귀를 행사값이 양수인 경로로만 하는 것은 행사를 결정해야 하는 경로의 주가 범위에서 회귀 곡선이 맞게 하려는 것이다.

# 성질

## 하한

회귀 계수를 정한 경로와 독립인 새 경로로 같은 행사 규칙을 쓰면, 그 행사 시각은 각 시각까지의 상태만으로 정해지는 정지시각이다. 최적 행사 규칙보다 나을 수 없으므로 새 경로로 계산한 평균의 기댓값은 참 가격 이하다. 같은 경로로 계수를 정하고 평균을 내면 앞날을 엿본 몫만큼 위로 치우칠 수 있다.

## 수렴

기저함수의 개수 $J$ 를 고정하고 경로 수 $N$ 을 늘리면 가격의 어림은 회귀 곡선의 범위 안에서 가장 좋은 행사 규칙의 값으로 거의 확실히 수렴한다. $J$ 도 늘리면 그 값이 참 가격으로 간다.[^2]

## 쌍대 상한

$M_0=0$ 인 [Martingale](martingales.md) $M$ 마다 오른쪽 기댓값이 참 가격 $V_0$ 이상이고, 최적의 $M$ 에서 등호가 된다.[^3][^4]

$$
V_0=\inf_M E\Bigl\lbrack\max_{0\le k\le m}\bigl(D_{0,k}h(X_k)-M_k\bigr)\Bigr\rbrack
$$

Longstaff–Schwartz 방법으로 얻은 보유 가치로 $M$ 을 만들면 우변이 상한을 준다. 하한과 상한의 차이로 어림의 정확도를 잰다.

# 활용

- 여러 자산의 옵션. 기초자산이 다섯 개인 최댓값 옵션처럼 격자를 만들 수 없는 계약의 행사 규칙을 상태의 다항식 회귀로 정한다.
- 금리 옵션. 여러 시점에 행사할 수 있는 [Bermuda 스왑션](bermudan-swaptions.md)은 [LIBOR 시장 모형](libor-market-model.md)(London interbank offered rate)으로 선도금리를 모의하고 이 방법으로 가격을 낸다.
- 경로 의존 계약. 평균 가격이나 지난 최댓값을 상태에 넣어 회귀하면 행사 시각이 경로에 의존하는 계약도 다룬다.
- 기저함수 대신 신경망. 회귀를 신경망으로 바꾸면 상태의 차원이 큰 문제에서도 보유 가치를 어림한다.

[^1]: Francis A. Longstaff and Eduardo S. Schwartz, "Valuing American options by simulation: a simple least-squares approach", *Review of Financial Studies* 14 (2001), 113–147.
[^2]: Emmanuelle Clément, Damien Lamberton, and Philip Protter, "An analysis of a least squares regression method for American option pricing", *Finance and Stochastics* 6 (2002), 449–471.
[^3]: L. C. G. Rogers, "Monte Carlo valuation of American options", *Mathematical Finance* 12 (2002), 271–286.
[^4]: Martin B. Haugh and Leonid Kogan, "Pricing American options: a duality approach", *Operations Research* 52 (2004), 258–270.

# 연관 문서

## 선수지식

- [미국형 옵션](american-options.md)
- [선형회귀](linear-regression.md)

## 더 알아보기

- [Bermuda 스왑션](bermudan-swaptions.md)

#probability #statistics #optimization
