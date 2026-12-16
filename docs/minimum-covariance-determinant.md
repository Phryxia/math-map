# 최소 공분산 행렬식 추정량

# 개요

**최소 공분산 행렬식 추정량(minimum covariance determinant estimator, MCD)** 은 여러 변수의 자료에서 절반 남짓한 관측값으로 가장 좁게 모이는 묶음을 골라, 그 묶음의 평균과 공분산행렬로 자료 전체의 중심과 퍼짐을 추정하는 방법이다. 평면 위 점 여섯 가운데 넷이 한 변 $1$ 인 정사각형의 꼭짓점이고 둘이 멀리 떨어져 있으면, 여섯 점의 평균은 정사각형 밖으로 끌려가고 떨어진 두 점도 평균에서 잰 거리가 다른 점들과 비슷하다.

MCD 는 공분산행렬의 [행렬식](determinants.md)이 가장 작은 네 점, 곧 정사각형을 골라 중심과 퍼짐을 정하므로 떨어진 두 점이 그 기준에서 멀리 나타난다.

# 직관

점 여섯 $(1,1)$, $(2,1)$, $(1,2)$, $(2,2)$, $(8,0)$, $(9,1)$ 이 있다. 여섯 점의 평균은 $(3.83,1.17)$ 로 정사각형 밖에 있다. 여섯 점의 [공분산](covariance.md)행렬을 $S$ 라 할 때 각 점 $x$ 와 평균 $m$ 의 거리를 $\sqrt{(x-m)^{\mathsf T}S^{-1}(x-m)}$ 로 재면 정사각형의 네 점은 $1.33$, $0.95$, $1.22$, $1.25$ 이고 떨어진 두 점은 $1.71$, $1.83$ 이다. 떨어진 두 점이 공분산행렬을 자기 쪽으로 늘여 놓았으므로 그 행렬로 잰 거리에서 두 점이 두드러지지 않는다.

평균과 공분산을 여섯 점 전부로 계산해서 막혔으니, 점의 일부만으로 계산한다. 여섯 점 가운데 넷을 고르는 방법 $15$ 가지마다 네 점의 공분산행렬의 행렬식을 구하면 정사각형의 네 점이 $0.0625$ 로 가장 작고, 그다음이 $1.03$ 이다. 행렬식은 네 점을 감싸는 타원의 넓이의 제곱에 비례하므로, 가장 좁게 모인 넷이 정사각형이다.

정사각형 네 점의 평균은 $(1.5,1.5)$ 이고 공분산행렬은 대각 성분이 $0.25$ 인 대각행렬이다. 이 평균과 행렬로 다시 재면 정사각형의 네 점은 모두 $1.41$ 이고, $(8,0)$ 은 $13.3$, $(9,1)$ 은 $15.0$ 이다. 떨어진 두 점이 다른 점보다 열 배쯤 멀리 나타난다.

# 정의

## Mahalanobis 거리

$\mathbb R^p$ 의 점 $x$ 와 중심 $m$, 양의 정부호 행렬 $S$ 에 대해 다음 값을 **Mahalanobis 거리(Mahalanobis distance)** 라 한다.

$$
d_S(x,m)=\sqrt{(x-m)^{\mathsf T}S^{-1}(x-m)}
$$

$S$ 가 단위행렬이면 Euclid 거리다. 직관 절의 두 거리 목록은 여섯 점의 평균과 공분산, 정사각형 네 점의 평균과 공분산으로 잰 Mahalanobis 거리다.

## MCD 추정량

관측값 $x_1,\dots,x_n\in\mathbb R^p$ 와 정수 $h$ 를 둔다. 크기 $h$ 인 부분집합 $H$ 마다 표본평균과 표본공분산행렬을 다음 두 식으로 둔다.

$$
\begin{gathered}
\bar x_H=\frac1h\sum x_i\cr
S_H=\frac1h\sum(x_i-\bar x_H)(x_i-\bar x_H)^{\mathsf T}
\end{gathered}
$$

두 합은 $i\in H$ 에 걸친다. $\det S_H$ 가 가장 작은 $H$ 를 $H^\ast$ 라 할 때, MCD 위치 추정량은 $\bar x_{H^\ast}$ 이고 MCD 산포 추정량은 $c\thinspace S_{H^\ast}$ 다[^1]. 상수 $c$ 는 자료가 다변량 정규분포일 때 산포 추정량이 공분산행렬로 수렴하게 맞추는 배율이다. $h$ 는 보통 $\lfloor(n+p+1)/2\rfloor$ 로 잡는다. 직관 절은 $n=6$, $p=2$, $h=4$ 이고 $c=1$ 로 계산했다.

## 산포 추정량의 붕괴점

산포 추정량은 바꾼 관측값 때문에 가장 큰 고윳값이 한없이 커지거나 가장 작은 고윳값이 $0$ 으로 가면 무너졌다고 한다. 이것으로 [붕괴점](breakdown-point.md)의 정의를 위치와 산포의 쌍에 쓴다.

# 성질

## 아핀 동변성

가역행렬 $A$ 와 벡터 $b$ 로 자료를 $Ax_i+b$ 로 바꾸면 MCD 위치 추정량은 $A\bar x_{H^\ast}+b$, 산포 추정량은 $AcS_{H^\ast}A^{\mathsf T}$ 로 바뀐다. 증명은 바꾼 자료에서 부분집합 $H$ 의 공분산행렬이 $AS_HA^{\mathsf T}$ 이고 그 행렬식이 $(\det A)^2\det S_H$ 라는 데서 시작한다. 모든 $H$ 에 같은 양수를 곱하므로 행렬식이 가장 작은 부분집합은 그대로 $H^\ast$ 다.

그래서 Mahalanobis 거리 $d_{cS_{H^\ast}}(x_i,\bar x_{H^\ast})$ 는 단위를 바꾸거나 축을 돌려도 같다.

## 붕괴점

관측값 가운데 어느 $p+1$ 개도 한 초평면 위에 있지 않으면, $h=\lfloor(n+p+1)/2\rfloor$ 인 MCD 의 유한 표본 붕괴점은 $\lfloor(n-p+1)/2\rfloor/n$ 이다[^2]. 아핀 동변인 산포 추정량의 붕괴점은 이 값을 넘지 못하므로 MCD 는 그 가운데 가장 큰 붕괴점을 갖는다[^3].

증명은 바꾼 관측값이 $n-h$ 개 이하이면 원래 관측값만으로 된 크기 $h$ 의 부분집합이 남는다는 데서 시작한다. 그 행렬식이 바꾼 값과 상관없는 상한이 된다. 바꾼 점을 넣은 부분집합은 행렬식이 이 상한 이하여야 MCD 가 고르므로 큰 고윳값이 유계로 남는다. 일반 위치 가정으로 원래 점 $p+1$ 개 이상이 든 부분집합의 행렬식에 양의 하한이 있어 작은 고윳값도 $0$ 으로 가지 않는다.

직관 절은 $n=6$, $p=2$ 라서 붕괴점이 $2/6$ 이다. 떨어진 두 점을 정사각형의 두 꼭짓점과 한 직선 위에 놓으면 그 네 점의 행렬식이 $0$ 이 되어 MCD 가 그 넷을 고르고, 산포 추정량의 작은 고윳값이 $0$ 이 된다.

## 점근 성질

관측값을 타원 대칭 분포에서 독립으로 뽑으면 MCD 위치 추정량은 $n^{-1/2}$ 의 속도로 수렴하고 점근 정규분포를 따른다[^4]. 같은 비율의 점을 담는 가장 작은 부피의 타원으로 정하는 최소 부피 타원 추정량(minimum volume ellipsoid estimator)은 붕괴점이 같지만 $n^{-1/3}$ 의 속도로 수렴한다.

$q_\alpha$ 를 자유도 $p$ 인 [카이제곱 분포](chi-squared-distribution.md)의 $\alpha$ 분위수, $F_{p+2}$ 를 자유도 $p+2$ 인 카이제곱 분포의 분포함수라 하자. 정규분포에서 $h/n=\alpha$ 일 때 배율은 다음 값이다.

$$
c=\frac{\alpha}{F_{p+2}(q_\alpha)}
$$

## 집중 단계

크기 $h$ 인 부분집합 $H_1$ 에서 $\bar x_{H_1}$ 과 $S_{H_1}$ 을 구하고, 이것으로 잰 Mahalanobis 거리가 가장 작은 관측값 $h$ 개를 $H_2$ 라 한다. 그러면 $\det S_{H_2}\le\det S_{H_1}$ 이고, 등호는 $S_{H_2}=S_{H_1}$ 일 때뿐이다. 이 과정을 **집중 단계(concentration step, C-step)** 라 한다[^5].

증명은 $H_1$ 의 거리 제곱의 합이 $\mathrm{tr}(S_{H_1}^{-1}hS_{H_1})=hp$ 라는 데서 시작한다. $H_2$ 는 거리가 가장 작은 $h$ 개이므로 그 합이 $hp$ 이하다. $H_2$ 를 $\bar x_{H_1}$ 둘레로 잰 공분산행렬을 $T$ 라 하면 $\mathrm{tr}(S_{H_1}^{-1}T)\le p$ 이고, $S_{H_1}^{-1}T$ 의 고윳값에 [산술-기하 평균 부등식](am-gm-inequality.md)을 쓰면 $\det T\le\det S_{H_1}$ 이다. 자기 평균 둘레로 잰 $S_{H_2}$ 는 다음 식처럼 $T$ 에서 양의 준정부호 행렬을 뺀 것이므로 $\det S_{H_2}\le\det T$ 다.

$$
S_{H_2}=T-(\bar x_{H_2}-\bar x_{H_1})(\bar x_{H_2}-\bar x_{H_1})^{\mathsf T}
$$

부분집합이 $\binom nh$ 개라서 전부 비교할 수 없으므로, FAST-MCD 알고리즘은 관측값 $p+1$ 개로 만든 무작위 출발점 여러 개에서 집중 단계를 행렬식이 멈출 때까지 되풀이하고 가장 작은 결과를 고른다[^5].

```javascript
// X: n 개의 p 차원 점, h: 부분집합 크기
function concentrate(X, H, h) {
  while (true) {
    const m = mean(H.map((i) => X[i]));
    const S = covariance(H.map((i) => X[i]), m);
    const Sinv = inverse(S);
    const d2 = X.map((x) => quadForm(Sinv, sub(x, m)));
    const next = argsortAscending(d2).slice(0, h);
    if (det(covariance(next.map((i) => X[i]))) >= det(S)) return H;
    H = next;
  }
}
```

# 활용

- 이상치 탐지. MCD 의 평균과 산포로 잰 Mahalanobis 거리의 제곱을 자유도 $p$ 인 카이제곱 분포의 $0.975$ 분위수와 비교해 넘는 관측값을 이상치 후보로 표시한다. 직관 절에서 그 기준은 거리 $2.72$ 이고, 여섯 점 전부로 잰 거리로는 아무 점도 넘지 않지만 MCD 로 잰 거리로는 떨어진 두 점이 넘는다.
- 재가중. 이상치 후보를 뺀 관측값으로 평균과 공분산행렬을 다시 계산하면 붕괴점을 유지하면서 정규분포일 때 효율이 오른다.
- 강건 [주성분 분석](principal-component-analysis.md). 표본공분산행렬 대신 MCD 산포 추정량의 고유벡터로 주성분을 정한다.
- 강건 판별 분석과 회귀. 판별 분석의 집단별 공분산행렬과, 설명변수와 반응을 함께 둔 공분산행렬로 쓰는 회귀 계수를 MCD 로 추정한다.

[^1]: P. J. Rousseeuw, "Least median of squares regression", *Journal of the American Statistical Association* 79 (1984), 871–880.
[^2]: H. P. Lopuhaä and P. J. Rousseeuw, "Breakdown points of affine equivariant estimators of multivariate location and covariance matrices", *Annals of Statistics* 19 (1991), 229–248.
[^3]: P. L. Davies, "Asymptotic behaviour of S-estimates of multivariate location parameters and dispersion matrices", *Annals of Statistics* 15 (1987), 1269–1292.
[^4]: R. W. Butler, P. L. Davies, and M. Jhun, "Asymptotics for the minimum covariance determinant estimator", *Annals of Statistics* 21 (1993), 1385–1400.
[^5]: P. J. Rousseeuw and K. Van Driessen, "A fast algorithm for the minimum covariance determinant estimator", *Technometrics* 41 (1999), 212–223.

# 연관 문서

## 선수지식

- [붕괴점](breakdown-point.md)
- [공분산](covariance.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #optimization #linear_algebra
