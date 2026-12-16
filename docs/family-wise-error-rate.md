# 가족별 오류율

# 개요

**가족별 오류율(family-wise error rate, FWER)** 은 여러 가설을 함께 검정할 때 참인 귀무가설을 하나라도 잘못 기각할 확률이다. 효과가 없는 약 후보 다섯 개를 각각 수준 $0.05$ 로 검정하면, 검정이 독립일 때 적어도 하나가 효과 있다고 나올 확률이 $1-0.95^5\approx 0.23$ 이다. 가족별 오류율을 통제하는 절차는 각 검정의 기각 기준을 낮추어 이 확률 전체를 $0.05$ 이하로 묶는다.

# 직관

약 후보 다섯 개의 p-값이 $0.004$, $0.011$, $0.02$, $0.03$, $0.4$ 다. 하나씩 [가설검정](hypothesis-testing.md)을 하면 수준 $0.05$ 에서 넷을 기각한다. 다섯 개가 모두 효과가 없더라도 하나쯤은 우연히 $0.05$ 아래로 내려오기 쉬우므로, 이 넷을 그대로 믿을 수 없다.

합집합의 확률은 각 확률의 합 이하다. 그래서 각 가설을 $0.05/5=0.01$ 로 검정하면 참인 귀무가설이 다섯 개여도 하나라도 기각할 확률이 $5\cdot 0.01=0.05$ 이하다. 이 기준에서는 $0.004$ 하나만 기각된다.

$0.004$ 를 기각하고 나면, 그 가설이 참인 귀무가설일 가능성을 셈에서 뺄 수 있다. 남은 네 개만 놓고 같은 계산을 하면 기준이 $0.05/4=0.0125$ 이고, $0.011$ 이 그 아래이므로 기각한다. 남은 세 개의 기준은 $0.05/3\approx 0.0167$ 인데 $0.02$ 가 그보다 크므로 여기서 멈춘다. 같은 오류율 보장 아래 하나가 아니라 둘을 기각했다.

# 정의

## 가족별 오류율

가설 $H_1,\dots,H_m$ 가운데 참인 귀무가설의 번호 집합을 $I_0$, 그 개수를 $m_0$ 이라 한다. 어떤 절차가 기각한 가설 가운데 $I_0$ 에 속하는 것의 개수를 $V$ 라 하면 가족별 오류율은 다음 확률이다.

$$
\mathrm{FWER}=P(V\ge 1)
$$

$I_0$ 이 무엇이든 $\mathrm{FWER}\le\alpha$ 이면 절차가 가족별 오류율을 **강하게 통제한다(strong control)** 고 하고, $I_0=\lbrace 1,\dots,m\rbrace$ 일 때만 $\mathrm{FWER}\le\alpha$ 이면 **약하게 통제한다(weak control)** 고 한다. 직관 절에서 둘째 후보만 실제로 효과가 있다면 $I_0=\lbrace 1,3,4,5\rbrace$ 이고, 강한 통제는 이 경우에도 오류율을 $0.05$ 이하로 둔다.

## Bonferroni 절차와 Holm 절차

$p_i\le\alpha/m$ 인 가설을 모두 기각하는 것을 **Bonferroni 절차(Bonferroni procedure)** 라 한다.

p-값을 $p_{(1)}\le\cdots\le p_{(m)}$ 으로 정렬하고 해당 가설을 $H_{(1)},\dots,H_{(m)}$ 이라 하자. 다음 $k$ 를 잡는다.

$$
k=\min\Bigl\lbrace j:p_{(j)}\gt\frac{\alpha}{m-j+1}\Bigr\rbrace
$$

$H_{(1)},\dots,H_{(k-1)}$ 을 기각하는 것을 **Holm 절차(Holm procedure)** 라 한다. 그런 $j$ 가 없으면 모두 기각한다. 직관 절에서는 $\alpha/(m-j+1)$ 이 $0.01, 0.0125, 0.0167, 0.025, 0.05$ 이고 $k=3$ 이어서 둘을 기각한다.

## 닫힌 검정

번호의 공집합 아닌 부분집합 $J$ 마다 "모든 $i\in J$ 에서 $H_i$ 가 참이다" 라는 교집합 가설 $H_J$ 와 그 수준 $\alpha$ 검정을 정한다. $i$ 를 포함하는 모든 $J$ 에서 $H_J$ 가 기각될 때 $H_i$ 를 기각하는 절차를 **닫힌 검정(closed testing)** 이라 한다[^2]. 직관 절에서 $H_2$ 를 기각하려면 $H_2$ 를 포함하는 교집합 가설 $16$ 개가 모두 기각되어야 한다.

# 성질

## Bonferroni 절차의 강한 통제

합집합의 확률을 각 확률의 합으로 누르는 Bonferroni 부등식(Bonferroni inequality)에서 다음 부등식이 나온다. Bonferroni 부등식은 [포함배제 원리](inclusion-exclusion.md)를 첫 항에서 끊은 것이다.

$$
P(V\ge 1)=P\Bigl(\bigcup\lbrace p_i\le\alpha/m\rbrace\Bigr)\le m_0\cdot\frac{\alpha}{m}\le\alpha
$$

합집합은 $i\in I_0$ 에 걸친다. 검정 사이의 의존 구조를 쓰지 않으므로 어떤 의존에서도 성립한다.

## Holm 절차의 강한 통제

Holm 절차는 어떤 의존 구조에서도 가족별 오류율을 강하게 통제하고, Bonferroni 절차가 기각하는 가설을 모두 기각한다[^1]. $I_0$ 에 속하는 가설 가운데 p-값이 가장 작은 것이 정렬에서 $j$ 번째라 하자. 그 앞의 $j-1$ 개는 모두 $I_0$ 밖이므로 $j-1\le m-m_0$ 이고 $\alpha/(m-j+1)\le\alpha/m_0$ 이다. 참인 귀무가설이 하나라도 기각되려면 이 가설이 기각되어야 하므로 다음 부등식이 성립한다.

$$
P(V\ge 1)\le P\Bigl(\min_{i\in I_0}p_i\le\frac{\alpha}{m_0}\Bigr)\le m_0\cdot\frac{\alpha}{m_0}=\alpha
$$

## 닫힌 검정 원리

교집합 가설마다의 검정이 수준 $\alpha$ 이면 닫힌 검정은 가족별 오류율을 강하게 통제한다[^2]. 참인 귀무가설을 하나라도 기각하려면 $J=I_0$ 인 교집합 가설 $H_{I_0}$ 을 기각해야 하는데, $H_{I_0}$ 은 참이므로 그 확률이 $\alpha$ 이하다. 교집합 가설 $H_J$ 를 $\min_{i\in J}p_i\le\alpha/\lvert J\rvert$ 일 때 기각하는 Bonferroni 검정으로 정하면, 닫힌 검정이 Holm 절차와 같은 가설을 기각한다.

## Šidák 보정

p-값이 독립이면 각 가설을 $1-(1-\alpha)^{1/m}$ 으로 검정할 때 모든 귀무가설이 참인 경우의 오류율이 정확히 $\alpha$ 다. $m=5$, $\alpha=0.05$ 에서 이 기준은 $0.0102$ 로 Bonferroni 의 $0.01$ 보다 조금 크다. 이것을 Šidák 보정(Šidák correction)이라 한다[^3].

# 활용

- 임상시험의 다중 평가 변수. 주 평가 변수가 여럿이거나 용량군이 여럿인 시험에서 Holm 절차나 닫힌 검정으로 기각할 가설을 정한다.
- 분산분석 뒤의 쌍별 비교. [분산분석](analysis-of-variance.md)에서 집단 평균이 모두 같다는 가설을 기각한 뒤, 어느 두 집단이 다른지를 쌍마다 검정하면서 가족별 오류율을 묶는다.
- 동시 신뢰구간. $k$ 개의 [신뢰구간](confidence-intervals.md)을 각각 $1-\alpha/k$ 수준으로 만들면 모두가 함께 참값을 덮을 확률이 $1-\alpha$ 이상이다.
- 재표집 기반 보정. [순열 검정](permutation-test.md)으로 모든 가설의 통계량 가운데 최댓값의 분포를 만들어 기준을 정하면, 검정 사이의 상관을 반영해 Bonferroni 보다 큰 기준으로 강한 통제를 얻는다[^4].
- 가설이 수천 개인 유전체 연구에서는 가족별 오류율 통제가 기각을 너무 적게 하므로 [거짓 발견률](false-discovery-rate.md)을 통제한다.

[^1]: S. Holm, "A simple sequentially rejective multiple test procedure", *Scandinavian Journal of Statistics* 6 (1979), 65–70.

[^2]: R. Marcus, E. Peritz, K. R. Gabriel, "On closed testing procedures with special reference to ordered analysis of variance", *Biometrika* 63 (1976), 655–660.

[^3]: Z. Šidák, "Rectangular confidence regions for the means of multivariate normal distributions", *Journal of the American Statistical Association* 62 (1967), 626–633.

[^4]: P. H. Westfall, S. S. Young, *Resampling-Based Multiple Testing*, Wiley, 1993.

# 연관 문서

## 선수지식

- [가설검정](hypothesis-testing.md)

## 더 알아보기

- [거짓 발견률](false-discovery-rate.md)

#statistics #probability
