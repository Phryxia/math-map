# Chernoff 한계

# 개요

**Chernoff 한계(Chernoff bound)** 는 확률변수가 어떤 값 이상일 확률을 적률생성함수로 위에서 누르는 부등식이고, 독립인 변수의 합에서는 확률이 지수적으로 작다는 것을 준다. 공정한 동전을 $100$ 번 던져 앞면이 $75$ 번 이상 나올 확률을 분산만으로 누르면 $0.04$ 이하라는 답밖에 나오지 않는다. Chernoff 한계는 같은 확률이 $2.1\times 10^{-6}$ 이하임을 보이고, 던지는 횟수가 늘면 이 상한이 지수적으로 줄어든다.

# 직관

앞면의 수를 $S$ 라 하면 평균이 $50$, 분산이 $25$ 다. [Chebyshev 부등식](chebyshev-inequality.md)은 $P(\vert S-50\vert\ge 25)\le 25/25^2=0.04$ 를 준다. 이 상한은 던지는 횟수 $n$ 에 대해 $1/n$ 꼴로만 줄어든다.

$S$ 를 제곱하는 대신 지수함수에 넣는다. $\lambda\gt 0$ 이면 $S\ge 75$ 는 $e^{\lambda S}\ge e^{75\lambda}$ 와 같고, [Markov 부등식](markov-inequality.md)으로 확률이 $E\lbrack e^{\lambda S}\rbrack e^{-75\lambda}$ 이하다. 던지기가 독립이므로 $E\lbrack e^{\lambda S}\rbrack=\bigl((1+e^\lambda)/2\bigr)^{100}$ 이다. $\lambda=\ln 3$ 에서 이 값이 가장 작고, 상한이 $2^{100}/3^{75}\approx 2.1\times 10^{-6}$ 이다.

# 정의

확률변수 $X$ 의 [적률생성함수](moment-generating-function.md) $M(\lambda)=E\lbrack e^{\lambda X}\rbrack$ 가 $\lambda\gt 0$ 근처에서 유한하다고 한다. 모든 $\lambda\gt 0$ 에서 다음이 성립하고, 오른쪽을 $\lambda$ 에 대해 최소로 한 상한을 **Chernoff 한계** 라 한다.

$$
P(X\ge a)\le\inf_{\lambda\gt 0}e^{-\lambda a}M(\lambda)
$$

직관 절은 $X=S$, $a=75$ 이고 최솟값을 주는 $\lambda$ 가 $\ln 3$ 인 경우다.

# 성질

## 독립인 합

$X=X\_1+\cdots+X\_n$ 이고 $X\_i$ 가 독립이면 $M\_X(\lambda)=\prod\_iM\_{X\_i}(\lambda)$ 다. $X\_i$ 가 같은 분포이면 표본평균 $X/n$ 이 $a$ 이상일 확률 $P(X/n\ge a)$ 의 상한이 $e^{-n\Lambda^\ast(a)}$ 이고, 지수의 $\Lambda^\ast(a)$ 는 다음과 같다.

$$
\Lambda^\ast(a)=\sup_{\lambda\gt 0}\bigl(\lambda a-\log M\_{X\_1}(\lambda)\bigr)
$$

$\Lambda^\ast$ 는 로그 적률생성함수의 [볼록 공액](convex-conjugate.md)이고, [대편차 원리](large-deviations.md)의 Cramér 정리에서 이 지수가 최선이다.

## Bernoulli 합과 상대 엔트로피

$X\_i$ 가 확률 $p$ 의 Bernoulli 이고 $p\lt a\lt 1$ 이면 $\Lambda^\ast(a)$ 는 두 Bernoulli 분포의 [KL divergence](kl-divergence.md) $D(a\Vert p)$ 다.

$$
P\Bigl(\frac{X}{n}\ge a\Bigr)\le e^{-nD(a\Vert p)},\qquad D(a\Vert p)=a\ln\frac ap+(1-a)\ln\frac{1-a}{1-p}
$$

직관 절은 $n=100$, $p=1/2$, $a=3/4$ 이고 $D\approx 0.1308$ 이다.

## 곱셈 꼴

$X\_i$ 가 확률이 서로 다를 수 있는 독립 Bernoulli 이고 $\mu=E\lbrack X\rbrack$ 라 한다. $0\lt\delta\le 1$ 에서 다음이 성립한다.

$$
P\bigl(X\ge(1+\delta)\mu\bigr)\le e^{-\delta^2\mu/3},\qquad P\bigl(X\le(1-\delta)\mu\bigr)\le e^{-\delta^2\mu/2}
$$

$1+x\le e^x$ 로 $M\_{X\_i}(\lambda)\le e^{p\_i(e^\lambda-1)}$ 를 얻고 $\lambda=\ln(1+\delta)$ 를 넣어 증명한다. 무작위 알고리즘의 분석에서 주로 이 꼴을 쓴다.

# 활용

- [집중부등식](concentration-inequalities.md). Hoeffding 부등식(Hoeffding's inequality)과 [Bernstein 부등식](bernstein-inequality.md)은 적률생성함수를 각 조건에서 누른 뒤 이 방법을 쓴다.
- 무작위 알고리즘. 다수결로 오류 확률을 줄일 때 $k$ 번 되풀이하면 오류가 $e^{-ck}$ 로 줄어든다.
- [행렬 Chernoff 부등식](matrix-chernoff-inequality.md). 행렬 합의 최대 고윳값에 같은 방법을 쓴다.
- [Chernoff–Stein 보조정리](chernoff-stein-lemma.md). 가설검정의 오류 확률이 줄어드는 지수가 KL divergence 라는 것과 같은 계산이다.

# 연관 문서

## 선수지식

- [Markov 부등식](markov-inequality.md)
- [적률생성함수](moment-generating-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #algorithms #information_theory
