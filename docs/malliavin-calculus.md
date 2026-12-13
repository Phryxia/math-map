# Malliavin 미적분

# 개요

**Malliavin 미적분(Malliavin calculus)** 은 [Brown 운동](brownian-motion.md)의 경로로 값이 정해지는 확률변수를 그 경로에 대해 미분하는 방법이다. 시각 $1$ 의 Brown 운동 값의 제곱 $B_1^2$ 을 지급하는 계약에서, 시각 $t$ 의 잡음이 조금 더 위로 튀었다면 지급액이 얼마나 달라지는지가 물음이다. 이 미분은 그 변화율을 확률변수로 주고, 변화율의 조건부 기댓값으로 [Martingale 표현 정리](martingale-representation-theorem.md)의 보유량을 계산한다.

# 직관

Martingale 표현 정리에서 $B_1^2=1+\int_0^12B_t\thinspace dB_t$ 였다. 시각 $t$ 에 Brown 운동을 $2B_t$ 단위 들고 있으면 시각 $1$ 에 지급액이 맞는다. 이 보유량은 Itô 공식으로 찾았다. 정리 자체는 보유량이 있다고만 하고 계산하는 방법은 주지 않는다.

보유량은 시각 $t$ 의 잡음 한 조각이 지급액을 얼마나 움직이는지를 잰다. 시각 $t$ 이후의 경로를 통째로 $\varepsilon$ 만큼 올리면 $B_1$ 은 $B_1+\varepsilon$ 이 되고 지급액은 다음만큼 바뀐다.

$$
(B_1+\varepsilon)^2-B_1^2=2B_1\varepsilon+\varepsilon^2
$$

$\varepsilon$ 으로 나누고 $\varepsilon\to 0$ 으로 보내면 변화율은 $2B_1$ 이다. 이 값은 시각 $1$ 에야 알 수 있으므로 시각 $t$ 의 보유량으로 쓸 수 없다. 시각 $t$ 까지의 경로를 알 때의 평균을 취하면 $\mathbb E\lbrack 2B_1\mid\mathcal F_t\rbrack=2B_t$ 이고, Itô 공식으로 찾은 보유량과 같다.

경로를 올렸을 때 확률변수가 바뀌는 비율을 Malliavin 미분이라 하고 $D_tF$ 로 쓴다. 보유량은 $D_tF$ 의 조건부 기댓값이다.

# 정의

## 매끄러운 확률변수

$T\gt 0$ 을 고정하고 $(\mathcal F_t)$ 를 Martingale 표현 정리의 Brown 여과라 하자. $h\in L^2\lbrack 0,T\rbrack$ 에 대해 $W(h)=\int_0^Th(s)\thinspace dB_s$ 로 둔다. $B_t=W(\mathbf 1_{\lbrack 0,t\rbrack})$ 이다.

**매끄러운 확률변수(smooth random variable)** 는 다음 꼴의 확률변수다.

$$
F=\varphi\bigl(W(h_1),\dots,W(h_n)\bigr)
$$

$\varphi$ 는 $\mathbb R^n$ 위의 무한 번 미분 가능한 함수이고, $\varphi$ 와 모든 편도함수가 다항식 이하로 자란다. 이런 $F$ 의 집합을 $\mathcal S$ 라 쓴다. $B_1^2$ 은 $n=1$, $h_1=\mathbf 1_{\lbrack 0,1\rbrack}$, $\varphi(x)=x^2$ 인 경우다.

## Malliavin 미분

$F\in\mathcal S$ 의 **Malliavin 미분(Malliavin derivative)** 은 다음 확률과정이다.

$$
D_tF=\sum_{i=1}^n\partial_i\varphi\bigl(W(h_1),\dots,W(h_n)\bigr)\thinspace h_i(t)
$$

$F=B_1^2$ 이면 $\varphi^\prime(x)=2x$ 이고 $t\le 1$ 에서 $h_1(t)=1$ 이므로 $D_tF=2B_1$ 이다. 직관 절의 계산과 같다. $F=W(h)$ 이면 $D_tF=h(t)$ 이고, 특히 $D_tB_s=\mathbf 1_{\lbrack 0,s\rbrack}(t)$ 다.

경로 $B$ 에 함수 $\varepsilon\int_0^tg(s)\thinspace ds$ 를 더했을 때 $F$ 의 변화율은 $\int_0^TD_tF\thinspace g(t)\thinspace dt$ 다. 직관 절에서 올린 것은 $g$ 가 시각 $t$ 근처에 몰린 경우다.

$\mathcal S$ 에 다음 노름을 주고 완비화한 공간을 $\mathbb D^{1,2}$ 라 쓴다.

$$
\Vert F\Vert_{1,2}^2=\mathbb E F^2+\mathbb E\int_0^T(D_tF)^2\thinspace dt
$$

$D$ 는 $\mathbb D^{1,2}$ 로 연속하게 확장된다. 확장이 잘 정의되는 것은 $D$ 가 닫을 수 있는 작용소(closable operator)이기 때문이고, 이것은 아래 쌍대식에서 증명된다.

## Skorokhod 적분

**Skorokhod 적분(Skorokhod integral)** $\delta$ 는 $D$ 의 수반 작용소다. 제곱적분 가능한 확률과정 $u$ 에 대해, 모든 $F\in\mathbb D^{1,2}$ 에서 다음을 만족하는 제곱적분 확률변수 $\delta(u)$ 가 있으면 그것이 $u$ 의 Skorokhod 적분이다.

$$
\mathbb E\int_0^TD_tF\thinspace u_t\thinspace dt=\mathbb E\bigl\lbrack F\thinspace\delta(u)\bigr\rbrack
$$

$u$ 가 적합 과정이면 $\delta(u)$ 는 [Itô 적분](ito-integral.md) $\int_0^Tu_t\thinspace dB_t$ 와 같다. $u=\mathbf 1_{\lbrack 0,1\rbrack}$ 이면 $\delta(u)=B_1$ 이고, 쌍대식은 $\mathbb E\int_0^1D_tF\thinspace dt=\mathbb E\lbrack FB_1\rbrack$ 이다. $F=B_1$ 이면 양변이 모두 $1$ 이다.

Skorokhod 적분은 적합하지 않은 과정도 적분한다. $t\le 1$ 에서 $u_t=B_1$ 이면 $u$ 는 시각 $t$ 에 아직 모르는 $B_1$ 을 쓰므로 Itô 적분이 정의되지 않지만, $\delta(u)=B_1^2-1$ 이다. 이 값은 아래 곱의 공식에서 계산한다.

# 성질

## 연쇄법칙과 곱의 공식

$\psi$ 가 유계 도함수를 갖는 $C^1$ 함수이고 $F\in\mathbb D^{1,2}$ 이면 $\psi(F)\in\mathbb D^{1,2}$ 이고 $D_t\psi(F)=\psi^\prime(F)D_tF$ 다. 매끄러운 확률변수에서는 보통 미분의 [연쇄법칙](chain-rule.md)이고, 일반적인 $F$ 는 극한으로 넘긴다.

$F\in\mathbb D^{1,2}$ 와 $h\in L^2\lbrack 0,T\rbrack$ 의 곱의 Skorokhod 적분은 다음이다.

$$
\delta(Fh)=F\thinspace W(h)-\int_0^TD_tF\thinspace h(t)\thinspace dt
$$

$F=B_1$, $h=\mathbf 1_{\lbrack 0,1\rbrack}$ 이면 $W(h)=B_1$ 이고 $t\le1$ 에서 $D_tB_1=1$ 이므로 다음이 나온다.

$$
\begin{aligned}
\delta(B_1\mathbf 1_{\lbrack 0,1\rbrack})
&=B_1\cdot B_1-\int_0^11\cdot1\thinspace dt\cr
&=B_1^2-1
\end{aligned}
$$

정의 절의 예와 같다. 둘째 항 때문에 적합하지 않은 피적분함수에서는 Itô 적분처럼 계산할 수 없다.

## Gauss 부분적분

쌍대식에 $F=f(B_1)$, $u=\mathbf 1_{\lbrack 0,1\rbrack}$ 을 넣으면 다음이 나온다.

$$
\mathbb E\lbrack f^\prime(B_1)\rbrack=\mathbb E\lbrack f(B_1)B_1\rbrack
$$

표준정규분포의 밀도 $\phi$ 가 $\phi^\prime(x)=-x\phi(x)$ 를 만족하므로 보통 부분적분으로도 나오는 식이다. [Stein 방법](stein-method.md)에서 정규분포의 Stein 작용소의 기댓값이 $0$ 이라는 식과 같다. 쌍대식은 유한 개 시각이 아니라 경로 전체의 함수에 대해 같은 꼴의 식을 준다.

## Clark–Ocone 공식

$F\in\mathbb D^{1,2}$ 이면 다음이 성립한다. 이것을 Clark–Ocone 공식(Clark–Ocone formula)이라 한다.

$$
F=\mathbb E F+\int_0^T\mathbb E\lbrack D_tF\mid\mathcal F_t\rbrack\thinspace dB_t
$$

증명의 요지. Martingale 표현 정리의 증명에 쓴 지수 확률변수 $\mathcal E(f)$ 에서 확인하고 극한으로 넘긴다. 연쇄법칙으로 $D_t\mathcal E(f)=\mathcal E(f)f(t)$ 이고, $\mathbb E\lbrack\mathcal E(f)\mid\mathcal F_t\rbrack=\mathcal E_t(f)$ 이므로 피적분함수는 $\mathcal E_t(f)f(t)$ 다. 이것은 표현 정리의 증명에서 구한 피적분함수와 같다.

$\mathcal E(f)$ 들의 일차결합은 $\mathbb D^{1,2}$ 에서 조밀하고 양변이 $\Vert\cdot\Vert_{1,2}$ 에 대해 연속이므로 공식이 전체에서 성립한다.

Itô 공식을 바로 쓸 수 없는 예로 최댓값 $M=\max_{s\le 1}B_s$ 가 있다. 최댓값에 이르는 시각 $\tau$ 는 거의 확실히 하나다. $t\le\tau$ 일 때 시각 $t$ 이후의 경로를 올리면 최댓값 지점도 함께 올라 $M$ 이 같은 만큼 오르고, $t\gt\tau$ 이면 최댓값 지점은 올린 부분 밖이라 $M$ 이 바뀌지 않는다. 그래서 $D_tM=\mathbf 1_{\lbrack 0,\tau\rbrack}(t)$ 이다.

시각 $t$ 까지의 최댓값을 $M_t$ 라 하자. $D_tM=1$ 은 $\tau\ge t$, 곧 시각 $t$ 이후에 경로가 $M_t$ 를 넘는다는 뜻이다. 그래서 보유량은 그 일이 일어날 조건부 확률이다. 남은 시간 $1-t$ 동안 Brown 운동이 현재 위치보다 $M_t-B_t$ 이상 올라갈 확률이고, 반사 원리(reflection principle)로 다음이 나온다. $\Phi$ 는 표준정규분포의 누적분포함수다.

$$
\mathbb E\lbrack D_tM\mid\mathcal F_t\rbrack=2\Bigl(1-\Phi\Bigl(\frac{M_t-B_t}{\sqrt{1-t}}\Bigr)\Bigr)
$$

## Wiener 혼돈에서의 꼴

대칭함수 $f\in L^2(\lbrack 0,T\rbrack^n)$ 에 대해 다음을 $n$ 겹 Wiener 적분이라 한다.

$$
I_n(f)=n!\int_0^T\int_0^{t_n}\cdots\int_0^{t_2}f(t_1,\dots,t_n)\thinspace dB_{t_1}\cdots dB_{t_n}
$$

Martingale 표현 정리의 Wiener 혼돈 전개로 $F=\sum_{n\ge 0}I_n(f_n)$ 이라 쓰면 $D$ 는 각 항에 다음과 같이 작용한다.

$$
D_tI_n(f_n)=n\thinspace I_{n-1}\bigl(f_n(\cdot,t)\bigr)
$$

$F\in\mathbb D^{1,2}$ 일 필요충분조건은 다음 합이 유한한 것이다.

$$
\mathbb E\int_0^T(D_tF)^2\thinspace dt=\sum_{n\ge 1}n\thinspace n!\thinspace\Vert f_n\Vert^2
$$

$T=1$ 이면 $B_1^2=1+I_2(f_2)$ 이고 $f_2$ 는 $\lbrack 0,1\rbrack^2$ 에서 $1$ 이다. 위 식으로 $D_tB_1^2=2I_1(\mathbf 1_{\lbrack 0,1\rbrack})=2B_1$ 이고, 정의 절의 값과 같다. 합 쪽에서는 $n=2$ 항만 남아 $2\cdot2!\cdot1=4$ 이고, 왼쪽은 $\mathbb E\int_0^1(2B_1)^2\thinspace dt=4$ 로 맞는다.

$n$ 번째 혼돈 위에서 $\delta D$ 는 $n$ 을 곱하는 작용소다. $L=-\delta D$ 를 Ornstein–Uhlenbeck 작용소(Ornstein–Uhlenbeck operator)라 한다. $F=f(B_1)$ 이면 $DF=f^\prime(B_1)\mathbf 1_{\lbrack 0,1\rbrack}$ 이고, 곱의 공식에 $f^\prime(B_1)$ 을 넣으면 다음이 나온다.

$$
\begin{aligned}
\delta DF&=f^\prime(B_1)B_1-\int_0^1f^{\prime\prime}(B_1)\thinspace dt\cr
LF&=f^{\prime\prime}(B_1)-B_1f^\prime(B_1)
\end{aligned}
$$

우변은 $\theta=1$, $\sigma=\sqrt2$ 인 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)의 생성자 $f^{\prime\prime}-xf^\prime$ 을 $B_1$ 에서 계산한 값이다.

## 밀도의 존재

$F\in\mathbb D^{1,2}$ 이고 $\int_0^T(D_tF)^2\thinspace dt\gt 0$ 이 거의 확실히 성립하면 $F$ 의 분포는 Lebesgue 측도에 대해 절대연속이다. 이것이 Bouleau–Hirsch 판정법(Bouleau–Hirsch criterion)이다[^2]. $F=B_1^2$ 이면 이 적분이 $4B_1^2$ 이고 $B_1=0$ 일 확률이 $0$ 이므로 $F$ 는 밀도를 갖는다. 상수 $F$ 는 $D_tF=0$ 이고 분포가 한 점에 몰려 밀도가 없다.

확률변수 여럿 $F=(F^1,\dots,F^m)$ 에 대해서는 다음 행렬을 **Malliavin 공분산 행렬(Malliavin covariance matrix)** 이라 한다.

$$
\gamma_{ij}=\int_0^TD_tF^i\thinspace D_tF^j\thinspace dt
$$

$\gamma$ 가 거의 확실히 가역이면 $F$ 의 결합분포는 밀도를 갖는다. $F$ 가 모든 차수로 Malliavin 미분 가능하고 $\det\gamma$ 의 역수가 모든 차수의 적률을 가지면 그 밀도는 매끄럽다[^2].

# 활용

## Hörmander 정리의 확률적 증명

Malliavin 은 [확률미분방정식](stochastic-differential-equations.md)의 해 $X_t$ 에 Malliavin 공분산 행렬을 써서, 벡터장들이 [Hörmander 정리](hormander-theorem.md)의 괄호 조건을 만족하면 $X_t$ 가 매끄러운 밀도를 갖는다는 것을 증명했다[^1]. 괄호 조건은 확산 벡터장들과, 그것들과 표류 벡터장의 거듭된 Lie 괄호가 각 점에서 모든 방향을 생성한다는 조건이다. 그 밀도는 [Fokker–Planck 방정식](fokker-planck.md)의 해이므로, 이 결과로 편미분방정식의 준타원성 정리(hypoellipticity theorem)가 확률론의 방법으로 다시 증명된다.

## 옵션 민감도의 계산

[Black–Scholes 방정식](black-scholes-equation.md)의 모형에서 할인을 빼면 주가는 다음과 같다.

$$
S_T=S_0\exp\bigl((r-\sigma^2/2)T+\sigma B_T\bigr)
$$

$S_T$ 는 $S_0$ 에 비례하므로 $S_0$ 로 미분하면 $f^\prime(S_T)S_T/S_0$ 가 나온다. 한편 $t\le T$ 에서 $D_tf(S_T)=f^\prime(S_T)\sigma S_T$ 이므로, $f^\prime(S_T)S_T$ 를 Malliavin 미분의 시간 평균으로 바꿔 쓰고 쌍대식에 $u=\mathbf 1_{\lbrack 0,T\rbrack}$ 를 넣는다.

$$
\begin{aligned}
\frac{\partial}{\partial S_0}\mathbb E\lbrack f(S_T)\rbrack
&=\frac{1}{S_0}\mathbb E\lbrack f^\prime(S_T)S_T\rbrack\cr
&=\frac{1}{S_0\sigma T}\mathbb E\int_0^TD_tf(S_T)\thinspace dt\cr
&=\frac{1}{S_0\sigma T}\mathbb E\lbrack f(S_T)B_T\rbrack
\end{aligned}
$$

우변에는 $f$ 의 도함수가 없다. 그래서 $f$ 가 계단함수인 디지털 옵션에서도 Monte Carlo 표본평균으로 민감도를 추정한다[^3].

## 4차 적률 정리

$n\ge 2$ 를 고정하고 $F_k$ 가 $n$ 번째 혼돈에 들고 $\mathbb E F_k^2\to 1$ 이면, $F_k$ 가 표준정규분포로 분포수렴할 필요충분조건은 $\mathbb E F_k^4\to 3$ 이다. 이것이 Nualart–Peccati 의 [4차 적률 정리](fourth-moment-theorem.md)다[^4]. Nourdin 과 Peccati 는 Stein 방정식과 Malliavin 미분을 결합해 $F$ 와 정규분포의 [전변동거리](total-variation-distance.md)를 $\sqrt{\mathbb E F^4-3}$ 의 상수배로 위에서 눌렀다.

[^1]: P. Malliavin, "Stochastic calculus of variation and hypoelliptic operators", Proceedings of the International Symposium on Stochastic Differential Equations (Kyoto, 1976), Wiley (1978), 195–263.
[^2]: D. Nualart, *The Malliavin Calculus and Related Topics*, 2nd ed., Springer (2006), §2.1.
[^3]: E. Fournié, J.-M. Lasry, J. Lebuchoux, P.-L. Lions, N. Touzi, "Applications of Malliavin calculus to Monte Carlo methods in finance", Finance and Stochastics 3 (1999), 391–412.
[^4]: D. Nualart, G. Peccati, "Central limit theorems for sequences of multiple stochastic integrals", Annals of Probability 33 (2005), 177–193.

# 연관 문서

## 선수지식

- [Martingale 표현 정리](martingale-representation-theorem.md)

## 더 알아보기

- [4차 적률 정리](fourth-moment-theorem.md)
- [Hörmander 정리](hormander-theorem.md)

#probability #analysis #functional_analysis
