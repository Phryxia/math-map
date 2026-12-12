# 로지스틱 분포

# 개요

**로지스틱 분포(logistic distribution)** 는 분포함수가 S 자 곡선 $1/(1+e^{-x})$ 인 연속 분포다. 두 선수의 실력 차가 $d$ 일 때 앞선 선수가 이길 확률을 $1/(1+e^{-d})$ 로 두는 승률 모형이 있는데, 그날의 경기력이 실력에 무작위 요동을 더한 값이라면 이 승률이 나오려면 요동이 어떤 분포여야 하는지 묻게 된다. 로지스틱 분포는 두 선수의 요동의 차가 따라야 할 분포이고, 이 분포로 승률, 발병 확률, 생존 확률 같은 S 자 곡선을 확률변수의 문턱 넘기로 설명한다.

# 직관

선수 A 와 B 의 실력을 $\theta_A$, $\theta_B$ 라 하고, 한 경기의 경기력을 각각 $\theta_A+\varepsilon_A$, $\theta_B+\varepsilon_B$ 로 둔다. 요동 $\varepsilon_A$, $\varepsilon_B$ 는 서로 독립이고 같은 분포를 따른다. A 는 경기력이 높으면 이기므로, 실력 차를 $d=\theta_A-\theta_B$ 로 쓰면 A 가 이길 확률은 다음이다.

$$
P(\text{A 승})=P(\varepsilon_B-\varepsilon_A\lt d)
$$

이 확률은 요동의 차 $\varepsilon_B-\varepsilon_A$ 의 분포함수를 $d$ 에서 계산한 값이다. 승률이 $1/(1+e^{-d})$ 이려면 요동의 차의 분포함수가 이 곡선이어야 한다. 실력이 같으면 승률이 $0.5$ 이고, $d=1$ 이면 $0.73$, $d=2$ 이면 $0.88$, $d=-1$ 이면 $0.27$ 이다.

# 정의

$\mu\in\mathbb R$, $s\gt 0$ 에 대해 분포함수가 다음인 확률변수 $X$ 는 위치 $\mu$, 척도 $s$ 인 **로지스틱 분포** 를 따른다고 한다.

$$
F(x)=\frac{1}{1+e^{-(x-\mu)/s}}
$$

$\mu=0$, $s=1$ 이면 **표준 로지스틱 분포(standard logistic distribution)** 라 한다. 직관 절의 요동의 차가 표준 로지스틱 분포를 따르면 A 의 승률이 $F(d)$ 다.

미분하면 [확률밀도](probability-density.md)는 다음이다.

$$
f(x)=\frac{e^{-(x-\mu)/s}}{s\bigl(1+e^{-(x-\mu)/s}\bigr)^2}
$$

$f$ 는 $\mu$ 에 대해 대칭인 종 모양이다. 표준 로지스틱 분포에서 $f(0)=1/4$ 이다.

# 성질

## 로그 오즈

표준 로지스틱 분포에서 $f=F(1-F)$ 이고, $F$ 의 역함수는 다음이다.

$$
F^{-1}(p)=\log\frac{p}{1-p}
$$

이 함수를 로짓(logit)이라 하고, $p/(1-p)$ 를 오즈(odds)라 한다. 승률 $p=F(d)$ 의 로그 오즈가 실력 차 $d$ 와 같다. $F'=F(1-F)$ 는 개체 수가 포화값에 다가가는 로지스틱 방정식(logistic equation)과 같은 미분방정식이고, 분포의 이름이 여기서 나왔다.

## 평균과 분산

$X$ 가 표준 로지스틱 분포를 따르면 $\vert t\vert\lt 1$ 에서 [적률생성함수](moment-generating-function.md)는 다음이다.

$$
\mathbb E\lbrack e^{tX}\rbrack=\Gamma(1-t)\thinspace\Gamma(1+t)=\frac{\pi t}{\sin\pi t}
$$

$u=F(X)$ 로 바꾸면 $u$ 는 균등분포를 따르고 $e^{tX}=u^t(1-u)^{-t}$ 이므로, 기댓값은 베타 적분 $B(1+t,1-t)$ 이다. 오른쪽을 $t$ 에 대해 전개하면 $1+\pi^2t^2/6+\cdots$ 이므로 평균은 $0$, 분산은 $\pi^2/3$ 이다. 위치 $\mu$, 척도 $s$ 이면 평균 $\mu$, 분산 $s^2\pi^2/3$ 이다.

## 정규분포와의 비교

$x\to\infty$ 에서 $1-F(x)\sim e^{-x}$ 이므로 꼬리가 [정규분포](normal-distribution.md)의 $e^{-x^2/2}$ 보다 두껍다. 가운데 부분은 정규분포와 가깝다. 표준정규분포함수를 $\Phi$ 라 하면 $\vert F(x)-\Phi(x/1.702)\vert$ 의 최댓값은 $0.01$ 보다 작다.[^1] 그래서 로지스틱 분포를 쓴 모형과 정규분포를 쓴 모형은 계수의 비율이 약 $1.7$ 인 것 말고는 비슷한 값을 준다.

## Gumbel 분포의 차

$G_1$, $G_2$ 가 서로 독립이고 분포함수가 $\exp(-e^{-x})$ 인 Gumbel 분포를 따르면 $G_1-G_2$ 는 표준 로지스틱 분포를 따른다.

$G_2$ 의 밀도는 $e^{-g}\exp(-e^{-g})$ 이므로 다음이 성립한다.

$$
P(G_1-G_2\le x)=\int_{-\infty}^{\infty}\exp(-e^{-x-g})\thinspace e^{-g}\exp(-e^{-g})\thinspace dg
$$

$u=e^{-g}$ 로 바꾸면 $\int_0^\infty\exp\bigl(-u(1+e^{-x})\bigr)du=1/(1+e^{-x})$ 이다. Gumbel 분포는 [극값 분포](extreme-value-distributions.md)의 한 꼴이다. 직관 절의 요동 $\varepsilon_A$, $\varepsilon_B$ 를 Gumbel 분포로 두면 요동의 차가 표준 로지스틱 분포를 따르므로 승률이 로지스틱 곡선이 된다.

## 로그로지스틱 분포

$X$ 가 위치 $\mu$, 척도 $s$ 인 로지스틱 분포를 따르면 $T=e^X$ 의 생존함수는 다음이다. $\alpha=e^\mu$, $\beta=1/s$ 다.

$$
P(T\gt t)=\frac{1}{1+(t/\alpha)^\beta}\qquad(t\gt 0)
$$

이 분포를 **로그로지스틱 분포(log-logistic distribution)** 라 한다. 위험률은 다음이다.

$$
\frac{(\beta/\alpha)(t/\alpha)^{\beta-1}}{1+(t/\alpha)^\beta}
$$

$\beta\gt 1$ 이면 위험률이 올랐다가 내려가고, $\beta\le 1$ 이면 줄어든다. 꼬리는 $t^{-\beta}$ 로 줄어 [Pareto 분포](pareto-distribution.md)처럼 거듭제곱 꼬리다.

# 활용

- 승률 모형. [Bradley–Terry 모형](bradley-terry-model.md)과 Elo 평점은 두 대상의 비교 결과를 실력 차의 로지스틱 함수로 두고, [Plackett–Luce 모형](plackett-luce-model.md)은 Gumbel 요동의 최댓값으로 순위를 만든다.
- [로지스틱 회귀](logistic-regression.md). [일반화선형모형](generalized-linear-models.md)의 로지스틱 회귀는 잠재변수 $\beta^{\mathsf T}x+\varepsilon$ 이 $0$ 을 넘으면 사건이 일어난다고 두고 $\varepsilon$ 을 표준 로지스틱 분포로 둔 모형이다. 그러면 사건의 확률이 $F(\beta^{\mathsf T}x)$ 다. $\varepsilon$ 을 정규분포로 두면 프로빗 모형(probit model)이다.
- 생존 분석. [가속 수명 모형](accelerated-failure-time.md)에서 오차를 로지스틱 분포로 두면 수명이 로그로지스틱 분포를 따르고, 이때 공변량은 생존의 오즈에 일정한 배율을 곱한다.
- [문항 반응 이론](item-response-theory.md). 수험자의 능력과 문항의 난이도의 차를 로지스틱 함수에 넣어 정답 확률로 두는 [Rasch 모형](rasch-model.md)이 이 분포를 쓴다.[^1]

[^1]: G. Camilli, "Origin of the scaling constant d = 1.7 in item response theory", *Journal of Educational and Behavioral Statistics* 19 (1994), 293–295.

# 연관 문서

## 선수지식

- [확률밀도](probability-density.md)

## 더 알아보기

- [Rasch 모형](rasch-model.md)

#probability #statistics
