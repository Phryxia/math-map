# Cox–Ingersoll–Ross 모형

# 개요

**Cox–Ingersoll–Ross 모형(Cox–Ingersoll–Ross model)** 은 단기 금리가 장기 평균 쪽으로 끌려가며 흔들리되, 흔들림의 크기를 금리의 제곱근에 비례시켜 금리가 음수로 내려가지 않게 한 모형이다. 10 년 뒤에 $1$ 을 주는 채권의 오늘 가격은 앞으로 10 년 동안의 금리를 모두 거쳐 할인한 값의 기댓값이고, 금리가 무작위로 움직이면 이 기댓값을 바로 계산하기 어렵다. 이 모형에서는 그 기댓값이 지수함수 하나의 닫힌 꼴로 나오고, 만기마다의 수익률 곡선이 오늘의 금리 하나로 정해진다.

# 직관

오늘 단기 금리가 $0.03$ 이고 장기적으로 $0.03$ 근처에 머문다고 하자. 가장 단순한 모형은 금리가 $0.03$ 에서 벗어난 만큼에 비례해 돌아오고, 크기가 일정한 정규 잡음을 받는 것이다. 이것이 [Ornstein–Uhlenbeck 과정](ornstein-uhlenbeck-process.md)이다. 돌아오는 속도를 $0.5$, 정상분포의 표준편차를 $0.02$ 로 두면 정상분포는 평균 $0.03$, 표준편차 $0.02$ 인 정규분포다. 금리가 $0$ 보다 작으려면 평균에서 표준편차의 $1.5$ 배 아래로 가야 하므로, 그 확률은 표준정규분포에서 $-1.5$ 아래일 확률인 약 $0.067$ 이다.

잡음의 크기를 금리의 제곱근 $\sqrt r$ 에 비례시키면 금리가 $0$ 에 가까워질수록 잡음이 작아진다. $0$ 근처에서는 평균 쪽으로 끄는 힘 $0.5\times 0.03=0.015$ 만 남아 금리를 위로 민다. 잡음의 계수를 $0.1155$ 로 두면 정상분포의 표준편차가 똑같이 $0.02$ 이면서 금리가 음수가 되지 않는다.

채권 가격은 할인 인자 $\exp(-\int_0^Tr_t\thinspace dt)$ 의 기댓값이다. 이 모형에서 이 기댓값은 오늘 금리 $r_0$ 에 대해 $A(T)e^{-B(T)r_0}$ 꼴이 된다. 만기 1 년, 10 년, 30 년의 수익률은 오늘 금리에 따라 다음과 같다.

| 오늘 금리 | 1 년 | 10 년 | 30 년 |
| --- | --- | --- | --- |
| 0.01 | 0.0142 | 0.0256 | 0.0280 |
| 0.06 | 0.0535 | 0.0353 | 0.0313 |

오늘 금리가 낮으면 곡선이 오르고 높으면 내려가며, 만기가 길수록 수익률이 장기 평균 쪽으로 간다.

# 정의

## 단기 금리의 확률미분방정식

다음 [확률미분방정식](stochastic-differential-equations.md)을 따르는 과정 $r_t$ 를 Cox–Ingersoll–Ross 과정이라 한다.[^1]

$$
dr_t=\kappa(\theta-r_t)\thinspace dt+\sigma\sqrt{r_t}\thinspace dW_t
$$

$\kappa\gt 0$ 은 **평균 회귀 속도(mean reversion speed)**, $\theta\gt 0$ 은 **장기 평균(long-run mean)**, $\sigma\gt 0$ 은 변동성 계수다. 첫 항은 금리가 $\theta$ 에서 벗어난 만큼에 $\kappa$ 를 곱한 속도로 되돌리고, 둘째 항은 크기가 $\sigma\sqrt{r_t}$ 인 잡음이다. 직관 절의 예는 $\kappa=0.5$, $\theta=0.03$, $\sigma=0.1155$ 다.

## 채권 가격

만기 $T$ 에 $1$ 을 주는 할인채(zero-coupon bond)의 시각 $t$ 가격을 다음으로 정한다.

$$
P(t,T)=\mathbb E\Bigl\lbrack\exp\Bigl(-\int_t^Tr_s\thinspace ds\Bigr)\Bigm\vert r_t\Bigr\rbrack
$$

기댓값은 위험중립 측도 아래에서 잡는다. 만기 $T$ 의 **수익률(yield)** 은 가격을 $e^{-y(T-t)}$ 로 쓸 때의 $y$, 곧 $y(t,T)=-\log P(t,T)/(T-t)$ 이다. $T$ 에 대한 $y$ 의 그래프를 **수익률 곡선(yield curve)** 이라 한다.

# 성질

## 음이 아닌 금리와 Feller 조건

$r_0\ge 0$ 이면 모든 $t$ 에서 $r_t\ge 0$ 이다. $0$ 에서는 잡음이 사라지고 표류 $\kappa\theta$ 가 양수여서 금리가 위로 밀려나기 때문이다.

$0$ 에 닿기까지 하는지는 표류와 잡음의 크기를 견주어 정해진다. $Z_t=4r_t/\sigma^2$ 로 두면 $Z$ 는 $0$ 근처에서 $\delta=4\kappa\theta/\sigma^2$ 차원 제곱 [Bessel 과정](bessel-processes.md)처럼 움직이고, 제곱 Bessel 과정은 $\delta\ge 2$ 일 때 $0$ 에 닿지 않는다. $\delta\ge 2$ 를 다시 쓰면 다음 부등식이다.

$$
2\kappa\theta\ge\sigma^2
$$

이 부등식을 **Feller 조건(Feller condition)** 이라 한다. 직관 절의 예는 $2\kappa\theta=0.03$, $\sigma^2=0.0133$ 으로 조건을 만족한다.

## 전이분포와 정상분포

시각 $t$ 의 분포를 적으려고 척도 $c$ 를 다음으로 둔다.

$$
c=\frac{2\kappa}{\sigma^2(1-e^{-\kappa t})}
$$

$r_0$ 이 주어졌을 때 $2cr_t$ 는 자유도 $4\kappa\theta/\sigma^2$, 비중심모수 $2cr_0e^{-\kappa t}$ 인 비중심 카이제곱 분포(noncentral chi-squared distribution)를 따른다.[^1] 평균은 표류 항만 남긴 상미분방정식 $m'=\kappa(\theta-m)$ 의 해와 같다.

$$
\mathbb E\lbrack r_t\rbrack=\theta+(r_0-\theta)e^{-\kappa t}
$$

$t\to\infty$ 이면 $r_t$ 의 분포는 모양모수 $2\kappa\theta/\sigma^2$, 척도모수 $\sigma^2/(2\kappa)$ 인 감마 분포로 수렴한다. 분산은 두 모수의 곱에 척도모수를 한 번 더 곱한 $\theta\sigma^2/(2\kappa)$ 다. 직관 절의 예에서 모양모수는 $2.25$ 이고 분산은 $0.03\times 0.0133=0.0004=0.02^2$ 이다.

## 채권 가격의 닫힌 꼴

남은 기간을 $\tau=T-t$ 로 두면 [Feynman–Kac 공식](feynman-kac.md)으로 $P(t,T)=F(\tau,r_t)$ 는 다음 편미분방정식을 만족한다. 금리 $r$ 이 소멸률 자리에 들어가 $-rF$ 항이 된다.

$$
\begin{aligned}
\partial_\tau F&=\kappa(\theta-r)\thinspace\partial_rF+\frac{1}{2}\sigma^2r\thinspace\partial_r^2F-rF\cr
F(0,r)&=1
\end{aligned}
$$

$F=A(\tau)e^{-B(\tau)r}$ 로 두면 $\partial_rF=-BF$, $\partial_r^2F=B^2F$, $\partial_\tau F=(A'/A-B'r)F$ 이다. 이것을 넣고 양변을 $F$ 로 나눈다.

$$
\frac{A'}{A}-B'r=-\kappa\theta B+\Bigl(\kappa B+\frac12\sigma^2B^2-1\Bigr)r
$$

모든 $r$ 에서 성립하려면 $r$ 의 계수와 상수항이 따로 맞아야 하므로 다음 두 [상미분방정식](ordinary-differential-equations.md)이 나온다. 초기조건은 $F(0,r)=1$ 에서 온다.

$$
\begin{aligned}
B'&=1-\kappa B-\frac{1}{2}\sigma^2B^2,\quad B(0)=0\cr
(\log A)'&=-\kappa\theta B,\quad A(0)=1
\end{aligned}
$$

$B$ 의 식은 Riccati 방정식이고 $\gamma=\sqrt{\kappa^2+2\sigma^2}$ 로 두면 해가 다음과 같다.[^1] $A$ 는 $-\kappa\theta B$ 를 적분해 얻는다.

$$
\begin{aligned}
B(\tau)&=\frac{2(e^{\gamma\tau}-1)}{(\gamma+\kappa)(e^{\gamma\tau}-1)+2\gamma}\cr
A(\tau)&=\left(\frac{2\gamma e^{(\kappa+\gamma)\tau/2}}{(\gamma+\kappa)(e^{\gamma\tau}-1)+2\gamma}\right)^{2\kappa\theta/\sigma^2}
\end{aligned}
$$

수익률은 $y=(B(\tau)r_t-\log A(\tau))/\tau$ 로 $r_t$ 에 대해 일차다. 이런 모형을 아핀 기간 구조 모형(affine term structure model)이라 한다.

## 수익률 곡선의 모양

$\tau\to 0$ 이면 $B(\tau)\approx\tau$, $\log A(\tau)\approx 0$ 이어서 $y\to r_t$ 이다. $\tau\to\infty$ 이면 $B$ 는 상수로 가고 $\log A$ 는 $\tau$ 에 비례해 자라므로, $y$ 는 $r_t$ 와 무관한 값 $2\kappa\theta/(\gamma+\kappa)$ 로 간다.

직관 절의 예에서 $\gamma\approx 0.526$ 이고 이 값은 $0.0292$ 로 장기 평균 $0.03$ 보다 작다. 할인 인자 $e^{-x}$ 가 볼록하므로 금리가 흔들리면 할인 인자의 기댓값이 평균 금리로 할인한 값보다 커지고, 그만큼 수익률이 낮아진다. 오늘 금리가 이 값보다 충분히 낮으면 곡선이 오르고, 높으면 내려간다.

# 활용

- 채권 옵션. 할인채에 대한 유럽형 옵션의 가격도 비중심 카이제곱 분포의 분포함수로 닫힌 꼴이 된다.[^1]
- 다른 모형의 분산. [Heston 모형](heston-model.md)은 주가의 분산이 이 과정을 따르는 모형이고, 특성함수를 구하는 Riccati 방정식이 채권 가격의 Riccati 방정식과 같은 꼴이다.
- 신용 위험. 부도 강도 $\lambda_t$ 를 이 과정으로 두면 부도하지 않을 확률 $\mathbb E\lbrack\exp(-\int_0^T\lambda_t\thinspace dt)\rbrack$ 가 채권 가격과 같은 식으로 계산된다.
- Vasicek 모형과의 비교. Ornstein–Uhlenbeck 과정을 금리에 쓴 [Vasicek 모형](vasicek-model.md)도 채권 가격이 닫힌 꼴이지만 금리가 음수가 될 확률이 양수다.

[^1]: John C. Cox, Jonathan E. Ingersoll, and Stephen A. Ross, "A theory of the term structure of interest rates", *Econometrica* 53 (1985), 385–407.

# 연관 문서

## 선수지식

- [Bessel 과정](bessel-processes.md)
- [Feynman–Kac 공식](feynman-kac.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
