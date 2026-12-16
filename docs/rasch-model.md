# Rasch 모형

# 개요

**Rasch 모형(Rasch model)** 은 수험자가 문항을 맞힐 확률을 수험자의 능력과 문항의 난이도의 차로 정하는 확률 모형이다. 학생 여럿이 문항 여럿을 풀었을 때 맞힌 개수만 세면, 쉬운 문항을 많이 받은 학생과 어려운 문항을 받은 학생을 비교할 수 없고 문항이 얼마나 어려운지도 그 문항을 푼 학생들의 수준에 따라 달라진다. Rasch 모형은 정답 확률을 능력에서 난이도를 뺀 값의 [로지스틱 분포](logistic-distribution.md) 곡선으로 두고, 능력과 난이도를 같은 척도 위의 수로 함께 추정한다.

# 직관

학생 한 명이 문항 1 과 문항 2 를 풀었고 둘 가운데 정확히 하나를 맞혔다. 학생의 능력을 $\theta$, 두 문항의 난이도를 $b_1=0$, $b_2=1$ 로 두고, 문항 $i$ 를 맞힐 확률을 $F(\theta-b_i)=1/(1+e^{-(\theta-b_i)})$ 로 둔다. 맞힌 것이 문항 1 일 확률은 다음 값이다.

$$
\frac{F(\theta-b_1)\bigl(1-F(\theta-b_2)\bigr)}{F(\theta-b_1)\bigl(1-F(\theta-b_2)\bigr)+\bigl(1-F(\theta-b_1)\bigr)F(\theta-b_2)}
$$

$F(u)/(1-F(u))=e^u$ 이므로 분자와 분모를 $(1-F(\theta-b_1))(1-F(\theta-b_2))$ 로 나누면 $e^\theta$ 가 약분되어 다음 값이 나온다.

$$
\frac{e^{\theta-b_1}}{e^{\theta-b_1}+e^{\theta-b_2}}=\frac{e^{-b_1}}{e^{-b_1}+e^{-b_2}}=\frac{1}{1+e^{-1}}\approx 0.73
$$

학생의 능력이 높든 낮든, 하나만 맞혔다면 그것이 쉬운 문항일 확률은 $0.73$ 이다. 그래서 학생들의 능력을 모르는 채로, 하나만 맞힌 학생들 가운데 문항 1 을 맞힌 비율로 두 문항의 난이도 차를 추정할 수 있다.

# 정의

수험자 $p=1,\dots,P$ 와 문항 $i=1,\dots,I$ 에 대해, 응답 $X_{pi}\in\lbrace 0,1\rbrace$ 이 서로 독립이고 다음 등식을 만족한다고 두는 모형을 Rasch 모형이라 한다[^1].

$$
P(X_{pi}=1)=\frac{e^{\theta_p-b_i}}{1+e^{\theta_p-b_i}}
$$

$\theta_p$ 를 수험자 $p$ 의 **능력(ability)**, $b_i$ 를 문항 $i$ 의 **난이도(difficulty)** 라 한다. 모든 $\theta_p$ 와 $b_i$ 에 같은 상수를 더해도 확률이 같으므로, 난이도를 모두 더한 값을 $0$ 으로 두는 것처럼 기준을 하나 정한다. 직관 절은 $b_1=0$, $b_2=1$ 이고, 능력이 $\theta=1$ 인 학생은 문항 2 를 확률 $0.5$ 로 맞힌다.

# 성질

## 총점의 충분성

수험자 $p$ 의 응답 $x_{p1},\dots,x_{pI}$ 의 확률은 다음 값이다.

$$
\prod\frac{e^{x_{pi}(\theta_p-b_i)}}{1+e^{\theta_p-b_i}}=\frac{e^{\theta_pr_p}\thinspace e^{-\sum x_{pi}b_i}}{\prod(1+e^{\theta_p-b_i})}
$$

곱과 합은 문항 $i=1$ 부터 $I$ 까지 걸친다. $r_p$ 는 $x_{pi}$ 를 모두 더한 값, 곧 맞힌 개수다. $\theta_p$ 는 $r_p$ 를 거쳐서만 들어가므로, 난이도를 알 때 총점 $r_p$ 는 $\theta_p$ 의 [충분통계량](sufficient-statistics.md)이다. 같은 개수를 맞힌 수험자는 어느 문항을 맞혔는지와 상관없이 같은 능력 추정을 받는다.

## 조건부 가능도

총점 $r_p$ 가 주어지면 응답의 조건부 확률에서 $\theta_p$ 가 약분되어 다음 값이 남는다.

$$
P(x_{p1},\dots,x_{pI}\mid r_p)=\frac{e^{-\sum x_{pi}b_i}}{\gamma_{r_p}(b)}
$$

$\gamma_r(b)$ 는 맞힌 문항 집합이 크기 $r$ 인 모든 경우에 대해, 그 집합의 난이도 합 $s$ 로 $e^{-s}$ 를 계산해 더한 값이다. 수험자 전체에 대해 이 식을 곱한 조건부 가능도를 최대로 하면 능력을 추정하지 않고 난이도를 추정한다. 수험자 수가 늘어날 때 능력과 난이도를 함께 최대가능도로 추정하면 난이도 추정이 일치하지 않지만, 조건부 최대가능도 추정은 일치한다[^2].

## Bradley–Terry 모형과 맺는 관계

직관 절의 계산은 총점 $1$ 인 수험자의 조건부 확률이다. 문항 $i$ 와 $j$ 가운데 하나만 맞힌 응답에서 $i$ 를 맞혔을 확률은 다음 값이다.

$$
\frac{e^{-b_i}}{e^{-b_i}+e^{-b_j}}
$$

이것은 힘이 $s_i=e^{-b_i}$ 인 두 대상의 [Bradley–Terry 모형](bradley-terry-model.md)의 승률이다. 문항을 둘씩 묶어 하나만 맞힌 수험자를 경기로 세면, 문항 사이의 Bradley–Terry 모형으로 난이도를 추정한다.

## 특수 객관성

두 문항 $i$, $j$ 의 비교가 어느 수험자로 하든 같고, 두 수험자 $p$, $q$ 의 비교가 어느 문항으로 하든 같다. 로그 오즈로 쓰면 다음 등식이 된다.

$$
\log\frac{P(X_{pi}=1)}{P(X_{pi}=0)}-\log\frac{P(X_{qi}=1)}{P(X_{qi}=0)}=\theta_p-\theta_q
$$

오른쪽에 $i$ 가 없다. Rasch 는 이 성질을 특수 객관성(specific objectivity)이라 하고 모형의 근거로 삼았다[^1].

# 활용

- 시험 점수의 척도화. 서로 다른 문항으로 된 두 시험을 공통 문항으로 이어, 두 시험의 점수를 같은 능력 척도 위에 놓는다.
- 컴퓨터 적응 검사. 수험자의 현재 능력 추정과 난이도가 가까운 문항을 다음 문항으로 내면 한 문항이 주는 정보 $F(1-F)$ 가 크다. 정보는 $\theta=b_i$ 에서 최댓값 $1/4$ 이다.
- 설문 척도. 우울, 삶의 질 같은 설문 문항에 같은 모형을 쓰고, 응답이 세 단계 이상이면 문항마다 문턱을 여러 개 둔 판본을 쓴다.
- [문항 반응 이론](item-response-theory.md)의 다른 모형은 문항마다 곡선의 기울기와 찍어서 맞힐 확률을 더한 것이다. 기울기를 문항마다 다르게 두면 총점이 더는 충분통계량이 아니다.

[^1]: G. Rasch, *Probabilistic Models for Some Intelligence and Attainment Tests*, Danish Institute for Educational Research (1960).
[^2]: E. B. Andersen, "Asymptotic properties of conditional maximum-likelihood estimators", *Journal of the Royal Statistical Society Series B* 32 (1970), 283–301.

# 연관 문서

## 선수지식

- [로지스틱 분포](logistic-distribution.md)
- [Bradley–Terry 모형](bradley-terry-model.md)

## 더 알아보기

- [문항 반응 이론](item-response-theory.md)

#statistics #probability
