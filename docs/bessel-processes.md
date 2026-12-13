# Bessel 과정

# 개요

**Bessel 과정(Bessel process)** 은 여러 차원의 [Brown 운동](brownian-motion.md)이 출발점에서 떨어진 거리를 시간에 따라 적은 확률과정이다. 평면에서 무작위로 움직이는 점은 출발점 근처의 작은 원판으로 언젠가 돌아오는가, 3차원 공간에서는 어떤가 하는 물음에 이 과정으로 답한다. 방향을 버리고 거리만 보면 과정이 1차원으로 줄고, 그 거리가 따르는 [확률미분방정식](stochastic-differential-equations.md) 하나로 원점에 다가갈 확률을 계산한다.

# 직관

$W=(W^1,\dots,W^d)$ 를 $d$ 차원 Brown 운동이라 하자. 각 성분 $W^i$ 는 서로 독립인 1차원 Brown 운동이다. 출발점에서의 거리 $R_t=\lVert W_t\rVert$ 가 어떻게 움직이는지 보려고, 먼저 거리의 제곱 $Z=R^2=\sum_i(W^i)^2$ 에 [Itô 적분](ito-integral.md)의 Itô 공식을 쓴다.

$$
dZ_t=2\sum_{i=1}^dW_t^i\thinspace dW_t^i+d\thinspace dt
$$

성분마다 $d((W^i)^2)=2W^i\thinspace dW^i+dt$ 이고, $dt$ 가 $d$ 번 더해진다. 첫 항의 합은 성분 $d$ 개가 섞인 잡음이지만, 거리 $R$ 로 나누면 단위벡터 $W/R$ 방향의 잡음 하나로 묶인다. 그 잡음을 $\beta$ 로 둔다.

$$
\beta_t=\sum_{i=1}^d\int_0^t\frac{W_s^i}{R_s}\thinspace dW_s^i
$$

그러면 첫 항이 $2R\thinspace d\beta$ 다. $\beta$ 의 2차변동은 계수의 제곱합을 적분한 것이고, 계수가 단위벡터의 성분이라 제곱합이 $1$ 이다.

$$
\langle\beta\rangle_t=\int_0^t\sum_{i=1}^d\frac{(W_s^i)^2}{R_s^2}\thinspace ds=t
$$

연속 마팅게일의 2차변동이 $t$ 이므로 Lévy 판정법으로 $\beta$ 는 1차원 Brown 운동이다. 그래서 $Z$ 는 $W$ 의 방향 없이 다음 식만으로 움직인다.

$$
dZ_t=2\sqrt{Z_t}\thinspace d\beta_t+d\thinspace dt
$$

거리 $R=\sqrt Z$ 에 다시 Itô 공식을 쓴다. $\sqrt z$ 의 일계도함수는 $1/(2\sqrt z)$, 이계도함수는 $-1/(4z^{3/2})$ 이고, 위 식에서 $(dZ)^2=4Z\thinspace dt$ 다.

$$
\begin{aligned}
dR_t&=\frac{dZ_t}{2\sqrt{Z_t}}-\frac{(dZ_t)^2}{8Z_t^{3/2}}\cr
&=d\beta_t+\frac{d}{2R_t}\thinspace dt-\frac{1}{2R_t}\thinspace dt\cr
&=d\beta_t+\frac{d-1}{2R_t}\thinspace dt
\end{aligned}
$$

$R$ 은 1차원 Brown 운동에 표류 $(d-1)/(2R)$ 를 더한 것이다. 표류는 바깥쪽을 향하고 원점에 가까울수록 커서 점을 원점에서 밀어낸다. 차원이 클수록 미는 힘이 세다. $d=1$ 이면 표류가 사라지는데, 이때 $R=\lvert W\rvert$ 는 원점에서 튕기므로 그 자리에 [국소 시간](local-time.md) 항이 남는다.

# 정의

## 제곱 Bessel 과정

$\delta\ge 0$ 과 $z\ge 0$ 에 대해 다음 확률미분방정식의 해 $Z$ 를 $z$ 에서 출발하는 $\delta$ 차원 **제곱 Bessel 과정(squared Bessel process)** 이라 하고 $\mathrm{BESQ}^\delta(z)$ 로 쓴다. $\beta$ 는 1차원 Brown 운동이다.

$$
dZ_t=2\sqrt{\lvert Z_t\rvert}\thinspace d\beta_t+\delta\thinspace dt,\qquad Z_0=z
$$

해는 존재하고 경로마다 유일하며 늘 $0$ 이상이다. 확산계수 $\sqrt{\lvert z\rvert}$ 가 [Lipschitz 조건](lipschitz-maps.md)을 만족하지 않지만 지수 $1/2$ 의 [Hölder 조건](holder-spaces.md)을 만족하므로, Yamada–Watanabe 정리(Yamada–Watanabe theorem)로 경로마다의 유일성이 나온다[^1]. 직관 절의 $Z=\lVert W\rVert^2$ 는 $\delta=d$, $z=\lVert W_0\rVert^2$ 인 예다. $\delta$ 가 정수가 아니어도 이 식은 뜻이 있다.

## Bessel 과정

$Z$ 가 $\mathrm{BESQ}^\delta(z)$ 이면 $R=\sqrt Z$ 를 $\sqrt z$ 에서 출발하는 $\delta$ 차원 **Bessel 과정** 이라 하고 $\mathrm{BES}^\delta(\sqrt z)$ 로 쓴다. $\delta$ 를 차원(dimension), $\nu=\delta/2-1$ 을 지수(index)라 한다. 직관 절의 $R=\lVert W\rVert$ 는 $\delta=d$ 인 예다.

$\delta\gt 1$ 이면 $R$ 은 직관 절의 식 $dR=d\beta+\frac{\delta-1}{2R}\thinspace dt$ 를 만족한다. 이 과정의 전이밀도에 수정 [Bessel 함수](bessel-functions.md) $I_\nu$ 가 나타나서 이 이름이 붙었다[^2].

# 성질

## 원점 도달과 재귀성

$\mathrm{BES}^\delta$ 가 원점과 무한대 가운데 어디로 가는지는 차원 $\delta$ 로 정해진다.

| 차원      | $0$ 보다 큰 점에서 출발할 때                    |
| --------- | ----------------------------------------------- |
| $\delta\lt 2$ | 확률 $1$ 로 원점에 닿는다                       |
| $\delta=2$ | 원점에 닿지 않지만 원점 근처의 모든 구간에 무한 번 들어간다 |
| $\delta\gt 2$ | 원점에 닿지 않고 $R_t\to\infty$ 다              |

증명의 요지. 다음 척도 함수(scale function) $s$ 를 잡는다.

$$
s(r)=\begin{cases}r^{2-\delta}, & \delta\ne 2\cr \log r, & \delta=2\end{cases}
$$

척도 함수는 Itô 공식의 $dt$ 항이 $0$ 이 되게 고른 함수다. $\delta\ne 2$ 에서 $s^\prime(r)=(2-\delta)r^{1-\delta}$, $s^{\prime\prime}(r)=(2-\delta)(1-\delta)r^{-\delta}$ 를 넣으면 다음과 같다.

$$
\begin{aligned}
&s^\prime(r)\frac{\delta-1}{2r}+\frac12s^{\prime\prime}(r)\cr
&=(2-\delta)r^{-\delta}\Bigl(\frac{\delta-1}{2}+\frac{1-\delta}{2}\Bigr)=0
\end{aligned}
$$

그래서 $s(R)$ 은 표류가 없는 국소 [martingale](martingales.md)이다. $0\lt a\lt x\lt b$ 일 때 $x$ 에서 출발해 $b$ 보다 $a$ 에 먼저 닿을 확률을 $p(x)$ 라 하면, 정지 정리로 다음이 나온다.

$$
p(x)=\frac{s(b)-s(x)}{s(b)-s(a)}
$$

세 경우에 $a$ 와 $b$ 를 차례로 보내면 표가 나온다.

- $\delta\gt 2$ 이면 $s(b)\to 0$ 이어서 $b\to\infty$ 에서 이 확률이 $(a/x)^{\delta-2}$ 이고, 다시 $a\to 0$ 이면 $0$ 이다. 3차원에서 거리 $1$ 에서 출발해 거리 $0.5$ 안에 언젠가 들어올 확률은 $0.5$ 다.
- $\delta=2$ 이면 $s=\log$ 가 $0$ 에서 $-\infty$ 이어서 $a\to 0$ 에서 $0$ 이고, $\infty$ 에서 $+\infty$ 이어서 $b\to\infty$ 에서 $1$ 이다.
- $\delta\lt 2$ 이면 $s(0)=0$ 이어서 $a\to 0$ 에서 $1-s(x)/s(b)$ 이고, $s(b)\to\infty$ 이므로 $b\to\infty$ 에서 $1$ 이다.

$\delta=d$ 로 읽으면 평면의 Brown 운동은 출발점 근처의 모든 원판에 무한 번 돌아오지만 출발점 자체는 다시 맞히지 않고, 3차원 이상에서는 무한대로 떠나간다. [무작위 걷기](random-walks.md)의 Pólya 정리(Pólya's theorem)가 말하는 2차원과 3차원의 경계와 같은 경계다.

## 가법성

$Z$ 와 $Z^\prime$ 이 독립이고 각각 $\mathrm{BESQ}^\delta(z)$, $\mathrm{BESQ}^{\delta^\prime}(z^\prime)$ 이면 $Z+Z^\prime$ 은 $\mathrm{BESQ}^{\delta+\delta^\prime}(z+z^\prime)$ 이다[^3]. 정수 차원에서는 성분의 제곱을 나누어 더하는 것과 같다. 일반 차원에서는 두 식을 더한 뒤 확산 항 $2\sqrt Z\thinspace d\beta+2\sqrt{Z^\prime}\thinspace d\beta^\prime$ 을 $2\sqrt{Z+Z^\prime}\thinspace d\gamma$ 로 쓰고, $\gamma$ 가 Brown 운동임을 2차변동으로 확인한다.

## Pitman 정리

$B$ 를 1차원 Brown 운동, $M_t=\max_{s\le t}B_s$ 라 하자. **Pitman 정리(Pitman's theorem)** 는 $2M-B$ 가 $0$ 에서 출발하는 3차원 Bessel 과정이라는 정리다[^4]. $M-B$ 는 국소 시간 문서의 Lévy 정리로 반사된 Brown 운동 $\lvert B\rvert$ 와 분포가 같은데, 거기에 $M$ 을 한 번 더 더하면 원점으로 돌아오지 않는 과정이 된다. $\mathrm{BES}^3$ 은 1차원 Brown 운동을 양수에 머물도록 조건을 붙인 과정으로도 얻어진다.

## 국소 시간과 Ray–Knight 정리

1차원 Brown 운동이 $1$ 에 처음 닿는 시각을 $\tau$ 라 하면, 점 $1-a$ 에서의 국소 시간 $L_\tau^{1-a}$ 를 $a\in\lbrack 0,1\rbrack$ 를 따라 읽은 과정은 $\mathrm{BESQ}^2(0)$ 이다. 국소 시간 문서의 Ray–Knight 정리를 이 문서의 말로 쓴 것이다.

# 활용

## 금리 모형

[Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)은 금리를 $dr=\kappa(\theta-r)\thinspace dt+\sigma\sqrt r\thinspace d\beta$ 로 놓는다. $Z=4r/\sigma^2$ 로 바꾸면 양변에 $4/\sigma^2$ 이 곱해지고 $\sqrt r=\sigma\sqrt Z/2$ 이므로 다음 식이 나온다.

$$
dZ=\Bigl(\frac{4\kappa\theta}{\sigma^2}-\kappa Z\Bigr)dt+2\sqrt Z\thinspace d\beta
$$

$0$ 근처에서는 $-\kappa Z$ 가 작아져 이 과정이 $\delta=4\kappa\theta/\sigma^2$ 차원 제곱 Bessel 과정처럼 움직인다. 금리가 $0$ 에 닿지 않는 조건 $2\kappa\theta\ge\sigma^2$ 은 원점 도달 표의 $\delta\ge 2$ 와 같다. 이 부등식을 Feller 조건(Feller condition)이라 한다.

## Schramm–Loewner 진화

[Schramm–Loewner 진화](schramm-loewner-evolution.md)에서 실수 축의 한 점 $x$ 가 Löwner 사상을 따라 움직인 위치와 구동 함수의 차를 $\sqrt\kappa$ 로 나누면 $1+4/\kappa$ 차원 Bessel 과정이 된다. 이 과정이 원점에 닿는 시각이 곡선이 점 $x$ 를 삼키는 시각이다. 원점 도달 표의 경계 $\delta=2$ 가 $\kappa=4$ 이고, $\kappa\le 4$ 에서 곡선이 실수 축에 닿지 않는 단순 곡선이 된다.

## 무작위 걷기의 거리

$d$ 차원 격자의 단순 무작위 걷기는 한 걸음에 성분 하나가 $\pm 1$ 움직이므로 성분마다 분산이 $1/d$ 이다. 시간을 $n$ 배, 공간을 $\sqrt n$ 배 줄이면 다차원 [Donsker 불변원리](donsker-invariance-principle.md)로 걷기가 $W/\sqrt d$ 로 수렴한다. 거리 함수는 연속이므로 원점까지의 거리를 $\sqrt n$ 으로 나눈 과정은 $\mathrm{BES}^d$ 의 $1/\sqrt d$ 배로 수렴한다.

[^1]: T. Yamada, S. Watanabe, "On the uniqueness of solutions of stochastic differential equations", Journal of Mathematics of Kyoto University 11 (1971), 155–167.
[^2]: D. Revuz, M. Yor, Continuous Martingales and Brownian Motion, 3rd ed., Springer (1999), 11장.
[^3]: T. Shiga, S. Watanabe, "Bessel diffusions as a one-parameter family of diffusion processes", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 27 (1973), 37–46.
[^4]: J. W. Pitman, "One-dimensional Brownian motion and the three-dimensional Bessel process", Advances in Applied Probability 7 (1975), 511–526.

# 연관 문서

## 선수지식

- [확률미분방정식](stochastic-differential-equations.md)

## 더 알아보기

- [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)

#probability #analysis #complex_analysis
