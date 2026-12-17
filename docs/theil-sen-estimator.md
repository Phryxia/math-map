# Theil–Sen 추정량

# 개요

**Theil–Sen 추정량(Theil–Sen estimator)** 은 점 두 개를 이은 직선의 기울기를 모든 점 쌍에 대해 구하고, 그 기울기들의 중앙값을 회귀 직선의 기울기로 삼는 방법이다. 점 $(1,2), (2,4), (3,5), (4,7)$ 은 기울기 약 $1.6$ 의 직선 근처에 있는데, 다섯째 점이 $(5,30)$ 으로 잘못 적히면 최소제곱 직선의 기울기는 $5.9$ 로 뛴다. 이 추정량은 열 개의 쌍별 기울기 가운데 가운데 값 $2$ 를 쓰므로, 점 하나가 크게 틀려도 기울기가 끌려가지 않는다.

# 직관

다섯 점 $(1,2)$, $(2,4)$, $(3,5)$, $(4,7)$, $(5,30)$ 에서 두 점을 고르는 방법은 열 가지이고, 각 쌍을 이은 직선의 기울기를 크기순으로 놓으면 1, 1.5, 1.5, 1.67, 2, 2, 7, 8.67, 12.5, 23 이다.

$(5,30)$ 을 포함한 네 쌍의 기울기 $7, 8.67, 12.5, 23$ 이 모두 위쪽 끝으로 갔다. 가운데 두 값은 $2$ 와 $2$ 이므로 기울기 추정값은 $2$ 다.

절편은 각 점에서 $y-2x$ 를 계산한 $0, 0, -1, -1, 20$ 의 중앙값 $0$ 으로 정한다. 직선 $y=2x$ 는 처음 네 점을 지나거나 $1$ 만큼 비켜 가고, 다섯째 점만 멀리 떨어뜨린다.

[선형회귀](linear-regression.md)의 최소제곱 직선은 $y=5.9x-8.1$ 이다. 잔차의 제곱을 더하면 $(5,30)$ 의 잔차 하나가 합을 지배하므로, 직선이 그 점 쪽으로 기울어 다른 네 점 모두에서 멀어진다.

# 정의

점 $(x_1,y_1),\dots,(x_n,y_n)$ 의 $x_i$ 가 서로 다르다고 하자. $i\lt j$ 인 쌍마다 기울기 $S_{ij}=(y_j-y_i)/(x_j-x_i)$ 를 둔다. **Theil–Sen 기울기** 는 $\binom n2$ 개의 $S_{ij}$ 의 중앙값 $\hat\beta$ 이고, 절편은 $y_i-\hat\beta x_i$ 의 중앙값 $\hat\alpha$ 다[^1][^2].

직관 절의 예에서 $\hat\beta=2$, $\hat\alpha=0$ 이다. $x$ 가 같은 쌍은 기울기가 정의되지 않으므로 뺀다.

# 성질

## Kendall 타우와 맺는 관계

잔차 $y_i-bx_i$ 와 $x_i$ 사이의 Kendall 타우 $\tau(b)$ 는 $S_{ij}\gt b$ 인 쌍의 수에서 $S_{ij}\lt b$ 인 쌍의 수를 뺀 값에 비례한다. 쌍 $(i,j)$ 에서 잔차의 차는 $(x_j-x_i)(S_{ij}-b)$ 이므로, $x$ 의 순서와 잔차의 순서가 같은 것과 $S_{ij}\gt b$ 가 같다. $\hat\beta$ 는 $\tau(b)=0$ 이 되는 $b$, 곧 잔차가 $x$ 와 [순위상관](rank-correlation.md)을 갖지 않게 하는 기울기다.

이것은 [Hodges–Lehmann 추정량](hodges-lehmann-estimator.md)이 순위합 검정을 뒤집은 것과 같은 구성이다. 같은 방식으로 Kendall 타우의 귀무분포에서 $S_{ij}$ 의 두 순서통계량 사이를 기울기의 신뢰구간으로 얻는다.

## 붕괴점

$x$ 가 고르게 퍼져 있을 때 기울기의 점근 [붕괴점](breakdown-point.md)은 $1-1/\sqrt2\approx 0.293$ 이다. 오염된 점의 비율이 $\varepsilon$ 이면 깨끗한 두 점으로 만든 쌍의 비율은 약 $(1-\varepsilon)^2$ 이고, 이것이 절반 이상이면 중앙값이 깨끗한 기울기들 사이에 머문다.

A. F. Siegel 의 반복 중앙값(repeated median)은 점마다 그 점을 지나는 기울기의 중앙값을 먼저 구하고 그 값들의 중앙값을 다시 취해 붕괴점을 $1/2$ 로 올린다[^3].

## 일치성

오차가 독립이고 분포가 같으며 연속이면 $\hat\beta$ 는 참 기울기의 일치 추정량이고 점근 정규다[^2]. 오차의 분산이 유한할 필요가 없으므로, 꼬리가 두꺼운 오차에서도 쓸 수 있다.

# 활용

- 추세 추정. 기후, 수질, 대기 측정값의 연간 변화율을 Mann–Kendall 추세 검정과 함께 Sen 기울기로 보고한다. 측정 오류나 극단값 몇 개가 추세를 바꾸지 못한다.
- 측정 기기 비교. 두 기기로 잰 값의 관계를 직선으로 맞출 때, 이상한 측정값에 끌리지 않는 기울기로 쓴다.
- 강건 회귀의 출발값. 반복 가중 최소제곱처럼 초기값에 민감한 강건 회귀 알고리즘의 첫 직선으로 쓴다.

[^1]: H. Theil, "A rank-invariant method of linear and polynomial regression analysis", *Proceedings of the Royal Netherlands Academy of Sciences* 53 (1950), 386–392.

[^2]: P. K. Sen, "Estimates of the regression coefficient based on Kendall's tau", *Journal of the American Statistical Association* 63 (1968), 1379–1389.

[^3]: A. F. Siegel, "Robust regression using repeated medians", *Biometrika* 69 (1982), 242–244.

# 연관 문서

## 선수지식

- [선형회귀](linear-regression.md)
- [Hodges–Lehmann 추정량](hodges-lehmann-estimator.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
