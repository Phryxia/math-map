# Bayes 정리

# 개요

**Bayes 정리(Bayes' theorem)** 는 조건부 확률의 두 방향을 잇는 항등식이다. 결함률이 1% 인 공장에서 결함 부품의 90% 가 검사에 걸리고 정상 부품의 5% 도 검사에 걸리면, 검사에 걸린 부품이 실제로 결함일 확률은 약 15% 다. Bayes 정리는 검사의 정확도와 원래의 결함률을 곱하고 나누어 이런 뒤집힌 확률을 계산한다.

# 직관

부품 $10000$ 개를 검사한다. 결함이 $100$ 개이고 그중 90% 인 $90$ 개가 검사에 걸린다. 정상 $9900$ 개 중 5% 인 $495$ 개도 잘못 걸린다. 걸린 $585$ 개 가운데 결함은 $90$ 개이므로 검사에 걸린 부품이 결함일 확률은 $90/585$, 약 15% 다.

검사 성능만 보고 90% 라고 답하면 틀린다. 정상 부품이 결함 부품보다 $99$ 배 많아 잘못 걸린 $495$ 개가 제대로 걸린 $90$ 개보다 많다. 걸린 부품을 결함에서 온 것과 정상에서 온 것으로 나누어 더한 값이 분모 $585$ 이고 그중 결함에서 온 것이 분자 $90$ 이다. 이 나눗셈을 확률로 쓴 것이 Bayes 정리다.

# 정의

## Bayes 정리

[유한 확률 공간](probability.md)에서 $H$ 를 가설 사건, $E$ 를 관측 사건이라 하고 두 확률이 모두 양수라 하자. **Bayes 정리** 는 다음 등식이다.

$$
P(H\mid E)=\frac{P(E\mid H)\thinspace P(H)}{P(E)}
$$

$P(H)$ 는 **사전확률(prior probability)** , $P(E\mid H)$ 는 **우도(likelihood)** , $P(H\mid E)$ 는 **사후확률(posterior probability)** 이다. 직관 절의 검사에서 $H$ 는 "결함", $E$ 는 "검사에 걸림" 이고, 사전확률은 $0.01$, 우도는 $0.90$, $P(E)=585/10000=0.0585$ 이다. 사후확률은 $0.90\times0.01/0.0585\approx0.154$ 다.

## 분할

사건 $H_1, \dots, H_m$ 이 서로 겹치지 않고 합집합이 전체이면 이들을 표본공간의 **분할(partition)** 이라 한다. 직관 절의 검사에서 "결함" 과 "정상" 이 분할이다.

## 승산

사건 $H$ 의 **승산(odds)** 은 $P(H)/P(H^c)$ 이고, 두 가설 $H_1, H_2$ 에 대해 $P(E\mid H_1)/P(E\mid H_2)$ 를 **우도비(likelihood ratio)** 라 한다. 직관 절의 검사에서 결함의 사전 승산은 $1/99$ 이고 "검사에 걸림" 의 우도비는 $0.90/0.05=18$ 이다.

# 성질

## 증명

교집합의 확률을 두 방향으로 쓴다.

$$
P(H\cap E)=P(E\mid H)P(H)=P(H\mid E)P(E)
$$

양변을 $P(E)$ 로 나누면 정리가 나온다.

## 전체 확률 공식

$H_1, \dots, H_m$ 이 분할이고 각 확률이 양수이면 다음이 성립한다. 이 등식을 **전체 확률 공식(law of total probability)** 이라 한다.

$$
P(E)=\sum_{i=1}^{m}P(E\mid H_i)P(H_i)
$$

$E$ 를 서로 겹치지 않는 $E\cap H_i$ 로 나누어 더하면 나온다. 직관 절의 검사에서는 $0.90\times0.01+0.05\times0.99=0.0585$ 다. 가설이 분할을 이루지 않아 어떤 경우를 빠뜨리면 분모가 작아져 사후확률이 부풀려진다.

## 사전확률의 효과

사전확률이 $0.001$ 이면 한 번 양성이어도 사후확률은 1.8% 다. 사전확률 $0.01$ 에서 양성이 세 번 거듭되고 검사들이 결함 여부를 조건으로 독립이면 사후확률은 $0.15$, $0.77$, $0.98$ 로 오른다. 한 번의 검사 성능보다 사전확률과 증거의 누적이 사후확률을 크게 바꾼다.

## 승산 형태

두 가설을 비교할 때는 $P(E)$ 가 필요 없다.

$$
\frac{P(H_1\mid E)}{P(H_2\mid E)}=\frac{P(E\mid H_1)}{P(E\mid H_2)}\cdot\frac{P(H_1)}{P(H_2)}
$$

사후 승산은 우도비에 사전 승산을 곱한 값이다. 직관 절의 검사에서 사후 승산은 $18/99$ 이고 사후확률 $18/117\approx0.154$ 와 맞는다. 로그를 취하면 관측마다의 로그 우도비가 더해지고, 밑을 $2$ 로 잡으면 단위가 [Shannon 엔트로피](entropy.md)와 같은 비트다.

## 반복 갱신의 조건

여러 관측의 우도를 곱하려면 가설을 조건으로 한 독립성이 필요하다.

$$
P(E_1,E_2\mid H)=P(E_1\mid H)P(E_2\mid H)
$$

이 독립성은 Bayes 정리에서 나오지 않고 모형의 가정이다. 같은 검사를 반복하면 같은 방향으로 틀리는 경향이 있어 조건부 독립이 깨지고, 그때 우도를 곱하면 사후확률이 과장된다. 단순 Bayes 분류기(naive Bayes classifier)도 조건부 독립을 가정한다. 가정이 거짓이어도 분류 정확도는 높은 경우가 많지만, 그때 출력되는 확률값은 맞지 않는다.

## 확률 0 의 가설

사전확률이 $0$ 인 가설은 확률이 양수인 사건으로 몇 번 조건화해도 분자 $P(E\mid H)P(H)$ 가 $0$ 이어서 사후확률이 $0$ 이다. 모형에 넣지 않은 가설은 증거가 쌓여도 사후확률을 얻지 못한다. 논리적으로 불가능한 것이 아니면 사전확률을 $0$ 으로 두지 않는다는 지침을 Cromwell 규칙(Cromwell's rule)이라 한다.

## 연속판

모르는 모수 $\theta$ 와 관측값 $x$ 가 밀도를 갖는 경우에도 같은 꼴이 성립한다. $p(\theta)$ 는 $\theta$ 의 사전밀도, $p(x\mid\theta)$ 는 $\theta$ 일 때 $x$ 의 밀도, $p(\theta\mid x)$ 는 사후밀도다.

$$
p(\theta\mid x)=\frac{p(x\mid\theta)\thinspace p(\theta)}{\int p(x\mid\theta')p(\theta')\thinspace d\theta'}
$$

분모의 적분은 대개 닫힌 꼴로 계산되지 않는다. 그래서 켤레 사전분포(conjugate prior), [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md), [변분 추론](variational-inference.md)을 쓴다. 확률이 $0$ 인 사건에 대한 조건화는 [조건부 기댓값](conditional-expectation.md)의 측도론적 정의로 정해진다.

# 활용

## 진단과 분류

의학 검사, 결함 검출, 스팸 분류, 침입 탐지가 직관 절의 검사와 같은 구조다. 민감도(sensitivity) $P(E\mid H)$ 와 특이도(specificity) $P(E^c\mid H^c)$ 가 높아도 사전확률이 낮으면 양성예측도(positive predictive value) $P(H\mid E)$ 가 낮다. 그래서 드문 대상을 찾을 때는 1 단계 검사로 사전확률을 높인 뒤 정밀 검사를 한다.

## 순차적 추론

[Bayes 추론](bayesian-inference.md)은 이 정리를 모수의 분포에 적용한다. 로봇의 위치 추정, [Kalman 필터](kalman-filter.md), 온라인 학습은 관측이 들어올 때마다 사후분포를 계산하고 그것을 다음 관측의 사전분포로 쓴다. 관측들이 가설을 조건으로 독립이면 갱신 결과가 관측 순서와 무관하다.

## 증거의 해석

법정의 증거, 실험 결과의 해석, 모형 비교에서 우도비는 증거가 승산을 몇 배 바꾸는지를 준다. 결론에는 사전 승산이 함께 필요하다. 우도 $P(E\mid H)$ 를 사후확률 $P(H\mid E)$ 로 착각하는 오류가 직관 절의 "90%" 답이다.[^1]

[^1]: MIT 6.042J, *Conditional Probability*, Chapter 17.1–17.5. 조건부 확률, 전체 확률 공식과 Bayes 규칙. https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session29.pdf

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)

## 더 알아보기

### 추론과 결정

- [Bayes 추론](bayesian-inference.md)
- [시점 간 Dutch book 정리](diachronic-dutch-book.md)
- [Bayes 게임](bayesian-games.md)
- [Solomonoff 귀납](solomonoff-induction.md)

### 역설과 퍼즐

- [Monty Hall 문제](monty-hall-problem.md)
- [Bertrand 상자 역설](bertrand-box-paradox.md)
- [두 봉투 문제](two-envelope-problem.md)
- [잠자는 숲속의 공주 문제](sleeping-beauty-problem.md)
- [Simpson 역설](simpson-paradox.md)

#probability #statistics #machine_learning #theorem
