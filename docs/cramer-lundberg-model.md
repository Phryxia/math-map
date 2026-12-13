# Cramér–Lundberg 모형

# 개요

**Cramér–Lundberg 모형(Cramér–Lundberg model)** 은 보험회사의 잔고를 처음 자본에 꾸준히 들어오는 보험료를 더하고 무작위로 일어나는 사고의 보험금을 뺀 값으로 놓은 확률 모형이다. 사고가 한 해 평균 한 번 일어나고 보험금이 평균 $1$ 이며 보험료를 한 해 $1.25$ 씩 받는 회사가 파산 확률을 1% 아래로 두려면 처음 자본이 얼마나 있어야 하는지가 이 모형의 물음이다. 이 모형은 잔고의 지수함수가 마팅게일이 되는 지수를 찾아, 파산 확률이 처음 자본에 대해 지수적으로 줄어든다는 상한을 준다.

# 직관

잔고를 다음과 같이 놓는다. $u$ 는 처음 자본, $c$ 는 시간당 보험료, $N_t$ 는 시간당 평균 $\lambda$ 번 일어나는 사고의 횟수인 [Poisson 과정](poisson-process.md), $Y_i$ 는 $i$ 번째 사고의 보험금이다. 보험금 $Y_i$ 는 서로 독립이고 분포가 같으며 $N_t$ 와도 독립이다.

$$
U_t=u+ct-\sum_{i=1}^{N_t}Y_i
$$

빼는 합은 [복합 Poisson 과정](compound-poisson-process.md)이고, $U_t$ 에서 $u$ 를 뺀 것은 [Lévy 과정](levy-processes.md)이다. 잔고가 한 번이라도 $0$ 아래로 내려가면 파산이라 하고, 그 확률을 $\psi(u)$ 로 쓴다.

$\lambda=1$, $c=1.25$ 이고 보험금이 평균 $1$ 인 지수분포이면, 성질 절의 공식에서 $\psi(u)=0.8e^{-0.2u}$ 다. 자본이 없으면 80% 의 확률로 파산하고, $u=10$ 이면 약 10.8%, $u=20$ 이면 약 1.5% 다. 파산 확률을 1% 아래로 두는 조건을 풀면 다음과 같다.

$$
\begin{aligned}
0.8e^{-0.2u}\le0.01
&\iff e^{0.2u}\ge80\cr
&\iff u\ge5\ln80\approx21.9
\end{aligned}
$$

그래서 처음 자본이 $22$ 정도 있어야 파산 확률이 1% 아래로 내려간다.

# 정의

## 안전 부하

$\mu=E\lbrack Y_1\rbrack$ 을 보험금 평균이라 하자. 한 단위 시간에 들어오는 보험료는 $c$ 이고, 사고가 평균 $\lambda$ 번 나므로 나가는 보험금의 평균은 $\lambda\mu$ 다. 보험료를 $c=(1+\theta)\lambda\mu$ 로 쓸 때 $\theta$ 를 **안전 부하(safety loading)** 라 한다. 평균 보험금보다 보험료를 몇 비율 더 받는지를 나타낸다. 직관 절에서는 $\lambda\mu=1$, $c=1.25$ 이므로 $\theta=0.25$ 다.

$\theta\le0$ 이면 잔고가 평균적으로 늘지 않고 $\psi(u)=1$ 이다. 이하에서는 $\theta\gt0$ 으로 둔다.

## 조정 계수

$M_Y(r)=E\lbrack e^{rY_1}\rbrack$ 을 보험금의 적률생성함수라 하자. 다음 방정식의 양의 해 $R$ 을 **조정 계수(adjustment coefficient)** 또는 Lundberg 지수(Lundberg exponent)라 한다.

$$
\lambda\big(M_Y(R)-1\big)=cR
$$

왼쪽은 보험금 쪽이 잔고를 지수로 끌어내리는 세기이고, 오른쪽은 보험료가 끌어올리는 세기다. 둘이 같아지는 $R$ 에서 다음 절의 마팅게일이 생긴다.

보험금이 평균 $\mu$ 인 지수분포이면 $M_Y(r)=1/(1-\mu r)$ 이다. 방정식에 넣고 $R\gt0$ 으로 나누면 다음과 같다.

$$
\begin{aligned}
\lambda\Big(\frac1{1-\mu R}-1\Big)=cR
&\iff\frac{\lambda\mu}{1-\mu R}=c\cr
&\iff R=\frac{c-\lambda\mu}{c\mu}=\frac{\theta}{(1+\theta)\mu}
\end{aligned}
$$

직관 절에서 $R=0.25/1.25=0.2$ 다.

# 성질

## Lundberg 부등식

정리. 조정 계수 $R$ 이 있으면 모든 $u\ge0$ 에서 $\psi(u)\le e^{-Ru}$ 다. 이것을 Lundberg 부등식(Lundberg inequality)이라 한다[^1].

증명의 요지. 보험료 부분은 확률이 없고 보험금 부분은 복합 Poisson 이므로 다음이 성립한다. 둘째 줄은 Lévy 과정 문서의 직관 절과 같은 방식으로 사고 횟수마다 나누어 더한 값이다.

$$
\begin{aligned}
E\lbrack e^{-R(U_t-u)}\rbrack
&=e^{-Rct}\thinspace E\Bigl\lbrack e^{R\sum_{i=1}^{N_t}Y_i}\Bigr\rbrack\cr
&=e^{-Rct}\thinspace e^{\lambda t(M_Y(R)-1)}\cr
&=e^{t(\lambda(M_Y(R)-1)-cR)}=1
\end{aligned}
$$

마지막 등호가 $R$ 의 방정식이다. 증분이 독립이므로 $e^{-RU_t}$ 는 [마팅게일](martingales.md)이다. 파산 시각을 $\tau$ 라 하고 시각 $\tau$ 와 $t$ 중 이른 쪽에서 멈추면 기댓값은 처음 값 $e^{-Ru}$ 그대로다.

$$
\begin{aligned}
e^{-Ru}
&=E\lbrack e^{-RU_{\tau\wedge t}}\rbrack\cr
&\ge E\lbrack e^{-RU_\tau}\thinspace\mathbf 1_{\tau\le t}\rbrack\cr
&\ge P(\tau\le t)
\end{aligned}
$$

둘째 줄은 $\tau\gt t$ 인 경우를 버린 것이고, 셋째 줄은 파산 시각에 $U_\tau\le0$ 이라 $e^{-RU_\tau}\ge1$ 인 것을 쓴 것이다. $t\to\infty$ 로 보내면 $\psi(u)\le e^{-Ru}$ 가 나온다.

## 지수분포 보험금의 정확한 공식

정리. 보험금이 평균 $\mu$ 인 지수분포이면 다음이 성립한다[^1].

$$
\psi(u)=\frac1{1+\theta}\exp\Big(-\frac{\theta u}{(1+\theta)\mu}\Big)
$$

지수가 $-Ru$ 이므로 Lundberg 부등식의 상한과 지수가 같고 앞의 상수만 $1/(1+\theta)$ 로 다르다. 직관 절의 $\theta=0.25$, $\mu=1$ 을 넣으면 상수가 $1/1.25=0.8$, 지수가 $-0.2u$ 이므로 $0.8e^{-0.2u}$ 가 나온다.

## Cramér–Lundberg 근사

정리. 보험금 분포가 격자 위에 있지 않고 조정 계수가 있으면, 상수 $C\in(0,1\rbrack$ 이 있어 $u\to\infty$ 에서 $\psi(u)\sim Ce^{-Ru}$ 다[^1]. 격자 위에 있다는 것은 보험금이 어떤 $h$ 의 정수배 값만 갖는다는 뜻이다.

증명은 $\psi$ 가 만족하는 재생 방정식(renewal equation)을 $e^{Ru}$ 로 기울여 [재생 과정](renewal-process.md)의 핵심 재생 정리(key renewal theorem)를 적용한다. 지수분포 보험금에서는 $C=1/(1+\theta)$ 이고, 근사가 앞 절의 정확한 공식과 일치한다.

## 두꺼운 꼬리의 보험금

보험금의 적률생성함수가 $0$ 근처 밖에서 무한이면 조정 계수가 없다. 보험금 분포가 [부분지수 분포](subexponential-distributions.md)이면 다음이 성립하고, 파산 확률이 지수적으로 줄지 않고 꼬리의 적분만큼 천천히 줄어든다[^1].

$$
\psi(u)\sim\frac1{\theta\mu}\int_u^\infty P(Y_1\gt y)\thinspace dy
$$

[Pareto 분포](pareto-distribution.md)처럼 $y\ge1$ 에서 $P(Y_1\gt y)=y^{-\alpha}$, $\alpha\gt1$ 이면 꼬리 적분은 다음과 같다.

$$
\int_u^\infty y^{-\alpha}\thinspace dy=\frac{u^{1-\alpha}}{\alpha-1}
$$

그래서 $\psi(u)$ 는 $u^{1-\alpha}$ 의 상수배로 줄어든다. 처음 자본을 두 배로 늘려도 파산 확률은 $2^{1-\alpha}$ 배로만 준다.

# 활용

- 보험료와 자본의 결정. 목표 파산 확률 $\varepsilon$ 에 대해 Lundberg 부등식에서 $u\ge\ln(1/\varepsilon)/R$ 이면 충분하다. 안전 부하 $\theta$ 를 올리면 $R$ 이 커져 필요한 자본이 준다.
- [대기행렬](queues.md). 보험금을 손님의 작업량, 보험료를 처리 속도로 바꾸면 $\psi(u)$ 는 [M/G/1 대기행렬](mg1-queue.md)의 정상 상태 대기 작업량이 $u$ 를 넘을 확률과 같다[^1].

[^1]: S. Asmussen, H. Albrecher, *Ruin Probabilities*, 2판, World Scientific, 2010, 1 장, 4 장, 10 장.

# 연관 문서

## 선수지식

- [Lévy 과정](levy-processes.md)
- [복합 Poisson 과정](compound-poisson-process.md)

## 더 알아보기

- [부분지수 분포](subexponential-distributions.md)

#probability #statistics
