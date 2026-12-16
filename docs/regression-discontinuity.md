# 회귀 불연속 설계

# 개요

**회귀 불연속 설계(regression discontinuity design)** 는 점수가 기준을 넘는 사람만 처치를 받는 규칙이 있을 때, 기준 바로 위와 바로 아래의 결과 차이로 처치의 효과를 추정하는 방법이다. 입학 시험 $80$ 점 이상에게 장학금을 주는 학교에서 장학생과 비장학생의 대학 성적을 그대로 비교하면, 시험을 잘 본 학생이 원래 공부를 잘한다는 몫이 섞인다. 기준 근방에서는 $79$ 점과 $80$ 점 학생의 실력이 거의 같으므로, 이 설계는 기준의 양쪽에서 성적이 시험 점수에 따라 변하는 선을 각각 그리고 기준에서 두 선이 벌어진 폭을 장학금의 효과로 읽는다.

# 직관

아래 수치는 가상의 자료다. 시험 점수 $x$ 가 $70$ 에서 $79$ 인 학생의 대학 성적은 점수가 $1$ 오를 때 대략 $0.02$ 씩 올라 $79$ 점에서 평균 $3.03$ 이다. $80$ 에서 $90$ 인 학생도 같은 기울기로 오르는데 $80$ 점에서 평균이 $3.35$ 다.

장학생 전체의 평균과 비장학생 전체의 평균을 비교하면 시험 점수가 높은 학생과 낮은 학생을 비교하게 된다. 점수가 성적과 함께 오르므로 그 차이에는 장학금과 무관한 몫이 크게 들어간다.

장학금은 $80$ 점에서만 갑자기 바뀌고, 학생의 실력은 $79$ 점과 $80$ 점에서 갑자기 바뀌지 않는다. 그래서 기준 아래의 선을 $80$ 점까지 늘인 값 $3.03+0.02=3.05$ 를 장학금이 없었을 때의 $80$ 점 학생 성적으로 본다. 기준 위의 값 $3.35$ 에서 이것을 뺀 $0.30$ 이 기준에 있는 학생에게 장학금이 준 효과다.

# 정의

## 날카로운 설계

연속인 점수 $X$ 와 기준 $c$ 에 대해 처치가 $T=\mathbf 1\lbrace X\ge c\rbrace$ 로 정해지는 것을 **날카로운 설계(sharp design)** 라 한다. 잠재 결과 $Y(0)$, $Y(1)$ 의 뜻은 [국소 평균 처리 효과](local-average-treatment-effect.md) 문서와 같다. 추정 대상은 기준에서 잰 다음 평균 처리 효과다.

$$
\tau_{\mathrm{SRD}}=\mathbb E\lbrack Y(1)-Y(0)\mid X=c\rbrack=\lim_{x\downarrow c}\mathbb E\lbrack Y\mid X=x\rbrack-\lim_{x\uparrow c}\mathbb E\lbrack Y\mid X=x\rbrack
$$

직관 절은 $X$ 가 시험 점수, $c=80$, $\tau_{\mathrm{SRD}}=3.35-3.05=0.30$ 인 경우다.

## 흐린 설계

기준을 넘으면 처치를 받을 확률이 뛰지만 $0$ 에서 $1$ 로 뛰지는 않는 것을 **흐린 설계(fuzzy design)** 라 한다. 추정 대상은 결과의 뜀을 처치 확률의 뜀으로 나눈 다음 값이다.

$$
\tau_{\mathrm{FRD}}=\frac{\lim_{x\downarrow c}\mathbb E\lbrack Y\mid X=x\rbrack-\lim_{x\uparrow c}\mathbb E\lbrack Y\mid X=x\rbrack}{\lim_{x\downarrow c}\mathbb E\lbrack T\mid X=x\rbrack-\lim_{x\uparrow c}\mathbb E\lbrack T\mid X=x\rbrack}
$$

장학금 대상자의 절반만 장학금을 받아들인다면 처치 확률의 뜀이 $0.5$ 이고, 결과의 뜀이 $0.15$ 이면 $\tau_{\mathrm{FRD}}=0.30$ 이다.

# 성질

## 식별

$\mathbb E\lbrack Y(0)\mid X=x\rbrack$ 와 $\mathbb E\lbrack Y(1)\mid X=x\rbrack$ 가 $x=c$ 에서 연속이면 날카로운 설계의 두 극한의 차가 $\tau_{\mathrm{SRD}}$ 와 같다[^1]. 기준 위에서 관측되는 것은 $Y(1)$, 아래에서는 $Y(0)$ 이므로, 연속성으로 두 잠재 결과가 기준에서 갖는 값을 각각 한쪽 극한으로 얻는다. 연속성이 깨지는 대표적인 경우는 사람들이 점수를 기준 바로 위로 조작하는 것이고, 기준 근방의 점수 밀도가 뛰는지를 보아 점검한다.

## 흐린 설계와 도구변수

흐린 설계에서 $\mathbf 1\lbrace X\ge c\rbrace$ 는 기준 근방에서 처치에 대한 [도구변수](instrumental-variables.md)다. 기준을 넘는 것이 처치 확률을 낮추는 사람이 없다는 단조성을 더하면, $\tau_{\mathrm{FRD}}$ 는 기준에 있는 사람 가운데 기준을 넘으면 처치를 받고 넘지 않으면 받지 않는 순응자의 평균 효과다[^1]. 국소 평균 처리 효과를 기준 근방으로 제한한 것이다.

## 국소 선형 추정

두 극한은 기준에서 거리가 $h$ 이내인 관측만으로 기준의 양쪽에서 따로 [선형회귀](linear-regression.md)를 하고, 두 직선이 $x=c$ 에서 갖는 값의 차로 추정한다. 기준 근방의 평균만 비교하면 결과가 점수와 함께 변하는 기울기 때문에 $h$ 에 비례하는 편향이 생기고, 직선을 맞추면 그 편향이 $h^2$ 차수로 줄어든다. 직관 절에서 선을 그려 $80$ 점까지 늘인 것이 이 추정이다. 띠폭 $h$ 는 편향과 분산의 균형으로 고른다[^2].

# 활용

- 교육 정책. 장학금, 학급 인원 상한, 보충 수업처럼 점수나 인원의 기준으로 정해지는 처치의 효과를 추정한다.
- 선거. 득표율 50% 를 기준으로 근소하게 이긴 후보와 진 후보를 비교해 현직 효과를 추정한다.
- 보건과 복지. 나이나 소득이 기준을 넘으면 받는 보험과 지원금의 효과를 기준 근방에서 비교한다.

[^1]: J. Hahn, P. Todd, W. Van der Klaauw, "Identification and estimation of treatment effects with a regression-discontinuity design", *Econometrica* 69 (2001), 201–209.

[^2]: G. W. Imbens, K. Kalyanaraman, "Optimal bandwidth choice for the regression discontinuity estimator", *Review of Economic Studies* 79 (2012), 933–959.

# 연관 문서

## 선수지식

- [국소 평균 처리 효과](local-average-treatment-effect.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
