# Track-and-Stop

# 개요

**Track-and-Stop** 은 선택지 여럿 가운데 평균이 가장 큰 것을 정해진 확률 이상으로 맞히는 [최선 팔 식별](best-arm-identification.md) 문제에서, 필요한 시험 횟수의 하한에 점근적으로 닿는 규칙이다. 앞면 확률이 $0.6$ 과 $0.5$ 인 동전을 가려낼 때, 두 동전을 몇 번씩 던져야 가장 빨리 가려지는지는 동전의 확률에 달려 있고 그 확률은 모른다. Track-and-Stop 은 지금까지의 비율로 가장 빠른 배분을 계산해 그 배분을 따라 던지고, 두 동전이 같다는 가설이 충분히 기각되는 순간 멈춘다.

# 직관

두 동전의 손해폭이 $\Delta=0.1$ 이고 결과의 흩어짐이 표준편차 $\sigma=1/2$ 규모라 하자. 두 동전을 반씩 던지면 두 비율의 차이의 표준편차가 가장 작아지므로, 이 경우 가장 빠른 배분은 반반이다. 틀릴 확률을 $\delta=0.05$ 로 잡으면 어떤 규칙이든 기대 시험 횟수가 $200\log(1/(2.4\cdot 0.05))\approx 424$ 이상이다.

손해폭이 다른 팔이 셋 이상이면 가장 빠른 배분은 반반이 아니고, 둘째로 좋은 팔과 최선 팔에 많이 쏠린다. 배분은 참 평균의 함수라서 모르는 채로 정확히 따를 수 없다. 그래서 회차마다 지금의 비율을 참값으로 놓고 배분을 다시 계산해, 실제로 던진 횟수가 그 배분에 가장 뒤처진 팔을 던진다.

멈출 때는 "지금 1 등인 팔이 사실 다른 팔보다 못하다" 는 가설을 두고, 그 가설 아래에서 지금의 결과가 나올 가능성을 잰다. 이 가능성이 $\delta/t$ 규모보다 작아지면 멈추고 지금의 1 등을 답한다.

# 정의

## 최적 배분

팔 $i=1,\dots,K$ 의 보상 분포가 평균 $\mu_i$ 인 한 매개변수 지수족을 따르고 최선 팔 $a^\ast(\mu)$ 가 하나뿐이다. 같은 족의 두 분포 사이의 KL(Kullback–Leibler) 발산을 $d(\mu_i,\lambda_i)$, 최선 팔이 다른 평균 벡터의 집합을 $\mathrm{Alt}(\mu)$ 라 한다. 배분 $w$ 는 팔 위의 확률벡터이고, 다음을 정한다.

$$
T^\ast(\mu)^{-1}=\max_w\thinspace\inf_{\lambda\in\mathrm{Alt}(\mu)}\sum_{i=1}^Kw_i\thinspace d(\mu_i,\lambda_i)
$$

최댓값을 이루는 $w$ 를 **최적 배분(optimal allocation)** $w^\ast(\mu)$ 라 한다. 분산 $\sigma^2$ 의 정규분포 두 팔에서는 $d(x,y)=(x-y)^2/(2\sigma^2)$ 이고 $w^\ast=(1/2,1/2)$, $T^\ast=8\sigma^2/\Delta^2$ 이다. 직관 절에서 $T^\ast=200$ 이다.

## 추적 표집

회차 $t$ 에 팔 $a$ 를 고른 횟수를 $N_a(t)$, 표본평균 벡터를 $\hat\mu(t)$ 라 한다. $N_a(t)\lt\sqrt t-K/2$ 인 팔이 있으면 그 가운데 가장 적게 고른 팔을 고르고, 없으면 다음 팔을 고른다.

$$
A_{t+1}=\arg\max_a\bigl(t\thinspace w_a^\ast(\hat\mu(t))-N_a(t)\bigr)
$$

첫 규칙은 모든 팔의 표본평균이 참값으로 수렴하게 하는 강제 탐색이고, 둘째 규칙이 직관 절의 "가장 뒤처진 팔" 이다.

## 일반화 가능도비 멈춤

지금 1 등인 팔 $\hat a$ 와 다른 팔 $b$ 의 표본을 합친 평균을 다음으로 둔다.

$$
\hat\mu_{\hat a,b}=\frac{N_{\hat a}\hat\mu_{\hat a}+N_b\hat\mu_b}{N_{\hat a}+N_b}
$$

그리고 다음을 정한다.

$$
Z(t)=\min_{b\ne\hat a}\Bigl(N_{\hat a}(t)\thinspace d(\hat\mu_{\hat a},\hat\mu_{\hat a,b})+N_b(t)\thinspace d(\hat\mu_b,\hat\mu_{\hat a,b})\Bigr)
$$

$Z(t)$ 는 $\hat a$ 가 $b$ 보다 못하다는 가설의 일반화 가능도비(generalized likelihood ratio) 통계량의 로그다. $Z(t)\gt\log(2t(K-1)/\delta)$ 가 되는 첫 회차에 멈추고 $\hat a$ 를 답한다. 추적 표집과 이 멈춤 규칙을 합친 것이 **Track-and-Stop** 이다.[^1]

# 성질

## 정확성

멈춤 규칙은 표집 규칙과 상관없이 $\delta$-PAC(probably approximately correct) 이다. 곧 틀린 답을 낼 확률이 $\delta$ 이하다.[^1] 틀린 답을 내려면 어떤 $b$ 에 대해 참 평균에서 본 가능도비가 문턱을 넘어야 하고, 회차 $t$ 마다 그 확률을 $\delta/(2t^2(K-1))$ 규모로 누른 뒤 $t$ 와 $b$ 에 대해 더하면 $\delta$ 이하다.

## 점근 최적성

> **정리(Garivier–Kaufmann).** Track-and-Stop 의 멈춤 시각 $\tau_\delta$ 는 다음을 만족한다.[^1]

$$
\limsup\_{\delta\to 0}\frac{\mathbb E\lbrack\tau_\delta\rbrack}{\log(1/\delta)}\le T^\ast(\mu)
$$

[최선 팔 식별](best-arm-identification.md)의 하한 $\mathbb E\lbrack\tau_\delta\rbrack\ge T^\ast(\mu)\log(1/(2.4\delta))$ 와 계수까지 같다. 강제 탐색으로 $\hat\mu(t)\to\mu$ 이고, $w^\ast$ 가 $\mu$ 에서 연속이라 $N_a(t)/t\to w_a^\ast(\mu)$ 다. 그러면 $Z(t)/t$ 가 $T^\ast(\mu)^{-1}$ 로 수렴하므로 문턱 $\log(1/\delta)$ 를 넘는 시각이 $T^\ast(\mu)\log(1/\delta)$ 규모다.

## 계산

$w^\ast(\hat\mu)$ 는 회차마다 다시 계산한다. 지수족에서는 최선 팔과 다른 팔 하나씩의 비교로 줄어, 한 변수 방정식 하나를 [이분법](bisection-method.md)으로 푸는 계산이 된다.[^1] 연속 제거보다 회차당 계산이 많은 대신 기대 시험 횟수가 하한에 붙는다.

# 활용

- **A/B 실험의 조기 종료.** 판본 여럿의 전환율을 비교하면서 각 판본에 보낼 방문자 비율을 최적 배분에 맞추고, 가능도비가 문턱을 넘으면 실험을 끝낸다. 두 판본이면 [순차확률비 검정](sequential-probability-ratio-test.md)과 같은 꼴의 멈춤 규칙이다.
- **임상시험의 처치 선택.** 처치 여럿 가운데 가장 나은 것을 정해진 오류 확률로 고르되, 뒤진 처치에 배정되는 환자 수를 최적 배분 수준으로 줄인다.

[^1]: A. Garivier, E. Kaufmann, "Optimal best arm identification with fixed confidence", Proceedings of the 29th Conference on Learning Theory (2016), 998–1027.

# 연관 문서

## 선수지식

- [최선 팔 식별](best-arm-identification.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #statistics #probability #algorithms
