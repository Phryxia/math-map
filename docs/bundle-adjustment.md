# 번들 조정

# 개요

**번들 조정(bundle adjustment)** 은 여러 장의 사진에 찍힌 점들의 영상 좌표를 받아, 카메라들의 모수와 점들의 3차원 좌표를 함께 고쳐 재투영 오차(reprojection error)의 제곱합을 최소화하는 문제다[^1][^3]. 건물을 여러 방향에서 찍은 사진으로 건물의 3차원 모형을 만든다고 하자. [기본 행렬](fundamental-matrix.md)로 사진을 두 장씩 맞추면 카메라와 점을 얻지만, 따로 구한 결과는 서로 맞지 않는다. 번들 조정은 모든 사진과 모든 점을 한꺼번에 놓고 [비선형 최소제곱](nonlinear-least-squares.md) 문제로 푼다. 관측 하나가 카메라 하나와 점 하나에만 걸리므로, 정규방정식에서 점 변수를 [Schur 보수](schur-complement.md)로 소거하면 카메라 수 크기의 선형계만 남는다[^2][^3]. 이름의 번들은 각 3차원 점에서 나와 카메라 중심들로 모이는 광선 다발이다[^1].

# 직관

직선 위의 장난감 문제로 구조를 본다. 카메라 $i$ 가 위치 $c\_i$ 에, 점 $j$ 가 위치 $X\_j$ 에 있고, 카메라 $i$ 는 점 $j$ 의 상대 위치 $X\_j-c\_i$ 를 잡음과 함께 잰 값 $x\_{ij}$ 를 얻는다고 하자. 카메라 둘, 점 둘, 관측 넷이면 잔차는 $r\_{ij}=X\_j-c\_i-x\_{ij}$ 다. 미지수를 $(c\_1,c\_2,X\_1,X\_2)$ 순으로 두면 잔차마다 Jacobi 행렬의 행이 $c\_i$ 자리에 $-1$, $X\_j$ 자리에 $1$ 만 가진다. 그래서 $J^{\mathsf T}J$ 는 다음과 같다.

$$
J^{\mathsf T}J=\begin{pmatrix}2&0&-1&-1\cr 0&2&-1&-1\cr -1&-1&2&0\cr -1&-1&0&2\end{pmatrix}
$$

카메라끼리의 왼쪽 위 블록 $U=2I$ 와 점끼리의 오른쪽 아래 블록 $V=2I$ 가 대각행렬이다. 관측 하나에 카메라 둘이나 점 둘이 함께 들어가는 일이 없기 때문이다. 오른쪽 위 블록을 $W$ 라 하면 $W$ 는 성분이 모두 $-1$ 인 $2\times 2$ 행렬이고, 점 블록을 소거한 카메라만의 행렬은 다음과 같다.

$$
S=U-WV^{-1}W^{\mathsf T}=2I-\frac12\begin{pmatrix}2&2\cr 2&2\end{pmatrix}=\begin{pmatrix}1&-1\cr -1&1\end{pmatrix}
$$

$S$ 는 $(1,1)$ 을 $0$ 으로 보내므로 가역이 아니다. 모든 $c\_i$ 와 $X\_j$ 에 같은 수를 더해도 잔차가 그대로여서, 관측만으로는 좌표의 원점을 정할 수 없다. $c\_1=0$ 으로 원점을 고정하면 $S$ 에서 남는 $1\times 1$ 블록 $1$ 이 가역이라 풀린다. 3차원 사진에서는 정할 수 없는 것이 원점 하나가 아니라 닮음변환 전체이고, 성질 절에서 다룬다.

# 정의

카메라 $i=1,\dots,m$ 의 모수를 $\mathbf a\_i$, 점 $j=1,\dots,N$ 의 3차원 좌표를 $\mathbf b\_j$ 라 하자. $\mathbf a\_i$ 는 기본 행렬 문서의 카메라 행렬 $P\_i=K\_i\lbrack R\_i\mid t\_i\rbrack$ 을 정하는 회전, 평행이동과 필요하면 보정 행렬의 모수다. $\pi(\mathbf a\_i,\mathbf b\_j)$ 는 점 $\mathbf b\_j$ 를 카메라 $i$ 로 찍은 영상 좌표, 곧 동차좌표 $P\_i(\mathbf b\_j,1)^{\mathsf T}$ 를 셋째 성분으로 나눈 평면 좌표다. 카메라 $i$ 가 점 $j$ 를 본 쌍 $(i,j)$ 의 모임을 $\mathcal O$, 관측한 영상 좌표를 $\mathbf x\_{ij}$ 라 할 때 번들 조정은 다음 문제다[^1][^3][^4].

$$
\min_{\mathbf a_1,\dots,\mathbf a_m,\thinspace\mathbf b_1,\dots,\mathbf b_N}\thinspace\sum_{(i,j)\in\mathcal O}\big\Vert\mathbf x_{ij}-\pi(\mathbf a_i,\mathbf b_j)\big\Vert^2
$$

각 항의 $\mathbf x\_{ij}-\pi(\mathbf a\_i,\mathbf b\_j)$ 가 재투영 오차다. 영상 오차가 평균이 $0$ 인 [정규분포](normal-distribution.md)를 따르면 이 문제의 해가 [최대가능도 추정](maximum-likelihood.md)의 해다[^5].

예를 들어 Agarwal, Snavely, Seitz, Szeliski 는 카메라마다 자세 $6$, 초점거리 $1$, 방사 왜곡 $2$ 의 모수 $9$ 개를 쓴다[^3]. 카메라 $m$ 대와 점 $N$ 개면 미지수가 $9m+3N$ 개이고, 관측 $(i,j)$ 하나가 잔차 $2$ 개를 준다. 직관 절의 장난감 문제는 카메라 모수와 점 좌표가 하나씩이고 $\pi(c,X)=X-c$ 인 경우다.

# 성질

## 정규방정식의 블록 구조

잔차 $\mathbf x\_{ij}-\pi(\mathbf a\_i,\mathbf b\_j)$ 는 $\mathbf a\_i$ 와 $\mathbf b\_j$ 에만 의존한다. 그래서 Jacobi 행렬에서 이 잔차의 행들은 카메라 블록 하나와 점 블록 하나 밖에서 $0$ 이다[^1][^3]. 미지수를 카메라 모수 $\mathbf a$ 와 점 좌표 $\mathbf b$ 로 나누면 Levenberg–Marquardt 감쇠를 더한 정규방정식은 다음 꼴이다[^2].

$$
\begin{pmatrix}U^\ast&W\cr W^{\mathsf T}&V^\ast\end{pmatrix}\begin{pmatrix}\delta_{\mathbf a}\cr\delta_{\mathbf b}\end{pmatrix}=\begin{pmatrix}\epsilon_{\mathbf a}\cr\epsilon_{\mathbf b}\end{pmatrix}
$$

$U^\ast$ 와 $V^\ast$ 는 $J^{\mathsf T}J$ 의 두 대각 블록에 감쇠항을 더한 것이고, 오른쪽은 $-J^{\mathsf T}\mathbf r$ 을 카메라 부분과 점 부분으로 나눈 것이다. 한 관측은 점 하나만 건드리므로 $V^\ast$ 는 $3\times 3$ 블록 $N$ 개로 된 블록 대각행렬이다[^2][^3]. 같은 이유로 $U^\ast$ 도 카메라마다의 블록으로 된 블록 대각행렬이다.

## Schur 보수로 점 소거

둘째 줄을 $\delta\_{\mathbf b}$ 에 대해 풀면 다음이 나온다.

$$
\delta_{\mathbf b}=(V^\ast)^{-1}\big(\epsilon_{\mathbf b}-W^{\mathsf T}\delta_{\mathbf a}\big)
$$

이것을 첫째 줄에 넣으면 카메라 모수만의 방정식이 된다[^2].

$$
\big(U^\ast-W(V^\ast)^{-1}W^{\mathsf T}\big)\thinspace\delta_{\mathbf a}=\epsilon_{\mathbf a}-W(V^\ast)^{-1}\epsilon_{\mathbf b}
$$

왼쪽의 행렬은 $V^\ast$ 의 Schur 보수이고, 축소 카메라 행렬(reduced camera matrix)이라고도 한다[^2][^3]. $(V^\ast)^{-1}$ 은 $3\times 3$ 역행렬 $N$ 개로 구해지고, Schur 보수는 점마다의 기여를 더해 만든다[^1]. 그래서 소거하는 데 드는 계산은 점 수에 비례하고, 남는 계의 크기는 점 수와 무관하다[^6]. 카메라가 $p$ 대일 때 축소된 계를 만들어 직접 푸는 방법은 공간 $O(p^2)$, 시간 $O(p^3)$ 이 든다[^3]. $\delta\_{\mathbf a}$ 를 구한 뒤 위의 식으로 $\delta\_{\mathbf b}$ 를 점마다 따로 되찾는다[^6].

Triggs 외는 긴 영상열에서는 카메라 모수가 점 모수보다 많아지기도 한다고 적는다[^1]. $U^\ast$ 도 블록 대각이므로 그때는 같은 계산을 카메라 쪽에 해서 카메라를 소거할 수 있다.

## 게이지 자유도

카메라와 점 전체를 하나의 닮음변환, 곧 회전 $3$, 평행이동 $3$, 배율 $1$ 의 자유도로 옮겨도 재투영 오차는 그대로다. 그래서 해가 하나로 정해지지 않고, 정규방정식의 행렬은 순위가 $7$ 만큼 모자란다[^4][^6]. Triggs 외는 좌표계를 고정하기 전에는 [Hessian 행렬](hessian.md) 전체가 특이하다고 적는다[^1]. 좌표계를 고정하는 방법으로 Dellaert 는 사진측량에서 온 내부 제약(inner constraints), 첫 카메라 자세에 주는 사전분포, 다른 센서와의 결합을 든다[^4]. 직관 절의 직선 문제에서는 평행이동 하나만 남아 $S$ 가 $(1,1)$ 방향으로 특이했다.

## 강건 손실과 초기값

잘못 짝지은 점 같은 이상점의 영향을 줄이려고 제곱 대신 Huber 노름 같은 강건 손실(robust loss)을 쓰기도 한다. 그러면 문제는 가중치를 다시 매기는 비선형 최소제곱 문제로 바뀐다[^3][^6]. 반복은 처음 추측에서 시작하므로 좋은 초기값을 얻는 일이 중요하다[^4][^6].

# 활용

- 사진측량(photogrammetry). 번들 조정은 1950 년대에 사진측량에서 생겼다[^2]. Triggs 외는 Brown 의 1958 년 방법이 축소 카메라 계를 구하는 데 바탕을 두었다고 적는다[^1].
- 시각 SLAM(visual simultaneous localization and mapping). 움직이는 카메라가 찍은 영상열로 카메라 자세의 열과 지도 점을 함께 고치는 일괄 추정이 번들 조정이다[^4].

[^1]: Triggs, McLauchlan, Hartley, Fitzgibbon, "Bundle Adjustment — A Modern Synthesis", *Vision Algorithms: Theory and Practice*, LNCS 1883, Springer (2000), 298–372, DOI 10.1007/3-540-44480-7_21.
[^2]: Lourakis, Argyros, "SBA: A Software Package for Generic Sparse Bundle Adjustment", *ACM Transactions on Mathematical Software* 36(1) (2009), Article 2, DOI 10.1145/1486525.1486527.
[^3]: Agarwal, Snavely, Seitz, Szeliski, "Bundle Adjustment in the Large", ECCV 2010, 29–42, DOI 10.1007/978-3-642-15552-9_3.
[^4]: F. Dellaert, "Visual SLAM Tutorial: Bundle Adjustment", CVPR 2014 튜토리얼 자료, https://www.cs.cmu.edu/~kaess/vslam_cvpr14/media/VSLAM-Tutorial-CVPR14-A13-BundleAdjustment-handout.pdf
[^5]: Lourakis, Argyros, SBA 소프트웨어 설명서, FORTH (2007), https://www.forth.gr/liaison/downloads/SBA.pdf
[^6]: C. Stachniss, "Bundle Adjustment – Part II: Numerics of BA", Bonn 대학 Photogrammetry & Robotics Lab 강의 자료, https://www.ipb.uni-bonn.de/html/teaching/photo12-2021/2021-pho2-10-BA-part2.pptx.pdf

# 연관 문서

## 선수지식

- [비선형 최소제곱](nonlinear-least-squares.md)
- [기본 행렬](fundamental-matrix.md)
- [Schur 보수](schur-complement.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #linear_algebra #statistics
