# Jacobi 행렬

# 개요

**Jacobi 행렬(Jacobian matrix)** 은 입력도 여럿이고 출력도 여럿인 함수에서, 입력을 한 방향으로 조금 움직일 때 출력이 얼마나 움직이는지를 방향마다 모아 늘어놓은 행렬이다. 평면의 점 $(x,y)$ 를 $(x^2-y^2,2xy)$ 로 보내는 함수에서 $(1,1)$ 을 동쪽으로 조금 옮기면 상은 어느 쪽으로 가는가, 북쪽으로 옮기면 어떤가 하는 물음이 이 꼴이다.

Jacobi 행렬은 두 물음의 답을 행렬의 두 열로 적고, 어느 방향으로 조금 움직이든 상의 움직임을 이 행렬과 움직임 벡터의 곱으로 근사한다.

# 직관

$f(x,y)=(x^2-y^2,2xy)$ 를 점 $(1,1)$ 근처에서 본다. $f(1,1)=(0,2)$ 다.

[미분](derivative.md)은 입력이 하나일 때 쓰는 도구라, 나머지 변수를 고정하고 한 변수씩 움직인다. $y=1$ 로 고정하고 $x$ 만 $1+h$ 로 옮기면 다음이 나온다.

$$
f(1+h,1)=\left(2h+h^2,\quad 2+2h\right)
$$

$h$ 가 작으면 상은 $(0,2)$ 에서 $h$ 의 $(2,2)$ 배만큼 움직인다.

$x=1$ 로 고정하고 $y$ 만 $1+k$ 로 옮기면 $f(1,1+k)=(-2k-k^2,2+2k)$ 이다. 상은 $k$ 의 $(-2,2)$ 배만큼 움직인다.

두 변수를 함께 $(h,k)$ 만큼 옮기면 다음이 나온다.

$$
f(1+h,1+k)=\left(2h-2k+h^2-k^2,\quad 2+2h+2k+2hk\right)
$$

제곱과 곱의 항을 버리면 움직임은 두 방향의 움직임을 더한 $h(2,2)+k(-2,2)$ 이고, 다음 행렬 곱으로 적힌다.

$$
\begin{pmatrix}2h-2k\cr 2h+2k\end{pmatrix}=\begin{pmatrix}2&-2\cr 2&2\end{pmatrix}\begin{pmatrix}h\cr k\end{pmatrix}
$$

$h=0.01$, $k=0$ 이면 실제 상은 $(0.0201,2.02)$ 이고 행렬로 구한 근사는 $(0.02,2.02)$ 다. 이 $2\times 2$ 행렬이 $f$ 의 $(1,1)$ 에서의 Jacobi 행렬이다.

# 정의

## Jacobi 행렬

$U\subseteq\mathbb R^n$ 이 열린집합이고 $f=(f_1,\dots,f_m)\colon U\to\mathbb R^m$ 의 편미분(partial derivative)이 점 $a$ 에서 모두 존재한다고 하자. $f$ 의 $a$ 에서의 Jacobi 행렬은 다음 $m\times n$ [행렬](matrices.md)이다.

$$
J_f(a)=\begin{pmatrix}\dfrac{\partial f_1}{\partial x_1}(a)&\cdots&\dfrac{\partial f_1}{\partial x_n}(a)\cr \vdots&&\vdots\cr \dfrac{\partial f_m}{\partial x_1}(a)&\cdots&\dfrac{\partial f_m}{\partial x_n}(a)\end{pmatrix}
$$

$j$ 번째 열은 $x_j$ 만 움직일 때 상이 움직이는 방향이고, $i$ 번째 행은 $f_i$ 의 [기울기 벡터](gradient.md)다. 직관 절의 $f$ 에서는 다음과 같고, $(1,1)$ 을 넣으면 직관 절의 행렬이 나온다.

$$
J_f(x,y)=\begin{pmatrix}2x&-2y\cr 2y&2x\end{pmatrix}
$$

$m=1$ 이면 Jacobi 행렬은 기울기 벡터를 가로로 눕힌 행 하나다.

## Jacobi 행렬식

$m=n$ 일 때 $J_f(a)$ 의 [행렬식](determinants.md)을 **Jacobi 행렬식(Jacobian determinant)** 이라 하고 $\det J_f(a)$ 로 쓴다. 직관 절의 $f$ 에서는 $\det J_f(x,y)=4x^2+4y^2$ 이고, $(1,1)$ 에서 $8$ 이다.

# 성질

## 미분과의 관계

$f$ 가 $a$ 에서 미분 가능하면, 미분인 선형사상을 표준기저로 나타낸 행렬이 $J_f(a)$ 다. 미분의 정의식에 $h=te_j$ 를 넣고 $t\to 0$ 으로 보내면 그 행렬의 $j$ 번째 열이 $x_j$ 에 대한 편미분으로 나온다.

Jacobi 행렬이 있어도 미분 가능하지 않을 수 있다. $g(x,y)=xy/(x^2+y^2)$, $g(0,0)=0$ 은 두 축 위에서 $0$ 이라 $J_g(0,0)$ 의 두 성분이 모두 $0$ 이지만, 직선 $y=x$ 위에서는 값이 $1/2$ 이라 원점에서 연속도 아니다. 편미분이 $a$ 근처에서 모두 존재하고 $a$ 에서 연속이면 $f$ 는 $a$ 에서 미분 가능하다.

## 연쇄법칙

$f$ 가 $a$ 에서, $g$ 가 $f(a)$ 에서 미분 가능하면 다음이 성립한다.

$$
J_{g\circ f}(a)=J_g(f(a))\thinspace J_f(a)
$$

[연쇄법칙](chain-rule.md)에서 합성의 미분은 미분의 합성이고, 선형사상의 합성을 행렬로 쓰면 행렬 곱이다. $m=n$ 이면 양변의 행렬식을 취해 $\det J_{g\circ f}(a)=\det J_g(f(a))\det J_f(a)$ 가 나온다.

## 부피의 배율

$f$ 가 $C^1$ 이면 $a$ 근처의 작은 상자는 넓이나 부피가 대략 $\vert\det J_f(a)\vert$ 배인 평행체로 옮겨진다. 직관 절의 $f$ 는 $(1,1)$ 에서 한 변이 $0.01$ 인 정사각형을 두 변이 $0.01(2,2)$ 와 $0.01(-2,2)$ 에 가까운 평행사변형으로 보내고, 넓이는 $0.0001$ 에서 약 $0.0008$ 이 된다. 이 배율이 [치환적분](integration-by-substitution.md)의 공식에 들어간다.

$$
\int_{f(V)}\varphi(y)\thinspace dy=\int_V\varphi(f(x))\thinspace\vert\det J_f(x)\vert\thinspace dx
$$

[극좌표](polar-coordinates.md) $(r,\theta)\mapsto(r\cos\theta,r\sin\theta)$ 의 Jacobi 행렬식은 $r$ 이고, 평면의 넓이 요소가 $r\thinspace dr\thinspace d\theta$ 다.

## 국소 가역성

$f$ 가 $C^1$ 이고 $\det J_f(a)\ne 0$ 이면 $a$ 근처에서 $f$ 의 역함수가 있고, 역함수의 Jacobi 행렬은 $J_f(a)$ 의 역행렬이다. 이것이 [역함수 정리](inverse-function-theorem.md)다.

직관 절의 $f$ 는 원점이 아닌 모든 점에서 $\det J_f=4(x^2+y^2)\ne 0$ 이므로 그 근처에서 가역이다. 그러나 $f(-x,-y)=f(x,y)$ 라 평면 전체에서는 단사가 아니다. Jacobi 행렬식은 국소 가역성만 판정한다.

# 활용

- 연립 비선형방정식. [Newton 법](newton-method.md)은 $F(x)=0$ 을 풀 때 매 단계 선형계 $J_F(x_k)\thinspace s=-F(x_k)$ 를 풀어 $x_{k+1}=x_k+s$ 로 간다.
- 비선형 상태 추정. [확장 Kalman 필터](extended-kalman-filter.md)는 상태 전이와 측정 함수를 현재 추정값에서의 Jacobi 행렬로 일차 근사해 공분산을 전파한다.
- 미분의 계산. [자동미분](automatic-differentiation.md)은 합성 함수의 Jacobi 행렬을 단계별 Jacobi 행렬의 곱으로 계산하고, 곱하는 순서에 따라 전진 방식과 후진 방식으로 나뉜다.
- 확률밀도의 변환. 가역인 $g$ 로 $Y=g(X)$ 를 만들면 $Y$ 의 밀도는 $X$ 의 밀도에 $g^{-1}$ 의 Jacobi 행렬식의 절댓값을 곱한 것이다. 부피의 배율 절의 치환적분 공식에서 나온다.

# 연관 문서

## 선수지식

- [기울기 벡터](gradient.md)
- [행렬식](determinants.md)

## 더 알아보기

- [역함수 정리](inverse-function-theorem.md)
- [치환적분](integration-by-substitution.md)
- [확장 Kalman 필터](extended-kalman-filter.md)

#analysis #linear_algebra #differential_geometry #optimization
