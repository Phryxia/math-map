# Feynman–Kac 공식

# 개요

**Feynman–Kac 공식(Feynman–Kac formula)** 은 열이 퍼지는 꼴의 편미분방정식의 해를 무작위로 움직이는 입자에 대한 평균으로 쓰는 공식이다. 막대의 한 점에서 시간 $t$ 뒤의 온도를 알려면 [열방정식](heat-equation.md)을 풀어야 하지만, 그 점에서 출발해 시간 $t$ 동안 무작위로 돌아다닌 입자가 닿은 곳의 처음 온도를 평균해도 같은 값이 나온다. Feynman–Kac 공식은 해에 [Itô 공식](ito-integral.md)을 적용해 이 대응을 증명하고, 방정식을 푸는 대신 경로를 뽑아 평균해 해의 값을 얻거나 반대로 기댓값을 방정식으로 계산하게 한다.

# 직관

방정식의 해를 $u(t,x)$ 라 하고, 표류 $b$ 와 변동성 $\sigma$ 를 갖는 확산 과정 $X$ 를 따라 $u(t,X_t)$ 를 본다. Itô 공식이 이 값의 변화를 $dt$ 에 비례하는 표류 항과 $dB_t$ 에 비례하는 요동 항으로 나눈다.

$$
\begin{aligned}
du(t,X_t)=&\Bigl(\partial_tu+b\thinspace\partial_xu+\tfrac12\sigma^2\partial_x^2u\Bigr)dt\cr
&+\sigma\thinspace\partial_xu\thinspace dB_t
\end{aligned}
$$

첫 줄의 괄호 안은 풀려는 방정식의 좌변이다. $u$ 가 해이면 이 괄호가 0 이므로 표류가 사라지고 $u(t,X_t)$ 가 martingale 이 된다. martingale 의 기댓값은 시간에 무관하므로 지금 값과 만기 값의 기댓값이 같다.

$$
\begin{aligned}
u(t,x)&=\mathbb E\bigl\lbrack u(T,X_T)\mid X_t=x\bigr\rbrack\cr
&=\mathbb E\bigl\lbrack\varphi(X_T)\mid X_t=x\bigr\rbrack
\end{aligned}
$$

만기 조건 $u(T,\cdot)=\varphi$ 를 알면 오른쪽은 계산 가능한 기댓값이고, 방정식을 푸는 일이 경로를 뽑아 평균하는 일이 된다.

예를 들어 $b=0$, $\sigma=1$ 이면 $X$ 는 Brown 운동이고 방정식은 $\partial_tu+\tfrac12\partial_x^2u=0$ 이다. 만기 $T=1$ 의 값이 $\varphi(x)=x^2$ 일 때 $t=0$, $x=2$ 에서 출발한 입자는 $X_1=2+B_1$ 에 닿으므로, 해는 $\mathbb E(2+B_1)^2=4+1=5$ 다. 퍼지는 입자가 평균 제곱을 분산 $1$ 만큼 키운 것이다.

# 정의

## 생성원

$d$ 차원 확산 과정을 다음 식으로 둔다. $b$ 는 길이 $d$ 의 벡터, $\sigma$ 는 $d$ 행 행렬이고 $B$ 는 Brown 운동이다.

$$
dX_t=b(t,X_t)\thinspace dt+\sigma(t,X_t)\thinspace dB_t
$$

확산 행렬을 $a=\sigma\sigma^{\mathsf T}$ 로 두고, 그 $(i,j)$ 성분을 $a_{ij}$ 라 쓴다. 이 과정의 **생성원(generator)** 을 다음 이차 미분연산자로 정의한다.

$$
\mathcal L_t f(x)=\sum_ib_i(t,x)\thinspace\partial_if(x)+\frac12\sum_{i,j}a_{ij}(t,x)\thinspace\partial_i\partial_jf(x)
$$

생성원은 $f(X_t)$ 의 기댓값이 짧은 시간 동안 변하는 속도다. 첫 합은 표류를 따라 움직인 만큼의 변화이고, 둘째 합은 요동 때문에 생기는 이차 변화의 평균이다.

$X$ 가 표준 [Brown 운동](brownian-motion.md)이면 $b=0$, $a$ 는 단위행렬이어서 $\mathcal L = \tfrac12\Delta$ 이고, 열방정식과 Brown 운동이 이 등식으로 대응한다. $b(x)=-x$, $\sigma=1$ 인 1 차원 확산이면 $\mathcal Lf=-xf'+\tfrac12f''$ 다.

## Feynman–Kac 공식

함수 $c \ge 0$ 와 $g$ 가 주어졌을 때 다음 종단값 문제를 본다. $c$ 는 소멸률, $g$ 는 시간당 더해지는 원천이다.

$$
\begin{aligned}
\partial_tu+\mathcal L_tu-c(t,x)\thinspace u+g(t,x)&=0\cr
u(T,x)&=\varphi(x)
\end{aligned}
$$

적절한 정칙성과 성장 조건 아래에서 해는 다음과 같다. 시각 $t$ 에서 $s$ 까지의 소멸 인자를 $D(t,s)$ 로 먼저 정한다.

$$
\begin{aligned}
D(t,s)&=\exp\Bigl(-\int_t^sc(r,X_r)\thinspace dr\Bigr)\cr
u(t,x)&=\mathbb E^{t,x}\Bigl\lbrack\varphi(X_T)D(t,T)+\int_t^Tg(r,X_r)D(t,r)\thinspace dr\Bigr\rbrack
\end{aligned}
$$

$\mathbb E^{t,x}$ 는 $X_t = x$ 에서 출발한 확산에 대한 기댓값이다. 첫 항은 만기 값을 만기까지의 소멸 인자로 줄인 것이고, 둘째 항은 도중의 각 시각 $r$ 에 받은 원천 $g$ 를 그 시각까지의 소멸 인자로 줄여 더한 것이다.

$c = g = 0$ 이면 $u(t,x)=\mathbb E^{t,x}\lbrack\varphi(X_T)\rbrack$ 다. $X$ 가 1 차원 Brown 운동이고 $\varphi(x)=x^2$ 이면 $u(t,x)=\mathbb E\lbrack(x+B_{T-t})^2\rbrack=x^2+(T-t)$ 이다. $\partial_tu=-1$, $\tfrac12\partial_x^2u=1$ 이어서 합이 0 으로 방정식을 만족한다.

소멸 인자 $D$ 는 생존 확률이다. 입자가 위치 $x$ 에서 단위 시간당 비율 $c(x)$ 로 사라진다고 하면 만기까지 남을 확률이 이 지수이고, 해는 남은 입자만 센 기댓값이다. $c=0.05$ 로 일정하고 $T-t=2$ 이면 $D=e^{-0.1}\approx 0.905$ 로 입자의 약 90.5 퍼센트가 남는다. 금융에서는 같은 인자가 할인 계수이며, 이자율 $r$ 로 할인하는 것과 비율 $r$ 로 소멸하는 것이 수식에서 구별되지 않는다.

## 시간 방향

방정식은 종단 조건에서 과거로 푼다. $v(t,x) = u(T-t,x)$ 로 시간을 뒤집으면 $\partial_tv=-\partial_tu$ 이므로 초깃값 문제 $\partial_tv = \mathcal Lv$ 가 된다. 기댓값 $u(t,x)$ 는 시각 $T$ 의 값 $\varphi$ 로 시각 $t$ 의 값을 정하므로 종단값 문제로 쓴다.

# 성질

## 증명

$c = g = 0$ 인 경우로 보인다. $u$ 가 해이고 충분히 매끄럽다고 가정한다. $Y_s = u(s,X_s)$ 에 Itô 공식을 적용하면 다음이 나온다.

$$
\begin{aligned}
dY_s&=\bigl(\partial_su+\mathcal L_su\bigr)(s,X_s)\thinspace ds+\bigl(\nabla u\bigr)^{\mathsf T}\sigma\thinspace dB_s\cr
&=\bigl(\nabla u\bigr)^{\mathsf T}\sigma\thinspace dB_s
\end{aligned}
$$

둘째 줄은 방정식 $\partial_su+\mathcal L_su=0$ 으로 첫 항을 지운 것이다. 양변을 $t$ 에서 $T$ 까지 적분하고 기댓값을 취하면 확률적분의 기댓값이 0 이므로 다음을 얻는다.

$$
\mathbb E^{t,x}\lbrack u(T,X_T)\rbrack=u(t,x)
$$

여기에 $u(T,\cdot)=\varphi$ 를 대입하면 된다.

일반적인 $c$ 와 $g$ 에 대해서는 소멸 인자를 곱하고 원천을 쌓은 양을 $Y_s$ 로 잡는다.

$$
Y_s = u(s,X_s)D(t,s) + \int_t^s g(r,X_r)D(t,r)\thinspace dr
$$

$D(t,s)$ 를 $s$ 로 미분하면 $-c(s,X_s)D(t,s)$ 이다. 곱의 미분으로 $Y$ 의 표류를 모으면 다음과 같다.

$$
\begin{aligned}
dY_s&=D(t,s)\bigl(\partial_su+\mathcal L_su-cu+g\bigr)(s,X_s)\thinspace ds\cr
&\quad+D(t,s)\bigl(\nabla u\bigr)^{\mathsf T}\sigma\thinspace dB_s
\end{aligned}
$$

첫 줄의 괄호가 방정식의 좌변이므로 0 이다. 그래서 $Y_t=u(t,x)$ 와 $\mathbb E^{t,x}Y_T$ 가 같고, $Y_T$ 에 $u(T,\cdot)=\varphi$ 를 넣으면 위 공식이 된다.

## 정리의 범위

위 논증은 해가 존재하고 매끄럽다는 가정 아래 그 해가 기댓값과 같음을 보이는 검증 정리이며, 존재 정리가 아니다. 확률적분의 기댓값이 0 이라는 단계에는 $\nabla u$ 의 적분가능성 조건이 필요하다.

기댓값으로 정의된 함수가 방정식을 만족한다는 역방향은 별도의 논증이고 확산이 퇴화하지 않는다는 조건이 든다. 확산 행렬 $a=\sigma\sigma^{\mathsf T}$ 가 일정하게 양정의면 열방정식의 매끄럽게 하는 성질로 기댓값이 매끄러워진다. 퇴화하면 기댓값은 잘 정의되지만 점성 해(viscosity solution)의 의미에서만 방정식을 만족할 수 있다.

## Kolmogorov 방정식과의 관계

$\varphi$ 를 집합 $A$ 의 지시함수로 두면 $u(t,x) = \Pr(X_T \in A \mid X_t = x)$ 이므로 Feynman–Kac 공식은 전이확률이 만족하는 Kolmogorov 후방방정식의 일반화다. 전이밀도가 도착점에 대해 만족하는 방정식이 전방방정식, 곧 [Fokker–Planck 방정식](fokker-planck.md)이며 생성원의 수반연산자 $\mathcal L^{\ast}$ 를 쓴다.

| 대상 | 방정식 | 변수 |
|---|---|---|
| 기댓값 $u(t,x)$ | $\partial_tu+\mathcal Lu=0$ | 출발점, 시간을 거슬러 |
| 밀도 $p(t,y)$ | $\partial_tp=\mathcal L^{\ast}p$ | 도착점, 시간 순으로 |

## 확률적 표현의 귀결

방정식의 성질 몇 가지가 기댓값 표현에서 바로 나온다.

- 최대원리. $\varphi \le M$ 이고 $c \ge 0$ 이며 $g = 0$ 이면 $D\le 1$ 이므로 기댓값도 $M$ 이하다.
- 비음성. $\varphi \ge 0$ 이고 $g\ge 0$ 이면 $u \ge 0$ 이다. 음이 아닌 값의 기댓값은 음수가 될 수 없다.
- 비교원리. 같은 $c$ 와 $g$ 에서 $\varphi_1 \le \varphi_2$ 이면 $u_1 \le u_2$ 다.

편미분방정식 쪽에서 따로 증명하는 이 정리들이 확률 표현에서는 기댓값의 단조성으로 나온다.

## 이산 대응

[무작위 걷기](random-walks.md)와 [조화함수](harmonic-functions.md) 사이에 같은 구조가 있다. 격자에서 $u(x)$ 가 이웃 평균과 같다는 이산 Laplace 방정식은 $u(X_n)$ 이 martingale 이라는 것과 동치이고, 경계값 문제의 해는 경계에 처음 닿는 지점에서의 경계값의 기댓값이다.

$\lbrace 0,1,\dots,4\rbrace$ 에서 양 끝 경계값이 $u(0)=0$, $u(4)=1$ 이면 해는 $u(x)=x/4$ 이고, 이는 $x$ 에서 출발한 걷기가 $0$ 보다 $4$ 에 먼저 닿을 확률이다. Feynman–Kac 공식은 이 관찰의 연속시간 판이고 소멸항이 있는 경우까지 다룬다.

# 활용

## Black–Scholes 방정식과 위험중립 가격

[Black–Scholes 방정식](black-scholes-equation.md)의 좌변은 표류가 $rs$ 이고 소멸항이 $-r$ 인 작용소다. 위 정리가 그 해를 할인된 보수의 위험중립 기댓값으로 주고, 좌변의 $-rV$ 가 우변의 할인 계수에, 좌변의 표류 $rs$ 가 위험중립측도의 표류에 대응한다. 실제 측도의 표류 $\mu$ 에서 위험중립측도의 표류 $r$ 로 바꾸는 측도 변환은 [Girsanov 정리](girsanov.md)로 정해진다.

경로에 의존하는 지급이나 고차원 바스켓에서는 기댓값 쪽이, 조기 행사가 있는 [미국형 옵션](american-options.md)에서는 방정식 쪽이 유리하다.

## 고차원 방정식의 Monte Carlo 해법

수십에서 수백 차원의 포물형 방정식은 격자법으로 다룰 수 없다. 특정 지점의 값만 필요하면 경로를 뽑아 평균하는 방법이 차원의 저주를 우회한다.

유한차분법은 각 축을 $N$ 등분하므로 $d$ 차원에서 격자점이 $N^d$ 개이고, $N=100$, $d=10$ 이면 $10^{20}$ 개가 되어 계산이 불가능하다. Monte Carlo 오차는 경로 수 $M$ 에 대해 $1/\sqrt{M}$ 에 비례해 차원에 직접 의존하지 않는다. 경로 $10^6$ 개면 표준오차가 보수의 표준편차의 $0.001$ 배다.

두 방법이 주는 것도 다르다. 유한차분법은 모든 격자점의 해를 한 번에 주고 Monte Carlo 는 지정한 한 점 $(t,x)$ 의 해만 준다.

신경망으로 해를 근사하면서 확률 표현을 손실함수로 쓰는 방법도 있다. [후방 확률미분방정식](backward-sdes.md)으로 정식화한 deep BSDE(backward stochastic differential equation) 계열이 그 예다.

## 물리에서의 기원

Feynman 의 경로적분은 양자역학의 전파자를 경로에 대한 합으로 쓴다. 시간을 허수로 돌리면 진동하는 위상이 감쇠하는 지수가 되어 다룰 수 있는 측도가 되고, 그 결과가 Kac 의 정리다. 격자 양자색역학의 Monte Carlo 계산이 이 허수시간 회전을 쓴다.

소멸항 $c$ 를 위치에너지로 두면 Schrödinger 연산자의 [스펙트럼](unbounded-operators.md)을 확산 과정의 기댓값으로 연구할 수 있고, 바닥상태 에너지가 큰 시간 극한의 지수 감쇠율로 나온다.

# 연관 문서

## 선수지식

- [확률미분방정식](stochastic-differential-equations.md)
- [Girsanov 정리](girsanov.md)

## 더 알아보기

- [Black–Scholes 방정식](black-scholes-equation.md)
- [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)

#probability #analysis #theorem
