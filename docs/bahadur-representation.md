# Bahadur 표현

# 개요

**Bahadur 표현(Bahadur representation)** 은 표본 분위수를 독립인 항들의 평균과 작은 나머지로 적는 식이다. 구간 $\lbrack 0,1\rbrack$ 에서 고르게 뽑은 값 $100$ 개 가운데 $56$ 개가 $1/2$ 아래에 있으면, 표본 중앙값은 대략 $1/2-0.06=0.44$ 근처에 있다. 중앙값이 $1/2$ 에서 벗어난 양은 $1/2$ 아래에 떨어진 값의 비율이 $1/2$ 에서 벗어난 양과 거의 같다.

표본 분위수는 순서를 매겨 고른 값이라 평균처럼 다루기 어렵다. Bahadur 표현은 그것을 표본 비율 하나의 일차식으로 바꿔, 평균에 대한 극한정리를 분위수에 그대로 쓰게 한다.

# 직관

$\lbrack 0,1\rbrack$ 의 균등분포에서 $n=100$ 개를 뽑고 정렬한다. 표본 중앙값은 $50$ 번째 값이다. $1/2$ 아래에 $56$ 개가 있으면 $50$ 번째 값은 $1/2$ 아래의 값들 가운데 위에서 $7$ 번째 값이다.

균등분포에서 이웃한 순서통계량의 간격은 평균이 대략 $1/n=0.01$ 이다. 그래서 $50$ 번째 값은 $1/2$ 에서 간격 $6$ 개 정도, 곧 $0.06$ 정도 아래에 있다. $1/2$ 아래의 비율 $F_n(1/2)=0.56$ 을 쓰면 중앙값은 $1/2-(F_n(1/2)-1/2)$ 근처다.

밀도가 $f$ 인 곳에서는 길이 $h$ 의 구간에 든 확률이 $fh$ 이므로, 비율의 차 $0.06$ 을 밀도 $f$ 로 나눠야 값의 차가 된다. 비율 $F_n(\xi)$ 은 독립인 지시함수의 평균이므로, 중앙값의 오차가 평균의 오차로 적힌다.

# 정의

$X_1,\dots,X_n$ 이 분포함수 $F$ 에서 독립으로 뽑은 표본이고 $F_n(x)=\frac1n\sum_i\mathbf 1\lbrack X_i\le x\rbrack$ 은 경험분포함수다. $0\lt p\lt 1$ 에 대해 $\xi_p$ 는 $F(\xi_p)=p$ 인 [분위수](quantiles.md)이고, $\hat\xi\_{p,n}$ 은 표본의 $p$ 분위수, 곧 $\lceil np\rceil$ 번째 [순서통계량](order-statistics.md)이다.

$F$ 가 $\xi_p$ 근처에서 두 번 미분가능하고 $f(\xi_p)=F'(\xi_p)\gt 0$ 일 때 다음 식을 **Bahadur 표현** 이라 한다.

$$
\hat\xi\_{p,n}=\xi_p+\frac{p-F_n(\xi_p)}{f(\xi_p)}+R_n
$$

오른쪽 둘째 항은 독립인 $(p-\mathbf 1\lbrack X_i\le\xi_p\rbrack)/f(\xi_p)$ 의 평균이다. 직관 절에서는 $p=1/2$, $f=1$, $F_n(1/2)=0.56$ 이고 둘째 항이 $-0.06$ 이다.

# 성질

## 나머지의 크기

정리(Bahadur)[^1]. 위 조건에서 $R_n=O(n^{-3/4}(\log n)^{3/4})$ 이 확률 $1$ 로 성립한다[^3].

둘째 항은 크기가 $n^{-1/2}$ 이므로 나머지는 그보다 차수가 작다. Kiefer 는 나머지의 정확한 차수가 $n^{-3/4}(\log\log n)^{3/4}$ 임을 보였다[^2].

증명의 요지. $\vert x-\xi_p\vert\le Cn^{-1/2}\sqrt{\log n}$ 인 구간에서 $F_n(x)-F_n(\xi_p)$ 와 $F(x)-F(\xi_p)$ 의 차를 잰다. 이 차는 길이 $n^{-1/2}\sqrt{\log n}$ 인 구간에 떨어진 표본 수의 요동이어서 표준편차가 $n^{-3/4}(\log n)^{1/4}$ 정도이고, 구간을 잘게 나눈 격자에서 Bernstein 꼴의 꼬리를 합하면 $n^{-3/4}(\log n)^{3/4}$ 가 나온다. $F_n(\hat\xi\_{p,n})$ 이 $p$ 와 $1/n$ 안에서 같다는 것과 $F$ 의 Taylor 전개를 합치면 표현이 나온다.

## 표본 분위수의 극한정리

$\mathbf 1\lbrack X_i\le\xi_p\rbrack$ 의 분산은 $p(1-p)$ 이므로, 둘째 항에 [중심극한정리](central-limit-theorem.md)를 쓰면 다음이 나온다.

$$
\sqrt n(\hat\xi\_{p,n}-\xi_p)\to N\Bigl(0,\frac{p(1-p)}{f(\xi_p)^2}\Bigr)
$$

순서통계량 문서의 표본 분위수 극한분포와 같은 결과다. 분위수 여럿을 함께 보면, $p\le q$ 에서 $\mathbf 1\lbrack X\le\xi_p\rbrack$ 와 $\mathbf 1\lbrack X\le\xi_q\rbrack$ 의 공분산이 $p(1-q)$ 이므로 극한은 공분산이 $p(1-q)/(f(\xi_p)f(\xi_q))$ 인 다변량 정규분포다. 같은 식에 [반복로그 법칙](law-of-iterated-logarithm.md)을 쓰면 표본 분위수의 반복로그 법칙이 나온다.

# 활용

- L 통계량. 순서통계량의 가중합으로 만든 [절사평균](trimmed-mean.md) 같은 통계량을 Bahadur 표현으로 독립인 항의 평균으로 바꿔 극한분포를 구한다[^3].
- [분위수 회귀](quantile-regression.md). 회귀 분위수에도 같은 꼴의 표현이 있고, 계수 추정량의 점근 정규성과 표준오차 계산에 쓴다.
- 위험 측도의 추정. 손실 분포의 99% 분위수로 정의되는 위험값을 표본 분위수로 추정할 때 신뢰구간의 폭을 밀도 $f(\xi_p)$ 와 $p(1-p)$ 로 계산한다.

[^1]: R. R. Bahadur, "A note on quantiles in large samples", Annals of Mathematical Statistics 37 (1966), 577–580.
[^2]: J. Kiefer, "On Bahadur's representation of sample quantiles", Annals of Mathematical Statistics 38 (1967), 1323–1342.
[^3]: R. J. Serfling, *Approximation Theorems of Mathematical Statistics*, Wiley (1980), 2.5 절, 8 장.

# 연관 문서

## 선수지식

- [순서통계량](order-statistics.md)
- [분위수](quantiles.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
