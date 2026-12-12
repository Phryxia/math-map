# 확률변수

# 개요

**확률변수(random variable)** 는 우연에 따라 정해지는 수를 함수로 적은 것이다. 주사위 두 개를 던져 눈의 합을 보면, 합은 두 눈의 순서쌍 $36$ 개 각각에 $2$ 부터 $12$ 까지의 수를 대응시키는 함수다. 확률변수는 이런 함수를 적분해 기댓값을 구하고, 함숫값이 어떻게 퍼지는지로 합이 $7$ 일 확률 같은 양을 계산한다.

# 직관

주사위 두 개를 던지면 결과는 두 눈의 순서쌍 $36$ 개이고 각각 확률 $1/36$ 이다. 관심 있는 것은 순서쌍 자체가 아니라 눈의 합 $S$ 처럼 순서쌍마다 정해지는 수다. 순서쌍에 수를 붙이는 함수가 확률변수이고, $S=7$ 일 확률은 합이 $7$ 인 순서쌍 $6$ 개의 확률을 더한 $1/6$ 이다.

## 합의 기댓값

합 $S$ 의 기댓값은 두 가지로 계산할 수 있다. 표본공간에서는 순서쌍 $36$ 개마다 합에 $1/36$ 을 곱해 더한다. 값 쪽에서는 합의 값 $k$ 마다 $k$ 에 $P(S=k)$ 를 곱해 더한다.

$$
\begin{aligned}
\mathbb E\lbrack S\rbrack&=\sum_{(i,j)}(i+j)\cdot\frac1{36}\cr
\mathbb E\lbrack S\rbrack&=\sum_{k=2}^{12}k\thinspace P(S=k)
\end{aligned}
$$

첫 합은 순서쌍 $(i,j)$ 36 개를 모두 돌고, 둘째 합은 합의 값 $k$ 를 돈다. 둘 다 $7$ 이다. 앞의 식은 확률공간 위의 적분이고 뒤의 식은 분포 위의 적분이라, 분포만 알면 표본공간 없이 기댓값이 나온다.

## 연속 확률변수

$[0,1]$ 에서 무작위로 점 $U$ 를 뽑으면 $P(U=u)=0$ 이라 값마다 확률을 곱해 더할 수 없다. 대신 $P(U\in[a,b])=b-a$ 처럼 구간의 확률을 쓰고, 기댓값은 $U$ 를 Lebesgue 측도로 적분한 $\int_0^1 u\thinspace du=1/2$ 다. 주사위와 $U$ 를 같은 정의로 다루려면 확률을 집합에 주는 [측도](measure.md)와 그 위의 적분이 있어야 한다.

# 정의

확률공간을 $(\Omega,\mathcal F,P)$ 라 하자. 여기서 $\mathcal F$ 는 $\Omega$ 위의 $\sigma$ 대수이고 $P$ 는 $P(\Omega)=1$ 인 측도다. 실직선 $\mathbb R$ 에는 Borel $\sigma$ 대수 $\mathcal B$ 를 준다.

**확률변수(random variable)** 란 [가측함수](measurable-functions.md) $X:\Omega\to\mathbb R$, 곧 모든 Borel 집합 $B$ 에 대해 $X$ 의 역상이 $\mathcal F$ 에 속하는 함수다.

$$
X^{-1}(B)=\lbrace\omega\in\Omega: X(\omega)\in B\rbrace\in\mathcal F\qquad(\forall B\in\mathcal B)
$$

$X$ 의 **분포(law, distribution)** 는 $P$ 를 $X$ 로 밀어 보낸 [상측도](pushforward-measure.md)다.

$$
P_X(B)=P\negthinspace\left(X^{-1}(B)\right),\qquad B\in\mathcal B
$$

**누적분포함수(cumulative distribution function)** 는 다음 함수다.

$$
F_X(t)=P_X\big((-\infty,t\rbrack\big)=P(X\le t)
$$

두 주사위의 합 $S$ 에서 $S^{-1}(\lbrace 7\rbrace)$ 는 순서쌍 $6$ 개이므로 $P_S(\lbrace 7\rbrace)=1/6$ 이고, $F_S(3)=P(S\le 3)=3/36$ 이다. $F_X$ 는 우연속이고 단조증가하며 양 끝에서 $0$ 과 $1$ 로 간다.

## 기댓값

$X$ 가 음이 아니거나 적분 가능할 때 **기댓값(expectation)** 은 $P$ 에 대한 [Lebesgue 적분](lebesgue-integral.md)이다[^2]. 상측도의 적분 변환 공식을 쓰면 분포만으로도 계산된다.

$$
\mathbb E[X]=\int_\Omega X\thinspace dP=\int_{\mathbb R} t\thinspace dP_X(t)
$$

적분 가능하다는 것은 $X$ 의 절댓값의 기댓값이 유한하다는 뜻이다. 더 일반적으로 Borel 함수 $g$ 에 대해 다음이 성립한다.

$$
\mathbb E[g(X)]=\int_{\mathbb R} g(t)\thinspace dP_X(t)
$$

이산형이면 $P_X$ 가 가산개의 점에 질량을 주므로 적분은 합이 되고, $P_X$ 가 Lebesgue 측도에 대해 절대연속이면 [Radon–Nikodym 정리](radon-nikodym.md)가 주는 밀도 $f$ 로 적분이 된다.

$$
\mathbb E[g(X)]=\sum_k g(x_k)\thinspace p_k
\qquad\text{또는}\qquad
\mathbb E[g(X)]=\int_{\mathbb R} g(t)f(t)\thinspace dt
$$

## 분산

2차 모멘트가 유한할 때 **분산(variance)** 과 **표준편차(standard deviation)** 를 다음으로 정의한다.

$$
\mathrm{Var}(X)=\mathbb E\negthinspace\left[(X-\mathbb E X)^2\right]=\mathbb E[X^2]-(\mathbb E X)^2,
\qquad \sigma_X=\sqrt{\mathrm{Var}(X)}
$$

두 주사위의 합은 $\mathbb E\lbrack S\rbrack=7$, $\mathbb E\lbrack S^2\rbrack=329/6$ 이므로 $\mathrm{Var}(S)=329/6-49=35/6\approx 5.83$ 이다.

## 독립

확률변수들 $X_1,\dots,X_n$ 이 **독립(independent)** 이라는 것은 각 $X_i$ 가 생성하는 $\sigma$ 대수 $\sigma(X_i)=\lbrace X_i^{-1}(B):B\in\mathcal B\rbrace$ 들이 독립이라는 뜻이며, 누적분포함수의 곱 형태로 쓸 수 있다.

$$
P(X_1\le t_1,\dots,X_n\le t_n)=\prod_{i=1}^n P(X_i\le t_i)\qquad(\forall t_1,\dots,t_n\in\mathbb R)
$$

첫 눈 $X_1$ 과 둘째 눈 $X_2$ 는 $P(X_1\le a,X_2\le b)=\tfrac{a}{6}\cdot\tfrac{b}{6}$ ($a,b\in\lbrace 1,\dots,6\rbrace$) 이므로 독립이다. $X_1$ 과 $S$ 는 $P(X_1\le 1,S\le 2)=1/36\ne\tfrac16\cdot\tfrac1{36}$ 이므로 독립이 아니다.

# 성질

## 기댓값의 선형성

적분 가능한 $X$ , $Y$ 와 [실수](real-numbers.md) $a$ , $b$ 에 대해 다음이 성립한다.

$$
\mathbb E[aX+bY]=a\thinspace\mathbb E[X]+b\thinspace\mathbb E[Y]
$$

증명은 Lebesgue 적분의 표준적인 단계 논법을 따른다[^1]. 지시함수에서는 측도의 가법성이 곧 등식이고, 음이 아닌 단순함수에서는 유한합이므로 바로 따라오며, 음이 아닌 가측함수에서는 단순함수의 증가열을 잡아 [단조 수렴 정리](monotone-convergence.md)로 극한을 교환한다. 일반 적분 가능 함수는 양의 부분과 음의 부분으로 나누어 적용한다. 이 증명에 독립성은 쓰이지 않는다.

## 곱과 분산의 가법성

$X$ 와 $Y$ 가 독립이고 둘 다 적분 가능하면 곱도 적분 가능하고 다음이 성립한다.

$$
\mathbb E[XY]=\mathbb E[X]\thinspace\mathbb E[Y]
$$

따라서 [공분산](covariance.md)을 $\mathrm{Cov}(X,Y)=\mathbb E[XY]-\mathbb E[X]\thinspace\mathbb E[Y]$ 로 두면 독립인 경우 $0$ 이고, 일반적으로 다음이 성립한다.

$$
\mathrm{Var}\negthinspace\left(\sum_{i=1}^n X_i\right)=\sum_{i=1}^n\mathrm{Var}(X_i)+2\sum_{i\lt j}\mathrm{Cov}(X_i,X_j)
$$

특히 $i\ne j$ 인 모든 쌍에서 $\mathrm{Cov}(X_i,X_j)=0$ 이면 분산은 더한 만큼 더해진다. 공분산이 $0$ 이어도 독립이라는 보장은 없다. $X$ 가 $-1$ , $0$ , $1$ 을 각각 $1/4$ , $1/2$ , $1/4$ 의 확률로 가지고 $Y$ 를 $X$ 의 제곱으로 두면 $X$ 의 분포가 대칭이므로 다음과 같다.

$$
\mathrm{Cov}(X,Y)=\mathbb E[X^3]-\mathbb E[X]\thinspace\mathbb E[X^2]=0-0\cdot\tfrac12=0
$$

그러나 $Y$ 는 $X$ 로 완전히 결정되므로 두 변수는 독립이 아니다.

## Markov 와 Chebyshev 부등식

음이 아닌 확률변수 $Z$ 와 $a\gt 0$ 에 대해, 지시함수 부등식 $a\cdot\mathbf 1\lbrace Z\ge a\rbrace\le Z$ 의 양변에 기댓값을 취하면 [Markov 부등식](markov-inequality.md)을 얻는다. $Z$ 를 $(X-\mathbb E X)^2$ 으로 잡으면 [Chebyshev 부등식](chebyshev-inequality.md)이 나온다.

$$
P(Z\ge a)\le \frac{\mathbb E[Z]}{a},
\qquad
P\big(\vert X-\mathbb E X\vert\ge \varepsilon\big)\le\frac{\mathrm{Var}(X)}{\varepsilon^2}
$$

## Jensen 부등식

$\varphi$ 가 볼록함수이고 $X$ 와 $\varphi(X)$ 가 적분 가능하면 다음 [Jensen 부등식](jensen-inequality.md)이 성립한다. 증명의 요지는 지지 직선이다. [볼록함수](convexity.md)는 각 점에서 지지 직선을 가지므로 $\mathbb E X$ 에서 $\varphi(t)\ge\varphi(\mathbb E X)+c(t-\mathbb E X)$ 를 잡고, $t=X$ 를 대입한 뒤 양변에 기댓값을 취한다.

$$
\varphi\big(\mathbb E[X]\big)\le\mathbb E\big[\varphi(X)\big]
$$

## 존재하지 않는 기댓값

기댓값이 언제나 존재하는 것은 아니다. 다음 밀도를 갖는 분포는 기댓값이 무한이다.

$$
f(t)=t^{-2}\ (t\ge 1),\qquad \mathbb E[X]=\int_1^\infty t\cdot t^{-2}\thinspace dt=\infty
$$

[Cauchy 분포](cauchy-distribution.md)는 양의 부분과 음의 부분의 적분이 모두 무한해서 기댓값이 아예 정의되지 않는다. 그래서 대수의 법칙 같은 극한정리는 적분 가능성을 가정한다.

# 활용

## Bernoulli 분포와 이항분포

Bernoulli 시행에서 $X$ 가 $1$ 을 확률 $p$ 로, $0$ 을 확률 $1-p$ 로 가지면 다음이 성립한다.

$$
\mathbb E[X]=p,\qquad \mathrm{Var}(X)=p(1-p)
$$

독립인 Bernoulli 확률변수 $n$ 개의 합인 [이항분포](binomial-distribution.md)는 선형성과 분산의 가법성으로 계산된다.

$$
\mathbb E\negthinspace\left[\sum_{i=1}^n X_i\right]=np,\qquad
\mathrm{Var}\negthinspace\left(\sum_{i=1}^n X_i\right)=np(1-p)
$$

## 지시함수 분해

$n$ 명에게 모자를 무작위로 되돌려 줄 때 자기 모자를 받는 사람 수 $N$ 의 기댓값을 구한다. 사람 $i$ 가 자기 모자를 받는 사건의 지시함수를 $\mathbf 1_i$ 라 하면 $N=\sum_{i=1}^n \mathbf 1_i$ 이고 $\mathbb E[\mathbf 1_i]=1/n$ 이므로 선형성으로 $\mathbb E[N]=1$ 이 나온다. 지시함수들은 독립이 아니지만 선형성은 독립성을 요구하지 않는다.

## 확률론의 다른 개념

- [조건부 기댓값](conditional-expectation.md). 조건부확률을 확률변수 층위로 올린 양이며, [Bayes 정리](bayes.md)의 측도론적 형태를 이 언어로 쓴다.
- [Shannon 엔트로피](entropy.md). 이산 확률변수 $X$ 의 질량함수를 $p$ 라 할 때 $\mathbb E\lbrack -\log p(X)\rbrack$ 이 엔트로피다.
- [지배 수렴 정리](dominated-convergence.md). 확률변수열의 기댓값과 극한을 바꿀 때 쓴다.

[^1]: Marco Taboga, "Expected value and the Lebesgue integral", StatLect. https://www.statlect.com/fundamentals-of-probability/expected-value-and-Lebesgue-integral
[^2]: Terence Tao, "275A, Notes 1: Integration and expectation". https://terrytao.wordpress.com/2015/10/03/275a-notes-1-integration-and-expectation/

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)
- [상측도](pushforward-measure.md)
- [Lebesgue 적분](lebesgue-integral.md)

## 더 알아보기

### 분포의 표현

- [확률밀도](probability-density.md)
- [공분산](covariance.md)
- [이항분포](binomial-distribution.md)
- [적률생성함수](moment-generating-function.md)
- [분위수](quantiles.md)

### 극한 정리와 부등식

- [Borel–Cantelli 보조정리](borel-cantelli.md)
- [확률변수의 수렴](convergence-of-random-variables.md)
- [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md)
- [큰 수의 법칙](law-of-large-numbers.md)
- [Jensen 부등식](jensen-inequality.md)
- [Markov 부등식](markov-inequality.md)
- [특성함수](characteristic-functions.md)

### 조건부 구조와 확률과정

- [조건부 기댓값](conditional-expectation.md)
- [Kolmogorov 확장정리](kolmogorov-extension.md)
- [Markov 연쇄](markov-chains.md)
- [결정점과정](determinantal-point-process.md)

### 정보와 통계

- [KL divergence](kl-divergence.md)
- [최대가능도 추정](maximum-likelihood.md)
- [Bayes 추론](bayesian-inference.md)
- [가설검정](hypothesis-testing.md)
- [주성분 분석](principal-component-analysis.md)
- [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)

#probability #measure_theory #information_theory
