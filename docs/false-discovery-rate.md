# 거짓 발견률

# 개요

**거짓 발견률(false discovery rate, FDR)** 은 여러 가설을 함께 검정할 때, 기각한 가설 가운데 사실은 참인 귀무가설이 차지하는 비율의 기댓값이다. 유전자 $1000$ 개를 하나씩 수준 $0.05$ 로 검정하면 효과가 없는 유전자만으로도 $50$ 개쯤이 잘못 기각되고, 하나라도 잘못 기각할 확률을 $0.05$ 로 묶으면 가설마다 기준이 $0.00005$ 가 되어 거의 아무것도 기각되지 않는다. 거짓 발견률은 기각한 것 가운데 잘못된 것의 비율만 $\alpha$ 이하로 묶고, p-값을 작은 순서로 늘어놓아 순위에 비례하는 기준과 비교하는 Benjamini–Hochberg 절차(Benjamini–Hochberg procedure)로 그 기준을 지킨다.

# 직관

가설 $10$ 개를 검정해 p-값을 작은 순서로 늘어놓았더니 다음 열 개가 나왔다.

$$
0.001,\thinspace 0.008,\thinspace 0.039,\thinspace 0.041,\thinspace 0.042,\thinspace 0.060,\thinspace 0.074,\thinspace 0.205,\thinspace 0.212,\thinspace 0.216
$$

가설마다 수준 $0.05$ 로 [가설검정](hypothesis-testing.md)을 하면 다섯 개를 기각한다. 그런데 열 개가 모두 참인 귀무가설이어도 p-값이 $0.05$ 아래로 떨어지는 것이 평균 $0.5$ 개 나온다. 하나라도 잘못 기각할 확률을 $0.05$ 이하로 하려면 Bonferroni 보정(Bonferroni correction)대로 $0.05/10=0.005$ 를 문턱으로 쓰고, 그러면 첫째 하나만 기각한다.

두 문턱 사이의 방법은 p-값의 순위를 쓴다. 귀무가설이 모두 참이면 p-값은 [균등분포](uniform-distribution.md)를 따르므로 $k$ 번째로 작은 p-값은 대략 $k/10$ 근처에 있다. 그래서 $k$ 번째 p-값을 문턱 $0.05\cdot k/10$ 과 견준다.

문턱은 $0.005,0.010,0.015,\dots$ 이고, 첫째와 둘째는 문턱 아래, 셋째부터는 문턱 위다. 그 아래에 있는 마지막 순위까지인 두 개를 기각한다.

# 정의

가설 $H_1,\dots,H_m$ 가운데 참인 귀무가설이 $m_0$ 개이고, 어떤 절차가 $R$ 개를 기각했으며 그 가운데 참인 귀무가설이 $V$ 개라 한다. 다음 값을 **거짓 발견률** 이라 한다.

$$
\mathrm{FDR}=\mathbb E\Bigl\lbrack\frac{V}{\max(R,1)}\Bigr\rbrack
$$

$\mathrm{FWER}=P(V\ge 1)$ 을 [가족별 오류율](family-wise-error-rate.md)(family-wise error rate, FWER)이라 한다.

**Benjamini–Hochberg 절차** 는 p-값을 $p_{(1)}\le\cdots\le p_{(m)}$ 으로 정렬하고 다음 $\hat k$ 를 잡는다.

$$
\hat k=\max\Bigl\lbrace k:p_{(k)}\le\frac{k\alpha}{m}\Bigr\rbrace
$$

그리고 $p_{(1)},\dots,p_{(\hat k)}$ 에 해당하는 가설을 기각한다. 그런 $k$ 가 없으면 아무것도 기각하지 않는다.

직관 절의 p-값 열 개에 $\alpha=0.05$ 를 쓰면 $p_{(2)}=0.008\le 0.010$ 이고 $k\ge 3$ 에서는 모두 $p_{(k)}\gt 0.005k$ 이므로 $\hat k=2$, $R=2$ 다. 열 개가 모두 참인 귀무가설이면 $V=R$ 이므로 $V/\max(R,1)$ 은 $R\ge 1$ 일 때 $1$, 아니면 $0$ 이고, 거짓 발견률이 가족별 오류율 $P(V\ge 1)$ 과 같다.

# 성질

## 두 오류율의 비교

$V/\max(R,1)\le\mathbf 1\lbrace V\ge 1\rbrace$ 이므로 $\mathrm{FDR}\le\mathrm{FWER}$ 다. 귀무가설이 모두 참이면 $V=R$ 이고 두 값이 같다. 그러므로 거짓 발견률을 $\alpha$ 이하로 하는 절차는 모든 귀무가설이 참일 때 하나라도 잘못 기각할 확률을 $\alpha$ 이하로 한다.

Bonferroni 보정은 각 가설을 $\alpha/m$ 으로 검정한다. 합집합의 확률을 확률의 합으로 누르는 [포함배제 원리](inclusion-exclusion.md)의 Bonferroni 부등식으로 $\mathrm{FWER}\le m_0\alpha/m\le\alpha$ 다.

## Benjamini–Hochberg 정리

Benjamini–Hochberg 정리. p-값들이 독립이고 참인 귀무가설의 p-값이 균등분포를 따르면, Benjamini–Hochberg 절차의 거짓 발견률은 $m_0\alpha/m$ 과 같다[^1].

증명은 참인 귀무가설 $i$ 하나를 고정하는 데서 시작한다. $p_i$ 를 $0$ 으로 바꾼 채 같은 절차를 돌렸을 때의 기각 수를 $R^{(i)}$ 라 하면, $p_i\le k\alpha/m$ 일 때 $R=k$ 인 것과 $R^{(i)}=k$ 인 것이 같다. 가설 $i$ 가 기각되는 사건의 지시함수를 $\mathbf 1_i$ 라 하자. $R^{(i)}$ 는 $p_i$ 와 독립이므로 다음 등식이 나온다.

$$
\mathbb E\Bigl\lbrack\frac{\mathbf 1_i}{\max(R,1)}\Bigr\rbrack=\sum\frac1k P\Bigl(p_i\le\frac{k\alpha}{m}\Bigr)P(R^{(i)}=k)=\frac{\alpha}{m}\sum P(R^{(i)}=k)=\frac\alpha m
$$

두 합은 $k=1$ 부터 $m$ 까지 걸친다. 그러면 참인 귀무가설 $m_0$ 개에 대해 더해 $m_0\alpha/m$ 이 나온다. $\square$

## 의존하는 p-값

p-값들이 양의 회귀 의존(positive regression dependency on a subset, PRDS)을 만족하면 Benjamini–Hochberg 절차의 거짓 발견률은 여전히 $m_0\alpha/m$ 이하다. 의존 구조를 전혀 모르면 $\alpha$ 를 $1,1/2,\dots,1/m$ 의 합으로 나눈 값으로 바꾸어 같은 절차를 쓴다. 이 절차를 Benjamini–Yekutieli 절차(Benjamini–Yekutieli procedure)라 한다[^2]. 나누는 합은 대략 $\log m$ 이다.

## 국소 거짓 발견률

검정 통계량 $z_1,\dots,z_m$ 을 **두 집단 모형(two-groups model)** 의 표본으로 둔다. 각 가설은 확률 $\pi_0$ 로 귀무가설이 참이고 그때 $z$ 의 밀도가 $f_0$ 이며, 확률 $1-\pi_0$ 로 거짓이고 그때 밀도가 $f_1$ 이다. $z$ 의 주변밀도는 다음 함수다.

$$
f(z)=\pi_0f_0(z)+(1-\pi_0)f_1(z)
$$

[Bayes 정리](bayes.md)로 통계량이 $z$ 인 가설의 귀무가설이 참일 확률은 $\pi_0f_0(z)/f(z)$ 이고, 이것을 **국소 거짓 발견률(local false discovery rate)** $\mathrm{fdr}(z)$ 라 한다[^3].

통계량이 $z$ 이상인 가설을 모두 기각할 때 기각한 것 가운데 귀무가설이 참일 확률은 꼬리 면적으로 쓴 다음 값이다.

$$
\mathrm{Fdr}(z)=\frac{\pi_0\thinspace P_0(Z\ge z)}{P(Z\ge z)}=\frac{\int_z^\infty\mathrm{fdr}(t)f(t)\thinspace dt}{\int_z^\infty f(t)\thinspace dt}
$$

$\mathrm{Fdr}(z)$ 는 문턱 위 가설들의 $\mathrm{fdr}$ 를 평균한 것이고, $\mathrm{fdr}(z)$ 는 문턱에 걸린 가설 하나의 값이다. $\pi_0=1$ 로 두고 $P(Z\ge z)$ 를 문턱 위 통계량의 비율 $k/m$ 으로 바꾸면 $\mathrm{Fdr}(z)\le\alpha$ 는 $p_{(k)}\le k\alpha/m$ 이 되어 Benjamini–Hochberg 절차의 문턱과 같다. $f$ 는 $m$ 개의 통계량 전체로 추정하므로, 국소 거짓 발견률의 추정은 [경험 Bayes](empirical-bayes.md)다.

# 활용

- 유전자 수천 개의 발현 차이를 동시에 검정할 때, 가족별 오류율을 묶으면 문턱이 너무 작아진다. 거짓 발견률을 묶으면 기각한 유전자 목록 가운데 잘못 든 것의 비율을 $\alpha$ 이하로 두면서 더 많이 기각한다.
- [e-값](e-values.md)으로 같은 순위 비교를 하는 e-BH(e-Benjamini–Hochberg) 절차는 의존 구조와 상관없이 거짓 발견률을 $\alpha$ 이하로 한다.
- 기각한 가설에 대해서만 [신뢰구간](confidence-intervals.md)을 보고하면 선택된 구간들의 평균 피복률이 떨어진다. 거짓 발견률과 같은 꼴로 정의한 거짓 피복률(false coverage rate)을 각 구간의 수준을 $1-\hat k\alpha/m$ 으로 넓혀 묶는다.

[^1]: Yoav Benjamini, Yosef Hochberg, "Controlling the false discovery rate: a practical and powerful approach to multiple testing", *Journal of the Royal Statistical Society Series B* 57 (1995), 289–300.
[^2]: Yoav Benjamini, Daniel Yekutieli, "The control of the false discovery rate in multiple testing under dependency", *Annals of Statistics* 29 (2001), 1165–1188.
[^3]: Bradley Efron, *Large-Scale Inference: Empirical Bayes Methods for Estimation, Testing, and Prediction*, Cambridge University Press (2010), Chapter 5.

# 연관 문서

## 선수지식

- [가설검정](hypothesis-testing.md)
- [가족별 오류율](family-wise-error-rate.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
