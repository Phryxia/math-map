# 경험 Bayes

# 개요

**경험 Bayes(empirical Bayes)** 는 같은 꼴의 모르는 양을 여럿 추정할 때 사전분포를 관측 전체에서 배워서 쓰는 방법이다. 보험회사가 운전자 $9461$ 명의 지난해 사고 건수를 알고 있고, 사고를 두 번 낸 운전자가 올해 낼 사고 건수를 예측하려 한다. 그 운전자의 기록 $2$ 를 그대로 쓰면 지난해 운이 나빴던 몫까지 예측에 들어간다. 경험 Bayes 는 다른 운전자들의 기록으로 운전자들의 사고율이 어떻게 퍼져 있는지를 추정하고, 그것을 사전분포로 삼아 [Bayes 추론](bayesian-inference.md)의 사후평균을 계산한다.

# 직관

운전자 $9461$ 명의 지난해 사고 건수는 다음 표처럼 나뉜다[^2].

| 사고 건수 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 운전자 수 | 7840 | 1317 | 239 | 42 | 14 | 4 | 4 | 1 |

사고 건수가 $x$ 인 운전자 수를 $N_x$ 로 쓴다.

운전자마다 사고율 $\theta$ 가 있고, 사고 건수는 평균 $\theta$ 인 [Poisson 분포](poisson-distribution.md)를 따른다고 둔다. 사고율이 운전자들 사이에 어떻게 퍼져 있는지를 밀도 $g$ 로 알면, 지난해 $x$ 번 사고를 낸 운전자의 올해 기대 사고 건수는 다음 사후평균이다.

$$
\mathbb E\lbrack\theta\mid x\rbrack=\frac{\int\theta\cdot e^{-\theta}\theta^x/x!\cdot g(\theta)\thinspace d\theta}{\int e^{-\theta}\theta^x/x!\cdot g(\theta)\thinspace d\theta}
$$

$g$ 를 모르므로 이대로는 계산할 수 없다. 그런데 분모는 운전자 한 명을 무작위로 골랐을 때 사고 건수가 $x$ 일 확률 $f(x)$ 이고, 분자의 피적분함수에는 다음 등식이 성립한다.

$$
\theta\cdot\frac{\theta^x}{x!}=(x+1)\cdot\frac{\theta^{x+1}}{(x+1)!}
$$

그래서 분자는 $(x+1)f(x+1)$ 이고 사후평균은 $(x+1)f(x+1)/f(x)$ 다. $f(x)$ 는 표에서 $N_x/9461$ 로 추정할 수 있다.

두 번 사고를 낸 운전자의 추정은 $3\cdot 42/239\approx 0.53$ 이다. 같은 계산으로 사고 $0$, $1$, $3$, $4$ 번에서 각각 $0.17$, $0.36$, $1.33$, $1.43$ 이 나온다. 지난해 기록보다 모두 작고, 기록이 클수록 더 많이 줄어든다. $g$ 를 한 번도 정하지 않았고 다른 운전자들의 기록만 썼다.

# 정의

## 경험 Bayes 추정량

모르는 양 $\theta_1,\dots,\theta_N$ 이 서로 독립으로 사전분포 $g$ 를 따르고, $\theta_i$ 가 주어지면 관측 $X_i$ 가 분포 $p(x\mid\theta_i)$ 를 따른다고 둔다. $X_i$ 의 주변분포는 다음 식이다.

$$
f(x)=\int p(x\mid\theta)\thinspace g(\theta)\thinspace d\theta
$$

$g$ 를 알 때의 사후평균 $\mathbb E\lbrack\theta_i\mid X_i\rbrack$ 에서 $g$ 나 $f$ 를 $X_1,\dots,X_N$ 으로 추정한 것으로 바꾼 추정량을 **경험 Bayes 추정량(empirical Bayes estimator)** 이라 한다. 직관 절은 $p(x\mid\theta)=e^{-\theta}\theta^x/x!$ 이고 $f$ 를 관측 비율 $N_x/N$ 으로 바꾼 경우다.

## 모수적 경험 Bayes

사전분포를 모수 $\eta$ 가 있는 족 $g_\eta$ 로 두고 $\eta$ 를 주변분포 $f_\eta$ 에서 추정하는 것을 **모수적 경험 Bayes(parametric empirical Bayes)** 라 한다. $\eta$ 를 초모수(hyperparameter)라 한다.

$X_i\mid\theta_i\sim N(\theta_i,1)$ 이고 $g=N(0,\tau^2)$ 이면 사후평균은 $\bigl(1-1/(1+\tau^2)\bigr)X_i$ 이고, 주변분포는 $X_i\sim N(0,1+\tau^2)$ 이다. 모르는 $1/(1+\tau^2)$ 를 주변분포에서 $N-2$ 를 $X_j$ 의 제곱합으로 나눈 값으로 추정하면 [James–Stein 추정량](james-stein-estimator.md)이 나온다.

# 성질

## Robbins 공식

$X\mid\theta$ 가 평균 $\theta$ 인 Poisson 분포를 따르면 어떤 사전분포 $g$ 에서도 다음 등식이 성립한다.

$$
\mathbb E\lbrack\theta\mid X=x\rbrack=(x+1)\frac{f(x+1)}{f(x)}
$$

이것을 **Robbins 공식(Robbins' formula)** 이라 한다[^1]. 증명은 직관 절의 계산이다. $f$ 를 관측 비율로 바꾼 추정량은 $g$ 를 가정하지 않으므로 비모수 경험 Bayes 추정량이다.

관측이 적은 $x$ 에서는 이 추정이 흔들린다. 직관 절의 표에서 $x=5$ 이면 $6\cdot 4/4=6$ 이고 $x=6$ 이면 $7\cdot 1/4=1.75$ 라서, 사고를 더 낸 운전자의 추정이 오히려 작다. 이때는 $g$ 를 감마분포 같은 족으로 두는 모수적 경험 Bayes 로 바꾸어 추정을 매끄럽게 한다.

## Tweedie 공식

$X\mid\theta\sim N(\theta,\sigma^2)$ 이면 어떤 사전분포 $g$ 에서도 다음 등식이 성립한다.

$$
\mathbb E\lbrack\theta\mid X=x\rbrack=x+\sigma^2\frac{f'(x)}{f(x)}
$$

이것을 **Tweedie 공식(Tweedie's formula)** 이라 한다[^3]. $\varphi_\sigma$ 를 $N(0,\sigma^2)$ 의 밀도라 하면 $f(x)=\int\varphi_\sigma(x-\theta)g(\theta)\thinspace d\theta$ 이고, $\varphi_\sigma'(u)=-(u/\sigma^2)\varphi_\sigma(u)$ 이므로 미분하면 다음 등식이 나온다.

$$
f'(x)=\int\frac{\theta-x}{\sigma^2}\thinspace\varphi_\sigma(x-\theta)g(\theta)\thinspace d\theta
$$

양변을 $f(x)$ 로 나누면 오른쪽은 $(\mathbb E\lbrack\theta\mid x\rbrack-x)/\sigma^2$ 다. 사후평균에 필요한 것은 주변밀도 $f$ 의 로그의 기울기뿐이므로, 관측 $X_1,\dots,X_N$ 으로 $f$ 를 추정해 넣는다.

$g=N(0,\tau^2)$, $\sigma=1$ 이면 $f$ 는 $N(0,1+\tau^2)$ 의 밀도이고 $f'(x)/f(x)=-x/(1+\tau^2)$ 이다. 이때 Tweedie 공식은 모수적 경험 Bayes 절의 사후평균 $\bigl(1-1/(1+\tau^2)\bigr)x$ 와 같다.

## 선택 편향의 보정

관측 $X_1,\dots,X_N$ 가운데 가장 큰 것을 골라 그 $\theta_i$ 를 추정한다. 값이 커서 고른 관측은 오차가 양수인 경우가 많으므로, $X_i$ 를 그대로 쓰는 추정은 위로 치우친다.

사후평균 $\mathbb E\lbrack\theta_i\mid X_i=x\rbrack$ 는 $x$ 의 값으로만 정해지고 어느 $i$ 를 골랐는지와 무관하다. 그래서 Tweedie 공식의 추정은 고른 뒤에 써도 치우침을 보정한다[^3].

## 점근 최적성

$f$ 의 추정이 $N\to\infty$ 에서 일치하면, 비모수 경험 Bayes 추정량의 위험은 $g$ 를 알 때의 Bayes 위험으로 수렴한다[^1]. Robbins 는 이것을 Poisson 의 경우에 보였고, 이 성질을 근거로 이 방법을 제안했다.

# 활용

- 여러 평균의 동시 추정. [James–Stein 추정량](james-stein-estimator.md)과 그것을 전체 평균 쪽으로 줄이는 판본은 정규 사전분포를 둔 모수적 경험 Bayes 이고, 야구 타율과 지역별 발생률의 추정에 쓴다.
- 다중검정. 수천 개의 검정 통계량에서 귀무가설이 참인 비율과 주변밀도를 추정하고, 통계량 $z$ 에서 귀무가설이 참일 사후확률을 계산한다. 이 값을 국소 거짓 발견률(local false discovery rate)이라 하고, [거짓 발견률](false-discovery-rate.md)을 통계량 값마다 나눈 것이다.
- 보험료 산정. 계약자의 과거 청구 기록과 전체 계약자의 기록을 가중평균해 보험료를 정하는 신뢰도 이론(credibility theory)은 사후평균을 $x$ 의 일차식으로 제한한 경험 Bayes 다.
- 유전체 연구에서 유전자마다 효과 크기를 추정할 때, 가장 큰 효과를 보인 유전자의 크기를 선택 편향 절의 방법으로 줄여 보고한다.

[^1]: H. Robbins, "An empirical Bayes approach to statistics", *Proceedings of the Third Berkeley Symposium on Mathematical Statistics and Probability* 1 (1956), 157–163.
[^2]: B. Efron, T. Hastie, *Computer Age Statistical Inference*, Cambridge University Press (2016), §6.1. 자동차 보험 사고 건수 자료와 Robbins 공식.
[^3]: B. Efron, "Tweedie's formula and selection bias", *Journal of the American Statistical Association* 106 (2011), 1602–1614.

# 연관 문서

## 선수지식

- [Bayes 추론](bayesian-inference.md)
- [James–Stein 추정량](james-stein-estimator.md)

## 더 알아보기

- [선형 혼합모형](linear-mixed-models.md)

#statistics #probability
