# SMC 표본기

# 개요

**SMC 표본기(sequential Monte Carlo sampler)** 는 뽑기 쉬운 분포에서 시작해 목표분포로 조금씩 옮겨 가는 분포의 열을 만들고, [입자 필터](particle-filter.md)처럼 무게를 고치고 재표집하고 점을 옮기며 그 열을 따라가는 표본추출 방법이다. 사후분포에 봉우리가 둘 있고 그 사이가 깊이 패여 있으면 [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)(Markov chain Monte Carlo, MCMC)의 연쇄는 한 봉우리에 갇혀 다른 쪽을 찾지 못한다. SMC 표본기는 봉우리가 아직 낮고 넓은 분포에서 점을 고루 뿌려 두고 봉우리를 천천히 높여, 두 봉우리에 점이 함께 남게 한다.

# 직관

사전분포 $p(\theta)$ 와 가능도 $L(\theta)$ 에서 사후분포 $p(\theta)L(\theta)$ 를 뽑으려 한다. 가능도가 $\theta=-3$ 과 $\theta=3$ 에서 날카로운 봉우리를 갖고 그 사이에서 거의 $0$ 이면, 한 봉우리 근처에서 출발한 Metropolis–Hastings 연쇄는 사이를 건너는 제안이 거의 수락되지 않아 다른 봉우리로 가지 못한다.

지수 $\beta$ 를 $0$ 에서 $1$ 로 올리며 $p(\theta)L(\theta)^\beta$ 를 본다. $\beta=0$ 이면 사전분포라 직접 뽑을 수 있고, $\beta$ 가 작으면 두 봉우리가 낮고 사이가 얕다. 사전분포에서 점 $N$ 개를 뽑아 시작한다.

$\beta$ 를 조금 올릴 때마다 각 점에 $L(\theta)^{\Delta\beta}$ 를 무게로 곱한다. 이것은 앞 분포를 제안분포로 쓴 [중요도 표집](importance-sampling.md)이다. 무게가 몰리면 재표집하고, 새 분포를 불변분포로 하는 MCMC 걸음을 몇 번 돌려 점을 퍼뜨린다. 처음에 두 봉우리 근처에 고루 있던 점들은 $\beta=1$ 에 이르러도 두 봉우리에 나뉘어 남는다.

# 정의

## 분포의 열

정규화하지 않은 밀도 $\gamma_0,\gamma_1,\dots,\gamma_T$ 와 그 정규화상수 $Z_t=\int\gamma_t$ 가 있고, $\pi_t=\gamma_t/Z_t$ 라 하자. $\pi_0$ 은 직접 뽑을 수 있고 $\pi_T$ 가 목표분포다. 직관 절에서는 $0=\beta_0\lt\beta_1\lt\dots\lt\beta_T=1$ 로 두고 다음 밀도를 쓴다.

$$
\gamma_t(\theta)=p(\theta)\thinspace L(\theta)^{\beta_t}
$$

## 알고리즘

SMC 표본기는 $\pi_0$ 에서 입자 $\theta^{(1)},\dots,\theta^{(N)}$ 을 뽑고, $t=1,\dots,T$ 마다 다음 세 단계를 돌린다[^1].

1. 무게. $\tilde w_t^{(i)}=\gamma_t(\theta^{(i)})/\gamma_{t-1}(\theta^{(i)})$ 로 두고 합이 $1$ 이 되게 나눈 것을 $w_t^{(i)}$ 로 쓴다.
2. 재표집. 입자를 확률 $w_t^{(i)}$ 로 $N$ 번 뽑아 새 입자로 둔다.
3. 이동. 각 입자에 $\pi_t$ 를 불변분포로 갖는 MCMC 전이핵을 몇 번 적용한다.

직관 절의 무게 $L(\theta)^{\Delta\beta}$ 는 $\gamma_t/\gamma_{t-1}=L^{\beta_t-\beta_{t-1}}$ 이다.

```javascript
// sample0()은 pi_0 에서 한 점을 뽑고, logGamma(t, theta) = log gamma_t(theta),
// mcmcMove(t, theta)는 pi_t 를 불변분포로 하는 전이를 한 번 적용한다.
function smcSampler(sample0, logGamma, mcmcMove, T, N, moves) {
  let particles = Array.from({ length: N }, sample0);
  let logZ = 0;
  for (let t = 1; t <= T; t++) {
    const logW = particles.map((x) => logGamma(t, x) - logGamma(t - 1, x));
    const m = Math.max(...logW);
    const w = logW.map((l) => Math.exp(l - m));
    const total = w.reduce((a, b) => a + b, 0);
    logZ += m + Math.log(total / N); // log(Z_t / Z_{t-1}) 의 추정
    particles = particles.map(() => particles[drawIndex(w.map((v) => v / total))]);
    for (let k = 0; k < moves; k++) particles = particles.map((x) => mcmcMove(t, x));
  }
  return { particles, logZ };
}
```

`drawIndex` 는 입자 필터 문서의 의사코드에 있는 것이다.

# 성질

## 정규화상수의 추정

다음 곱은 $Z_T/Z_0$ 의 불편 추정량이다[^1].

$$
\widehat{Z_T/Z_0}=\prod\frac1N\sum\tilde w_t^{(i)}
$$

바깥 곱은 $t=1$ 부터 $T$ 까지, 안쪽 합은 $i=1$ 부터 $N$ 까지 걸친다. $\gamma_t=pL^{\beta_t}$ 이고 $p$ 가 정규화된 사전분포이면 $Z_0=1$ 이고 $Z_T$ 는 모형의 주변 가능도다. 주변 가능도는 [Bayes 추론](bayesian-inference.md)에서 두 모형을 비교하는 [Bayes 인자](bayes-factors.md)의 분자와 분모이고, MCMC 의 표본만으로는 얻기 어렵다. 증명은 [입자 MCMC](particle-mcmc.md) 문서의 불편성과 같은 귀납이다.

## 수렴

입자 수 $N\to\infty$ 에서 가중평균은 $\pi_T$ 아래의 기댓값으로 수렴하고, 평균제곱오차는 $N$ 에 반비례한다[^2]. 상수는 이웃한 $\pi_{t-1}$ 과 $\pi_t$ 가 얼마나 다른지와 MCMC 이동이 얼마나 잘 섞는지에 따라 정해진다. 이웃한 분포가 많이 다르면 1 단계의 무게가 소수의 입자에 몰려 유효 표본 크기가 작아진다.

## 온도 계획

$\beta_t$ 의 간격은 미리 정하지 않고 실행 중에 정할 수 있다. 다음 $\beta$ 를 무게의 유효 표본 크기가 $N/2$ 같은 문턱이 되도록 이분법으로 고르면, 분포가 빨리 바뀌는 구간에서는 간격이 좁아지고 느리게 바뀌는 구간에서는 넓어진다. 이렇게 고른 간격을 쓰면 추정량의 불편성이 정확히는 성립하지 않지만 오차는 $N$ 이 커지면 사라진다.

# 활용

- 봉우리가 여럿인 사후분포. 혼합모형의 성분 이름표를 바꾼 사후분포처럼 봉우리가 대칭으로 여럿인 경우에 MCMC 대신 쓴다.
- 모형 비교. 정규화상수 추정량으로 각 모형의 주변 가능도를 구해 Bayes 인자를 계산한다.
- 자료가 차례로 들어오는 추론. $\gamma_t$ 를 처음 $t$ 개의 자료로 만든 사후분포로 두면, 자료가 하나 들어올 때마다 앞 사후분포의 입자를 고쳐 쓴다. 모수가 시간에 따라 변하지 않는 상태공간 모형에 입자 필터를 쓰는 것과 같은 구조다.

[^1]: Pierre Del Moral, Arnaud Doucet, and Ajay Jasra, "Sequential Monte Carlo samplers", *Journal of the Royal Statistical Society: Series B* 68 (2006), 411–436.
[^2]: Pierre Del Moral, *Feynman–Kac Formulae: Genealogical and Interacting Particle Systems with Applications*, Springer, 2004.

# 연관 문서

## 선수지식

- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)
- [입자 필터](particle-filter.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #computation
