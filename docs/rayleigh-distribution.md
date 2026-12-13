# Rayleigh 분포

# 개요

**Rayleigh 분포(Rayleigh distribution)** 는 가로 오차와 세로 오차가 서로 독립이고 같은 [정규분포](normal-distribution.md)를 따르는 점이 원점에서 떨어진 거리의 분포다. 과녁에 화살을 쏘면 가로로 빗나간 거리와 세로로 빗나간 거리가 각각 평균 $0$ 인 정규분포를 따르는데, 궁수에게 필요한 것은 과녁 중심에서 얼마나 멀리 박히는지다. Rayleigh 분포는 이 거리가 반지름 $r$ 바깥에 떨어질 확률을 $e^{-r^2/(2\sigma^2)}$ 하나로 준다.

# 직관

화살이 박힌 점을 $(X,Y)$ 라 하고, $X$ 와 $Y$ 가 서로 독립으로 평균 $0$, 표준편차 $1$ cm 인 정규분포를 따른다고 둔다. 가로 오차만 보면 $-1$ cm 와 $1$ cm 사이에 떨어질 확률이 약 $0.68$ 이다. 반지름 $1$ cm 인 원 안에 떨어질 확률을 구한다.

$(X,Y)$ 의 결합밀도는 두 정규밀도의 곱 $e^{-(x^2+y^2)/2}/(2\pi)$ 이고 원점까지의 거리 $\rho$ 에만 의존한다. [극좌표](polar-coordinates.md)로 바꾸면 넓이 요소가 $\rho\thinspace d\rho\thinspace d\theta$ 이므로, 반지름 $r$ 인 원 안에 떨어질 확률은 다음이다.

$$
\begin{aligned}
P(R\le r)&=\int_0^{2\pi}\int_0^r\frac{1}{2\pi}e^{-\rho^2/2}\rho\thinspace d\rho\thinspace d\theta\cr
&=\int_0^r e^{-\rho^2/2}\rho\thinspace d\rho\cr
&=\Bigl\lbrack -e^{-\rho^2/2}\Bigr\rbrack_0^r=1-e^{-r^2/2}
\end{aligned}
$$

둘째 줄은 $\theta$ 로 적분해 $2\pi$ 를 지운 것이고, 셋째 줄은 $\rho e^{-\rho^2/2}$ 의 원시함수가 $-e^{-\rho^2/2}$ 인 것을 쓴 것이다.

$r=1$ 이면 $1-e^{-1/2}\approx 0.39$ 이고, $r=2$ 이면 $1-e^{-2}\approx 0.86$ 이다. 가로 오차 하나가 $\pm1$ cm 안에 들 확률은 $0.68$ 이지만, 거리에는 두 방향의 오차가 함께 들어가므로 반지름 $1$ cm 원 안에 들 확률은 $0.39$ 다.

# 정의

$\sigma\gt 0$ 에 대해 다음을 만족하는 확률변수 $R\ge 0$ 는 모수 $\sigma$ 인 **Rayleigh 분포** 를 따른다고 한다.

$$
P(R\gt r)=e^{-r^2/(2\sigma^2)}\qquad(r\ge 0)
$$

이것을 미분해 부호를 바꾸면 밀도가 나온다.

$$
f(r)=\frac{r}{\sigma^2}e^{-r^2/(2\sigma^2)}\qquad(r\ge 0)
$$

직관 절의 화살은 $\sigma=1$ cm 인 경우다. $X$, $Y$ 가 독립으로 $N(0,\sigma^2)$ 를 따르면 $R=\sqrt{X^2+Y^2}$ 가 모수 $\sigma$ 인 Rayleigh 분포를 따르고, 증명은 직관 절의 극좌표 계산에서 $e^{-\rho^2/2}$ 를 $e^{-\rho^2/(2\sigma^2)}/\sigma^2$ 로 바꾼 것이다.

$r^2/(2\sigma^2)=\bigl(r/(\sqrt2\thinspace\sigma)\bigr)^2$ 이므로 생존함수를 $\exp\bigl(-(r/(\sqrt2\thinspace\sigma))^2\bigr)$ 로 쓰면 Rayleigh 분포는 형상 모수 $2$, 척도 모수 $\sqrt2\sigma$ 인 [Weibull 분포](weibull-distribution.md)다.

# 성질

## 평균, 분산, 중앙값

Weibull 분포의 적률 공식 $\mathbb E\lbrack R^s\rbrack=(\sqrt2\sigma)^s\Gamma(1+s/2)$ 에서 다음이 나온다.

$$
\begin{aligned}
\mathbb E\lbrack R\rbrack&=\sqrt2\thinspace\sigma\thinspace\Gamma(3/2)=\sigma\sqrt{\pi/2}\approx 1.253\sigma\cr
\mathbb E\lbrack R^2\rbrack&=2\sigma^2\thinspace\Gamma(2)=2\sigma^2\cr
\mathrm{Var}(R)&=\Bigl(2-\frac\pi2\Bigr)\sigma^2\approx 0.429\sigma^2
\end{aligned}
$$

첫 줄은 $\Gamma(3/2)=\sqrt\pi/2$ 를 쓴 것이고, 분산은 둘째 줄에서 첫 줄의 제곱을 뺀 것이다. $e^{-r^2/(2\sigma^2)}=1/2$ 을 풀면 $r^2=2\sigma^2\log 2$ 이므로 중앙값은 $\sigma\sqrt{2\log 2}\approx 1.177\sigma$ 다. 밀도를 미분하면 $f'(r)\propto(1-r^2/\sigma^2)e^{-r^2/(2\sigma^2)}$ 이므로 $f$ 는 $r=\sigma$ 에서 가장 크다. 직관 절의 화살은 평균 $1.25$ cm 떨어지고, 절반이 반지름 $1.18$ cm 원 안에 든다.

## 거리의 제곱과 방향

$P(R^2\gt s)=e^{-s/(2\sigma^2)}$ 이므로 $R^2=X^2+Y^2$ 은 평균 $2\sigma^2$ 인 [지수분포](exponential-distribution.md)를 따른다. $\sigma=1$ 이면 $R^2$ 은 자유도 $2$ 인 [카이제곱 분포](chi-squared-distribution.md)다.

$(X,Y)=(R\cos\Theta,R\sin\Theta)$ 로 쓰면 $R$ 과 $\Theta$ 는 서로 독립이고 $\Theta$ 는 $\lbrack 0,2\pi)$ 에서 균등분포를 따른다. 직관 절의 결합밀도를 극좌표로 쓰고 넓이 요소의 $\rho$ 를 곱하면 $(\rho,\theta)$ 의 밀도가 $\rho e^{-\rho^2/2}/(2\pi)$ 이고, 이것이 $\rho$ 만의 함수와 $\theta$ 에 대한 상수의 곱이므로 두 변수가 독립이다.

## Box–Muller 변환

위 성질을 거꾸로 쓰면 균등분포에서 정규분포 표본을 만든다. $U_1,U_2$ 가 서로 독립으로 $(0,1)$ 의 균등분포를 따르면 $R=\sqrt{-2\log U_1}$ 은 $\sigma=1$ 인 Rayleigh 분포를 따르고, $\Theta=2\pi U_2$ 로 두면 $R\cos\Theta$ 와 $R\sin\Theta$ 는 서로 독립인 표준정규 변수다. 이것을 **Box–Muller 변환(Box–Muller transform)** 이라 한다.

## 모수의 추정

표본 $r_1,\dots,r_n$ 의 로그가능도는 밀도의 로그를 더한 것이다.

$$
\ell(\sigma)=\sum_{i=1}^n\log r_i-2n\log\sigma-\frac{1}{2\sigma^2}\sum_{i=1}^nr_i^2
$$

$\sigma$ 로 미분해 $0$ 으로 두면 다음 식을 풀게 된다.

$$
\begin{aligned}
-\frac{2n}{\sigma}+\frac{1}{\sigma^3}\sum_{i=1}^nr_i^2&=0\cr
\hat\sigma^2&=\frac{1}{2n}\sum_{i=1}^nr_i^2
\end{aligned}
$$

$R_i^2$ 의 평균이 $2\sigma^2$ 이므로 $\hat\sigma^2$ 은 불편추정량이다.

## 무작위 진동의 합

진폭이 $1$ 이고 위상이 서로 독립으로 균등한 진동 $n$ 개를 더한 합의 진폭을 $A_n$ 이라 한다. 각 진동은 평면의 단위 벡터 $(\cos\phi_k,\sin\phi_k)$ 이다. 위상이 균등하면 $E\cos\phi_k=E\sin\phi_k=0$, $E\cos^2\phi_k=E\sin^2\phi_k=1/2$, $E\cos\phi_k\sin\phi_k=0$ 이다. 그래서 합의 두 좌표는 평균 $0$, 분산 $n/2$ 이며 상관이 없다. [중심극한정리](central-limit-theorem.md)로 두 좌표를 $\sqrt n$ 으로 나눈 것이 독립인 평균 $0$, 분산 $1/2$ 의 정규분포로 가므로, $A_n/\sqrt n$ 은 $\sigma=1/\sqrt2$ 인 Rayleigh 분포로 분포수렴한다. Rayleigh 는 이 문제에서 이 분포를 얻었다.[^1]

# 활용

- 무선 통신. 신호가 건물과 지형에 흩어져 여러 경로로 도착하면, 수신 진폭은 위상이 제각각인 성분의 합이므로 무작위 진동의 합 절에 따라 Rayleigh 분포를 따른다. 이 현상을 Rayleigh 페이딩(Rayleigh fading)이라 한다.[^2]
- 사격과 측위의 정확도. 원형 공산 오차(circular error probable)는 표적의 절반이 들어가는 원의 반지름이고, 두 방향 오차가 독립이고 표준편차가 같으면 중앙값 $1.177\sigma$ 다.
- [생일 문제](birthday-problem.md)에서 $N$ 개의 날 가운데 처음으로 같은 날이 나올 때까지 뽑은 수를 $\sqrt N$ 으로 나눈 것은 $\sigma=1$ 인 Rayleigh 분포로 분포수렴한다.
- 정규분포의 표본을 만드는 Box–Muller 변환은 균등분포에서 Rayleigh 분포를 거쳐 정규분포로 간다.

[^1]: Lord Rayleigh, "On the resultant of a large number of vibrations of the same pitch and of arbitrary phase", *Philosophical Magazine* 10 (1880), 73–78.
[^2]: D. Tse, P. Viswanath, *Fundamentals of Wireless Communication*, Cambridge University Press (2005), §2.4.

# 연관 문서

## 선수지식

- [Weibull 분포](weibull-distribution.md)
- [정규분포](normal-distribution.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics
