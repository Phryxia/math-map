# 문항 반응 이론

# 개요

**문항 반응 이론(item response theory)** 은 수험자가 문항을 맞힐 확률을 수험자의 능력 하나와 문항마다의 모수로 된 곡선으로 두고, 응답에서 능력과 문항 모수를 함께 추정하는 모형의 묶음이다. 보기가 네 개인 객관식 문항은 능력이 아주 낮은 학생도 찍어서 $1/4$ 은 맞히고, 어떤 문항은 능력이 조금만 달라도 정답률이 크게 바뀌는데 다른 문항은 천천히 바뀐다. [Rasch 모형](rasch-model.md)은 문항마다 난이도 하나만 두어 이런 차이를 나타내지 못하고, 문항 반응 이론은 곡선의 기울기와 바닥을 문항 모수로 더해 나타낸다.

# 직관

보기가 네 개인 문항을 능력이 $\theta$ 인 학생이 푼다. 학생이 답을 알 확률이 $1/(1+e^{-(\theta-b)})$ 이고, 모르면 넷 가운데 하나를 찍는다면 맞힐 확률은 다음 값이다.

$$
\frac14+\frac34\cdot\frac{1}{1+e^{-(\theta-b)}}
$$

$b=0$ 이면 능력 $\theta=0$ 인 학생은 $0.25+0.75\cdot 0.5=0.625$ 로 맞히고, $\theta=-3$ 인 학생도 $0.25$ 남짓을 맞힌다. Rasch 모형의 곡선은 능력이 낮아지면 $0$ 으로 가므로 이 바닥 $0.25$ 를 나타내지 못한다.

두 문항이 난이도는 같고, 첫 문항은 능력 $-1$ 과 $1$ 사이에서 정답률이 $0.27$ 에서 $0.73$ 으로 바뀌고 둘째 문항은 같은 구간에서 $0.12$ 에서 $0.88$ 로 바뀐다고 한다. 둘째 문항의 곡선은 첫 문항 곡선의 가로축을 $2$ 배로 줄인 것이고, 능력이 비슷한 두 학생을 더 잘 가른다.

# 정의

수험자 $p$ 의 능력을 $\theta_p\in\mathbb R$, 문항 $i$ 에 대한 응답을 $X_{pi}\in\lbrace 0,1\rbrace$ 로 쓴다. 능력이 주어지면 한 수험자의 응답들이 서로 독립이라고 두고, 이것을 **국소 독립성(local independence)** 이라 한다.

정답 확률을 다음 곡선으로 두는 모형을 **3모수 로지스틱 모형(three-parameter logistic model)** 이라 한다.

$$
P_i(\theta)=P(X_{pi}=1\mid\theta_p=\theta)=c_i+\frac{1-c_i}{1+e^{-a_i(\theta-b_i)}}
$$

$a_i\gt 0$ 를 **변별도(discrimination)**, $b_i$ 를 **난이도(difficulty)**, $c_i\in\lbrack 0,1)$ 를 **추측 모수(guessing parameter)** 라 한다. $c_i=0$ 인 모형을 2모수 로지스틱 모형, 거기서 $a_i=1$ 인 모형이 Rasch 모형이다.

직관 절의 찍을 수 있는 문항은 $a=1$, $b=0$, $c=0.25$ 이다. 정답률이 다르게 바뀌는 두 문항은 $b=0$, $c=0$ 이고 변별도가 각각 $a=1$, $a=2$ 다. 곡선 $1/(1+e^{-x})$ 는 [로지스틱 분포](logistic-distribution.md)의 분포함수다.

# 성질

## 척도의 비결정성

모든 $\theta_p$ 를 $\alpha\theta_p+\beta$ 로, $a_i$ 를 $a_i/\alpha$ 로, $b_i$ 를 $\alpha b_i+\beta$ 로 바꾸면 $a_i(\theta-b_i)$ 가 그대로이므로 모든 확률이 같다. 그래서 능력의 분포를 평균 $0$, 분산 $1$ 로 정하는 식으로 척도를 고정한다.

## 문항 정보 함수

2모수 모형에서 한 문항의 응답이 $\theta$ 에 대해 주는 [Fisher 정보](fisher-information.md)는 다음 값이다.

$$
I_i(\theta)=a_i^2P_i(\theta)\bigl(1-P_i(\theta)\bigr)
$$

이것을 **문항 정보 함수(item information function)** 라 한다. $\theta=b_i$ 에서 최댓값 $a_i^2/4$ 를 가지므로, 변별도가 큰 문항은 난이도 근처의 수험자를 더 정확히 잰다. 직관 절에서 변별도가 $2$ 인 문항은 변별도가 $1$ 인 문항보다 정보의 최댓값이 $4$ 배다.

3모수 모형에서는 다음 값이 된다[^1].

$$
I_i(\theta)=a_i^2\thinspace\frac{1-P_i(\theta)}{P_i(\theta)}\Bigl(\frac{P_i(\theta)-c_i}{1-c_i}\Bigr)^2
$$

$c_i\gt 0$ 이면 찍어서 맞힐 수 있으므로 정보가 줄고, 줄어드는 몫은 능력이 낮은 쪽에서 크다.

## 시험 정보와 능력의 표준오차

국소 독립성에서 시험 전체의 정보 $I(\theta)$ 는 문항 정보 $I_i(\theta)$ 를 모두 더한 값이고, 능력의 최대가능도 추정량의 표준오차는 근사적으로 $1/\sqrt{I(\theta)}$ 다. 시험이 재는 정확도는 수험자의 능력에 따라 다르고, 문항의 난이도가 몰린 구간에서 가장 정확하다.

## 충분통계량

$a_ix_{pi}$ 를 모든 문항에 대해 더한 가중 점수를 $s_p$ 라 한다. 2모수 모형에서 수험자 $p$ 의 응답의 확률은 $e^{\theta_ps_p}$ 와 $\theta_p$ 만의 함수와 $x$ 만의 함수의 곱이므로, 문항 모수를 알 때 $s_p$ 가 $\theta_p$ 의 [충분통계량](sufficient-statistics.md)이다. Rasch 모형은 모든 $a_i$ 가 같아 맞힌 개수가 충분통계량이고, 3모수 모형은 이런 간단한 충분통계량이 없다.

## 주변 최대가능도

수험자마다 능력 모수를 따로 두면 수험자가 늘수록 모수가 늘어 문항 모수의 추정이 일치하지 않는다. 대신 능력을 분포 $g$ 를 따르는 확률변수로 두고 적분한 다음 주변 가능도를 문항 모수에 대해 최대로 한다.

$$
L=\prod\int\prod P_i(\theta)^{x_{pi}}\bigl(1-P_i(\theta)\bigr)^{1-x_{pi}}g(\theta)\thinspace d\theta
$$

바깥 곱은 수험자 $p$ 에, 안쪽 곱은 문항 $i$ 에 걸친다. 적분을 몇 개의 점에서 잰 값의 가중합으로 근사하고 [기댓값 최대화 알고리즘](em-algorithm.md)으로 최대화하는 방법이 Bock–Aitkin 방법이다[^2].

# 활용

- 컴퓨터 적응 검사. 지금까지의 응답으로 능력을 추정하고, 그 능력에서 문항 정보가 가장 큰 문항을 다음에 낸다. 같은 정확도를 고정된 시험보다 적은 문항으로 얻는다.
- 시험의 동등화. 공통 문항의 모수로 척도의 비결정성 절의 $\alpha$, $\beta$ 를 추정해, 다른 해에 치른 시험의 능력 추정을 같은 척도로 옮긴다.
- 차등 문항 기능(differential item functioning). 능력이 같은 두 집단에서 한 문항의 곡선이 다르면 그 문항이 한 집단에 불리하다고 보고 검토한다.
- 설문과 임상 척도. 증상 문항의 응답을 같은 모형으로 다루어 문항마다 어느 정도의 증상을 가르는지 본다.

[^1]: F. M. Lord, *Applications of Item Response Theory to Practical Testing Problems*, Lawrence Erlbaum (1980). 3모수 로지스틱 모형과 문항 정보 함수.
[^2]: R. D. Bock, M. Aitkin, "Marginal maximum likelihood estimation of item parameters: application of an EM algorithm", *Psychometrika* 46 (1981), 443–459.

# 연관 문서

## 선수지식

- [Rasch 모형](rasch-model.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
