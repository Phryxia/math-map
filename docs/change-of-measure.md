# 측도변환

# 개요

**측도변환(change of measure)** 은 어떤 확률분포 아래의 평균을, 다른 확률분포에서 뽑은 표본에 가중치를 곱해 계산하는 방법이다. 6 이 나올 확률이 $1/2$ 이고 나머지 눈이 $1/10$ 씩인 조작된 주사위의 평균 눈을 공정한 주사위로 구하려면, 6 이 나온 표본에는 $(1/2)/(1/6)=3$ 을, 나머지 표본에는 $(1/10)/(1/6)=0.6$ 을 곱해 평균하면 된다. 측도변환은 두 분포의 확률 비를 가중치로 삼아 한 분포의 기댓값을 다른 분포의 기댓값으로 바꿔 쓰고, 드문 사건이 자주 일어나는 분포에서 표본을 뽑는 계산에 쓴다.

# 직관

$Q$ 아래에서 확률이 $10^{-6}$ 인 사건 $A$ 의 확률을 몬테카를로로 구한다. $Q$ 에서 표본을 뽑아 $A$ 에 들어간 비율을 세는 것이 표준 방법인데, $A$ 를 한 번 보려면 표본이 $10^6$ 개쯤 든다. 추정값이 $0$ 이나 $10^{-6}$ 둘 중 하나로 튀어 쓸 수 없다.

$A$ 가 자주 일어나는 분포 $P$ 에서 뽑으면 표본이 덜 든다. 대신 $P$ 에서 센 비율은 $Q(A)$ 가 아니므로 표본마다 두 분포의 밀도비 $dQ/dP$ 를 곱해 보정한다. 그 평균은 다음 기댓값의 추정이다.

$$
Q(A)=E_P\left\lbrack\mathbf 1_A\thinspace\frac{dQ}{dP}\right\rbrack
$$

분포를 바꾸고 밀도비로 보정하는 이 절차가 측도변환이고, 곱하는 밀도비가 [Radon–Nikodym 정리](radon-nikodym.md)의 도함수다.

# 정의

## 절대연속과 밀도

측도공간 $(X,\mathcal F)$ 위의 두 [측도](measure.md) $Q$ , $P$ 에 대해, $P(A)=0$ 인 모든 가측집합 $A$ 가 $Q(A)=0$ 을 만족할 때 $Q$ 는 $P$ 에 **절대연속(absolutely continuous)** 이라 하고 $Q\ll P$ 로 쓴다. $P$ 가 $\sigma$ 유한이면 Radon–Nikodym 정리로 거의 어디서나 유일한 비음 [가측함수](measurable-functions.md) $L=dQ/dP$ 가 존재하여, 모든 $A\in\mathcal F$ 에서 다음 등식이 성립한다.

$$
Q(A) = \int_A L \thinspace dP
$$

개요의 조작된 주사위를 $Q$, 공정한 주사위를 $P$ 라 하면 $Q\ll P$ 이고, $L(6)=3$ 이며 $k=1,\dots,5$ 에서 $L(k)=0.6$ 이다.

$Q$ 와 $P$ 가 서로 절대연속이면 **동치(equivalent)** 라 한다. 이때 밀도는 거의 어디서나 양수이며 다음 등식이 성립한다.

$$
\frac{dP}{dQ} = \Big( \frac{dQ}{dP} \Big)^{-1}
$$

두 주사위는 동치이고 $dP/dQ$ 는 $6$ 에서 $1/3$, 나머지에서 $5/3$ 이다.

## 우도비

모수 공간에서 두 가설 $H_0$ 와 $H_1$ 이 각각 확률측도 $P_0$ , $P_1$ 을 지정하고, 공통 지배측도(셈측도나 Lebesgue 측도) $\mu$ 에 대한 밀도 $p_0$ , $p_1$ 이 있다고 하자. **우도비(likelihood ratio)** 는 다음 함수다.

$$
\Lambda(x) = \frac{p_1(x)}{p_0(x)} = \frac{dP_1}{dP_0}(x)
$$

앞면 확률이 $1/2$ 인 동전을 $P_0$, $3/4$ 인 동전을 $P_1$ 이라 하면 앞면에서 $\Lambda=3/2$, 뒷면에서 $\Lambda=1/2$ 다. $n$ 개 독립 관측에 대해서는 우도비가 곱으로 쌓이고, 로그를 취하면 $i=1$ 부터 $n$ 까지 더하는 다음 합이 된다.

$$
\log \Lambda(x_1, \dots, x_n) = \sum \log \frac{p_1(x_i)}{p_0(x_i)}
$$

# 성질

## 기댓값 변환 공식

$f$ 가 $Q$ 적분가능한 가측함수이면 다음 등식이 성립한다.

$$
\begin{gathered}
\mathbb E_Q\lbrack f\rbrack = \int f \thinspace dQ\cr
= \int f \thinspace \frac{dQ}{dP} \thinspace dP = \mathbb E_P\Big\lbrack f \thinspace \frac{dQ}{dP} \Big\rbrack
\end{gathered}
$$

증명은 표시함수에 대해 절대연속 정의를 그대로 쓰고, 단순함수로 선형 확장한 뒤 [단조 수렴 정리](monotone-convergence.md)로 일반 가측함수까지 올리는 표준 3단계다. 조건부 버전(Bayes 공식)은 부분 $\sigma$ 대수 $\mathcal G$ 에 대해 다음 등식이다.

$$
\mathbb E_Q\lbrack f \mid \mathcal{G}\rbrack = \frac{\mathbb E_P\lbrack f L \mid \mathcal{G} \rbrack}{\mathbb E_P\lbrack L \mid \mathcal{G} \rbrack}
$$

[조건부 기댓값](conditional-expectation.md)의 정의 성질로 양변에 $\mathcal G$ 가측 표시함수를 곱해 적분하면 바로 확인할 수 있다.

개요의 주사위에서 $f$ 를 나온 눈으로 두면 다음 계산이 나온다.

$$
\mathbb E_P\lbrack fL\rbrack=\frac16(1+2+3+4+5)(0.6)+\frac16\cdot 6\cdot 3=1.5+3=4.5
$$

이것이 조작된 주사위의 평균 눈 $\mathbb E_Q\lbrack f\rbrack$ 다.

## 우도비의 기댓값

$P_0$ 아래에서 $\log\Lambda$ 한 항의 기댓값은 $D_{\mathrm{KL}}(P_0\Vert P_1)$ 의 부호를 바꾼 값이라 $0$ 이하다. $P_1$ 아래에서 잰 기댓값은 다음 [KL divergence](kl-divergence.md)(Kullback–Leibler)다.

$$
\mathbb E_{P_1}\Big\lbrack \log \frac{dP_1}{dP_0} \Big\rbrack = D_{\mathrm{KL}}(P_1 \Vert P_0) \ge 0
$$

## 연쇄법칙

밀도는 합성에 대해 곱으로 움직인다. $R\ll Q\ll P$ 이면 거의 어디서나 다음 등식이 성립한다.

$$
\frac{dR}{dP} = \frac{dR}{dQ} \cdot \frac{dQ}{dP}
$$

[상측도](pushforward-measure.md)를 거친 변환도 같은 틀이다. 가측사상 $T$ 가 $Q$ 를 밀어낸 측도와 $P$ 를 밀어낸 측도 사이의 밀도는 원래 밀도의 조건부 기댓값이 된다.

## Neyman–Pearson 보조정리

유의수준을 고정했을 때 검정력을 최대화하는 검정은 우도비의 문턱값 검정이다. 즉 기각역을 다음 집합으로 잡는 것이 최적이다.

$$
R = \lbrace x : \Lambda(x) \gt c \rbrace
$$

증명은 임의의 다른 기각역 $R'$ 와 견주는 데서 시작한다. $R \setminus R'$ 에서는 $\Lambda \gt c$ , $R' \setminus R$ 에서는 $\Lambda \le c$ 이므로, 두 검정력 차이를 두 영역의 적분으로 쪼개면 부호가 고정된다. [가설검정](hypothesis-testing.md)의 우도비 검정이 이 보조정리에서 나온다.

## Importance sampling 과 분산

$\mathbb E_Q\lbrack f\rbrack$ 를 $P$ 에서 뽑은 표본 $X_1,\dots,X_n$ 으로 추정한다. $L = dQ/dP$ 로 두고, $i=1$ 부터 $n$ 까지 더하는 다음 추정량을 쓴다.

$$
\hat\theta_n = \frac{1}{n} \sum f(X_i) \thinspace L(X_i)
$$

이 추정량은 불편이며([큰 수의 법칙](law-of-large-numbers.md)으로 일치), 분산은 다음 식이다.

$$
\begin{gathered}
\operatorname{Var}\nolimits_P\big( f L \big) = \mathbb E_P\big\lbrack f^2 L^2 \big\rbrack - \big( \mathbb E_Q\lbrack f\rbrack \big)^2\cr
= \mathbb E_Q\big\lbrack f^2 L \big\rbrack - \big( \mathbb E_Q\lbrack f\rbrack \big)^2
\end{gathered}
$$

이 식에서 두 가지를 읽는다.

- 최적 제안분포. $f$ 가 비음일 때 분산을 0 으로 만드는 $P$ 는 $dP$ 가 $f\thinspace dQ$ 에 비례하는 경우다. 정규화 상수가 바로 구하려는 값이므로 실제로 쓸 수는 없지만, " $f$ 가 큰 곳에 표본을 몰아라"라는 설계 지침을 준다.
- 분산이 커지는 경우. $L$ 이 큰 곳에서 $f$ 가 0 이 아니면 분산이 커진다. $L$ 이 유계가 아니면 추정량의 분산이 무한일 수 있고, 이때 표본평균에는 [중심극한정리](central-limit-theorem.md)가 적용되지 않아 그에 근거한 [신뢰구간](confidence-intervals.md)을 쓸 수 없다.

실무에서는 다음 유효표본크기(effective sample size, ESS)를 진단 지표로 본다. 합은 모든 표본 $X_i$ 에 걸친다.

$$
\mathrm{ESS} = \frac{\big( \sum L(X_i) \big)^2}{\sum L(X_i)^2}
$$

가중치가 한 표본에 몰리면 ESS 가 1 에 가까워진다. 가중치족이 [균등적분가능성](uniform-integrability.md)을 잃을 때 이런 쏠림이 생긴다.

## 이산 시간 Girsanov 정리

$n$ 번의 독립 동전 던지기 공간 위에서, 앞면 확률이 $p$ 인 측도를 $P_p$ 라 하자. 두 모수 $p$ , $q$ 가 모두 0 과 1 사이면 $P_q$ 와 $P_p$ 는 동치다. 앞면 개수를 $S_n$ 이라 할 때 밀도는 다음 식이다.

$$
\frac{dP_q}{dP_p}(\omega) = \Big( \frac{q}{p} \Big)^{S_n(\omega)} \Big( \frac{1-q}{1-p} \Big)^{n - S_n(\omega)}
$$

이 밀도를 앞의 $k$ 번까지의 정보로 제한한 것을 $L_k$ 라 하면 $L_k$ 는 $P_p$ 아래에서 [martingale](martingales.md)이며 $L_0=1$ 이다. 측도변환의 밀도 과정은 원래 측도에서 평균 1 인 양의 martingale 이고, 역으로 그런 martingale 하나가 새로운 측도 하나를 정의한다.

여기서 $q$ 를 $1/2$ 로 고르면 $S_k-k/2$ 가 새 측도에서 martingale 이 된다. 밀도를 곱해 표류(drift)를 없애고 martingale 로 만드는 것을 연속시간에서 하는 것이 [Girsanov 정리](girsanov.md)다. 연속시간에서는 [Brown 운동](brownian-motion.md)에 대한 다음 지수 martingale 이 표류를 지운다[^1].

$$
L_t = \exp\Big( \theta B_t - \frac{1}{2} \theta^2 t \Big)
$$

금융에서는 이 절차로 위험중립측도(risk-neutral measure)를 잡는다.

## 절대연속성의 실패

$Q\ll P$ 가 성립하지 않으면 밀도가 존재하지 않는다. 연속분포를 이산분포로 근사하거나 제안분포의 지지집합이 목표분포보다 좁으면 importance sampling 은 편향된다. 실무에서 "제안분포의 꼬리는 목표분포보다 두꺼워야 한다"는 규칙은 $L$ 을 유계로 만들어 분산을 통제하려는 것이다.

# 활용

## 희귀사건 확률 추정

표준정규 [확률변수](random-variables.md)가 $4$ 를 넘을 확률을 직접 추정하면 표본 대부분이 버려진다. 평균을 $4$ 로 옮긴 제안분포에서 뽑고 밀도비로 보정하면 같은 표본 수로 훨씬 정확하다.

목표분포의 평균이 $0$, 제안분포의 평균이 $4$ 인 두 [정규분포](normal-distribution.md) 밀도의 비를 정리하면 다음 밀도비가 나온다.

$$
L(x)=\exp(8-4x)
$$

지수부에서 이차항이 상쇄되어 선형항만 남는다는 점이 [지수족](exponential-families.md)의 일반적 성질이다. 이 구조 덕분에 지수족 안에서 하는 측도변환은 자연모수를 평행이동한 것으로 나타난다.

## 통계

- 가설검정. 우도비 검정통계량과 [Wilks 정리](likelihood-ratio-test.md)(로그우도비의 점근 [카이제곱 분포](chi-squared-distribution.md)).
- [Bayes 추론](bayesian-inference.md). 사후분포를 사전분포에 대한 밀도로 쓰면 밀도는 우도를 정규화 상수로 나눈 것이고, 그 정규화 상수가 증거(evidence)다. [Bayes 정리](bayes.md)를 측도론으로 서술하면 측도변환 공식이 된다.
- 정보량. KL divergence 는 로그 밀도의 기댓값이고, [Shannon 엔트로피](entropy.md)와 함께 두 측도의 구별 가능성을 정량화한다. 로그 밀도의 martingale 구조가 순차검정(sequential probability ratio test, SPRT)의 최적성을 준다.

## 계산

- 희귀사건 시뮬레이션. 통신 오류율, 보험 파산확률, [대기행렬](queues.md) 과부하 확률. 대편차 이론(large deviations)이 최적 기울임 방향을 준다.
- MCMC 와 재가중. [MCMC](markov-chain-monte-carlo.md)(Markov chain Monte Carlo)에서 Metropolis–Hastings 의 수락확률이 제안분포에 대한 밀도비이며, [Markov 연쇄](markov-chains.md)의 detailed balance 조건이 그 형태를 정한다.
- 강화학습의 off-policy 보정. 행동 정책에서 모은 데이터로 목표 정책의 기댓값을 추정할 때 각 시점의 정책 비를 곱한다. 시간 길이에 따라 밀도가 곱으로 쌓여 분산이 지수적으로 커지고, ESS 가 1 에 가까워지는 것과 같은 현상이다[^2].

[^1]: Steven E. Shreve, *Stochastic Calculus for Finance II: Continuous-Time Models*, Springer, 5장 (Risk-Neutral Pricing, Girsanov), https://link.springer.com/book/10.1007/978-0-387-40101-0
[^2]: Art B. Owen, *Monte Carlo theory, methods and examples*, 9장 (Importance sampling), https://artowen.su.domains/mc/

# 연관 문서

## 선수지식

- [Radon–Nikodym 정리](radon-nikodym.md)
- [상측도](pushforward-measure.md)

## 더 알아보기

- [Girsanov 정리](girsanov.md)

#measure_theory #probability
