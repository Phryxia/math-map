# 핵밀도추정

# 개요

**핵밀도추정(kernel density estimation)** 은 표본점마다 작은 봉우리를 하나씩 세우고 그 봉우리들을 더해 [확률밀도](probability-density.md)를 추정하는 방법이다. 표본 몇 개로 밀도를 그리려고 히스토그램을 쓰면, 막대의 경계를 조금 옮기는 것만으로 그림의 모양이 바뀐다. 핵밀도추정은 경계 대신 각 점 주위의 창을 쓰고, 창의 폭 하나를 표본 수에 맞게 정해 오차를 $n^{-4/5}$ 의 차수로 줄인다.

# 직관

표본 다섯 개 $1, 2, 2.5, 4, 6$ 으로 밀도를 그린다. 구간 $\lbrack 0,2),\lbrack 2,4),\lbrack 4,6)$ 으로 히스토그램을 만들면 막대의 표본 수는 $1,2,1$ 이고 $6$ 은 어느 막대에도 들지 않는다. 경계를 $0.5$ 만큼 옮겨 $\lbrack 0.5,2.5),\lbrack 2.5,4.5),\lbrack 4.5,6.5)$ 로 하면 표본 수가 $2,2,1$ 이다. 같은 자료인데 가장 높은 막대의 위치가 바뀐다.

경계가 고정되어 있어서 생긴 일이므로, 막대를 미리 정하지 않고 밀도를 알고 싶은 점 $x$ 를 가운데에 둔 창 $\lbrack x-1,x+1\rbrack$ 을 쓴다. 창 안의 표본 수를 표본 수 $5$ 와 창의 길이 $2$ 로 나눈 값을 $x$ 의 밀도 추정값으로 둔다. $x=2$ 이면 창에 $1, 2, 2.5$ 가 들어 $3/10=0.3$ 이고, $x=5$ 이면 $4, 6$ 이 들어 $2/10=0.2$ 다.

이 값은 표본점마다 높이 $1/10$, 폭 $2$ 의 상자를 세우고 $x$ 에서 상자들의 높이를 더한 것과 같다. 상자 대신 가운데가 높고 가장자리로 갈수록 낮아지는 봉우리를 세우면 그래프가 매끄러워진다. 이 봉우리의 모양을 핵이라 하고 창의 반폭을 띠폭이라 한다.

창을 넓히면 표본이 많이 들어 값이 덜 흔들리지만, 멀리 있는 표본까지 섞여 봉우리가 뭉개진다. 창을 좁히면 그 반대다. 표본이 많을수록 창을 좁힐 수 있고, 얼마나 좁힐지가 아래의 계산이다.

# 정의

## 핵과 띠폭

함수 $K:\mathbb R\to\lbrack 0,\infty)$ 가 $\int K=1$ 이고 $K(-u)=K(u)$ 이며 $\int u^2K(u)\thinspace du$ 가 유한하면 **핵(kernel)** 이라 한다. 핵마다 다음 두 수를 쓴다.

$$
\begin{gathered}
\mu_2(K)=\int u^2K(u)\thinspace du\cr
R(K)=\int K(u)^2\thinspace du
\end{gathered}
$$

직관 절의 상자는 $\lbrack -1,1\rbrack$ 에서 $1/2$ 인 핵이고 $\mu_2=1/3$, $R=1/2$ 이다. 자주 쓰는 다른 핵은 표준정규밀도와 $\lbrack -1,1\rbrack$ 에서 $(3/4)(1-u^2)$ 인 **Epanechnikov 핵(Epanechnikov kernel)** 이다.

## 추정량

독립이고 밀도가 $f$ 인 표본 $X_1,\dots,X_n$ 과 **띠폭(bandwidth)** $h\gt 0$ 에 대해 다음 함수를 **핵밀도추정량(kernel density estimator)** 이라 한다.

$$
\hat f_h(x)=\frac1{nh}\sum K\Bigl(\frac{x-X_i}{h}\Bigr)
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 각 항 $K((x-X_i)/h)/h$ 는 $X_i$ 를 가운데에 둔 폭 $h$ 규모의 봉우리이고 넓이가 $1$ 이다. 그래서 $\hat f_h$ 는 넓이가 $1$ 인 밀도다. 직관 절의 계산은 상자 핵과 $h=1$, $n=5$ 인 경우다.

## 적분 평균제곱오차

추정의 오차는 다음 **적분 평균제곱오차(mean integrated squared error, MISE)** 로 잰다.

$$
\mathrm{MISE}(h)=\mathbb E\int\bigl(\hat f_h(x)-f(x)\bigr)^2\thinspace dx
$$

점마다 [편향-분산 분해](bias-variance-decomposition.md)를 하면 적분 안이 편향의 제곱과 분산의 합이다.

# 성질

## 편향과 분산

$f$ 가 두 번 연속미분가능하고 $h\to 0$, $nh\to\infty$ 이면 다음 두 근사가 성립한다.

$$
\begin{gathered}
\mathbb E\hat f_h(x)-f(x)=\frac{h^2}{2}\mu_2(K)f''(x)+o(h^2)\cr
\mathrm{Var}\thinspace\hat f_h(x)=\frac{f(x)R(K)}{nh}+o\Bigl(\frac1{nh}\Bigr)
\end{gathered}
$$

증명은 변수를 바꾸어 $\mathbb E\hat f_h(x)=\int K(u)f(x-hu)\thinspace du$ 로 쓰는 데서 시작한다. [Taylor 정리](taylor-theorem.md)로 $f(x-hu)$ 를 펼치면 일차항은 $K$ 가 대칭이라 $0$ 이 되고 이차항이 남는다. 분산은 독립인 $n$ 개 항의 분산의 합이고, 각 항의 제곱의 평균이 $\int K(u)^2f(x-hu)\thinspace du/h$ 다.

편향은 $f''$ 에 비례하므로 밀도가 위로 볼록한 봉우리에서는 추정값이 낮아지고, 골짜기에서는 높아진다. 분산은 $f(x)$ 에 비례하므로 표본이 많이 모인 곳에서 크다.

두 식에서 $h\to 0$, $nh\to\infty$ 이면 $\hat f_h(x)$ 가 $f(x)$ 로 확률수렴한다.

## 최적 띠폭

$R(f'')=\int f''(x)^2\thinspace dx$ 라 하자. 편향의 제곱과 분산을 적분하면, 적분 평균제곱오차의 주된 부분으로 다음 점근 적분 평균제곱오차(asymptotic mean integrated squared error, AMISE)가 나온다.

$$
\mathrm{AMISE}(h)=\frac{h^4}{4}\mu_2(K)^2R(f'')+\frac{R(K)}{nh}
$$

첫 항은 $h$ 와 함께 커지고 둘째 항은 줄어든다. $h$ 로 미분해 $0$ 으로 두면 다음 최적 띠폭과 그때의 오차가 나온다.

$$
\begin{gathered}
h^\ast=\Bigl(\frac{R(K)}{\mu_2(K)^2R(f'')\thinspace n}\Bigr)^{1/5}\cr
\mathrm{AMISE}(h^\ast)=\frac54\bigl(\mu_2(K)^2R(f'')\bigr)^{1/5}R(K)^{4/5}n^{-4/5}
\end{gathered}
$$

최적 띠폭은 $n^{-1/5}$ 로 줄고 오차는 $n^{-4/5}$ 로 준다. 막대 폭을 최적으로 고른 히스토그램의 오차는 $n^{-2/3}$ 으로 줄므로 핵밀도추정이 더 빠르다. 히스토그램의 편향은 막대 안에서 $f'$ 에 비례하고, 대칭인 핵은 $f'$ 의 몫을 지운다.

$h^\ast$ 에는 모르는 $R(f'')$ 가 들어 있다. $f$ 를 분산이 $\sigma^2$ 인 정규분포로 놓고 정규 핵을 쓰면 $h^\ast=(4/3)^{1/5}\sigma n^{-1/5}\approx 1.06\thinspace\sigma n^{-1/5}$ 이 되고, 이것을 **Silverman 의 경험 규칙(Silverman's rule of thumb)** 이라 한다[^1]. 자료로 띠폭을 정하는 다른 방법은 [교차검증](cross-validation.md)이고, 점마다 띠폭을 따로 고르는 방법은 [Lepski 방법](lepski-method.md)이다.

## 핵의 선택

$\mathrm{AMISE}(h^\ast)$ 에서 핵에 의존하는 부분은 $\mu_2(K)^{2/5}R(K)^{4/5}$ 다. 이 값을 가장 작게 하는 핵이 Epanechnikov 핵이다[^2]. 정규 핵은 같은 오차를 내는 데 표본이 약 5% 더 들고, 상자 핵은 약 8% 더 든다. 핵의 모양보다 띠폭이 오차를 훨씬 크게 바꾼다.

## 수렴률의 최적성

두 번 미분가능하고 $\int(f'')^2$ 이 유계인 밀도들의 모임에서, 어떤 추정량도 모든 밀도에서 적분 평균제곱오차를 $n^{-4/5}$ 의 상수배보다 작게 할 수 없다. 이 하한은 [최소최대 하한](minimax-lower-bounds.md)의 방법으로 증명할 수 있고, 핵밀도추정은 이 차수를 달성한다.

# 활용

- 국소회귀. 회귀함수 $m(x)=\mathbb E\lbrack Y\mid X=x\rbrack$ 를 가중치 $K((x-X_i)/h)$ 로 $Y_i$ 를 평균한 값으로 추정하는 [Nadaraya–Watson 추정량](nadaraya-watson-estimator.md)(Nadaraya–Watson estimator)은 결합밀도와 주변밀도의 핵밀도추정의 비다.
- 군집화. [평균 이동](mean-shift.md)(mean shift)은 각 점을 핵밀도추정의 기울기 방향으로 옮겨 봉우리로 모으고, 같은 봉우리로 간 점들을 한 군집으로 둔다.
- 자료의 시각화. 바이올린 그림과 밀도 곡선은 표본의 핵밀도추정을 그린 것이다.
- 고차원의 한계. $d$ 차원에서 같은 계산을 하면 오차가 $n^{-4/(d+4)}$ 로 줄어 차원이 커질수록 필요한 표본이 지수적으로 는다.

[^1]: B. W. Silverman, *Density Estimation for Statistics and Data Analysis*, Chapman and Hall (1986), 3.4 절
[^2]: V. A. Epanechnikov, "Non-parametric estimation of a multivariate probability density", Theory of Probability and Its Applications 14 (1969), 153–158, https://doi.org/10.1137/1114019

# 연관 문서

## 선수지식

- [확률밀도](probability-density.md)
- [편향-분산 분해](bias-variance-decomposition.md)

## 더 알아보기

- [Nadaraya–Watson 추정량](nadaraya-watson-estimator.md)
- [평균 이동](mean-shift.md)
- [Lepski 방법](lepski-method.md)

#statistics #probability #machine_learning
