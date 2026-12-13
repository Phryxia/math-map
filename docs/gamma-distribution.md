# 감마분포

# 개요

**감마분포(gamma distribution)** 는 서로 독립으로 일어나는 사건이 정해진 횟수만큼 일어날 때까지 기다리는 시간의 분포다. 시간당 평균 $30$ 통의 전화가 오는 고객센터에서 세 번째 전화가 올 때까지 걸리는 시간이 이 꼴이다. 감마분포는 [지수분포](exponential-distribution.md)를 따르는 대기시간 여러 개의 합을 밀도 하나로 적고, 횟수 자리에 정수가 아닌 양수도 넣는다.

# 직관

전화가 비율 $\lambda$ 로 오고 이웃한 전화 사이의 간격이 독립이고 모두 비율 $\lambda$ 인 지수분포를 따른다고 하자. 세 번째 전화가 시각 $t$ 뒤에 온다는 것은 $t$ 까지 온 전화가 $0$, $1$, $2$ 통 가운데 하나라는 것이다. $t$ 까지 온 전화 수는 평균 $\lambda t$ 인 [Poisson 분포](poisson-distribution.md)를 따르므로 다음이 성립한다.

$$
P(S_3\gt t)=e^{-\lambda t}\left(1+\lambda t+\frac{(\lambda t)^2}{2}\right)
$$

이것을 $t$ 로 미분해 부호를 바꾸면 밀도가 된다. $e^{-\lambda t}$ 를 미분한 쪽은 괄호 전체에 $\lambda$ 를 곱하고, 괄호를 미분한 쪽은 차수가 하나 낮은 항들을 만든다.

$$
\begin{aligned}
-\frac{d}{dt}P(S_3\gt t)
&=\lambda e^{-\lambda t}\Bigl(1+\lambda t+\frac{(\lambda t)^2}{2}\Bigr)-e^{-\lambda t}\bigl(\lambda+\lambda^2t\bigr)\cr
&=\frac{\lambda^3t^2}{2}e^{-\lambda t}
\end{aligned}
$$

이웃한 항이 상쇄되어 $S_3$ 의 밀도 $\frac{\lambda^3t^2}{2}e^{-\lambda t}$ 만 남는다. 세 번째 대신 $k$ 번째이면 같은 계산으로 밀도가 $\frac{\lambda^kt^{k-1}}{(k-1)!}e^{-\lambda t}$ 다.

# 정의

$\alpha\gt 0$, $\lambda\gt 0$ 일 때 [확률밀도](probability-density.md)가 다음과 같은 분포를 모양 모수(shape parameter) $\alpha$, 비율(rate) $\lambda$ 인 **감마분포** 라 하고 $\Gamma(\alpha,\lambda)$ 로 쓴다.

$$
f(x)=\frac{\lambda^{\alpha}}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}\qquad(x\gt 0)
$$

$\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\thinspace dx$ 는 [감마 함수](gamma-function.md)이고, 정수 $k$ 에서 $\Gamma(k)=(k-1)!$ 이므로 직관 절의 밀도가 $\alpha=k$ 인 경우다. $\alpha=1$ 이면 지수분포이고, $\alpha=k/2$, $\lambda=1/2$ 이면 자유도 $k$ 인 [카이제곱 분포](chi-squared-distribution.md)다.[^1] 개요의 고객센터에서 세 번째 전화까지의 시간(단위: 시간)은 $\Gamma(3,30)$ 을 따르고 밀도는 $f(x)=13500\thinspace x^2e^{-30x}$ 다.

# 성질

## 평균과 분산

$X\sim\Gamma(\alpha,\lambda)$ 이면 $\mathbb E\lbrack X\rbrack=\alpha/\lambda$ 이고 $\mathrm{Var}(X)=\alpha/\lambda^2$ 이다.

밀도에 $x^r$ 을 곱하면 모양 모수가 $\alpha+r$ 인 감마 밀도의 꼴이 된다. $\lambda x$ 를 새 변수로 치환하면 남은 적분이 $\Gamma(\alpha+r)/\lambda^{\alpha+r}$ 이다.

$$
\begin{aligned}
\mathbb E\lbrack X^r\rbrack
&=\frac{\lambda^\alpha}{\Gamma(\alpha)}\int_0^\infty x^{\alpha+r-1}e^{-\lambda x}\thinspace dx\cr
&=\frac{\lambda^\alpha}{\Gamma(\alpha)}\cdot\frac{\Gamma(\alpha+r)}{\lambda^{\alpha+r}}=\frac{\Gamma(\alpha+r)}{\lambda^r\Gamma(\alpha)}
\end{aligned}
$$

$\Gamma(\alpha+1)=\alpha\Gamma(\alpha)$ 를 쓰면 $r=1$ 에서 $\alpha/\lambda$, $r=2$ 에서 $\alpha(\alpha+1)/\lambda^2$ 이다. 분산은 $\alpha(\alpha+1)/\lambda^2-\alpha^2/\lambda^2=\alpha/\lambda^2$ 이다.

$\Gamma(3,30)$ 의 평균은 $3/30$ 시간, 곧 $6$ 분이다. 분산은 $3/900$ 시간의 제곱이고, 표준편차는 약 $0.058$ 시간, 곧 $3.5$ 분 정도다.

## 합

$X\sim\Gamma(\alpha,\lambda)$ 와 $Y\sim\Gamma(\beta,\lambda)$ 가 독립이면 $X+Y\sim\Gamma(\alpha+\beta,\lambda)$ 이다.

합의 밀도는 두 밀도의 합성곱이다. 지수 인수는 $e^{-\lambda s}e^{-\lambda(x-s)}=e^{-\lambda x}$ 로 $s$ 와 무관해 밖으로 나온다. 남은 적분에서 $s=xu$ 로 치환하면 $ds=x\thinspace du$ 이고 $x$ 의 거듭제곱이 모두 밖으로 나온다.

$$
\begin{aligned}
\int_0^xs^{\alpha-1}(x-s)^{\beta-1}\thinspace ds
&=\int_0^1(xu)^{\alpha-1}\bigl(x(1-u)\bigr)^{\beta-1}x\thinspace du\cr
&=x^{\alpha+\beta-1}\int_0^1u^{\alpha-1}(1-u)^{\beta-1}\thinspace du
\end{aligned}
$$

그래서 합의 밀도는 $x^{\alpha+\beta-1}e^{-\lambda x}$ 에 비례하고, 이것은 $\Gamma(\alpha+\beta,\lambda)$ 의 꼴이다. 밀도는 적분이 $1$ 이므로 비례 상수도 저절로 맞는다. 그 과정에서 $u$ 에 대한 적분인 베타 함수(beta function)가 $\mathrm B(\alpha,\beta)=\Gamma(\alpha)\Gamma(\beta)/\Gamma(\alpha+\beta)$ 라는 것도 나온다.

## 비와 베타분포

위의 $X$, $Y$ 에 대해 $X/(X+Y)$ 와 $X+Y$ 는 독립이고, $X/(X+Y)$ 의 밀도는 $u^{\alpha-1}(1-u)^{\beta-1}/\mathrm B(\alpha,\beta)$ $(0\lt u\lt 1)$ 이다.[^1]

$(x,y)\mapsto(u,w)=(x/(x+y),\thinspace x+y)$ 로 바꾸면 거꾸로 $x=uw$, $y=(1-u)w$ 다. 그 Jacobi 행렬식(Jacobian determinant)은 다음과 같다.

$$
\det\begin{pmatrix}w&u\cr -w&1-u\end{pmatrix}=w(1-u)+uw=w
$$

결합밀도에 $x=uw$, $y=(1-u)w$ 와 $w$ 를 넣으면 $x+y=w$ 이므로 지수 인수가 $e^{-\lambda w}$ 가 된다.

$$
\begin{aligned}
f_{U,W}(u,w)
&\propto(uw)^{\alpha-1}\bigl((1-u)w\bigr)^{\beta-1}e^{-\lambda w}\cdot w\cr
&=u^{\alpha-1}(1-u)^{\beta-1}\cdot w^{\alpha+\beta-1}e^{-\lambda w}
\end{aligned}
$$

$u$ 만의 함수와 $w$ 만의 함수의 곱으로 갈라지므로 둘은 독립이다. $w$ 쪽은 합 절의 $\Gamma(\alpha+\beta,\lambda)$ 이고 $u$ 쪽이 [베타분포](beta-distribution.md)다.

# 활용

- [Poisson 과정](poisson-process.md)에서 $n$ 번째 사건의 시각은 $\Gamma(n,\lambda)$ 를 따르고, 직관 절의 계산이 사건 수와 사건 시각의 두 표현을 잇는다.
- [Dirichlet 분포](dirichlet-distribution.md)는 독립 감마 [확률변수](random-variables.md) $X_j\sim\Gamma(\alpha_j,1)$ 를 합으로 나눈 벡터의 분포이고, 비와 베타분포 정리의 여러 변수판이다.
- [Bayes 추론](bayesian-inference.md)에서 Poisson 관측의 평균에 감마분포를 사전분포로 두면 사후분포도 감마분포다. 사전분포가 $\Gamma(\alpha,\lambda)$ 이고 관측 $n$ 개의 합이 $s$ 이면 사후분포는 $\Gamma(\alpha+s,\lambda+n)$ 이다. 평균 $\theta$ 에서 관측 $x_i$ 의 가능도는 $e^{-\theta}\theta^{x_i}/x_i!$ 이라 $n$ 개를 곱하면 $\theta^se^{-n\theta}$ 에 비례한다. 여기에 사전밀도 $\theta^{\alpha-1}e^{-\lambda\theta}$ 를 곱하면 $\theta^{\alpha+s-1}e^{-(\lambda+n)\theta}$ 가 된다.

[^1]: G. Casella, R. L. Berger, *Statistical Inference*, 2nd ed., Duxbury (2002), §3.3 과 §4.3. 감마분포와 베타분포, 감마 확률변수의 비.

# 연관 문서

## 선수지식

- [지수분포](exponential-distribution.md)

## 더 알아보기

- [베타분포](beta-distribution.md)

#probability #statistics
