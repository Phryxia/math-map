# Bretagnolle–Huber 부등식

# 개요

**Bretagnolle–Huber 부등식(Bretagnolle–Huber inequality)** 은 두 확률분포를 가르는 판정의 두 오류 확률의 합이 두 분포 사이의 [KL divergence](kl-divergence.md)의 지수함수 이상이라는 부등식이다. 앞면 확률이 $0.5$ 인 동전과 $0.6$ 인 동전을 $100$ 번 던져 가려낼 때, 어떤 판정 규칙을 쓰든 두 오류 확률의 합은 $0.065$ 이상이다.

이 부등식은 두 분포가 멀어 KL divergence 가 클 때도 쓸 수 있는 하한을 주므로, 표본이 많아질 때 오류가 얼마나 빨리 줄 수 있는지를 아래에서 누른다.

# 직관

앞면 확률이 $p=0.5$ 인 동전과 $q=0.6$ 인 동전이 있다. 던진 결과 하나의 분포 사이의 KL divergence 는 다음과 같다.

$$
0.5\log\frac{0.5}{0.6}+0.5\log\frac{0.5}{0.4}\approx 0.0204
$$

독립인 $100$ 번의 결과 사이에서는 이 값이 $100$ 배인 $2.04$ 다.

[전변동거리](total-variation-distance.md) 문서의 Pinsker 부등식은 전변동거리를 $\sqrt{\mathrm{KL}/2}=\sqrt{1.02}$ 이하로 누른다. 전변동거리는 언제나 $1$ 이하이므로 이 한계는 아무것도 말하지 않는다. 두 오류의 합의 최솟값이 $1$ 에서 전변동거리를 뺀 값이므로, 오류의 하한도 나오지 않는다.

Bretagnolle–Huber 부등식은 이 자리에서 두 오류의 합이 $\frac12e^{-2.04}\approx 0.065$ 이상이라고 준다. KL divergence 가 표본 수에 비례해 커지면, 오류의 합은 표본 수의 지수함수보다 빨리 줄 수 없다.

# 정의

$P,Q$ 가 같은 가측공간 위의 확률측도이고 $P$ 가 $Q$ 에 대해 절대연속이다. $\mathrm{KL}(P\Vert Q)=\int\log(dP/dQ)\thinspace dP$ 이고 $d\_{\mathrm{TV}}(P,Q)=\sup_A\vert P(A)-Q(A)\vert$ 이다. 가측집합 $A$ 는 표본이 $Q$ 에서 왔다고 판정하는 영역이다. $Q(A^c)$ 와 $P(A)$ 가 두 오류 확률이다.

# 성질

## Bretagnolle–Huber 부등식

정리(Bretagnolle–Huber)[^1]. 모든 가측집합 $A$ 에 대해 다음이 성립한다.

$$
P(A)+Q(A^c)\ge\frac12e^{-\mathrm{KL}(P\Vert Q)}
$$

더 강한 꼴은 $d\_{\mathrm{TV}}(P,Q)\le\sqrt{1-e^{-\mathrm{KL}(P\Vert Q)}}$ 이다[^2]. $\min_A(P(A)+Q(A^c))=1-d\_{\mathrm{TV}}(P,Q)$ 이고, $0\le x\le 1$ 에서 $1-\sqrt{1-x}\ge x/2$ 이므로 강한 꼴에서 위 부등식이 나온다.

## 증명의 요지

밀도를 $p,q$ 라 한다. $\int\min(p,q)$ 가 두 오류의 합의 최솟값이다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음이 성립한다.

$$
\Bigl(\int\sqrt{pq}\Bigr)^2=\Bigl(\int\sqrt{\min(p,q)}\sqrt{\max(p,q)}\Bigr)^2\le\int\min(p,q)\int\max(p,q)
$$

$\int\max(p,q)=2-\int\min(p,q)\le 2$ 이다. [Jensen 부등식](jensen-inequality.md)을 로그에 쓰면 다음이 나온다.

$$
\log\int\sqrt{pq}=\log\mathbb E_P\sqrt{q/p}\ge\frac12\mathbb E_P\log(q/p)=-\frac12\mathrm{KL}(P\Vert Q)
$$

두 식을 합치면 $\int\min(p,q)\ge\frac12e^{-\mathrm{KL}(P\Vert Q)}$ 이다.

## Pinsker 부등식과의 비교

Pinsker 부등식 $d\_{\mathrm{TV}}\le\sqrt{\mathrm{KL}/2}$ 는 KL divergence 가 작을 때 더 날카롭고, $\mathrm{KL}\ge 2$ 이면 자명해진다. Bretagnolle–Huber 부등식의 강한 꼴은 KL divergence 가 아무리 커도 $1$ 보다 작은 한계를 준다. KL divergence 가 $0$ 근처이면 $\sqrt{1-e^{-x}}\approx\sqrt x$ 이어서 Pinsker 부등식보다 $\sqrt 2$ 배 느슨하다.

# 활용

- 슬롯머신의 후회 하한. [다중 슬롯머신](multi-armed-bandits.md)에서 팔 하나의 보상 분포만 바꾼 두 문제를 놓고, 두 문제 아래의 관측 분포 사이의 KL divergence 를 각 팔을 당긴 횟수로 적는다. 이 부등식으로 어느 한 문제에서 잘못된 팔을 많이 당길 확률이 아래에서 눌리고, 후회가 $\sqrt{KT}$ 의 상수배 이상이라는 최소최대 하한이 나온다[^3].
- 추정의 최소최대 하한. [최소최대 하한](minimax-lower-bounds.md)의 두 점 방법에서 전변동거리 대신 이 부등식을 쓰면, 두 점을 멀리 잡아 KL divergence 가 큰 경우에도 하한이 남는다[^2].
- 검정의 오류 지수. 독립 표본 $n$ 개로 두 분포를 가를 때 두 오류의 합이 $\frac12e^{-n\mathrm{KL}(P\Vert Q)}$ 이상이므로, 오류가 줄어드는 지수 속도는 KL divergence 를 넘지 못한다. [Chernoff–Stein 보조정리](chernoff-stein-lemma.md)는 한 오류를 고정했을 때 다른 오류의 지수가 정확히 KL divergence 임을 준다.

[^1]: J. Bretagnolle, C. Huber, "Estimation des densités: risque minimax", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 47 (1979), 119–137.
[^2]: A. B. Tsybakov, *Introduction to Nonparametric Estimation*, Springer (2009), 2.4 절.
[^3]: T. Lattimore, C. Szepesvári, *Bandit Algorithms*, Cambridge University Press (2020), 14 장, 15 장.

# 연관 문서

## 선수지식

- [KL divergence](kl-divergence.md)
- [전변동거리](total-variation-distance.md)

## 더 알아보기

- [Lai–Robbins 하한](lai-robbins-lower-bound.md)

#information_theory #statistics #probability
