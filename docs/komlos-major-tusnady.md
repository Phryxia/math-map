# Komlós–Major–Tusnády 근사

# 개요

**Komlós–Major–Tusnády 근사(Komlós–Major–Tusnády approximation, KMT 근사)** 는 독립 걸음의 부분합과 [Brown 운동](brownian-motion.md)을 한 확률공간에 함께 만들어, 처음 $n$ 걸음 동안 둘의 차이가 $\log n$ 크기를 넘지 않게 하는 구성이다. 동전 던지기 걷기를 [Skorokhod 매장](skorokhod-embedding.md)으로 Brown 운동 위에 놓으면 $n$ 번째 걸음의 시각이 $n$ 에서 $\sqrt n$ 정도 어긋나고, 위치의 차이는 $n^{1/4}$ 정도로 커진다. KMT 근사는 걸음의 합을 큰 구간부터 반씩 나누어 차례로 Brown 운동과 맞추어 이 차이를 $\log n$ 으로 줄이고, Brown 운동에서 증명한 정리를 부분합으로 옮길 때의 오차를 이 크기로 묶는다.

# 직관

동전 던지기 걷기 $S_n$ 을 Skorokhod 매장으로 Brown 운동 $W$ 에 놓으면 $S_n=W(\tau_n)$ 이다. $\tau_n$ 은 $W$ 가 $\pm1$ 만큼 움직이는 데 걸린 시간 $n$ 개의 합이고, 한 번 걸리는 시간은 평균이 $1$, 분산이 $2/3$ 다. 독립인 $n$ 개를 더하면 분산이 $2n/3$ 이므로 $\tau_n-n$ 은 $\sqrt{2n/3}$ 정도의 크기로 흔들린다.

Brown 운동은 길이 $t$ 인 시간 동안 $\sqrt t$ 정도 움직인다. 시각이 $\sqrt n$ 정도 어긋나므로 $W(\tau_n)$ 과 $W(n)$ 의 차이는 $(\sqrt n)^{1/2}=n^{1/4}$ 정도다. 시각 하나를 걸음마다 따로 맞추는 한 이 오차는 줄지 않는다. 예를 들어 $n=10^6$ 이면 $n^{1/4}\approx32$ 이고, $\log n\approx14$ 다.

걸음을 하나씩 맞추는 대신 먼저 $S_n$ 을 $W(n)$ 에 맞춘다. 둘 다 평균 $0$, 분산 $n$ 이므로 $W(n)$ 의 분위수에 해당하는 $S_n$ 의 값을 고르면 차이가 상수 크기다. 그다음 $S_n$ 과 $W(n)$ 을 안 채로 $S_{n/2}$ 를 $W(n/2)$ 에 같은 방법으로 맞추고, 반씩 나누기를 $\log_2 n$ 단계 되풀이한다. 한 점 $k$ 의 오차는 $k$ 를 담은 구간마다 생긴 상수 크기 오차의 합이고, 그런 구간이 $\log_2 n$ 개이므로 전체 오차가 $\log n$ 크기다.

# 정의

$X_1,X_2,\dots$ 가 평균 $0$, 분산 $1$ 인 독립 동일분포 확률변수이고 $S_k=X_1+\cdots+X_k$ 라 한다. $X_1,X_2,\dots$ 와 분포가 같은 수열과 표준 Brown 운동 $W$ 를 한 확률공간에 만드는 것을 **강근사(strong approximation)** 라 한다. 분포만 같게 하는 것이 아니라 같은 표본점에서 두 경로를 나란히 놓는다는 뜻이다. 그 오차를 다음으로 잰다.

$$
\Delta_n=\max_{1\le k\le n}\bigl\lvert S_k-W(k)\bigr\rvert
$$

## 분위수 맞추기

분포함수가 $F$ 인 확률변수 $Y$ 를 표준정규 확률변수 $Z$ 에 맞출 때, $\Phi$ 를 표준정규 분포함수라 하고 $Y=F^{-1}(\Phi(Z))$ 로 둔다. $\Phi(Z)$ 가 $\lbrack 0,1\rbrack$ 위의 균등분포이므로 이 $Y$ 의 분포는 $F$ 다. $Y$ 는 $Z$ 의 증가함수라 $Z$ 가 상위 몇 퍼센트에 있으면 $Y$ 도 같은 상위 퍼센트에 놓인다. 이 구성을 **분위수 변환(quantile transform)** 이라 한다.

예. $Y$ 가 동전 $n$ 개의 합 $S_n$ 이면 $Z=W(n)/\sqrt n$ 으로 두어 $S_n$ 을 만든다. Tusnády 보조정리(Tusnády's lemma)로, 이항분포의 분위수 변환에서 상수 $C$ 에 대해 다음이 성립한다[^1].

$$
\bigl\lvert S_n-\sqrt n\thinspace Z\bigr\rvert\le C\bigl(1+Z^2\bigr)
$$

$\sqrt n\thinspace Z=W(n)$ 이므로 이것은 $S_n$ 과 $W(n)$ 의 차이다. $Z$ 는 대개 $1$ 정도이므로 차이는 $n$ 에 달리지 않는 상수 크기다.

# 성질

## KMT 정리

정리(Komlós–Major–Tusnády). 어떤 $t\gt 0$ 에서 $E\thinspace e^{t\lvert X_1\rvert}\lt\infty$ 이면, 강근사를 다음을 만족하게 만들 수 있다. 상수 $C,K,\lambda\gt 0$ 이 $X_1$ 의 분포로만 정해지고, 모든 $n$ 과 $x\gt 0$ 에 대해 다음이 성립한다[^1][^2].

$$
P\bigl(\Delta_n\gt C\log n+x\bigr)\le Ke^{-\lambda x}
$$

$x=(2/\lambda)\log n$ 을 넣으면 오른쪽이 $Kn^{-2}$ 이고 $n$ 에 대해 합이 유한하다. Borel–Cantelli 보조정리로 큰 $n$ 에서 $\Delta_n\le(C+2/\lambda)\log n$ 이 거의 확실하므로, $\Delta_n=O(\log n)$ 이 거의 확실히 성립한다.

증명의 요지. 직관 절의 반씩 나누기를 $n=2^m$ 에서 한다. 단계 $j$ 에서 길이 $2^{m-j}$ 인 구간마다, 구간 끝의 합을 안 채로 가운데 점의 합을 [Brown 다리](brownian-bridge.md)의 가운데 값에 분위수 변환으로 맞춘다. 조건부 분포가 정규분포에 가깝다는 평가가 단계마다 지수 꼬리를 가진 상수 크기의 오차를 주고, 한 점 $k$ 의 오차는 $k$ 를 담은 구간 $m$ 개의 오차의 합이다.

## 최적성

$\Delta_n=o(\log n)$ 이 거의 확실히 성립하는 강근사가 있으면 Bártfai 의 정리로 $X_1$ 은 정규분포다. 그래서 지수 적률 아래에서 $\log n$ 은 더 줄일 수 없다.

적률 조건을 약하게 하면 오차가 커진다. $E\lvert X_1\rvert^p\lt\infty$ 인 $p\gt 2$ 에서는 $\Delta_n=o(n^{1/p})$ 인 강근사가 있다[^2]. 꼬리가 두꺼울수록 큰 걸음 하나가 정규분포로 흉내 낼 수 없는 차이를 만들기 때문이다. Skorokhod 매장은 $E X_1^4\lt\infty$ 에서 로그 인자를 빼고 $n^{1/4}$ 의 오차를 준다.

## 경험 과정

$U_1,\dots,U_n$ 이 $\lbrack 0,1\rbrack$ 위의 균등분포를 따르는 독립 확률변수이고 $F_n(t)$ 를 그 가운데 $t$ 이하인 것의 비율인 경험분포함수라 하자. Brown 다리 $B_n$ 을 함께 만들어 다음이 거의 확실히 성립하게 할 수 있다[^1].

$$
\sup_{0\le t\le 1}\Bigl\lvert\sqrt n\bigl(F_n(t)-t\bigr)-B_n(t)\Bigr\rvert=O\Bigl(\frac{\log n}{\sqrt n}\Bigr)
$$

$\sqrt n(F_n(t)-t)$ 는 표본 비율과 참 확률의 차를 $\sqrt n$ 배 키운 것이고, 부분합과 같은 방법으로 반씩 나누어 Brown 다리에 맞춘다. 부분합에서는 오차가 $\log n$ 인데 여기서 $\sqrt n$ 으로 나뉜 것은 경험 과정이 이미 $\sqrt n$ 으로 나눈 척도이기 때문이다.

# 활용

- [Donsker 불변원리](donsker-invariance-principle.md)의 수렴 속도. 부분합 과정의 함수가 Brown 운동의 같은 함수에 다가가는 속도를 $\log n/\sqrt n$ 으로 묶는다.
- [반복로그 법칙](law-of-iterated-logarithm.md)과 Strassen 의 함수 반복로그 법칙. $\log n$ 은 $\sqrt{n\log\log n}$ 보다 작으므로 Brown 운동의 정리가 부분합에 그대로 옮겨진다.
- [경험 과정](empirical-process.md)의 통계량. Kolmogorov–Smirnov 통계량의 분포를 Brown 다리의 최댓값으로 근사할 때 오차가 $\log n/\sqrt n$ 이다.

[^1]: J. Komlós, P. Major, G. Tusnády, "An approximation of partial sums of independent RV's and the sample DF. I", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 32 (1975), 111–131.
[^2]: J. Komlós, P. Major, G. Tusnády, "An approximation of partial sums of independent RV's and the sample DF. II", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 34 (1976), 33–58.

# 연관 문서

## 선수지식

- [Skorokhod 매장](skorokhod-embedding.md)
- [Donsker 불변원리](donsker-invariance-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #measure_theory
