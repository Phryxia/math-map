# Hodges–Lehmann 추정량

# 개요

**Hodges–Lehmann 추정량(Hodges–Lehmann estimator)** 은 두 집단에서 값을 하나씩 뽑아 만든 모든 차이의 중앙값으로 두 집단의 차이를 추정하는 방법이다. 진통제 집단 $7, 9, 12$ 시간과 가짜 약 집단 $2, 3, 5, 8$ 시간을 비교할 때 평균의 차는 약 $4.83$ 이지만, $12$ 가 $120$ 으로 잘못 적히면 평균의 차는 $40.83$ 으로 뛴다. 이 추정량은 열두 개의 차이를 모두 계산해 가운데 값을 쓰므로 $4.5$ 에서 $5.5$ 로만 움직이고, 순위합 검정이 차이가 없다고 볼 만한 이동량의 가운데를 고른다.

# 직관

진통제 집단 $X$ 의 값 $7, 9, 12$ 와 가짜 약 집단 $Y$ 의 값 $2, 3, 5, 8$ 에서 $X_i-Y_j$ 를 모두 계산한다.

|        | Y = 2 | Y = 3 | Y = 5 | Y = 8 |
| ------ | ----- | ----- | ----- | ----- |
| X = 7  | 5     | 4     | 2     | −1    |
| X = 9  | 7     | 6     | 4     | 1     |
| X = 12 | 10    | 9     | 7     | 4     |

열두 값을 크기순으로 놓으면 $-1, 1, 2, 4, 4, 4, 5, 6, 7, 7, 9, 10$ 이고, 가운데 두 값 $4$ 와 $5$ 의 평균 $4.5$ 가 추정값이다.

진통제가 시간을 일정하게 $\Delta$ 만큼 늘린다면, $X$ 에서 $\Delta$ 를 뺀 값은 $Y$ 와 분포가 같다. [Wilcoxon 순위합 검정](wilcoxon-rank-sum-test.md)의 $U$ 는 $X_i-\Delta\gt Y_j$ 인 쌍의 개수, 곧 차이 $X_i-Y_j$ 가운데 $\Delta$ 보다 큰 것의 개수다. 두 분포가 같을 때 $U$ 의 평균은 쌍의 수의 절반인 $6$ 이므로, $U$ 를 $6$ 으로 만드는 $\Delta$ 가 차이들의 중앙값 $4.5$ 다.

$12$ 가 $120$ 으로 적히면 표의 마지막 줄이 $118, 117, 115, 112$ 로 바뀐다. 크기순으로 −1, 1, 2, 4, 4, 5, 6, 7, 112, 115, 117, 118 이 되어 추정값은 $5.5$ 다. 큰 값 넷이 끝으로 갔을 뿐 가운데는 거의 그대로다.

# 정의

## 이동 모형

$X_1,\dots,X_m$ 과 $Y_1,\dots,Y_n$ 은 서로 독립이고, $Y_j$ 는 연속 분포함수 $F$ 를, $X_i$ 는 $F(x-\Delta)$ 를 따른다. $\Delta$ 를 **이동 모수(shift parameter)** 라 한다. 직관 절에서 $\Delta$ 는 진통제가 늘린 시간이다.

## 두 표본 추정량

$mn$ 개의 차이 $D_{ij}=X_i-Y_j$ 의 중앙값, 곧 다음 값을 $\Delta$ 의 **Hodges–Lehmann 추정량** 이라 한다[^1].

$$
\hat\Delta=\mathop{\mathrm{med}}\thinspace(X_i-Y_j)
$$

중앙값은 모든 쌍 $(i,j)$ 에 걸쳐 잡는다. 직관 절의 예에서 $\hat\Delta=4.5$ 다. 정의는 Wilcoxon 순위합 검정을 뒤집은 것이다. 귀무가설 $\Delta=\Delta_0$ 의 검정통계량 $U(\Delta_0)$ 이 귀무분포의 중심 $mn/2$ 에 오는 $\Delta_0$ 가 $\hat\Delta$ 다.

## 한 표본 추정량

대칭인 분포의 중심 $\theta$ 를 추정할 때는 $i\le j$ 인 모든 쌍의 평균 $(X_i+X_j)/2$ 의 중앙값을 쓴다. 이 평균들을 Walsh 평균(Walsh average)이라 한다. 이것은 [Wilcoxon 부호순위 검정](wilcoxon-signed-rank-test.md)을 같은 방식으로 뒤집은 추정량이다.

# 성질

## 신뢰구간

$U$ 의 귀무분포에서 $\Pr(U\le k-1)\le\alpha/2$ 인 가장 큰 $k$ 를 잡으면, 크기순으로 놓은 차이들의 $k$ 번째와 $mn+1-k$ 번째 값 사이가 $\Delta$ 의 신뢰수준 $1-\alpha$ 이상인 [신뢰구간](confidence-intervals.md)이다. $\Delta$ 가 이 구간 밖에 있는 것과 순위합 검정이 $\Delta$ 를 기각하는 것이 같은 사건이다.

## 점근 분산

$m/N\to\lambda\in(0,1)$ 이고 $F$ 의 밀도 $f$ 가 $\int f^2\lt\infty$ 를 만족하면 $\hat\Delta$ 는 점근 정규이고 분산은 다음 값이다[^1].

$$
\mathrm{Var}(\hat\Delta)\approx\Bigl(\frac1m+\frac1n\Bigr)\frac{1}{12\bigl(\int f(x)^2\thinspace dx\bigr)^2}
$$

정규분포 $N(0,\sigma^2)$ 에서는 $\int f^2=1/(2\sigma\sqrt\pi)$ 이므로 분산이 $(1/m+1/n)\pi\sigma^2/3$ 이다. 평균의 차의 분산 $(1/m+1/n)\sigma^2$ 을 이 값으로 나눈 효율은 $3/\pi\approx 0.955$ 다.

## Hodges–Lehmann 하한

분산이 유한한 모든 연속 분포 $F$ 에서, 평균의 차에 대한 $\hat\Delta$ 의 점근 효율 $12\sigma^2(\int f^2)^2$ 은 $108/125=0.864$ 이상이다[^2]. 하한은 포물선 꼴의 밀도에서 나오고, 꼬리가 두꺼운 분포에서는 효율에 상한이 없다.

## 붕괴점

한 표본 추정량의 점근 [붕괴점](breakdown-point.md)은 $1-1/\sqrt2\approx 0.293$ 이다. Walsh 평균의 절반 이상이 오염되지 않은 두 값의 평균이면 중앙값이 유계로 남고, 오염 비율이 $\varepsilon$ 일 때 오염되지 않은 쌍의 비율은 약 $(1-\varepsilon)^2$ 이다.

# 활용

- 임상 비교. 두 치료의 효과 차이를 Mann–Whitney 검정과 함께 보고할 때, 순위 검정과 같은 가정에서 나온 차이의 추정값과 신뢰구간으로 쓴다.
- 짝지은 자료. 같은 사람의 전후 차이에 한 표본 추정량을 쓰면, 차이 몇 개가 크게 틀려도 추정값이 크게 움직이지 않는다.
- 기울기 추정. 회귀 직선의 기울기를 모든 점 쌍의 기울기의 중앙값으로 추정하는 [Theil–Sen 추정량](theil-sen-estimator.md)이 같은 생각을 회귀에 옮긴 것이다.

[^1]: J. L. Hodges, E. L. Lehmann, "Estimates of location based on rank tests", *Annals of Mathematical Statistics* 34 (1963), 598–611.

[^2]: J. L. Hodges, E. L. Lehmann, "The efficiency of some nonparametric competitors of the t-test", *Annals of Mathematical Statistics* 27 (1956), 324–335.

# 연관 문서

## 선수지식

- [Wilcoxon 순위합 검정](wilcoxon-rank-sum-test.md)
- [Wilcoxon 부호순위 검정](wilcoxon-signed-rank-test.md)

## 더 알아보기

- [Theil–Sen 추정량](theil-sen-estimator.md)

#statistics #probability
