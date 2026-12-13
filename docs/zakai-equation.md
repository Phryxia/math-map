# Zakai 방정식

# 개요

**Zakai 방정식(Zakai equation)** 은 잡음 섞인 연속 관측으로 보이지 않는 상태의 분포를 시간에 따라 고쳐 나가는 방정식이다. 무작위로 떠도는 물체를 센서가 위치 $x$ 대신 $x^2$ 로 읽으면, $x$ 와 $-x$ 가 같은 측정을 내서 물체가 있을 만한 곳이 두 군데로 갈린다. 평균과 분산만 따라가는 [Kalman–Bucy 필터](kalman-bucy-filter.md)는 이 두 봉우리를 적지 못한다. Zakai 방정식은 확률밀도 전체를 미지수로 두고, 측정이 들어올 때마다 그 밀도에 측정의 가능도를 곱하는 선형 방정식으로 이 분포를 계산한다.

# 직관

물체의 위치 $x$ 가 [Brown 운동](brownian-motion.md)으로 떠돈다. 센서는 짧은 시간 $\Delta$ 마다 측정 증가분 $\Delta z$ 를 보내고, $\Delta z$ 는 $x^2\Delta$ 에 분산 $\Delta$ 인 Gauss 잡음을 더한 값이다. 처음 위치는 $1$ 이거나 $-1$ 이고 확률은 반씩이다.

[확장 Kalman 필터](extended-kalman-filter.md)는 측정 함수 $x^2$ 를 추정값 $\hat x$ 에서 직선으로 근사하고 그 기울기 $2\hat x$ 로 이득을 정한다. 처음 추정값은 평균 $\hat x=0$ 이므로 기울기가 $0$ 이고, 측정이 아무리 들어와도 추정값이 움직이지 않는다. 실제 물체는 $0$ 근처가 아니라 $1$ 이나 $-1$ 근처에 있다.

평균과 분산 두 수로 분포를 적어서 막혔으니, 밀도 $p(t,x)$ 전체를 따라간다. 간격 $\Delta$ 마다 두 단계를 거친다. 예측 단계에서는 $p$ 를 [Fokker–Planck 방정식](fokker-planck.md)으로 시간 $\Delta$ 만큼 흘린다. 갱신 단계에서는 [Bayes 정리](bayes.md)대로 측정의 가능도(likelihood)를 곱하고 전체 적분이 $1$ 이 되게 나눈다.

위치가 $x$ 일 때 $\Delta z$ 는 평균 $x^2\Delta$, 분산 $\Delta$ 인 Gauss 분포를 따르므로, 그 밀도의 지수는 다음과 같이 펼쳐진다.

$$
-\frac{(\Delta z-x^2\Delta)^2}{2\Delta}=-\frac{(\Delta z)^2}{2\Delta}+x^2\Delta z-\frac12x^4\Delta
$$

첫 항은 $x$ 와 무관하므로 정규화할 때 지워진다. 남은 두 항의 지수를 $y=x^2\Delta z-\tfrac12x^4\Delta$ 로 놓고 $e^y$ 를 2 차까지 펼친다. $y^2$ 에서 크기가 $\Delta$ 인 몫은 $x^4(\Delta z)^2$ 뿐이고, $(\Delta z)^2$ 을 $\Delta$ 로 바꾼다.

$$
\begin{aligned}
e^y&\approx 1+y+\frac12y^2\cr
&\approx 1+x^2\Delta z-\frac12x^4\Delta+\frac12x^4\Delta\cr
&=1+x^2\Delta z
\end{aligned}
$$

버린 항은 $\Delta^{3/2}$ 이하의 크기다. $(\Delta z)^2$ 을 $\Delta$ 로 바꾼 것은 [Itô 적분](ito-integral.md)에서 Brown 운동의 증분의 제곱을 시간 증분으로 바꾸는 것과 같다.

곱한 뒤 나누는 값은 $(1+x^2\Delta z)p$ 의 전체 적분이고 $p$ 에 따라 달라진다. 이 나누기를 빼고 정규화하지 않은 밀도 $q$ 를 따라가면 갱신은 $q\leftarrow q+x^2q\thinspace\Delta z$ 이고 $q$ 에 대해 선형이다. 확률이 필요할 때만 $q$ 를 그 적분으로 나눈다. $\Delta\to0$ 으로 보내면 예측과 갱신이 합쳐져 다음이 나온다.

$$
dq=\tfrac12\partial_x^2q\thinspace dt+x^2q\thinspace dz_t
$$

처음 밀도와 방정식이 $x\mapsto -x$ 에 대해 대칭이므로 $q(t,x)=q(t,-x)$ 이고, 측정이 쌓이면 $q$ 는 원점을 사이에 둔 두 봉우리로 모인다. 조건부 평균은 언제나 $0$ 이지만 밀도는 물체가 있을 두 곳을 보인다.

# 정의

## 필터링 문제

상태 $X_t\in\mathbb R^d$ 와 누적 관측 $Z_t\in\mathbb R^m$ 이 다음 [확률미분방정식](stochastic-differential-equations.md)을 따른다.

$$
\begin{aligned}
dX_t&=a(X_t)\thinspace dt+b(X_t)\thinspace dB_t\cr
dZ_t&=h(X_t)\thinspace dt+dW_t
\end{aligned}
$$

$B$ 와 $W$ 는 서로 독립인 Brown 운동이고 $X_0$ 과도 독립이다. $\mathcal Z_t$ 를 $\lbrace Z_s:s\le t\rbrace$ 가 생성하는 $\sigma$-대수라 하고, 함수 $f$ 마다 다음을 둔다.

$$
\pi_t(f)=\mathbb E\lbrack f(X_t)\mid\mathcal Z_t\rbrack
$$

$\pi_t$ 를 **필터(filter)** 라 한다. 시각 $t$ 까지의 관측을 조건으로 한 $X_t$ 의 분포이고, [조건부 기댓값](conditional-expectation.md)으로 정의된다. 직관 절의 예는 $d=m=1$, $a=0$, $b=1$, $h(x)=x^2$, $X_0=\pm1$ 이다.

## Kallianpur–Striebel 공식

[Girsanov 정리](girsanov.md)로 다음 우도비를 쓰는 측도 $\tilde P$ 를 잡는다.

$$
\begin{aligned}
\Lambda_t&=\exp\Bigl(\int_0^th(X_s)\cdot dZ_s-\frac12\int_0^t\lvert h(X_s)\rvert^2ds\Bigr)\cr
\frac{dP}{d\tilde P}\Big\vert_{\mathcal F_t}&=\Lambda_t
\end{aligned}
$$

$\tilde P$ 를 **참조측도(reference measure)** 라 한다. $\tilde P$ 아래에서 $Z$ 는 $X$ 와 독립인 Brown 운동이고 $X$ 의 분포는 $P$ 아래와 같다. 직관 절에서는 간격마다 가능도 $e^y$ 를 곱했다. $h=x^2$ 이면 $y=h\Delta z-\tfrac12h^2\Delta$ 이고, $\Lambda_t$ 는 이것을 모든 간격에 걸쳐 곱한 것의 연속시간판이다.

**Kallianpur–Striebel 공식(Kallianpur–Striebel formula)** 은 필터를 참조측도 아래의 기댓값으로 적는다[^2].

$$
\begin{aligned}
\sigma_t(f)&=\tilde{\mathbb E}\lbrack f(X_t)\Lambda_t\mid\mathcal Z_t\rbrack\cr
\pi_t(f)&=\frac{\sigma_t(f)}{\sigma_t(1)}
\end{aligned}
$$

$\sigma_t$ 를 **정규화하지 않은 필터(unnormalized filter)** 라 한다. 직관 절의 $q$ 가 $\sigma_t$ 의 밀도다.

## Zakai 방정식

$L$ 을 Fokker–Planck 방정식 문서의 생성원이라 하자. 정규화하지 않은 필터는 다음을 만족한다[^1].

$$
d\sigma_t(f)=\sigma_t(Lf)\thinspace dt+\sigma_t(hf)\cdot dZ_t
$$

이 식을 **Zakai 방정식** 이라 한다. $\sigma_t$ 가 밀도 $q(t,x)$ 를 가지면 $L$ 의 수반작용소 $L^\ast$ 로 다음과 같이 적힌다.

$$
dq=L^\ast q\thinspace dt+q\thinspace h\cdot dZ_t
$$

$dt$ 항은 Fokker–Planck 방정식이고 $dZ_t$ 항이 측정에 의한 갱신이다. 미지수가 $x$ 의 함수이고 확률적 증분 $dZ_t$ 가 들어 있으므로 확률편미분방정식(stochastic partial differential equation)이다. 직관 절의 예에서 $L^\ast q=\tfrac12\partial_x^2q$ 이고 $h\cdot dZ_t=x^2dz_t$ 다.

## Kushner–Stratonovich 방정식

$\pi_t=\sigma_t/\sigma_t(1)$ 에 Itô 공식을 쓰면 필터 자신의 방정식이 나온다.

$$
\begin{aligned}
d\pi_t(f)&=\pi_t(Lf)\thinspace dt\cr
&\quad+\bigl(\pi_t(hf)-\pi_t(h)\pi_t(f)\bigr)\cdot\bigl(dZ_t-\pi_t(h)\thinspace dt\bigr)
\end{aligned}
$$

이 식을 **Kushner–Stratonovich 방정식(Kushner–Stratonovich equation)** 이라 한다. 둘째 항에 $\pi_t$ 의 곱이 있어 $\pi_t$ 에 대해 비선형이다. 직관 절에서 나누기를 넣은 갱신이 이 식이다.

둘째 항의 괄호 $dZ_t-\pi_t(h)\thinspace dt$ 를 쌓은 다음 과정을 **혁신 과정(innovation process)** 이라 한다. 측정에서 예측된 몫을 뺀 나머지다.

$$
I_t=Z_t-\int_0^t\pi_s(h)\thinspace ds
$$

# 성질

## 혁신 과정의 분포

정리. $I_t$ 는 여과 $(\mathcal Z_t)$ 에 대한 Brown 운동이다[^2].

증명의 요지. $Z_t-Z_s$ 에서 $\int_s^t\pi_r(h)\thinspace dr$ 를 빼면 $\mathcal Z_s$ 를 조건으로 한 기댓값이 $0$ 이므로 $I$ 는 $\mathcal Z$-martingale 이다. 이차변동은 $W$ 의 것과 같은 $t$ 이므로 Lévy 특성화(Lévy characterization)로 Brown 운동이다.

## 선형 Gauss 모형

정리. $a(x)=Ax$, $b=I$, $h(x)=Hx$ 이고 $X_0$ 이 Gauss 분포이면 $\pi_t$ 는 Gauss 분포이고, 그 평균과 공분산은 Kalman–Bucy 필터의 $\hat x_t$ 와 $P_t$ 다.

증명의 요지. Kushner–Stratonovich 방정식에 $f(x)=x$ 를 넣는다. $\pi_t$ 가 Gauss 분포이면 $\pi_t(hf)-\pi_t(h)\pi_t(f)$ 는 공분산에 $H^{\mathsf T}$ 를 곱한 $P_tH^{\mathsf T}$ 이므로 다음이 나온다.

$$
d\hat x_t=A\hat x_t\thinspace dt+P_tH^{\mathsf T}\bigl(dZ_t-H\hat x_t\thinspace dt\bigr)
$$

이것은 관측 잡음의 공분산이 $I$ 인 Kalman–Bucy 필터의 식이다. $f(x)=xx^{\mathsf T}$ 를 넣으면 $P_t$ 의 Riccati 미분방정식이 나오고, Gauss 꼴이 유지된다는 것은 Zakai 방정식에 Gauss 밀도를 넣어 확인한다.

## Beneš 필터

선형 Gauss 모형이 아니어도 필터가 유한 개의 수로 적히는 경우가 있다. $d=m=1$, $b=1$, $h(x)=x$ 이고 표류 $a$ 가 다음을 만족한다고 하자.

$$
a'(x)+a(x)^2=\alpha x^2+\beta x+\gamma
$$

$F'=a$ 인 $F$ 를 잡으면 $q(t,x)$ 는 $e^{F(x)}$ 와 Gauss 밀도의 곱이고, 그 Gauss 밀도의 평균과 분산이 유한 개의 [상미분방정식](ordinary-differential-equations.md)으로 정해진다[^3]. 이것을 **Beneš 필터(Beneš filter)** 라 한다. $a(x)=\tanh x$ 이면 $a'=1-\tanh^2x$ 이므로 좌변이 $1-\tanh^2x+\tanh^2x=1$ 이고, $\alpha=\beta=0$, $\gamma=1$ 로 조건이 성립한다.

## 경로별 형태

$m=1$ 일 때 $q(t,x)=e^{h(x)Z_t}\rho(t,x)$ 로 두면 $\rho$ 는 확률적 증분이 없는 편미분방정식을 만족한다.

$$
\partial_t\rho=e^{-h Z_t}\Bigl(L^\ast-\tfrac12h^2\Bigr)\bigl(e^{hZ_t}\rho\bigr)
$$

$q$ 의 식에 Itô 공식을 쓰면 $e^{hZ_t}$ 의 증분이 $dZ_t$ 항을 지우고 $\tfrac12h^2$ 항을 남긴다. 계수는 관측 경로 $Z_t$ 의 값에만 의존하므로, 필터는 관측 경로에 대해 연속이고 관측 경로마다 하나의 결정론적 방정식을 풀어 얻는다[^2]. 이 꼴을 강건 필터(robust filter)라 한다.

# 활용

- [입자 필터](particle-filter.md). Kallianpur–Striebel 공식의 분자를 $X$ 의 경로 표본 $N$ 개와 그 무게 $\Lambda_t$ 로 근사하고 분모로 나눈다. 무게가 몇 표본에 몰리면 다시 뽑는다. 이산 측정의 입자 필터는 이 근사를 측정 시각마다 한 것이다.
- 분할 방법(splitting-up method). 격자 위의 $q$ 를 간격마다 Fokker–Planck 방정식으로 흘리고, 격자점마다 Kallianpur–Striebel 공식 절의 간격 가능도 $e^y$ 를 곱한다. 직관 절의 두 단계를 그대로 수치 계산으로 옮긴 것이고 상태 차원이 낮을 때 쓴다.
- 방위각만 재는 표적 추적(bearings-only tracking). 관측이 상대 위치의 각도라 $h$ 가 비선형이고 조건부 분포가 길쭉한 초승달 꼴이 된다. 확장 Kalman 필터가 발산하는 이 경우에 Zakai 방정식의 수치해나 입자 필터로 분포를 계산한다.
- [은닉 Markov 모형](hidden-markov-model.md)의 전진 알고리즘은 상태가 유한집합이고 시간이 이산인 경우에 같은 계산을 한다. 정규화하지 않은 전진 확률에 전이행렬을 곱하고 관측 확률을 곱하는 것이 예측과 갱신이다.

[^1]: M. Zakai, "On the optimal filtering of diffusion processes", *Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete* 11 (1969), 230–243.
[^2]: Alan Bain, Dan Crisan, *Fundamentals of Stochastic Filtering*, Springer, 2009, 2–3 장(Kallianpur–Striebel 공식, Zakai 방정식과 Kushner–Stratonovich 방정식, 혁신 과정, 강건 표현).
[^3]: V. E. Beneš, "Exact finite-dimensional filters for certain diffusions with nonlinear drift", *Stochastics* 5 (1981), 65–92.

# 연관 문서

## 선수지식

- [Fokker–Planck 방정식](fokker-planck.md)
- [Girsanov 정리](girsanov.md)
- [Kalman–Bucy 필터](kalman-bucy-filter.md)

## 더 알아보기

- [Wonham 필터](wonham-filter.md)

#probability #statistics #signal_processing #analysis
