# 반복로그 법칙

# 개요

**반복로그 법칙(law of the iterated logarithm)** 은 무작위로 더해 가는 합이 끝없이 이어지는 한 번의 시행에서 위로 얼마나 높이 올라가는지를 정하는 정리다. 동전을 던져 앞면이면 $+1$, 뒷면이면 $-1$ 을 더해 가면 합 $S_n$ 은 $0$ 근처를 오르내리는데, 이 합이 $\sqrt n$ 의 몇 배까지 올라가는지 묻는 문제가 있다. 반복로그 법칙은 합의 최고점이 $\sqrt{2n\log\log n}$ 을 따라 자라고, 그 위로는 결국 올라가지 않는다고 답한다.

# 직관

동전을 던져 앞면이면 $+1$, 뒷면이면 $-1$ 을 더한 합을 $S_n$ 이라 한다. [중심극한정리](central-limit-theorem.md)로 $\Pr\lbrack S_n\gt a\sqrt n\rbrack$ 은 $n$ 이 크면 $e^{-a^2/2}$ 규모다. $a=3$ 이면 [정규분포](normal-distribution.md)에서 이 확률이 약 0.13 퍼센트이지만, $n$ 은 끝없이 계속되므로 $S_n\gt 3\sqrt n$ 인 $n$ 이 무한히 많이 나올 수 있다. 고정된 배수 $a$ 는 언젠가 넘기 마련이고, 물어야 할 것은 배수를 $n$ 과 함께 얼마나 빨리 키워야 더는 넘지 못하느냐다.

$n=2^k$ 인 시각들만 본다. 시각 $2^{k-1}$ 에서 $2^k$ 사이에 더해지는 항들은 앞선 항들과 독립이고, 그 합의 분산이 시각 $2^k$ 의 합의 분산의 절반이다. 그래서 $k$ 번째 사건을 "시각 $2^k$ 의 합이 $a_k\sqrt{2^k}$ 를 넘는다" 로 두고 이 사건들을 거의 독립으로 본다. 독립 사건이 무한히 자주 일어나는지는 확률의 합이 발산하는지로 갈린다.

$$
\sum_k\Pr\lbrack k\text{ 번째 사건}\rbrack\approx\sum_ke^{-a_k^2/2}
$$

$a_k^2=2c\log k$ 로 두면 $e^{-a_k^2/2}=k^{-c}$ 이라 합이 $\sum_kk^{-c}$ 이고, $c\lt 1$ 에서 발산, $c\gt 1$ 에서 수렴한다. 경계 $c=1$ 에서 $a_k=\sqrt{2\log k}$ 이고, $k=\log_2n$ 이므로 $\log k$ 는 $\log\log n$ 과 상수 차이다. 그래서 $S_n$ 의 최고점이 $\sqrt n\cdot\sqrt{2\log\log n}=\sqrt{2n\log\log n}$ 규모다.

# 정의

$X_1,X_2,\dots$ 가 독립이고 같은 분포를 따르며 $\mathbb E X_1=0$, $\mathbb E X_1^2=\sigma^2\in(0,\infty)$ 이라 하고 $S_n=X_1+\dots+X_n$ 으로 둔다. 정규화에 쓰는 함수 $h$ 는 $n\ge3$ 에서 다음과 같다. $n\ge3$ 이어야 $\log\log n$ 이 양수다.

$$
h(n)=\sqrt{2n\log\log n}
$$

이름은 로그를 두 번 거듭한 $\log\log n$ 에서 왔다. $n=10^6$ 이면 $\log n\approx 13.8$, $\log\log n\approx 2.63$ 이고 $h(n)\approx 2290$ 이어서 $\sqrt n=1000$ 의 약 $2.29$ 배다. $n=10^{100}$ 에서도 $\log\log n\approx 5.44$ 이므로 $h(n)$ 은 $\sqrt n$ 의 약 $3.3$ 배에 그친다.

# 성질

## 반복로그 법칙

다음이 거의 확실하게 성립한다.

$$
\begin{aligned}
\limsup_{n\to\infty}\frac{S_n}{\sigma h(n)}&=1\cr
\liminf_{n\to\infty}\frac{S_n}{\sigma h(n)}&=-1
\end{aligned}
$$

동전 던지기의 경우는 Khinchin 이, 유한 분산의 일반적인 경우는 Hartman 과 Wintner 가 증명했다.[^1] 동전에서 $\sigma=1$ 이므로, 거의 모든 시행에서 $S_n$ 은 $(1-\varepsilon)h(n)$ 을 무한히 자주 넘고 $(1+\varepsilon)h(n)$ 은 유한 번만 넘는다. 둘째 식은 첫 식을 $-X_i$ 에 쓴 것이다.

## Brown 운동의 반복로그 법칙

표준 [Brown 운동](brownian-motion.md) $B$ 와 $h(t)=\sqrt{2t\log\log t}$ 에 대해 다음이 거의 확실하게 성립한다.

$$
\limsup_{t\to\infty}\frac{B_t}{h(t)}=1
$$

증명의 요지는 다음과 같다. $\theta\gt 1$ 을 고정하고 기하급수로 자라는 시각 $t_k=\theta^k$ 만 본다. 직관 절의 $2^k$ 를 일반 배수 $\theta$ 로 바꾼 것이다.

상계. Brown 운동의 반사원리(reflection principle)와 정규분포의 꼬리 추정으로 다음이 성립한다.

$$
\Pr\Bigl\lbrack\max_{s\le t}B_s\gt a\Bigr\rbrack=2\Pr\lbrack B_t\gt a\rbrack\le e^{-a^2/(2t)}
$$

$t$ 자리에 $t_{k+1}=\theta t_k$, $a$ 자리에 $(1+\varepsilon)h(t_k)$ 를 넣으면 지수가 다음과 같다.

$$
\begin{aligned}
\frac{a^2}{2t_{k+1}}&=\frac{(1+\varepsilon)^2\cdot2t_k\log\log t_k}{2\theta t_k}\cr
&=\frac{(1+\varepsilon)^2}{\theta}\log(k\log\theta)
\end{aligned}
$$

그래서 확률이 $(k\log\theta)^{-(1+\varepsilon)^2/\theta}$ 이하다. $\theta\lt(1+\varepsilon)^2$ 이면 지수가 $1$ 보다 커서 $k$ 에 대한 합이 유한하다. [Borel–Cantelli 보조정리](borel-cantelli.md)로 충분히 큰 $k$ 에서는 시각 $t_{k+1}$ 까지의 최댓값이 $(1+\varepsilon)h(t_k)$ 이하다. $t_k\le t\le t_{k+1}$ 에서 $h(t_k)\le h(t)$ 이므로 상극한이 $1+\varepsilon$ 이하다.

하계. 증분 $D_k=B(t_k)-B(t_{k-1})$ 들은 겹치지 않는 구간의 증분이라 독립이고 분산이 $t_k-t_{k-1}=t_k(1-1/\theta)$ 이다. 정규분포의 꼬리 추정으로 $\Pr\lbrack D_k\gt(1-\varepsilon)h(t_k)\rbrack$ 는 $k^{-(1-\varepsilon)^2/(1-1/\theta)}$ 에 로그 인자를 곱한 규모다. $\theta$ 가 크면 지수가 $1$ 보다 작아 합이 발산하고, 독립 사건에 대한 Borel–Cantelli 의 둘째 판본으로 $D_k\gt(1-\varepsilon)h(t_k)$ 가 무한히 자주 일어난다.

증분이 커도 출발점 $B(t_{k-1})$ 이 크게 음수이면 소용없으므로 출발점을 아래로 묶는다. 상계를 $-B$ 에 쓰면 충분히 큰 $k$ 에서 출발점이 $-2h(t_{k-1})$ 이상이고, $h(t_{k-1})\le h(t_k)/\sqrt\theta$ 다. 그래서 무한히 많은 $k$ 에서 다음이 성립한다.

$$
B(t_k)=B(t_{k-1})+D_k\gt\Bigl(1-\varepsilon-\frac{2}{\sqrt\theta}\Bigr)h(t_k)
$$

$\theta\to\infty$, $\varepsilon\to 0$ 으로 보내면 상극한이 $1$ 이상이다.

시간역전 $tB(1/t)$ 가 Brown 운동이므로, 같은 정리에서 원점 근처의 판본이 나온다.

$$
\limsup_{t\to 0^+}\frac{B_t}{\sqrt{2t\log\log(1/t)}}=1
$$

## 부분합의 반복로그 법칙

$X_i$ 가 정규분포를 따르면 $S_n$ 과 $\sigma B_n$ 의 분포가 같으므로 Brown 운동의 정리가 곧 부분합의 정리다. 일반 분포에서는 $S_n$ 과 $\sigma B_n$ 을 한 확률공간에 두어 그 차가 $h(n)$ 보다 작게 만드는 강근사(strong approximation)를 쓴다. 차가 $h(n)$ 보다 작으면 둘을 $h(n)$ 으로 나눈 값의 상극한이 같기 때문이다.

[Skorokhod 매장](skorokhod-embedding.md)은 정지시각 $\tau_1\le\tau_2\le\cdots$ 를 잡아 수열 $B(\tau_n)$ 이 수열 $S_n/\sigma$ 와 같은 분포가 되게 한다. [큰 수의 법칙](law-of-large-numbers.md)으로 $\tau_n/n\to 1$ 이고, Brown 운동의 연속률로 $\vert B(\tau_n)-B_n\vert$ 가 $h(n)$ 보다 작은 차수임을 보인다.[^2]

## Strassen 의 함수형 반복로그 법칙

$0\le t\le 1$ 에서 부분합의 경로를 $h(n)$ 으로 줄인 함수를 둔다.

$$
\eta_n(t)=\frac{S_{\lfloor nt\rfloor}}{\sigma h(n)}
$$

Strassen 정리(Strassen's theorem)는 함수열 $(\eta_n)$ 이 균등노름에서 상대 콤팩트이고, 극한점 전체의 집합이 거의 확실하게 다음 $K$ 라는 정리다.[^3]

$$
K=\Bigl\lbrace f\in C\lbrack 0,1\rbrack:\ f(0)=0,\ f\ \text{절대연속},\ \int_0^1f'(t)^2\thinspace dt\le 1\Bigr\rbrace
$$

곧 줄인 경로는 기울기의 제곱 적분이 $1$ 이하인 함수들 근처만 돌아다니고, 그 함수들 모두에 무한히 자주 가까워진다. $f\in K$ 이면 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 $f(1)^2\le\int_0^1f'^2\le 1$ 이고 $f(t)=t$ 에서 등호이므로, $K$ 위에서 $f(1)$ 의 최댓값 $1$ 에서 반복로그 법칙이 다시 나온다. 같은 집합에서 $\max_t f(t)$ 나 $\int_0^1 f$ 의 최댓값을 구하면 부분합의 최댓값이나 부분합들의 합의 상극한이 나온다.

## 분산 조건

$\mathbb E X_1^2=\infty$ 이면 $\vert S_n\vert/\sqrt{n\log\log n}$ 의 상극한이 거의 확실하게 $\infty$ 다(Strassen).[^3] 유한 분산은 $S_n/\sqrt{n\log\log n}$ 이 유계일 필요충분조건이다.

# 활용

- 수렴 속도의 한계. 강한 큰 수의 법칙에서 표본평균 $S_n/n$ 의 오차는 반복로그 법칙을 $n$ 으로 나눈 $\sqrt{2\sigma^2\log\log n/n}$ 규모로 무한히 자주 나타나므로, 거의 확실한 수렴의 속도를 이보다 빠르게 줄 수 없다. Monte Carlo 방법(Monte Carlo method)의 표본평균 오차가 이 규모다.
- Brown 운동의 국소 진동. 원점 근처 판본은 Brown 운동 경로가 각 고정점에서 $\sqrt{2t\log\log(1/t)}$ 의 폭으로 진동한다는 것을 준다. 모든 점에서 동시에 성립하는 [Lévy 연속률](levy-modulus.md)은 $\sqrt{2t\log(1/t)}$ 로 더 크다.
- 반복 검정의 경계. 귀무가설 아래의 부분합이 $c\sqrt n$ 을 무한히 자주 넘으므로, 자료가 들어올 때마다 고정된 $c\sqrt n$ 경계로 검정하면 귀무가설이 참이어도 결국 기각한다. 모든 $n$ 에서 동시에 성립하는 [신뢰열](confidence-sequences.md)의 폭은 그래서 $\sqrt{n\log\log n}$ 규모 이상이다.[^4]

[^1]: A. Khintchine, "Über einen Satz der Wahrscheinlichkeitsrechnung", *Fundamenta Mathematicae* **6** (1924), 9–20. P. Hartman, A. Wintner, "On the law of the iterated logarithm", *American Journal of Mathematics* **63** (1941), 169–176.
[^2]: Richard Durrett, *Probability: Theory and Examples*, 5판, Cambridge University Press, 2019, 8 장.
[^3]: V. Strassen, "An invariance principle for the law of the iterated logarithm", *Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete* **3** (1964), 211–226. 무한 분산의 결과는 V. Strassen, "A converse to the law of the iterated logarithm", 같은 학술지 **4** (1966), 265–268.
[^4]: D. A. Darling, Herbert Robbins, "Confidence sequences for mean, variance, and median", *Proceedings of the National Academy of Sciences* **58** (1967), 66–68.

# 연관 문서

## 선수지식

- [Brown 운동](brownian-motion.md)
- [Borel–Cantelli 보조정리](borel-cantelli.md)

## 더 알아보기

- [신뢰열](confidence-sequences.md)
- [Bloch 함수](bloch-functions.md)

#probability #measure_theory #statistics #theorem
