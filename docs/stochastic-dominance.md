# 확률 지배

# 개요

**확률 지배(stochastic dominance)** 는 두 확률변수를, 어떤 효용함수를 쓰는 사람이든 한쪽을 다른 쪽보다 좋아한다는 뜻에서 비교하는 순서다. 수익이 $1$ 또는 $3$ 인 투자와 $0$ 또는 $4$ 인 투자는 평균이 같지만, 위험을 싫어하는 사람이면 누구나 앞의 것을 고른다. 확률 지배는 효용함수를 모르는 채 이런 비교를 분포함수의 부등식 하나로 판정한다.

# 직관

투자 A 는 수익이 $1$ 또는 $3$ 이고, 투자 B 는 $0$ 또는 $4$ 이며, 각각 확률 $1/2$ 이다. 둘 다 평균이 $2$ 다.

B 는 A 에 잡음을 더해 얻을 수 있다. A 가 $1$ 이면 확률 $3/4$ 로 $0$, $1/4$ 로 $4$ 로 옮기고, A 가 $3$ 이면 확률 $1/4$ 로 $0$, $3/4$ 로 $4$ 로 옮긴다. 옮긴 값의 평균은 각각 $1$ 과 $3$ 으로 원래 값과 같고, 옮긴 결과는 $0$ 과 $4$ 가 반씩이다. 그래서 B 는 A 에 평균이 $0$ 인 잡음을 더한 것이다.

효용함수 $u$ 가 오목이면, A 의 각 값에서 잡음을 더하면 [Jensen 부등식](jensen-inequality.md)에 의해 $u$ 의 기댓값이 줄어든다. 그래서 위험을 싫어하는 사람은 누구나 A 를 B 보다 좋아한다.

이것을 분포함수로 확인한다. A 의 분포함수 $F_A$ 는 $\lbrack1,3)$ 에서 $1/2$, $3$ 이상에서 $1$ 이다. B 의 분포함수 $F_B$ 는 $\lbrack0,4)$ 에서 $1/2$, $4$ 이상에서 $1$ 이다. $t$ 까지 두 분포함수를 적분한 값의 차를 $G(t)$ 라 하면 구간마다 다음과 같다.

$$
G(t)=\int_{-\infty}^t\bigl(F_B(s)-F_A(s)\bigr)\thinspace ds=
\begin{cases}
t/2&0\le t\le1\cr
1/2&1\le t\le3\cr
(4-t)/2&3\le t\le4
\end{cases}
$$

$\lbrack0,1\rbrack$ 에서는 B 만 확률을 쌓아 차가 늘고, $\lbrack1,3\rbrack$ 에서는 두 분포함수가 같아 차가 그대로이고, $\lbrack3,4\rbrack$ 에서는 A 가 더 쌓아 차가 줄어 $t=4$ 에서 $0$ 이 된다. 이 차가 어디서도 음이 아닌 것이 위의 비교와 동치라는 것이 이 문서의 정리다.

# 정의

## 1차 확률 지배

실수값 확률변수 $X,Y$ 의 분포함수를 $F_X,F_Y$ 라 하자. 모든 $t$ 에서 $F_X(t)\le F_Y(t)$ 이면 $X$ 가 $Y$ 를 **1차 확률 지배(first-order stochastic dominance)** 한다고 하고 $X\succeq_1 Y$ 로 쓴다. 어느 문턱 $t$ 를 잡아도 $X$ 가 $t$ 를 넘을 확률이 $Y$ 가 넘을 확률 이상이라는 뜻이다.

수익이 각각 확률 $1/2$ 로 $2$ 또는 $3$ 인 투자 C 는 투자 A 를 1차 확률 지배한다. $F_C$ 는 $\lbrack1,2)$ 에서 $0$ 이라 $F_A=1/2$ 보다 작고, 그 밖에서는 $F_A$ 와 같다.

## 2차 확률 지배

기댓값이 유한한 $X,Y$ 가 모든 $t$ 에서 다음을 만족하면 $X$ 가 $Y$ 를 **2차 확률 지배(second-order stochastic dominance)** 한다고 하고 $X\succeq_2 Y$ 로 쓴다.

$$
\int_{-\infty}^t F_X(s)\thinspace ds\le\int_{-\infty}^t F_Y(s)\thinspace ds
$$

직관 절에서 $A\succeq_2 B$ 다.

## 볼록 순서

$E\lbrack X\rbrack=E\lbrack Y\rbrack$ 이고 $X\succeq_2 Y$ 이면 $Y$ 가 $X$ 보다 **볼록 순서(convex order)** 에서 크다고 하고 $X\le_{\mathrm{cx}}Y$ 로 쓴다. $Y$ 가 $X$ 보다 위험하다고도 한다.

# 성질

## 1차 확률 지배와 증가함수

정리. 다음은 동치다.

1. $X\succeq_1 Y$ 다.
2. 기댓값이 있는 모든 증가함수 $u$ 에 대해 $E\lbrack u(X)\rbrack\ge E\lbrack u(Y)\rbrack$ 다.
3. 같은 확률공간 위에 $X'\ge Y'$ 가 항상 성립하고 분포가 각각 $X,Y$ 와 같은 $X',Y'$ 이 있다.

3 은 [결합](coupling.md)의 Strassen 정리이고, 분위수 결합으로 얻어진다. 3 에서 2 는 $u(X')\ge u(Y')$ 의 기댓값이고, 2 에서 1 은 $u$ 를 $t$ 를 넘는지의 지시함수로 잡은 것이다.

## 2차 확률 지배와 오목함수

정리(Hadar–Russell, Hanoch–Levy)[^1][^2]. 기댓값이 유한한 $X,Y$ 에 대해 $X\succeq_2 Y$ 인 것과, 증가하는 모든 오목함수 $u$ 에 대해 $E\lbrack u(X)\rbrack\ge E\lbrack u(Y)\rbrack$ 인 것은 동치다.

증명의 요지. 증가하는 오목함수는 $u_t(x)=\min(x,t)$ 꼴과 증가하는 일차함수의 양의 결합으로 근사된다. $\min(x,t)=t-(t-x)^+$ 이고, $(t-x)^+$ 의 기댓값은 분포함수의 적분이다.

$$
\begin{aligned}
E\lbrack(t-X)^+\rbrack
&=\int_{-\infty}^tP(X\le s)\thinspace ds\cr
&=\int_{-\infty}^tF_X(s)\thinspace ds
\end{aligned}
$$

첫 줄은 $(t-x)^+=\int_{-\infty}^t\mathbf 1\lbrace x\le s\rbrace\thinspace ds$ 에 기댓값을 취하고 적분 순서를 바꾼 것이다. 그래서 $E\lbrack\min(X,t)\rbrack=t-\int_{-\infty}^tF_X(s)\thinspace ds$ 이고, 정의의 부등식이 곧 $u_t$ 에 대한 부등식이다.

## Rothschild–Stiglitz 정리

정리(Rothschild–Stiglitz)[^3]. 기댓값이 같은 $X,Y$ 에 대해 다음은 동치다.

1. $X\le_{\mathrm{cx}}Y$ 다.
2. 모든 오목함수 $u$ 에 대해 $E\lbrack u(X)\rbrack\ge E\lbrack u(Y)\rbrack$ 다.
3. 같은 확률공간 위에 $X$ 와 분포가 같은 $X'$ 과 $E\lbrack Z\mid X'\rbrack=0$ 인 $Z$ 가 있어, $X'+Z$ 의 분포가 $Y$ 와 같다.

3 의 $Z$ 를 **평균 보존 확산(mean-preserving spread)** 이라 한다. 직관 절에서 A 에서 B 로 옮긴 잡음이 그것이다. 3 에서 2 는 조건부 [Jensen 부등식](jensen-inequality.md)이고, 2 에서 3 은 Strassen 이 [Martingale](martingales.md) 결합으로 보였다[^4].

## 분산과의 관계

$X\le_{\mathrm{cx}}Y$ 이면 $u(x)=-x^2$ 을 넣어 $\mathrm{Var}(X)\le\mathrm{Var}(Y)$ 다. 반대는 성립하지 않는다. 분산이 크다고 위험을 싫어하는 모든 사람이 꺼리는 것은 아니다.

# 활용

- 자산 선택. [기대효용](expected-utility.md)을 따르는 투자자가 효용함수를 모르는 채 고를 수 있는 포트폴리오의 범위를 2차 확률 지배로 줄인다.
- 보험과 계약. 위험 회피 계수가 다른 사람들이 모두 같은 보험을 선호하는지를 볼록 순서로 판정한다.
- 불평등 측정. 소득 분포의 Lorenz 곡선 비교는 같은 평균의 소득 분포 사이의 볼록 순서와 같다.
- 확률 과정의 비교. Martingale 의 시각별 분포는 볼록 순서로 증가한다. 그래서 옵션 가격에서 만기가 다른 콜옵션 가격들이 martingale 모형과 맞는지를 이 순서로 판정한다. 맞는 모형들 전체에 걸쳐 다른 옵션의 가격 범위를 구하는 문제가 [Martingale 최적 수송](martingale-optimal-transport.md)이다.

[^1]: J. Hadar, W. R. Russell, "Rules for ordering uncertain prospects", American Economic Review 59 (1969), 25–34
[^2]: G. Hanoch, H. Levy, "The efficiency analysis of choices involving risk", The Review of Economic Studies 36 (1969), 335–346, https://doi.org/10.2307/2296431
[^3]: M. Rothschild, J. E. Stiglitz, "Increasing risk: I. A definition", Journal of Economic Theory 2 (1970), 225–243, https://doi.org/10.1016/0022-0531(70)90038-4
[^4]: V. Strassen, "The existence of probability measures with given marginals", The Annals of Mathematical Statistics 36 (1965), 423–439, https://doi.org/10.1214/aoms/1177700153

# 연관 문서

## 선수지식

- [기대효용](expected-utility.md)
- [결합](coupling.md)

## 더 알아보기

- [Martingale 최적 수송](martingale-optimal-transport.md)

#probability #optimization #statistics
