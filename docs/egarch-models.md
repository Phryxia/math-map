# EGARCH 모형

# 개요

**EGARCH 모형(exponential GARCH model)** 은 오늘 수익률의 로그 분산을 어제의 로그 분산과 어제 충격의 크기와 부호로 정하는 시계열 모형이다. 주가는 크게 떨어진 다음 날이 크게 오른 다음 날보다 더 크게 흔들리는 경향이 있는데, 어제 수익률의 제곱만 보는 [GARCH 모형](garch-models.md)(generalized autoregressive conditional heteroskedasticity)은 $+2$ 와 $-2$ 를 같은 충격으로 취급한다. EGARCH 모형은 충격의 부호에 따라 다른 기울기를 주어 이 비대칭을 적고, 분산의 로그를 움직이므로 모수에 양수 조건을 걸 필요가 없다.

# 직관

어제의 표준화 충격 $\varepsilon_{t-1}=y_{t-1}/\sigma_{t-1}$ 가 $+2$ 인 날과 $-2$ 인 날을 비교한다. GARCH 모형에서는 둘 다 $y_{t-1}^2$ 이 같아 오늘 분산이 같다.

EGARCH 모형은 로그 분산에 충격의 크기 항 $0.1(\vert\varepsilon\vert-0.798)$ 과 부호 항 $-0.05\thinspace\varepsilon$ 을 더한다. $0.798$ 은 표준정규분포에서 $\vert\varepsilon\vert$ 의 평균 $\sqrt{2/\pi}$ 다. $\varepsilon=-2$ 이면 두 항의 합이 $0.120+0.100=0.220$ 이고, $\varepsilon=+2$ 이면 $0.120-0.100=0.020$ 이다.

로그 분산이 $0.220$ 커지면 분산은 $e^{0.220}\approx 1.25$ 배가 되고, $0.020$ 커지면 $1.02$ 배가 된다. 같은 크기의 하락이 상승보다 다음 날의 분산을 훨씬 크게 키운다.

# 정의

$y_t=\sigma_t\varepsilon_t$ 이고 $\varepsilon_t$ 가 서로 독립인 표준정규분포 열일 때, 다음 식을 따르는 모형을 EGARCH(1,1) 모형이라 한다[^1].

$$
\log\sigma_t^2=\omega+\beta\log\sigma_{t-1}^2+\alpha\bigl(\vert\varepsilon_{t-1}\vert-\mathbb E\vert\varepsilon_{t-1}\vert\bigr)+\gamma\thinspace\varepsilon_{t-1}
$$

$\alpha$ 는 충격의 크기에, $\gamma$ 는 충격의 부호에 대한 반응이다. 직관 절의 예는 $\alpha=0.1$, $\gamma=-0.05$ 다. 로그를 움직이므로 $\omega$, $\alpha$, $\beta$, $\gamma$ 의 부호와 상관없이 $\sigma_t^2\gt 0$ 이다.

# 성질

## 정상성

충격이 로그 분산에 주는 몫을 다음 함수로 둔다.

$$
g(\varepsilon)=\alpha\bigl(\vert\varepsilon\vert-\mathbb E\vert\varepsilon\vert\bigr)+\gamma\varepsilon
$$

그러면 $g(\varepsilon_t)$ 는 평균 $0$ 인 독립 동분포 열이고, $\log\sigma_t^2$ 는 이것을 잡음으로 받는 1 차 [자기회귀 모형](autoregressive-models.md)이다. 따라서 $\vert\beta\vert\lt 1$ 이면 $\log\sigma_t^2$ 와 $y_t$ 가 엄밀 정상이고, $\log\sigma_t^2$ 의 평균은 $\omega/(1-\beta)$ 다[^1]. 충격이 로그 분산에 더해지므로, GARCH 모형의 조건 $\alpha+\beta\lt 1$ 과 달리 $\alpha$ 가 조건에 들어가지 않는다.

## 뉴스 충격 곡선

다른 값을 평균에 고정하고 어제의 충격 $\varepsilon_{t-1}$ 에 대해 오늘 분산을 그린 곡선을 **뉴스 충격 곡선(news impact curve)** 이라 한다[^2]. GARCH(1,1) 모형에서는 $\varepsilon_{t-1}=0$ 을 꼭짓점으로 한 좌우 대칭 포물선이다. EGARCH 모형에서는 $\varepsilon_{t-1}\gt 0$ 쪽이 $e^{(\alpha+\gamma)\varepsilon}$, $\varepsilon_{t-1}\lt 0$ 쪽이 $e^{-(\alpha-\gamma)\varepsilon}$ 에 비례하는 지수 곡선이고, $\gamma\lt 0$ 이면 왼쪽이 가파르다.

## 가능도

$\sigma_1^2$ 를 정하면 $\sigma_t^2$ 가 점화식으로 차례로 계산되므로, GARCH 모형과 같은 정규 로그가능도를 수치적으로 최대화해 추정한다.

# 활용

- 주가지수의 비대칭. 주가지수 수익률에 맞추면 $\gamma$ 가 음수로 나오고, 하락 다음 날의 분산이 더 커지는 경향을 레버리지 효과(leverage effect)라 부른다[^1].
- 다른 비대칭 모형과 비교. GARCH 모형의 분산 식에 $\varepsilon_{t-1}\lt 0$ 일 때만 켜지는 항을 더한 GJR 모형(Glosten–Jagannathan–Runkle model)도 같은 비대칭을 적는다. 뉴스 충격 곡선으로 두 모형이 자료를 어떻게 다르게 맞추는지 본다[^2].
- 위험 측정. 내일의 조건부 분산으로 [기대 결손](expected-shortfall.md) 같은 위험 측도를 날마다 계산한다.

[^1]: Daniel B. Nelson, "Conditional heteroskedasticity in asset returns: a new approach", *Econometrica* 59 (1991), 347–370.
[^2]: Robert F. Engle and Victor K. Ng, "Measuring and testing the impact of news on volatility", *Journal of Finance* 48 (1993), 1749–1778.

# 연관 문서

## 선수지식

- [GARCH 모형](garch-models.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
