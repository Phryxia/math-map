# 유리 정규 곡선

# 개요

**유리 정규 곡선(rational normal curve)** 은 사영직선을 $d$ 차 단항식 전부로 $\mathbb P^d$ 에 보낸 곡선이다. 3 차원 사영공간에서 매개변수 $t$ 를 $(1,t,t^2,t^3)$ 으로 보내는 곡선은 어느 평면에도 들어 있지 않고, 이차곡면 세 개의 교집합으로 적힌다. 이 곡선은 초평면에 들지 않는 곡선 가운데 차수가 가장 작고, 그 방정식과 관계가 모두 $2\times 2$ 소행렬식과 일차식으로 적혀 자유 분해를 손으로 계산할 수 있다.

# 직관

$\mathbb P^3$ 에서 점 $(1:t:t^2:t^3)$ 들과 무한원점 $(0:0:0:1)$ 을 모은 곡선 $C$ 를 본다. 좌표를 $x_0,x_1,x_2,x_3$ 이라 하면 $C$ 위에서 $x_1/x_0=x_2/x_1=x_3/x_2=t$ 이므로 다음 세 이차식이 $0$ 이다.

$$
\begin{gathered}
x_0x_2-x_1^2\cr
x_0x_3-x_1x_2\cr
x_1x_3-x_2^2
\end{gathered}
$$

세 식은 다음 행렬의 $2\times 2$ 소행렬식이다.

$$
\begin{pmatrix}x_0 & x_1 & x_2\cr x_1 & x_2 & x_3\end{pmatrix}
$$

두 행이 비례한다는 조건이 곧 $C$ 위의 점이라는 조건이다. 평면 $a_0x_0+a_1x_1+a_2x_2+a_3x_3=0$ 과 $C$ 의 교점은 삼차 이하의 다항식 $a_0+a_1t+a_2t^2+a_3t^3$ 의 근이므로 많아야 셋이고, 그래서 $C$ 는 어느 평면에도 들어 있지 않다.

# 정의

$d\ge 1$ 에 대해 다음 사상의 상을 $\mathbb P^d$ 의 **유리 정규 곡선** 이라 하고, 사영변환으로 이것과 옮겨지는 곡선도 같은 이름으로 부른다.

$$
\begin{gathered}
\nu_d:\mathbb P^1\to\mathbb P^d\cr
(s:t)\mapsto(s^d:s^{d-1}t:\cdots:t^d)
\end{gathered}
$$

$d=1$ 이면 직선, $d=2$ 이면 원뿔곡선, $d=3$ 이면 직관 절의 곡선이고 이것을 꼬인 삼차곡선(twisted cubic)이라 한다.

# 성질

## 차수와 비퇴화

초평면과 만나는 점은 $d$ 차 이진 형식의 근이므로 $C$ 의 차수는 $d$ 이고, $C$ 는 초평면에 들지 않는다. 거꾸로 $\mathbb P^d$ 안의 기약 곡선이 초평면에 들지 않고 차수가 $d$ 이면 유리 정규 곡선이다[^1]. $\mathbb P^d$ 에서 초평면에 들지 않는 곡선의 차수는 $d$ 이상이므로, 유리 정규 곡선은 그 최솟값을 갖는 곡선이다.

## 방정식

$C$ 의 아이디얼은 다음 $2\times d$ 행렬의 $2\times 2$ 소행렬식 $\binom d2$ 개로 생성된다[^1].

$$
\begin{pmatrix}x_0 & x_1 & \cdots & x_{d-1}\cr x_1 & x_2 & \cdots & x_d\end{pmatrix}
$$

$S/I$ 의 $k$ 차 성분은 $\mathbb P^1$ 위의 $dk$ 차 형식과 같으므로 [Hilbert 함수](hilbert-functions.md)는 $dk+1$ 이다. $k=2$ 에서 $\binom{d+2}{2}-(2d+1)=\binom d2$ 가 이차식의 개수와 맞는다.

## 선형 분해

$I$ 의 최소 자유 분해는 첫 사상 뒤의 모든 사상이 일차식 행렬인 [Eagon–Northcott 복합체](eagon-northcott-complex.md)이고, $1\le i\le d-1$ 에서 Betti 수는 다음 값이다[^1].

$$
\beta_{i,i+1}(S/I)=i\binom{d}{i+1}
$$

$d=3$ 이면 $\beta_{1,2}=3$, $\beta_{2,3}=2$ 이고, $3\times 2$ 관계 행렬에서 [Hilbert–Burch 정리](hilbert-burch-theorem.md)가 세 이차식을 소행렬식으로 돌려준다. 분해가 전부 일차이므로 $S/I$ 의 [Castelnuovo–Mumford 정칙성](castelnuovo-mumford-regularity.md)이 $1$ 이고, $\mathcal O_{\mathbb P^1}(d)$ 는 모든 $p$ 에서 [Nₚ 성질](property-np.md)을 만족한다.

## 점을 지나는 곡선

$\mathbb P^d$ 에서 어느 $d+1$ 개도 한 초평면에 있지 않은 $d+3$ 개의 점을 지나는 유리 정규 곡선은 정확히 하나다[^1].

$d=2$ 이면 일반적인 위치의 다섯 점을 지나는 원뿔곡선이 하나라는 진술이고, $d=3$ 이면 3 차원 공간의 일반적인 여섯 점을 지나는 꼬인 삼차곡선이 하나라는 진술이다.

# 활용

- [최소 차수 다양체](varieties-of-minimal-degree.md). 초평면에 들지 않는 기약 다양체 $X\subset\mathbb P^n$ 은 $\deg X\ge\mathrm{codim}\thinspace X+1$ 이고, 등호인 것은 이차 초곡면, 유리 정규 두루마리, Veronese 곡면과 그 원뿔이다. 유리 정규 곡선이 곡선의 경우다.
- [Horikawa 곡면](horikawa-surfaces.md). 표준 사상의 상이 최소 차수 곡면이고, 유리 정규 두루마리의 단면이 유리 정규 곡선이다.
- 모멘트 곡선. 실수 $t$ 에 $(t,t^2,\dots,t^d)$ 를 대응시킨 곡선은 이 곡선의 아핀 부분이고, 이 곡선 위의 점들의 볼록 껍질이 순환 다면체다.

[^1]: J. Harris, *Algebraic Geometry: A First Course*, Graduate Texts in Mathematics 133, Springer, 1992, 1 강, 9 강, 18 강. 분해는 D. Eisenbud, *The Geometry of Syzygies*, Graduate Texts in Mathematics 229, Springer, 2005, 6 장.

# 연관 문서

## 선수지식

- [Veronese 매장](veronese-embedding.md)
- [Eagon–Northcott 복합체](eagon-northcott-complex.md)

## 더 알아보기

- [최소 차수 다양체](varieties-of-minimal-degree.md)

#algebra #ring_theory #combinatorics
