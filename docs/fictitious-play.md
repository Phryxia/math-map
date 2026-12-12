# 가상 플레이

# 개요

**가상 플레이(fictitious play)** 는 같은 게임을 되풀이하면서 참가자마다 상대가 지금까지 낸 수의 빈도를 상대의 혼합전략으로 여기고, 그 전략에 대한 최적반응을 내는 학습 규칙이다. 동전 맞추기를 여러 번 하는 두 사람은 처음에는 한쪽으로 몰린 수를 내지만, 각자 상대의 과거 빈도에 맞춰 수를 바꾸다 보면 앞을 낸 빈도가 $1/2$ 둘레로 모인다.

빈도의 변화는 보폭이 $1/t$ 인 반복이므로, 그 반복이 어디로 가는지를 최적반응을 따라 움직이는 미분방정식으로 판정한다.

# 직관

[Nash 균형](nash-equilibrium.md) 문서의 동전 맞추기를 되풀이한다. 두 수가 같으면 A 가, 다르면 B 가 $1$ 을 받는다. A 는 B 가 지금까지 앞을 더 많이 냈으면 앞을, 뒤를 더 많이 냈으면 뒤를 낸다. B 는 A 가 앞을 더 많이 냈으면 뒤를, 뒤를 더 많이 냈으면 앞을 낸다. 동률이면 둘 다 앞을 낸다. 첫 판에는 둘 다 앞을 냈다고 하자.

| 판 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 앞 | 앞 | 앞 | 뒤 | 뒤 | 뒤 | 뒤 | 뒤 | 뒤 | 뒤 |
| B | 앞 | 뒤 | 뒤 | 뒤 | 뒤 | 뒤 | 앞 | 앞 | 앞 | 앞 |

A 가 앞을 낸 빈도는 판마다 다음과 같다.

$$1,\quad 1,\quad 1,\quad \tfrac34,\quad \tfrac35,\quad \tfrac12,\quad \tfrac37,\quad \tfrac38,\quad \tfrac13,\quad \tfrac{3}{10}$$

같은 수를 내는 구간이 점점 길어지고 빈도는 $1/2$ 를 넘나들며 돈다. 구간이 길어지는 만큼 한 판이 빈도에 주는 몫 $1/t$ 이 작아지므로 빈도의 흔들림은 줄어든다.

A 의 앞 빈도를 $p_t$ 라 하면 $t+1$ 번째 판의 수가 앞일 때 $1$, 뒤일 때 $0$ 인 값 $a_{t+1}$ 로 다음과 같이 바뀐다.

$$p_{t+1}=p_t+\frac{1}{t+1}(a_{t+1}-p_t)$$

$a_{t+1}$ 은 B 의 빈도에 대한 최적반응이다. 그래서 이것은 보폭 $1/(t+1)$ 로 "최적반응 쪽으로 움직인다" 는 미분방정식을 푸는 Euler 반복이고, [확률근사의 상미분방정식 방법](ode-method.md)으로 빈도의 극한을 그 미분방정식의 극한에서 읽는다.

# 정의

## 가상 플레이

두 참가자의 유한 게임에서 A 의 이득 행렬을 $P$, B 의 이득 행렬을 $Q$ 라 하고, 혼합전략의 집합을 단체(simplex) $\Delta_A$, $\Delta_B$ 로 쓴다. B 의 혼합전략 $y$ 에 대한 A 의 최적반응 집합은 다음이다.

$$R_A(y)=\mathop{\mathrm{arg\thinspace max}}\_{x\in\Delta_A}x^{\top}Py$$

$R_B(x)$ 도 같은 꼴로 $x^{\top}Qy$ 를 $y$ 에 대해 최대로 하는 집합이다. 각 판 $t+1$ 에 A 는 $R_A(\bar y_t)$ 의 순수전략 하나를 내고 B 는 $R_B(\bar x_t)$ 의 순수전략 하나를 낸다. 여기서 $\bar x_t$, $\bar y_t$ 는 처음 $t$ 판에 낸 순수전략의 경험 빈도다.

이 규칙을 **가상 플레이** 라 한다. 직관 절의 표가 동전 맞추기에서 동률이면 앞을 고르는 가상 플레이다.

## 최적반응 동역학

다음 미분 포함(differential inclusion)을 **최적반응 동역학(best response dynamics)** 이라 한다.

$$\dot x\in R_A(y)-x,\qquad\dot y\in R_B(x)-y$$

최적반응이 둘 이상일 수 있으므로 우변이 집합이다. 동전 맞추기에서는 $y$ 의 앞 확률이 $1/2$ 보다 크면 $R_A(y)$ 가 앞 하나이고 $1/2$ 이면 $\Delta_A$ 전체다. 해는 [Filippov 해](filippov-solutions.md)처럼 거의 모든 시각에서 우변의 집합에 속하는 절대연속 경로로 정한다.

## 매끄러운 가상 플레이

최적반응 대신 이득이 높은 수일수록 큰 확률을 주는 분포를 낸다. 온도 $1/\beta$ 의 logit 반응은 다음이다.

$$\sigma_\beta(y)\_i=\frac{e^{\beta(Py)\_i}}{\sum_je^{\beta(Py)\_j}}$$

이 분포에서 수를 뽑는 규칙을 **매끄러운 가상 플레이(smooth fictitious play)** 라 한다. 빈도는 매 판 무작위로 바뀌므로 확률근사가 되고, 이 반응의 고정점을 logit 균형(logit equilibrium)이라 한다.

# 성질

## 영합 게임에서의 수렴

정리(Robinson)[^1]. $Q=-P$ 인 영합 게임에서 가상 플레이의 빈도 $(\bar x_t,\bar y_t)$ 의 극한점은 모두 Nash 균형이고, $\bar x_t^{\top}P\bar y_t$ 는 게임의 값으로 수렴한다.

최적반응 동역학으로 보면 다음 양이 Lyapunov 함수다.

$$V(x,y)=\max_i(Py)\_i-\min_j(x^{\top}P)\_j$$

$V$ 는 음이 아니고 $V=0$ 인 점이 균형이다. $i$ 와 $j$ 가 각각 최대와 최소를 주는 순수전략이면 $\dot y=e_j-y$, $\dot x=e_i-x$ 를 넣어 다음을 얻는다.

$$\dot V=P_{ij}-(Py)\_i-P_{ij}+(x^{\top}P)\_j=-V$$

그래서 $V(t)=e^{-t}V(0)$ 이다[^2].

## Shapley 반례

정리(Shapley)[^3]. 두 참가자가 각각 세 수를 갖는 영합이 아닌 게임 가운데, 가상 플레이의 빈도가 수렴하지 않고 여러 순수전략 조합 사이를 차례로 도는 것이 있다.

Shapley 의 게임에서 최적반응 동역학은 유일한 균형 둘레에 끌어당기는 닫힌 궤도를 갖고, 빈도는 이 궤도를 따라 돌며 각 구간의 길이가 등비수열로 길어진다.

## 미분 포함으로서의 가상 플레이

정리(Benaïm–Hofbauer–Sorin)[^4]. 가상 플레이의 빈도를 시각 $\ln t$ 에 놓아 선분으로 이은 경로는 최적반응 동역학의 점근 유사 궤적이다. 그래서 빈도의 극한 집합은 최적반응 동역학에 대해 내부 사슬 추이적이다.

확률근사 문서들의 Benaïm 정리를 우변이 집합인 경우로 넓힌 것이다. 이 정리로 최적반응 동역학의 전역 끌개를 찾으면 가상 플레이의 수렴이 따라 나온다. 영합 게임에서는 앞 절의 $V$ 가 균형 집합을 전역 끌개로 만들어 Robinson 정리가 다시 증명된다. 공통 이득 게임에서는 공통 이득이 동역학을 따라 늘어나 같은 결론이 나온다[^5].

## 매끄러운 가상 플레이의 수렴

정리(Hofbauer–Sandholm)[^6]. 영합 게임과 [잠재 게임](potential-games.md)(potential game)에서 매끄러운 가상 플레이의 빈도는 거의 확실하게 logit 반응의 고정점 집합으로 수렴한다.

$\beta\to\infty$ 이면 logit 반응이 최적반응에 가까워지고 고정점이 Nash 균형에 가까워진다.

# 활용

- 영합 게임의 근사 풀이. Brown 은 가상 플레이를 행렬 게임의 값을 반복으로 계산하는 방법으로 제안했다[^7]. 순수전략의 최적반응만 계산하므로 선형계획보다 한 단계가 싸다.
- 확장형 게임의 자기 대국 학습. 신경망으로 최적반응과 평균 전략을 근사한 가상 자기 대국(fictitious self-play)이 포커 같은 불완전 정보 게임의 균형을 찾는 데 쓰였다[^8].
- 진화 게임 이론. [복제자 방정식](replicator-equation.md)과 최적반응 동역학은 같은 게임에서 서로 다른 조정 규칙이고, 영합 게임에서 복제자 방정식의 궤도는 균형 둘레를 돌며 수렴하지 않는 반면 최적반응 동역학은 앞 절의 $V$ 로 수렴한다.

[^1]: J. Robinson, *An iterative method of solving a game*, Ann. of Math. **54** (1951), 296–301.

[^2]: J. Hofbauer, S. Sorin, *Best response dynamics for continuous zero-sum games*, Discrete Contin. Dyn. Syst. Ser. B **6** (2006), 215–224.

[^3]: L. S. Shapley, *Some topics in two-person games*, in Advances in Game Theory, Ann. of Math. Stud. **52**, Princeton Univ. Press (1964), 1–28.

[^4]: M. Benaïm, J. Hofbauer, S. Sorin, *Stochastic approximations and differential inclusions*, SIAM J. Control Optim. **44** (2005), 328–348.

[^5]: D. Monderer, L. S. Shapley, *Fictitious play property for games with identical interests*, J. Econom. Theory **68** (1996), 258–265.

[^6]: J. Hofbauer, W. H. Sandholm, *On the global convergence of stochastic fictitious play*, Econometrica **70** (2002), 2265–2294.

[^7]: G. W. Brown, *Iterative solution of games by fictitious play*, in Activity Analysis of Production and Allocation, Wiley (1951), 374–376.

[^8]: J. Heinrich, M. Lanctot, D. Silver, *Fictitious self-play in extensive-form games*, Proc. ICML (2015), 805–813.

# 연관 문서

## 선수지식

- [Nash 균형](nash-equilibrium.md)
- [확률근사의 상미분방정식 방법](ode-method.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability #analysis #machine_learning
