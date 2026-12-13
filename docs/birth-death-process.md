# 출생사망 과정

# 개요

**출생사망 과정(birth-death process)** 은 개수가 한 번에 하나씩만 늘거나 줄어드는 양을 연속시간으로 따라가는 확률 모형이다. 자리가 세 칸인 주차장에 차가 시간당 평균 $2$ 대 들어오고, 세워진 차는 한 대마다 평균 $1$ 시간 뒤에 떠난다. 자리가 다 찼을 때 온 차는 그냥 돌아간다. 차가 돌아가는 시간의 비율이 얼마인지가 이 모형의 물음이다.

출생사망 과정은 이웃한 두 개수 사이를 오가는 흐름이 같다는 식 하나로 정상분포를 곱으로 적어 이 물음에 답한다.

# 직관

세워진 차의 수를 $X_t$ 라 한다. 빈자리가 있으면 차가 시간당 $2$ 대 꼴로 들어오므로 $X_t$ 가 하나 는다. 차가 $n$ 대 있으면 그 가운데 아무나 한 대가 떠나는 빈도가 시간당 $n$ 대이므로 $X_t$ 가 하나 준다.

오래 지켜보면 $n$ 대에서 $n+1$ 대로 오르는 횟수와 $n+1$ 대에서 $n$ 대로 내리는 횟수가 같다. $n$ 대인 시간의 비율을 $\pi_n$ 이라 하면 다음 세 식이 나온다.

$$
2\pi_0=1\cdot\pi_1,\qquad 2\pi_1=2\pi_2,\qquad 2\pi_2=3\pi_3
$$

왼쪽은 위로 가는 빈도에 그 상태에 있는 시간의 비율을 곱한 것이고, 오른쪽은 아래로 가는 빈도에 비율을 곱한 것이다. 둘째 식의 오른쪽 $2$ 는 차가 $2$ 대일 때 떠나는 빈도이고, 셋째 식의 $3$ 은 $3$ 대일 때의 빈도다.

$\pi_0$ 을 $1$ 로 놓고 식을 차례로 풀면 $\pi_1=2$, $\pi_2=2\pi_1/2=2$, $\pi_3=2\pi_2/3=4/3$ 이다. 네 값의 합이 $19/3$ 이므로 이것으로 나눈다. 자리가 다 찬 시간의 비율은 $(4/3)/(19/3)=4/19$ 다. 차는 주차장의 상태와 무관하게 들어오므로 들어오려던 차가 만난 상태의 비율도 시간의 비율과 같고, 그래서 들어오려던 차의 약 21% 가 돌아간다.

# 정의

## 출생사망 과정

$\lambda_n\ge 0$, $\mu_n\ge 0$, $\mu_0=0$ 인 수열이 주어졌다고 하자. 상태공간 $\lbrace 0,1,2,\dots\rbrace$ 위의 [연속시간 Markov 연쇄](continuous-time-markov-chains.md) $X_t$ 가 상태 $n$ 에서 $n+1$ 로 세기 $\lambda_n$, $n-1$ 로 세기 $\mu_n$ 으로 뛰고 다른 상태로는 뛰지 않으면 $X_t$ 를 **출생사망 과정** 이라 한다. $\lambda_n$ 을 출생률(birth rate), $\mu_n$ 을 사망률(death rate)이라 한다.

상태 $n$ 에 머무는 시간은 평균 $1/(\lambda_n+\mu_n)$ 의 [지수분포](exponential-distribution.md)이고, 떠날 때 확률 $\lambda_n/(\lambda_n+\mu_n)$ 로 위로 간다. 직관 절의 주차장은 상태 $\lbrace 0,1,2,3\rbrace$ 위에서 $\lambda_0=\lambda_1=\lambda_2=2$, $\lambda_3=0$, $\mu_n=n$ 인 출생사망 과정이다.

$\mu_n=0$ 이 모든 $n$ 에서 성립하면 **순수 출생 과정(pure birth process)** 이라 한다. 모든 $\lambda_n=\lambda$ 인 순수 출생 과정이 [Poisson 과정](poisson-process.md)이다.

## 생성행렬

전이 세기를 모은 행렬 $Q$ 를 생성행렬(generator matrix)이라 한다. 비대각 성분 $q_{n,n+1}=\lambda_n$, $q_{n,n-1}=\mu_n$ 이고 대각 성분은 행의 합이 $0$ 이 되게 $-(\lambda_n+\mu_n)$ 으로 둔다. 확률분포 $\pi$ 가 $\pi Q=0$ 을 만족하면 정상분포다. 주차장의 생성행렬은 다음이다.

$$
Q=\begin{pmatrix}-2&2&0&0\cr 1&-3&2&0\cr 0&2&-4&2\cr 0&0&3&-3\end{pmatrix}
$$

# 성질

## 상세균형과 곱꼴 정상분포

정리. 상태가 하나로 이어져 있으면 출생사망 과정의 정상분포는 상세균형(detailed balance) $\lambda_n\pi_n=\mu_{n+1}\pi_{n+1}$ 을 만족한다. 그러므로 정상분포는 다음 꼴이다[^1].

$$
\pi_n=\pi_0\prod_{k=1}^n\frac{\lambda_{k-1}}{\mu_k}
$$

정상분포가 존재할 필요충분조건은 이 곱들의 합이 유한한 것이고, 그때 $\pi_0$ 은 합의 역수다.

증명의 요지. $\pi Q=0$ 의 $0$ 번째 식이 $\lambda_0\pi_0=\mu_1\pi_1$ 이다. $n\ge1$ 번째 식은 상태 $n$ 으로 들어오는 흐름과 나가는 흐름이 같다는 식이다.

$$
\lambda_{n-1}\pi_{n-1}+\mu_{n+1}\pi_{n+1}=(\lambda_n+\mu_n)\pi_n
$$

귀납 가정 $\lambda_{n-1}\pi_{n-1}=\mu_n\pi_n$ 을 양변에서 빼면 $\lambda_n\pi_n=\mu_{n+1}\pi_{n+1}$ 이 남는다. 그림으로 보면, 상태 $\lbrace 0,\dots,n\rbrace$ 과 나머지 사이의 경계를 지나는 간선이 하나뿐이므로 그 간선의 양방향 흐름이 같아야 한다.

상세균형을 $\pi_{n+1}=(\lambda_n/\mu_{n+1})\pi_n$ 으로 고쳐 $n=0$ 부터 되풀이하면 곱꼴이 나온다. 모든 $\pi_n$ 이 $\pi_0$ 의 배수이므로, 합이 $1$ 이 되도록 $\pi_0$ 을 고를 수 있는 것은 곱들의 합이 유한할 때뿐이다.

## 대표적인 예

| 모형     | 출생률 λₙ            | 사망률 μₙ            | 정상분포                                       |
| -------- | -------------------- | -------------------- | ---------------------------------------------- |
| M/M/1    | $\lambda$            | $\mu$                | [기하분포](geometric-distribution.md) $(1-\rho)\rho^n$, $\rho=\lambda/\mu$ |
| M/M/∞    | $\lambda$            | $n\mu$               | 평균 $\lambda/\mu$ 의 [Poisson 분포](poisson-distribution.md) |
| M/M/c/c  | $\lambda$ ($n\lt c$) | $n\mu$               | $\rho^n/n!$ 에 비례, $n\le c$                  |

M/M/1 에서 곱은 $\rho^n$ 이고 합 $\sum_n\rho^n=1/(1-\rho)$ 는 $\rho\lt1$ 일 때만 유한하므로, $\pi_0=1-\rho$ 이고 정상분포가 기하분포다. M/M/∞ 에서 곱은 $\lambda^n/(\mu\cdot2\mu\cdots n\mu)=(\lambda/\mu)^n/n!$ 이고, 합이 $e^{\lambda/\mu}$ 이므로 정상분포가 Poisson 분포다. 직관 절의 주차장은 M/M/3/3 이고, 다 찬 확률은 $\rho=2$, $c=3$ 의 Erlang B 공식(Erlang B formula)이다.

$$
\frac{\rho^c/c!}{\sum_{n=0}^c\rho^n/n!}=\frac{8/6}{1+2+2+8/6}=\frac4{19}
$$

## 재귀성

정리. 모든 $\lambda_n\gt 0$ ($n\ge 0$), $\mu_n\gt 0$ ($n\ge 1$) 이면 출생사망 과정이 재귀적일 필요충분조건은 다음 급수가 발산하는 것이다[^1].

$$
\sum_{n=1}^\infty\prod_{k=1}^n\frac{\mu_k}{\lambda_k}=\infty
$$

증명의 요지. 뛰는 순서만 보면 상태 $n$ 에서 확률 $p_n=\lambda_n/(\lambda_n+\mu_n)$ 로 오르고 $q_n=1-p_n$ 으로 내리는 이산시간 걷기다. 재귀성은 뛰는 순서만으로 정해지므로 이 걷기를 보면 된다.

$i$ 에서 출발해 $N$ 보다 먼저 $0$ 에 닿을 확률을 $h_i$ 라 하면 $h_0=1$, $h_N=0$ 이고, 첫걸음으로 나누면 $h_i=p_ih_{i+1}+q_ih_{i-1}$ 이다. 차 $d_i=h_i-h_{i+1}$ 로 옮기면 $p_id_i=q_id_{i-1}$ 이고 $q_i/p_i=\mu_i/\lambda_i$ 이므로 다음을 얻는다.

$$
d_i=\rho_id_0,\qquad\rho_j=\prod_{k=1}^j\frac{\mu_k}{\lambda_k},\quad\rho_0=1
$$

차를 모두 더하면 $d_0+\cdots+d_{N-1}=h_0-h_N=1$ 이므로 $d_0$ 이 정해지고, $h_i$ 는 $i$ 부터의 차의 합이다.

$$
h_i=\frac{\sum_{j=i}^{N-1}\rho_j}{\sum_{j=0}^{N-1}\rho_j}
$$

$N\to\infty$ 에서 분자와 분모의 차는 처음 $i$ 개 항뿐이므로, 급수가 발산하면 $h_i\to1$ 이고 어디서 출발하든 $0$ 에 돌아온다. 급수가 수렴하면 $h_i\lt1$ 이라 돌아오지 않을 확률이 남는다.

M/M/1 에서 $\rho_j=(\mu/\lambda)^j$ 이므로 공비 $\mu/\lambda\ge1$, 즉 $\lambda\le\mu$ 일 때 급수가 발산해 재귀적이다. 정상분포의 조건 $\lambda\lt\mu$ 와 견주면 $\lambda=\mu$ 가 재귀적이지만 정상분포가 없는 영재귀 경우다.

## 폭발

순수 출생 과정이 유한 시간 안에 무한대로 갈 필요충분조건은 $\sum 1/\lambda_n\lt\infty$ 다. 이것을 폭발(explosion)이라 한다[^2].

상태 $n$ 에 머무는 시간은 평균 $1/\lambda_n$ 이므로 무한대까지 가는 데 걸리는 시간의 평균이 $\sum 1/\lambda_n$ 이다. 평균이 유한하면 그 시간은 확률 $1$ 로 유한하다. $\lambda_n=(n+1)^2$ 이면 $0$ 에서 출발한 과정이 무한대에 닿는 시간의 평균이 $\sum 1/(n+1)^2=\pi^2/6$ 이다.

반대로 합이 발산하면 독립인 지수분포 대기시간 $T_n$ 의 합이 확률 $1$ 로 발산한다. 독립성으로 기댓값이 곱으로 나뉜다.

$$
\begin{aligned}
\mathbb E\Bigl\lbrack e^{-\sum_nT_n}\Bigr\rbrack&=\prod_n\frac{\lambda_n}{1+\lambda_n}\cr
&=\prod_n\Bigl(1+\frac1{\lambda_n}\Bigr)^{-1}
\end{aligned}
$$

$\sum 1/\lambda_n=\infty$ 이면 이 곱은 $0$ 이므로 $e^{-\sum T_n}=0$, 즉 $\sum T_n=\infty$ 가 확률 $1$ 로 성립한다.

## 선형 출생사망 과정

$\lambda_n=n\lambda$, $\mu_n=n\mu$ 이면 개체마다 세기 $\lambda$ 로 하나를 낳고 세기 $\mu$ 로 죽는다. 개체들이 서로 무관하므로 연속시간 [분지과정](branching-processes.md)이다. 평균은 $\mathbb E[X_t]=X_0e^{(\lambda-\mu)t}$ 이고, 한 개체에서 출발한 집단이 언젠가 사라질 확률은 $\min(1,\mu/\lambda)$ 다[^1].

평균은 개체 수가 $n$ 일 때 단위시간당 평균 증가량이 $n\lambda-n\mu$ 라서 $\frac{d}{dt}\mathbb E[X_t]=(\lambda-\mu)\mathbb E[X_t]$ 를 풀어 얻는다.

소멸 확률은 뛰는 순서의 걷기에서 나온다. 개체 수가 $n\ge 1$ 이면 확률 $\lambda/(\lambda+\mu)$ 로 하나 늘고 확률 $\mu/(\lambda+\mu)$ 로 하나 준다. 재귀성 절의 $\rho_j=(\mu/\lambda)^j$ 이고, $\lambda\gt\mu$ 일 때 $r=\mu/\lambda\lt1$ 로 두면 $1$ 에서 출발해 $0$ 에 닿을 확률은 $h_1$ 의 $N\to\infty$ 극한이다.

$$
\frac{\sum_{j\ge1}r^j}{\sum_{j\ge0}r^j}=\frac{r/(1-r)}{1/(1-r)}=r=\frac\mu\lambda
$$

$\lambda\le\mu$ 이면 급수가 발산하므로 확률 $1$ 로 사라진다.

# 활용

- [대기행렬](queues.md). 도착이 Poisson 이고 서비스가 지수분포인 대기행렬의 손님 수는 출생사망 과정이고, 정상분포가 곱꼴 공식으로 나온다.
- 인구와 전염병. 감염자가 세기 $\beta n(N-n)/N$ 으로 늘고 세기 $\gamma n$ 으로 회복하는 감염-회복-감염 모형(susceptible-infected-susceptible model)이 유한 상태 출생사망 과정이다.
- 집단유전학. 크기 $N$ 인 집단에서 한 대립유전자의 개수를 따라가는 [Moran 모형](moran-model.md)이 출생사망 과정이고, 고정 확률을 재귀성 절의 도달 확률 공식으로 계산한다.

[^1]: Samuel Karlin, Howard M. Taylor, *A First Course in Stochastic Processes*, 2nd ed., Academic Press, 1975, Ch. 4 (birth and death processes).
[^2]: J. R. Norris, *Markov Chains*, Cambridge University Press, 1997, §2.5 (birth processes and explosion).

# 연관 문서

## 선수지식

- [Poisson 과정](poisson-process.md)
- [연속시간 Markov 연쇄](continuous-time-markov-chains.md)

## 더 알아보기

- [대기행렬](queues.md)
- [Moran 모형](moran-model.md)

#probability #statistics
