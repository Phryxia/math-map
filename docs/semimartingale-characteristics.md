# Semimartingale 의 특성

# 개요

**Semimartingale 의 특성(characteristics of a semimartingale)** 은 과정의 추세, 연속적인 흔들림의 크기, 도약이 일어나는 빈도를 각각 누적한 세 양이다. 손님이 시간당 $\lambda$ 번 오는 가게의 손님 수는 "추세 $\lambda$, 흔들림 $0$, 크기 $1$ 인 도약이 시간당 $\lambda$ 번" 으로 적힌다. 손님이 몰릴수록 더 많이 오는 가게처럼 이 빈도가 과거에 따라 바뀌어도, 직전까지의 정보로 본 순간의 빈도를 시간에 대해 쌓으면 같은 세 양으로 적힌다.

특성은 [Lévy 과정](levy-processes.md)을 정하는 세 값을 시각과 경로에 따라 바뀔 수 있게 넓힌 것이고, 과정의 국소적인 움직임을 이 세 양으로 다룬다.

# 직관

$W$ 를 [Brown 운동](brownian-motion.md), $N$ 을 비율 $\lambda$ 인 [Poisson 과정](poisson-process.md)으로 두고 다음 과정을 본다.

$$
X_t=bt+\sigma W_t+N_t
$$

시각 $t$ 직전까지 본 사람에게 다음 짧은 시간 $dt$ 동안의 변화는 세 부분이다. 일정한 흐름 $b\thinspace dt$, 분산이 $\sigma^2dt$ 인 연속적인 흔들림, 확률 $\lambda\thinspace dt$ 로 일어나는 크기 $1$ 의 도약이다.

도약은 확률 $\lambda\thinspace dt$ 로 $1$ 만큼 움직이므로 평균 변화가 $\lambda\thinspace dt$ 다. 이것을 흐름에 합치면 순간의 추세는 $b+\lambda$ 다. 세 부분을 시간에 대해 쌓으면 추세 $(b+\lambda)t$, 흔들림 $\sigma^2t$, 크기 $1$ 인 도약의 기대 횟수 $\lambda t$ 가 나온다. 예를 들어 $b=-1$, $\sigma=2$, $\lambda=3$ 이면 한 시간 동안 추세는 $2$, 흔들림의 분산은 $4$, 도약은 평균 $3$ 번이다. 이 셋을 알면 $X$ 의 분포가 정해진다.

손님이 올 때마다 다음 손님이 올 빈도가 커지는 계수 과정에서는 순간의 빈도 $\lambda_t$ 가 지나온 경로로 정해진다. 그래도 직전까지의 정보로는 $\lambda_t$ 를 알므로, 추세와 도약 빈도를 같은 방법으로 쌓으면 둘 다 $\int_0^t\lambda_s\thinspace ds$ 다. 이렇게 쌓은 양은 확률변수이고, 각 시각의 값이 바로 전까지의 정보로 정해진다.

# 정의

$X$ 를 실숫값 [Semimartingale](semimartingales.md) 로 두고 $\Delta X_s=X_s-X_{s-}$ 를 시각 $s$ 의 도약으로 둔다.

## 절단 함수

유계이고 원점 근처에서 $h(x)=x$ 인 함수 $h$ 를 **절단 함수(truncation function)** 라 한다. 크기가 $1$ 이하인 $x$ 에서는 $x$, 그 밖에서는 $0$ 인 함수가 그 예다. 큰 도약을 떼어 내는 기준이다.

$X$ 의 경로는 유한 시간에 크기가 $1$ 을 넘는 도약을 유한 번만 갖는다. $h$ 가 원점 근처에서 $x$ 와 같으므로 작은 도약에서는 $\Delta X_s-h(\Delta X_s)$ 가 $0$ 이라, 다음 합은 유한 개의 항만 남아 유한하다. 이것을 $\check X(h)$ 의 시각 $t$ 값으로 둔다.

$$
\check X_t(h)=\sum_{s\le t}\big(\Delta X_s-h(\Delta X_s)\big)
$$

큰 도약에서 $h$ 가 잘라 낸 몫을 모은 것이다. $X$ 에서 이것을 뺀 $X(h)=X-\check X(h)$ 는 도약의 크기가 $h$ 의 상한 이하인 semimartingale 이다. 도약이 유계인 semimartingale 은 [특수 semimartingale](special-semimartingales.md) 이므로 $X(h)$ 는 표준 분해를 갖는다.

$$
X(h)=X_0+M(h)+B(h)
$$

## 도약 측도

$X$ 의 **도약 측도(jump measure)** $\mu^X$ 는 도약이 일어난 시각과 그 크기의 쌍마다 질량 $1$ 을 주는 $\lbrack 0,\infty)\times(\mathbb R\setminus\lbrace 0\rbrace)$ 위의 무작위 측도다.

$$
\mu^X(dt,dx)=\sum_{s:\thinspace\Delta X_s\ne 0}\delta_{(s,\Delta X_s)}(dt,dx)
$$

$\mu^X(\lbrack 0,t\rbrack\times A)$ 는 시각 $t$ 까지 크기가 $A$ 에 든 도약의 수다. 이 수에서 바로 전까지의 정보로 예상되는 수를 빼면 국소 martingale 이 되는 예측 가능한 무작위 측도 $\nu$ 가 하나 있고, 이것을 $\mu^X$ 의 **보정자(compensator)** 라 한다[^1]. Poisson 과정의 도약 횟수 $N_t$ 에서 $\lambda t$ 를 빼면 martingale 이 되는 것을 크기별로 넓힌 것이다.

## 특성

$X$ 의 **특성** 은 다음 세 양의 쌍 $(B,C,\nu)$ 다[^1].

- $B=B(h)$. $X(h)$ 의 표준 분해에서 예측 가능한 유계변동 부분이다.
- $C=\langle X^c\rangle$. $X$ 의 연속 martingale 부분 $X^c$ 의 2차 변동이다.
- $\nu$. 도약 측도 $\mu^X$ 의 보정자다.

예. 직관 절의 $X$ 에서 앞의 예와 같은 절단 함수를 쓰면, 도약의 크기가 $1$ 이라 $h(1)=1$ 이고 $\check X(h)=0$ 이다. 특성은 다음과 같다.

$$
\begin{aligned}
B_t&=(b+\lambda)t\cr
C_t&=\sigma^2t\cr
\nu(dt,dx)&=\lambda\thinspace dt\thinspace\delta_1(dx)
\end{aligned}
$$

$B$ 에 $\lambda t$ 가 들어간 것은 $N_t$ 의 보정자 $\lambda t$ 가 표준 분해의 추세에 들어가기 때문이다. $\nu$ 는 크기 $1$ 인 도약이 시간당 $\lambda$ 번 예상된다는 뜻이다.

# 성질

## 절단 함수에 대한 의존

$C$ 와 $\nu$ 는 $h$ 와 상관없이 정해진다. $B$ 는 $h$ 에 따라 바뀌고, 두 절단 함수 $h$, $h^\prime$ 에 대해 다음이 성립한다[^1].

$$
B_t(h^\prime)-B_t(h)=\int_0^t\int_{\mathbb R}\big(h^\prime(x)-h(x)\big)\thinspace\nu(ds,dx)
$$

$h^\prime-h$ 는 원점 근처에서 $0$ 이고 유계이므로, 큰 도약에 대한 $\nu$ 의 유한한 질량에만 적분된다. 예를 들어 직관 절의 과정에서 $h^\prime$ 을 크기 $1/2$ 이하에서만 $x$ 이고 그 밖에서 $0$ 인 함수로 바꾸면, 크기 $1$ 인 도약이 통째로 잘려 $h^\prime(1)-h(1)=-1$ 이다. 그래서 $B_t(h^\prime)=(b+\lambda)t-\lambda t=bt$ 가 된다. 도약을 추세에 넣을지가 $h$ 로 정해진다.

## Itô 공식에 의한 특징

유계이고 두 번 연속 미분 가능한 모든 $f$ 에 대해 다음 과정이 국소 martingale 인 것은 $X$ 의 특성이 $(B,C,\nu)$ 인 것과 동치다[^1]. 도약 항의 피적분함수는 도약 $x$ 로 $f$ 가 바뀐 양에서 일차 근사를 뺀 것이다.

$$
\begin{aligned}
&f(X_t)-f(X_0)\cr
&-\int_0^t f^\prime(X_{s-})\thinspace dB_s\cr
&-\frac12\int_0^t f^{\prime\prime}(X_{s-})\thinspace dC_s\cr
&-\int_0^t\int_{\mathbb R}D_f(s,x)\thinspace\nu(ds,dx)\cr
D_f(s,x)&=f(X_{s-}+x)-f(X_{s-})\cr
&\quad-f^\prime(X_{s-})h(x)
\end{aligned}
$$

곧 $f(X)$ 의 평균 변화율이 세 특성만으로 적힌다는 뜻이다. 세 적분은 차례로 추세가 주는 일차 변화, 흔들림이 주는 이차 변화, 도약이 주는 변화다.

증명의 요지. [Itô 적분](ito-integral.md)의 Itô 공식을 semimartingale 에 쓰고, 도약 항의 합을 $\mu^X$ 에 대한 적분으로 적은 뒤 $\mu^X$ 를 $\nu$ 로 바꾼 차이가 국소 martingale 이라는 것을 쓴다. 남는 유계변동 항이 위 식의 세 적분이다.

## 결정적인 특성과 독립 증분

$X$ 의 특성 $(B,C,\nu)$ 가 확률변수가 아니라 결정적인 함수인 것은 $X$ 의 증분이 독립인 것과 동치다. 이때 특성이 $X_t-X_0$ 의 분포를 정한다. 특히 $X$ 가 Lévy 과정인 것은 특성이 시간에 비례하는 다음 꼴인 것과 동치다[^1].

$$
\begin{aligned}
B_t&=bt\cr
C_t&=\sigma^2t\cr
\nu(dt,dx)&=dt\thinspace\nu_0(dx)
\end{aligned}
$$

$(b,\sigma^2,\nu_0)$ 는 Lévy 과정 문서의 Lévy–Khintchine 공식의 세 값이고, 직관 절의 예는 $b+\lambda$, $\sigma^2$, $\lambda\delta_1$ 인 경우다. 특성이 확률변수이면 특성만으로 분포가 정해지지 않는 경우가 있다.

# 활용

- 측도변환. [Girsanov 정리](girsanov.md)의 일반 판본은 새 측도에서 $C$ 는 그대로이고, $\nu$ 에는 밀도 과정에서 나오는 함수 $Y(s,x)$ 가 곱해지고, $B$ 에는 $C$ 와 $\nu$ 로 적히는 항이 더해진다는 정리다[^1]. 도약이 있는 가격 모형에서 위험 중립 측도의 특성을 이 식으로 구한다.
- 극한 정리. semimartingale 의 열 $X^n$ 의 특성이 극한 과정의 특성으로 수렴하면 $X^n$ 이 분포수렴한다는 판정이 있다. [중심극한정리](central-limit-theorem.md)와 Poisson 극한을 과정 수준에서 한 번에 다룬다[^1].
- 모형의 기술. [확률적 변동성 모형](stochastic-volatility.md)과 도약 확산 모형은 $C$ 와 $\nu$ 의 순간 밀도를 상태의 함수로 주어 정의된다. Lévy 과정은 그 밀도가 상수인 경우다.

[^1]: J. Jacod, A. N. Shiryaev, *Limit Theorems for Stochastic Processes*, 2판, Springer (2003), 2장(특성과 Itô 공식에 의한 특징, 독립 증분), 3장(Girsanov 정리), 7장과 8장(극한 정리).

# 연관 문서

## 선수지식

- [특수 semimartingale](special-semimartingales.md)
- [Lévy 과정](levy-processes.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #measure_theory
