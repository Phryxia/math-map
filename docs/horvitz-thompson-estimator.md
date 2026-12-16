# Horvitz–Thompson 추정량

# 개요

**Horvitz–Thompson 추정량(Horvitz–Thompson estimator)** 은 표본조사에서 개체마다 뽑힐 확률이 다를 때, 뽑힌 개체의 값을 그 확률로 나누어 더해 모집단 전체의 합계를 추정하는 방법이다. 농장 수확량의 합계를 조사하면서 큰 농장을 더 자주 뽑으면, 뽑힌 농장의 수확량을 그대로 평균 내서 농장 수를 곱한 값은 큰 쪽으로 치우친다. 이 추정량은 자주 뽑히는 농장의 값은 작게, 드물게 뽑히는 농장의 값은 크게 쳐서 어떤 뽑기 확률에서도 기댓값이 참 합계와 같게 한다.

# 직관

농장 세 곳의 수확량이 $10$, $20$, $60$ 톤이고 합계는 $90$ 톤이다. 농장 하나만 조사할 수 있는데, 면적을 보고 세 농장을 각각 확률 $0.2$, $0.3$, $0.5$ 로 뽑는다.

뽑은 농장의 수확량에 $3$ 을 곱해 합계로 쓰면 결과는 $30$, $60$, $180$ 이고 각 결과에 뽑힐 확률을 곱해 더한 기댓값은 $114$ 다. 큰 농장이 자주 뽑혀서 합계를 $24$ 톤 크게 잡는다.

뽑힐 확률이 $0.2$ 인 농장은 다섯 번에 한 번만 나오므로, 나왔을 때 그 값을 다섯 배로 친다. 각 농장의 수확량을 뽑힐 확률로 나누면 $10/0.2=50$, $20/0.3\approx 66.7$, $60/0.5=120$ 이다. 여기에 뽑힐 확률을 곱하면 각 농장의 수확량 $10$, $20$, $60$ 이 그대로 돌아오므로, 기댓값은 그 합인 $90$ 으로 참 합계와 같다.

세 농장을 같은 확률 $1/3$ 로 뽑고 $3$ 을 곱해도 기댓값은 $90$ 이다. 그러나 이때 추정값 $30$, $60$, $180$ 의 분산은 $4200$ 이고, 수확량에 대충 비례하는 확률로 뽑은 위의 추정값 $50$, $66.7$, $120$ 의 분산은 약 $933$ 이다. 확률이 수확량에 정확히 비례해 $10/90$, $20/90$, $60/90$ 이면 어느 농장을 뽑아도 추정값이 $90$ 이다.

# 정의

## 표본 설계와 포함확률

유한 모집단 $U=\lbrace 1,\dots,N\rbrace$ 의 개체 $k$ 마다 값 $y_k$ 가 있고, 모든 개체의 $y_k$ 를 더한 합계 $t$ 를 추정한다. $U$ 의 부분집합 $s$ 마다 그것이 표본 $S$ 로 뽑힐 확률 $p(s)$ 를 정한 것을 **표본 설계(sampling design)** 라 한다. 다음 값들을 각각 1차, 2차 **포함확률(inclusion probability)** 이라 한다.

$$
\begin{gathered}
\pi_k=P(k\in S)\cr
\pi_{kl}=P(k\in S,\thinspace l\in S)
\end{gathered}
$$

직관 절은 $N=3$ 이고 한 원소 집합만 뽑는 설계여서 $\pi_k$ 가 $0.2$, $0.3$, $0.5$ 이고, $k\ne l$ 이면 $\pi_{kl}=0$ 이다.

## 추정량

모든 $k$ 에서 $\pi_k\gt 0$ 일 때, 표본 $S$ 에 든 $k$ 에 걸쳐 더한 다음 값을 **Horvitz–Thompson 추정량** 이라 한다[^1].

$$
\hat t_{\mathrm{HT}}=\sum\frac{y_k}{\pi_k}
$$

$1/\pi_k$ 를 개체 $k$ 의 **설계 가중치(design weight)** 라 한다. 뽑힌 개체 하나가 모집단에서 $1/\pi_k$ 개를 대신한다는 뜻이다. 직관 절에서 둘째 농장이 뽑히면 가중치가 $1/0.3$ 이고 추정값이 $66.7$ 이다.

# 성질

## 불편성

$I_k$ 를 $k\in S$ 일 때 $1$ 인 지시변수라 하자. 그러면 추정량은 모집단 $U$ 의 모든 $k$ 에 걸친 다음 합이고, $\mathbb E\lbrack I_k\rbrack=\pi_k$ 이다.

$$
\hat t_{\mathrm{HT}}=\sum\frac{I_ky_k}{\pi_k}
$$

[확률변수](random-variables.md)의 기댓값의 선형성에서 추정량의 기댓값은 모든 $y_k$ 의 합 $t$ 가 된다. 무작위성은 표본 설계에서만 오고 $y_k$ 에 대한 분포 가정은 쓰지 않는다.

## 분산

$\mathrm{Cov}(I_k,I_l)=\pi_{kl}-\pi_k\pi_l$ 이고 $\pi_{kk}=\pi_k$ 이므로, 모집단의 모든 쌍 $(k,l)$ 에 걸쳐 더하는 다음 등식이 성립한다.

$$
\mathrm{Var}(\hat t_{\mathrm{HT}})=\sum\sum(\pi_{kl}-\pi_k\pi_l)\frac{y_k}{\pi_k}\frac{y_l}{\pi_l}
$$

표본 크기가 $n$ 으로 고정된 설계에서는 각 $k$ 마다 $\pi_{kl}-\pi_k\pi_l$ 을 모든 $l$ 에 걸쳐 더하면 $0$ 이다. 이것을 써서 $k\ne l$ 인 쌍에 걸쳐 더하는 다음 꼴로 바꿀 수 있고, 이것을 Sen–Yates–Grundy 꼴이라 한다[^2].

$$
\mathrm{Var}(\hat t_{\mathrm{HT}})=\frac12\sum(\pi_k\pi_l-\pi_{kl})\Bigl(\frac{y_k}{\pi_k}-\frac{y_l}{\pi_l}\Bigr)^2
$$

$y_k/\pi_k$ 가 모든 $k$ 에서 같으면 분산이 $0$ 이다. 직관 절에서 확률을 수확량에 비례하게 잡았을 때 추정값이 언제나 $90$ 인 것이 이 경우다. 그래서 크기에 비례하는 확률로 뽑는 설계는 $y_k$ 가 크기에 거의 비례할 때 분산이 작다.

## 분산의 추정

모든 쌍에서 $\pi_{kl}\gt 0$ 이면 분산 식의 각 항을 $\pi_{kl}$ 로 나누어 표본 안의 쌍에서만 더한 값이 분산의 불편추정량이다. 직관 절처럼 한 개만 뽑는 설계는 $\pi_{kl}=0$ 이어서 자료만으로 분산을 추정할 수 없다.

## Hájek 추정량

모집단 크기 $N$ 도 표본의 $1/\pi_k$ 를 모두 더한 값 $\hat N$ 으로 추정할 수 있으므로, 평균을 $\hat t_{\mathrm{HT}}/\hat N$ 로 추정할 수 있다. 이것을 Hájek 추정량(Hájek estimator)이라 한다. 비율이어서 약간 치우치지만, $y_k$ 가 $\pi_k$ 와 상관이 없을 때 $\hat t_{\mathrm{HT}}/N$ 보다 분산이 작은 경우가 많다[^3].

# 활용

- 확률비례 표집(probability proportional to size sampling). 가구 수나 면적처럼 미리 아는 크기에 비례하는 확률로 마을이나 농장을 뽑고 Horvitz–Thompson 추정량으로 합계를 낸다.
- [층화 표집](stratified-sampling.md). 모집단을 층으로 나누고 층마다 따로 뽑으면 포함확률이 층마다 다르고, 층별 Horvitz–Thompson 추정량을 더한다.
- 관찰 연구의 역확률 가중. 치료받을 확률인 [성향 점수](propensity-score.md)를 포함확률로 보면 역확률 가중 추정량이 이 추정량과 같은 꼴이다.
- Monte Carlo 적분의 [중요도 표집](importance-sampling.md)은 값을 뽑힐 밀도로 나누어 평균 내는 같은 꼴을 연속 분포에서 쓴다.

[^1]: D. G. Horvitz, D. J. Thompson, "A generalization of sampling without replacement from a finite universe", *Journal of the American Statistical Association* 47 (1952), 663–685.

[^2]: F. Yates, P. M. Grundy, "Selection without replacement from within strata with probability proportional to size", *Journal of the Royal Statistical Society, Series B* 15 (1953), 253–261.

[^3]: C.-E. Särndal, B. Swensson, J. Wretman, *Model Assisted Survey Sampling*, Springer, 1992.

# 연관 문서

## 선수지식

- [확률변수](random-variables.md)

## 더 알아보기

- [층화 표집](stratified-sampling.md)
- [비 추정량](ratio-estimator.md)
- [Hansen–Hurwitz 추정량](hansen-hurwitz-estimator.md)

#statistics #probability
