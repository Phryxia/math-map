# Black–Scholes 방정식

# 개요

**Black–Scholes 방정식(Black–Scholes equation)** 은 만기 보수가 기초자산 가격만으로 정해지는 파생상품의 가격이 만족하는 2 차 포물형 편미분방정식이다. 만기에 주가에 따라 정해진 금액을 주는 계약의 값을 보수의 기댓값으로 매기면 주가가 오를 추세에 대한 예상이 값에 들어가, 투자자마다 다른 가격이 나온다. 이 방정식은 주식과 무위험자산으로 계약의 보수를 복제할 수 있다는 가정에서 나오고, 추세가 식에서 사라져 가격이 변동성과 무위험 수익률만으로 하나로 정해진다.

# 직관

만기 $T$ 에 $h(S_T)$ 를 지급하는 계약의 현재 가격을 구하려 한다. 보수의 기댓값을 할인한 $e^{-rT}\mathbb E\lbrack h(S_T)\rbrack$ 을 쓰면 주가의 추세 $\mu$ 가 값에 들어간다. 같은 계약에 투자자마다 다른 값을 매기게 되므로 이 길로는 가격이 하나로 정해지지 않는다.

가격을 $V(t,S_t)$ 라 두고 주식을 $\Delta$ 주 보유하는 포트폴리오 $\Pi=V-\Delta S$ 를 본다. 주가가 $dS_t=\mu S_t\thinspace dt+\sigma S_t\thinspace dW_t$ 를 따를 때 [Itô 공식](ito-integral.md)을 적용하면 다음이 나온다.

$$
\begin{aligned}
dV=&\Bigl(\partial_tV+\mu S\thinspace\partial_SV+\frac{\sigma^2S^2}{2}\partial_S^2V\Bigr)dt\cr
&+\sigma S\thinspace\partial_SV\thinspace dW
\end{aligned}
$$

$d\Pi=dV-\Delta\thinspace dS$ 에서 $dW$ 의 계수는 $\sigma S(\partial_SV-\Delta)$ 다. $\Delta=\partial_SV$ 로 잡으면 이 항이 사라지고 $\Pi$ 가 한 순간 무위험이 된다. 이때 $\Delta\thinspace dS$ 의 $dt$ 항 $\mu S\partial_SV$ 가 $dV$ 의 같은 항을 지운다.

$$
\begin{aligned}
d\Pi&=dV-\partial_SV\thinspace dS\cr
&=\Bigl(\partial_tV+\frac{\sigma^2S^2}{2}\partial_S^2V\Bigr)dt
\end{aligned}
$$

무위험 포트폴리오의 수익은 무위험 수익률과 같아야 하므로 $d\Pi=r\Pi\thinspace dt=r(V-S\partial_SV)\thinspace dt$ 이다. 두 식의 $dt$ 계수를 같게 놓고 정리하면 $\mu$ 없는 방정식이 남는다.

# 정의

## Black–Scholes 방정식

$r$ 을 **무위험 수익률(risk-free rate)** , $\sigma$ 를 주가의 **변동성(volatility)** 이라 하자. 만기 $T$ 에 보수 $h(S_T)$ 를 지급하는 계약의 가격 $V(t,s)$ 에 대한 다음 문제를 **Black–Scholes 방정식** 이라 한다[^1]. 정의역은 $\lbrack 0,T)\times(0,\infty)$ 다.

$$
\begin{aligned}
\partial_tV+rs\thinspace\partial_sV+\frac{\sigma^2s^2}{2}\partial_s^2V-rV&=0\cr
V(T,s)&=h(s)
\end{aligned}
$$

좌변을 **Black–Scholes 작용소(Black–Scholes operator)** 라 하고 $\mathcal LV$ 로 적는다. 주식 한 주, 곧 $h(s)=s$ 의 가격 $V=s$ 는 $rs-rs=0$ 이므로 방정식을 만족한다. 만기에 $1$ 을 주는 채권, 곧 $h=1$ 의 가격 $V=e^{-r(T-t)}$ 도 $re^{-r(T-t)}-re^{-r(T-t)}=0$ 으로 방정식을 만족한다.

## 유럽형 콜과 풋

행사가 $K$ 인 **유럽형 콜(European call)** 은 보수가 $h(s)=(s-K)^+$ 인 계약이고, **유럽형 풋(European put)** 은 보수가 $h(s)=(K-s)^+$ 인 계약이다. 만기 주가가 $120$ 이고 $K=100$ 이면 콜은 $20$, 풋은 $0$ 을 지급한다.

## 위험중립 측도

할인된 주가 $e^{-rt}S_t$ 를 [Martingale](martingales.md) 로 만드는 측도 $\mathbb Q$ 를 **위험중립 측도(risk-neutral measure)** 라 한다. $\mathbb Q$ 아래에서 주가의 표류는 $\mu$ 에서 $r$ 로 바뀌어 $dS_t=rS_t\thinspace dt+\sigma S_t\thinspace d\tilde W_t$ 가 된다. 여기서 $\tilde W$ 는 $\mathbb Q$ 아래의 Brown 운동이고, 이 측도 변환은 [Girsanov 정리](girsanov.md)로 정해진다.

# 성질

## 유럽형 콜의 닫힌 해

$h(s)=(s-K)^+$ 이면 해가 다음이다. $\Phi$ 는 [표준정규분포](normal-distribution.md)의 누적분포함수다.

$$
\begin{aligned}
V(t,s)&=s\thinspace\Phi(d_+)-Ke^{-r(T-t)}\Phi(d_-)\cr
d_\pm&=\frac{\log(s/K)+(r\pm\sigma^2/2)(T-t)}{\sigma\sqrt{T-t}}
\end{aligned}
$$

첫 항은 만기에 행사될 때 받는 주식의 현재 가치이고, 둘째 항은 그때 내는 행사가의 현재 가치에 위험중립 측도 아래 행사 확률 $\Phi(d_-)$ 를 곱한 것이다.

$s=K=100$, $r=0$, $\sigma=0.2$, $T-t=1$ 이면 $d_\pm=\pm0.02/0.2=\pm0.1$ 이고 $V=100\bigl(\Phi(0.1)-\Phi(-0.1)\bigr)\approx 7.97$ 이다.

## 위험중립 표현

[Feynman–Kac 공식](feynman-kac.md)에서 표류를 $rs$, 소멸률을 $r$ 로 두면 해가 위험중립 측도 아래의 기댓값으로 적힌다.

$$
V(t,s)=e^{-r(T-t)}\thinspace\mathbb E^{\mathbb Q}\lbrack h(S_T)\mid S_t=s\rbrack
$$

직관 절에서 문제였던 $\mu$ 가 이 식에서는 $r$ 로 바뀌어 있다.

## 추세의 소거

$\mu$ 는 방정식에 나타나지 않는다. 직관 절의 복제에서 $dW$ 항을 지우는 선택 $\Delta=\partial_sV$ 가 $\mu\partial_sV$ 항까지 함께 지우기 때문이다. 같은 주가 과정에 추세만 다르게 잡아도 옵션 가격은 변하지 않는다.

## 열방정식으로의 변환

남은 시간 $\tau=T-t$ 와 위치 $x=\log s+(r-\sigma^2/2)\tau$ 로 두고 $u(\tau,x)=e^{r\tau}V(t,s)$ 라 하면 다음이 된다. $e^{r\tau}$ 를 곱해 $-rV$ 항을 지우고, $\log s$ 에 표류 $(r-\sigma^2/2)\tau$ 를 더해 일차 미분 항을 지운 것이다.

$$
\begin{aligned}
\partial_\tau u&=\frac{\sigma^2}{2}\thinspace\partial_x^2u\cr
u(0,x)&=h(e^x)
\end{aligned}
$$

상수계수 [열방정식](heat-equation.md)이므로 해가 Gauss 핵과 초기값의 [합성곱](convolution.md)으로 유일하게 정해지고, $h$ 가 연속이고 다항식 증가이면 해가 $\tau\gt 0$ 에서 매끄럽다. 콜의 닫힌 해도 이 합성곱을 계산한 결과다.

## 그릭스

**그릭스(Greeks)** 는 가격의 편미분이다. $\Delta=\partial_sV$, $\Gamma=\partial_s^2V$, $\Theta=\partial_tV$ 로 적으면 방정식은 다음과 같다.

$$
\Theta+rs\Delta+\frac{\sigma^2s^2}{2}\Gamma=rV
$$

$\Delta$ 는 복제에 필요한 주식 수이고 $\Gamma$ 는 주가가 움직일 때 그 수를 얼마나 고쳐야 하는지를 준다. 콜에서는 $\Delta=\Phi(d_+)$ 이고 $\Gamma\gt 0$ 이다. 앞의 수치 예에서 $\Delta=\Phi(0.1)\approx 0.54$ 이므로 콜 한 개를 복제하려면 주식 약 $0.54$ 주를 보유한다.

## 콜과 풋의 관계

같은 $K$ 와 $T$ 의 유럽형 콜 $C$ 와 풋 $P$ 는 다음을 만족한다.

$$
C(t,s)-P(t,s)=s-Ke^{-r(T-t)}
$$

방정식이 선형이므로 $C-P$ 는 보수 $(s-K)^+-(K-s)^+=s-K$ 에 대응하는 해다. 정의 절에서 $s$ 와 $e^{-r(T-t)}$ 가 각각 방정식을 만족하므로 $s-Ke^{-r(T-t)}$ 가 그 해다. 앞의 수치 예에서 $r=0$, $s=K$ 이므로 오른쪽이 $0$ 이고 풋의 가격도 $7.97$ 이다.

# 활용

- 시장에서 관측한 옵션 가격에 콜의 닫힌 해를 맞추어 $\sigma$ 를 역산한 값이 [내재 변동성](implied-volatility.md)이다. 행사가와 만기마다 다른 값이 나온다.
- $\Delta=\partial_sV$ 주를 보유하고 나머지를 무위험자산에 두는 전략이 만기 보수를 복제한다[^2]. 그릭스 절의 $\Gamma$ 가 재조정의 빈도를 정한다.
- [미국형 옵션](american-options.md)의 변분 부등식에 나오는 작용소가 이 방정식의 좌변이다. 조기 행사가 없는 영역에서 $\mathcal LV=0$ 이 성립한다.
- 수치해는 열방정식 꼴로 바꾼 뒤 유한차분으로 구한다. 변환이 계수를 상수로 만들어 안정성 조건이 간단해진다.

[^1]: F. Black, M. Scholes, *The pricing of options and corporate liabilities*, Journal of Political Economy **81** (1973), 637–654.
[^2]: R. C. Merton, *Theory of rational option pricing*, Bell Journal of Economics and Management Science **4** (1973), 141–183. 복제 논법을 연속시간에서 정리하고 배당과 영구 옵션을 다룬다.

# 연관 문서

## 선수지식

- [Feynman–Kac 공식](feynman-kac.md)

## 더 알아보기

### 측도와 단위

- [기준 자산 변경](change-of-numeraire.md)

### 이산 시간

- [이항 옵션 가격 모형](binomial-options-pricing-model.md)

### 행사 시각과 경로

- [미국형 옵션](american-options.md)
- [장벽 옵션](barrier-options.md)
- [Asian 옵션](asian-options.md)

### 다른 기초 가격

- [Margrabe 공식](margrabe-formula.md)
- [Merton 신용 위험 모형](merton-credit-model.md)
- [Black 공식](black-formula.md)
- [Bachelier 모형](bachelier-model.md)

### 내재 변동성 곡선

- [내재 변동성](implied-volatility.md)
- [Heston 모형](heston-model.md)
- [국소 변동성 모형](local-volatility.md)
- [Merton 점프 확산 모형](merton-jump-diffusion.md)

#probability #analysis
