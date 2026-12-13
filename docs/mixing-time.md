# Markov 연쇄의 혼합시간

# 개요

**혼합시간(mixing time)** 은 무작위로 움직이는 과정이 처음 위치를 잊고 장기적인 분포에 가까워지기까지 걸리는 걸음 수다. 카드 $52$ 장을 섞으면 결국 모든 순서가 같은 확률이 되지만, 몇 번 섞어야 충분한지는 수렴한다는 사실만으로 답할 수 없다. 혼합시간은 [Markov 연쇄](markov-chains.md)의 분포와 정상분포의 차이를 [전변동거리](total-variation-distance.md)로 재어 그 값이 $\varepsilon$ 아래로 내려가는 첫 걸음 수로 정의하고, 결합과 스펙트럼 간격으로 그 수를 계산한다.

# 직관

수렴 정리에 따르면 기약이고 비주기적인 연쇄의 분포는 출발점과 무관하게 정상분포로 간다. 수렴 정리는 걸음 수를 말해 주지 않으므로 따로 세야 한다.

$n$ 비트 문자열 $\lbrace 0,1\rbrace^n$ 에서 세어 본다. 한 걸음은 좌표 하나를 무작위로 고르고 그 자리를 $0$ 또는 $1$ 로 무작위로 다시 쓰는 것이다. 정상분포는 [균등분포](uniform-distribution.md)다.

출발점이 다른 두 사본 $X_t$ 와 $Y_t$ 를 함께 돌리되, 매 걸음 같은 좌표를 고르고 같은 값을 써 넣는다. 각 사본만 보면 원래 연쇄와 같은 연쇄다.

이렇게 돌리면 한 번 쓰인 좌표에서 두 사본의 값이 같아지고, 그 뒤로도 같은 값만 써 넣으므로 다시 달라지지 않는다. 따라서 모든 좌표가 적어도 한 번 뽑히면 두 사본이 완전히 일치한다. 좌표를 무작위로 고르는 것을 되풀이해 모두 한 번씩 뽑기까지 걸리는 걸음 수가 [쿠폰 수집가 문제](coupon-collector.md)의 답이다.

그 걸음 수가 $t$ 를 넘을 확률은 이렇게 누른다. 특정 좌표 하나가 $t$ 걸음 동안 한 번도 뽑히지 않을 확률은 $(1-1/n)^t$ 이고, 좌표 $n$ 개에 대해 더한다.

$$
\begin{aligned}
\Pr\lbrack\text{뽑히지 않은 좌표가 있음}\rbrack
&\le n\Bigl(1-\frac1n\Bigr)^t\cr
&\le n\thinspace e^{-t/n}
\end{aligned}
$$

$t=n\log n+cn$ 이면 오른쪽이 $e^{-c}$ 이므로, $n\log n$ 규모의 걸음이면 두 사본이 거의 확실히 일치한다.

두 사본이 일치한 뒤에는 두 사본의 분포가 같다. 전변동거리가 두 변수가 다를 확률 이하이므로, $t$ 가 $n\log n$ 보다 충분히 크면 다음 절의 $d(t)$ 가 작다. 출발점을 정상분포에서 뽑은 사본으로 두면 같은 계산이 정상분포와의 거리를 준다.

# 정의

## 혼합시간

$X$ 는 상태 공간, $\pi$ 는 정상분포, $P^t(x,\cdot)$ 는 $x$ 에서 출발해 $t$ 걸음 뒤의 분포다. 가장 나쁜 출발점에서 정상분포까지의 거리 $d(t)$ 와 혼합시간을 다음처럼 정한다.

$$
\begin{aligned}
d(t)&=\max_{x\in X}d_{\mathrm{TV}}\big(P^t(x,\cdot),\thinspace\pi\big)\cr
t_{\mathrm{mix}}(\varepsilon)&=\min\lbrace t\ge0:\ d(t)\le\varepsilon\rbrace
\end{aligned}
$$

$\varepsilon=1/4$ 로 둔 $t_{\mathrm{mix}}=t_{\mathrm{mix}}(1/4)$ 를 그냥 **혼합시간** 이라 한다.

직관 절의 연쇄에서 $n=1$ 이면 한 걸음 만에 비트가 $0$ 과 $1$ 을 반반으로 가지므로 $d(0)=1/2$, $d(1)=0$ 이고 $t_{\mathrm{mix}}=1$ 이다. $n=2$ 이고 $00$ 에서 출발하면 한 걸음 뒤의 분포는 다음과 같다.

| 상태 | $00$ | $01$ | $10$ | $11$ |
| --- | --- | --- | --- | --- |
| 한 걸음 뒤 확률 | $1/2$ | $1/4$ | $1/4$ | $0$ |
| 균등분포 | $1/4$ | $1/4$ | $1/4$ | $1/4$ |

차의 절댓값을 더해 절반을 하면 $\tfrac12(\tfrac14+0+0+\tfrac14)=1/4$ 이다.

## 연쇄의 결합

두 연쇄 $(X_t)$, $(Y_t)$ 를 한 확률공간에 올려 각각이 $P$ 를 따르게 만든 것을 [결합](coupling.md)이라 하고, $\tau=\min\lbrace t:\ X_t=Y_t\rbrace$ 를 **만남 시간(coupling time)** 이라 한다. 직관 절에서 같은 좌표에 같은 값을 써 넣은 두 사본이 결합이고, 그 만남 시간은 모든 좌표가 한 번씩 뽑히는 시각 이하다. $X_\tau=Y_\tau$ 인 뒤에는 두 사본을 함께 움직여 계속 일치하게 둘 수 있다.

# 성질

## 결합에 의한 상한

$X_0=x$, $Y_0=y$ 로 출발한 결합의 확률을 $\Pr_{x,y}$ 로 적으면, 임의의 결합에 대해 다음이 성립한다.

$$
d(t)\le\max_{x,y}\Pr_{x,y}\lbrack\tau\gt t\rbrack
$$

전변동거리의 결합 표현에서 먼저 두 출발점 사이의 거리를 누른다. 만난 뒤에는 함께 움직이므로 $X_t\ne Y_t$ 이면 아직 만나지 않은 것이다.

$$
\begin{aligned}
d_{\mathrm{TV}}(P^t(x,\cdot),P^t(y,\cdot))
&\le\Pr_{x,y}\lbrack X_t\ne Y_t\rbrack\cr
&\le\Pr_{x,y}\lbrack\tau\gt t\rbrack
\end{aligned}
$$

$\pi$ 는 정상분포라서 $\pi=\sum_y\pi(y)P^t(y,\cdot)$ 이다. 전변동거리는 두 번째 인자에 대해 볼록하므로 $d_{\mathrm{TV}}(P^t(x,\cdot),\pi)$ 는 위 값들의 $\pi$ 평균 이하이고, 그래서 최댓값 이하다.

직관 절의 쿠폰 수집 계산이 이 상한을 쓴 것이다. $n\thinspace e^{-t/n}\le1/4$ 를 풀면 $t_{\mathrm{mix}}\le n\log(4n)$ 이고, $n=100$ 에서 $599$ 걸음이다. 정확한 분포로 계산한 혼합시간은 $275$ 걸음이라, 이 결합 상한은 두 배 남짓 느슨하다.

## 지수 감쇠

두 출발점 사이의 가장 큰 거리를 $\bar d(t)$ 라 한다.

$$
\bar d(t)=\max_{x,y}d_{\mathrm{TV}}(P^t(x,\cdot),P^t(y,\cdot))
$$

$\bar d$ 는 준곱셈적이다. 곧 $\bar d(s+t)\le\bar d(s)\bar d(t)$ 다. $s$ 걸음 동안 다를 확률이 $\bar d(s)$ 인 결합을 쓰고, 다르게 남은 경우에만 다음 $t$ 걸음에서 다시 결합을 쓰면 두 단계 모두 실패할 확률이 곱이 되기 때문이다. 또 삼각부등식으로 $d(t)\le\bar d(t)\le2d(t)$ 다.

두 사실을 합치면 $t_{\mathrm{mix}}$ 의 $\ell$ 배 걸음에서 다음이 나온다.

$$
\begin{aligned}
d(\ell\thinspace t_{\mathrm{mix}})
&\le\bar d(t_{\mathrm{mix}})^\ell\cr
&\le(2\times\tfrac14)^\ell=2^{-\ell}
\end{aligned}
$$

따라서 $t_{\mathrm{mix}}(\varepsilon)\le\lceil\log_2(1/\varepsilon)\rceil\thinspace t_{\mathrm{mix}}$ 이고, 정확도를 높이는 비용이 로그다. 혼합시간을 $\varepsilon=1/4$ 하나로 정의해도 이 부등식 때문에 손실이 없다.

## 스펙트럼 간격

$\pi$ 에 대해 가역인 유한 연쇄의 고윳값을 $1=\lambda_1\gt\lambda_2\ge\dots\ge\lambda_m\ge-1$ 이라 한다. 1 이 아닌 고윳값 가운데 절댓값이 가장 큰 것이 수렴 속도를 정하므로, 다음 두 양을 둔다.

$$
\begin{aligned}
\gamma&=1-\max_{i\ge2}\vert\lambda_i\vert\cr
t_{\mathrm{rel}}&=1/\gamma
\end{aligned}
$$

$\gamma$ 를 스펙트럼 간격(spectral gap), $t_{\mathrm{rel}}$ 을 완화시간(relaxation time)이라 한다. $\pi_{\min}=\min_x\pi(x)$ 로 두면 다음이 성립한다.

$$
\begin{aligned}
t_{\mathrm{mix}}(\varepsilon)&\le t_{\mathrm{rel}}\log\frac{1}{\varepsilon\thinspace\pi_{\min}}\cr
t_{\mathrm{mix}}(\varepsilon)&\ge(t_{\mathrm{rel}}-1)\log\frac{1}{2\varepsilon}
\end{aligned}
$$

상한은 가역 연쇄를 $L^2(\pi)$ 의 자기수반작용소로 보고 $P^t$ 의 스펙트럼 분해를 쓰면 나온다. $1$ 을 뺀 성분들이 매 걸음 $1-\gamma$ 배 이하로 줄기 때문이다. 하한은 $\lambda_2$ 의 고유함수를 검정함수로 쓴다. 두 부등식은 $\log(1/\pi_{\min})$ 배 안에서 혼합시간과 완화시간을 묶으므로, [고윳값](eigenvalues.md) 계산으로 혼합시간의 규모를 알 수 있다.

## 예

| 연쇄 | 혼합시간 |
| --- | --- |
| $n$ 비트 문자열의 좌표 갱신 | $\tfrac12 n\log n$ 규모 |
| 완전그래프 $K_n$ 위의 걷기 | $1$ |
| 길이 $n$ 순환 위의 느린 걷기 | $\Theta(n^2)$ |
| 카드 $52$ 장의 riffle 섞기 | $8$ 번 |

좌표 갱신 연쇄의 정확한 혼합시간은 결합 상한 $n\log n$ 의 절반 규모다. 출발점의 비트가 절반쯤 다시 쓰이면 이미 균등분포와 구분하기 어려워지기 때문이다.

완전그래프에서는 한 걸음 뒤 출발점을 뺀 $n-1$ 개 꼭짓점이 같은 확률을 가져, 균등분포와의 전변동거리가 $1/n$ 이다. 그래서 $n\ge4$ 이면 한 걸음으로 충분하다.

순환에서는 짝수 길이일 때 주기성을 없애려고 매 걸음 확률 $1/2$ 로 제자리에 머무는 느린 걷기를 쓴다. 이 걷기가 느린 것은 한 걸음에 $\pm1$ 만 움직여 거리 $n$ 을 지나는 데 $n^2$ 걸음이 필요하기 때문이다.

riffle 섞기는 Bayer 와 Diaconis 가 정확한 전변동거리를 계산했다. 카드 $52$ 장에서 $7$ 번 섞은 뒤 약 $0.334$, $8$ 번 섞은 뒤 약 $0.167$ 이어서 $t_{\mathrm{mix}}=8$ 이다. 거리가 크게 떨어지기 시작하는 걸음 수는 $\tfrac32\log_2 52\approx8.6$ 이다.

# 활용

- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)의 수렴 판정. 목표분포를 정상분포로 갖는 연쇄를 돌려 표본을 얻을 때 버려야 하는 초기 구간의 길이가 혼합시간이다. 혼합시간의 상한을 증명하지 못한 연쇄에서는 표본의 품질을 보증할 수 없다.
- 카드 섞기의 횟수. riffle 섞기(riffle shuffle)를 $\log_2 n$ 의 상수배만큼 되풀이하면 전변동거리가 작아진다. 카드 $52$ 장을 $7$ 번 섞으라는 권고는 전변동거리가 $0.5$ 아래로 처음 내려가는 횟수에서 나왔다.
- [Expander 그래프](expander-graphs.md)(expander graph). 스펙트럼 간격이 상수로 떨어져 있는 그래프에서 무작위 걷기의 혼합시간이 $O(\log n)$ 이다. 이 성질이 [무작위 걷기](random-walks.md)를 쓰는 알고리즘의 걸음 수를 정한다.
- 조합적 계산. 완전정합의 개수나 분할함수를 근사 계산할 때 해당 대상 위의 연쇄를 설계하고 혼합시간을 다항식으로 묶는 것이 [근사 알고리즘](approximation-algorithms.md)의 성립 조건이다.

# 연관 문서

## 선수지식

- [Markov 연쇄](markov-chains.md)
- [전변동거리](total-variation-distance.md)
- [결합](coupling.md)

## 더 알아보기

- [경로 결합](path-coupling.md)

#probability #measure_theory #algorithms #linear_algebra
