# 취약성 모형

# 개요

**취약성 모형(frailty model)** 은 측정하지 않은 개인차가 사망 위험에 곱해진다고 두는 생존 분석 모형이다. 환자 가운데 절반은 한 달에 10% 의 비율로, 나머지 절반은 30% 의 비율로 사망하고 각자의 비율은 평생 변하지 않는다. 집단 전체의 사망 비율은 처음에 20% 이고, 약한 사람들이 먼저 사망하면서 계속 떨어진다.

그래서 집단만 보면 위험이 시간에 따라 줄어드는 것처럼 보인다. 취약성 모형은 개인의 위험을 보이지 않는 배율 $Z$ 와 기준 위험의 곱으로 두고, 집단에서 보이는 위험이 $Z$ 의 분포로 어떻게 바뀌는지 계산한다.

# 직관

개요의 집단에서 시각 $t$ 개월까지 살아 있는 비율은 다음 함수다.

$$
S(t)=\frac12e^{-0.1t}+\frac12e^{-0.3t}
$$

집단의 사망 비율은 $-S'(t)/S(t)$ 이다. $t=0$ 에서 $0.2$, $t=10$ 에서 약 $0.124$, $t=20$ 에서 약 $0.104$ 이고, $t\to\infty$ 에서 $0.1$ 로 간다.

어느 개인의 위험도 변하지 않았고, 바뀐 것은 살아남은 사람의 구성이다. $t=10$ 까지 살아남은 사람 가운데 비율 $0.3$ 인 사람의 몫은 $e^{-3}/(e^{-1}+e^{-3})\approx 0.12$ 로, 처음의 $0.5$ 에서 줄었다. 집단의 사망 비율은 살아남은 사람들의 개인 비율의 평균 $0.1\cdot 0.88+0.3\cdot 0.12\approx 0.124$ 다.

# 정의

## 모형

대상의 위험률이 다음 식을 따른다고 두는 것이 취약성 모형이다[^1].

$$
\alpha(t\mid Z,x)=Z\thinspace\alpha_0(t)\thinspace e^{\beta^{\mathsf T}x}
$$

$Z\ge 0$ 는 관찰하지 않는 확률변수이고 공변량 $x$ 와 독립이며 $\mathbb E\lbrack Z\rbrack=1$ 이다. $Z$ 를 **취약성(frailty)** 이라 한다. $Z$ 가 주어지면 [Cox 비례위험 모형](cox-proportional-hazards.md)이다. 개요의 집단은 $x$ 가 없고 $\alpha_0=0.2$ 이며 $Z$ 가 $0.5$ 와 $1.5$ 를 각각 확률 $1/2$ 로 갖는 경우다.

## 집단의 생존함수

$A_0(t)=\int_0^t\alpha_0(s)\thinspace ds$ 로 쓰고 $x=0$ 으로 둔다. $Z=z$ 인 사람의 생존확률은 $e^{-zA_0(t)}$ 이므로, $Z$ 에 대해 평균한 집단의 생존함수는 다음 함수다.

$$
S(t)=\mathbb E\bigl\lbrack e^{-ZA_0(t)}\bigr\rbrack=\mathcal L\bigl(A_0(t)\bigr)
$$

$\mathcal L(s)=\mathbb E\lbrack e^{-sZ}\rbrack$ 는 $Z$ 의 분포의 [Laplace 변환](laplace-transform.md)이다. 개요의 집단에서는 $\mathcal L(s)=(1/2)e^{-0.5s}+(1/2)e^{-1.5s}$ 이고 $A_0(t)=0.2t$ 를 넣으면 직관 절의 $S(t)$ 가 나온다.

# 성질

## 집단 위험률의 감소

$x=0$ 일 때 집단의 위험률 $\bar\alpha(t)=-S'(t)/S(t)$ 는 다음 등식을 만족한다.

$$
\bar\alpha(t)=\alpha_0(t)\thinspace\mathbb E\lbrack Z\mid T\gt t\rbrack
$$

$S'(t)=-\alpha_0(t)\thinspace\mathbb E\lbrack Ze^{-ZA_0(t)}\rbrack$ 이고, $e^{-ZA_0(t)}/S(t)$ 는 $Z$ 의 분포를 $T\gt t$ 로 조건화하는 가중치다. 한 번 더 미분하면 다음 부등식이 나온다.

$$
\frac{d}{dt}\mathbb E\lbrack Z\mid T\gt t\rbrack=-\alpha_0(t)\thinspace\mathrm{Var}(Z\mid T\gt t)\le 0
$$

그러므로 $Z$ 가 상수가 아니면 집단의 위험률은 개인의 기준 위험률보다 느리게 오르거나 더 빨리 내려간다. 직관 절의 계산이 이 식의 $\alpha_0=0.2$ 인 경우다.

## 감마 취약성

$Z$ 가 평균 $1$, 분산 $\theta$ 인 [감마분포](gamma-distribution.md) $\Gamma(1/\theta,1/\theta)$ 를 따르면 $\mathcal L(s)=(1+\theta s)^{-1/\theta}$ 이고 다음 두 함수가 나온다.

$$
\begin{gathered}
S(t)=\bigl(1+\theta A_0(t)\bigr)^{-1/\theta}\cr
\bar\alpha(t)=\frac{\alpha_0(t)}{1+\theta A_0(t)}
\end{gathered}
$$

$\alpha_0$ 가 상수 $\lambda$ 이면 $\bar\alpha(t)=\lambda/(1+\theta\lambda t)$ 로 줄어들고, $S(t)=(1+\theta\lambda t)^{-1/\theta}$ 는 꼬리가 거듭제곱으로 줄어드는 [Pareto 분포](pareto-distribution.md)를 평행 이동한 꼴이다. 개인마다 [지수분포](exponential-distribution.md)인 수명을 감마분포로 섞으면 두꺼운 꼬리가 생긴다.

## 위험비의 희석

감마 취약성에서 $x=1$ 인 집단과 $x=0$ 인 집단의 위험률의 비는 다음 값이다.

$$
\frac{\bar\alpha(t\mid x=1)}{\bar\alpha(t\mid x=0)}=e^\beta\thinspace\frac{1+\theta A_0(t)}{1+\theta e^\beta A_0(t)}
$$

$t=0$ 에서 개인의 위험비 $e^\beta$ 이고, $A_0(t)\to\infty$ 이면 $1$ 로 간다. 개인마다 위험비가 일정해도 취약성을 빠뜨리고 Cox 모형을 맞추면 비례위험 가정이 깨진 것처럼 보이고, 추정된 위험비는 $1$ 쪽으로 치우친다. 위험이 큰 쪽 집단에서 취약한 사람이 더 빨리 빠져나가므로, 시간이 지나면 두 집단에 남은 사람들의 취약성 분포가 달라진다.

## 공유 취약성

한 가족, 한 병원, 한 사람의 반복된 사건처럼 묶인 대상들이 같은 $Z$ 를 공유한다고 두는 모형을 **공유 취약성 모형(shared frailty model)** 이라 한다. 두 대상의 수명 $T_1,T_2$ 가 $Z$ 를 공유하고 $Z$ 가 주어지면 독립이면, 결합 생존함수는 다음 확률이다.

$$
P(T_1\gt t_1,T_2\gt t_2)=\mathcal L\bigl(A_1(t_1)+A_2(t_2)\bigr)
$$

감마 취약성에서 이 확률을 주변 생존함수 $S_1$, $S_2$ 로 쓰면 다음 함수가 나온다.

$$
P(T_1\gt t_1,T_2\gt t_2)=\bigl(S_1(t_1)^{-\theta}+S_2(t_2)^{-\theta}-1\bigr)^{-1/\theta}
$$

이 함수는 두 주변 생존함수를 Clayton [코퓰라](copulas.md)로 묶은 꼴이고, 이것을 Clayton 모형(Clayton model)이라 한다[^2]. $\theta$ 가 클수록 같은 묶음의 수명이 함께 길거나 함께 짧고, $\theta\to 0$ 이면 독립이다.

## 추정

감마 취약성에서 한 묶음의 사건 수가 $d$, 기준 누적 위험률을 더한 값이 $H$ 라 하고, 그 묶음의 관측을 $D$ 라 하자. $D$ 가 주어졌을 때 $Z$ 의 조건부분포는 $\Gamma(1/\theta+d,\thinspace 1/\theta+H)$ 이고 그 평균은 다음 값이다.

$$
\mathbb E\lbrack Z\mid D\rbrack=\frac{1/\theta+d}{1/\theta+H}
$$

[기댓값 최대화 알고리즘](em-algorithm.md)은 이 평균을 넣은 Cox 부분가능도의 최대화와 $\theta$ 의 갱신을 번갈아 한다[^3]. 사건이 예상 $H$ 보다 많은 묶음일수록 큰 $Z$ 를 받고, $\theta$ 가 작을수록 $Z$ 가 $1$ 쪽으로 당겨진다.

# 활용

- 인구 사망률. 고령에서 사망률이 증가하는 속도가 느려지는 현상을 살아남은 사람의 구성 변화로 설명하는 데 쓴다. 취약성이라는 이름이 이 연구에서 나왔다[^1].
- 쌍둥이와 가족 자료. 공유 취약성의 $\theta$ 로 가족 안의 수명이 얼마나 함께 움직이는지 잰다[^2].
- 반복 사건. 감염, 입원, 기계 고장처럼 한 대상에게 사건이 여러 번 일어나면 그 대상의 사건들이 하나의 $Z$ 를 공유한다고 두고 Cox 모형을 맞춘다[^3].
- 다기관 임상시험. 병원마다 다른 기준 위험을 병원별 취약성으로 두면, 병원 수가 많을 때 병원마다 기준 위험을 따로 두는 층화 Cox 모형보다 모수가 적다.
- [경험 Bayes](empirical-bayes.md). 추정 절의 조건부 평균은 감마 사전분포를 둔 Poisson 관측의 사후평균과 같은 꼴이고, $\theta$ 를 모든 묶음의 자료에서 추정하므로 경험 Bayes 추정이다.

[^1]: J. W. Vaupel, K. G. Manton, E. Stallard, "The impact of heterogeneity in individual frailty on the dynamics of mortality", *Demography* 16 (1979), 439–454.
[^2]: D. G. Clayton, "A model for association in bivariate life tables and its application in epidemiological studies of familial tendency in chronic disease incidence", *Biometrika* 65 (1978), 141–151.
[^3]: P. Hougaard, *Analysis of Multivariate Survival Data*, Springer (2000). 공유 취약성 모형과 감마 취약성의 추정.

# 연관 문서

## 선수지식

- [Cox 비례위험 모형](cox-proportional-hazards.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
