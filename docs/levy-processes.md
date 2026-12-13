# Lévy 과정

# 개요

**Lévy 과정(Lévy process)** 은 시간 구간마다 생기는 변화가 서로 독립이고, 그 분포가 구간의 길이에만 달린 연속 시간 확률과정이다. 보험회사의 잔고는 보험료가 꾸준히 들어오면서 작은 변동이 섞이고, 가끔 사고가 나면 보험금만큼 한 번에 떨어진다. Lévy 과정은 이런 움직임을 일정한 흐름, [Brown 운동](brownian-motion.md)의 연속 변동, 크기가 무작위인 도약의 세 부분으로 나누어 적고, 과정 전체를 이 세 부분을 정하는 값들로 기술한다.

# 직관

잔고의 변화 $X_t$ 를 세 부분의 합으로 놓는다. 첫째는 시간당 $b$ 씩 들어오는 보험료 $bt$ 다. 둘째는 Brown 운동 $B_t$ 에 세기 $\sigma$ 를 곱한 작은 변동 $\sigma B_t$ 다. 셋째는 시간당 평균 $\lambda$ 번 일어나는 사고마다 크기 $Y_i$ 만큼 떨어지는 부분이다. 사고 횟수 $N_t$ 는 [Poisson 과정](poisson-process.md)이고 $Y_i$ 는 서로 독립이며 분포가 같다.

$$
X_t=bt+\sigma B_t-\sum_{i=1}^{N_t}Y_i
$$

세 부분이 독립이므로 [특성함수](characteristic-functions.md) $E\lbrack e^{iuX_t}\rbrack$ 는 각 부분의 특성함수의 곱이다. 흐름은 확률이 없으니 $e^{iubt}$ 이다. $\sigma B_t$ 는 평균 $0$, 분산 $\sigma^2t$ 인 정규분포이므로 $e^{-t\sigma^2u^2/2}$ 를 준다.

도약 부분은 사고 횟수가 $k$ 인 경우로 나누어 더한다. $Y_1$ 의 특성함수를 $\phi$ 라 하면 $k$ 개의 $-Y_i$ 를 더한 값의 특성함수는 $\phi(-u)^k$ 이고, $N_t=k$ 일 확률은 $e^{-\lambda t}(\lambda t)^k/k!$ 이다.

$$
\begin{aligned}
E\Bigl\lbrack e^{-iu\sum_{i=1}^{N_t}Y_i}\Bigr\rbrack
&=\sum_{k=0}^\infty e^{-\lambda t}\frac{(\lambda t)^k}{k!}\phi(-u)^k\cr
&=e^{-\lambda t}e^{\lambda t\phi(-u)}\cr
&=e^{\lambda t(\phi(-u)-1)}
\end{aligned}
$$

둘째 줄은 지수함수의 급수 $\sum_k x^k/k!=e^x$ 에 $x=\lambda t\phi(-u)$ 를 넣은 것이다.

세 값 모두 $e^{t\psi(u)}$ 꼴이고 지수의 $\psi$ 가 $t$ 에 달리지 않는다. 그래서 과정 전체가 함수 $\psi$ 하나로 정해진다.

$$
\psi(u)=iub-\frac{\sigma^2u^2}2+\lambda\big(\phi(-u)-1\big)
$$

예를 들어 $b=\sigma=0$ 이고 사고 크기가 늘 $Y_i=-1$ 이면 $\phi(-u)=e^{iu}$ 이고, $\psi(u)=\lambda(e^{iu}-1)$ 은 Poisson 과정의 특성함수 지수다.

# 정의

## Lévy 과정

실수값 확률과정 $X_t$, $t\ge0$ 이 다음을 만족하면 Lévy 과정이라 한다.

1. $X_0=0$ 이다.
2. $0\le t_0\lt t_1\lt\dots\lt t_n$ 이면 증분 $X_{t_1}-X_{t_0},\dots,X_{t_n}-X_{t_{n-1}}$ 이 서로 독립이다.
3. $X_{t+s}-X_s$ 의 분포가 $s$ 에 달리지 않는다.
4. 모든 $\varepsilon\gt0$ 에서 $t\to0$ 이면 $P(\lvert X_t\rvert\gt\varepsilon)\to0$ 이다.

조건 2 는 겹치지 않는 구간의 변화가 서로 영향을 주지 않는다는 뜻이고, 조건 3 은 변화의 분포가 언제 시작했는지가 아니라 얼마나 길었는지에만 달린다는 뜻이다. 조건 4 는 아주 짧은 시간에 큰 변화가 생길 확률이 사라진다는 뜻이다. Brown 운동, Poisson 과정, 직관 절의 잔고가 Lévy 과정이다.

## Lévy 측도

$\mathbb R\setminus\lbrace 0\rbrace$ 위의 측도 $\nu$ 가 다음을 만족하면 **Lévy 측도(Lévy measure)** 라 한다.

$$
\int\min(1,x^2)\thinspace\nu(dx)\lt\infty
$$

$\nu(A)$ 는 크기가 $A$ 에 드는 도약이 단위 시간에 일어나는 평균 횟수다. 조건은 크기가 $1$ 이상인 도약은 단위 시간에 유한 번만 일어나고, 작은 도약은 무한히 많아도 크기의 제곱의 합이 유한하다는 뜻이다. 직관 절에서 $\nu$ 는 $-Y_1$ 의 분포에 $\lambda$ 를 곱한 측도다.

# 성질

## Lévy–Khintchine 공식

정리. Lévy 과정에는 실수 $b$, $\sigma\ge0$, Lévy 측도 $\nu$ 가 유일하게 있어 $E\lbrack e^{iuX_t}\rbrack=e^{t\psi(u)}$ 이고, $\psi$ 는 다음과 같다. 거꾸로 이런 세 값마다 Lévy 과정이 있다. 이것을 Lévy–Khintchine 공식(Lévy–Khintchine formula)이라 한다[^1].

$$
\begin{aligned}
\psi(u)={}&iub-\frac{\sigma^2u^2}2\cr
&+\int\big(e^{iux}-1-iux\thinspace\mathbf 1_{\lvert x\rvert\lt1}\big)\thinspace\nu(dx)
\end{aligned}
$$

적분 안의 $-iux\thinspace\mathbf 1_{\lvert x\rvert\lt1}$ 은 작은 도약이 무한히 많을 때 적분이 수렴하게 하는 보정이다. 작은 $x$ 에서 $e^{iux}-1$ 은 $iux$ 정도로 작아질 뿐이라 $\nu$ 가 원점 근처에서 크면 적분이 발산할 수 있다. 보정을 빼면 남는 것은 $-u^2x^2/2$ 정도이고, Lévy 측도의 조건이 그 적분을 유한하게 한다.

$\nu$ 가 유한 측도이면 보정 항의 적분이 유한하므로 그 값을 $b$ 에 흡수할 수 있다. 그러면 적분은 $\int(e^{iux}-1)\thinspace\nu(dx)$ 가 되고, $\nu$ 를 $\lambda$ 곱하기 $-Y_1$ 의 분포로 놓으면 직관 절의 $\lambda(\phi(-u)-1)$ 과 같다.

## Lévy–Itô 분해

정리. 모든 Lévy 과정은 다음 네 부분의 독립인 합이다. 이것을 Lévy–Itô 분해(Lévy–Itô decomposition)라 한다[^1].

- 일정한 흐름.
- Brown 운동.
- 크기가 $1$ 이상인 도약을 모은 [복합 Poisson 과정](compound-poisson-process.md).
- 크기가 $1$ 미만인 도약을 평균만큼 보정해 더한 마팅게일.

크기가 $1$ 미만인 도약은 $\nu$ 가 원점 근처에서 무한하면 유한 시간에 무한히 많이 일어날 수 있다. 그대로 더하면 발산할 수 있으므로 평균을 빼고 더하고, Lévy 측도의 조건이 그 합을 수렴하게 한다.

일정한 흐름과 복합 Poisson 과정은 경로가 유계변동이고 Brown 운동과 보정한 작은 도약의 합은 martingale 이므로, 모든 Lévy 과정은 [semimartingale](semimartingales.md) 이다.

## 생성원

Lévy 과정은 [Feller 과정](feller-processes.md)이고, 매끄럽고 콤팩트 지지인 $f$ 에서 생성원은 다음과 같다[^1].

$$
\begin{aligned}
Af(x)={}&bf'(x)+\frac{\sigma^2}2f''(x)\cr
&+\int\big(f(x+y)-f(x)-yf'(x)\thinspace\mathbf 1_{\lvert y\rvert\lt1}\big)\thinspace\nu(dy)
\end{aligned}
$$

세 항이 Lévy–Khintchine 공식의 세 부분과 짝을 이룬다. 흐름은 1 계 도함수, Brown 운동은 2 계 도함수를 주고, 도약은 $x$ 에서 $x+y$ 로 건너뛸 때의 값 차이를 $\nu$ 로 평균한다. 특성함수 공식은 $f(x)=e^{iux}$ 를 넣었을 때 $Af=\psi(u)f$ 가 되는 것과 같다.

Poisson 과정은 $b=\sigma=0$, $\nu=\lambda\delta_1$ 이다. 도약 크기 $1$ 은 $\lvert y\rvert\lt1$ 에 들지 않아 보정 항이 없으므로 $Af(x)=\lambda\big(f(x+1)-f(x)\big)$ 이고, Feller 과정 문서의 생성원과 같다.

## 무한 분해 가능 분포

시간 $\lbrack0,1\rbrack$ 을 $n$ 등분하면 $X_1$ 은 각 조각의 증분의 합이다.

$$
X_1=\sum_{k=1}^n\big(X_{k/n}-X_{(k-1)/n}\big)
$$

조건 2 와 3 에 따라 이 $n$ 개의 증분은 독립이고 분포가 같다. 그래서 $X_1$ 의 분포는 모든 $n$ 에서 독립이고 분포가 같은 $n$ 개의 합으로 쪼갤 수 있다. 이런 분포를 무한 분해 가능 분포(infinitely divisible distribution)라 하고, 무한 분해 가능 분포마다 $X_1$ 이 그 분포인 Lévy 과정이 하나 있다[^1]. 정규분포와 Poisson 분포가 그 예이고, 값이 유한 개뿐인 분포는 상수가 아니면 무한 분해 가능하지 않다.

# 활용

- 보험 수학의 파산 확률. 직관 절의 잔고가 언젠가 $0$ 아래로 내려갈 확률을 [Cramér–Lundberg 모형](cramer-lundberg-model.md)으로 계산한다.
- [안정 분포](stable-distributions.md). $b=\sigma=0$ 이고 $\nu(dx)=c\lvert x\rvert^{-1-\alpha}dx$, $0\lt\alpha\lt2$ 인 대칭 과정은 $X_t$ 와 $t^{1/\alpha}X_1$ 의 분포가 같다. 분산이 무한한 극한정리의 극한이 이 분포다.
- 금융 모형. [기하 Brown 운동](geometric-brownian-motion.md)의 Brown 운동 자리에 도약이 있는 Lévy 과정을 넣어 가격의 급락을 반영한다.

[^1]: K. Sato, *Lévy Processes and Infinitely Divisible Distributions*, Cambridge University Press, 1999, 2 장과 4 장.

# 연관 문서

## 선수지식

- [Feller 과정](feller-processes.md)
- [Poisson 과정](poisson-process.md)

## 더 알아보기

- [Cramér–Lundberg 모형](cramer-lundberg-model.md)
- [자기유사 과정](self-similar-processes.md)
- [완전 무작위 측도](completely-random-measures.md)
- [Semimartingale 의 특성](semimartingale-characteristics.md)
- [Variance gamma 모형](variance-gamma-model.md)

#probability #analysis
