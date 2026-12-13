# Vasicek 모형

# 개요

**Vasicek 모형(Vasicek model)** 은 단기 금리가 장기 평균 쪽으로 끌려가며 크기가 일정한 정규 잡음을 받는다고 두는 금리 모형이다. 10 년 뒤에 $1$ 을 주는 채권의 오늘 가격은 앞으로 10 년 동안의 금리로 할인한 값의 기댓값인데, 금리가 무작위로 움직이면 이 기댓값을 바로 계산하기 어렵다. 이 모형에서는 10 년 동안의 금리를 더한 값이 정규분포를 따르므로, 채권 가격이 평균과 분산 두 개로 닫힌 꼴이 된다.

# 직관

오늘 단기 금리가 $r_0$ 이고 장기적으로 $0.03$ 근처에 머문다고 하자. 금리가 $0.03$ 에서 벗어난 만큼에 비례해 하루하루 돌아오고, 그 위에 정규 잡음이 더해진다. 이것이 금리를 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)으로 둔 것이다.

10 년 동안의 금리를 모두 더한 $X=\int_0^{10}r_t\thinspace dt$ 는 정규 잡음들의 일차결합이므로 정규분포를 따른다. 정규분포를 따르는 $X$ 에 대해서는 다음이 성립한다.

$$
E\lbrack e^{-X}\rbrack=\exp\Bigl(-E\lbrack X\rbrack+\frac{\mathrm{Var}(X)}{2}\Bigr)
$$

그래서 이 합의 평균과 분산만 구하면 채권 가격이 나온다.

돌아오는 속도를 $0.5$, 잡음의 계수를 $0.02$ 로 두고 계산한 수익률은 다음과 같다.

| 오늘 금리 | 만기 1 년 | 만기 10 년 | 만기 30 년 |
| - | - | - | - |
| $0.01$ | $0.0142$ | $0.0255$ | $0.0279$ |
| $0.06$ | $0.0536$ | $0.0354$ | $0.0313$ |

만기가 길수록 수익률이 오늘 금리와 상관없는 한 값으로 간다.

# 정의

## 단기 금리의 확률미분방정식

위험중립 측도 아래에서 단기 금리 $r_t$ 가 다음 [확률미분방정식](stochastic-differential-equations.md)을 따르는 모형을 Vasicek 모형이라 한다.[^1]

$$
dr_t=\kappa(\theta-r_t)\thinspace dt+\sigma\thinspace dW_t
$$

$\kappa\gt 0$ 은 평균 회귀 속도, $\theta$ 는 장기 평균, $\sigma\gt 0$ 은 변동성이다. 직관 절의 예는 $\kappa=0.5$, $\theta=0.03$, $\sigma=0.02$ 다.

## 할인채 가격

만기 $T$ 에 $1$ 을 주는 할인채(zero-coupon bond)의 오늘 가격은 다음이다.

$$
P(0,T)=E\left\lbrack\exp\Bigl(-\int_0^Tr_t\thinspace dt\Bigr)\right\rbrack
$$

만기 $T$ 의 수익률은 $y(T)=-\log P(0,T)/T$ 다. 할인채 가격을 $e^{-y(T)T}$ 로 쓸 때의 연 금리다.

# 성질

## 금리의 분포

해는 다음과 같다.

$$
r_t=\theta+(r_0-\theta)e^{-\kappa t}+\sigma\int_0^te^{-\kappa(t-s)}\thinspace dW_s
$$

마지막 항은 평균이 $0$ 인 정규분포이고, Itô 등거리로 분산을 구한다. 그래서 $r_t$ 는 다음 평균과 분산의 정규분포를 따른다.

$$
\begin{aligned}
E\lbrack r_t\rbrack&=\theta+(r_0-\theta)e^{-\kappa t}\cr
\mathrm{Var}(r_t)&=\frac{\sigma^2}{2\kappa}\bigl(1-e^{-2\kappa t}\bigr)
\end{aligned}
$$

$t\to\infty$ 이면 평균 $\theta$, 분산 $\sigma^2/(2\kappa)$ 인 정규분포로 간다. 직관 절의 예에서 이 정상분포의 표준편차는 $0.02$ 다. 금리가 음수일 확률은 평균 $0.03$ 이 표준편차의 $1.5$ 배이므로 표준정규분포에서 $-1.5$ 아래일 확률인 약 $0.067$ 이다.

## 할인채 가격의 닫힌 꼴

$B(\tau)=(1-e^{-\kappa\tau})/\kappa$ 로 두면 할인채 가격은 다음과 같다.

$$
\begin{aligned}
\log P(0,T)={}&-\theta T-(r_0-\theta)B(T)\cr
&+\frac{\sigma^2}{2\kappa^2}\Bigl(T-B(T)-\frac{\kappa}{2}B(T)^2\Bigr)
\end{aligned}
$$

증명의 요지. $X=\int_0^Tr_t\thinspace dt$ 의 평균은 $r_t$ 의 평균을 적분한 $\theta T+(r_0-\theta)B(T)$ 다. 분산은 위 해의 확률적분 항을 $t$ 에 대해 적분하고 순서를 바꾼 다음 Itô 등거리를 쓴다.

$$
\begin{aligned}
\mathrm{Var}(X)&=\frac{\sigma^2}{\kappa^2}\int_0^T\bigl(1-e^{-\kappa(T-s)}\bigr)^2ds\cr
&=\frac{\sigma^2}{\kappa^2}\Bigl(T-B(T)-\frac{\kappa}{2}B(T)^2\Bigr)
\end{aligned}
$$

둘째 줄은 제곱을 풀어 적분한 뒤 $e^{-\kappa T}$ 를 $B(T)$ 로 바꿔 쓴 것이다. 이 평균과 분산을 직관 절의 공식에 넣으면 위 식이 나온다.

가격의 로그가 $r_0$ 에 대해 일차이므로 이것은 아핀 기간 구조 모형(affine term structure model)이다. [Feynman–Kac 공식](feynman-kac.md)으로 얻는 편미분방정식에 $A(\tau)e^{-B(\tau)r}$ 를 넣어도 같은 $B$ 가 나온다.

## 수익률 곡선의 극한

$T\to\infty$ 이면 위 식을 $T$ 로 나눈 값에서 $B(T)$ 가 $1/\kappa$ 로 머물므로 수익률은 다음 값으로 간다.

$$
y_\infty=\theta-\frac{\sigma^2}{2\kappa^2}
$$

직관 절의 예에서 $y_\infty=0.03-0.0008=0.0292$ 다. 할인 인자 $e^{-X}$ 가 볼록하므로 $X$ 의 분산이 $E\lbrack e^{-X}\rbrack$ 를 키우고, 수익률이 장기 평균보다 $\sigma^2/(2\kappa^2)$ 만큼 낮아진다.

## 처음 곡선에 맞춘 판본

장기 평균을 시각의 함수 $\vartheta(t)/\kappa$ 로 바꾼 다음 모형을 Hull–White 모형(Hull–White model)이라 한다.[^2]

$$
dr_t=\bigl(\vartheta(t)-\kappa r_t\bigr)\thinspace dt+\sigma\thinspace dW_t
$$

오늘 시장의 순간 선도금리 $f(0,t)$ 에 대해 다음 함수를 쓰면 모형의 할인채 가격이 모든 만기에서 오늘 시장 가격과 같아진다.

$$
\vartheta(t)=\partial_tf(0,t)+\kappa f(0,t)+\frac{\sigma^2}{2\kappa}\bigl(1-e^{-2\kappa t}\bigr)
$$

# 활용

- 채권 옵션. 할인채 가격의 로그가 정규분포를 따르므로, 할인채에 대한 유럽형 옵션의 가격이 Black–Scholes 공식과 같은 꼴로 나온다. 이표채 옵션은 할인채 옵션의 합으로 쪼갠다(Jamshidian 의 방법).[^3]
- 음수 금리. 이 모형에서는 금리가 음수가 될 확률이 양수다. 잡음을 금리의 제곱근에 비례시켜 금리가 음수가 되지 않게 한 모형이 [Cox–Ingersoll–Ross 모형](cox-ingersoll-ross-model.md)이다. 직관 절의 모수에서 장기 평균 금리 $0.03$ 의 변동성이 같도록 잡음 계수를 $0.02/\sqrt{0.03}\approx 0.115$ 로 맞추면, 두 모형의 만기 1 년, 10 년, 30 년 수익률 차이는 $0.0002$ 이하다.
- 신용과 보험. 부도 강도나 사망률을 이 과정으로 두면 생존 확률이 같은 식으로 계산된다.

[^1]: Oldřich Vašíček, "An equilibrium characterization of the term structure", *Journal of Financial Economics* 5 (1977), 177–188.
[^2]: John Hull and Alan White, "Pricing interest-rate-derivative securities", *Review of Financial Studies* 3 (1990), 573–592.
[^3]: Farshid Jamshidian, "An exact bond option formula", *Journal of Finance* 44 (1989), 205–209.

# 연관 문서

## 선수지식

- [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)

## 더 알아보기

- [Heath–Jarrow–Morton 체계](heath-jarrow-morton.md)

#probability #analysis
