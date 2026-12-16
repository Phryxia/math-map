# Nadaraya–Watson 추정량

# 개요

**Nadaraya–Watson 추정량(Nadaraya–Watson estimator)** 은 $x$ 에서 반응 $Y$ 의 평균을, $x$ 가까이에 있는 관측들의 $Y$ 를 거리에 따라 가중해 평균한 값으로 추정하는 방법이다. 기온과 아이스크림 판매량처럼 관계가 직선이 아닌 자료에 직선을 맞추면, 더운 날 판매량이 꺾이는 모양을 놓친다. 이 추정량은 관계의 꼴을 정하지 않고 각 점 근처의 자료만으로 평균을 내며, 근처를 정하는 띠폭 하나를 표본 수에 맞게 줄여 참 관계에 다가간다.

# 직관

관측 다섯 개 $(1,2),(2,3),(3,5),(4,4),(5,6)$ 이 있다. 앞 좌표가 $X$, 뒤 좌표가 $Y$ 다. $x=3$ 에서 $Y$ 의 평균을 추정하려고 $X$ 가 $\lbrack 2,4\rbrack$ 에 든 관측만 모으면 $Y$ 는 $3,5,4$ 이고 평균은 $4$ 다. $x=1$ 에서는 $\lbrack 0,2\rbrack$ 에 든 $2,3$ 의 평균 $2.5$ 다.

창을 옮기며 평균을 내면 직선을 가정하지 않은 곡선이 나온다.

창 안의 관측을 똑같이 세면 창의 가장자리를 넘을 때마다 곡선이 뛴다. 그래서 [핵밀도추정](kernel-density-estimation.md)처럼 상자 대신 가운데가 높은 봉우리 $K$ 로 가중치를 준다. $x$ 에서 관측 $i$ 의 가중치는 $K((x-X_i)/h)$ 이고, 가중치로 $Y_i$ 를 평균한다.

이 평균의 분모는 $X$ 의 핵밀도추정에 $nh$ 를 곱한 것이고, 분자는 $Y$ 를 곱해 더한 것이다. 분자는 $x$ 근처에 있는 $Y$ 값의 합에, 분모는 $x$ 근처에 있는 관측의 수에 해당한다.

# 정의

## 추정량

$(X_1,Y_1),\dots,(X_n,Y_n)$ 이 독립이고 같은 분포를 따르며, $X$ 는 밀도 $f_X$ 를 갖는다. 회귀함수를 $m(x)=\mathbb E\lbrack Y\mid X=x\rbrack$ 로 쓴다. 핵 $K$ 와 띠폭 $h\gt 0$ 에 대해 다음 값을 **Nadaraya–Watson 추정량** 이라 한다[^1][^2].

$$
\hat m_h(x)=\frac{\sum K\bigl((x-X_i)/h\bigr)\thinspace Y_i}{\sum K\bigl((x-X_i)/h\bigr)}
$$

분자와 분모의 합은 $i=1$ 부터 $n$ 까지 걸친다. 직관 절의 첫 계산은 $\lbrack -1,1\rbrack$ 에서 $1/2$ 인 상자 핵과 $h=1$ 에서 $\hat m_1(3)=4$, $\hat m_1(1)=2.5$ 다.

## 국소 상수 적합

$\hat m_h(x)$ 는 다음 가중 최소제곱 문제의 해다.

$$
\hat m_h(x)=\arg\min_c\sum K\Bigl(\frac{x-X_i}{h}\Bigr)(Y_i-c)^2
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 점 $x$ 근처의 자료에 상수 하나를 맞춘 것이다. 상수 대신 일차식 $c_0+c_1(X_i-x)$ 를 맞추고 $c_0$ 을 추정값으로 쓰는 것을 **국소 선형 회귀(local linear regression)** 라 한다.

# 성질

## 편향과 분산

$\sigma^2(x)=\mathrm{Var}(Y\mid X=x)$ 로 쓰고, $\mu_2(K)$ 와 $R(K)$ 는 핵밀도추정 문서의 것이다. $m$ 과 $f_X$ 가 두 번 연속미분가능하고 $f_X(x)\gt 0$, $h\to 0$, $nh\to\infty$ 이면 편향과 분산이 다음 두 근사를 따른다[^3].

$$
\begin{gathered}
\mathbb E\lbrack\hat m_h(x)\rbrack-m(x)\approx h^2\mu_2(K)\Bigl(\frac{m''(x)}{2}+\frac{m'(x)f_X^\prime(x)}{f_X(x)}\Bigr)\cr
\mathrm{Var}\bigl(\hat m_h(x)\bigr)\approx\frac{\sigma^2(x)R(K)}{nh\thinspace f_X(x)}
\end{gathered}
$$

분산은 $x$ 근처의 관측 수 $nhf_X(x)$ 에 반비례한다. 편향의 둘째 항은 관측이 $x$ 의 한쪽에 더 많이 몰려 있을 때 생긴다. $m$ 이 증가하는데 오른쪽에 관측이 더 많으면, 오른쪽의 큰 $Y$ 들이 평균을 끌어올린다.

두 항을 맞추면 최적 띠폭은 $n^{-1/5}$ 의 차수이고 평균제곱오차는 $n^{-4/5}$ 의 차수로 준다. 핵밀도추정과 같은 차수다.

## 경계 편향

$X$ 가 $\lbrack 0,1\rbrack$ 에만 있으면 $x=0$ 에서는 오른쪽 관측만 평균에 들어간다. $m'(0)\ne 0$ 이면 이 평균은 $m(0)$ 에서 $h$ 의 차수만큼 벗어난다. 안쪽 점의 편향이 $h^2$ 의 차수인 것과 달리 경계에서는 한 차수가 나쁘다.

## 국소 선형 회귀의 편향

국소 선형 회귀의 편향은 안쪽 점에서 $h^2\mu_2(K)m''(x)/2$ 이고, 경계에서도 $h^2$ 의 차수다[^3]. 일차식을 맞추면 한쪽에 몰린 관측의 영향을 기울기가 흡수해 Nadaraya–Watson 추정량의 둘째 편향 항과 경계 편향이 없어진다. 분산의 주된 항은 같다.

# 활용

- [Attention 메커니즘](attention-mechanism.md). 축척 내적 Attention 의 출력은 키 $\mathbf k_j$ 를 관측의 위치, 값 $\mathbf v_j$ 를 반응으로 두고 가중치 $\exp(\mathbf q\cdot\mathbf k_j/\sqrt{d_k})$ 로 평균한 것이다. 질의 $\mathbf q$ 에서 낸 Nadaraya–Watson 추정량과 같은 꼴이다.
- 산점도 평활. 국소 선형 회귀에 삼중 세제곱 핵(tricube kernel)과 가까운 이웃의 비율로 정한 띠폭을 쓴 LOESS(locally estimated scatterplot smoothing)가 자료의 추세선을 그리는 표준 방법이다.
- [핵 능형회귀](kernel-ridge-regression.md)와 견주기. 둘 다 핵을 쓰지만 핵 능형회귀는 전체 자료에 하나의 함수를 맞추는 정칙화 문제이고, Nadaraya–Watson 추정량은 점마다 따로 평균을 낸다.
- 조건부 분포의 추정. $Y_i$ 대신 $\mathbf 1\lbrace Y_i\le y\rbrace$ 를 넣으면 조건부 분포함수 $\mathbb P(Y\le y\mid X=x)$ 의 추정량이 된다.

[^1]: E. A. Nadaraya, "On estimating regression", Theory of Probability and Its Applications 9 (1964), 141–142, https://doi.org/10.1137/1109020
[^2]: G. S. Watson, "Smooth regression analysis", Sankhyā Series A 26 (1964), 359–372
[^3]: J. Fan, I. Gijbels, *Local Polynomial Modelling and Its Applications*, Chapman and Hall (1996), 3.2 절

# 연관 문서

## 선수지식

- [핵밀도추정](kernel-density-estimation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #machine_learning #probability
