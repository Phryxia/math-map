# Martingale 표현 정리

# 개요

**Martingale 표현 정리(martingale representation theorem)** 는 [Brown 운동](brownian-motion.md)의 경로로 값이 정해지는 확률변수가 모두 상수와 Brown 운동에 대한 확률적분의 합으로 쓰인다는 정리다. 시각 $1$ 에 Brown 운동 값의 제곱 $B_1^2$ 을 지급하는 계약을 팔았다고 하자. 매 순간 Brown 운동을 몇 단위 들고 있으면 시각 $1$ 에 지급액이 정확히 맞는지가 물음이다. 이 정리는 그런 보유량이 늘 존재하고 하나뿐임을 보이고, 보유량은 조건부 기댓값의 변화로 계산한다.

# 직관

$B_1^2$ 에 [Itô 적분](ito-integral.md)의 Itô 공식을 쓰면 다음이 나온다.

$$
B_1^2=1+\int_0^12B_s\thinspace dB_s
$$

상수 $1$ 은 $\mathbb E B_1^2$ 이다. 시각 $s$ 에 Brown 운동을 $2B_s$ 단위 들고 있으면 손익이 $\int_0^12B_s\thinspace dB_s$ 이므로, 처음에 $1$ 을 받고 이 보유량을 따르면 시각 $1$ 에 $B_1^2$ 이 남는다.

$B_1^2$ 은 Itô 공식을 바로 쓸 수 있는 꼴이었다. 일반적인 확률변수 $F$ 에서는 시각 $t$ 까지 본 정보 $\mathcal F_t$ 로 $F$ 를 예측한 조건부 기댓값 $M_t=\mathbb E\lbrack F\mid\mathcal F_t\rbrack$ 을 만들고 $dM_t$ 를 계산한다. $F=e^{B_1}$ 이면 $B_1-B_t$ 가 $\mathcal F_t$ 와 독립이고 분산이 $1-t$ 인 정규분포이므로 다음과 같다.

$$
\begin{aligned}
M_t&=e^{B_t}\thinspace\mathbb E\lbrack e^{B_1-B_t}\rbrack\cr
&=e^{B_t+(1-t)/2}
\end{aligned}
$$

$M_t$ 를 $t$ 와 $B_t$ 의 함수로 보면 $B_t$ 로 한 번, 두 번 미분해도 $M_t$ 이고 $t$ 로 미분하면 $-\tfrac12M_t$ 다. Itô 공식에 넣으면 다음이 나온다.

$$
\begin{aligned}
dM_t&=M_t\thinspace dB_t+\tfrac12M_t\thinspace dt-\tfrac12M_t\thinspace dt\cr
&=M_t\thinspace dB_t
\end{aligned}
$$

둘째 항은 Itô 공식의 2계 도함수 보정이고 셋째 항은 시간 미분이다. 둘이 지워져 $dt$ 항이 없다. 시각 $0$ 의 값 $M_0=e^{1/2}$ 에서 적분하면 다음과 같다.

$$
e^{B_1}=e^{1/2}+\int_0^1M_s\thinspace dB_s
$$

그래서 보유량은 $M_s$ 다. 두 예 모두 $dM$ 에 $dt$ 항이 없고 $dB$ 항만 남았다. 모든 $F$ 에 대해 이렇게 되는지, 곧 조건부 기댓값이 늘 $dB$ 항만으로 움직이는지가 이 정리의 내용이다.

# 정의

## Brown 여과

$B$ 를 확률공간 $(\Omega,\mathcal F,\Pr)$ 위의 표준 Brown 운동이라 하자. $\mathcal F_t$ 는 $B_s$ ($s\le t$) 의 값으로 정해지는 사건 전체에 확률 $0$ 인 사건을 더해 만든 $\sigma$-대수이고, 족 $(\mathcal F_t)$ 를 **Brown 여과(Brownian filtration)** 라 한다. 직관 절의 $B_1^2$ 과 $e^{B_1}$ 은 $\mathcal F_1$-가측이다. 독립인 동전 하나의 결과는 $\mathcal F_1$-가측이 아니다.

## 정리의 진술

$T\gt 0$ 이고 $F$ 가 $\mathbb E F^2\lt\infty$ 인 $\mathcal F_T$-가측 확률변수이면, $\mathbb E\int_0^TH_s^2\thinspace ds\lt\infty$ 인 적합 과정 $H$ 가 존재해 다음이 성립한다.

$$
F=\mathbb E F+\int_0^TH_s\thinspace dB_s
$$

$H$ 는 $ds\otimes d\Pr$ 거의 어디서나 하나로 정해진다. 직관 절의 예에서 $F=B_1^2$ 이면 $H_s=2B_s$, $F=e^{B_1}$ 이면 $H_s=e^{B_s+(1-s)/2}$ 다.

$F$ 대신 [martingale](martingales.md) $M_t=\mathbb E\lbrack F\mid\mathcal F_t\rbrack$ 로 쓰면 $M_t=M_0+\int_0^tH_s\thinspace dB_s$ 다. Brown 여과에 대한 제곱적분 가능 martingale 은 모두 이 꼴이다.

# 성질

## 증명의 요지

결정적 함수 $f\in L^2\lbrack 0,T\rbrack$ 마다 다음 확률변수를 잡는다.

$$
\mathcal E(f)=\exp\Bigl(\int_0^Tf(s)\thinspace dB_s-\frac12\int_0^Tf(s)^2\thinspace ds\Bigr)
$$

$\mathcal E_s(f)$ 를 위 식의 두 적분 구간을 $\lbrack 0,s\rbrack$ 로 줄인 것이라 하자. 직관 절의 $e^{B_1}$ 과 같은 계산으로 $d\mathcal E_s(f)=\mathcal E_s(f)f(s)\thinspace dB_s$ 이고, 시각 $0$ 의 값이 $1$ 이므로 다음이 성립한다.

$$
\mathcal E(f)=1+\int_0^T\mathcal E_s(f)f(s)\thinspace dB_s
$$

그래서 $\mathcal E(f)$ 들의 일차결합은 표현을 갖는다.

$\mathbb E F^2\lt\infty$ 인 $F$ 가 모든 $\mathcal E(f)$ 와 직교하면 $F=0$ 이다. 시각 $t_1\lt\dots\lt t_n$ 에서 끊기는 계단함수 $f$ 를 넣으면 $\int f\thinspace dB$ 는 $B_{t_i}$ 들의 일차결합이 되고, $\mathcal E(f)$ 는 상수 곱하기 $\exp(\sum_ic_iB_{t_i})$ 꼴이다. 직교 조건은 모든 계수 $c_i$ 에서 다음이 성립한다는 뜻이다.

$$
\mathbb E\Bigl\lbrack F\exp\Bigl(\sum_{i=1}^nc_iB_{t_i}\Bigr)\Bigr\rbrack=0
$$

이 값은 $(B_{t_1},\dots,B_{t_n})$ 의 분포에 $F$ 의 조건부 기댓값을 가중치로 준 측도의 Laplace 변환이므로, 그 조건부 기댓값이 $0$ 이다. 시각을 늘려 가면 $F$ 자체가 $0$ 이다. 그래서 일차결합은 $L^2(\mathcal F_T)$ 에서 조밀하다.

표현을 갖는 $F$ 의 집합은 닫힌 부분공간이다. 다음 Itô 등거리 때문에 $F$ 들이 $L^2$ 에서 수렴하면 피적분함수 $H$ 들도 수렴하기 때문이다.

$$
\mathbb E\Bigl(\int_0^TH\thinspace dB\Bigr)^2=\mathbb E\int_0^TH^2\thinspace ds
$$

조밀한 닫힌 부분공간은 전체이므로 모든 $F$ 가 표현을 갖는다. $H$ 의 유일성도 Itô 등거리에서 나온다.

## 연속성

Brown 여과에 대한 martingale 은 모두 연속인 판본을 갖는다. 제곱적분 가능한 것은 정리에서 확률적분으로 쓰이고, 확률적분은 시간에 대해 연속이다. 적분 가능하기만 한 martingale 은 제곱적분 가능한 것들로 근사해 같은 결론을 얻는다. 일반 여과에서는 [Poisson 과정](poisson-process.md) $N$ 으로 만든 $N_t-\lambda t$ 처럼 도약하는 martingale 이 있다.

## Clark–Ocone 공식

정리는 $H$ 가 존재한다고만 말한다. **Clark–Ocone 공식(Clark–Ocone formula)** 은 $H$ 를 계산한다.

$$
H_t=\mathbb E\lbrack D_tF\mid\mathcal F_t\rbrack
$$

$D_tF$ 는 [Malliavin 미적분](malliavin-calculus.md)의 Malliavin 미분(Malliavin derivative)이다. 매끄러운 함수 $\varphi$ 로 $F=\varphi(B_{t_1},\dots,B_{t_n})$ 이면 $D_tF$ 는 $t\le t_i$ 인 $i$ 에 대한 편미분 $\partial_i\varphi(B_{t_1},\dots,B_{t_n})$ 의 합이다.

$F=B_1^2$ 이면 $D_tF=2B_1$ 이고 $H_t=\mathbb E\lbrack 2B_1\mid\mathcal F_t\rbrack=2B_t$ 다. $F=e^{B_1}$ 이면 $D_tF=e^{B_1}$ 이고 $H_t=e^{B_t+(1-t)/2}$ 다. 두 값이 직관 절의 계산과 같다.

## Wiener 혼돈 전개

표현 정리를 $H$ 에 거듭 쓰면 $F$ 는 상수, 한 겹 적분, 두 겹 반복 적분 등의 합으로 쓰인다. 이것을 **Wiener 혼돈 전개(Wiener chaos expansion)** 라 하고, $n$ 겹 반복 적분으로 쓰이는 확률변수의 공간을 $n$ 번째 혼돈이라 한다. $T=1$ 이고 피적분함수가 모두 $1$ 이면 $n$ 겹 반복 적분의 $n!$ 배는 [Hermite 다항식](hermite-polynomials.md) $He_n(B_1)$ 이다. $n=2$ 이면 $2\int_0^1B_s\thinspace dB_s=B_1^2-1$ 이 그 예다.

## 여과의 조건

여과가 Brown 운동만으로 만들어지지 않으면 정리가 성립하지 않는다. $\xi$ 가 $B$ 와 독립이고 $\pm 1$ 을 반씩 갖는 확률변수이며 $\mathcal F_0$ 에 들어 있다고 하자. $\mathbb E\xi=0$ 이므로 표현이 있다면 다음 꼴이다.

$$
\xi=\int_0^TH\thinspace dB
$$

양변에 $\xi$ 를 곱해 기댓값을 취하면 좌변은 $\mathbb E\xi^2=1$ 이다. 우변은 $\xi$ 가 $\mathcal F_0$ 에 들어 있어 적분 안으로 들어가고 $\mathbb E\int_0^T\xi H\thinspace dB=0$ 이다. 모순이므로 표현이 없다.

$d$ 차원 Brown 운동 $B^1,\dots,B^d$ 의 여과에서는 $H$ 가 $d$ 개 성분을 갖고 다음처럼 쓰인다.

$$
F=\mathbb E F+\sum_{i=1}^d\int_0^TH^i\thinspace dB^i
$$

# 활용

## 완비 시장과 복제

[Black–Scholes 방정식](black-scholes-equation.md)의 모형에서 할인한 주가는 위험중립측도 아래 Brown 운동의 확률적분이다. 만기 지급액 $F$ 의 할인값에 표현 정리를 쓰면 주식 보유량이 나오고, 그 보유량으로 $F$ 가 복제된다. 모든 지급액이 복제되는 시장을 완비 시장(complete market)이라 하고, 복제 비용이 하나뿐이어서 가격이 하나로 정해진다.

## 측도변환의 꼴

$\mathbb Q$ 가 $\Pr$ 와 동치인 확률측도이면 밀도 martingale $Z_t=\mathbb E\lbrack d\mathbb Q/d\Pr\mid\mathcal F_t\rbrack$ 은 양수이고 표현 정리로 $dZ_t=H_t\thinspace dB_t$ 다. $Z$ 가 양수이므로 $\theta=H/Z$ 로 나눌 수 있고, 그러면 $dZ=Z\theta\thinspace dB$ 다. 이 방정식의 해는 직관 절의 $e^{B_1}$ 처럼 지수 martingale 이다. 그래서 Brown 여과 위의 동치 측도변환은 모두 [Girsanov 정리](girsanov.md)가 다루는 꼴이다.

## 후방 확률미분방정식

[확률미분방정식](stochastic-differential-equations.md)에서 시작값 대신 종점 값 $\xi$ 를 주고 다음을 만족하는 적합 과정의 쌍 $(Y,Z)$ 를 구하는 문제를 [후방 확률미분방정식](backward-sdes.md)(backward stochastic differential equation)이라 한다.

$$
\begin{aligned}
-dY_t&=g(t,Y_t,Z_t)\thinspace dt-Z_t\thinspace dB_t\cr
Y_T&=\xi
\end{aligned}
$$

종점에서 거꾸로 풀되 $Y$ 가 미래를 보지 않아야 하므로, 그 제약을 맞추는 몫으로 $Z$ 가 붙는다. $g=0$ 이면 $Y_t=\mathbb E\lbrack\xi\mid\mathcal F_t\rbrack$ 이고 $Z$ 는 표현 정리의 $H$ 다. 일반적인 $g$ 에 대한 해의 존재는 이 경우를 Picard 반복에 넣어 증명한다[^1].

[^1]: É. Pardoux, S. Peng, "Adapted solution of a backward stochastic differential equation", Systems & Control Letters 14 (1990), 55–61.

# 연관 문서

## 선수지식

- [Itô 적분](ito-integral.md)

## 더 알아보기

- [Malliavin 미적분](malliavin-calculus.md)
- [후방 확률미분방정식](backward-sdes.md)

#probability #analysis #measure_theory
