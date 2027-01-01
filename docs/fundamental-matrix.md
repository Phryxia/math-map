# 기본 행렬

# 개요

**기본 행렬(fundamental matrix)** 은 같은 장면을 찍은 두 영상 사이에서, 첫 영상의 점 $x$ 와 둘째 영상의 점 $x'$ 이 같은 공간의 점을 찍은 것이면 $x'^{\mathsf T}Fx=0$ 이 되게 하는 $3\times 3$ 행렬 $F$ 다[^1][^2]. 두 사진에서 같은 점을 짝짓는 일을 생각하자. 첫 사진의 점 하나에 대응하는 점을 둘째 사진 전체에서 찾으면 헷갈리는 후보가 많다. $F$ 를 알면 대응점은 둘째 사진의 직선 $Fx$ 위에만 있으므로, 찾는 범위가 평면에서 직선으로 줄어든다. 점 대응 여덟 쌍 이상에서 $F$ 를 구하는 계산이 [특이값 분해](singular-value-decomposition.md)로 된다.

# 직관

두 카메라가 같은 방향을 보고 가로로 한 칸 떨어져 있다고 하자. 공간의 점이 첫 영상의 $(x,y)$ 에 찍히면, 둘째 카메라는 옆으로 옮겼을 뿐이므로 그 점이 같은 높이 $y$ 의 어딘가에 찍힌다. 가로 위치는 점까지의 거리에 따라 달라지지만 세로 위치는 바뀌지 않는다. 그래서 첫 영상의 점 $(x,y)$ 의 대응점은 둘째 영상의 가로줄 $y'=y$ 위에 있고, 이 조건이 $x'^{\mathsf T}Fx=0$ 의 한 예다.

이 가로줄처럼 대응점이 놓이는 직선을 **에피폴라 선(epipolar line)** 이라 한다. 카메라가 비스듬히 놓이면 에피폴라 선들이 평행하지 않고, 둘째 영상에서 한 점을 지나는 직선 묶음이 된다. 그 한 점이 첫 카메라의 중심이 둘째 영상에 찍힌 점이다.

# 정의

## 카메라와 동차 좌표

영상의 점 $(x,y)$ 를 $(x,y,1)$ 로 적고, 영이 아닌 배수는 같은 점으로 본다. 이것을 동차 좌표(homogeneous coordinates)라 한다. 공간의 점도 $(X,Y,Z,1)$ 로 적는다. 바늘구멍 카메라 모형(pinhole camera model)에서 공간의 점 $\mathbf X$ 가 찍히는 영상의 점은 $x=P\mathbf X$ 이고, $3\times 4$ 행렬 $P$ 는 다음처럼 나뉜다[^3].

$$
P=K\lbrack R\mid t\rbrack
$$

$K$ 는 초점거리와 영상 중심을 담은 $3\times 3$ 보정 행렬(calibration matrix)이고, $R$ 과 $t$ 는 카메라의 회전과 평행이동이다[^3].

## 벡터곱 행렬

$t\in\mathbb R^3$ 에 대해 $\lbrack t\rbrack\_\times$ 는 모든 $v$ 에서 $\lbrack t\rbrack\_\times v=t\times v$ 인 $3\times 3$ 반대칭 행렬이다. $t\times v$ 는 [벡터곱](cross-product.md)이다.

$$
\lbrack t\rbrack\_\times=\begin{pmatrix}0&-t\_3&t\_2\cr t\_3&0&-t\_1\cr -t\_2&t\_1&0\end{pmatrix}
$$

## 에피폴라 제약

첫 카메라를 $K\lbrack I\mid 0\rbrack$, 둘째 카메라를 $K'\lbrack R\mid t\rbrack$ 로 둔다. 공간의 점의 첫 카메라 좌표를 $\mathbf X$ 라 하면 둘째 카메라 좌표는 $\mathbf X'=R\mathbf X+t$ 다. 세 벡터 $\mathbf X'$, $t$, $R\mathbf X$ 는 $\mathbf X'=R\mathbf X+t$ 라서 한 평면에 놓이고, 그래서 $\mathbf X'\cdot(t\times R\mathbf X)=0$ 이다. 곧 $\mathbf X'^{\mathsf T}\lbrack t\rbrack\_\times R\mathbf X=0$ 이다. 영상의 점은 $x\propto K\mathbf X$, $x'\propto K'\mathbf X'$ 이므로 $\mathbf X\propto K^{-1}x$ 와 $\mathbf X'\propto K'^{-1}x'$ 을 넣으면 다음이 나온다[^1].

$$
x'^{\mathsf T}Fx=0,\qquad F=K'^{-\mathsf T}\lbrack t\rbrack\_\times RK^{-1}
$$

이 $F$ 를 기본 행렬이라 하고, $E=\lbrack t\rbrack\_\times R$ 을 **본질 행렬(essential matrix)** 이라 한다[^1]. $K=K'=I$ 이면 $F=E$ 다.

직관 절의 두 카메라는 $K=K'=I$, $R=I$, $t=(1,0,0)$ 이다. $\lbrack t\rbrack\_\times x=t\times x=(0,-1,y)$ 이므로 $x'^{\mathsf T}Fx=-y'+y$ 이고, 제약은 $y'=y$ 다.

## 에피폴라 선과 에피폴

첫 영상의 점 $x$ 에 대해 $l'=Fx$ 는 둘째 영상의 직선 $\lbrace x':l'^{\mathsf T}x'=0\rbrace$ 이고, $x$ 의 대응점은 그 위에 있다[^1][^2]. 거꾸로 $l=F^{\mathsf T}x'$ 은 첫 영상의 에피폴라 선이다[^1]. 둘째 카메라의 중심이 첫 영상에 찍힌 점 $e$ 와 첫 카메라의 중심이 둘째 영상에 찍힌 점 $e'$ 을 **에피폴(epipole)** 이라 하고, $Fe=0$, $F^{\mathsf T}e'=0$ 이다[^2]. 직관 절의 예에서 $Fe=0$ 의 해는 $e=(1,0,0)$ 이고, 동차 좌표의 셋째 성분이 $0$ 인 이 점은 가로 방향의 무한원점이다. 에피폴라 선들이 모두 가로줄로 평행한 것이 이 때문이다.

# 성질

## 계수와 자유도

$\lbrack t\rbrack\_\times$ 는 $t\ne 0$ 이면 계수가 $2$ 이므로 $F$ 도 계수가 $2$ 다[^1]. $F$ 는 규모만 정해지고, 자유도는 $7$ 이다[^1][^4]. 원소 $9$ 개에서 규모 하나와 $\det F=0$ 이라는 조건 하나를 뺀 수다.

## 본질 행렬의 특이값

본질 행렬 $E$ 는 영이 아닌 특이값 둘이 같고 나머지 하나가 $0$ 이다[^5]. 직관 절의 예에서 $E=\lbrack(1,0,0)\rbrack\_\times$ 의 세 행은 $(0,0,0)$, $(0,0,-1)$, $(0,1,0)$ 이고, 특이값은 $1,1,0$ 이다.

## 8점 알고리즘

대응 $x=(x,y,1)$, $x'=(x',y',1)$ 하나가 $x'^{\mathsf T}Fx=0$ 을 주고, 이것은 $F$ 의 원소 아홉 개를 늘어놓은 벡터 $f$ 에 대한 일차방정식이다.

$$
(x'x,\thinspace x'y,\thinspace x',\thinspace y'x,\thinspace y'y,\thinspace y',\thinspace x,\thinspace y,\thinspace 1)\cdot f=0
$$

대응 $n\ge 8$ 개의 식을 모은 $n\times 9$ 행렬을 $A$ 라 하면, $\Vert f\Vert=1$ 에서 $\Vert Af\Vert$ 를 가장 작게 하는 $f$ 는 $A$ 의 가장 작은 특이값의 오른쪽 특이벡터다[^4]. 이렇게 구한 $F$ 는 잡음 때문에 대개 계수가 $3$ 이다. $F=U\thinspace\mathrm{diag}(s\_1,s\_2,s\_3)V^{\mathsf T}$ 에서 $s\_3$ 을 $0$ 으로 바꾼 $U\thinspace\mathrm{diag}(s\_1,s\_2,0)V^{\mathsf T}$ 가 Frobenius 노름에서 $F$ 에 가장 가까운 특이행렬이고, 이것을 답으로 쓴다[^6]. 이 방법은 Longuet-Higgins 의 1981 년 알고리즘에서 시작했다[^7].

픽셀 좌표를 그대로 쓰면 $A$ 의 성분 크기가 크게 달라 해가 잡음에 민감하다. 그래서 Hartley 는 영상마다 점들을 옮겨 무게중심을 원점에 두고, 원점까지의 평균 거리가 $\sqrt2$ 가 되게 늘리거나 줄인 뒤 8점 알고리즘을 쓰라고 했다[^6]. 두 영상의 정규화를 $x\mapsto Tx$, $x'\mapsto T'x'$ 으로 두고 정규화한 좌표에서 $\hat F$ 를 구하면 $F=T'^{\mathsf T}\hat FT$ 다[^1].

## 7점 알고리즘

대응이 $7$ 개이면 $Af=0$ 의 해 공간이 $2$ 차원이고, 해를 $F=\alpha F\_1+(1-\alpha)F\_2$ 로 둘 수 있다[^4]. $\det F=0$ 이 $\alpha$ 의 $3$ 차 방정식이므로 실근이 $1$ 개나 $3$ 개이고, 근마다 후보 $F$ 가 하나씩 나온다[^4].

# 활용

- 강건 추정. 짝지은 점 가운데 틀린 짝이 섞이면 [RANSAC](ransac.md)으로 맞는 짝을 고른다. 표본 하나에 필요한 최소 점 수가 $7$ 이다[^8].
- 입체 영상. 직관 절처럼 에피폴라 선이 가로줄이 되게 두 영상을 변환해 두면, 대응점을 같은 줄 안에서만 찾으면 된다.
- 장면 복원. 두 영상과 대응점에서 카메라의 상대 위치와 장면의 3 차원 구조를 되찾는 계산이 기본 행렬에서 시작한다[^7]. 이 주제를 다룬 교과서로 Hartley 와 Zisserman 의 책이 있다[^9].

[^1]: TU Delft GEO1016, "Course Notes 3: Epipolar Geometry", https://3d.bk.tudelft.nl/courses/backup/geo1016/2022/handouts/03-epipolar_geometry.pdf
[^2]: Wikipedia, "Fundamental matrix (computer vision)", https://en.wikipedia.org/wiki/Fundamental_matrix_(computer_vision)
[^3]: K. Kitani, "11.1 Camera matrix", CMU 16-385 Computer Vision 강의 자료, https://www.cs.cmu.edu/~16385/s17/Slides/11.1_Camera_matrix.pdf
[^4]: G. Dubbelman, "Fundamental matrix & Trifocal tensor", 강의 자료, https://staff.fnwi.uva.nl/l.dorst/hz/chap11_13.pdf
[^5]: C. Tomasi, "Epipolar Geometry and the Essential Matrix", Duke CompSci 527 강의 노트, https://courses.cs.duke.edu/fall15/compsci527/notes/epipolar-geometry.pdf
[^6]: R. I. Hartley, "In defense of the eight-point algorithm", *IEEE Transactions on Pattern Analysis and Machine Intelligence* 19 (1997), no. 6, 580–593, DOI 10.1109/34.601246.
[^7]: H. C. Longuet-Higgins, "A computer algorithm for reconstructing a scene from two projections", *Nature* 293 (1981), 133–135, DOI 10.1038/293133a0.
[^8]: Linköping 대학 TSBB15 Computer Vision, Lecture 11 "More RANSAC and Calibrated Geometry"(2019), https://www.cvl.isy.liu.se/education/undergraduate/tsbb15/lectures/lecture-11.pdf
[^9]: R. Hartley, A. Zisserman, *Multiple View Geometry in Computer Vision*, 2nd ed., Cambridge University Press (2004), ISBN 978-0-521-54051-3.

# 연관 문서

## 선수지식

- [특이값 분해](singular-value-decomposition.md)

## 더 알아보기

- [삼초점 텐서](trifocal-tensor.md)
- [번들 조정](bundle-adjustment.md)

#linear_algebra #algorithms #optimization
