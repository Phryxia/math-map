# 불연속 Galerkin 방법

# 개요

**불연속 Galerkin 방법(discontinuous Galerkin method, DG)** 은 구간을 칸으로 나누어 칸마다 따로 다항식을 두고, 칸 경계에서 값이 끊어지는 것을 허용한 채 경계 양쪽 값으로 정한 수치 플럭스로 칸들을 잇는 방법이다. 왼쪽에서 오른쪽으로 흘러가는 물감의 농도를 계산할 때, 이웃 칸과 경계값을 함께 쓰는 연속 함수로는 정보가 어느 쪽에서 오는지 가릴 수 없다.

불연속 Galerkin 방법은 경계에서 왼쪽 칸의 값을 골라 흐름의 방향을 계산에 넣고, 칸 안에서는 [유한요소법](finite-element-method.md)처럼 고차 다항식을 쓴다.

# 직관

[수송 방정식](transport-equation.md) $\partial_tu+\partial_xu=0$ 은 처음 모양을 속도 $1$ 로 오른쪽으로 옮긴다. 너비 $h$ 인 칸 $I_j=\lbrack x_{j-1/2},x_{j+1/2}\rbrack$ 마다 $u$ 를 상수 $u_j(t)$ 로 놓는다.

방정식에 칸 위에서 $1$ 을 곱해 적분하면 $h\thinspace u_j'$ 은 왼쪽 경계로 들어오는 양에서 오른쪽 경계로 나가는 양을 뺀 것이다. 경계 $x_{j+1/2}$ 에는 왼쪽 값 $u_j$ 와 오른쪽 값 $u_{j+1}$ 이 있다. 흐름이 왼쪽에서 오므로 왼쪽 값을 쓰면 다음 식이 나온다.

$$
h\thinspace u_j'=-(u_j-u_{j-1})
$$

이것이 [Godunov 방법](godunov-method.md)이 선형 방정식에서 주는 바람 위쪽 차분이다. 칸 안의 상수를 일차식으로 바꾸고 같은 경계 규칙을 쓰는 것이 불연속 Galerkin 방법이다.

# 정의

## 불연속 다항식 공간

칸 $I_j$ 위에서 차수 $k$ 이하인 다항식이고 칸 경계에서 연속일 필요가 없는 함수 전체를 $V_h^k$ 라 한다. 경계 $x_{j+1/2}$ 에서 $v\in V_h^k$ 는 왼쪽 극한 $v^-$ 와 오른쪽 극한 $v^+$ 를 갖는다. 직관 절은 $k=0$ 이다.

## 약한 꼴과 수치 플럭스

보존 법칙 $\partial_tu+\partial_xf(u)=0$ 에 대해, 모든 칸 $I_j$ 와 모든 $v\in V_h^k$ 에서 다음 등식을 만족하는 $u_h(t)\in V_h^k$ 를 구하는 것이 **불연속 Galerkin 방법** 이다.

$$
\int_{I_j}\partial_tu_hv\thinspace dx=\int_{I_j}f(u_h)v_x\thinspace dx-\hat f_{j+1/2}v_{j+1/2}^-+\hat f_{j-1/2}v_{j-1/2}^+
$$

$\hat f_{j+1/2}=\hat f(u_h^-,u_h^+)$ 는 경계 양쪽 값으로 정한 **수치 플럭스(numerical flux)** 다. $f(u)=u$ 이면 **바람 위쪽 플럭스(upwind flux)** $\hat f=u_h^-$ 를 쓴다.

$k=1$ 에서 칸 중심 $x_j$ 와 $\xi=2(x-x_j)/h$ 로 $u_h=\bar u_j+s_j\xi$ 라 쓰자. $v=1$ 과 $v=\xi$ 를 넣으면 다음 두 식이 나온다.

$$
\begin{gathered}
h\thinspace\bar u_j'=-(\bar u_j+s_j)+(\bar u_{j-1}+s_{j-1})\cr
\frac h3\thinspace s_j'=2\bar u_j-(\bar u_j+s_j)-(\bar u_{j-1}+s_{j-1})
\end{gathered}
$$

$\bar u_j+s_j$ 는 칸 $j$ 의 오른쪽 끝 값이다. $h=1$ 이고 $u=x-t$ 이면 $\bar u_j=j-t$, $s_j=0.5$ 이고, 두 식이 $\bar u_j'=-1$, $s_j'=0$ 을 주어 참해와 같다.

# 성질

## 칸마다 보존

$v$ 를 칸 $I_j$ 에서 $1$, 다른 칸에서 $0$ 으로 두면 다음 등식이 나온다.

$$
\frac{d}{dt}\int_{I_j}u_h\thinspace dx=-\left(\hat f_{j+1/2}-\hat f_{j-1/2}\right)
$$

칸 평균이 경계 플럭스로만 바뀌므로 모든 칸을 더하면 $\int u_h\thinspace dx$ 가 보존된다.

## 에너지 안정성

$f(u)=u$, 주기 경계, 바람 위쪽 플럭스에서 다음 부등식이 성립한다.

$$
\frac{d}{dt}\frac12\Vert u_h\Vert^2=-\frac12\sum\bigl(u_h^+-u_h^-\bigr)^2\le 0
$$

합은 모든 경계 $x_{j+1/2}$ 에 걸치고, 괄호 안은 그 경계에서 잰 도약이다.

칸마다 $v=u_h$ 를 넣고 더하면 칸 안의 $\int u_hu_{h,x}\thinspace dx$ 가 경계값의 제곱 차로 바뀌고, 경계마다 모은 항이 도약의 제곱이 된다. $k=0$ 이면 $u_j(u_j-u_{j-1})$ 을 모든 $j$ 에 걸쳐 더한 값이 $(u_j-u_{j-1})^2$ 을 더한 값의 절반과 같다는 항등식으로 바로 확인된다. 도약이 클수록 에너지가 빨리 줄어 끊어진 곳에서 생기는 출렁임이 감쇠한다.

## 오차의 차수

해가 매끄러우면 차수 $k$ 인 방법의 $L^2$ 오차는 일반 격자에서 $O(h^{k+1/2})$ 이고, 이 차수는 더 올릴 수 없는 격자가 있다. 균일 격자에서는 $O(h^{k+1})$ 이다[^1]. Reed 와 Hill 이 중성자 수송 방정식에 처음 썼다[^1].

## 질량 행렬

시험 함수가 한 칸에서만 $0$ 이 아니므로 왼쪽의 적분이 만드는 질량 행렬이 칸마다 $(k+1)\times(k+1)$ 블록으로 나뉜다. 위 $k=1$ 의 예처럼 [Legendre 다항식](legendre-polynomials.md)을 기저로 쓰면 대각 행렬이고, 명시적 시간 적분에서 큰 연립방정식을 풀지 않는다.

# 활용

- 쌍곡형 보존 법칙. 시간은 [강한 안정성 보존 Runge–Kutta 방법](ssp-runge-kutta-methods.md)으로, 공간은 이 방법으로 풀고 충격파 근처에 기울기 제한자를 거는 Cockburn–Shu 의 RKDG(Runge–Kutta discontinuous Galerkin) 방법이 있다. 안정한 Courant 수는 대략 $1/(2k+1)$ 이다[^2].
- 타원형 문제. 칸 경계에서 값의 도약에 벌점을 더하는 [내부 벌점 방법](interior-penalty-method.md)이 $-u''=f$ 를 $V_h^k$ 에서 푼다.
- [혼합 유한요소법](mixed-finite-element-method.md)과 연결. 칸 경계의 값을 따로 미지수로 두는 [혼성화 불연속 Galerkin 방법](hybridizable-discontinuous-galerkin-method.md)은 칸 안의 미지수를 지워 경계 미지수만의 연립방정식을 푼다.
- 전자기파와 얕은 물 방정식. 칸마다 차수를 바꾸고 칸 경계가 맞지 않는 격자를 쓸 수 있어 복잡한 영역에 쓴다.

[^1]: J. S. Hesthaven, T. Warburton, *Nodal Discontinuous Galerkin Methods*, Springer, 2008.

[^2]: B. Cockburn, C.-W. Shu, "Runge–Kutta discontinuous Galerkin methods for convection-dominated problems", *Journal of Scientific Computing* 16 (2001), 173–261.

# 연관 문서

## 선수지식

- [유한요소법](finite-element-method.md)
- [Godunov 방법](godunov-method.md)

## 더 알아보기

- [내부 벌점 방법](interior-penalty-method.md)
- [혼성화 불연속 Galerkin 방법](hybridizable-discontinuous-galerkin-method.md)

#linear_algebra #analysis #functional_analysis #algorithms
