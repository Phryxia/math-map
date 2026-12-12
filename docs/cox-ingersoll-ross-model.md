# Cox–Ingersoll–Ross 모형

# 개요

**Cox–Ingersoll–Ross 모형(Cox–Ingersoll–Ross model)** 은 단기 금리가 장기 평균 쪽으로 끌려가며 흔들리되, 흔들림의 크기를 금리의 제곱근에 비례시켜 금리가 음수로 내려가지 않게 한 모형이다. 10 년 뒤에 $1$ 을 주는 채권의 오늘 가격은 앞으로 10 년 동안의 금리를 모두 거쳐 할인한 값의 기댓값이고, 금리가 무작위로 움직이면 이 기댓값을 바로 계산하기 어렵다. 이 모형에서는 그 기댓값이 지수함수 하나의 닫힌 꼴로 나오고, 만기마다의 수익률 곡선이 오늘의 금리 하나로 정해진다.

# 직관

오늘 단기 금리가 3% 이고 장기적으로 3% 근처에 머문다고 하자. 가장 단순한 모형은 금리가 3% 에서 벗어난 만큼에 비례해 돌아오고, 크기가 일정한 정규 잡음을 받는 것이다. 이것이 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)이다. 돌아오는 속도를 $0.5$, 정상분포의 표준편차를 $0.02$ 로 두면 정상분포는 평균 $0.03$, 표준편차 $0.02$ 인 정규분포이고, 금리가 $0$ 보다 작을 확률이 표준정규분포에서 $-1.5$ 아래일 확률인 약 $0.067$ 이다.

잡음의 크기를 금리의 제곱근 $\sqrt r$ 에 비례시키면 금리가 $0$ 에 가까워질수록 잡음이 작아진다. $0$ 근처에서는 평균 쪽으로 끄는 힘 $0.5\times 0.03$ 만 남아 금리를 위로 민다. 잡음의 계수를 $0.1155$ 로 두면 정상분포의 표준편차가 똑같이 $0.02$ 이면서 금리가 음수가 되지 않는다.

채권 가격은 할인 인자 $\exp(-\int_0^Tr_t\thinspace dt)$ 의 기댓값이다. 이 모형에서 이 기댓값은 오늘 금리 $r_0$ 에 대해 $A(T)e^{-B(T)r_0}$ 꼴이 된다. 오늘 금리가 1% 이면 만기 1 년, 10 년, 30 년의 수익률이 1.42%, 2.56%, 2.80% 로 오르고, 6% 이면 5.35%, 3.53%, 3.13% 로 내려간다. 만기가 길수록 수익률이 장기 평균 쪽으로 간다.

# 정의

## 단기 금리의 확률미분방정식

다음 [확률미분방정식](stochastic-differential-equations.md)을 따르는 과정 $r\_t$ 를 Cox–Ingersoll–Ross 과정이라 한다.[^1]

$$
dr_t=\kappa(\theta-r_t)\thinspace dt+\sigma\sqrt{r_t}\thinspace dW_t
$$

$\kappa\gt 0$ 은 **평균 회귀 속도(mean reversion speed)**, $\theta\gt 0$ 은 **장기 평균(long-run mean)**, $\sigma\gt 0$ 은 변동성 계수다. 직관 절의 예는 $\kappa=0.5$, $\theta=0.03$, $\sigma=0.1155$ 다.

## 채권 가격

만기 $T$ 에 $1$ 을 주는 할인채(zero-coupon bond)의 시각 $t$ 가격을 다음으로 정한다.

$$
P(t,T)=E\left\lbrack\exp\Bigl(-\int_t^Tr_s\thinspace ds\Bigr)\thinspace\middle\vert\thinspace r_t\right\rbrack
$$

기댓값은 위험중립 측도 아래에서 잡는다. 만기 $T$ 의 **수익률(yield)** 은 $y(t,T)=-\log P(t,T)/(T-t)$ 이고, $T$ 에 대한 $y$ 의 그래프를 **수익률 곡선(yield curve)** 이라 한다.

# 성질

## 음이 아닌 금리와 Feller 조건

$r\_0\ge 0$ 이면 모든 $t$ 에서 $r\_t\ge 0$ 이다. $Z\_t=4r\_t/\sigma^2$ 는 $0$ 근처에서 $4\kappa\theta/\sigma^2$ 차원 제곱 [Bessel 과정](bessel-processes.md)처럼 움직이므로, 다음 부등식이 성립하면 $r\_t$ 는 $0$ 에 닿지 않는다.

$$
2\kappa\theta\ge\sigma^2
$$

이 부등식을 **Feller 조건(Feller condition)** 이라 한다. 직관 절의 예는 $2\kappa\theta=0.03$, $\sigma^2=0.0133$ 으로 조건을 만족한다.

## 전이분포와 정상분포

$c=2\kappa/\bigl(\sigma^2(1-e^{-\kappa t})\bigr)$ 로 두면, $r\_0$ 이 주어졌을 때 $2cr\_t$ 는 자유도 $4\kappa\theta/\sigma^2$, 비중심모수 $2cr\_0e^{-\kappa t}$ 인 비중심 카이제곱 분포(noncentral chi-squared distribution)를 따른다.[^1] 평균은 다음과 같다.

$$
E\lbrack r_t\rbrack=\theta+(r_0-\theta)e^{-\kappa t}
$$

$t\to\infty$ 이면 $r\_t$ 의 분포는 모양모수 $2\kappa\theta/\sigma^2$, 척도모수 $\sigma^2/(2\kappa)$ 인 감마 분포로 수렴한다. 분산은 $\theta\sigma^2/(2\kappa)$ 다. 직관 절의 예에서 모양모수는 $2.25$ 이고 분산은 $0.02^2$ 이다.

## 채권 가격의 닫힌 꼴

[Feynman–Kac 공식](feynman-kac.md)으로 $P(t,T)=F(T-t,r\_t)$ 는 다음 편미분방정식을 만족한다. $\tau=T-t$ 는 남은 기간이다.

$$
\partial_\tau F=\kappa(\theta-r)\thinspace\partial_rF+\frac{1}{2}\sigma^2r\thinspace\partial_r^2F-rF,\qquad F(0,r)=1
$$

$F=A(\tau)e^{-B(\tau)r}$ 로 두고 넣으면 $r$ 의 계수와 상수항이 따로 맞아야 하므로 다음 두 [상미분방정식](ordinary-differential-equations.md)이 나온다.

$$
\begin{aligned}
B'&=1-\kappa B-\frac{1}{2}\sigma^2B^2,\qquad B(0)=0\cr
(\log A)'&=-\kappa\theta B,\qquad A(0)=1
\end{aligned}
$$

$B$ 의 식은 Riccati 방정식이고 $\gamma=\sqrt{\kappa^2+2\sigma^2}$ 로 두면 해가 다음과 같다.[^1]

$$
\begin{aligned}
B(\tau)&=\frac{2(e^{\gamma\tau}-1)}{(\gamma+\kappa)(e^{\gamma\tau}-1)+2\gamma}\cr
A(\tau)&=\left(\frac{2\gamma e^{(\kappa+\gamma)\tau/2}}{(\gamma+\kappa)(e^{\gamma\tau}-1)+2\gamma}\right)^{2\kappa\theta/\sigma^2}
\end{aligned}
$$

수익률은 $y=(B(\tau)r\_t-\log A(\tau))/\tau$ 로 $r\_t$ 에 대해 일차다. 이런 모형을 아핀 기간 구조 모형(affine term structure model)이라 한다.

## 수익률 곡선의 모양

$\tau\to 0$ 이면 $y\to r\_t$ 이고, $\tau\to\infty$ 이면 $y$ 는 $r\_t$ 와 무관한 값 $2\kappa\theta/(\gamma+\kappa)$ 로 간다. 직관 절의 예에서 이 값은 2.92% 이고 장기 평균 3% 보다 작다. 할인 인자 $e^{-x}$ 가 볼록하므로 금리가 흔들리면 할인 인자의 기댓값이 평균 금리로 할인한 값보다 커지고, 그만큼 수익률이 낮아진다. 오늘 금리가 이 값보다 충분히 낮으면 곡선이 오르고, 높으면 내려간다.

# 활용

- 채권 옵션. 할인채에 대한 유럽형 옵션의 가격도 비중심 카이제곱 분포의 분포함수로 닫힌 꼴이 된다.[^1]
- 다른 모형의 분산. [Heston 모형](heston-model.md)은 주가의 분산이 이 과정을 따르는 모형이고, 특성함수를 구하는 Riccati 방정식이 채권 가격의 Riccati 방정식과 같은 꼴이다.
- 신용 위험. 부도 강도를 이 과정으로 두면 부도하지 않을 확률 $E\lbrack\exp(-\int_0^T\lambda\_t\thinspace dt)\rbrack$ 가 채권 가격과 같은 식으로 계산된다.
- Vasicek 모형과의 비교. Ornstein–Uhlenbeck 과정을 금리에 쓴 [Vasicek 모형](vasicek-model.md)도 채권 가격이 닫힌 꼴이지만 금리가 음수가 될 확률이 양수다.

[^1]: John C. Cox, Jonathan E. Ingersoll, and Stephen A. Ross, "A theory of the term structure of interest rates", *Econometrica* 53 (1985), 385–407.

# 연관 문서

## 선수지식

- [Bessel 과정](bessel-processes.md)
- [Feynman–Kac 공식](feynman-kac.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
