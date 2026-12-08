# 평균 이동

# 개요

**평균 이동(mean shift)** 은 점마다 주위 창 안의 자료의 평균으로 옮기기를 되풀이해, 자료가 가장 빽빽한 곳으로 점을 모으는 반복 절차다. 수직선 위의 자료 $1,2,3,10,11$ 은 눈으로 보면 두 무리지만, [k 평균 군집화](k-means.md)는 무리의 수 $2$ 를 미리 알려 주어야 한다. 평균 이동은 각 자료점에서 출발해 옮기기를 되풀이하고, 같은 자리에 멈춘 점들을 한 무리로 묶어 무리의 수를 자료에서 정한다.

# 직관

자료 $1,2,3,10,11$ 에서 반폭 $3$ 인 창을 쓴다. $2.5$ 에서 출발하면 창 $\lbrack -0.5,5.5\rbrack$ 에 $1,2,3$ 이 들어 평균은 $2$ 다. $2$ 로 옮기면 창 $\lbrack -1,5\rbrack$ 에 같은 세 점이 들어 평균이 다시 $2$ 이므로 멈춘다.

$9$ 에서 출발하면 창 $\lbrack 6,12\rbrack$ 에 $10,11$ 이 들어 $10.5$ 로 옮기고, 거기서 창 $\lbrack 7.5,13.5\rbrack$ 의 평균도 $10.5$ 라서 멈춘다. 자료점 다섯 개에서 출발해도 멈추는 자리는 $2$ 와 $10.5$ 두 곳뿐이고, 이것이 두 무리다.

창의 한쪽에 자료가 많으면 평균이 그쪽으로 치우치므로, 창 안의 평균으로 옮기면 자료가 더 많은 쪽으로 간다. 그래서 멈추는 자리는 자료로 그린 [핵밀도추정](kernel-density-estimation.md)의 봉우리다.

# 정의

## 평균 이동 벡터

$\mathbb R^d$ 의 자료 $x_1,\dots,x_n$ 과 띠폭 $h\gt 0$, 그리고 $\lbrack 0,\infty)$ 위에서 음이 아니고 증가하지 않는 함수 $g$ 를 정한다. 점 $y$ 의 **평균 이동 벡터(mean shift vector)** 는 다음이다.

$$
m(y)=\frac{\sum_{i=1}^ng\bigl(\Vert(y-x_i)/h\Vert^2\bigr)\thinspace x_i}{\sum_{i=1}^ng\bigl(\Vert(y-x_i)/h\Vert^2\bigr)}-y
$$

첫 항은 $x_i$ 들을 $y$ 와의 거리로 가중한 평균이다. $g$ 가 $\lbrack 0,1\rbrack$ 에서 $1$ 이고 그 밖에서 $0$ 이면 반지름 $h$ 인 공 안의 자료의 평균이다. 직관 절은 이 $g$ 와 $h=3$ 인 경우이고, $m(2.5)=-0.5$, $m(9)=1.5$ 다.

## 반복

**평균 이동 절차(mean shift procedure)** 는 출발점 $y_0$ 에서 $y_{t+1}=y_t+m(y_t)$ 를 되풀이한다. 모든 자료점에서 출발해 멈춘 자리가 가까운 것끼리 한 무리로 묶는다.

```javascript
function meanShift(points, h, g, tol) {
  return points.map(start => {
    let y = start
    for (;;) {
      let wsum = 0
      let next = y.map(() => 0)
      for (const x of points) {
        const w = g(squaredDistance(y, x) / (h * h))
        wsum += w
        next = next.map((v, k) => v + w * x[k])
      }
      next = next.map(v => v / wsum)
      if (squaredDistance(next, y) < tol * tol) return next   // 멈춘 자리
      y = next
    }
  })
}
```

# 성질

## 밀도의 기울기와의 관계

$k$ 를 $k'=-g$ 인 함수로 두고, 핵 $K(u)=c_k\thinspace k(\Vert u\Vert^2)$ 와 $G(u)=c_g\thinspace g(\Vert u\Vert^2)$ 로 만든 핵밀도추정을 $\hat f_K$, $\hat f_G$ 라 한다. $c_k,c_g$ 는 넓이를 $1$ 로 맞추는 상수다. 그러면 다음이 성립한다[^1].

$$
m(y)=\frac{h^2c_g}{2c_k}\cdot\frac{\nabla\hat f_K(y)}{\hat f_G(y)}
$$

평균 이동 벡터는 $\hat f_K$ 의 기울기 방향이고, 밀도 $\hat f_G$ 가 작은 곳에서는 크게, 큰 곳에서는 작게 움직인다. 공 안의 평균을 쓰는 $g$ 에 대응하는 $K$ 는 Epanechnikov 핵이고, $g(r)=e^{-r/2}$ 이면 $K$ 와 $G$ 가 모두 정규 핵이다.

증명. $\hat f_K(y)=\frac{c_k}{nh^d}\sum_ik(\Vert(y-x_i)/h\Vert^2)$ 를 미분하면 다음이 나온다.

$$
\nabla\hat f_K(y)=\frac{2c_k}{nh^{d+2}}\sum_i(x_i-y)\thinspace g\bigl(\Vert(y-x_i)/h\Vert^2\bigr)
$$

합을 $\sum_ig_i$ 로 나누어 곱하면 $\sum_ig_i\cdot m(y)$ 이고, $\sum_ig_i=nh^d\hat f_G(y)/c_g$ 이다.

## 밀도의 증가

정리(Comaniciu–Meer)[^1]. $k$ 가 볼록이고 감소하면, 평균 이동 절차의 점열에서 $\hat f_K(y_t)$ 는 증가하고 수렴한다.

증명의 요지. $k$ 가 볼록이므로 $k(b)\ge k(a)+k'(a)(b-a)$ 다. 이것을 $a=\Vert(y_t-x_i)/h\Vert^2$, $b=\Vert(y_{t+1}-x_i)/h\Vert^2$ 에 쓰고 $i$ 에 대해 더하면, $y_{t+1}$ 이 $g_i$ 로 가중한 제곱거리 합의 최소점이라는 사실에서 $\hat f_K(y_{t+1})-\hat f_K(y_t)\ge 0$ 이 나온다. $\hat f_K$ 는 유계이므로 증가열이 수렴한다.

이 논법은 $\hat f_K$ 를 $y_t$ 에서 아래로 받치는 이차함수를 만들고 그 최대점으로 옮기는 것이다. [기댓값 최대화 알고리즘](em-algorithm.md)처럼 아래 한계를 차례로 올리는 절차의 한 예다. 점열 $y_t$ 자체가 한 점으로 수렴하는지는 밀도의 증가만으로는 나오지 않고 핵과 자료에 대한 조건이 더 필요하다.

## 띠폭과 무리의 수

$h$ 를 키우면 핵밀도추정의 봉우리가 합쳐져 무리가 줄고, 줄이면 늘어난다. 직관 절에서 $h$ 가 $7$ 이상이면 $3$ 에서 출발한 창에 $10$ 이 들어오고, 출발점에 따라 멈추는 자리가 하나로 모일 수 있다. 무리의 수 대신 $h$ 를 정하는 문제가 되고, $h$ 는 핵밀도추정의 띠폭 선택 방법으로 고른다.

# 활용

- 영상 분할. 화소를 위치 좌표와 색 좌표를 이어 붙인 점으로 두고 평균 이동으로 모으면, 가깝고 색이 비슷한 화소들이 한 조각이 된다[^1].
- 물체 추적. 앞 프레임에서 찾은 물체의 색 분포와 가장 비슷한 창을, 평균 이동으로 유사도의 기울기를 따라 올라가 다음 프레임에서 찾는다.
- [k 평균 군집화](k-means.md)와의 비교. k 평균은 무리의 수를 받고 무리마다 평균을 하나 두지만, 평균 이동은 띠폭을 받고 무리의 모양을 가정하지 않는다. 계산량은 매 반복에서 모든 쌍의 거리를 재므로 $n^2$ 에 비례한다.

[^1]: D. Comaniciu, P. Meer, "Mean shift: a robust approach toward feature space analysis", IEEE Transactions on Pattern Analysis and Machine Intelligence 24 (2002), 603–619, https://doi.org/10.1109/34.1000236

# 연관 문서

## 선수지식

- [핵밀도추정](kernel-density-estimation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #statistics #optimization
