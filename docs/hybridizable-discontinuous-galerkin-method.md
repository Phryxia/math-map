# 혼성화 불연속 Galerkin 방법

# 개요

**혼성화 불연속 Galerkin 방법(hybridizable discontinuous Galerkin method, HDG)** 은 칸 안의 근사해와 별도로 칸 경계 위의 값을 미지수로 두고, 칸 안의 미지수를 칸마다 따로 지워 경계 미지수만의 연립방정식을 푸는 방법이다. [불연속 Galerkin 방법](discontinuous-galerkin-method.md)으로 $-u''=f$ 를 풀면 칸마다 다항식 계수가 여럿이라 미지수가 연속 유한요소보다 많아진다.

혼성화 불연속 Galerkin 방법에서는 전체 연립방정식의 미지수가 칸 경계의 값뿐이고, 칸 안의 해는 그 값에서 칸마다 계산된다.

# 직관

$(0,1)$ 에서 $-u''=1$, $u(0)=u(1)=0$ 을 푼다. 참해는 $u=x(1-x)/2$ 다. 기울기 $q=-u'$ 을 따로 미지수로 두면 방정식은 $q+u'=0$, $q'=1$ 두 개가 된다.

너비 $h$ 인 칸마다 $u$ 와 $q$ 를 상수로 놓고, 칸 경계 $x_i$ 마다 값 $\hat u_i$ 를 하나씩 둔다. 칸 $\lbrack x_{i-1},x_i\rbrack$ 에서 $q+u'=0$ 을 적분하면 $q=-(\hat u_i-\hat u_{i-1})/h$ 다. $q'=1$ 을 적분하면 칸 양 끝의 플럭스 차이가 $h$ 이고, 정의 절의 플럭스를 쓰면 $u=(\hat u_{i-1}+\hat u_i)/2+h/(2\tau)$ 가 나온다.

칸 안의 $u$ 와 $q$ 가 이웃 경계값 둘로 적히므로, 경계 $x_i$ 에서 양쪽 칸의 플럭스가 같다는 조건에 넣으면 $\hat u$ 만 남은 다음 방정식이 나온다.

$$
\left(\frac1h+\frac\tau2\right)\left(2\hat u_i-\hat u_{i-1}-\hat u_{i+1}\right)=h
$$

$h=1/4$, $\tau=2$ 이면 $\hat u=(0.075,0.1,0.075)$ 이다. 참값 $(0.09375,0.125,0.09375)$ 의 $1/(1+\tau h/2)=0.8$ 배이고, $h$ 가 작아지면 이 비가 $1$ 로 간다. 칸 네 개의 내부 미지수 여덟 개는 전체 연립방정식에 들어가지 않았다.

# 정의

## 1 차 연립계와 경계 미지수

$-u''=f$ 를 $q+u'=0$, $q'=f$ 로 쓴다. 칸 $K$ 마다 차수 $k$ 이하인 다항식 $u_h$, $q_h$ 와, 칸 경계마다 수 $\hat u$ 를 미지수로 둔다. 경계값 $\hat u$ 를 **흔적(trace)** 이라 한다.

## 수치 플럭스와 국소 문제

칸 $K$ 의 끝점에서 바깥 방향을 $n=\pm 1$ 로 두고 **수치 플럭스(numerical flux)** 를 다음 값으로 정한다.

$$
\hat q=q_h+\tau\left(u_h-\hat u\right)n
$$

$\tau\gt 0$ 을 **안정화 계수(stabilization parameter)** 라 한다.

칸마다 모든 시험 다항식 $r$, $w$ 에 대해 다음 두 식을 푸는 것을 **국소 문제(local problem)** 라 한다.

$$
\begin{gathered}
\int_Kq_hr\thinspace dx-\int_Ku_hr'\thinspace dx+\lbrack\hat ur\rbrack_{\partial K}=0\cr
-\int_Kq_hw'\thinspace dx+\lbrack\hat qw\rbrack_{\partial K}=\int_Kfw\thinspace dx
\end{gathered}
$$

$\lbrack\cdot\rbrack_{\partial K}$ 는 오른쪽 끝 값에서 왼쪽 끝 값을 뺀 것이다.

$\tau\gt 0$ 이면 국소 문제는 $\hat u$ 가 주어질 때 $u_h$, $q_h$ 를 하나로 정한다. 직관 절은 $k=0$, $r=w=1$ 인 경우다.

## 전역 방정식

내부 경계마다 양쪽 칸에서 계산한 $\hat q$ 가 같아야 한다는 조건과 양 끝의 경계 조건 $\hat u=0$ 을 **전역 방정식(global equation)** 이라 한다. 국소 문제의 해를 넣으면 전역 방정식은 $\hat u$ 만의 연립방정식이다. 혼성화 불연속 Galerkin 방법은 이 연립방정식을 풀고 국소 문제로 $u_h$, $q_h$ 를 되찾는 절차다. 직관 절의 삼중대각 방정식이 그 예다.

# 성질

## 정적 응축

국소 문제에서 칸 안의 미지수를 지우는 것은 칸마다 나뉜 블록의 [Schur 보수](schur-complement.md)를 만드는 것이다. 이를 정적 응축(static condensation)이라 한다. 1 차원에서 전역 방정식의 크기는 경계점 수이고 $k$ 와 무관하다. 2 차원 이상에서는 칸의 변마다 차수 $k$ 인 다항식을 두므로, $k$ 가 크면 같은 $k$ 의 불연속 Galerkin 방법보다 전역 미지수가 적다.

## 보존

$w=1$ 을 넣으면 $\hat q$ 의 칸 양 끝 차이가 $\int_Kf\thinspace dx$ 와 같다. 전역 방정식이 내부 경계마다 $\hat q$ 를 하나로 맞추므로 칸마다 유량이 보존된다.

## 혼합 유한요소법과 관계

Cockburn, Gopalakrishnan, Lazarov 는 혼성화한 [혼합 유한요소법](mixed-finite-element-method.md), 혼성화 불연속 Galerkin 방법, 연속 Galerkin 방법이 같은 꼴의 국소 문제와 전역 방정식으로 적히고 국소 공간과 플럭스만 다르다는 것을 보였다[^1]. 국소 공간을 Raviart–Thomas 공간으로 두고 $\tau=0$ 으로 한 것이 혼성화한 Raviart–Thomas 방법이다.

## 수렴 차수

해가 매끄럽고 $\tau$ 가 $h$ 와 무관한 양수이면 $u_h$ 와 $q_h$ 의 $L^2$ 오차가 모두 $O(h^{k+1})$ 이다. $k\ge 1$ 이면 칸마다 $u_h$ 를 한 차수 높은 다항식으로 다시 맞추는 후처리로 $O(h^{k+2})$ 인 근사를 얻는다[^2].

# 활용

- 고차 유한요소 풀이. 칸 안의 차수를 올려도 전역 미지수가 경계 위에만 있어, 큰 $k$ 에서 연립방정식의 크기를 줄인다.
- 확산과 수송, 유체 방정식. 수송 항의 플럭스에 바람 위쪽 값을 넣어 같은 구조로 [Stokes 방정식](stokes-equations.md)과 [Navier–Stokes 방정식](navier-stokes-equations.md)을 푼다.
- 병렬 계산. 국소 문제가 칸마다 독립이라 응축과 복원을 칸별로 나누어 계산한다.

[^1]: B. Cockburn, J. Gopalakrishnan, R. Lazarov, "Unified hybridization of discontinuous Galerkin, mixed, and continuous Galerkin methods for second order elliptic problems", *SIAM Journal on Numerical Analysis* 47 (2009), 1319–1365.

[^2]: B. Cockburn, J. Gopalakrishnan, F.-J. Sayas, "A projection-based error analysis of HDG methods", *Mathematics of Computation* 79 (2010), 1351–1367.

# 연관 문서

## 선수지식

- [불연속 Galerkin 방법](discontinuous-galerkin-method.md)
- [혼합 유한요소법](mixed-finite-element-method.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #analysis #functional_analysis #algorithms
