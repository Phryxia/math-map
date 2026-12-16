# 입자 MCMC

# 개요

**입자 MCMC(particle Markov chain Monte Carlo)** 는 가능도를 계산할 수 없는 모형의 모수를, 가능도 대신 [입자 필터](particle-filter.md)가 내놓는 가능도의 추정값을 써서 표본추출하는 방법이다. 직선 도로 위 차의 위치를 기지국까지의 거리로 재는데, 측정 오차의 크기를 모른다고 한다. 오차의 크기를 데이터로 정하려면 그 크기마다 측정값 전체가 나올 확률을 알아야 하고, 이 확률은 차가 지나간 모든 경로에 대한 적분이라 닫힌 꼴로 계산되지 않는다. 입자 MCMC 는 그 적분을 입자 필터로 어림한 값을 [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)(Markov chain Monte Carlo, MCMC)의 수락확률에 넣고, 그렇게 해도 연쇄가 정확한 사후분포를 목표로 삼는다는 것을 보장한다.

# 직관

측정 오차의 분산을 $\theta$ 로 두고, 측정값 $z_1,\dots,z_T$ 를 받은 뒤 $\theta$ 의 사후분포를 Metropolis–Hastings 알고리즘으로 뽑으려 한다. 현재 값 $\theta$ 에서 새 값 $\theta'$ 를 제안하면 수락확률에 비 $L(\theta')/L(\theta)$ 가 들어간다. $L(\theta)$ 는 오차 분산이 $\theta$ 일 때 측정값 $T$ 개가 나올 확률밀도이고, 차의 위치 $x_1,\dots,x_T$ 에 대해 적분해야 나온다. 위치가 측정마다 하나씩 늘어나므로 이 적분은 $T$ 차원이다.

입자 필터를 $\theta$ 로 한 번 돌리면 시점마다 나누기 전 무게의 평균이 나온다. 이 평균들을 곱한 값 $\hat L(\theta)$ 는 $L(\theta)$ 를 어림한 값이고, 같은 $\theta$ 로 다시 돌리면 다른 값이 나온다. 수락확률의 $L$ 대신 $\hat L$ 을 넣는다.

$\hat L(\theta)$ 를 평균 내면 정확히 $L(\theta)$ 여야 하고, 입자 필터의 추정값은 이 조건을 만족한다. 또 현재 값 $\theta$ 의 $\hat L(\theta)$ 는 그 값이 수락될 때 계산한 것을 기억해 두고, 걸음마다 새로 계산하지 않는다. 두 조건을 지키면 연쇄가 뽑는 $\theta$ 의 분포는 $\hat L$ 의 오차와 상관없이 정확한 사후분포로 간다.

# 정의

## 불편 가능도 추정량

모수 $\theta$ 를 가진 상태공간 모형에서, [입자 필터](particle-filter.md) 정의 절의 부트스트랩 입자 필터를 입자 $N$ 개로 돌린다. 시점 $k$ 의 나누기 전 무게를 $\tilde w_k^{(i)}=p_\theta(z_k\mid x_k^{(i)})$ 로 쓴다. 다음 값을 **입자 가능도 추정량(particle likelihood estimator)** 이라 한다.

$$
\hat L(\theta)=\prod\frac1N\sum\tilde w_k^{(i)}
$$

바깥 곱은 $k=1$ 부터 $T$ 까지, 안쪽 합은 $i=1$ 부터 $N$ 까지 걸친다. 입자 필터 문서의 직관 절에서 다섯 점의 나누기 전 무게를 평균한 값이 $T=1$ 인 $\hat L$ 이다. 입자 필터가 쓰는 난수 전체를 $U$ 로 모으면 $\hat L$ 은 $\theta$ 와 $U$ 의 함수 $\hat L(\theta,U)$ 다. $U$ 의 분포를 $m$ 으로 쓴다.

## 입자 주변 Metropolis–Hastings

**입자 주변 Metropolis–Hastings(particle marginal Metropolis–Hastings, PMMH)** 는 사전밀도 $p(\theta)$ 와 제안밀도 $q(\theta,\theta')$ 로 다음 세 단계를 되풀이한다[^1].

1. 현재 상태는 $\theta$ 와 저장해 둔 추정값 $\hat L$ 의 쌍이다.
2. $\theta'$ 를 $q(\theta,\cdot)$ 에서 뽑고, $\theta'$ 로 입자 필터를 새로 돌려 $\hat L'$ 을 얻는다.
3. 다음 수락확률로 $(\theta',\hat L')$ 로 옮기고, 나머지 확률로 $(\theta,\hat L)$ 에 머문다.

$$
\alpha=\min\left\lbrace 1,\thinspace\frac{p(\theta')\thinspace\hat L'\thinspace q(\theta',\theta)}{p(\theta)\thinspace\hat L\thinspace q(\theta,\theta')}\right\rbrace
$$

직관 절의 차 문제에서 $\theta$ 는 측정 오차의 분산이고, 2 단계는 측정값 $z_1,\dots,z_T$ 전체에 입자 필터를 한 번 돌리는 것이다.

```javascript
// runFilter(theta)는 입자 필터를 theta 로 한 번 돌려 log L-hat 을 돌려준다.
// logPrior(theta) = log p(theta), propose(theta)는 q(theta, ·)에서 뽑고 logQ(a, b) = log q(a, b).
function pmmh(runFilter, logPrior, propose, logQ, theta0, n) {
  let theta = theta0;
  let logL = runFilter(theta);
  const chain = [theta];
  for (let t = 0; t < n; t++) {
    const next = propose(theta);
    const logLNext = runFilter(next);
    const logRatio =
      logPrior(next) + logLNext + logQ(next, theta) -
      logPrior(theta) - logL - logQ(theta, next);
    if (Math.log(uniform01()) <= logRatio) {
      theta = next;
      logL = logLNext; // 수락한 값의 추정값을 저장한다
    }
    chain.push(theta);
  }
  return chain;
}
```

현재 값의 `logL` 은 수락될 때만 바뀐다. 머무는 걸음에서 `runFilter(theta)` 를 다시 부르면 아래 정리가 성립하지 않는다.

# 성질

## 불편성

입자 가능도 추정량은 불편이다. 곧 모든 $\theta$ 와 $N\ge 1$ 에서 다음 등식이 성립한다[^2].

$$
\int\hat L(\theta,u)\thinspace m(du)=L(\theta)
$$

재표집 단계가 입자 사이에 의존성을 만들어도 등식은 그대로다. 증명은 시점에 대한 귀납에서 시작한다. 시점 $k$ 의 무게 평균을 직전 시점까지의 입자로 조건부 기댓값을 취하면 직전 입자로 만든 예측밀도의 어림값이 된다. 로그를 취한 $\log\hat L$ 은 불편이 아니다.

## 정확한 사후분포

PMMH 가 만드는 연쇄에서 $\theta$ 성분의 불변분포는 사후분포 $p(\theta\mid z_{1:T})\propto p(\theta)L(\theta)$ 다[^1]. 쌍 $(\theta,u)$ 위에 다음 확장 목표분포를 둔다.

$$
\bar\pi(\theta,u)\propto p(\theta)\thinspace\hat L(\theta,u)\thinspace m(u)
$$

$u$ 에 대해 적분하면 불편성으로 $p(\theta)L(\theta)$ 가 남으므로, $\bar\pi$ 의 $\theta$ 주변분포가 사후분포다. 제안 $q(\theta,\theta')\thinspace m(u')$ 로 $\bar\pi$ 에 Metropolis–Hastings 를 적용하면 $m(u)$ 와 $m(u')$ 가 약분되어 정의 절의 수락확률이 나온다. 그러므로 PMMH 는 $\bar\pi$ 를 목표로 하는 보통의 Metropolis–Hastings 이고, 입자 수 $N$ 이 작아도 이 성질이 유지된다.

이 논증은 입자 필터가 아닌 다른 불편 추정량에도 그대로 쓰인다. 불편 추정량을 가능도 대신 넣은 Metropolis–Hastings 를 **의사 주변 방법(pseudo-marginal method)** 이라 한다[^3].

## 입자 수와 효율

$N$ 은 불변분포에 영향을 주지 않고 연쇄가 섞이는 속도에 영향을 준다. $\hat L$ 이 우연히 크게 나온 값에서는 제안이 거의 수락되지 않아 연쇄가 그 값에 오래 머문다. $N$ 을 늘리면 $\log\hat L$ 의 분산이 줄어 이 현상이 줄지만, 걸음마다 드는 계산이 $N$ 에 비례해 는다.

입자 필터의 오차는 $T$ 시점에 걸쳐 쌓이므로, $\log\hat L$ 의 분산을 일정하게 두려면 $N$ 을 $T$ 에 비례해 키운다. 계산 시간당 효율을 최대로 하는 $N$ 은 $\log\hat L$ 의 표준편차가 대략 $1$ 에서 $1.7$ 사이가 되는 값이다[^4].

## 입자 Gibbs

**조건부 입자 필터(conditional particle filter)** 는 상태 경로 하나 $x_{1:T}^\ast$ 를 고정해 입자 하나로 두고, 나머지 $N-1$ 개 입자로 입자 필터를 돌린 뒤 마지막 시점의 무게에 따라 경로 하나를 뽑는다. 이 전이는 $N\ge 2$ 이면 상태 경로의 사후분포 $p_\theta(x_{1:T}\mid z_{1:T})$ 를 불변분포로 둔다[^1]. **입자 Gibbs(particle Gibbs)** 는 이 전이로 경로를 뽑는 걸음과 경로가 주어졌을 때 $\theta$ 를 뽑는 걸음을 번갈아 한다.

# 활용

- 비선형 상태공간 모형의 모수 추정. [확률적 변동성 모형](stochastic-volatility.md)처럼 상태가 연속이고 관측이 상태의 비선형 함수인 금융 시계열 모형에서, [입자 필터](particle-filter.md)로 가능도를 어림해 모수의 사후분포를 뽑는다.
- 확률적 생화학 반응망의 모수 추정. 분자 수가 [연속시간 Markov 연쇄](continuous-time-markov-chains.md)로 변하고 일부 분자만 잡음 섞인 채 관측되는 모형에서, 상태 경로는 [Gillespie 알고리즘](gillespie-algorithm.md)으로 뽑을 수 있지만 전이밀도는 계산되지 않는다. 부트스트랩 입자 필터는 전이에서 뽑기만 하고 전이밀도를 쓰지 않으므로 PMMH 를 그대로 쓴다.
- 의사 주변 방법의 다른 경우. 집단유전학에서 [Kingman 합류](kingman-coalescent.md)로 계보를 두는 모형처럼 가능도가 잠재변수에 대한 적분인 모형에서 [중요도 표집](importance-sampling.md)으로 만든 불편 추정량을 같은 방식으로 수락확률에 넣는다[^3].

[^1]: Christophe Andrieu, Arnaud Doucet, and Roman Holenstein, "Particle Markov chain Monte Carlo methods", *Journal of the Royal Statistical Society: Series B* 72 (2010), 269–342.
[^2]: Pierre Del Moral, *Feynman–Kac Formulae: Genealogical and Interacting Particle Systems with Applications*, Springer, 2004, Chapter 7.
[^3]: Christophe Andrieu and Gareth O. Roberts, "The pseudo-marginal approach for efficient Monte Carlo computations", *Annals of Statistics* 37 (2009), 697–725.
[^4]: Arnaud Doucet, Michael K. Pitt, George Deligiannidis, and Robert Kohn, "Efficient implementation of Markov chain Monte Carlo when using an unbiased likelihood estimator", *Biometrika* 102 (2015), 295–313.

# 연관 문서

## 선수지식

- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)
- [입자 필터](particle-filter.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #computation
