# Bézier 곡선

# 개요

**Bézier 곡선(Bézier curve)** 은 점 몇 개를 찍고 그 점들의 가중평균으로 그리는 다항식 곡선이다. 그림 프로그램에서 $(0,0)$ 과 $(2,0)$ 을 잇는 둥근 아치를 그리면서 가운데 점 $(1,2)$ 를 손잡이로 삼아 아치의 높이와 기울기를 조절하고 싶다고 하자. [다항식 보간](polynomial-interpolation.md)은 세 점을 모두 지나는 곡선을 주지만, 여기서는 끝점 둘만 지나고 가운데 점은 곡선을 끌어당기기만 하면 된다. Bézier 곡선은 점들을 잇는 선분을 같은 비율로 나누는 일을 되풀이해 그 곡선을 만든다.

# 직관

세 점 $P_0=(0,0)$, $P_1=(1,2)$, $P_2=(2,0)$ 을 차례로 이은 꺾은선을 놓는다. $0$ 과 $1$ 사이의 수 $t$ 를 하나 정하고, 선분 $P_0P_1$ 과 $P_1P_2$ 를 각각 $t:(1-t)$ 로 나누는 점을 찍는다.

$$
Q_0=(1-t)P_0+tP_1=(t,2t),\qquad Q_1=(1-t)P_1+tP_2=(1+t,2-2t)
$$

두 점을 이은 선분을 다시 $t:(1-t)$ 로 나누는 점을 $B(t)$ 라 한다.

$$
B(t)=(1-t)Q_0+tQ_1=(2t,\thinspace 4t-4t^2)
$$

$t=1/2$ 이면 $Q_0=(0.5,1)$, $Q_1=(1.5,1)$ 이고 $B(1/2)=(1,1)$ 이다. $t$ 를 $0$ 에서 $1$ 까지 움직이면 $B(t)$ 는 $(0,0)$ 에서 출발해 $(1,1)$ 을 지나 $(2,0)$ 에 닿는다. $x=2t$ 로 두면 $y=2x-x^2$ 이므로 이 곡선은 포물선이다. 곡선의 가장 높은 점은 높이 $1$ 이고 가운데 점의 높이 $2$ 의 절반이다.

$Q_0$ 과 $Q_1$ 을 대입해 전개하면 세 점의 가중합이 나온다.

$$
B(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2
$$

세 무게 $(1-t)^2$, $2t(1-t)$, $t^2$ 은 음이 아니고 더하면 $1$ 이다.

# 정의

## Bernstein 기저

$n$ 차 **Bernstein 기저 다항식(Bernstein basis polynomial)** 은 다음이다.

$$
b_{k,n}(t)=\binom nk t^k(1-t)^{n-k},\qquad k=0,1,\dots,n
$$

직관 절의 세 무게는 $n=2$ 의 $b_{0,2}$, $b_{1,2}$, $b_{2,2}$ 다.

## Bézier 곡선

평면이나 공간의 점 $P_0,\dots,P_n$ 을 **제어점(control point)** 이라 하고, 이들을 차례로 이은 꺾은선을 **제어 다각형(control polygon)** 이라 한다. 제어점이 정하는 $n$ 차 Bézier 곡선은 다음 곡선이다.

$$
B(t)=\sum_{k=0}^{n}b_{k,n}(t)\thinspace P_k,\qquad 0\le t\le 1
$$

직관 절의 아치는 제어점 $(0,0),(1,2),(2,0)$ 의 $2$ 차 Bézier 곡선이다. $n=3$ 인 것을 3차 Bézier 곡선이라 하고, 제어점 넷 가운데 가운데 둘이 손잡이다.

## de Casteljau 알고리즘

**de Casteljau 알고리즘(de Casteljau's algorithm)** 은 직관 절의 나누기를 $n$ 단계 되풀이해 $B(t)$ 를 계산한다. $P_k^{(0)}=P_k$ 로 두고 $r=1,\dots,n$ 에 대해 다음을 계산하면 $B(t)=P_0^{(n)}$ 이다.

$$
P_k^{(r)}=(1-t)P_k^{(r-1)}+tP_{k+1}^{(r-1)},\qquad k=0,\dots,n-r
$$

```javascript
// points: 제어점 배열, 각 점은 좌표 배열
function deCasteljau(points, t) {
  let p = points.map((q) => q.slice());
  for (let r = 1; r < points.length; r++) {
    for (let k = 0; k < points.length - r; k++) {
      p[k] = p[k].map((x, i) => (1 - t) * x + t * p[k + 1][i]);
    }
  }
  return p[0];
}
```

직관 절의 $Q_0$, $Q_1$ 이 $P_0^{(1)}$, $P_1^{(1)}$ 이고 $B(t)$ 가 $P_0^{(2)}$ 다.

# 성질

## 두 정의의 일치

de Casteljau 알고리즘의 결과는 Bernstein 기저로 쓴 합과 같다. $r$ 에 대한 귀납법으로 다음을 보인다.

$$
P_k^{(r)}=\sum_{j=0}^{r}b_{j,r}(t)\thinspace P_{k+j}
$$

한 단계를 진행하면 $P_{k+j}$ 의 계수가 $(1-t)b_{j,r}(t)+t\thinspace b_{j-1,r}(t)$ 이고, 이항계수의 Pascal 법칙으로 이것이 $b_{j,r+1}(t)$ 이다.

## 끝점과 접선

$B(0)=P_0$, $B(1)=P_n$ 이다. 미분하면 다음이 나온다.

$$
B'(t)=n\sum_{k=0}^{n-1}b_{k,n-1}(t)\thinspace(P_{k+1}-P_k)
$$

도함수는 제어점의 차 $P_{k+1}-P_k$ 를 제어점으로 하는 $n-1$ 차 Bézier 곡선에 $n$ 을 곱한 것이다. 특히 $B'(0)=n(P_1-P_0)$, $B'(1)=n(P_n-P_{n-1})$ 이므로 곡선은 제어 다각형의 첫 변과 끝 변에 접한다. 직관 절의 아치에서 $B'(0)=(2,4)$ 이고 $(1,2)-(0,0)$ 의 두 배다.

## 볼록 껍질 성질

$0\le t\le 1$ 에서 $b_{k,n}(t)\ge 0$ 이고, 이항정리로 다음이 성립한다.

$$
\sum_{k=0}^{n}b_{k,n}(t)=\bigl(t+(1-t)\bigr)^n=1
$$

따라서 $B(t)$ 는 제어점의 볼록 결합이고, 곡선 전체가 제어점의 볼록 껍질(convex hull) 안에 있다. 이 볼록 껍질은 [볼록성](convexity.md) 문서의 볼록 집합 가운데 제어점을 모두 포함하는 가장 작은 것이다. 직관 절의 아치는 세 제어점이 이루는 삼각형 안에 있다.

## 아핀 불변성

무게의 합이 $1$ 이므로 평행이동, 회전, 늘림 같은 아핀 사상 $A$ 에 대해 $A(B(t))$ 는 제어점 $A(P_0),\dots,A(P_n)$ 의 Bézier 곡선이다. 곡선을 옮기려면 제어점만 옮기면 된다.

## 분할

de Casteljau 알고리즘을 $t=s$ 에서 실행하면 중간 점들이 두 Bézier 곡선의 제어점이 된다. 곡선의 $0\le t\le s$ 부분은 제어점 $P_0^{(0)},P_0^{(1)},\dots,P_0^{(n)}$ 의 Bézier 곡선이고, $s\le t\le 1$ 부분은 제어점 $P_0^{(n)},P_1^{(n-1)},\dots,P_n^{(0)}$ 의 Bézier 곡선이다. 직관 절의 아치를 $s=1/2$ 에서 나누면 왼쪽 절반의 제어점은 $(0,0),(0.5,1),(1,1)$ 이고 오른쪽 절반은 $(1,1),(1.5,1),(2,0)$ 이다.

분할을 되풀이하면 제어 다각형이 곡선에 가까워진다. 조각의 매개변수 구간이 절반이 될 때마다 제어 다각형과 곡선 사이 거리의 상한은 $1/4$ 배가 된다[^1].

## 변동 감소

평면의 직선이 Bézier 곡선과 만나는 횟수는 그 직선이 제어 다각형과 만나는 횟수를 넘지 않는다[^1]. 곡선이 제어 다각형보다 더 출렁이지 않으므로, 다항식 보간에서 점이 많을 때 끝 부분이 크게 출렁이는 것과 같은 일이 생기지 않는다.

## Bernstein 다항식과의 관계

$\lbrack 0,1\rbrack$ 의 함수 $f$ 에 대해 제어점을 $P_k=(k/n,\thinspace f(k/n))$ 로 두면 $B(t)$ 의 첫 좌표는 $t$ 이고 둘째 좌표는 Bernstein 다항식(Bernstein polynomial) $B_nf(t)$ 다. 그러므로 이 Bézier 곡선은 $B_nf$ 의 그래프이고, [Korovkin 정리](korovkin-theorem.md)에서 $n\to\infty$ 일 때 $f$ 의 그래프로 균등수렴한다.

# 활용

- 글꼴의 글자 윤곽. TrueType 글꼴은 2차 Bézier 곡선을, PostScript 글꼴과 OpenType 의 CFF(Compact Font Format) 윤곽은 3차 Bézier 곡선을 이어 글자를 그린다.
- 벡터 그림 형식. SVG(Scalable Vector Graphics)의 경로 명령 `Q` 와 `C` 가 각각 2차와 3차 Bézier 곡선이고, 화면에 그릴 때는 분할을 되풀이해 제어 다각형이 충분히 평평해지면 선분으로 그린다.
- 곡선의 교점 찾기. 두 곡선의 제어점 볼록 껍질이 겹치지 않으면 두 곡선은 만나지 않는다. 겹치면 분할해 다시 검사하는 것이 Bézier 곡선 교점 계산의 기본 절차다.
- 조각별 곡선. 3차 Bézier 곡선 여러 개를 이을 때 앞 곡선의 끝 변 $P_3-P_2$ 와 뒤 곡선의 첫 변 $Q_1-Q_0$ 을 같게 하면 이음매에서 도함수가 연속이다. 이 조건을 마디마다 자동으로 맞춘 것이 [B-스플라인](b-splines.md)이다.
- 자동차 차체 설계. de Casteljau 는 Citroën 에서, Bézier 는 Renault 에서 1960 년 무렵 차체 곡면을 수치로 나타내려고 이 곡선을 썼다[^1].

[^1]: G. Farin, *Curves and Surfaces for CAGD: A Practical Guide*, 5th ed., Morgan Kaufmann, 2002.

# 연관 문서

## 선수지식

- [다항식 보간](polynomial-interpolation.md)
- [볼록성](convexity.md)

## 더 알아보기

- [B-스플라인](b-splines.md)
- [Pythagorean-hodograph 곡선](pythagorean-hodograph-curves.md)

#analysis #algorithms
