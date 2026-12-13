# Semimartingale

# 개요

**Semimartingale(semimartingale)** 은 공정한 내기 부분과 경로가 유계변동인 부분의 합으로 쓰이는 확률과정이다. 값이 $B_t^2$ 로 움직이는 자산을 시각 $t$ 에 $H_t$ 주 들고 있으면 이익은 $\int_0^T H_t\thinspace d(B_t^2)$ 인데, [Itô 적분](ito-integral.md)은 [Brown 운동](brownian-motion.md) $B$ 에 대한 적분만 정의한다. $B_t^2$ 를 공정한 내기 부분 $2\int_0^t B_s\thinspace dB_s$ 와 매끄럽게 늘어나는 부분 $t$ 로 나누면, 앞쪽은 Itô 적분으로, 뒤쪽은 경로마다 보통의 적분으로 계산되어 이익이 정해진다.

# 직관

자산 가격 $X_t=B_t^2$ 에 대해 $\int_0^T H_t\thinspace dX_t$ 를 계산하려 한다. Itô 공식으로 $B_t^2$ 를 다음과 같이 쓴다.

$$
B_t^2=2\int_0^t B_s\thinspace dB_s+t
$$

그러면 $dX_t=2B_t\thinspace dB_t+dt$ 이고 적분은 다음 두 항의 합이다.

$$
\begin{aligned}
\int_0^T H_t\thinspace dX_t
&=2\int_0^T H_tB_t\thinspace dB_t\cr
&\quad+\int_0^T H_t\thinspace dt
\end{aligned}
$$

첫 항은 Itô 적분이고, 둘째 항은 경로마다 계산하는 보통의 적분이다. 둘째 항이 경로마다 계산되는 것은 $t$ 가 증가함수이기 때문이고, 조각마다 늘어난 양의 절댓값을 더한 값이 유한한 경로이면 같은 계산이 된다.

가격이 $\lvert B_t\rvert$ 이면 $x\mapsto\lvert x\rvert$ 가 $0$ 에서 미분되지 않아 Itô 공식을 쓸 수 없다. [국소 시간](local-time.md)의 Tanaka 공식이 $\lvert B_t\rvert$ 를 확률적분과 $0$ 에서만 늘어나는 증가과정 $L_t^0$ 의 합으로 쓰므로 같은 계산이 된다. 이렇게 공정한 내기 부분과 유계변동 부분으로 나뉘는 과정이 확률적분을 할 수 있는 가격이다.

# 정의

## 유계변동 과정

과정 $(A_t)$ 가 여과에 적합하고, 경로가 우연속이며 각 시각에서 왼쪽 극한을 갖고(càdlàg), 모든 $t$ 에서 다음 값이 유한하면 **유계변동 과정(finite variation process)** 이라 한다.

$$
V_t(A)=\sup\sum_i\lvert A_{t_{i+1}}-A_{t_i}\rvert
$$

상한은 $\lbrack 0,t\rbrack$ 의 모든 분할에 대해 취한다. 경로 하나하나가 [유계변동 함수](bounded-variation.md)라는 뜻이다. 직관 절의 $A_t=t$ 는 $V_t(A)=t$ 인 유계변동 과정이고, [Doob–Meyer 분해](doob-meyer-decomposition.md)의 보정항처럼 증가하는 과정은 모두 그렇다.

## 국소 martingale

정지시간열 $\tau_1\le\tau_2\le\cdots$ 이 확률 $1$ 로 $\infty$ 로 가고 각 $n$ 에서 멈춘 과정 $M_{t\wedge\tau_n}$ 이 [martingale](martingales.md) 이면 $(M_t)$ 를 **국소 martingale(local martingale)** 이라 한다. $\int_0^T H_s^2\thinspace ds$ 가 확률 $1$ 로 유한하기만 한 적합 과정 $H$ 의 Itô 적분 $\int_0^t H_s\thinspace dB_s$ 는 국소 martingale 이다. 이때 $\tau_n$ 은 $\int_0^t H_s^2\thinspace ds$ 가 처음 $n$ 에 닿는 시각이고, 멈춘 과정에서는 Itô 등거리의 조건이 성립한다.

## Semimartingale

càdlàg 적합 과정 $(X_t)$ 가 다음 꼴로 쓰이면 semimartingale 이다.

$$
X_t=X_0+M_t+A_t
$$

여기서 $M$ 은 $M_0=0$ 인 càdlàg 국소 martingale 이고, $A$ 는 $A_0=0$ 인 유계변동 과정이다. 직관 절의 $X_t=B_t^2$ 는 $M_t=2\int_0^tB_s\thinspace dB_s$, $A_t=t$ 로 나뉜다. 경로가 연속인 semimartingale 은 $M$ 과 $A$ 를 연속으로 잡을 수 있고 이를 **연속 semimartingale(continuous semimartingale)** 이라 한다.

## Semimartingale 에 대한 적분

$H$ 가 예측 가능하고 국소적으로 유계이면 적분을 다음과 같이 정의한다.

$$
\int_0^t H_s\thinspace dX_s=\int_0^t H_s\thinspace dM_s+\int_0^t H_s\thinspace dA_s
$$

첫 항은 국소 martingale 에 대한 확률적분이고, 둘째 항은 경로마다 계산하는 Lebesgue–Stieltjes 적분이다. 직관 절의 계산이 이 정의다.

# 성질

## 연속 분해의 유일성

경로가 연속이고 유계변동인 국소 martingale $M$ 이 $M_0=0$ 이면 확률 $1$ 로 $M\equiv 0$ 이다. 그래서 연속 semimartingale 의 분해는 연속인 $M$ 과 $A$ 로 하나만 있다.

증명의 요지. $\lvert M\rvert$ 나 $V(M)$ 이 처음 $n$ 에 닿는 시각에서 멈추면 $M$ 은 유계인 martingale 이고 변동도 $n$ 이하다. $\lbrack 0,t\rbrack$ 의 분할에서 $i$ 번째 증분을 $\Delta_i=M_{t_{i+1}}-M_{t_i}$ 라 하자. martingale 의 증분은 서로 직교하므로 $M_t^2$ 의 기댓값은 증분 제곱의 합의 기댓값이다.

$$
\begin{aligned}
\mathbb E\lbrack M_t^2\rbrack
&=\mathbb E\Big\lbrack\sum_i\Delta_i^2\Big\rbrack\cr
&\le\mathbb E\Big\lbrack\max_i\lvert\Delta_i\rvert\sum_i\lvert\Delta_i\rvert\Big\rbrack\cr
&\le\mathbb E\Big\lbrack n\max_i\lvert\Delta_i\rvert\Big\rbrack
\end{aligned}
$$

둘째 줄은 제곱 하나를 최댓값과 절댓값의 곱으로 누른 것이고, 셋째 줄은 절댓값의 합이 변동 $n$ 이하인 것을 쓴 것이다. 경로가 연속이므로 분할을 잘게 하면 가장 큰 증분이 $0$ 으로 가고, 우변이 $0$ 으로 간다. 도약이 있으면 유일성이 깨진다. [Poisson 과정](poisson-process.md) $N_t$ 는 $0+N_t$ 로도, $(N_t-\lambda t)+\lambda t$ 로도 나뉜다. $A$ 를 예측 가능한 과정으로 제한하면 Doob–Meyer 분해의 유일성 논증으로 분해가 하나가 되고, 이런 분해를 갖는 과정을 [특수 semimartingale](special-semimartingales.md)(special semimartingale)이라 한다.

## 2차 변동

연속 semimartingale $X=X_0+M+A$ 에서 분할을 잘게 할 때 다음이 확률수렴한다.

$$
\sum_i(X_{t_{i+1}}-X_{t_i})^2\to\langle M\rangle_t
$$

$X$ 의 증분은 $M$ 의 증분과 $A$ 의 증분 $\Delta A_i$ 의 합이므로, 제곱을 펼치면 $M$ 만의 항, $A$ 만의 항, 교차항이 생긴다. $A$ 만의 항은 앞 절과 같은 부등식으로 $0$ 으로 간다.

$$
\sum_i(\Delta A_i)^2\le V_t(A)\max_i\lvert\Delta A_i\rvert
$$

교차항도 $M$ 의 증분 최댓값과 $A$ 의 변동의 곱으로 눌러 $0$ 으로 간다. 유계변동 부분은 2차 변동에 기여하지 않는다. 이 극한을 $\langle X\rangle_t$ 로 쓴다. $X_t=B_t^2$ 이면 국소 martingale 부분이 $2\int_0^tB_s\thinspace dB_s$ 이고, 피적분함수 $2B_s$ 의 제곱을 시간으로 적분한 $\int_0^t 4B_s^2\thinspace ds$ 가 2차 변동이다.

## Itô 공식

$X$ 가 연속 semimartingale 이고 $f$ 가 두 번 연속미분가능하면 다음이 성립한다[^1].

$$
\begin{aligned}
f(X_t)={}&f(X_0)+\int_0^t f^\prime(X_s)\thinspace dX_s\cr
&+\frac12\int_0^t f^{\prime\prime}(X_s)\thinspace d\langle X\rangle_s
\end{aligned}
$$

우변의 첫 적분은 국소 martingale 과 유계변동 과정의 합이고 둘째 적분은 유계변동이므로, $f(X)$ 도 semimartingale 이다. $f$ 가 볼록함수이면 $f$ 가 미분되지 않는 점에서 국소 시간 항이 붙는 Itô–Tanaka 공식이 성립하고, $f(X)$ 는 여전히 semimartingale 이다. 직관 절의 $\lvert B_t\rvert$ 가 이 경우다.

## 도약이 있는 Itô 공식

경로가 도약하는 semimartingale 에서는 시각 $s$ 의 도약을 $\Delta X_s=X_s-X_{s-}$ 로 쓰고, 2차 변동을 연속 부분 $X^c$ 의 몫과 도약 제곱의 합으로 둔다.

$$
\lbrack X\rbrack_t=\langle X^c\rangle_t+\sum_{0\lt s\le t}(\Delta X_s)^2
$$

$f$ 가 두 번 연속미분가능하면 다음이 성립한다[^5].

$$
\begin{aligned}
f(X_t)={}&f(X_0)+\int_0^t f^\prime(X_{s-})\thinspace dX_s\cr
&+\frac12\int_0^t f^{\prime\prime}(X_{s-})\thinspace d\langle X^c\rangle_s\cr
&+\sum_{0\lt s\le t}\bigl(f(X_s)-f(X_{s-})-f^\prime(X_{s-})\Delta X_s\bigr)
\end{aligned}
$$

적분의 피적분함수는 도약 직전 값 $X_{s-}$ 를 쓴다. 마지막 합은 도약 하나에서 $f$ 가 실제로 바뀐 양과 일차 근사의 차를 더한 것이다.

예. 도약이 모두 $1$ 인 Poisson 과정 $N$ 과 $f(x)=x^2$ 에서 연속 부분은 $0$ 이고, $N_{s-}=k$ 에서 도약하면 합의 항은 $(k+1)^2-k^2-2k=1$ 이다. 그래서 다음이 나온다.

$$
N_t^2=2\int_0^t N_{s-}\thinspace dN_s+N_t
$$

$\int_0^t N_{s-}\thinspace dN_s$ 는 도약마다 직전 값 $0,1,\dots,N_t-1$ 을 더한 $N_t(N_t-1)/2$ 이므로 양변이 같다.

## Semimartingale 이 아닌 과정

평균이 $0$ 이고 공분산이 다음과 같은 [Gauss 과정](gaussian-processes.md) $X$ 를 Hurst 지수(Hurst index) $H\in(0,1)$ 의 분수 Brown 운동(fractional Brownian motion)이라 한다. [자기유사 과정](self-similar-processes.md)의 대표적인 예다.

$$
\mathbb E\lbrack X_tX_s\rbrack=\frac12\big(t^{2H}+s^{2H}-\lvert t-s\rvert^{2H}\big)
$$

$H=1/2$ 이면 공분산이 $\min(t,s)$ 가 되어 Brown 운동이다. $\lbrack 0,1\rbrack$ 을 $n$ 등분하면 공분산 식에 $t-s=1/n$ 을 넣어 증분 하나의 분산이 $n^{-2H}$ 이고, 증분이 $n$ 개이므로 증분 제곱의 합의 평균은 $n\cdot n^{-2H}=n^{1-2H}$ 이다. $H\lt 1/2$ 이면 이 합이 발산해 2차 변동이 유한하지 않다. 예를 들어 $H=1/4$, $n=100$ 이면 평균이 $10$ 이고, $n$ 을 네 배로 늘리면 두 배가 된다.

$H\gt 1/2$ 이면 이 합이 $0$ 으로 가서, semimartingale 이라면 연속 분해의 유일성에서 $M=0$ 이고 $X$ 가 유계변동이어야 한다. 증분의 절댓값의 합은 평균이 $n^{1-H}$ 꼴로 발산하므로 이것도 성립하지 않는다. 그래서 $H\ne 1/2$ 인 분수 Brown 운동은 semimartingale 이 아니다[^2].

## Bichteler–Dellacherie 정리

càdlàg 적합 과정 $X$ 에 대해 다음 둘이 동치다[^3].

- $X$ 는 semimartingale 이다.
- 유계인 단순 예측 가능 과정 $H^{(n)}$ 이 균등하게 $0$ 으로 가면 아래의 이익이 확률수렴으로 $0$ 으로 간다.

단순 과정은 시각 $t_i$ 마다 보유량을 정하고 다음 시각까지 그대로 두는 전략이다. 시각 $t_i$ 의 보유량을 $H^{(n)}(t_i)$ 로 쓰면 그 이익은 다음과 같다.

$$
\sum_iH^{(n)}(t_i)\thinspace(X_{t_{i+1}}-X_{t_i})
$$

둘째 조건은 직관 절의 이익을 단순 과정에서 정의한 사상이 연속이라는 뜻이다. 이익의 극한을 취해 확률적분을 정의할 수 있는 과정이 정확히 semimartingale 이다. 앞 절의 분수 Brown 운동은 둘째 조건을 만족하지 않는다.

## 측도변환

$Q$ 가 $P$ 와 동치인 확률측도이면 $P$ 아래의 semimartingale 은 $Q$ 아래에서도 semimartingale 이다[^3]. 분해는 바뀐다. [Girsanov 정리](girsanov.md)에서 $P$ 아래의 Brown 운동 $B$ 는 $Q$ 아래에서 Brown 운동과 표류항의 합으로 나뉜다.

# 활용

- [자산 가격 결정의 기본 정리](fundamental-theorem-of-asset-pricing.md). Delbaen 과 Schachermayer 는 국소적으로 유계인 가격 과정이 단순 거래 전략에 대해 no free lunch with vanishing risk 조건을 만족하면 semimartingale 임을 증명했다[^4]. Rogers 는 분수 Brown 운동으로 가격을 모형화하면 차익 거래가 생기는 것을 보였다[^2].
- [확률미분방정식](stochastic-differential-equations.md). 해는 연속 semimartingale 이고, 계수에 해를 넣은 함수는 Itô 공식으로 다시 semimartingale 로 나뉜다.
- [국소 시간](local-time.md). 연속 semimartingale $X$ 의 점 $a$ 에서의 국소 시간은 Tanaka 공식에서 $\lvert X_t-a\rvert$ 의 변화 가운데 확률적분 $\int_0^t\mathrm{sgn}(X_s-a)\thinspace dX_s$ 로 설명되지 않는 나머지로 정의되고, 점유 시간 공식의 시간 척도는 $\langle X\rangle$ 이다.
- [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md)은 semimartingale 의 국소 martingale 부분의 최대함수를 2차 변동으로 막는다.

[^1]: D. Revuz, M. Yor, Continuous Martingales and Brownian Motion, 3rd ed., Springer (1999), Chapter IV.
[^2]: L. C. G. Rogers, Arbitrage with fractional Brownian motion, Mathematical Finance 7 (1997), 95–105.
[^3]: P. E. Protter, Stochastic Integration and Differential Equations, 2nd ed., Springer (2004), Chapter III.
[^4]: F. Delbaen, W. Schachermayer, A general version of the fundamental theorem of asset pricing, Mathematische Annalen 300 (1994), 463–520.
[^5]: P. E. Protter, Stochastic Integration and Differential Equations, 2nd ed., Springer (2004), Chapter II.

# 연관 문서

## 선수지식

- [Itô 적분](ito-integral.md)
- [Doob–Meyer 분해](doob-meyer-decomposition.md)

## 더 알아보기

- [특수 semimartingale](special-semimartingales.md)
- [확률 지수](stochastic-exponential.md)

#probability #analysis #measure_theory
