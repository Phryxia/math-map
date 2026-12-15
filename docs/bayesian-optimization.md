# Bayes 최적화

# 개요

**Bayes 최적화(Bayesian optimization)** 는 식을 모르고 한 번 값을 재는 데 비용이 큰 함수의 최댓값을, 적은 횟수의 측정으로 찾는 방법이다. 신경망의 학습률 하나를 고를 때 학습률마다 몇 시간씩 학습시켜야 정확도가 나오면, 격자의 모든 점을 재 볼 수 없고 다음에 어느 학습률을 잴지를 신중히 골라야 한다. Bayes 최적화는 지금까지 잰 값으로 함수 전체에 대한 확률분포를 만들고, 그 분포에서 값이 높을 가능성과 아직 모르는 정도를 함께 따져 다음 측정점을 고른다.

# 직관

학습률의 로그값을 $[0,1]$ 로 옮긴 변수 $x$ 에서 정확도 $f(x)$ 를 최대로 만들려고 한다. $x=0.2$ 에서 $0.70$, $x=0.8$ 에서 $0.60$ 을 쟀다. 두 값만 보면 $0.2$ 근처를 더 잴 것 같지만, $0.2$ 와 $0.8$ 사이의 넓은 구간은 아직 아무것도 모른다.

$f$ 를 [Gauss 과정](gaussian-processes.md)으로 두고 두 측정값으로 조건을 걸면 점마다 정확도의 예측 평균과 표준편차가 나온다. 평균 $0.65$, 표준편차 $0.1$, 길이 척도 $0.2$ 인 제곱지수 핵을 쓰면 $x=0.25$ 에서는 평균 $0.698$, 표준편차 $0.025$ 이고, $x=0.5$ 에서는 평균 $0.650$, 표준편차 $0.089$ 다. 잰 점 근처는 평균이 높지만 더 재도 새로 알게 되는 것이 적고, 가운데는 평균이 낮지만 실제 값이 $0.8$ 을 넘을 여지가 있다.

두 사정을 한 수로 합쳐 평균에 표준편차의 두 배를 더하면 $x=0.25$ 는 $0.747$, $x=0.5$ 는 $0.828$ 이다. 그래서 다음 측정은 가운데로 간다. 측정점 하나하나를 선택지로 보면, [다중 슬롯머신](multi-armed-bandits.md)에서 덜 해 본 선택지에 가산점을 주는 규칙과 같은 꼴이다.

구간 전체에서 이 값이 가장 큰 곳은 아직 잰 점이 없는 왼쪽 끝 $x=0$ 의 $0.840$ 이고 $x=0.45$ 의 $0.835$ 가 그다음이다. 측정할 때마다 그 점의 표준편차가 $0$ 으로 줄어 다음 선택이 다른 곳으로 옮겨 간다.

# 정의

## 문제

집합 $D\subset\mathbb R^d$ 위의 함수 $f$ 를 최대로 하는 점을 찾는다. 회차 $t$ 에 점 $x_t\in D$ 를 골라 $y_t=f(x_t)+\varepsilon_t$ 를 본다. 잡음 $\varepsilon_t$ 는 서로 독립인 $\mathcal N(0,\sigma^2)$ 이다. $f$ 의 식이나 기울기는 쓰지 않는다.

직관 절은 $d=1$, $D=[0,1]$, $\sigma=0$ 이다.

## 사후 평균과 사후 표준편차

$f$ 에 평균함수 $m$, 공분산핵 $k$ 인 Gauss 과정 사전분포를 둔다. 회차 $t$ 까지의 측정점을 $x_1,\dots,x_t$, 측정값 벡터를 $\mathbf y_t$ 라 한다. $(i,j)$ 성분이 $k(x_i,x_j)$ 인 행렬을 $K_t$, $i$ 번째 성분이 $k(x,x_i)$ 인 벡터를 $\mathbf k_t(x)$ 라 하면 $f(x)$ 의 사후분포는 다음 평균과 분산을 갖는 정규분포다.

$$
\mu_t(x)=m(x)+\mathbf k_t(x)^\top(K_t+\sigma^2I)^{-1}(\mathbf y_t-\mathbf m_t)
$$

$$
\sigma_t^2(x)=k(x,x)-\mathbf k_t(x)^\top(K_t+\sigma^2I)^{-1}\mathbf k_t(x)
$$

$\mathbf m_t$ 는 측정점마다 $m$ 값을 모은 벡터다. 직관 절의 $0.698$ 과 $0.025$ 가 $x=0.25$ 에서 $\mu_2$ 와 $\sigma_2$ 의 값이다.

## 획득 함수와 Bayes 최적화

$\mu_t$ 와 $\sigma_t$ 로 정해지는 함수 $\alpha_t:D\to\mathbb R$ 을 **획득 함수(acquisition function)** 라 한다. **Bayes 최적화** 는 회차마다 사후분포를 고치고 다음 점을 $x_{t+1}=\arg\max_{x\in D}\alpha_t(x)$ 로 고르는 절차다. 자주 쓰는 획득 함수는 다음 셋이다.

- **GP-UCB(Gaussian process upper confidence bound).** $\alpha_t(x)=\mu_t(x)+\beta_t^{1/2}\sigma_t(x)$ 이다. 직관 절은 $\beta_t=4$ 다.
- **기대 개선량(expected improvement, EI).** 지금까지의 최댓값을 $f_t^{+}$ 라 할 때 $\alpha_t(x)=\mathbb E\lbrack\max(f(x)-f_t^{+},0)\rbrack$ 이다. 직관 절에서 $f_2^{+}=0.70$ 이다.
- **[Thompson 표집](thompson-sampling.md).** 사후분포에서 함수 $\tilde f$ 하나를 뽑아 $\alpha_t=\tilde f$ 로 둔다.

$\alpha_t$ 를 최대로 하는 것도 최적화 문제지만, $\alpha_t$ 는 식이 있고 값을 재는 비용이 작아 기울기 방법이나 촘촘한 표본으로 푼다.

# 성질

## 기대 개선량의 닫힌 꼴

$z=(\mu_t(x)-f_t^{+})/\sigma_t(x)$ 라 하고 표준정규분포의 밀도와 분포함수를 $\varphi$, $\Phi$ 라 하면 다음이 성립한다.

$$
\mathrm{EI_t}(x)=\bigl(\mu_t(x)-f_t^{+}\bigr)\Phi(z)+\sigma_t(x)\varphi(z)
$$

$f(x)=\mu_t+\sigma_t Z$ 로 두고 $Z\gt -z$ 인 구간에서 $\sigma_t(Z+z)$ 를 적분하면 첫 항은 $\sigma_t z\Phi(z)$ 이고, 둘째 항은 다음 적분에서 나온다.

$$
\int_{-z}^\infty u\varphi(u)\thinspace du=\varphi(z)
$$

첫 항은 평균이 높은 점을, 둘째 항은 표준편차가 큰 점을 키운다.

## 정보 이득

측정점 집합 $A$ 에서 본 값 $\mathbf y_A$ 가 $f$ 에 대해 주는 상호정보량은 $(1/2)\log\det(I+\sigma^{-2}K_A)$ 다. 크기 $T$ 인 $A$ 에 대한 이 값의 최댓값을 **최대 정보 이득(maximum information gain)** $\gamma_T$ 라 한다. 선형 핵에서 $\gamma_T=O(d\log T)$ 이고, 제곱지수 핵에서 $\gamma_T=O((\log T)^{d+1})$ 이다.[^1]

## GP-UCB 의 후회 한계

정리(Srinivas–Krause–Kakade–Seeger). $D$ 가 유한하고 $f$ 가 사전분포에서 뽑혔으며 $\beta_t=2\log(\lvert D\rvert t^2\pi^2/(6\delta))$ 이면, 확률 $1-\delta$ 이상으로 모든 $T$ 에서 다음이 성립한다.[^1]

$$
\sum_{t=1}^T\bigl(f(x^\ast)-f(x_t)\bigr)\le\sqrt{\frac{8}{\log(1+\sigma^{-2})}\thinspace T\beta_T\gamma_T}
$$

회차 $t$ 의 후회는 신뢰상한끼리 비교해 $2\beta_t^{1/2}\sigma_{t-1}(x_t)$ 이하이고, $\sigma_{t-1}^2(x_t)$ 를 $t$ 에 대해 더한 값이 정보 이득의 상수배 이하라는 것을 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)에 넣으면 위 식이다. 제곱지수 핵에서는 우변이 $\log$ 인수를 빼고 $\sqrt T$ 규모이므로 평균 후회가 $0$ 으로 가고, 지금까지 잰 점 가운데 가장 좋은 값이 최댓값으로 수렴한다. 선형 핵이면 이 분석은 [문맥 밴딧](contextual-bandits.md)의 신뢰 타원체 분석과 같다.

# 활용

- 하이퍼파라미터 조정. 학습률, 정규화 상수, 층의 수처럼 학습을 한 번 끝내야 성적이 나오는 설정을 고른다. Matérn 핵과 기대 개선량을 쓴 절차가 격자 탐색이나 무작위 탐색보다 적은 학습 횟수로 같은 성적에 도달했다.[^2]
- 실험 설계. 재료 조성, 반응 온도, 약 조합처럼 한 번의 실험이 비싼 상황에서 다음 실험 조건을 고른다.
- 제어기 조정. 로봇이나 공정 제어기의 이득을 실제 장치에서 돌려 보고 성능을 재야 할 때, 장치를 돌리는 횟수를 줄인다.
- [최선 팔 식별](best-arm-identification.md)과 견주기. 하이퍼파라미터 조정처럼 마지막에 고른 점의 값만 중요하면 목표는 누적 후회가 아니라 단순 후회이고, 획득 함수도 그에 맞춰 고른다.

[^1]: N. Srinivas, A. Krause, S. M. Kakade, M. Seeger, "Gaussian process optimization in the bandit setting: no regret and experimental design", Proceedings of the 27th International Conference on Machine Learning (2010), 1015–1022.

[^2]: J. Snoek, H. Larochelle, R. P. Adams, "Practical Bayesian optimization of machine learning algorithms", Advances in Neural Information Processing Systems 25 (2012).

# 연관 문서

## 선수지식

- [Gauss 과정](gaussian-processes.md)
- [다중 슬롯머신](multi-armed-bandits.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #optimization #statistics #probability
