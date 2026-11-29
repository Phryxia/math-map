# 세분 행렬

# 개요

**세분 행렬(subdivision matrix)** 은 세분 한 단계가 한 점 둘레의 조종점들을 같은 자리의 새 조종점들로 바꾸는 선형사상을 행렬로 적은 것이다. 꺾은선 $(-1,0)$, $(0,1)$, $(1,0)$ 의 꼭짓점을 3차 [B-스플라인](b-splines.md) 곡선의 규칙으로 되풀이해 깎으면, 가운데 점이 어디로 모이는지와 그 점에서 곡선이 꺾이는지가 궁금해진다. 같은 행렬을 거듭 곱하는 계산이므로, 이 행렬의 고윳값과 고유벡터에서 극한 위치와 접선과 매끄러움이 나온다.

# 직관

[Chaikin 알고리즘](chaikin-algorithm.md)을 확장한 Lane–Riesenfeld 알고리즘(Lane–Riesenfeld algorithm)의 $p=3$ 판에서 새 꼭짓점은 $\frac18P_{-1}+\frac34P_0+\frac18P_1$ 이고 새 변의 점은 이웃한 두 점의 평균이다. $P_0$ 둘레의 세 점 $P_{-1},P_0,P_1$ 은 한 단계 뒤 새 변의 점, 새 꼭짓점, 새 변의 점 세 개로 바뀌고, 이 셋이 다시 가운데 점과 그 두 이웃이다. 그래서 세 점의 좌표에 다음 행렬을 곱하는 일이 되풀이된다.

$$
S=\begin{pmatrix}1/2&1/2&0\cr 1/8&3/4&1/8\cr 0&1/2&1/2\end{pmatrix}
$$

$S$ 의 고윳값은 $1,\frac12,\frac14$ 이고 고유벡터는 차례로 $(1,1,1)$, $(-1,0,1)$, $(1,-\frac12,1)$ 이다. 개요의 세 점에서 $x$ 좌표 $(-1,0,1)$ 은 둘째 고유벡터 자체이고, $y$ 좌표 $(0,1,0)$ 은 다음처럼 나뉜다.

$$
(0,1,0)=\frac23(1,1,1)-\frac23\Bigl(1,-\frac12,1\Bigr)
$$

그래서 $k$ 단계 뒤의 좌표는 다음과 같다.

$$
x=\Bigl(\frac12\Bigr)^k(-1,0,1),\qquad y=\frac23(1,1,1)-\frac23\Bigl(\frac14\Bigr)^k\Bigl(1,-\frac12,1\Bigr)
$$

$k=1$ 이면 $y=(\frac12,\frac34,\frac12)$ 이고, 직접 규칙을 적용한 값과 같다. 세 점은 모두 $(0,\frac23)$ 으로 모이고, 두 이웃을 잇는 방향은 $(1,0)$ 이라 극한 곡선은 그 점에서 가로 방향의 접선을 갖는다. 두 이웃에서 $x=\pm(\frac12)^k$ 일 때 $y-\frac23=-\frac23(\frac14)^k=-\frac23x^2$ 이므로, 셋째 고윳값이 둘째 고윳값의 제곱이라 극한 곡선이 포물선처럼 휜다.

# 정의

세분 규칙이 선형이고 한 점 $v$ 둘레의 조종점 $N$ 개가 한 단계 뒤 같은 모양의 둘레의 조종점 $N$ 개를 정한다고 하자. 그 둘레의 점들을 행으로 쌓은 $N\times 3$ 행렬을 $P$ 라 하면 한 단계 뒤의 점들은 $SP$ 다. 이 $N\times N$ 행렬 $S$ 를 $v$ 의 **세분 행렬** 이라 한다[^1]. 직관 절의 $S$ 는 3차 B-스플라인 곡선 세분의 $N=3$ 인 세분 행렬이다.

새 점이 옛 점들의 가중평균이면 $S$ 의 각 행의 합이 $1$ 이고, $(1,\dots,1)^{\mathsf T}$ 가 고윳값 $1$ 의 고유벡터다. 이 조건이 있어야 그물을 평행이동한 뒤 세분한 결과가 세분한 뒤 평행이동한 결과와 같다.

$S$ 의 고윳값을 절댓값이 큰 순서로 $\lambda_0,\lambda_1,\lambda_2,\dots$ 라 한다. $\lambda_0=1$ 다음의 고윳값을 **버금 고윳값(subdominant eigenvalue)** 이라 한다. 곡면의 세분에서 버금 고윳값 둘에 대응하는 오른쪽 고유벡터 $x_1,x_2$ 로 둘레의 점마다 평면의 점 $(x_1,x_2)$ 를 주고, 그 점들로 세분 규칙의 조각을 평면에 그린 사상을 **특성 사상(characteristic map)** 이라 한다[^2].

# 성질

## 극한 위치

$S$ 의 고윳값 $1$ 이 단순하고 다른 고윳값의 절댓값이 모두 $1$ 보다 작으면, $S^kP$ 의 모든 행이 같은 점 $l^{\mathsf T}P$ 로 수렴한다[^1]. 여기서 $l$ 은 $l^{\mathsf T}S=l^{\mathsf T}$, $l^{\mathsf T}(1,\dots,1)^{\mathsf T}=1$ 인 왼쪽 고유벡터다. $S$ 를 대각화해 $S^k$ 를 적으면 고윳값 $1$ 의 항만 남기 때문이다.

직관 절에서 $l=(\frac16,\frac23,\frac16)$ 이고, 극한 위치는 $\frac16(P_{-1}+4P_0+P_1)$ 이다. 개요의 세 점에서는 $(0,\frac23)$ 이다.

## 접선과 접평면

버금 고윳값이 양의 실수이고 그 밖의 고윳값보다 절댓값이 크면, $S^kP$ 에서 극한 위치를 뺀 것은 $\lambda_1^k$ 의 빠르기로 줄고 그 방향은 버금 고윳값의 왼쪽 고유벡터 $l_1$ 로 정해진다. 곡선에서는 $l_1^{\mathsf T}P$ 가 접선 방향이다. 직관 절에서 $l_1=(-1,0,1)$ 이고 접선 방향은 $P_1-P_{-1}$ 이다.

곡면에서는 버금 고윳값이 같은 값 $\lambda$ 둘이고 왼쪽 고유벡터가 $l_1,l_2$ 이면, $l_1^{\mathsf T}P$ 와 $l_2^{\mathsf T}P$ 가 접평면을 펼친다. 둘의 외적이 법선이다.

## Reif 판정법

곡면 세분의 세분 행렬이 $1\gt\lambda=\lambda\gt\vert\mu\vert$ 꼴의 고윳값을 갖고, 특성 사상이 정칙이고 단사이면, 거의 모든 처음 그물에서 극한 곡면은 그 점에서 한 번 연속 미분 가능한 곡면이다[^2]. 여기서 $\lambda$ 는 버금 고윳값 둘, $\mu$ 는 나머지 고윳값이다. 고윳값 조건만으로는 부족하다. 특성 사상이 점 둘레를 두 번 감으면 고윳값 조건을 만족해도 극한 곡면이 그 점에서 겹쳐 접한다.

## Catmull–Clark 세분의 버금 고윳값

[세분 곡면](subdivision-surfaces.md)의 Catmull–Clark 세분에서 차수 $n$ 인 꼭짓점의 세분 행렬의 버금 고윳값은 다음과 같다[^3].

$$
\lambda_n=\frac{1}{16}\Bigl(5+\cos\frac{2\pi}{n}+\cos\frac{\pi}{n}\sqrt{2\Bigl(9+\cos\frac{2\pi}{n}\Bigr)}\thinspace\Bigr)
$$

$n=4$ 이면 $\cos\frac{\pi}{2}=0$, $\cos\frac{\pi}{4}\sqrt{18}=3$ 이라 $\lambda_4=\frac12$ 이고, 정칙 부분의 쌍3차 B-스플라인이 갖는 값과 같다. $n=3$ 이면 $\lambda_3\approx 0.410$, $n=5$ 이면 $\lambda_5\approx 0.550$ 이다.

## 곡률

곡선에서 셋째 고윳값이 $\lambda_1^2$ 이면 직관 절처럼 극한 곡선이 그 점에서 유한한 곡률을 갖는다. 셋째 고윳값의 절댓값이 $\lambda_1^2$ 보다 크면 접선으로부터 벗어나는 양이 $\lambda_1^{2k}$ 보다 느리게 줄어 곡률이 끝없이 커지고, 작으면 그 점에서 곡률이 $0$ 이다. 곡면의 특이 꼭짓점에서도 같은 비교로 곡률이 유한한지를 판정한다[^2].

## Loop 세분의 무게

삼각형 그물의 Loop 세분(Loop subdivision)에서 차수 $n$ 인 점 $P$ 와 이웃 $Q_1,\dots,Q_n$ 의 $n+1$ 개는 한 단계 뒤 새 $P'$ 과 새 모서리 점 $n$ 개를 정하므로, 이 둘레의 세분 행렬은 $(n+1)\times(n+1)$ 이다. 새 모서리 점은 다음과 같다.

$$
\frac38P+\frac38Q_j+\frac18(Q_{j-1}+Q_{j+1})
$$

$P$ 의 값이 $0$ 이고 이웃의 값이 $Q_j=\cos(2\pi kj/n)$ 인 둘레에서 새 모서리 점의 값은 $\bigl(\frac38+\frac14\cos\frac{2\pi k}{n}\bigr)Q_j$ 다. 그래서 $k=1,\dots,n-1$ 에 대해 다음이 고윳값이다.

$$
\lambda^{(k)}=\frac38+\frac14\cos\frac{2\pi k}{n}
$$

이웃이 모두 같은 값 $\bar Q$ 이면 $P'=(1-n\beta)P+n\beta\bar Q$, $\bar Q'=\frac38P+\frac58\bar Q$ 이고, 이 $2\times 2$ 계의 고윳값은 $1$ 과 $\frac58-n\beta$ 다. Loop 의 $\beta$ 는 $\frac58-n\beta=(\frac38+\frac14\cos\frac{2\pi}{n})^2$ 이 되게 고른 값이고, 곧 이 고윳값이 버금 고윳값 $\lambda^{(1)}$ 의 제곱이다[^4]. 정칙인 $n=6$ 에서는 $\lambda^{(1)}=\frac12$, $\frac58-6\cdot\frac1{16}=\frac14$ 다.

# 활용

- 극한 곡면의 직접 계산. 세분 곡면을 그릴 때 특이 꼭짓점의 극한 위치와 법선을 왼쪽 고유벡터로 바로 구한다. Stam 은 세분 행렬을 $S=V\Lambda V^{-1}$ 로 대각화하고 $S^k=V\Lambda^kV^{-1}$ 을 써서 특이 꼭짓점 근처의 극한 곡면을 임의의 매개변수에서 계산했다[^3].
- 세분 규칙의 설계. 새 규칙의 무게를 정할 때 세분 행렬의 고윳값이 Reif 판정법과 곡률의 조건을 만족하도록 고른다. Loop 세분의 무게 절이 그 예다.
- [4점 세분](four-point-subdivision.md) 같은 보간 세분의 매끄러움. 곡선 세분에서도 세분 행렬의 고윳값으로 극한 곡선이 몇 번 미분 가능한지 판정한다.

[^1]: J. Peters, U. Reif, *Subdivision Surfaces*, Springer (2008), 4 장.
[^2]: U. Reif, A unified approach to subdivision algorithms near extraordinary vertices, *Computer Aided Geometric Design* **12** (1995), 153–174.
[^3]: J. Stam, Exact evaluation of Catmull–Clark subdivision surfaces at arbitrary parameter values, *Proceedings of SIGGRAPH 98* (1998), 395–404.
[^4]: C. Loop, *Smooth Subdivision Surfaces Based on Triangles*, 석사 논문, University of Utah (1987).

# 연관 문서

## 선수지식

- [세분 곡면](subdivision-surfaces.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #algorithms #linear_algebra #differential_geometry
