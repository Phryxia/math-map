# Brown 다리

# 개요

**Brown 다리(Brownian bridge)** 는 시작과 끝의 값이 모두 $0$ 으로 묶인 채 무작위로 오르내리는 경로다. $\lbrack 0,1\rbrack$ 에서 균등하게 뽑은 표본 $n$ 개로 점 $t$ 이하인 표본의 비율을 세면, 그 비율과 $t$ 의 차는 $t=0$ 과 $t=1$ 에서 언제나 $0$ 이고 그 사이에서는 무작위로 오르내린다. 표본이 정말 [균등분포](uniform-distribution.md)에서 왔는지 판정하려면 표본이 많을 때 이 차의 최댓값이 얼마나 큰지 알아야 한다. 이 차를 $\sqrt n$ 배 하면 Brown 다리에 다가가므로, 판정에 쓰는 극한분포를 Brown 다리의 최댓값 분포로 계산한다.

# 직관

$\lbrack 0,1\rbrack$ 의 균등분포에서 표본 $n$ 개를 뽑고 경험 분포함수 $F_n(t)$ 를 만든다. $F_n(0)=0$, $F_n(1)=1$ 이므로 차 $F_n(t)-t$ 는 $t=0$ 과 $t=1$ 에서 항상 $0$ 이다. $nF_n(t)$ 는 시행 $n$ 번, 성공확률 $t$ 의 [이항분포](binomial-distribution.md)를 따르므로 $\sqrt n(F_n(t)-t)$ 의 분산은 $t(1-t)$ 이고, 두 시각 $s\le t$ 의 [공분산](covariance.md)은 $s-st$ 다.

[Brown 운동](brownian-motion.md) $B_t$ 의 분산 $t$ 는 $t=1$ 에서 $0$ 이 되지 않는다. 끝점에서 $0$ 이 되도록 $B_t$ 에서 $tB_1$ 을 빼 본다. $B_t$ 와 $B_1$ 의 공분산이 $t$ 이므로 분산은 다음과 같고, 공분산도 $s-st$ 로 경험 분포함수의 것과 같다.

$$
\begin{aligned}
\mathrm{Var}(B_t-tB_1)&=\mathrm{Var}(B_t)-2t\thinspace\mathrm{Cov}(B_t,B_1)+t^2\mathrm{Var}(B_1)\cr
&=t-2t^2+t^2=t(1-t)
\end{aligned}
$$

# 정의

시간 구간 $\lbrack0,1\rbrack$ 위의 표준 Brown 운동 $B_t$ 에 대해

$$
B^0_t=B_t-tB_1\qquad(0\le t\le 1)
$$

을 **Brown 다리** 라 한다. $B^0$ 은 경로가 연속이고 $B^0_0=B^0_1=0$ 이며, 평균 $0$ 과 공분산

$$
\mathbb E\lbrack B^0_sB^0_t\rbrack=\min(s,t)-st
$$

로 분포가 정해지는 [Gauss 과정](gaussian-processes.md)이다. $s\le t$ 이면 곱을 전개하고 Brown 운동의 공분산 $\mathbb E\lbrack B_sB_t\rbrack=s$ 를 넣어 계산한다.

$$
\begin{aligned}
\mathbb E\lbrack B^0_sB^0_t\rbrack&=\mathbb E\lbrack B_sB_t\rbrack-t\thinspace\mathbb E\lbrack B_sB_1\rbrack-s\thinspace\mathbb E\lbrack B_1B_t\rbrack+st\thinspace\mathbb E\lbrack B_1^2\rbrack\cr
&=s-ts-st+st=s-st
\end{aligned}
$$

$t=1/2$ 에서 분산은 $1/4$ 로 가장 크고, $s=1/4$, $t=3/4$ 의 공분산은 $1/4-3/16=1/16$ 이다. 직관 절의 $\sqrt n(F_n(t)-t)$ 와 같은 값이다.

끝값을 $a$, $b$ 로 묶은 판본은 $a+(b-a)t+B^0_t$ 이다. $a=0$, $b=2$ 이면 $t=1/2$ 에서 평균 $1$, 분산 $1/4$ 이다. 구간 $\lbrack 0,T\rbrack$ 의 판본은 시각 $t/T$ 의 값 $B^0$ 에 $\sqrt T$ 를 곱한 것이다. Brown 운동처럼 시간을 $T$ 배 늘리면 공간은 $\sqrt T$ 배 늘어난다.

# 성질

## 조건부 분포로서의 Brown 다리

$B^0$ 과 $B_1$ 은 독립이다. 따라서 $B$ 를 $B_1=0$ 이라는 조건 아래 둔 과정의 분포는 $B^0$ 의 분포다.

$(B^0_{t_1},\dots,B^0_{t_k},B_1)$ 은 결합 [정규분포](normal-distribution.md)를 따르고 $\mathbb E\lbrack B^0_tB_1\rbrack=t-t=0$ 이다. 결합 정규분포에서 공분산이 $0$ 이면 독립이다. $B_t=B^0_t+tB_1$ 이므로 $B_1=x$ 인 조건 아래 $B$ 는 $B^0_t+tx$ 와 분포가 같고, $x=0$ 을 넣는다.

## 시간 변환 표현

$W$ 를 표준 Brown 운동이라 하자. $0\le t\lt 1$ 에서 시각 $t$ 를 $t/(1-t)$ 로 바꿔 $W$ 를 읽고 $1-t$ 를 곱한 과정도 Brown 다리다. 시각 $t/(1-t)$ 는 $t\to1$ 에서 무한대로 가지만, 곱한 $1-t$ 가 $0$ 으로 가며 값을 끌어내린다.

$$
B^0_t=(1-t)\thinspace W(t/(1-t))
$$

$s\le t$ 이면 $s/(1-s)\le t/(1-t)$ 이므로 $W$ 의 공분산이 $s/(1-s)$ 이고, 공분산이 Brown 다리의 것과 같다.

$$
(1-s)(1-t)\cdot\frac{s}{1-s}=s(1-t)=s-st
$$

이 표현에서 $B^0$ 은 다음 [확률미분방정식](stochastic-differential-equations.md)을 처음 값 $X_0=0$ 으로 푼 해와 분포가 같다.[^1]

$$
dX_t=-\frac{X_t}{1-t}\thinspace dt+dW_t
$$

표류 항 $-X_t/(1-t)$ 는 $X_t$ 와 부호가 반대이고 $t\to 1$ 에서 크기가 무한히 커진다. 확률미분방정식의 해로 보면 $B^0$ 은 Markov 과정이다.

## 최댓값의 분포

$a\gt 0$ 에 대해 다음이 성립한다. 최댓값은 구간 $\lbrack0,1\rbrack$ 전체에서 잰다.

$$
\begin{aligned}
\Pr\Bigl\lbrack\max_t B^0_t\gt a\Bigr\rbrack&=e^{-2a^2}\cr
\Pr\Bigl\lbrack\max_t\vert B^0_t\vert\le a\Bigr\rbrack&=1-2\sum_{j=1}^\infty(-1)^{j-1}e^{-2j^2a^2}
\end{aligned}
$$

예를 들어 $a=1$ 이면 다리가 한 번이라도 $1$ 을 넘을 확률이 $e^{-2}\approx0.135$ 다.

Brown 운동의 반사원리(reflection principle)에 따르면 $x\lt a$ 일 때 " $\max B\gt a$ 이고 $B_1\in dx$" 의 [확률밀도](probability-density.md)가 $B_1\in d(2a-x)$ 의 확률밀도와 같다. Brown 다리는 $B_1=0$ 으로 조건을 건 Brown 운동이므로, 첫 식의 확률은 $x=0$ 에서 두 밀도의 비다. $B_1$ 의 밀도는 $e^{-x^2/2}/\sqrt{2\pi}$ 이므로 $x=0$ 과 $x=2a$ 의 밀도 비가 $e^{-(2a)^2/2}=e^{-2a^2}$ 이다. 둘째 식은 $a$ 와 $-a$ 에서의 반사를 번갈아 되풀이하고 포함배제로 더한 것이다.

둘째 식의 오른쪽이 Kolmogorov 분포(Kolmogorov distribution)의 분포함수다.

## Karhunen–Loève 전개

공분산 $\min(s,t)-st$ 를 핵으로 하는 적분작용소의 고유함수는 $\sqrt2\sin(k\pi t)$ 이고 [고윳값](eigenvalues.md)은 $1/(k\pi)^2$ 이다. 독립 표준정규 $Z_1,Z_2,\dots$ 로

$$
B^0_t=\sum_{k=1}^\infty\frac{\sqrt2\sin(k\pi t)}{k\pi}Z_k
$$

이고 급수는 거의 확실하게 $t$ 에 대해 균등수렴한다.[^2] 고유함수는 고윳값의 제곱근을 계수로 붙여 쓰고, 각 고유함수에 독립 표준정규 계수를 곱한 것이다. 첫 항만 보면 $\sqrt2\sin(\pi t)Z_1/\pi$ 로 가운데가 볼록한 반원 모양 하나다.

함수 $\sqrt2\sin(k\pi t)$ 들은 서로 직교하고 제곱 적분이 $1$ 이다. 그래서 제곱을 적분하면 교차항이 사라진다.

$$
\int_0^1(B^0_t)^2\thinspace dt=\sum_k\frac{Z_k^2}{(k\pi)^2}
$$

# 활용

- [Kolmogorov–Smirnov 검정](kolmogorov-smirnov-test.md)의 통계량 $\sqrt n D_n$ 의 극한이 $\max_t\vert B^0_t\vert$ 이고, 최댓값의 분포 절이 기각역의 [분위수](quantiles.md)를 준다. Doob 이 경험 분포함수의 극한을 Brown 다리로 보고 Kolmogorov 의 극한분포를 다시 유도했다.[^3]
- [이차 경험분포함수 통계량](quadratic-edf-statistics.md)의 하나인 Cramér–von Mises 통계량 $n\int_0^1(F_n(t)-t)^2\thinspace dt$ 의 극한이 $\int_0^1(B^0_t)^2\thinspace dt$ 이고, Karhunen–Loève 전개가 그 분포를 정규 제곱의 가중합으로 준다.
- 반직선의 지시함수족에서 [경험 과정](empirical-process.md)의 극한이 Brown 다리이고, [Donsker 불변원리](donsker-invariance-principle.md)의 경험과정 판본이 그 수렴을 준다.
- 두 시각의 값이 정해진 Brown 운동을 그 사이에서 채우는 것이 끝값을 묶은 Brown 다리다. Lévy 의 구성은 구간을 반씩 나누며 가운데 점의 값을 이 조건부 분포에서 뽑는다.

[^1]: Ioannis Karatzas, Steven E. Shreve, *Brownian Motion and Stochastic Calculus*, 2판, Springer, 1991, 5.6.B 절.
[^2]: Galen R. Shorack, Jon A. Wellner, *Empirical Processes with Applications to Statistics*, Wiley, 1986.
[^3]: J. L. Doob, "Heuristic approach to the Kolmogorov–Smirnov theorems", *Annals of Mathematical Statistics* **20** (1949), 393–403.

# 연관 문서

## 선수지식

- [Brown 운동](brownian-motion.md)

## 더 알아보기

- [이차 경험분포함수 통계량](quadratic-edf-statistics.md)
- [KPSS 검정](kpss-test.md)

#probability #statistics #measure_theory
