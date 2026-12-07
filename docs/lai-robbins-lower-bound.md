# Lai–Robbins 하한

# 개요

**Lai–Robbins 하한(Lai–Robbins lower bound)** 은 결과를 모르는 선택지 여럿 가운데 하나를 되풀이해 고를 때, 어떤 규칙을 쓰더라도 나쁜 선택지를 적어도 몇 번은 골라야 하는지를 정한 정리다. 앞면 확률이 $0.6$ 과 $0.5$ 인 동전 두 개를 $1000$ 번 던질 때, $0.5$ 인 동전을 몇 번만 던지고 끊으면 그 동전이 사실 $0.61$ 짜리인 경우와 가를 수 없어서 그런 경우에 크게 손해를 본다. 이 정리는 두 경우를 가르는 데 필요한 표본 수를 KL(Kullback–Leibler) 발산으로 재어, 나쁜 동전을 고르는 횟수가 $\log T$ 를 KL 발산으로 나눈 값보다 적을 수 없음을 보인다.

# 직관

동전 A 는 앞면 확률 $0.6$, 동전 B 는 $0.5$ 다. 어떤 규칙이 $T$ 번 가운데 B 를 $n$ 번만 던진다고 하자. 같은 규칙을, B 의 앞면 확률만 $0.6$ 을 조금 넘게 바꾼 세상에 돌려도 B 의 결과가 $n$ 개뿐이라 두 세상은 $n$ 개의 동전 결과만큼만 다르다.

두 세상의 결과가 얼마나 다른지는 [KL divergence](kl-divergence.md)로 잰다. 동전 하나의 결과로 재면 $\mathrm{kl}(0.5,0.6)\approx 0.0204$ 이고, 결과 $n$ 개면 $0.0204n$ 이다. 이 값이 작으면 규칙은 두 세상에서 거의 같게 움직이므로, 첫 세상에서 B 를 적게 던지는 규칙은 둘째 세상에서도 B 를 적게 던져 그 세상의 최선을 놓친다.

둘째 세상에서 손해를 $T$ 의 거듭제곱보다 작게 누르려면 B 를 던지는 횟수가 두 세상을 확률 $1-1/T$ 규모로 가를 만큼 되어야 하고, 그러려면 $0.0204n\ge\log T$ 규모여야 한다. 그래서 $T=1000$ 이면 B 를 적어도 $\log 1000/0.0204\approx 338$ 번 규모로 던지고, 후회는 $0.1\cdot 338\approx 34$ 규모 이상이다.

# 정의

## 일관된 규칙

[다중 슬롯머신](multi-armed-bandits.md)에서 팔 $i$ 의 보상 분포 $\nu_i$ 가 분포족 $\mathcal E$ 에 속한다. 문제 $\nu=(\nu_1,\dots,\nu_K)$ 의 후회를 $R_T(\nu)$, 팔 $i$ 를 고른 횟수를 $N_i(T)$, 최선 팔의 평균을 $\mu^\ast$ 라 한다. 모든 $\nu\in\mathcal E^K$ 와 모든 $a\gt 0$ 에 대해 $R_T(\nu)=o(T^a)$ 인 규칙을 $\mathcal E$ 위에서 **일관된(consistent)** 규칙이라 한다. 직관 절의 "둘째 세상에서 손해를 $T$ 의 거듭제곱보다 작게 누른다" 가 이 조건이다.

## 최소 발산

$\mathcal E$ 의 분포 $\nu_i$ 와 수 $\mu^\ast$ 에 대해 다음을 정한다.

$$
K_{\inf}(\nu_i,\mu^\ast)=\inf\bigl\lbrace\mathrm{KL}(\nu_i\Vert\nu'):\nu'\in\mathcal E,\ \mathrm{mean}(\nu')\gt\mu^\ast\bigr\rbrace
$$

팔 $i$ 의 분포를 평균이 $\mu^\ast$ 를 넘게 바꿀 때 드는 가장 작은 KL 발산이다. $\mathcal E$ 가 Bernoulli 분포족이면 $K_{\inf}(\nu_i,\mu^\ast)=\mathrm{kl}(\mu_i,\mu^\ast)$ 이고, 직관 절의 $0.0204$ 가 $\mathrm{kl}(0.5,0.6)$ 이다.

# 성질

## 하한

> **정리(Lai–Robbins, Burnetas–Katehakis).** $\mathcal E$ 위에서 일관된 규칙과 $\nu\in\mathcal E^K$ 의 최선이 아닌 팔 $i$ 에 대해 다음이 성립한다.[^1][^2]

$$
\liminf\_{T\to\infty}\frac{\mathbb E\lbrack N_i(T)\rbrack}{\log T}\ge\frac{1}{K_{\inf}(\nu_i,\mu^\ast)}
$$

후회는 손해폭 $\Delta_i$ 와 고른 횟수의 곱의 합이므로 다음이 따른다.

$$
\liminf\_{T\to\infty}\frac{R_T(\nu)}{\log T}\ge\sum_{i:\Delta_i\gt 0}\frac{\Delta_i}{K_{\inf}(\nu_i,\mu^\ast)}
$$

Lai 와 Robbins 는 한 매개변수 분포족에서, Burnetas 와 Katehakis 는 $K_{\inf}$ 를 쓴 일반 분포족에서 증명했다.

## 증명의 요지

$\nu_i$ 만 $\lambda_i$ 로 바꾼 문제를 $\nu'$ 이라 하고 $\mathrm{mean}(\lambda_i)=\mu^\ast+\varepsilon$ 으로 둔다. $\nu'$ 에서는 팔 $i$ 가 유일한 최선 팔이다. 두 문제에서 $T$ 회 동안의 관측 분포 $P_\nu$, $P_{\nu'}$ 은 팔 $i$ 의 보상에서만 다르므로 다음이 성립한다.

$$
\mathrm{KL}(P_\nu\Vert P_{\nu'})=\mathbb E_\nu\lbrack N_i(T)\rbrack\thinspace\mathrm{KL}(\nu_i\Vert\lambda_i)
$$

사건 $A=\lbrace N_i(T)\gt T/2\rbrace$ 에 [Bretagnolle–Huber 부등식](bretagnolle-huber-inequality.md)을 쓰면 $P_\nu(A)+P_{\nu'}(A^c)\ge\tfrac12 e^{-\mathrm{KL}(P_\nu\Vert P_{\nu'})}$ 이다. $\nu$ 에서는 팔 $i$ 를 $T/2$ 번 넘게 고르면 후회가 $\Delta_iT/2$ 이상이고, $\nu'$ 에서는 팔 $i$ 를 $T/2$ 번 이하로 고르면 후회가 $\varepsilon T/2$ 이상이다. 일관성으로 두 확률이 모두 $o(T^{a-1})$ 이므로, 로그를 취해 정리하면 다음이 나온다.

$$
\mathbb E_\nu\lbrack N_i(T)\rbrack\thinspace\mathrm{KL}(\nu_i\Vert\lambda_i)\ge(1-a)\log T-O(1)
$$

$a\to 0$ 으로 보내고 $\lambda_i$ 에 대해 하한을 취하면 정리가 나온다.

## 점근 효율

하한의 등호를 이루는 규칙을 **점근 효율(asymptotically efficient)** 규칙이라 한다. Bernoulli 팔에서는 [KL-UCB](kl-ucb.md)와 [Thompson 표집](thompson-sampling.md)이 점근 효율이다. UCB(upper confidence bound) 규칙의 상한 $8\log T/\Delta_i$ 은 Pinsker 부등식 $\mathrm{kl}(\mu_i,\mu^\ast)\ge 2\Delta_i^2$ 로 보아 차수는 같지만 계수가 크다. 직관 절의 동전에서 하한의 계수는 $\Delta/\mathrm{kl}\approx 4.9$ 이고 UCB 상한의 계수는 $8/\Delta=80$ 이다.

## 문제와 무관한 하한

손해폭을 고정하지 않고 가장 나쁜 문제를 고르면, 어떤 규칙이든 $R_T\ge c\sqrt{KT}$ 인 문제가 있다.[^3] Lai–Robbins 하한은 문제를 고정하고 $T\to\infty$ 로 보낸 것이라, 손해폭이 $\sqrt{K/T}$ 규모로 작은 문제에서는 문제와 무관한 하한이 더 크다.

# 활용

- **규칙의 평가.** 새 밴딧 규칙의 후회 상한을 $\sum_i\Delta_i/K_{\inf}$ 와 견주어 계수까지 맞는지를 본다. [KL-UCB](kl-ucb.md)의 지표가 KL 발산으로 정의된 것은 이 계수를 맞추려는 것이다.
- **[최선 팔 식별](best-arm-identification.md).** 같은 측도 바꾸기 논증을 멈춤 시각에 쓰면 고정 신뢰도 문제의 표본 수 하한 $T^\ast(\mu)\log(1/(2.4\delta))$ 가 나온다.
- **강화학습의 하한.** [Markov 결정 과정](markov-decision-process.md)에서 상태–행동 쌍마다 전이분포를 바꾼 문제를 두고 같은 논증을 쓰면 후회가 $\log T$ 규모 이상이라는 하한과 그 계수가 나온다.

[^1]: T. L. Lai, H. Robbins, "Asymptotically efficient adaptive allocation rules", Advances in Applied Mathematics 6 (1985), 4–22.

[^2]: A. N. Burnetas, M. N. Katehakis, "Optimal adaptive policies for sequential allocation problems", Advances in Applied Mathematics 17 (1996), 122–142.

[^3]: P. Auer, N. Cesa-Bianchi, Y. Freund, R. E. Schapire, "The nonstochastic multiarmed bandit problem", SIAM Journal on Computing 32 (2002), 48–77.

# 연관 문서

## 선수지식

- [다중 슬롯머신](multi-armed-bandits.md)
- [Bretagnolle–Huber 부등식](bretagnolle-huber-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #probability #statistics #information_theory
