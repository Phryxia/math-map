# Bayes 변화 탐지

# 개요

**Bayes 변화 탐지(Bayesian quickest change detection)** 는 분포가 바뀌는 시각에 사전분포를 두고, 지금까지의 관측으로 변화가 이미 일어났을 확률을 계산해 경보 시각을 정하는 방법이다. 기계의 부품이 검사 한 번 사이에 헐거워질 확률이 $0.1$ 이라는 것을 경험으로 안다면, 검사 기록만 볼 때보다 더 많은 정보가 있다. Bayes 변화 탐지는 이 정보와 관측을 합쳐 변화가 일어났을 사후확률을 매번 고치고, 그 확률이 문턱을 넘는 순간 경보를 울린다.

# 직관

[누적합 검정](cusum.md) 문서의 예를 이어 쓴다. 부품의 길이 오차는 바뀌기 전에 $N(0,1)$, 바뀐 뒤에 $N(1,1)$ 을 따르고, 관측은 $0.3,\thinspace -0.8,\thinspace 0.1,\thinspace 1.4,\thinspace 0.9,\thinspace 1.7$ 이다. 여기에 한 가지를 더 안다. 아직 바뀌지 않았다면 다음 검사 전에 바뀔 확률이 매번 $\rho=0.1$ 이다.

변화가 이미 일어났을 확률을 $\pi$ 라 하고 관측마다 두 단계로 고친다. 먼저 검사 사이에 바뀔 수 있으므로 $\pi$ 를 $\pi+(1-\pi)\rho$ 로 올린다. 다음으로 [Bayes 정리](bayes.md)대로 관측 $x$ 의 가능도비 $L(x)=e^{x-1/2}$ 를 바뀐 쪽에 곱하고, 두 확률의 합이 $1$ 이 되게 나눈다.

여섯 관측에서 $\pi$ 는 차례로 0.083, 0.055, 0.105, 0.373, 0.535, 0.822 다. 처음 세 관측은 바뀌기 전의 분포와 잘 맞아 $\pi$ 가 사전확률 근처에 머물고, 넷째부터 빠르게 오른다. 문턱을 $0.8$ 로 두면 여섯째에 경보를 울린다.

# 정의

## 사전분포가 있는 변화점 모형

관측 $X_1,X_2,\dots$ 는 변화 시각 $\nu$ 가 주어지면 서로 독립이고, $\nu$ 앞에서 밀도 $f_0$, $\nu$ 부터 밀도 $f_1$ 을 따른다. 변화 시각은 다음 기하분포를 따른다.

$$
P(\nu=k)=\rho(1-\rho)^{k-1}
$$

$k$ 는 $1,2,\dots$ 의 값을 취한다. 직관 절의 예는 $f_0=N(0,1)$, $f_1=N(1,1)$, $\rho=0.1$ 이다.

## 사후확률

$\pi_n=P(\nu\le n\mid X_1,\dots,X_n)$ 을 변화의 **사후확률(posterior probability)** 이라 한다. $L=f_1/f_0$ 이라 하면 $\pi_0=0$ 에서 다음 두 점화식으로 계산된다.

$$
\begin{gathered}
\tilde\pi_n=\pi_{n-1}+(1-\pi_{n-1})\rho\cr
\pi_n=\frac{\tilde\pi_nL(X_n)}{\tilde\pi_nL(X_n)+1-\tilde\pi_n}
\end{gathered}
$$

$\tilde\pi_n$ 은 $n$ 번째 관측을 보기 전의 확률이다. 직관 절의 두 단계가 이 두 식이다.

## Shiryaev 문제

거짓 경보 하나의 비용을 $1$, 변화 뒤 늦어진 관측 하나의 비용을 $c\gt 0$ 으로 둔다. 정지시간(stopping time) $\tau$ 의 위험은 다음 값이다.

$$
R(\tau)=P(\tau\lt\nu)+c\thinspace\mathbb E\bigl\lbrack(\tau-\nu)^+\bigr\rbrack
$$

$R(\tau)$ 를 최소로 하는 $\tau$ 를 찾는 문제를 **Shiryaev 문제(Shiryaev's problem)** 라 한다[^1].

# 성질

## 문턱 규칙의 최적성

정리. 어떤 문턱 $A^\ast\in(0,1)$ 이 있어서 $\tau^\ast=\min\lbrace n:\pi_n\ge A^\ast\rbrace$ 가 Shiryaev 문제의 해다[^1].

증명은 위험을 사후확률로 다시 쓰는 데서 시작한다. $P(\tau\lt\nu)=\mathbb E\lbrack 1-\pi_\tau\rbrack$ 이고, $(\tau-\nu)^+$ 는 $n\lt\tau$ 가운데 $\nu\le n$ 인 $n$ 의 개수이므로 다음 등식이 성립한다.

$$
R(\tau)=\mathbb E\Bigl\lbrack 1-\pi_\tau+c\sum\pi_n\Bigr\rbrack
$$

합은 $n=0$ 부터 $\tau-1$ 까지 걸친다. 그러면 $(\pi_n)$ 이 Markov 과정이므로 이것은 $\pi_n$ 을 상태로 한 [최적 정지](optimal-stopping.md) 문제다. 값함수가 $\pi$ 의 오목함수이고 $\pi=1$ 에서 멈추는 것이 최적이므로, 멈추는 영역은 $\lbrack A^\ast,1\rbrack$ 꼴의 구간이다.

## Shiryaev–Roberts 통계량

$\Phi_n=\pi_n/(1-\pi_n)$ 은 변화가 일어났을 오즈다. 점화식으로 $\Phi_n=L(X_n)(\Phi_{n-1}+\rho)/(1-\rho)$ 이다. $\rho\to 0$ 이면 $\Phi_n/\rho$ 는 $R_0=0$ 에서 시작하는 다음 통계량으로 간다.

$$
R_n=(1+R_{n-1})L(X_n)
$$

풀어 쓰면 $R_n$ 은 시작점 $k=1,\dots,n$ 마다 $L(X_k)$ 부터 $L(X_n)$ 까지 곱한 값을 모두 더한 값이다. 이것을 **Shiryaev–Roberts 통계량(Shiryaev–Roberts statistic)** 이라 한다. 직관 절의 관측에서 $R_n$ 은 차례로 0.82, 0.50, 1.00, 4.93, 8.84, 32.67 이다.

누적합 통계량은 시작점 $k$ 마다의 곱 가운데 가장 큰 것의 로그이고, Shiryaev–Roberts 통계량은 그 곱을 모두 더한 것이다. 변화 시각에 사전분포를 두면 최댓값 대신 합이 나온다. 변화가 일어나지 않을 때 $R_n-n$ 은 [martingale](martingales.md)이고, 이로부터 문턱 $B$ 에 대한 거짓 경보 평균 간격이 $B$ 이상이다[^2].

## 연속시간판

관측이 $dZ_t=\mu\mathbf 1_{\lbrace t\ge\nu\rbrace}\thinspace dt+dW_t$ 이고 $\nu$ 가 지수분포를 따르면, 사후확률 $\pi_t$ 는 상태가 둘인 [Wonham 필터](wonham-filter.md)의 방정식을 만족하고 최적 규칙은 역시 $\pi_t$ 의 문턱 규칙이다. 이때 문턱 $A^\ast$ 는 값함수의 자유 경계 문제(free boundary problem)에서 나오는 방정식의 해로 정해진다[^1].

# 활용

- 생산 공정과 기계 상태 감시. 부품 수명 자료로 고장률 $\rho$ 를 정할 수 있으면 사후확률 문턱 규칙을 쓰고, 문턱은 거짓 정지의 비용과 불량품 하나의 비용 $c$ 의 비로 정한다.
- 감염병 감시. 일별 환자 수의 분포가 유행 시작에서 바뀐다고 두고, 계절별 유행 시작 빈도를 사전분포로 써서 유행 시작을 알린다.
- 사전분포가 없는 문제에서도 Shiryaev–Roberts 통계량을 쓴다. 거짓 경보 평균 간격을 고정하고 변화 시각을 가장 나쁘게 골랐을 때의 평균 지연을 기준으로 하면, 시작값을 무작위로 고른 Shiryaev–Roberts 통계량의 문턱 규칙이 점근적으로 최적이다[^2].

[^1]: A. N. Shiryaev, "On optimum methods in quickest detection problems", *Theory of Probability and Its Applications* 8 (1963), 22–46.
[^2]: Moshe Pollak, "Optimal detection of a change in distribution", *Annals of Statistics* 13 (1985), 206–227.

# 연관 문서

## 선수지식

- [누적합 검정](cusum.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
