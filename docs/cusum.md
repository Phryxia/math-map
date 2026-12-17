# 누적합 검정

# 개요

**누적합 검정(cumulative sum test, CUSUM)** 은 하나씩 들어오는 관측을 지켜보다가 그 분포가 바뀐 순간을 되도록 빨리 알아채는 절차다. 공장의 기계가 만드는 부품의 길이 오차가 평소에는 평균 $0$ 이다가 어느 날 부품이 하나 헐거워지면 평균 $1$ 로 옮겨 간다. 언제 바뀌는지 모르는 채로, 거짓 경보를 드물게 하면서 바뀐 뒤에는 빨리 경보를 울려야 한다. 누적합 검정은 관측마다 두 분포의 로그 가능도비를 더하되 합이 $0$ 아래로 내려가면 $0$ 으로 되돌리고, 그 합이 문턱을 넘는 순간 경보를 울린다.

# 직관

부품의 길이 오차가 바뀌기 전에는 정규분포 $N(0,1)$, 바뀐 뒤에는 $N(1,1)$ 을 따른다. 관측 $x$ 하나의 로그 가능도비는 $\log\bigl(f_1(x)/f_0(x)\bigr)=x-1/2$ 이다. 여섯 개의 관측이 $0.3,\thinspace -0.8,\thinspace 0.1,\thinspace 1.4,\thinspace 0.9,\thinspace 1.7$ 로 들어왔고, 실제로는 넷째부터 바뀌었다.

[순차확률비 검정](sequential-probability-ratio-test.md)을 처음부터 돌려 로그 가능도비를 누적하면 $-0.2,\thinspace -1.5,\thinspace -1.9,\thinspace -1.0,\thinspace -0.6,\thinspace 0.6$ 이다. 문턱을 $2$ 로 두면 여섯째에도 경보가 울리지 않는다. 바뀌기 전의 세 관측이 합을 $-1.9$ 까지 끌어내려, 바뀐 뒤의 관측이 그만큼을 먼저 메워야 하기 때문이다.

변화가 넷째에서 일어났다는 것을 알았다면 넷째부터 더해 $0.9,\thinspace 1.3,\thinspace 2.5$ 를 얻고 여섯째에 경보를 울린다. 변화 시각을 모르므로 가능한 시작점마다 합을 구해 가장 큰 것을 본다. 가장 큰 합은 지금까지의 합이 음수가 되는 순간 그 앞을 버리고 다시 시작한 합과 같다. 그래서 $W_0=0$ 에서 시작하는 다음 점화식 하나로 계산된다.

$$
W_n=\max\bigl(0,\thinspace W_{n-1}+x_n-1/2\bigr)
$$

여섯 관측에서 $W_n$ 은 $0,\thinspace 0,\thinspace 0,\thinspace 0.9,\thinspace 1.3,\thinspace 2.5$ 이고, 문턱 $2$ 를 여섯째에 넘는다.

# 정의

## 변화점 모형

관측 $X_1,X_2,\dots$ 는 서로 독립이다. 알려지지 않은 시각 $\nu$ 앞의 관측은 밀도 $f_0$ 을, $\nu$ 부터의 관측은 밀도 $f_1$ 을 따른다.

$\nu=\infty$ 이면 변화가 일어나지 않는다. $P_\nu$ 와 $\mathbb E_\nu$ 는 변화 시각이 $\nu$ 일 때의 확률과 기댓값이다. 직관 절의 예는 $f_0=N(0,1)$, $f_1=N(1,1)$, $\nu=4$ 다.

## 누적합 통계량과 정지 규칙

$\ell(x)=\log\bigl(f_1(x)/f_0(x)\bigr)$ 로 두고, 부분합 $S_n=\ell(X_1)+\cdots+\ell(X_n)$ 과 $S_0=0$ 을 쓴다. 다음 값을 **누적합 통계량(CUSUM statistic)** 이라 한다.

$$
W_n=\max_{0\le k\le n}\bigl(S_n-S_k\bigr)
$$

$S_n-S_k$ 는 $k+1$ 번째부터 $n$ 번째까지의 로그 가능도비를 더한 값이고, $k=n$ 이면 $0$ 이다. 이 값은 점화식 $W_n=\max(0,\thinspace W_{n-1}+\ell(X_n))$ 으로 계산되고, 이 점화식은 [Lindley 방정식](lindley-equation.md)과 같은 꼴이다. 문턱 $h\gt 0$ 에 대해 다음 정지시간(stopping time)에서 경보를 울리는 절차를 **누적합 검정** 이라 한다[^1].

$$
\tau_h=\min\lbrace n\ge 1:\thinspace W_n\ge h\rbrace
$$

직관 절의 예는 $\ell(x)=x-1/2$, $h=2$ 이고 $\tau_h=6$ 이다.

## 성능의 두 척도

변화가 없을 때 경보까지의 평균 시간 $\mathbb E_\infty\lbrack\tau\rbrack$ 를 **거짓 경보 평균 간격(average run length to false alarm)** 이라 한다. 클수록 거짓 경보가 드물다.

변화 뒤 경보까지의 시간은 다음 **최악 지연(worst-case detection delay)** 으로 잰다[^2].

$$
\bar D(\tau)=\sup_{\nu\ge 1}\thinspace\mathop{\mathrm{ess\thinspace sup}}\thinspace\mathbb E_\nu\bigl\lbrack(\tau-\nu+1)^+\mid X_1,\dots,X_{\nu-1}\bigr\rbrack
$$

변화 시각과 그 앞의 관측을 가장 나쁘게 골랐을 때의 평균 지연이다. 누적합 검정에서는 변화 직전에 $W_{\nu-1}=0$ 일 때가 가장 나쁘므로 $\bar D(\tau_h)=\mathbb E_1\lbrack\tau_h\rbrack$ 이다.

# 성질

## 되풀이한 순차확률비 검정

$W_n$ 이 $0$ 에서 출발해 다시 $0$ 으로 돌아오거나 $h$ 를 넘을 때까지의 구간 하나는, 아래 문턱이 $0$ 이고 위 문턱이 $h$ 인 순차확률비 검정 하나다. 누적합 검정은 아래 문턱에서 끝난 검정을 버리고 새 검정을 시작하기를 되풀이하다가 위 문턱에서 끝난 검정이 처음 나오면 멈춘다.

## 거짓 경보의 하한

정리. $\mathbb E_\infty\lbrack\tau_h\rbrack\ge e^h$ 다[^2].

증명은 $f_0$ 아래에서 누적 가능도비가 평균 $1$ 인 [martingale](martingales.md)이라는 데서 시작한다. 그러면 하나의 검정이 위 문턱 $h$ 에 이를 확률은 Ville 부등식(Ville's inequality)으로 $e^{-h}$ 이하다. 검정마다 독립이므로 위 문턱에 이르기까지 시작하는 검정의 수는 평균 $e^h$ 이상이고, 검정 하나는 관측을 하나 이상 쓴다.

## 지연과 KL divergence

$h\to\infty$ 에서 다음 등식이 성립한다.

$$
\mathbb E_1\lbrack\tau_h\rbrack=\frac{h}{D(f_1\Vert f_0)}\bigl(1+o(1)\bigr)
$$

$D$ 는 [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)다. $f_1$ 아래에서 $\ell(X_i)$ 의 평균이 $D(f_1\Vert f_0)$ 이므로 $W_n$ 은 관측마다 평균 그만큼 오르고, [Wald 항등식](wald-identity.md)으로 $h$ 에 이르는 평균 시각이 나온다. 직관 절의 예에서 $D=1/2$ 이므로 문턱 $h$ 에 대한 평균 지연은 약 $2h$ 다. 거짓 경보 평균 간격을 $\gamma$ 로 맞추려면 $h=\log\gamma$ 면 충분하므로, 지연은 $\log\gamma$ 에 비례해 느리게 자란다.

## 최적성

정리. 거짓 경보 평균 간격이 $\gamma$ 이상인 모든 정지 규칙 가운데, 거짓 경보 평균 간격이 정확히 $\gamma$ 인 누적합 검정이 최악 지연 $\bar D$ 를 최소로 한다[^3].

Lorden 은 $\gamma\to\infty$ 에서 누적합 검정의 최악 지연이 하한 $\log\gamma/D(f_1\Vert f_0)$ 에 다가간다는 점근 최적성을 보였고[^2], Moustakides 가 모든 $\gamma$ 에 대해 최적임을 보였다[^3]. 증명은 최악 지연 문제를 [최적 정지](optimal-stopping.md) 문제로 바꾸어 푼다.

# 활용

- 통계적 공정 관리(statistical process control). 생산 공정의 측정값 평균이 옮겨 가는 것을 감시하는 관리도로 쓴다. 측정값 하나만 보고 판정하는 관리도보다 작은 평균 이동을 빨리 잡는다.
- [Bayes 변화 탐지](bayesian-change-detection.md). 변화 시각이 지수분포나 기하분포를 따른다고 두면 지금까지의 관측으로 변화가 이미 일어났을 사후확률을 계산하고, 그 확률이 문턱을 넘을 때 멈추는 규칙이 최적이다. 연속시간에서 관측이 [Brown 운동](brownian-motion.md)에 표류가 더해진 꼴이면 이 사후확률을 [Wonham 필터](wonham-filter.md)로 계산한다.
- 네트워크 침입 탐지와 지진파 도착 시각 검출. 들어오는 패킷 수나 진폭의 분포가 바뀌는 순간을 같은 점화식으로 감시한다.

[^1]: E. S. Page, "Continuous inspection schemes", *Biometrika* 41 (1954), 100–115.
[^2]: G. Lorden, "Procedures for reacting to a change in distribution", *Annals of Mathematical Statistics* 42 (1971), 1897–1908.
[^3]: G. V. Moustakides, "Optimal stopping times for detecting changes in distributions", *Annals of Statistics* 14 (1986), 1379–1387.

# 연관 문서

## 선수지식

- [순차확률비 검정](sequential-probability-ratio-test.md)

## 더 알아보기

- [Bayes 변화 탐지](bayesian-change-detection.md)

#statistics #probability #information_theory
