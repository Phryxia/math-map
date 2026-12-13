# 정규분포

# 개요

**정규분포(normal distribution, Gaussian distribution)** 는 평균에서 가장 잦고 평균에서 멀어질수록 빠르게 드물어지는, 종 모양의 [실수](real-numbers.md) 값 분포다. 동전을 $100$ 번 던져 앞면의 수를 세는 일을 여러 번 되풀이하면, 그 수들의 막대그래프가 $50$ 을 꼭짓점으로 한 종 모양이 된다. 정규분포는 이런 종 모양을 평균과 분산 두 수로 적고, 작은 효과가 많이 더해진 양이 어느 구간에 들 확률을 밀도의 적분으로 계산하게 한다.

# 직관

평균 $m$, 분산 $\sigma^2$ 인 종 모양을 밀도 $e^{-(x-m)^2/(2\sigma^2)}$ 에 상수를 곱한 꼴로 적는다. 밀도 앞의 상수 $1/\sqrt{2\pi\sigma^2}$ 는 전체 확률을 $1$ 로 맞추는 값이다. $m=0$, $\sigma=1$ 이면 이 상수가 맞는지 확인하려면 $I=\int_{-\infty}^\infty e^{-x^2/2}\thinspace dx$ 를 알아야 한다. $e^{-x^2/2}$ 의 원시함수는 초등함수로 쓸 수 없으므로 미적분의 기본정리로는 이 값이 나오지 않는다.

변수가 하나여서 막혔으므로 같은 적분을 두 번 곱해 변수를 둘로 늘린다.

$$
I^2=\int_{-\infty}^\infty\int_{-\infty}^\infty e^{-(x^2+y^2)/2}\thinspace dx\thinspace dy
$$

피적분함수는 원점에서의 거리 $r=\sqrt{x^2+y^2}$ 에만 의존한다. [극좌표](polar-coordinates.md)로 바꾸면 넓이 요소가 $r\thinspace dr\thinspace d\theta$ 가 되고, 덧붙은 $r$ 때문에 원시함수가 $-e^{-r^2/2}$ 로 나온다.

$$
\begin{aligned}
I^2&=\int_0^{2\pi}\int_0^\infty e^{-r^2/2}\thinspace r\thinspace dr\thinspace d\theta\cr
&=\int_0^{2\pi}\Bigl\lbrack -e^{-r^2/2}\Bigr\rbrack_0^\infty\thinspace d\theta\cr
&=\int_0^{2\pi}1\thinspace d\theta=2\pi
\end{aligned}
$$

그래서 $I=\sqrt{2\pi}$ 이고 상수가 맞다. 이중적분을 반복적분으로 쓰는 단계는 [Fubini–Tonelli 정리](fubini-tonelli.md)가 보장한다. 같은 계산이 독립인 두 표준정규 변수 $(X,Y)$ 의 결합밀도가 회전에 불변이라는 사실을 보여 준다.

# 정의

## 일변량 정규분포

$m\in\mathbb R$, $\sigma^2\gt 0$ 일 때 밀도가 다음 함수인 분포를 평균 $m$, 분산 $\sigma^2$ 인 **정규분포** 라 하고 $N(m,\sigma^2)$ 으로 쓴다.

$$
f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}\exp\negthinspace\left(-\frac{(x-m)^2}{2\sigma^2}\right)
$$

$N(0,1)$ 을 **표준정규분포(standard normal distribution)** 라 하고, 그 분포함수를

$$
\Phi(x)=\int_{-\infty}^x\frac{1}{\sqrt{2\pi}}e^{-u^2/2}\thinspace du
$$

로 쓴다. $\Phi(0)=0.5$, $\Phi(1)\approx 0.841$, $\Phi(1.96)\approx 0.975$ 이다. 분산이 $0$ 인 경우는 한 점 $m$ 에 확률 $1$ 을 주는 분포로 두고 **퇴화 정규분포(degenerate normal distribution)** 라 한다.

$X\sim N(m,\sigma^2)$ 일 때 $(X-m)/\sigma$ 로 바꾸는 것을 **표준화(standardization)** 라 한다. 동전 $100$ 번의 앞면 수를 $N(50,25)$ 로 근사하면 $60$ 의 표준화 값은 $(60-50)/5=2$ 이고, 앞면이 $60$ 번 이하일 확률은 $\Phi(2)\approx 0.977$ 로 근사된다.

## 다변량 정규분포

$\mathbb R^d$ 값 확률벡터 $X$ 가 모든 $a\in\mathbb R^d$ 에서 $a^\top X$ 가 (퇴화를 포함한) 일변량 정규분포를 따르면 $X$ 를 **다변량 정규분포(multivariate normal distribution)** 를 따른다고 한다. 평균벡터 $\mu=\mathbb E X$ 와 [공분산](covariance.md)[행렬](matrices.md) $\Sigma=\mathbb E\lbrack(X-\mu)(X-\mu)^\top\rbrack$ 를 써서 $N(\mu,\Sigma)$ 로 쓴다.

$Z\sim N(0,1)$ 이면 $a^\top(Z,Z)=(a_1+a_2)Z$ 가 $N(0,(a_1+a_2)^2)$ 를 따르므로 $(Z,Z)$ 는 다변량 정규분포를 따른다. 공분산행렬은 성분이 모두 $1$ 인 $2\times 2$ 행렬이고, 분포는 직선 $y=x$ 위에 실린다.

# 성질

## 표준화와 공분산행렬

$Z\sim N(0,1)$ 이면 $X=m+\sigma Z$ 는 $N(m,\sigma^2)$ 을 따르고, 거꾸로 $X\sim N(m,\sigma^2)$ 이면 $(X-m)/\sigma\sim N(0,1)$ 이다. 다변량 정규분포는 $\mu$ 와 $\Sigma$ 로 결정되고, $\Sigma$ 는 대칭이고 양의 준정부호다. 대칭은 $(X-\mu)(X-\mu)^\top$ 이 대칭이어서 나온다. 양의 준정부호는 $a^\top\Sigma a$ 가 $a^\top X$ 의 분산이어서 음이 아니기 때문이다.

$\Sigma$ 가 가역이면 밀도는

$$
f(x)=\frac{1}{(2\pi)^{d/2}(\det\Sigma)^{1/2}}\exp\negthinspace\left(-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\right)
$$

이다. $\Sigma$ 가 특이이면 분포는 $\mu+\mathrm{range}(\Sigma)$ 라는 낮은 차원의 아핀 부분공간에 실리고 Lebesgue 측도에 대한 밀도가 없다. $\Sigma a=0$ 인 $a$ 에서는 $a^\top X$ 의 분산이 $0$ 이어서 $a^\top X=a^\top\mu$ 로 고정되기 때문이다. 정의 절의 $(Z,Z)$ 가 이 경우이고, $a=(1,-1)$ 이 $X_1-X_2=0$ 을 준다.

성분마다 정규분포를 따르는 것만으로는 다변량 정규분포가 아니다. $Z\sim N(0,1)$ 이고 $\varepsilon$ 이 $Z$ 와 독립이며 $\pm 1$ 을 반씩 갖는 부호이면 $Y=\varepsilon Z$ 도 $N(0,1)$ 이다. $Z$ 의 분포가 $0$ 에 대해 대칭이기 때문이다. 그러나 $Z+Y=(1+\varepsilon)Z$ 는 $\varepsilon=-1$ 일 때 $0$ 이어서 확률 $\tfrac12$ 로 $0$ 이고, 정규분포가 아니다.

## 적률과 특성함수

$Z\sim N(0,1)$ 이면 홀수 차 적률은 $0$ 이고 $\mathbb E Z^{2k}=(2k-1)(2k-3)\cdots 3\cdot 1$ 이다. 표준정규밀도를 $\varphi$ 라 하면 $x\varphi(x)=-\varphi'(x)$ 이므로, [부분적분](integration-by-parts.md)으로 다음이 나온다.

$$
\begin{aligned}
\mathbb E Z^{n+1}&=\int x^n\cdot x\varphi(x)\thinspace dx=-\int x^n\varphi'(x)\thinspace dx\cr
&=n\int x^{n-1}\varphi(x)\thinspace dx=n\thinspace\mathbb E Z^{n-1}
\end{aligned}
$$

경계항 $x^n\varphi(x)$ 는 양 끝에서 $0$ 이다. $\mathbb E Z^0=1$ 에서 시작하면 $\mathbb E Z^2=1$, $\mathbb E Z^4=3\cdot 1=3$ 이고, $\mathbb E Z=0$ 에서 시작하면 홀수 차가 모두 $0$ 이다.

$X\sim N(m,\sigma^2)$ 의 [적률생성함수](moment-generating-function.md)와 [특성함수](characteristic-functions.md)는

$$
\mathbb E e^{tX}=e^{mt+\sigma^2t^2/2},\qquad \mathbb E e^{itX}=e^{imt-\sigma^2t^2/2}
$$

이다. $X=m+\sigma Z$ 이므로 $Z$ 의 경우만 보이면 된다. 지수를 완전제곱으로 고치면 적분이 정규밀도의 전체 적분 $1$ 이 된다.

$$
\begin{aligned}
\mathbb E e^{tZ}&=\int\frac{1}{\sqrt{2\pi}}e^{tx-x^2/2}\thinspace dx\cr
&=e^{t^2/2}\int\frac{1}{\sqrt{2\pi}}e^{-(x-t)^2/2}\thinspace dx=e^{t^2/2}
\end{aligned}
$$

$N(\mu,\Sigma)$ 의 특성함수는 다음과 같다.

$$
\mathbb E e^{i\thinspace t^\top X}=\exp\negthinspace\left(i\thinspace t^\top\mu-\tfrac12 t^\top\Sigma t\right)
$$

$t^\top X$ 가 평균 $t^\top\mu$, 분산 $t^\top\Sigma t$ 인 일변량 정규분포를 따르므로 일변량 공식에 $t=1$ 을 넣은 것이다. 특성함수가 분포를 결정하므로 분포가 $\mu$ 와 $\Sigma$ 로 결정된다.

## 선형변환

$X\sim N(\mu,\Sigma)$ 이고 $A$ 가 $k\times d$ 행렬, $b\in\mathbb R^k$ 이면

$$
AX+b\sim N(A\mu+b,\thinspace A\Sigma A^\top)
$$

이다. $a^\top(AX+b)=(A^\top a)^\top X+a^\top b$ 가 정규분포를 따르므로 정의에서 바로 나온다. 양의 준정부호 $\Sigma$ 마다 $\Sigma=LL^\top$ 인 $L$ 을 잡고 독립 표준정규 벡터 $Z$ 로 $X=\mu+LZ$ 를 두면 $N(\mu,\Sigma)$ 가 존재한다. 위 공식에서 $Z$ 의 공분산이 단위행렬이므로 $X$ 의 공분산이 $LIL^\top=\Sigma$ 다.

## 독립 합

$X\sim N(m_1,\sigma_1^2)$ 과 $Y\sim N(m_2,\sigma_2^2)$ 이 독립이면 다음이 성립한다.

$$
X+Y\sim N(m_1+m_2,\thinspace\sigma_1^2+\sigma_2^2)
$$

독립이면 합의 특성함수가 각 특성함수의 곱이고, 곱하면 지수가 더해진다.

$$
\begin{aligned}
\mathbb E e^{it(X+Y)}&=e^{im_1t-\sigma_1^2t^2/2}\cdot e^{im_2t-\sigma_2^2t^2/2}\cr
&=e^{i(m_1+m_2)t-(\sigma_1^2+\sigma_2^2)t^2/2}
\end{aligned}
$$

역도 성립한다. 독립인 $X,Y$ 의 합이 정규분포를 따르면 $X$ 와 $Y$ 도 각각 정규분포를 따른다. 이것이 [Cramér 분해 정리](cramer-decomposition.md)이고 증명은 특성함수가 전해석함수라는 것과 Hadamard 인수분해 정리(Hadamard factorization theorem)를 쓴다. 이 정리는 [Weierstrass 인수분해 정리](weierstrass-factorization.md)를 유한 위수의 전해석함수로 좁힌 것이다.

## 무상관과 독립

$(X,Y)$ 가 다변량 정규분포를 따르면 $\mathrm{Cov}(X,Y)=0$ 과 $X,Y$ 의 독립이 동치다. 공분산행렬이 블록대각이면 특성함수가 두 인수의 곱으로 갈라진다. 정의 절의 $Z$ 와 $Y=\varepsilon Z$ 는 공분산이 $0$ 이지만 $\lvert Y\rvert=\lvert Z\rvert$ 이므로 독립이 아니고, 둘은 함께 다변량 정규분포를 따르지 않는다.

## 조건부분포

$X=(X_1,X_2)$ 가 $N(\mu,\Sigma)$ 를 따르고 $\Sigma$ 를 같은 방식으로 블록 $\Sigma_{11},\Sigma_{12},\Sigma_{21},\Sigma_{22}$ 로 나누며 $\Sigma_{22}$ 가 가역이면

$$
X_1\mid X_2=x_2\thickspace\sim\thickspace N\bigl(\mu_1+\Sigma_{12}\Sigma_{22}^{-1}(x_2-\mu_2),\thickspace\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\bigr)
$$

이다. 조건부 평균은 $x_2$ 의 일차함수이고 조건부 공분산은 $x_2$ 에 의존하지 않으며 $\Sigma_{22}$ 의 [Schur 보수](schur-complement.md)다. 증명은 $W=X_1-\Sigma_{12}\Sigma_{22}^{-1}X_2$ 를 두는 데서 시작한다. $(W,X_2)$ 는 $X$ 의 선형변환이어서 다변량 정규이고, 공분산을 계산하면 $0$ 이다.

$$
\begin{aligned}
\mathrm{Cov}(W,X_2)&=\Sigma_{12}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{22}\cr
&=0
\end{aligned}
$$

그래서 $W$ 는 $X_2$ 와 독립이다. $X_1=W+\Sigma_{12}\Sigma_{22}^{-1}X_2$ 에서 $X_2=x_2$ 로 고정하면 둘째 항이 상수가 되고, 남은 $W$ 의 분포는 조건에 영향을 받지 않는다. $W$ 의 평균은 $\mu_1-\Sigma_{12}\Sigma_{22}^{-1}\mu_2$ 이고 공분산은 $\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}$ 이므로 위 식이 나온다.

예로 평균 $0$, 분산 $1$, 상관 $\rho$ 인 두 변수에서는 $X_1\mid X_2=x$ 가 $N(\rho x,\thinspace 1-\rho^2)$ 이다. $\rho=0.8$ 이고 $x=1$ 이면 조건부 평균은 $0.8$, 조건부 분산은 $0.36$ 이다.

## 꼬리

$Z\sim N(0,1)$ 이고 $t\gt 0$ 이면

$$
\frac{t}{1+t^2}\cdot\frac{e^{-t^2/2}}{\sqrt{2\pi}}\le P(Z\gt t)\le\frac1t\cdot\frac{e^{-t^2/2}}{\sqrt{2\pi}}
$$

이다. 오른쪽 부등식은 $u\ge t$ 에서 $1\le u/t$ 를 피적분함수에 곱하면 원시함수가 보이는 적분이 되어 나온다.

$$
\begin{aligned}
P(Z\gt t)&\le\int_t^\infty\frac{u}{t}\cdot\frac{e^{-u^2/2}}{\sqrt{2\pi}}\thinspace du\cr
&=\frac1t\cdot\frac{e^{-t^2/2}}{\sqrt{2\pi}}
\end{aligned}
$$

왼쪽 부등식은 $-e^{-u^2/2}/u$ 를 미분하면 $(1+u^{-2})e^{-u^2/2}$ 가 된다는 데서 나온다. $u\ge t$ 에서 $1+u^{-2}\le 1+t^{-2}$ 이므로 다음이 성립하고, 양변을 $1+t^{-2}$ 로 나누면 된다.

$$
\begin{aligned}
\frac1t\cdot\frac{e^{-t^2/2}}{\sqrt{2\pi}}&=\int_t^\infty(1+u^{-2})\frac{e^{-u^2/2}}{\sqrt{2\pi}}\thinspace du\cr
&\le(1+t^{-2})\thinspace P(Z\gt t)
\end{aligned}
$$

$t=2$ 에서 두 경계는 $0.0216$ 과 $0.0270$ 이고 실제 값은 $0.0228$ 이다. $t$ 가 클수록 두 경계의 비 $t^2/(1+t^2)$ 가 $1$ 로 간다. 꼬리 확률이 $e^{-t^2/2}$ 의 속도로 줄어든다는 것이 [집중부등식](concentration-inequalities.md)에서 sub-Gauss 조건의 기준이 된다.

## 최대 엔트로피

평균과 분산이 주어진 실수 위의 밀도 가운데 미분 엔트로피 $-\int f\log f$ 가 가장 큰 것은 정규분포다. [Shannon 엔트로피](entropy.md)의 연속판에서, $N(m,\sigma^2)$ 의 미분 엔트로피는 $\frac12\log(2\pi e\sigma^2)$ 이다. 증명은 평균과 분산이 같은 임의의 밀도 $g$ 와 정규밀도 $f$ 사이의 [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)가 $0$ 이상이라는 부등식이다. 미분 엔트로피를 $h$ 로 쓰면 다음과 같다.

$$
\begin{aligned}
0\le\mathrm{KL}(g\Vert f)&=-h(g)-\int g\log f\cr
&=-h(g)+h(f)
\end{aligned}
$$

둘째 줄은 $\log f$ 가 $x$ 의 이차식이어서 $\int g\log f$ 가 $g$ 의 평균과 분산에만 의존하고, 그래서 $\int f\log f=-h(f)$ 와 같기 때문이다. $\sigma=1$ 이면 미분 엔트로피는 약 $1.419$ nat 이다.

# 활용

- [중심극한정리](central-limit-theorem.md)는 유한한 분산을 갖는 독립 동일분포 합의 표준화가 $N(0,1)$ 로 분포수렴한다는 정리이고, [신뢰구간](confidence-intervals.md)과 [가설검정](hypothesis-testing.md)의 정규근사가 이 정리를 쓴다.
- [Gauss 과정](gaussian-processes.md)은 유한 개 시점의 값이 다변량 정규분포를 따르는 과정이고, 회귀의 사후분포는 조건부분포 공식으로 계산한다.
- [Brown 운동](brownian-motion.md)의 증분 $B_t-B_s$ 는 $N(0,t-s)$ 를 따른다.
- [선형회귀](linear-regression.md)에서 잡음을 독립 $N(0,\sigma^2)$ 로 두면 [최대가능도 추정](maximum-likelihood.md)이 최소제곱법과 같아진다.
- [주성분 분석](principal-component-analysis.md)은 공분산행렬의 고유벡터를 찾는 방법이고, 다변량 정규분포에서는 밀도의 등고선인 타원체의 축이 그 고유벡터다.

# 연관 문서

## 선수지식

- [확률밀도](probability-density.md)
- [공분산](covariance.md)

## 더 알아보기

### 정규분포에서 유도되는 분포

- [카이제곱 분포](chi-squared-distribution.md)
- [로그정규분포](lognormal-distribution.md)
- [Rayleigh 분포](rayleigh-distribution.md)

### 구조와 확장

- [Cramér 분해 정리](cramer-decomposition.md)
- [Gauss 과정](gaussian-processes.md)
- [Gauss 등주부등식](gaussian-isoperimetric-inequality.md)
- [Hermite 다항식](hermite-polynomials.md)

### 추정과 근사

- [James–Stein 추정량](james-stein-estimator.md)
- [Stein 방법](stein-method.md)
- [기회 제약 계획법](chance-constrained-programming.md)

#probability #statistics #analysis
