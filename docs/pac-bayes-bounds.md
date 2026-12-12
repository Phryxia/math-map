# PAC-Bayes 경계

# 개요

**PAC-Bayes 경계(PAC-Bayes bound)** 는 학습한 분류기들의 확률분포가 새 자료에서 낼 오차를, 훈련 자료에서의 오차와 그 분포가 미리 정한 분포에서 벗어난 정도로 위에서 누르는 부등식이다. PAC 는 probably approximately correct 의 머리글자다. 분류기 $1000$ 개 가운데 하나를 골랐다면 새 자료의 오차는 훈련 오차보다 $\sqrt{\log 1000/(2n)}$ 정도까지 클 수 있다.

PAC-Bayes 경계는 이 $\log 1000$ 자리에 학습 결과의 분포와 사전분포 사이의 [KL divergence](kl-divergence.md)를 넣는다. 분류기 하나 대신 분포를 출력하면 그 분포가 사전분포에 가까울수록 경계가 작아진다.

# 직관

분류기 $h_1,\dots,h_N$ 이 있고 손실은 $0$ 또는 $1$ 이다. 표본 $n$ 개에서 $h$ 의 훈련 오차를 $\hat L(h)$, 새 자료에서의 오차를 $L(h)$ 라 한다. $h$ 하나를 미리 고정하면 [집중부등식](concentration-inequalities.md)의 Hoeffding 부등식(Hoeffding's inequality)으로 $\mathbb P(L(h)-\hat L(h)\gt\varepsilon)\le e^{-2n\varepsilon^2}$ 이다.

자료를 본 뒤 $h$ 를 고르면 $N$ 개 모두에서 이 사건을 막아야 하므로, 합집합 한계로 확률 $1-\delta$ 에서 모든 $h$ 에 대해 다음이 성립한다.

$$
L(h)\le\hat L(h)+\sqrt{\frac{\log N+\log(1/\delta)}{2n}}
$$

$N$ 개에 똑같이 $1/N$ 을 미리 나눠 준 셈이다. 자료를 보기 전에 $h_1$ 이 더 그럴듯하다고 보아 무게 $P(h_1)=1/2$ 을 주었다면, $h_1$ 에 대해서는 $\log N$ 대신 $\log 2$ 를 내면 된다. 무게 $P$ 가 사전분포이고, $h$ 하나 대신 분포 $Q$ 를 고르면 $\log(1/P(h))$ 의 자리에 $\mathrm{KL}(Q\Vert P)$ 가 들어간다.

# 정의

가설 집합 $H$ 와 $\lbrack 0,1\rbrack$ 에 값을 갖는 손실 $\ell(h,z)$ 가 있다. 자료 $z$ 의 분포가 $\mathcal D$ 이고 표본 $S=(z_1,\dots,z_n)$ 은 독립이다. 가설의 위험은 $L(h)=\mathbb E\_{z\sim\mathcal D}\ell(h,z)$, 훈련 위험은 $\hat L_S(h)=\frac1n\sum_i\ell(h,z_i)$ 다.

$H$ 위의 확률분포 $Q$ 에 대해 $L(Q)=\mathbb E\_{h\sim Q}L(h)$, $\hat L_S(Q)=\mathbb E\_{h\sim Q}\hat L_S(h)$ 로 둔다. 표본을 보기 전에 정한 $H$ 위의 분포 $P$ 를 **사전분포(prior)**, 표본을 보고 고른 분포 $Q$ 를 **사후분포(posterior)** 라 한다. 사후분포는 [Bayes 정리](bayes.md)로 정해질 필요가 없고 아무 분포여도 된다.

# 성질

## 측도 바꾸기 부등식

$H$ 위의 분포 $P,Q$ 와 가측함수 $f$ 에 대해 다음이 성립한다.

$$
\mathbb E\_{h\sim Q}f(h)\le\mathrm{KL}(Q\Vert P)+\log\mathbb E\_{h\sim P}e^{f(h)}
$$

$Q$ 를 $Pe^f/\mathbb E_Pe^f$ 로 잡으면 등호가 성립하고, 일반적인 $Q$ 에서는 두 쪽의 차가 이 분포와 $Q$ 사이의 KL divergence 다. KL divergence 의 Donsker–Varadhan 표현과 같은 부등식이다.

## PAC-Bayes 정리

정리(McAllester, Maurer)[^1][^2]. 모든 $\delta\in(0,1)$ 에서, 확률 $1-\delta$ 이상으로 표본 $S$ 가 다음을 만족한다. 모든 사후분포 $Q$ 에서 동시에 다음이 성립한다.

$$
L(Q)\le\hat L_S(Q)+\sqrt{\frac{\mathrm{KL}(Q\Vert P)+\log(2\sqrt n/\delta)}{2n}}
$$

증명의 요지. $f(h)=2n(L(h)-\hat L_S(h))^2$ 로 두면 Maurer 는 $n\ge 8$ 에서 $\mathbb E_S\mathbb E\_{h\sim P}e^{f(h)}\le 2\sqrt n$ 을 보였다. $P$ 가 표본과 무관하므로 기댓값의 순서를 바꿀 수 있다. [Markov 부등식](markov-inequality.md)으로 확률 $1-\delta$ 에서 $\mathbb E_Pe^f\le 2\sqrt n/\delta$ 이고, 측도 바꾸기 부등식에 넣은 뒤 [Jensen 부등식](jensen-inequality.md)으로 $\mathbb E_Q f\ge 2n(L(Q)-\hat L_S(Q))^2$ 를 쓴다.

$H$ 가 유한하고 $P$ 가 고른 분포이며 $Q$ 가 한 점 $h$ 에 몰린 분포이면 $\mathrm{KL}(Q\Vert P)=\log\vert H\vert$ 이고, 직관 절의 합집합 한계와 같은 꼴이 나온다.

## Gibbs 사후분포

$\lambda\gt 0$ 에 대해 $\hat L_S(Q)+\mathrm{KL}(Q\Vert P)/\lambda$ 를 최소로 하는 $Q$ 는 다음 분포다[^3].

$$
Q_\lambda(dh)\propto e^{-\lambda\hat L_S(h)}P(dh)
$$

측도 바꾸기 부등식의 등호 조건이 이것을 준다. 훈련 위험이 작은 가설에 지수적으로 무게를 더 주는 분포이고, 손실이 음의 로그 가능도이고 $\lambda=n$ 이면 Bayes 사후분포와 같다.

# 활용

- 신경망의 일반화 경계. 학습한 가중치 둘레에 정규분포를 사후분포로 두고 경계를 직접 최적화하면, 매개변수가 표본보다 많은 신경망에서도 $1$ 보다 작은 오차 상한이 계산된다[^4]. [VC 차원](vc-dimension.md)으로 쓴 경계는 이런 모형에서 $1$ 을 넘는다.
- 여백 경계. 선형 분류기에서 가중치 둘레의 정규분포를 사후분포로 쓰면, 여백이 큰 분류기의 오차가 차원 대신 여백과 노름으로 누르는 경계가 나온다. [서포트 벡터 머신](support-vector-machine.md)의 일반화 분석에 쓰인다.
- Bayes 학습의 빈도론적 보장. 사전분포가 틀려도 Gibbs 사후분포의 위험이 경계로 보장되므로, [변분 추론](variational-inference.md)의 목적함수인 증거 하한을 PAC-Bayes 경계의 한 꼴로 해석한다.

[^1]: D. A. McAllester, "Some PAC-Bayesian theorems", Machine Learning 37 (1999), 355–363.
[^2]: A. Maurer, "A note on the PAC Bayesian theorem", arXiv:cs/0411099 (2004).
[^3]: O. Catoni, *PAC-Bayesian Supervised Classification: The Thermodynamics of Statistical Learning*, IMS Lecture Notes Monograph Series 56 (2007).
[^4]: G. K. Dziugaite, D. M. Roy, "Computing nonvacuous generalization bounds for deep (stochastic) neural networks with many more parameters than training data", Proceedings of the 33rd Conference on Uncertainty in Artificial Intelligence (2017).

# 연관 문서

## 선수지식

- [KL divergence](kl-divergence.md)
- [집중부등식](concentration-inequalities.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #statistics #information_theory
