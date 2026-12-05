# 확률 지수

# 개요

**확률 지수(stochastic exponential, Doléans-Dade exponential)** 는 매 순간의 변화가 그때의 값에 비례하는 과정을, 변화를 주는 과정이 무작위일 때 적는 방법이다. 하루는 10% 오르고 다음 날 10% 내린 주식은 수익률의 합이 $0$ 인데도 값이 $1.1\times0.9=0.99$ 배가 된다. 수익률을 더한 값의 지수함수로는 이 손실이 나오지 않는다. 확률 지수는 수익률을 주는 과정에서 그 제곱의 누적을 빼고 지수를 취해 이런 과정의 값을 식 하나로 준다.

# 직관

수익률이 $r_1,r_2,\dots,r_n$ 이면 값은 $Z_n=\prod_k(1+r_k)$ 다. 로그를 취해 $\log(1+r)=r-r^2/2+\cdots$ 로 펼치면 다음이 나온다.

$$
\log Z_n=\sum_kr_k-\frac12\sum_kr_k^2+\cdots
$$

$r_k$ 가 작으면 세제곱 이상의 항은 무시된다. 10% 오르고 내린 예에서 $\sum r_k=0$, $\sum r_k^2=0.02$ 이므로 $\log Z_2\approx-0.01$ 이고 $Z_2\approx0.99$ 다.

이제 하루를 $\Delta t$ 로 잘게 나누고 수익률을 [Brown 운동](brownian-motion.md)의 증분 $B_{t+\Delta t}-B_t$ 로 둔다. 증분의 합은 $B_t$ 이고, 증분 제곱의 합은 시각 $t$ 까지의 2 차 변동 $t$ 로 간다. 셋째 항부터는 $0$ 으로 가므로 $Z_t=\exp(B_t-t/2)$ 다. 수익률의 합 $B_t$ 만 보면 $e^{B_t}$ 를 예상하지만 $-t/2$ 만큼 덜 자란다.

# 정의

## 연속인 경우

$X$ 가 $X_0=0$ 인 연속 [semimartingale](semimartingales.md) 이고 $\langle X\rangle$ 가 그 2 차 변동일 때, 다음 적분방정식의 해를 $X$ 의 **확률 지수** $\mathcal E(X)$ 라 한다.

$$
Z_t=1+\int_0^tZ_s\thinspace dX_s
$$

해는 하나뿐이고 다음과 같다.

$$
\mathcal E(X)\_t=\exp\Bigl(X_t-\frac12\langle X\rangle\_t\Bigr)
$$

직관 절에서 $X=B$ 이고 $\langle B\rangle\_t=t$ 이므로 $\mathcal E(B)\_t=\exp(B_t-t/2)$ 다.

## 도약이 있는 경우

$X$ 가 도약 $\Delta X_s=X_s-X_{s-}$ 를 갖는 semimartingale 이면 적분방정식의 피적분함수를 왼쪽 극한 $Z_{s-}$ 로 바꾼다. 해는 연속 부분의 2 차 변동 $\langle X^c\rangle$ 로 다음과 같이 적힌다[^1].

$$
\mathcal E(X)\_t=\exp\Bigl(X_t-\frac12\langle X^c\rangle\_t\Bigr)\prod_{s\le t}(1+\Delta X_s)e^{-\Delta X_s}
$$

곱에 들어가는 인수는 도약이 일어난 시각에서만 $1$ 이 아니다. 직관 절의 이산 곱 $\prod(1+r_k)$ 가 이 식의 곱 부분이다.

# 성질

## Itô 공식에 의한 확인

$f(x,y)=e^{x-y/2}$ 에 [Itô 적분](ito-integral.md)의 Itô 공식을 쓰면, $Z=f(X,\langle X\rangle)$ 에 대해 다음이 나온다.

$$
dZ=Z\thinspace dX-\frac12Z\thinspace d\langle X\rangle+\frac12Z\thinspace d\langle X\rangle=Z\thinspace dX
$$

둘째 항은 $y$ 에 대한 미분에서, 셋째 항은 $x$ 에 대한 2 계 미분에서 나온다. 두 항이 지워져서 $\mathcal E(X)$ 가 적분방정식을 만족한다.

## 예

$X_t=\sigma B_t+\mu t$ 이면 다음은 [기하 Brown 운동](geometric-brownian-motion.md)이다.

$$
\mathcal E(X)\_t=\exp\Bigl(\sigma B_t+\bigl(\mu-\tfrac12\sigma^2\bigr)t\Bigr)
$$

$N$ 이 [Poisson 과정](poisson-process.md)이고 $X=aN$ 이면 연속 부분이 없고 도약이 모두 $a$ 이므로 다음이 나온다.

$$
\mathcal E(X)\_t=e^{aN_t}(1+a)^{N_t}e^{-aN_t}=(1+a)^{N_t}
$$

## 곱의 공식

두 semimartingale $X$, $Y$ 의 확률 지수의 곱은 다음과 같다. 이것이 **Yor 공식(Yor's formula)** 이다.

$$
\mathcal E(X)\thinspace\mathcal E(Y)=\mathcal E\bigl(X+Y+\lbrack X,Y\rbrack\bigr)
$$

$\lbrack X,Y\rbrack$ 는 두 과정의 2 차 공변동이다. 보통의 지수함수와 달리 $\mathcal E(X)\mathcal E(Y)$ 는 $\mathcal E(X+Y)$ 가 아니다. 두 독립 Brown 운동에서는 $\lbrack B,W\rbrack=0$ 이라 곱이 $\mathcal E(B+W)$ 이고, $Y=-X$ 이면 $\mathcal E(X)\mathcal E(-X)=\mathcal E(-\lbrack X\rbrack)$ 다.

## 부호와 마팅게일 성질

$\mathcal E(X)$ 가 양수인 것은 모든 도약이 $\Delta X\gt-1$ 인 것과 동치다. $X$ 가 국소 마팅게일이면 $\mathcal E(X)$ 도 국소 마팅게일이다. 연속 국소 마팅게일 $M$ 이 다음 **Novikov 조건(Novikov's condition)** 을 만족하면 $\mathcal E(M)$ 은 $\lbrack0,T\rbrack$ 에서 [마팅게일](martingales.md)이고 기댓값이 $1$ 이다.

$$
\mathbb E\Bigl\lbrack\exp\Bigl(\frac12\langle M\rangle\_T\Bigr)\Bigr\rbrack\lt\infty
$$

조건이 없으면 $\mathcal E(M)$ 은 기댓값이 $1$ 보다 작아지는 국소 마팅게일일 수 있다.

## 확률 로그

양의 연속 semimartingale $Z$ 는 $L_t=\int_0^tZ_s^{-1}\thinspace dZ_s$ 로 둔 $L$ 에 대해 $Z=Z_0\thinspace\mathcal E(L)$ 이다. $L$ 을 $Z$ 의 **확률 로그(stochastic logarithm)** 라 한다. 그래서 양의 연속 국소 마팅게일은 모두 어떤 연속 국소 마팅게일의 확률 지수다.

# 활용

- 측도변환. [Girsanov 정리](girsanov.md)의 밀도 과정이 $\mathcal E(\theta\cdot B)$ 이고, Novikov 조건이 그 밀도로 새 확률측도를 정의할 수 있는 조건이다.
- 금융 모형. [Black–Scholes 방정식](black-scholes-equation.md)의 주가가 수익률 $\sigma B_t+\mu t$ 의 확률 지수이고, 도약이 있는 모형의 주가는 [Lévy 과정](levy-processes.md)의 확률 지수로 적는다.
- 가능도비. 연속 시간 관측에서 두 확률측도의 가능도비 과정이 확률 지수로 적히고, 그 로그가 신호의 적분에서 2 차 변동의 절반을 뺀 꼴이 된다.

[^1]: C. Doléans-Dade, *Quelques applications de la formule de changement de variables pour les semimartingales*, Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 16 (1970), 181–194.

# 연관 문서

## 선수지식

- [Semimartingale](semimartingales.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
