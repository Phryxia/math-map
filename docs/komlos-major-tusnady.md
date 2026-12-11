# Komlós–Major–Tusnády 근사

# 개요

**Komlós–Major–Tusnády 근사(Komlós–Major–Tusnády approximation, KMT 근사)** 는 독립 걸음의 부분합과 [Brown 운동](brownian-motion.md)을 한 확률공간에 함께 만들어, 처음 $n$ 걸음 동안 둘의 차이가 $\log n$ 크기를 넘지 않게 하는 구성이다. 동전 던지기 걷기를 [Skorokhod 매장](skorokhod-embedding.md)으로 Brown 운동 위에 놓으면 $n$ 번째 걸음의 시각이 $n$ 에서 $\sqrt n$ 정도 어긋나고, 위치의 차이는 $n^{1/4}$ 정도로 커진다. KMT 근사는 걸음의 합을 큰 구간부터 반씩 나누어 차례로 Brown 운동과 맞추어 이 차이를 $\log n$ 으로 줄이고, Brown 운동에서 증명한 정리를 부분합으로 옮길 때의 오차를 이 크기로 묶는다.

# 직관

동전 던지기 걷기 $S\_n$ 을 Skorokhod 매장으로 Brown 운동 $W$ 에 놓으면 $S\_n=W(\tau\_n)$ 이다. $\tau\_n$ 은 $W$ 가 $\pm1$ 만큼 움직이는 데 걸린 시간 $n$ 개의 합이고, 한 번 걸리는 시간은 평균이 $1$, 분산이 $2/3$ 다. 그래서 $\tau\_n-n$ 은 $\sqrt{2n/3}$ 정도의 크기로 흔들린다.

Brown 운동은 길이 $t$ 인 시간 동안 $\sqrt t$ 정도 움직이므로, $W(\tau\_n)$ 과 $W(n)$ 의 차이는 $(\sqrt n)^{1/2}=n^{1/4}$ 정도다. 시각 하나를 걸음마다 따로 맞추는 한 이 오차는 줄지 않는다.

걸음을 하나씩 맞추는 대신 먼저 $S\_n$ 을 $W(n)$ 에 맞춘다. 둘 다 평균 $0$, 분산 $n$ 이므로 $W(n)$ 의 분위수에 해당하는 $S\_n$ 의 값을 고르면 차이가 상수 크기다. 그다음 $S\_n$ 과 $W(n)$ 을 안 채로 $S\_{n/2}$ 를 $W(n/2)$ 에 같은 방법으로 맞추고, 반씩 나누기를 $\log\_2 n$ 단계 되풀이한다. 단계마다 상수 크기의 오차가 더해지므로 전체 오차가 $\log n$ 크기다.

# 정의

$X\_1,X\_2,\dots$ 가 평균 $0$, 분산 $1$ 인 독립 동일분포 확률변수이고 $S\_k=X\_1+\cdots+X\_k$ 라 한다. $X\_1,X\_2,\dots$ 와 분포가 같은 수열과 표준 Brown 운동 $W$ 를 한 확률공간에 만드는 것을 **강근사(strong approximation)** 라 하고, 그 오차를 다음으로 잰다.

$$
\Delta\_n=\max_{1\le k\le n}\bigl\lvert S\_k-W(k)\bigr\rvert
$$

## 분위수 맞추기

분포함수가 $F$ 인 확률변수 $Y$ 를 표준정규 확률변수 $Z$ 에 맞출 때 $Y=F^{-1}(\Phi(Z))$ 로 둔다. $\Phi$ 는 표준정규 분포함수다. 이 $Y$ 의 분포는 $F$ 이고, $Y$ 는 $Z$ 의 증가함수다. 이 구성을 **분위수 변환(quantile transform)** 이라 한다.

예. $Y$ 가 동전 $n$ 개의 합 $S\_n$ 이면 $Z=W(n)/\sqrt n$ 으로 두어 $S\_n$ 을 만든다. Tusnády 보조정리(Tusnády's lemma)로, 이항분포의 분위수 변환에서 상수 $C$ 에 대해 다음이 성립한다[^1].

$$
\bigl\lvert S\_n-\sqrt n\thinspace Z\bigr\rvert\le C\bigl(1+Z^2\bigr)
$$

# 성질

## KMT 정리

정리(Komlós–Major–Tusnády). 어떤 $t\gt 0$ 에서 $E\thinspace e^{t\lvert X\_1\rvert}\lt\infty$ 이면, 강근사를 다음을 만족하게 만들 수 있다. 상수 $C,K,\lambda\gt 0$ 이 $X\_1$ 의 분포로만 정해지고, 모든 $n$ 과 $x\gt 0$ 에 대해 다음이 성립한다[^1][^2].

$$
P\bigl(\Delta\_n\gt C\log n+x\bigr)\le Ke^{-\lambda x}
$$

따라서 $\Delta\_n=O(\log n)$ 이 거의 확실히 성립한다.

증명의 요지. 직관 절의 반씩 나누기를 $n=2^m$ 에서 한다. 단계 $j$ 에서 길이 $2^{m-j}$ 인 구간마다, 구간 끝의 합을 안 채로 가운데 점의 합을 [Brown 다리](brownian-bridge.md)의 가운데 값에 분위수 변환으로 맞춘다. 조건부 분포가 정규분포에 가깝다는 평가가 단계마다 지수 꼬리를 가진 상수 크기의 오차를 주고, 한 점 $k$ 의 오차는 $k$ 를 담은 구간 $m$ 개의 오차의 합이다.

## 최적성

$\Delta\_n=o(\log n)$ 이 거의 확실히 성립하는 강근사가 있으면 Bártfai 의 정리로 $X\_1$ 은 정규분포다. 그래서 지수 적률 아래에서 $\log n$ 은 더 줄일 수 없다.

적률 조건을 약하게 하면 오차가 커진다. $E\lvert X\_1\rvert^p\lt\infty$ 인 $p\gt 2$ 에서는 $\Delta\_n=o(n^{1/p})$ 인 강근사가 있다[^2]. Skorokhod 매장은 $E X\_1^4\lt\infty$ 에서 로그 인자를 빼고 $n^{1/4}$ 의 오차를 준다.

## 경험 과정

$U\_1,\dots,U\_n$ 이 $\lbrack 0,1\rbrack$ 위의 균등분포를 따르는 독립 확률변수이고 $F\_n$ 이 그 경험분포함수일 때, Brown 다리 $B\_n$ 을 함께 만들어 다음이 거의 확실히 성립하게 할 수 있다[^1].

$$
\sup_{0\le t\le 1}\Bigl\lvert\sqrt n\bigl(F\_n(t)-t\bigr)-B\_n(t)\Bigr\rvert=O\Bigl(\frac{\log n}{\sqrt n}\Bigr)
$$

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
