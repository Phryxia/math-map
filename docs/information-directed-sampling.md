# 정보 지향 표집

# 개요

**정보 지향 표집(information-directed sampling)** 은 결과를 모르는 선택지 여럿 가운데 하나를 되풀이해 고를 때, 이번에 잃을 것으로 예상되는 보상과 이번에 얻을 정보량을 견주어 고르는 규칙이다. 상자 $10$ 개 가운데 하나에만 상금이 있고, 따로 놓인 쪽지 한 장을 읽으면 상금 상자의 번호를 알 수 있다고 하자. 상자를 하나씩 여는 규칙은 쪽지가 상금을 주지 않으니 쪽지를 읽지 않고, 평균 $4.5$ 번 빈 상자를 연다. 정보 지향 표집은 쪽지를 읽는 한 번의 손해가 상금 상자를 알아내는 정보에 비해 작다고 계산해 쪽지를 먼저 읽고, 그다음부터 상금 상자만 연다.

# 직관

상자 $10$ 개 가운데 하나에 상금 $1$ 이 들었고 어느 상자인지는 똑같이 그럴듯하다. 회차마다 상자 하나를 열어 상금을 받거나, 상금 $0$ 인 쪽지를 읽어 상금 상자의 번호를 본다. [Thompson 표집](thompson-sampling.md)은 상금 상자에 대한 사후분포에서 번호 하나를 뽑아 그 상자를 연다. 쪽지는 어느 경우에도 최선이 아니어서 뽑히지 않는다. 상자를 여는 순서는 무작위이고 상금 상자는 그 순서의 어느 위치에나 똑같이 있으므로, 빈 상자를 연 횟수의 기댓값은 $(10-1)/2=4.5$ 다.

쪽지를 읽으면 이번 회차에 $1$ 을 잃지만 상금 상자의 번호를 다 알게 된다. 이 정보량은 번호의 불확실성인 [Shannon 엔트로피](entropy.md) $\log 10\approx 2.30$ 이다. 상자 하나를 열면 기대 손해는 $0.9$ 이고, 얻는 정보는 그 상자가 상금 상자인지 아닌지뿐이라 $0.33$ 이다. 로그는 자연로그다.

손해의 제곱을 정보로 나누면 쪽지는 $1/2.30\approx 0.43$, 상자는 $0.81/0.33\approx 2.49$ 이다. 이 비가 작은 쪽을 고르면 쪽지를 먼저 읽고, 그 뒤로는 손해 없이 상금 상자를 연다. 전체 손해는 $1$ 이다.

# 정의

## 기대 손해와 정보 이득

[다중 슬롯머신](multi-armed-bandits.md)의 팔 $a$ 를 고르면 관측 $Y_{t,a}$ 를 본다. 관측에는 보상과 함께 다른 정보가 들어 있어도 된다. 최선 팔 $A^\ast$ 는 확률변수이고, 회차 $t$ 직전까지의 관측이 주어졌을 때의 확률과 기댓값을 $P_t$, $\mathbb E_t$ 로 쓴다. 팔 $a$ 의 평균 보상을 $\mu(a)$ 라 하고 다음 둘을 정한다.

$$
\Delta_t(a)=\mathbb E_t\lbrack\mu(A^\ast)-\mu(a)\rbrack
$$

$$
g_t(a)=I_t(A^\ast;Y_{t,a})
$$

$\Delta_t(a)$ 를 **기대 손해(expected regret)**, $g_t(a)$ 를 **정보 이득(information gain)** 이라 한다. $I_t$ 는 회차 $t$ 의 사후분포 아래의 상호정보량이다. 직관 절에서 쪽지는 $\Delta_1=1$, $g_1=\log 10$ 이고 상자는 $\Delta_1=0.9$, $g_1=h(0.1)\approx 0.33$ 이다. $h$ 는 Bernoulli 분포의 엔트로피다.

팔 위의 확률분포 $\pi$ 에 대해 $\Delta_t(\pi)$ 와 $g_t(\pi)$ 는 $\Delta_t(a)$ 와 $g_t(a)$ 를 $\pi(a)$ 로 가중평균한 값이다.

## 정보 비율과 정보 지향 표집

팔 위의 확률분포 $\pi$ 에 대해 다음을 **정보 비율(information ratio)** 이라 한다.

$$
\Psi_t(\pi)=\frac{\Delta_t(\pi)^2}{g_t(\pi)}
$$

**정보 지향 표집** 은 회차마다 $\Psi_t$ 를 최소로 하는 $\pi_t$ 를 구해 그 분포에서 팔을 뽑는 규칙이다.[^1] 직관 절의 $0.43$ 과 $2.49$ 는 한 팔에 몰린 분포의 정보 비율이고, 쪽지와 상자를 섞은 분포는 모두 $0.43$ 보다 크다.

# 성질

## 두 팔에 놓인 최적 분포

$\Delta_t(\pi)$ 와 $g_t(\pi)$ 는 $\pi$ 의 일차식이고, 양수 $y$ 에서 $x^2/y$ 는 볼록함수이므로 $\Psi_t$ 는 볼록하다. Russo 와 Van Roy 는 $\Psi_t$ 의 최솟값을 이루는 분포 가운데 팔 두 개에만 양의 확률을 주는 것이 있음을 보였다.[^1] 그래서 팔 쌍마다 혼합 비율 하나에 대한 볼록함수를 최소화하고, 그중 가장 작은 쌍을 고르면 $\pi_t$ 가 나온다.

## 정보 비율로 재는 후회

정리(Russo–Van Roy). 모든 회차에서 $\Psi_t(\pi_t)\le\bar\Psi$ 이면 다음이 성립한다.[^1][^2]

$$
\mathbb E\lbrack R_T\rbrack\le\sqrt{\bar\Psi\thinspace H(A^\ast)\thinspace T}
$$

증명. 후회의 기댓값은 회차별 기대 손해의 합이고, 정보 비율의 상한에서 회차마다 $\Delta_t(\pi_t)$ 는 $\bar\Psi\thinspace g_t(\pi_t)$ 의 제곱근 이하다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 쓰면 다음이 나온다.

$$
\mathbb E\lbrack R_T\rbrack\le\mathbb E\sum_{t=1}^T\sqrt{\bar\Psi\thinspace g_t(\pi_t)}\le\sqrt{\bar\Psi\thinspace T\thinspace\mathbb E\sum_{t=1}^Tg_t(\pi_t)}
$$

정보 이득을 회차에 걸쳐 더한 값의 기댓값은 상호정보량의 연쇄법칙으로 관측 전체 $Y_{1:T}$ 와 $A^\ast$ 의 상호정보량이다. 이 값은 $H(A^\ast)$ 이하라서 정리가 나온다.

이 정리는 정보 비율이 유계인 모든 규칙에 쓰인다. Thompson 표집의 정보 비율은 팔 $K$ 개에서 $K/2$ 이하, $d$ 차원 선형 보상에서 $d/2$ 이하이고, 모든 팔의 보상을 다 보는 경우에 $1/2$ 이하다.[^2] Thompson 표집은 팔 $a$ 를 확률 $P_t(A^\ast=a)$ 로 고르는 분포 하나이고, 정보 지향 표집은 모든 분포 가운데 정보 비율이 가장 작은 것을 고르므로 같은 상한을 갖는다. $H(A^\ast)\le\log K$ 를 넣으면 팔 $K$ 개에서 후회는 $\sqrt{KT\log K/2}$ 이하다.

## Thompson 표집과의 차이

Thompson 표집은 최선일 확률이 $0$ 인 팔을 고르지 않는다. 직관 절의 쪽지처럼 보상은 없지만 다른 팔에 대한 정보를 주는 팔이 있으면, Thompson 표집은 그 정보를 쓰지 못해 후회가 커진다. 정보 지향 표집은 손해와 정보를 함께 보아 이런 팔도 고른다. 팔 $K$ 개 가운데 하나만 상금이 있는 직관 절의 문제에서 Thompson 표집의 후회는 $(K-1)/2$ 이고 정보 지향 표집의 후회는 $1$ 이다.

# 활용

- 부분 관측 문제. 고른 팔의 보상 말고도 다른 팔에 대한 신호가 보이는 문제(부분 감시, partial monitoring)에서 보상 없이 정보만 주는 행동의 값을 정보 이득으로 따로 셈한다.
- [문맥 밴딧](contextual-bandits.md)과 선형 밴딧. 특징 벡터 몇 개가 $\theta$ 의 특정 방향만 알려 줄 때, 보상이 작아도 그 방향을 재는 팔을 고르는 계산을 정보 비율로 한다.

[^1]: D. Russo, B. Van Roy, "Learning to optimize via information-directed sampling", Operations Research 66 (2018), 230–252.

[^2]: D. Russo, B. Van Roy, "An information-theoretic analysis of Thompson sampling", Journal of Machine Learning Research 17 (2016), 1–30.

# 연관 문서

## 선수지식

- [Thompson 표집](thompson-sampling.md)
- [Shannon 엔트로피](entropy.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #information_theory #probability #algorithms
