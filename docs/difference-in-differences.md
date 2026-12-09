# 이중차분법

# 개요

**이중차분법(difference-in-differences)** 은 정책을 시행한 집단과 시행하지 않은 집단에서 시행 전후의 변화를 각각 구하고, 두 변화의 차이를 정책의 효과로 추정하는 방법이다. 한 주가 최저임금을 올린 뒤 그 주 식당의 고용이 늘었어도, 같은 기간에 경기 때문에 어디서나 고용이 변했다면 증가분을 모두 최저임금의 효과로 볼 수 없다. 이중차분법은 최저임금을 올리지 않은 이웃 주의 같은 기간 변화를 경기의 몫으로 보고 그만큼을 뺀다.

# 직관

1992년 New Jersey 주는 최저임금을 올렸고 이웃한 Pennsylvania 주는 그대로 두었다. 두 주의 패스트푸드 식당에서 식당 한 곳의 평균 고용(전일제 환산 인원)을 인상 전후에 조사한 결과는 다음과 같다[^1].

| 주 | 인상 전 | 인상 후 | 변화 |
| --- | --- | --- | --- |
| New Jersey | 20.44 | 21.03 | 0.59 |
| Pennsylvania | 23.33 | 21.17 | −2.16 |

New Jersey 만 보면 고용이 $0.59$ 명 늘었지만, 그 사이 경기나 계절 때문에 생긴 변화가 섞여 있다. 인상 후에 두 주를 비교하면 차이가 $21.03-21.17=-0.14$ 인데, 두 주는 인상 전부터 $2.89$ 명 차이가 났으므로 이 비교에는 원래의 차이가 섞여 있다.

최저임금이 없었다면 New Jersey 도 Pennsylvania 와 같은 폭으로 변했으리라고 놓는다. 그러면 New Jersey 의 변화 $0.59$ 에서 Pennsylvania 의 변화 $-2.16$ 을 뺀 $2.75$ 명이 최저임금의 효과다. 처음 차이 $2.89$ 와 나중 차이 $0.14$ 가 $2.75$ 만큼 줄었다고 계산해도 같다.

# 정의

## 두 집단 두 시점

집단 $G\in\lbrace 0,1\rbrace$ 과 시점 $t\in\lbrace 0,1\rbrace$ 이 있고, 집단 $1$ 만 시점 $1$ 에 처치를 받는다. 처치를 받았을 때와 받지 않았을 때의 결과를 잠재 결과 $Y_t(1)$, $Y_t(0)$ 이라 한다. 잠재 결과의 뜻은 [성향 점수](propensity-score.md) 문서와 같다. 다음 값을 **이중차분 추정량(difference-in-differences estimator)** 이라 한다.

$$
\hat\tau_{\mathrm{DID}}=\bigl(\bar Y_{1,1}-\bar Y_{1,0}\bigr)-\bigl(\bar Y_{0,1}-\bar Y_{0,0}\bigr)
$$

$\bar Y_{g,t}$ 는 집단 $g$ 의 시점 $t$ 표본평균이다. 직관 절에서 $g=1$ 은 New Jersey 이고 $\hat\tau_{\mathrm{DID}}=0.59-(-2.16)=2.75$ 다.

## 평행 추세 가정

다음 조건을 **평행 추세 가정(parallel trends assumption)** 이라 한다.

$$
\mathbb E\lbrack Y_1(0)-Y_0(0)\mid G=1\rbrack=\mathbb E\lbrack Y_1(0)-Y_0(0)\mid G=0\rbrack
$$

처치가 없었다면 두 집단의 평균 결과가 같은 폭으로 변했으리라는 것이다. 두 집단의 수준이 같을 필요는 없다. 직관 절에서는 두 주의 고용이 인상 전 $2.89$ 명 달랐지만, 인상이 없었다면 New Jersey 도 $2.16$ 명 줄었으리라는 가정이다.

# 성질

## 처치 집단의 평균 효과

평행 추세 가정 아래에서 $\hat\tau_{\mathrm{DID}}$ 의 기댓값은 처치 집단의 평균 처치 효과 $\mathbb E\lbrack Y_1(1)-Y_1(0)\mid G=1\rbrack$ 이다. 관측되는 처치 집단의 변화는 $\mathbb E\lbrack Y_1(1)-Y_0(0)\mid G=1\rbrack$ 이다. 여기서 $\mathbb E\lbrack Y_1(0)-Y_0(0)\mid G=1\rbrack$ 을 빼면 효과가 남고, 뺄 값은 관측되지 않지만 평행 추세 가정으로 대조 집단의 변화와 같다.

## 회귀로 쓴 꼴

개체 $i$ 의 시점 $t$ 결과를 다음 모형으로 [선형회귀](linear-regression.md)하면 상호작용 계수의 최소제곱 추정값이 $\hat\tau_{\mathrm{DID}}$ 와 같다.

$$
Y_{it}=\alpha+\beta G_i+\gamma t+\tau\thinspace G_i t+\varepsilon_{it}
$$

$\alpha$ 는 대조 집단의 처음 평균, $\beta$ 는 처음의 집단 차이, $\gamma$ 는 대조 집단의 변화다. 회귀 꼴에 설명변수를 더하면 평행 추세 가정을 설명변수가 같은 개체끼리로 약하게 할 수 있다. 같은 개체를 여러 번 재었으므로 표준오차는 집단이나 개체 단위로 묶은 샌드위치 분산으로 구한다.

## 가정의 점검

평행 추세 가정은 처치 뒤의 잠재 결과에 관한 것이어서 자료로 확인할 수 없다. 처치 전 시점이 여럿 있으면 처치 전에 두 집단의 추세가 나란했는지 비교해 가정이 그럴듯한지 본다. 처치 전 추세가 달랐다면 그 차이가 처치 뒤에도 이어졌으리라는 가정 없이는 효과를 구할 수 없다.

## 처치 시점이 엇갈리는 경우

집단마다 처치를 받은 시점이 다를 때 개체와 시점의 고정효과를 넣은 회귀의 계수는 집단별 이중차분들의 가중평균이다. 일찍 처치받은 집단이 나중 집단의 대조군으로 쓰이는 항이 섞이고, 효과가 시간에 따라 변하면 그 가중치가 음수가 되어 계수가 어느 처치 효과의 평균도 아닐 수 있다[^2].

# 활용

- 노동경제학의 정책 평가. 최저임금, 실업 급여, 이민 유입의 효과를 시행한 지역과 시행하지 않은 지역의 변화 차이로 추정한다.
- 역학. 1854년 런던 콜레라 유행에서 John Snow 는 상수원을 옮긴 수도회사와 옮기지 않은 회사의 고객 사망률을 1849년과 1854년에 걸쳐 비교했다.
- 기업의 제품 실험. 지역 단위로만 기능을 바꿀 수 있을 때 바꾼 지역과 바꾸지 않은 지역의 지표 변화를 비교한다.

[^1]: D. Card, A. B. Krueger, "Minimum wages and employment: a case study of the fast-food industry in New Jersey and Pennsylvania", *American Economic Review* 84 (1994), 772–793.

[^2]: A. Goodman-Bacon, "Difference-in-differences with variation in treatment timing", *Journal of Econometrics* 225 (2021), 254–277.

# 연관 문서

## 선수지식

- [선형회귀](linear-regression.md)
- [성향 점수](propensity-score.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
