# Bayes 인자

# 개요

**Bayes 인자(Bayes factor)** 는 두 모형이 관측한 데이터를 얼마나 잘 예측했는지의 비다. 동전을 10 번 던져 앞면이 9 번 나왔을 때, "공정한 동전이다" 와 "앞면 확률이 어떤 값인지 모른다" 가운데 어느 쪽이 이 결과를 더 잘 설명하는지 수 하나로 말하고 싶다. Bayes 인자는 각 모형이 데이터 전에 내놓은 예측 확률을 계산해 그 비를 내고, 사전에 두 모형을 얼마나 믿었는지에 이 비를 곱하면 데이터를 본 뒤의 믿음이 된다.

# 직관

앞면 확률을 $p$ 로 두고 10 번 가운데 9 번이 앞면인 데이터 $x$ 를 본다. 모형 $M_0$ 은 $p=1/2$ 이고, 모형 $M_1$ 은 $p$ 를 모른다는 뜻으로 $p$ 에 $\lbrack 0,1\rbrack$ 위의 균등분포를 준다.

$M_0$ 이 이 데이터에 준 확률은 이항확률 $\binom{10}{9}2^{-10}=10/1024$ 이다. $M_1$ 은 각 $p$ 에서 구한 이항확률을 균등분포로 평균해 다음 값을 준다.

$$
m_1(x)=\int_0^1\binom{10}{9}p^9(1-p)\thinspace dp=10\cdot\frac{9!\thinspace 1!}{11!}=\frac{1}{11}
$$

비는 $(1/11)/(10/1024)=1024/110\approx 9.3$ 이다. 두 모형을 처음에 반반으로 믿었다면 데이터를 본 뒤 $M_1$ 을 $M_0$ 보다 약 $9.3$ 배 믿는다.

# 정의

데이터 $x$ 와 모형 $M_k$ 마다 모수의 사전분포 $\pi_k$ 와 가능도 $p(x\mid\theta)$ 가 있다. [Bayes 추론](bayesian-inference.md)의 주변 가능도(marginal likelihood)는 다음 적분이다.

$$
m_k(x)=\int p(x\mid\theta)\thinspace\pi_k(\theta)\thinspace d\theta
$$

두 모형의 Bayes 인자는 $BF_{10}=m_1(x)/m_0(x)$ 다. 모형의 사전확률을 $P(M_k)$ 로 두면 [Bayes 정리](bayes.md)로 다음 등식이 성립한다.

$$
\frac{P(M_1\mid x)}{P(M_0\mid x)}=BF_{10}\cdot\frac{P(M_1)}{P(M_0)}
$$

직관 절에서 $m_0(x)=10/1024$, $m_1(x)=1/11$, $BF_{10}\approx 9.3$ 이다. $M_0$ 처럼 모수가 한 점이면 $\pi_0$ 은 그 점의 점질량이고 적분이 가능도 하나가 된다.

# 성질

## 크기의 해석

Kass 와 Raftery 는 $BF_{10}$ 이 $1$ 에서 $3.2$ 사이면 언급할 만하지 않은 증거, $3.2$ 에서 $10$ 사이면 상당한 증거, $10$ 에서 $100$ 사이면 강한 증거, $100$ 을 넘으면 결정적인 증거로 읽자고 제안했다[^1]. 직관 절의 $9.3$ 은 상당한 증거의 위쪽 끝이다.

## 복잡한 모형의 벌점

주변 가능도는 사전분포로 평균한 가능도이므로, 모수 공간의 넓은 부분에서 데이터를 잘 설명하지 못하는 모형은 값이 작아진다. 모수가 $k$ 개이고 표본이 $n$ 개이면 정칙 조건 아래 다음 근사가 성립한다[^2].

$$
\log m(x)=\log p(x\mid\hat\theta)-\frac k2\log n+O(1)
$$

$\hat\theta$ 는 최대가능도 추정값이다. 오른쪽을 $-2$ 배한 것이 [정보 기준](information-criteria.md) 문서의 BIC(Bayesian information criterion)다. 모수가 하나 늘 때마다 $(1/2)\log n$ 만큼 벌점이 더해진다.

## Lindley 역설

$M_1$ 의 사전분포를 넓게 펼칠수록 $m_1(x)$ 는 작아진다. 정규분포 평균의 검정에서 사전분포의 분산을 무한대로 보내면 데이터가 무엇이든 $BF_{10}\to 0$ 이다. 그래서 [가설검정](hypothesis-testing.md)의 p 값이 작아 귀무가설을 기각하는 데이터에서 Bayes 인자는 귀무가설을 지지할 수 있다[^3]. 직관 절의 데이터는 양측 이항검정의 p 값이 $22/1024\approx 0.021$ 이고 Bayes 인자가 $9.3$ 이어서 두 판단이 같은 쪽을 가리키지만, $M_1$ 의 사전분포를 바꾸면 Bayes 인자는 달라지고 p 값은 그대로다.

같은 이유로 적분이 $1$ 이 아닌 무정보 사전분포는 Bayes 인자에 쓸 수 없다. 상수배를 마음대로 바꿀 수 있으므로 $m_1(x)$ 도 마음대로 바뀐다.

## 계산

주변 가능도는 모수 공간 전체의 적분이라 [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)의 사후 표본만으로는 바로 얻어지지 않는다. [SMC 표본기](smc-samplers.md)(sequential Monte Carlo sampler)는 사전분포에서 사후분포로 옮겨 가며 정규화상수의 불편 추정값을 함께 내므로, 그 값이 $m(x)$ 의 추정값이다.

# 활용

- 모형 선택. 회귀에서 설명변수를 넣을지, 혼합모형에서 성분을 몇 개 둘지를 모형마다 주변 가능도를 계산해 정한다.
- 가설검정의 대안. 귀무가설에 점질량을 두고 대립가설에 사전분포를 주어, 귀무가설을 지지하는 증거도 같은 척도로 잰다. p 값은 귀무가설을 기각하지 못한다는 것만 말하고 귀무가설을 지지하는 정도를 재지 않는다.
- 순차 실험. 자료가 들어올 때마다 Bayes 인자를 고치고, 정해 둔 문턱을 넘으면 실험을 멈춘다. 공정한 동전 아래에서 $BF_{10}$ 은 평균이 $1$ 인 [Martingale](martingales.md) 이므로 [신뢰열](confidence-sequences.md) 문서의 Ville 부등식으로 문턱 $c$ 를 넘을 확률이 $1/c$ 이하다.

[^1]: Robert E. Kass and Adrian E. Raftery, "Bayes factors", *Journal of the American Statistical Association* 90 (1995), 773–795.
[^2]: Gideon Schwarz, "Estimating the dimension of a model", *Annals of Statistics* 6 (1978), 461–464.
[^3]: Dennis V. Lindley, "A statistical paradox", *Biometrika* 44 (1957), 187–192.

# 연관 문서

## 선수지식

- [Bayes 추론](bayesian-inference.md)
- [가설검정](hypothesis-testing.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
