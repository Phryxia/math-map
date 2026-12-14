# 적응 후회

# 개요

**적응 후회(adaptive regret)** 는 여러 조언자의 말을 섞어 따르는 온라인 규칙을, 처음부터 끝까지 한 번이 아니라 모든 연속 구간마다 그 구간의 최선 조언자와 견주어 잰 손실의 차이 가운데 가장 큰 값이다. 수요 예측 모형 셋 가운데 봄에는 A 가, 여름에는 B 가 가장 잘 맞힌다면, 한 해 전체의 최선 모형과만 견주는 후회는 여름 동안 A 를 고집하는 규칙을 나쁘다고 판정하지 못할 수 있다. 적응 후회는 여름이라는 구간만 떼어 그 구간의 최선 모형 B 와 견주므로, 이 값이 작은 규칙은 어느 시기에 들어가든 그 시기의 최선 조언자에 가깝게 따라간다.

# 직관

[Fixed Share](fixed-share.md)의 예보관 두 명을 다시 쓴다. 처음 $T/2$ 회는 A 의 손실이 $0$, B 의 손실이 $1$ 이고, 나머지 $T/2$ 회는 반대다. [곱셈 가중치 절차](multiplicative-weights.md)는 하반기 대부분 A 를 따라 약 $T/2$ 를 잃는다.

전체 $T$ 회의 최선 조언자는 A 와 B 가 각각 $T/2$ 를 잃으므로 손실이 $T/2$ 이다. 곱셈 가중치 절차의 손실도 약 $T/2$ 라서 전체로 잰 후회는 작다. 하반기만 떼어 보면 B 의 손실은 $0$ 이고 곱셈 가중치 절차는 약 $T/2$ 를 잃으므로, 이 구간의 후회는 약 $T/2$ 다.

Fixed Share 는 매 회 가중치의 $\alpha$ 몫을 고르게 나누므로 하반기가 시작될 때 B 의 가중치가 $\alpha/2$ 이상이다. 하반기를 새로 시작한 곱셈 가중치 절차로 보면, 처음 가중치가 $1/2$ 대신 $\alpha/2$ 라서 후회가 $\log(2/\alpha)/\eta$ 만큼 더 붙을 뿐이다. 하반기가 어디서 시작하든 같은 논법이 성립하므로, 모든 구간에서 후회가 작다.

# 정의

조언자가 $n$ 명이고 회 $t=1,\dots,T$ 마다 손실벡터 $\ell_t\in\lbrack 0,1\rbrack^n$ 이 정해지며, 알고리즘은 회 $t$ 에 분포 $p_t$ 를 쓴다. 구간 $I=\lbrack r,s\rbrack$ 에서의 후회는 다음과 같다.

$$
R_I=\sum_{t=r}^s\langle p_t,\ell_t\rangle-\min_i\sum_{t=r}^s\ell_{t,i}
$$

모든 구간에서 이 값의 최댓값, 곧 다음 값을 적응 후회라 한다.

$$
\max_{1\le r\le s\le T}R_{\lbrack r,s\rbrack}
$$

직관 절에서 곱셈 가중치 절차의 적응 후회는 하반기 구간에서 약 $T/2$ 다.

구간의 길이 $\tau$ 마다 따로 상한을 요구할 수도 있다. 길이가 $\tau$ 인 모든 구간의 후회가 $\tau$ 의 함수 $f(\tau)$ 이하이고 $f(\tau)$ 가 $\tau$ 보다 느리게 자라면 그 규칙을 **강한 적응(strongly adaptive)** 규칙이라 한다.

# 성질

## Fixed Share 의 구간 후회

Fixed Share 는 길이 $\tau$ 인 모든 구간에서 다음을 만족한다.

$$
R_I\le\frac1\eta\Bigl(\log\frac n\alpha+\tau\log\frac1{1-\alpha}\Bigr)+\frac{\eta\tau}8
$$

증명의 요지. 정규화 상수를 $Z_t$ 라 하면 Fixed Share 의 갱신에서 다음이 나온다.

$$
Z_t=\sum_jp_{t,j}e^{-\eta\ell_{t,j}}
$$

$$
p_{t+1,i}\ge\frac{(1-\alpha)p_{t,i}e^{-\eta\ell_{t,i}}}{Z_t}
$$

로그를 취해 $t$ 를 $r$ 부터 $s$ 까지 더하고 $p_{s+1,i}\le 1$ 을 쓰면 다음을 얻는다.

$$
-\sum_{t=r}^s\log Z_t\le\log\frac1{p_{r,i}}+\tau\log\frac1{1-\alpha}+\eta\sum_{t=r}^s\ell_{t,i}
$$

Hoeffding 보조정리에서 $-\log Z_t$ 는 $\eta\langle p_t,\ell_t\rangle-\eta^2/8$ 이상이다. 공유 단계 덕분에 $p_{r,i}\ge\alpha/n$ 이므로 위 상한이 나온다. 직관 절의 하반기는 $n=2$, $\tau=T/2$ 인 경우다.

$\alpha=1/T$ 로 두면 $\tau\log(1/(1-\alpha))$ 는 $1$ 규모이고, $\eta$ 를 $T$ 에 맞춰 고르면 적응 후회는 다음 규모다.

$$
O\Bigl(\sqrt{T\log(nT)}\Bigr)
$$

이 상한은 짧은 구간에서도 $\sqrt T$ 규모라서, 길이 $\tau$ 가 $\sqrt T$ 보다 짧은 구간에서는 아무것도 말하지 않는다.

## 추적 후회와의 관계

$k$ 번 전환하는 비교 대상은 $k+1$ 개의 구간마다 조언자 하나를 쓴다. 구간마다 후회가 적응 후회 이하이므로, 추적 후회는 적응 후회의 $k+1$ 배 이하다. 그래서 적응 후회가 작은 규칙은 전환 횟수 $k$ 를 미리 몰라도 Fixed Share 의 추적 후회 상한과 같은 규모를 얻는다.

## 기초 알고리즘을 여러 번 시작하는 방법

E. Hazan 과 C. Seshadhri 는 회마다 기초 학습 규칙을 하나씩 새로 시작하고, 그 사본들을 조언자로 삼아 섞는 Follow the Leading History 를 제안했다[^1]. 손실이 지수 오목이면 기초 알고리즘의 후회가 $\log T$ 규모이고, 이 방법의 적응 후회는 $\log T$ 의 거듭제곱 규모다. 사본을 모두 남기면 매 회의 계산이 $T$ 에 비례하므로, 두 사람은 사본 대부분을 버리는 가지치기 판본도 함께 냈다.

## 강한 적응

A. Daniely, A. Gonen, S. Shalev-Shwartz 는 길이가 $2^k$ 인 구간들로 시간축을 겹치게 덮고, 각 구간에서 시작한 기초 알고리즘을 섞는 방법으로 길이 $\tau$ 인 모든 구간에서 다음을 얻었다[^2].

$$
R_I=O\Bigl(\sqrt{\tau\log T}\Bigr)
$$

길이 $\tau$ 인 구간은 그 자체로 $\tau$ 회짜리 문제이고, 외부 후회의 하한에서 그 후회는 최악의 경우 $\sqrt\tau$ 규모보다 작아질 수 없다. 이 상한은 그 규모에 $\sqrt{\log T}$ 만 곱한 것이다.

# 활용

- 비정상 환경의 예측. 최선의 모형이 언제 바뀔지, 몇 번 바뀔지 모르는 수요 예측과 망 부하 예측에서, 전환 횟수를 정하지 않고 모든 시기에 맞춰 따라간다.
- 동적 후회의 상한. 비교 대상이 회마다 조금씩 움직이는 온라인 볼록 최적화에서, 비교 대상의 움직임이 작은 구간으로 시간축을 나누고 구간마다 적응 후회를 쓰면 움직임의 총량에 따른 후회 상한이 나온다.
- 포트폴리오와 자원 배분. 좋은 전략이 시장 국면마다 바뀌는 투자와 캐시 교체에서, 국면의 경계를 모른 채 국면마다 그 국면의 최선 전략에 가깝게 따라간다.

[^1]: E. Hazan, C. Seshadhri, "Efficient learning algorithms for changing environments", *Proceedings of the 26th International Conference on Machine Learning* (2009).

[^2]: A. Daniely, A. Gonen, S. Shalev-Shwartz, "Strongly adaptive online learning", *Proceedings of the 32nd International Conference on Machine Learning* (2015).

# 연관 문서

## 선수지식

- [Fixed Share](fixed-share.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #algorithms
