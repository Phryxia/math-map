# 성향 점수

# 개요

**성향 점수(propensity score)** 는 관찰 자료에서 각 사람이 가진 특성으로 계산한, 그 사람이 치료를 받을 확률이다. 운동 프로그램에 젊은 사람이 더 많이 참가하고 젊은 사람은 원래 체중이 더 잘 빠진다면, 참가자와 비참가자의 체중 감소를 그대로 비교한 차이에는 나이의 몫이 섞인다. 성향 점수는 나이, 체중, 성별 같은 여러 특성을 참가 확률 하나로 줄이고, 그 확률이 같은 사람끼리 비교하거나 각 관측을 확률의 역수로 가중해 평균 내서 치료의 효과를 구한다.

# 직관

젊은 사람 $100$ 명 가운데 $80$ 명, 나이 든 사람 $100$ 명 가운데 $20$ 명이 운동 프로그램에 참가했다. 석 달 뒤 체중 감소의 평균을 다음 표에 적었다.

| 집단 | 참가자 | 비참가자 |
| --- | --- | --- |
| 젊은 사람 | 5 kg | 3 kg |
| 나이 든 사람 | 2 kg | 0 kg |

두 연령대 모두 참가하면 $2$ kg 더 빠진다. 그런데 참가자 전체의 평균은 $(80\cdot 5+20\cdot 2)/100=4.4$ kg 이고 비참가자 전체는 $(20\cdot 3+80\cdot 0)/100=0.6$ kg 이어서 차이가 $3.8$ kg 이다. 참가자에 젊은 사람이 많고 젊은 사람은 참가하지 않아도 $3$ kg 이 빠지므로, 나이의 차이가 프로그램의 효과처럼 보인 것이다.

연령대마다 나누어 비교하면 $2$ kg 이 나온다. 그러나 나이 말고도 체중, 성별, 직업을 함께 고려하면 칸이 너무 잘게 나뉘어 칸마다 사람이 몇 명 남지 않는다. 칸을 나눈 목적은 참가 여부가 특성에 따라 치우친 것을 없애는 데 있었으니, 특성 대신 참가 확률로 나눈다. 젊은 사람의 참가 확률은 $0.8$, 나이 든 사람은 $0.2$ 다.

참가 확률이 $0.8$ 인 젊은 참가자 한 명은 같은 처지의 $1/0.8=1.25$ 명을 대신하고, 확률이 $0.2$ 인 나이 든 참가자는 $5$ 명을 대신한다. 참가자의 감소량을 이 수로 가중해 $200$ 명으로 나누면 다음 값이 나온다.

$$
\frac{80\cdot 1.25\cdot 5+20\cdot 5\cdot 2}{200}=3.5
$$

이 $3.5$ kg 은 전원이 참가했을 때의 평균 $(5+2)/2$ 와 같다. 비참가자는 $1/(1-0.8)=5$ 와 $1/(1-0.2)=1.25$ 로 가중해 다음 값을 얻는다.

$$
\frac{20\cdot 5\cdot 3+80\cdot 1.25\cdot 0}{200}=1.5
$$

효과는 $3.5-1.5=2$ kg 이다.

# 정의

## 잠재 결과와 무시가능성

치료 여부 $T\in\lbrace 0,1\rbrace$, 치료 전의 특성 $Z$, 치료가 $t$ 일 때의 결과 $Y(t)$ 를 둔다. $Y(t)$ 를 [국소 평균 처리 효과](local-average-treatment-effect.md) 문서와 같이 잠재 결과라 하고, 관측하는 결과는 $Y=Y(T)$ 다. 평균 처리 효과(average treatment effect) $\tau$ 는 $Y(1)-Y(0)$ 의 기댓값이다. 직관 절에서 $Z$ 는 연령대이고 $\tau=2$ 다.

다음 두 조건을 합쳐 **강한 무시가능성(strong ignorability)** 이라 한다.

$$
\begin{gathered}
\bigl(Y(0),Y(1)\bigr)\perp T\mid Z\cr
0\lt P(T=1\mid Z)\lt 1
\end{gathered}
$$

첫 조건은 특성이 같은 사람 사이에서는 치료 여부가 잠재 결과와 독립이라는 것이고, [뒷문 기준](backdoor-criterion.md)을 만족하는 $Z$ 가 이 조건을 준다. 둘째 조건을 **겹침(overlap)** 이라 한다. 직관 절에서는 연령대 안에서 참가가 체중 감소와 무관하다고 놓았고, 두 연령대 모두 참가자와 비참가자가 있다.

## 성향 점수

다음 함수를 **성향 점수** 라 한다.

$$
e(z)=P(T=1\mid Z=z)
$$

직관 절에서 젊은 사람의 성향 점수는 $0.8$, 나이 든 사람은 $0.2$ 다. 특성의 함수 $b(Z)$ 가 $Z\perp T\mid b(Z)$ 를 만족하면 $b$ 를 **균형 점수(balancing score)** 라 한다. $Z$ 자신은 가장 세밀한 균형 점수이다.

## 역확률 가중 추정량

자료 $(Z_i,T_i,Y_i)$ $(i=1,\dots,n)$ 에 대해 다음 값을 **역확률 가중 추정량(inverse probability weighting estimator)** 이라 하고, 합은 $i=1$ 부터 $n$ 까지 걸친다.

$$
\hat\tau_{\mathrm{IPW}}=\frac1n\sum\Bigl(\frac{T_iY_i}{e(Z_i)}-\frac{(1-T_i)Y_i}{1-e(Z_i)}\Bigr)
$$

직관 절의 $3.5-1.5$ 가 이 식의 값이다. $e$ 를 모르면 [로지스틱 회귀](logistic-regression.md)처럼 $T$ 를 $Z$ 로 예측하는 모형으로 추정한 $\hat e$ 를 넣는다.

# 성질

## 균형 성질

성향 점수는 균형 점수이고, 모든 균형 점수 $b$ 에 대해 $e(Z)$ 는 $b(Z)$ 의 함수다[^1]. 첫 주장은 다음 등식에서 나온다.

$$
P\bigl(T=1\mid Z,e(Z)\bigr)=e(Z)=P\bigl(T=1\mid e(Z)\bigr)
$$

둘째 등호는 양변을 $e(Z)$ 에 대해 조건부 기댓값을 취한 것이다. 성향 점수가 같은 사람들 사이에서는 $Z$ 의 분포가 치료군과 대조군에서 같다.

## Rosenbaum–Rubin 정리

$Z$ 에 대해 강한 무시가능성이 성립하면 $e(Z)$ 에 대해서도 다음 조건부 독립이 성립한다[^1].

$$
\bigl(Y(0),Y(1)\bigr)\perp T\mid e(Z)
$$

$P(T=1\mid Y(0),Y(1),e(Z))$ 를 $Z$ 에 대해 한 번 더 조건부로 쓰면 무시가능성에서 안쪽이 $e(Z)$ 이고, 그 기댓값은 $e(Z)$ 다. 그래서 고차원의 $Z$ 로 나누는 대신 일차원의 $e(Z)$ 로 나누어 비교해도 평균 처리 효과가 나온다.

## 역확률 가중의 불편성

강한 무시가능성 아래에서 $TY/e(Z)$ 의 기댓값은 $Y(1)$ 의 기댓값과 같다. $TY=TY(1)$ 이고 $Z$ 가 주어지면 $T$ 와 $Y(1)$ 이 독립이므로 다음 등식이 성립한다.

$$
\mathbb E\Bigl\lbrack\frac{TY(1)}{e(Z)}\Bigm\vert Z\Bigr\rbrack=\frac{e(Z)\thinspace\mathbb E\lbrack Y(1)\mid Z\rbrack}{e(Z)}=\mathbb E\lbrack Y(1)\mid Z\rbrack
$$

대조군 쪽도 같으므로 참 성향 점수를 쓴 $\hat\tau_{\mathrm{IPW}}$ 는 불편추정량이다. 조사 표본에서 포함 확률의 역수로 가중하는 [Horvitz–Thompson 추정량](horvitz-thompson-estimator.md)과 같은 꼴이고, [중요도 표집](importance-sampling.md)의 가중치와도 같은 꼴이다.

## 겹침과 분산

$e(Z)$ 가 $0$ 이나 $1$ 에 가까운 사람이 있으면 가중치 $1/e$ 나 $1/(1-e)$ 가 커져 추정량의 분산이 커진다. 직관 절에서 젊은 사람의 참가 확률이 $0.99$ 였다면 젊은 비참가자 한 명이 $100$ 명을 대신한다. 이때는 $e$ 가 극단적인 관측을 빼거나 가중치의 합으로 나누어 정규화한다. 참 $e$ 대신 자료로 추정한 $\hat e$ 를 넣은 추정량은 점근분산이 참 $e$ 를 쓴 것보다 작거나 같다[^2].

## 이중 강건 추정

결과의 회귀 $\mu_t(z)$ 는 $T=t$, $Z=z$ 일 때 $Y$ 의 조건부 기댓값이다. 그 추정값 $\hat\mu_t$ 를 함께 쓴 다음 추정량을 증강 역확률 가중 추정량(augmented inverse probability weighting estimator)이라 하고, 합은 $i=1$ 부터 $n$ 까지 걸친다.

$$
\hat\tau=\frac1n\sum\Bigl(\hat\mu_1(Z_i)-\hat\mu_0(Z_i)+\frac{T_i\bigl(Y_i-\hat\mu_1(Z_i)\bigr)}{\hat e(Z_i)}-\frac{(1-T_i)\bigl(Y_i-\hat\mu_0(Z_i)\bigr)}{1-\hat e(Z_i)}\Bigr)
$$

$\hat e$ 와 $\hat\mu_t$ 가운데 하나만 맞아도 일치추정량이다[^3]. 이 성질을 이중 강건성(double robustness)이라 한다.

# 활용

- 성향 점수 짝짓기. 치료받은 사람마다 성향 점수가 가장 가까운 대조군 한 명을 골라 짝을 만들고 짝 사이의 결과 차이를 평균 낸다. 짝지은 뒤 두 집단의 특성 분포가 비슷한지 확인한다.
- 층화. 성향 점수의 분위수로 자료를 다섯 층 정도로 나누고 층마다 효과를 구해 평균 낸다.
- 무응답 보정. 조사에서 응답 여부를 $T$ 로 놓고 응답 확률을 추정해, 응답자를 그 역수로 가중한다.
- [문맥 밴딧](contextual-bandits.md)의 정책 평가. 기록된 행동 확률을 성향 점수로 써서, 다른 정책을 따랐다면 얻었을 평균 보상을 역확률 가중으로 추정한다.

[^1]: P. R. Rosenbaum, D. B. Rubin, "The central role of the propensity score in observational studies for causal effects", *Biometrika* 70 (1983), 41–55.

[^2]: K. Hirano, G. W. Imbens, G. Ridder, "Efficient estimation of average treatment effects using the estimated propensity score", *Econometrica* 71 (2003), 1161–1189.

[^3]: J. M. Robins, A. Rotnitzky, L. P. Zhao, "Estimation of regression coefficients when some regressors are not always observed", *Journal of the American Statistical Association* 89 (1994), 846–866.

# 연관 문서

## 선수지식

- [뒷문 기준](backdoor-criterion.md)

## 더 알아보기

- [이중차분법](difference-in-differences.md)

#statistics #probability #machine_learning
