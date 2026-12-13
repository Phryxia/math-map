# 재생 과정

# 개요

**재생 과정(renewal process)** 은 같은 일이 서로 무관한 간격으로 되풀이될 때 지금까지 몇 번 일어났는지를 세는 확률 모형이다. 전구가 나가면 곧바로 새 전구로 갈아 끼우고, 전구의 수명이 반반의 확률로 $1$ 년이거나 $3$ 년이라고 하자. 10 년 동안 몇 번 갈아 끼우는지, 아무 날에 들어가 보았을 때 켜져 있는 전구의 수명이 평균 몇 년인지가 이 모형의 물음이다.

재생 과정은 교체 시각마다 과정이 처음 상태로 돌아간다는 점을 써서, 이 물음들을 수명 분포 하나의 평균과 제곱의 평균으로 답한다.

# 직관

전구 수명을 $T_1, T_2, \dots$ 로 적는다. 각 $T_k$ 는 확률 $1/2$ 로 $1$, 확률 $1/2$ 로 $3$ 이고 서로 독립이다. 평균 수명은 $2$ 년이다.

수명이 $1, 3, 3, 1, 1, 3$ 으로 나왔다면 교체 시각은 $1, 4, 7, 8, 9, 12$ 년이다. 10 년 시점까지 교체는 다섯 번이다. 교체 시각 $n$ 번째는 수명 $n$ 개의 합이고, [큰 수의 법칙](law-of-large-numbers.md)에 따라 이 합은 $2n$ 에 가깝다. 그러므로 긴 시간 $t$ 동안의 교체 횟수는 $t/2$ 에 가깝다.

켜져 있는 전구의 수명은 다르게 나온다. 위의 12 년 가운데 수명 $3$ 짜리 전구가 켜져 있던 시간은 $9$ 년이고 수명 $1$ 짜리는 $3$ 년이다. 긴 시간에서는 두 종류가 같은 수만큼 나오므로 시간의 $3/4$ 동안 수명 $3$ 짜리가 켜져 있다. 아무 날에 들어가 본 전구의 수명은 평균 $\frac14\cdot 1+\frac34\cdot 3=2.5$ 년이고, 전구 하나의 평균 수명 $2$ 년보다 길다.

긴 전구가 시간을 더 많이 차지하므로 무작위 시점에 걸리기도 쉽다. 이 차이가 재생 과정의 극한정리에 그대로 나타난다.

# 정의

## 재생 과정

$T_1, T_2, \dots$ 가 독립이고 같은 분포 $F$ 를 따르는 양의 [확률변수](random-variables.md)이고 $\Pr[T_1=0]\lt 1$ 이라 하자. $T_k$ 를 **도착 간격(interarrival time)** 이라 한다. 교체 시각과 계수과정을 다음으로 정의한다.

$$
\begin{aligned}
S_0&=0,\qquad S_n=T_1+\dots+T_n\cr
N_t&=\max\lbrace n\ge 0: S_n\le t\rbrace
\end{aligned}
$$

시각 $t\ge0$ 마다 $N_t$ 를 주는 과정을 **재생 과정** 이라 하고 $S_n$ 을 재생 시각이라 한다. 직관 절의 수명열 $1, 3, 3, 1, 1, 3$ 에서 $S_3=7$ 이고 $N_{10}=5$ 다.

도착 간격이 세기 $\lambda$ 의 [지수분포](exponential-distribution.md)이면 $(N_t)$ 는 [Poisson 과정](poisson-process.md)이다. Poisson 과정은 재생 과정 가운데 간격 분포가 무기억성을 갖는 경우다.

## 재생 함수

**재생 함수(renewal function)** 는 $m(t)=\mathbb E[N_t]$ 다. 첫 간격 $T_1=s$ 로 조건을 건다. $s\gt t$ 이면 $t$ 까지 재생이 없으므로 $N_t=0$ 이다. $s\le t$ 이면 시각 $s$ 의 재생 하나를 세고, 과정이 시각 $s$ 에서 새로 시작하므로 남은 시간 $t-s$ 동안의 재생 수는 평균이 $m(t-s)$ 다. 둘을 $s$ 의 분포로 평균하면 다음 **재생 방정식(renewal equation)** 이 나온다.

$$
\begin{aligned}
m(t)&=\int_0^t\bigl(1+m(t-s)\bigr)\thinspace dF(s)\cr
&=F(t)+\int_0^t m(t-s)\thinspace dF(s)
\end{aligned}
$$

Poisson 과정에서는 $F(t)=1-e^{-\lambda t}$ 이고 $m(t)=\lambda t$ 다. 우변의 적분은 부분적분으로 계산된다.

$$
\begin{aligned}
\int_0^t\lambda(t-s)\thinspace\lambda e^{-\lambda s}\thinspace ds&=\lambda t-1+e^{-\lambda t}\cr
&=\lambda t-(1-e^{-\lambda t})
\end{aligned}
$$

여기에 $F(t)=1-e^{-\lambda t}$ 를 더하면 $\lambda t$ 가 되어 방정식이 성립한다.

## 나이와 잔여 수명

시각 $t$ 에 켜져 있는 전구에 대해 세 양을 정의한다.

$$
\begin{aligned}
A_t&=t-S_{N_t},\qquad R_t=S_{N_t+1}-t\cr
L_t&=A_t+R_t=T_{N_t+1}
\end{aligned}
$$

$A_t$ 를 **나이(age)**, $R_t$ 를 **잔여 수명(residual life)**, $L_t$ 를 시각 $t$ 를 포함하는 간격의 길이라 한다. 수명열 $1, 3, 3, 1, 1, 3$ 에서 $t=5$ 이면 켜진 전구는 시각 $4$ 에 끼운 수명 $3$ 짜리이므로 $A_5=1$, $R_5=2$, $L_5=3$ 이다.

# 성질

아래에서 $\mu=\mathbb E[T_1]$ 이고 $0\lt\mu\le\infty$ 이다. $\mu=\infty$ 이면 $1/\mu=0$ 으로 읽는다.

## 재생 과정의 강한 법칙

정리. 확률 $1$ 로 $N_t/t\to 1/\mu$ 다[^1].

증명의 요지. $N_t$ 의 정의에서 $S_{N_t}\le t\lt S_{N_t+1}$ 이고, 이것을 $N_t$ 로 나눈다.

$$
\frac{S_{N_t}}{N_t}\le\frac t{N_t}\lt\frac{S_{N_t+1}}{N_t+1}\cdot\frac{N_t+1}{N_t}
$$

$t\to\infty$ 에서 간격이 모두 유한하므로 $N_t\to\infty$ 이다. 큰 수의 강한 법칙으로 $S_n/n\to\mu$ 이고 $(N_t+1)/N_t\to1$ 이므로 양 끝이 모두 $\mu$ 로 간다. 그래서 $t/N_t\to\mu$ 다. 직관 절의 전구에서 극한은 $1/2$ 이다.

## 기본 재생 정리

정리. $m(t)/t\to 1/\mu$ 다. 이것을 기본 재생 정리(elementary renewal theorem)라 한다[^1].

거의 확실한 수렴에서 기댓값의 수렴이 바로 나오지 않으므로 증명에 [Wald 항등식](wald-identity.md)을 쓴다. $N_t+1=n$ 이라는 사건은 $S_{n-1}\le t\lt S_n$ 이라 $T_1,\dots,T_n$ 만 보고 정해진다. 그래서 $N_t+1$ 은 [Martingale](martingales.md) 이론의 정지시간(stopping time)이고 다음이 성립한다.

$$
\mathbb E[S_{N_t+1}]=\mu\thinspace(m(t)+1)
$$

$N_t$ 자체는 정지시간이 아니다. $N_t=n$ 인지 알려면 $T_{n+1}$ 까지 보아야 하기 때문이다.

$S_{N_t+1}\gt t$ 이므로 $\mu(m(t)+1)\gt t$ 이고, 양변을 $\mu t$ 로 나누면 $m(t)/t\gt1/\mu-1/t$ 다. 그래서 $\liminf m(t)/t\ge 1/\mu$ 다. 반대쪽은 간격을 상수 $c$ 에서 잘라 $S_{N_t+1}\le t+c$ 로 누른 뒤 $c\to\infty$ 로 보낸다. 간격을 자르면 재생이 더 자주 일어나므로 잘린 과정의 재생 함수가 원래 것보다 크고, 잘린 과정에서는 $\mu_c(m_c(t)+1)\le t+c$ 라 $\limsup m(t)/t\le1/\mu_c$ 다. $\mu_c=\mathbb E[\min(T_1,c)]\to\mu$ 이다.

## 재생 보상 정리

재생 구간마다 보상 $W_k$ 를 받고 $(T_k, W_k)$ 가 독립이고 같은 분포라 하자. $\mathbb E\vert W_1\vert\lt\infty$ 이고 $\mu\lt\infty$ 이면 시각 $t$ 까지 받은 보상의 합 $W(t)$ 에 대해 확률 $1$ 로 다음이 성립한다. 이것을 재생 보상 정리(renewal reward theorem)라 한다[^1].

$$
\frac{W(t)}{t}\to\frac{\mathbb E[W_1]}{\mathbb E[T_1]}
$$

증명은 강한 법칙과 같다. 끝나지 않은 마지막 구간을 빼고 보면 $W(t)$ 는 $W_1+\cdots+W_{N_t}$ 이고, 다음처럼 나뉜다.

$$
\frac{W(t)}t\approx\frac{W_1+\cdots+W_{N_t}}{N_t}\cdot\frac{N_t}t
$$

앞 인수는 큰 수의 법칙으로 $\mathbb E[W_1]$ 로, 뒤 인수는 강한 법칙으로 $1/\mu$ 로 간다. 마지막 구간의 몫이 $t$ 로 나누어 사라진다는 것은 $\mathbb E\vert W_1\vert\lt\infty$ 에서 나온다.

## 검사 역설

정리. $\mathbb E[T_1^2]\lt\infty$ 이면 확률 $1$ 로 다음이 성립한다.

$$
\begin{aligned}
\frac1t\int_0^t L_s\thinspace ds&\to\frac{\mathbb E[T_1^2]}{\mu}\cr
\frac1t\int_0^t R_s\thinspace ds&\to\frac{\mathbb E[T_1^2]}{2\mu}
\end{aligned}
$$

증명의 요지. 재생 보상 정리에서 $k$ 번째 구간의 보상을 그 구간 동안 $L_s$ 를 적분한 값으로 놓는다. 구간 안에서 $L_s$ 는 늘 $T_k$ 이고 구간 길이도 $T_k$ 이므로 그 값은 $T_k^2$ 이다. $R_s$ 는 구간 안에서 $T_k$ 에서 $0$ 까지 일정하게 줄어들므로 적분값이 삼각형 넓이 $T_k^2/2$ 다. 재생 보상 정리의 비에 이 두 보상을 넣으면 위 극한이 나온다.

[Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $\mathbb E[T_1^2]\ge\mu^2$ 이므로 시간 평균으로 본 간격 길이는 $\mu$ 이상이다. 이 차이를 **검사 역설(inspection paradox)** 이라 한다. 직관 절의 전구에서 $\mathbb E[T_1^2]=(1+9)/2=5$ 이므로 극한은 $5/2=2.5$ 이고 직관 절의 계산과 같다.

Poisson 과정에서는 $\mathbb E[T_1^2]=2/\lambda^2$ 이므로 평균 잔여 대기시간이 $(2/\lambda^2)/(2/\lambda)=1/\lambda$ 다. 아무 때나 와서 기다린 시간의 평균이 간격 하나의 평균과 같으므로 무기억성과 맞는다.

## 이산 재생 정리

도착 간격이 정수값이고 값들의 최대공약수가 $1$ 이라 하자. $u_n$ 을 시각 $n$ 이 재생 시각일 확률이라 하면 $n\to\infty$ 에서 $u_n\to 1/\mu$ 다. 이것을 Erdős–Feller–Pollard 정리(Erdős–Feller–Pollard theorem)라 한다[^2].

직관 절의 전구에서 $u_0=1$ 이다. 시각 $n$ 이 재생 시각이면 그 직전 간격은 $1$ 이거나 $3$ 이고, 각각 확률 $1/2$ 로 시각 $n-1$ 이나 $n-3$ 이 재생 시각이었어야 한다. 그래서 다음 점화식이 나온다.

$$
u_n=\tfrac12 u_{n-1}+\tfrac12 u_{n-3}\qquad(n\ge 1,\thinspace u_{-1}=u_{-2}=0)
$$

$u_1, \dots, u_6$ 은 $1/2, 1/4, 5/8, 9/16, 13/32, 33/64$ 이고 $1/\mu=1/2$ 로 다가간다. 수명이 $2$ 와 $4$ 처럼 최대공약수가 $2$ 이면 홀수 시각의 $u_n$ 이 늘 $0$ 이라 수렴하지 않는다. 이런 분포를 **격자형(lattice)** 이라 한다.

## Blackwell 정리와 핵심 재생 정리

$F$ 가 격자형이 아니면 모든 $h\gt 0$ 에 대해 $m(t+h)-m(t)\to h/\mu$ 다. 이것을 Blackwell 재생 정리(Blackwell's renewal theorem)라 한다[^1].

동치인 꼴이 핵심 재생 정리(key renewal theorem)다. $g$ 가 직접 [Riemann 적분](riemann-integral.md) 가능(directly Riemann integrable)하고 $Z=g+Z\ast F$ 를 만족하는 $Z$ 가 유계 구간에서 유계이면 다음이 성립한다[^1].

$$
Z(t)\to\frac1\mu\int_0^\infty g(s)\thinspace ds
$$

재생 방정식 꼴로 적히는 양은 이 정리로 극한을 얻는다. $Z(t)=\Pr[R_t\gt x]$ 로 두고 첫 간격으로 조건을 걸면, $T_1\gt t+x$ 인 경우와 $T_1=s\le t$ 에서 새로 시작하는 경우로 나뉜다.

$$
Z(t)=\Pr[T_1\gt t+x]+\int_0^tZ(t-s)\thinspace dF(s)
$$

$g(t)=\Pr[T_1\gt t+x]$ 이므로 극한은 $\frac1\mu\int_x^\infty\Pr[T_1\gt y]\thinspace dy$ 이다. 이것을 $x$ 로 미분해 부호를 바꾸면, 잔여 수명의 극한분포가 밀도 $\Pr[T_1\gt x]/\mu$ 를 갖는다.

# 활용

- [Markov 연쇄](markov-chains.md). 상태 $i$ 에서 출발한 연쇄가 $i$ 로 돌아오는 시각들은 재생 과정이다. 재생 과정의 강한 법칙을 쓰면 $i$ 에 머무는 시간의 비율이 평균 복귀시간의 역수이고, 이것이 정상분포의 값이다.
- [Cramér–Lundberg 모형](cramer-lundberg-model.md). 파산 확률은 결함 있는 재생 방정식을 만족한다. 지수로 기울여 핵심 재생 정리를 쓰면 Cramér–Lundberg 근사 $\psi(u)\sim Ce^{-Ru}$ 가 나온다.
- [대기행렬](queues.md). 서버가 비는 시각들이 재생 시각이 되므로, 대기열 길이의 시간 평균을 재생 보상 정리로 한 구간의 기댓값 둘의 비로 계산한다.
- 교체 정책. 부품을 나이 $a$ 에서 미리 교체하는 정책의 장기 단위 시간 비용은 재생 보상 정리로 한 주기의 기대 비용을 기대 길이로 나눈 값이다.

[^1]: Sheldon M. Ross, *Stochastic Processes*, 2nd ed., Wiley, 1996, Ch. 3 (Renewal Theory). 강한 법칙, 기본 재생 정리, Wald 항등식, 재생 보상 정리, Blackwell 정리와 핵심 재생 정리.
[^2]: P. Erdős, W. Feller, H. Pollard, "A property of power series with positive coefficients", *Bulletin of the AMS* 55 (1949), 201–204.

# 연관 문서

## 선수지식

- [큰 수의 법칙](law-of-large-numbers.md)
- [Poisson 과정](poisson-process.md)

## 더 알아보기

- [대기행렬](queues.md)

#probability #statistics
