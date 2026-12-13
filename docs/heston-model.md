# Heston 모형

# 개요

**Heston 모형(Heston model)** 은 주가의 분산이 장기 평균 쪽으로 끌려가며 무작위로 움직인다고 두는 옵션 가격 모형이다. 같은 주식에 대한 옵션이라도 시장 가격을 [Black–Scholes 방정식](black-scholes-equation.md)의 공식에 넣어 변동성을 거꾸로 풀면, 행사가가 낮은 옵션일수록 큰 변동성이 나온다. 변동성을 상수로 둔 모형은 모든 행사가에 같은 값을 주므로 이 모양을 맞추지 못한다. Heston 모형은 분산을 따로 움직이는 확산 과정으로 두어 행사가마다 다른 변동성을 만들고, 그러면서도 옵션 가격을 적분 하나로 계산한다.

# 직관

주가가 $100$ 이고 1 년 뒤 만기인 유럽형 콜이 행사가 $80$, $100$, $120$ 에 있다고 하자. 무위험 수익률을 $0$ 으로 두고 각 시장 가격에 맞는 Black–Scholes 공식의 $\sigma$ 를 찾는다. 이 $\sigma$ 를 그 옵션의 [내재 변동성](implied-volatility.md)이라 한다. 변동성은 분산의 제곱근이므로, 분산이 늘 $0.04$ 인 세계라면 세 옵션의 내재 변동성은 모두 $\sqrt{0.04}=0.2$ 다.

분산이 날마다 바뀌면 1 년 동안 쌓인 분산이 경로마다 다르다. 만기 주가의 분포는 분산이 다른 로그정규분포를 섞은 것이 되고, 섞인 분포는 양 끝이 두껍다. 끝이 두꺼우면 주가가 멀리 가야 값이 생기는 행사가 $80$ 의 풋과 행사가 $120$ 의 콜이 비싸지고, 그 가격을 맞추는 내재 변동성이 양쪽에서 커진다.

주가가 떨어질 때 분산이 커지면 아래쪽 끝만 더 두꺼워진다. 그러면 낮은 행사가의 내재 변동성이 크고 높은 행사가의 내재 변동성이 작아, 행사가에 따라 내재 변동성이 내려가는 모양이 된다.

아래 그림은 이 문서의 정의에서 $\kappa=2$, $\theta=v_0=0.04$, $\xi=0.5$ 로 두고 계산한 1 년 만기 콜의 내재 변동성이다. 주가와 분산의 상관이 $0$ 이면 곡선이 가운데가 낮은 그릇 모양이다. 상관이 $-0.7$ 이면 내재 변동성이 행사가 $80$ 에서 $0.230$, $120$ 에서 $0.145$ 로 내려간다.

![행사가 75 에서 125 까지의 내재 변동성. 분산 고정은 0.2 수평선, 상관 0 은 가운데가 낮은 곡선, 상관 −0.7 은 오른쪽으로 내려가는 곡선](figures/heston-model-smile.svg)

# 정의

## Heston 모형

주가 $S_t$ 와 분산 $v_t$ 가 다음 [확률미분방정식](stochastic-differential-equations.md)을 따르는 모형을 Heston 모형이라 한다.[^1]

$$
\begin{aligned}
dS_t&=\mu S_t\thinspace dt+\sqrt{v_t}\thinspace S_t\thinspace dW_t^{1}\cr
dv_t&=\kappa(\theta-v_t)\thinspace dt+\xi\sqrt{v_t}\thinspace dW_t^{2}
\end{aligned}
$$

$W^1$ 과 $W^2$ 는 상관이 $\rho$ 인 [Brown 운동](brownian-motion.md)이다. 곧 두 Brown 운동의 공변동이 $\rho\thinspace dt$ 씩 쌓인다. 모수는 $\kappa\gt 0$, $\theta\gt 0$, $\xi\gt 0$, $-1\lt\rho\lt 1$ 이다.

- $\theta$ 는 **장기 분산(long-run variance)** 이다. 그림에서는 $0.04$, 곧 변동성 $0.2$ 다.
- $\kappa$ 는 **평균 회귀 속도(mean reversion speed)** 다. 아래 식에서 보듯 분산이 $\theta$ 에서 벗어난 몫이 $e^{-\kappa t}$ 배로 준다.
- $\xi$ 는 **변동성의 변동성(volatility of volatility)** 이다. $\xi=0$ 이면 분산이 정해진 함수가 되어 Black–Scholes 모형으로 돌아간다.
- $\rho$ 는 주가와 분산의 상관이다. 그림의 오른쪽으로 내려가는 곡선은 $\rho=-0.7$ 이다.

분산의 식에서 잡음 항의 평균은 $0$ 이므로 평균은 상미분방정식 $m'=\kappa(\theta-m)$ 을 따른다.

$$
E\lbrack v_t\rbrack=\theta+(v_0-\theta)e^{-\kappa t}
$$

벗어난 몫이 절반이 되는 시간은 $e^{-\kappa t}=1/2$ 에서 $t=\log 2/\kappa$ 다. $\kappa=2$ 이면 약 $0.35$ 년이다.

분산의 식은 금리 모형인 [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)과 같은 꼴이다.

## 위험중립 동역학

분산 $v_t$ 는 거래되는 자산이 아니므로 주식과 채권만으로 모든 보수를 복제할 수 없고, [위험중립 측도](fundamental-theorem-of-asset-pricing.md)가 하나로 정해지지 않는다. Heston 은 분산 위험의 가격을 $v_t$ 에 비례하게 두었다. 그러면 [Girsanov 정리](girsanov.md)로 바꾼 측도 아래에서 주가의 표류가 무위험 수익률 $r$ 이 되고, 분산의 식은 $\kappa$ 와 $\theta$ 만 바뀐 같은 꼴이 된다. 이하에서는 바뀐 모수를 그대로 $\kappa$, $\theta$ 로 쓴다.

# 성질

## Feller 조건

$2\kappa\theta\ge\xi^2$ 이면 $v_t$ 는 $0$ 에 닿지 않는다. 이 부등식을 **Feller 조건(Feller condition)** 이라 한다. $0$ 근처에서 분산의 식은 다음 차원 $\delta$ 의 제곱 [Bessel 과정](bessel-processes.md)처럼 움직인다.

$$
\delta=\frac{4\kappa\theta}{\xi^2}
$$

제곱 Bessel 과정은 차원이 $2$ 이상이면 원점에 닿지 않는다. $\delta\ge 2$ 는 양변에 $\xi^2/2$ 를 곱하면 $2\kappa\theta\ge\xi^2$ 와 같다.

그림의 모수는 $2\kappa\theta=0.16$, $\xi^2=0.25$ 로 조건을 만족하지 않는다. 이때 $\delta=0.32/0.25=1.28$ 이다. 조건이 깨져도 $v_t$ 는 $0$ 에 닿은 즉시 양수로 돌아가므로 모형은 정의된다.

## 가격의 편미분방정식

만기 $T$ 에 $h(S_T)$ 를 주는 계약의 가격 $V(t,s,v)$ 는 다음을 만족한다.

$$
\begin{aligned}
&\partial_tV+rs\thinspace\partial_sV+\kappa(\theta-v)\thinspace\partial_vV\cr
&\quad+\frac{1}{2}vs^2\thinspace\partial_s^2V+\rho\xi vs\thinspace\partial_s\partial_vV\cr
&\quad+\frac{1}{2}\xi^2v\thinspace\partial_v^2V-rV=0
\end{aligned}
$$

첫 줄은 시간과 두 변수의 표류에서, 둘째 줄은 주가의 분산과 두 잡음의 상관에서, 셋째 줄은 분산의 분산과 할인에서 나온 항이다. 경계 조건은 $V(T,s,v)=h(s)$ 다. [Feynman–Kac 공식](feynman-kac.md)으로 이 해는 위험중립 측도 아래 $e^{-r(T-t)}E\lbrack h(S_T)\rbrack$ 와 같다. $\xi=0$, $v=\sigma^2$ 이면 $v$ 에 대한 항이 사라져 Black–Scholes 방정식이 된다.

## 특성함수

$x_T=\log S_T$ 의 [특성함수](characteristic-functions.md)는 다음 꼴로 나온다.[^2]

$$
\begin{aligned}
\varphi(u)&=E\lbrack e^{iux_T}\rbrack\cr
&=\exp\bigl(iu\log S_0+C(T,u)+D(T,u)\thinspace v_0\bigr)
\end{aligned}
$$

증명의 요지. $f=\exp(iux+C(\tau)+D(\tau)v)$ 를 남은 시간 $\tau$ 의 함수로 놓고 $(x_t,v_t)$ 의 생성 작용소에 넣는다. 생성 작용소의 계수가 $v$ 에 대해 일차이므로 결과는 $v$ 에 대한 일차식에 $f$ 를 곱한 꼴이다. 그 식이 $0$ 이려면 $v$ 의 계수와 상수항이 각각 $0$ 이어야 하고, 두 [상미분방정식](ordinary-differential-equations.md)이 나온다.

$$
\begin{aligned}
D'&=\frac{1}{2}\xi^2D^2+(\rho\xi iu-\kappa)D-\frac{1}{2}(u^2+iu)\cr
C'&=iur+\kappa\theta D
\end{aligned}
$$

초기값은 $C(0)=D(0)=0$ 이다. $D$ 의 식은 Riccati 방정식이고 닫힌 해가 있다. 다음 기호를 차례로 두면 해는 그다음 식이다.

$$
\begin{aligned}
b&=\kappa-\rho\xi iu\cr
d&=\sqrt{b^2+\xi^2(u^2+iu)}\cr
g&=\frac{b-d}{b+d}
\end{aligned}
$$

$$
\begin{aligned}
D(\tau,u)&=\frac{b-d}{\xi^2}\cdot\frac{1-e^{-d\tau}}{1-ge^{-d\tau}}\cr
C(\tau,u)&=iur\tau+\frac{\kappa\theta}{\xi^2}\left((b-d)\tau-2\log\frac{1-ge^{-d\tau}}{1-g}\right)
\end{aligned}
$$

계수가 $v$ 에 대해 일차이므로 지수 안도 $v_0$ 에 대해 일차가 된다. 이런 확산을 아핀 과정(affine process)이라 한다.

## Fourier 방법의 옵션 가격

행사가 $K$ 인 유럽형 콜의 가격은 다음과 같다.

$$
\mathrm{Call}=S_0P_1-Ke^{-rT}P_2
$$

$P_2$ 는 위험중립 측도 아래 $S_T\gt K$ 일 확률이고, $P_1$ 은 같은 사건의 주가를 무게로 한 확률이다. 둘 다 특성함수의 반전 공식으로 실수 적분 하나가 된다.

$$
\begin{aligned}
P_2&=\frac{1}{2}+\frac{1}{\pi}\int_0^\infty\mathrm{Re}\left\lbrack\frac{e^{-iu\log K}\varphi(u)}{iu}\right\rbrack du\cr
P_1&=\frac{1}{2}+\frac{1}{\pi}\int_0^\infty\mathrm{Re}\left\lbrack\frac{e^{-iu\log K}\varphi(u-i)}{iu\thinspace\varphi(-i)}\right\rbrack du
\end{aligned}
$$

$u=-i$ 를 넣으면 $e^{iux_T}=e^{x_T}=S_T$ 이므로 $\varphi(-i)=E\lbrack S_T\rbrack=S_0e^{rT}$ 이다. $P_1$ 의 적분에서 $\varphi(u-i)/\varphi(-i)$ 가 주가를 무게로 한 측도 아래의 특성함수 역할을 한다.

직관 절의 그림은 이 두 적분을 수치로 계산하고 Black–Scholes 공식을 거꾸로 풀어 그렸다. 경로를 흉내 내는 Monte Carlo 계산이 필요 없으므로 시장 가격 수십 개에 모수 다섯을 맞추는 계산이 빠르다.

## 모수와 곡선의 모양

$\rho$ 는 곡선의 기울기를, $\xi$ 는 곡률을 정한다. $\rho\lt 0$ 이면 주가가 떨어질 때 분산이 커져 아래쪽 끝이 두꺼워지고 곡선이 오른쪽으로 내려간다. $\xi$ 가 클수록 섞이는 분산의 폭이 넓어 양 끝이 함께 올라간다. 만기가 길어지면 분산이 $\theta$ 로 돌아갈 시간이 길어 곡선이 평평해진다.[^3]

# 활용

- 주가지수 옵션의 보정. 행사가와 만기가 다른 옵션 가격에 다섯 모수 $(v_0,\kappa,\theta,\xi,\rho)$ 를 최소제곱으로 맞춘다. S&P 500 지수 옵션에 맞추면 $\rho$ 가 $-0.7$ 근처의 음수로 나온다.[^3]
- 이색 옵션의 가격. 보정한 모형으로 경로에 따라 보수가 정해지는 계약의 가격을 Monte Carlo 로 계산한다. Feller 조건이 깨진 모수에서는 분산을 단순히 이산화하면 음수가 나오므로, Andersen 의 이차 지수(quadratic exponential) 방법처럼 $v_t$ 의 조건부 분포를 근사해 뽑는 방법을 쓴다.[^4]
- 이산 시간 모형과의 대응. [확률적 변동성 모형](stochastic-volatility.md)은 로그 분산을 자기회귀로 움직이는 이산 시간 모형이고, Heston 모형은 분산 자체를 평균 회귀 확산으로 움직이는 연속 시간 모형이다. 분산이 평균으로 돌아가는 속도를 앞의 모형은 자기회귀 계수 $\phi$ 로, Heston 모형은 $\kappa$ 로 적는다.

[^1]: Steven L. Heston, "A closed-form solution for options with stochastic volatility with applications to bond and currency options", *Review of Financial Studies* 6 (1993), 327–343.
[^2]: Hansjörg Albrecher, Philipp Mayer, Wim Schoutens, and Jurgen Tistaert, "The little Heston trap", *Wilmott Magazine*, January 2007, 83–92.
[^3]: Jim Gatheral, *The Volatility Surface: A Practitioner's Guide*, Wiley, 2006, Chapter 3.
[^4]: Leif Andersen, "Simple and efficient simulation of the Heston stochastic volatility model", *Journal of Computational Finance* 11 (2008), 1–42.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)
- [확률적 변동성 모형](stochastic-volatility.md)

## 더 알아보기

- [SABR 모형](sabr-model.md)
- [확률적 국소 변동성 모형](stochastic-local-volatility.md)

#probability #statistics
