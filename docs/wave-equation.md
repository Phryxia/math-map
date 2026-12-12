# 파동방정식

# 개요

**파동방정식(wave equation)** 은 줄의 진동, 소리, 빛처럼 일정한 속도로 퍼져 나가는 파동을 나타내는 편미분방정식이다. 예로 양 끝을 고정한 기타 줄의 한 점을 튕기면 그 변위가 양쪽으로 같은 속도로 퍼지고 끝에서 반사된다. 파동방정식은 각 점의 변위를 위치와 시간의 함수로 놓고, 그 함수의 시간 이계 도함수가 위치 이계 도함수의 상수배라는 식으로 이 운동을 계산한다.

# 직관

양 끝이 아주 먼 줄을 생각한다. $u(x,t)$ 는 위치 $x$ 에서 줄의 높이다. 줄의 한 조각이 받는 힘은 그 점의 높이가 양옆의 평균에서 벗어난 정도에 비례한다. 간격 $h$ 로 양옆을 보면 그 정도는 다음과 같이 $\partial_x^2u$ 에 비례한다.

$$
\begin{aligned}
&\frac{u(x+h)+u(x-h)}{2}-u(x)\cr
&\approx\frac{h^2}{2}\thinspace\partial_x^2u(x)
\end{aligned}
$$

힘은 가속도 $\partial_t^2u$ 를 정하므로 $\partial_t^2u=c^2\partial_x^2u$ 다.

좌표를 $\xi=x-ct$, $\eta=x+ct$ 로 바꾼다. [연쇄법칙](chain-rule.md)으로 $\partial_x=\partial_\xi+\partial_\eta$ 이고 $\partial_t=c(\partial_\eta-\partial_\xi)$ 이므로 다음이 된다.

$$
\begin{aligned}
\partial_t^2-c^2\partial_x^2&=c^2(\partial_\eta-\partial_\xi)^2-c^2(\partial_\xi+\partial_\eta)^2\cr
&=-4c^2\partial_\xi\partial_\eta
\end{aligned}
$$

그래서 방정식은 $\partial_\xi\partial_\eta u=0$ 이 된다. 이 식은 $\partial_\eta u$ 를 $\xi$ 로 미분하면 $0$ 이라는 뜻이라 $\partial_\eta u$ 는 $\eta$ 만의 함수다. 이것을 $\eta$ 로 적분하면 적분상수 자리에 $\xi$ 만의 함수가 남아 다음이 나온다.

$$
u=F(\xi)+G(\eta)=F(x-ct)+G(x+ct)
$$

$F(x-ct)$ 는 모양 $F$ 를 유지한 채 속도 $c$ 로 오른쪽으로 가는 파동이고 $G(x+ct)$ 는 왼쪽으로 가는 파동이다.

줄의 한 곳을 삼각형 모양 $f$ 로 들었다가 정지 상태에서 놓으면 $u(x,0)=f(x)$ 이고 $\partial_tu(x,0)=0$ 이다. 첫 조건은 $F+G=f$ 이고, 둘째 조건은 $-cF'+cG'=0$ 이라 $G-F$ 가 상수다. 그 상수는 $F$ 와 $G$ 사이로 옮겨도 합이 같으므로 $0$ 으로 잡으면 $F=G=\tfrac12f$ 가 나와 $u=\tfrac12f(x-ct)+\tfrac12f(x+ct)$ 다. 삼각형은 높이가 절반인 삼각형 두 개로 갈라져 양쪽으로 속도 $c$ 로 간다. 삼각형의 꼭짓점처럼 매끄럽지 않은 자리도 그대로 실려 간다.

# 정의

## 초기값 문제

$\mathbb R^n$ 위의 함수 $f,g$ 에 대해

$$
\partial_t^2u=c^2\Delta u,\qquad u(x,0)=f(x),\qquad \partial_tu(x,0)=g(x)
$$

를 만족하는 $u$ 를 찾는 문제를 파동방정식의 **초기값 문제(initial value problem)** 라 한다. $x\in\mathbb R^n$ 은 위치, $t$ 는 시간, $c\gt 0$ 은 파동의 속도이고 $\Delta=\sum_i\partial_{x_i}^2$ 는 [Laplace 연산자](laplace-operator.md)다. 방정식이 시간에 대해 이계이므로 초기 위치 $f$ 와 초기 속도 $g$ 를 함께 준다. 직관 절의 줄은 $n=1$, 초기 위치가 삼각형 $f$, 초기 속도 $g=0$ 인 경우다.

## 특성선

$n=1$ 에서 직선 $x-ct=$ 상수와 $x+ct=$ 상수를 **특성선(characteristic line)** 이라 한다. $F$ 와 $G$ 의 값은 각 특성선 위에서 일정하다. 직관 절의 삼각형의 꼭짓점이 $x=0$ 에 있었으면, 꼭짓점의 두 반쪽은 특성선 $x=ct$ 와 $x=-ct$ 를 따라 움직인다.

# 성질

## d'Alembert 공식

$n=1$ 이면 해는

$$
u(x,t)=\frac12\bigl(f(x-ct)+f(x+ct)\bigr)+\frac1{2c}\int_{x-ct}^{x+ct}g(s)\thinspace ds
$$

다. 이것을 **d'Alembert 공식(d'Alembert's formula)** 이라 한다. 직관 절의 $F+G$ 꼴에 두 초기조건을 넣으면 $F+G=f$ 와 $c(G'-F')=g$ 가 된다. 둘째 식을 $0$ 부터 적분하면 $G-F$ 가 나온다.

$$
G(x)-F(x)=\frac1c\int_0^xg(s)\thinspace ds+C
$$

두 식을 더하고 빼면 $F$ 와 $G$ 가 각각 $\tfrac12f$ 에 이 적분의 절반을 빼고 더한 꼴이다. $u=F(x-ct)+G(x+ct)$ 에 넣으면 $C$ 가 지워지고, 두 적분의 차가 $x-ct$ 부터 $x+ct$ 까지의 적분이 되어 공식이 나온다.

## 유한 전파 속도

d'Alembert 공식에서 $u(x_0,t_0)$ 은 구간 $\lbrack x_0-ct_0,x_0+ct_0\rbrack$ 위의 초기값에만 의존한다. 이 구간을 점 $(x_0,t_0)$ 의 의존 영역(domain of dependence)이라 한다.

일반 차원에서도 $u(x_0,t_0)$ 은 공 $\lvert x-x_0\rvert\le ct_0$ 위의 초기값에만 의존한다. 증명은 아래 에너지를 그 공을 꼭짓점으로 한 원뿔 안에서 잰 값이 시간에 대해 증가하지 않음을 보이는 것이다.

초기값이 한 곳에만 있으면 시간 $t$ 에 거리 $ct$ 보다 먼 곳의 해는 $0$ 이다. [열방정식](heat-equation.md)에서는 전파 속도가 무한이다.

## 에너지 보존

$u$ 가 매끄럽고 $x$ 에서 빠르게 감소하면

$$
E(t)=\frac12\int_{\mathbb R^n}\bigl((\partial_tu)^2+c^2\lvert\nabla u\rvert^2\bigr)\thinspace dx
$$

는 $t$ 에 무관하다. 시간에 대한 도함수는 다음과 같다.

$$
E'(t)=\int\bigl(\partial_tu\thinspace\partial_t^2u+c^2\nabla u\cdot\nabla\partial_tu\bigr)dx
$$

둘째 항을 [부분적분](integration-by-parts.md)하면 경계항이 $u$ 의 감소로 사라져 다음이 된다.

$$
\begin{aligned}
E'(t)&=\int\partial_tu\thinspace\bigl(\partial_t^2u-c^2\Delta u\bigr)dx\cr
&=0
\end{aligned}
$$

괄호 안이 방정식에 따라 $0$ 이기 때문이다. 두 해의 차에 적용하면 해의 유일성이 나온다.

## Fourier 변환에 의한 해

[Fourier 변환](fourier-transform.md)을 $x$ 에 대해 취하면 $\partial_{x_j}$ 가 $2\pi i\xi_j$ 곱하기로 바뀌어 $\Delta$ 는 $-4\pi^2\lvert\xi\rvert^2$ 곱하기가 된다. 그래서 진동수 $\xi$ 마다 [상미분방정식](ordinary-differential-equations.md) $\partial_t^2\hat u=-4\pi^2c^2\lvert\xi\rvert^2\hat u$ 가 된다. 이것은 각진동수 $2\pi c\lvert\xi\rvert$ 의 조화진동이고, $t=0$ 의 값 $\hat f$ 와 속도 $\hat g$ 를 맞추면

$$
\hat u(\xi,t)=\cos(2\pi c\lvert\xi\rvert t)\hat f(\xi)+\frac{\sin(2\pi c\lvert\xi\rvert t)}{2\pi c\lvert\xi\rvert}\hat g(\xi)
$$

이다. 각 진동수의 진폭이 시간에 따라 줄지 않고 진동한다. 열방정식에서 높은 진동수가 $e^{-4\pi^2\kappa\lvert\xi\rvert^2t}$ 로 지워져 해가 매끄러워진 것과 달리, 파동방정식은 초기값보다 해를 매끄럽게 만들지 않는다.

## 3차원의 Kirchhoff 공식

$n=3$ 이면 해는

$$
u(x,t)=\frac{\partial}{\partial t}\Bigl(t\thinspace M_{ct}f(x)\Bigr)+t\thinspace M_{ct}g(x)
$$

이다. $M_rh(x)$ 는 $x$ 를 중심으로 한 반지름 $r$ 인 구면 위에서 $h$ 의 평균이다. 이것이 Kirchhoff 공식(Kirchhoff's formula)이다.

해는 공 전체가 아니라 구면 $\lvert y-x\rvert=ct$ 위의 초기값에만 의존하므로, 한 점에서 낸 소리는 시간 $t$ 에 반지름 $ct$ 인 구면에만 있고 지나간 뒤에는 남지 않는다. 이것을 Huygens 원리(Huygens' principle)라 하고 홀수 차원 $n\ge 3$ 에서 성립한다.

$n=2$ 에서는 해가 원판 전체의 초기값에 의존하므로 성립하지 않는다.

## 유계 구간과 고유진동

양 끝이 고정된 길이 $\pi$ 인 줄, 곧 $u(0,t)=u(\pi,t)=0$ 을 생각한다. $u=X(x)T(t)$ 로 놓으면 $T''/(c^2T)=X''/X$ 이고, 좌변은 $t$ 만, 우변은 $x$ 만의 함수라 둘 다 상수 $-k^2$ 이다. 양 끝 조건을 만족하는 $X''=-k^2X$ 의 해는 자연수 $k$ 에 대한 $\sin kx$ 이고, 그때 $T$ 는 $\cos(ckt)$ 와 $\sin(ckt)$ 의 결합이다. 이것들을 더하면

$$
u(x,t)=\sum_{k\ge 1}\bigl(a_k\cos(ckt)+b_k\sin(ckt)\bigr)\sin kx
$$

를 얻는다. $\sin kx$ 는 $k$ 번째 고유진동의 모양이고 진동수는 $ck$ 로 기본진동수의 정수배다. 계수는 $f$ 와 $g$ 의 [Fourier 급수](fourier-series.md)의 사인 계수에서 정해진다. 공간 쪽에 남는 [고윳값](eigenvalues.md) 문제가 [Sturm–Liouville 이론](sturm-liouville.md)의 원형이다.

# 활용

- [Bessel 함수](bessel-functions.md)는 원판 모양의 북에서 파동방정식을 [극좌표](polar-coordinates.md)로 변수분리할 때 반지름 방향의 고유함수로 나온다.
- [비유계 작용소](unbounded-operators.md)의 함수해석으로 자기수반 작용소 $A=-c^2\Delta$ 에 대해 해를 $\cos(t\sqrt A)f+\sin(t\sqrt A)A^{-1/2}g$ 로 쓴다. 영역의 모양과 경계조건은 $A$ 의 정의역에 들어간다.
- [Maxwell 방정식](maxwell-equations.md)에서 전기장과 자기장의 각 성분은 진공에서 빛의 속도를 $c$ 로 하는 파동방정식을 만족한다.
- 다양체 위의 파동방정식은 [Laplace–Beltrami 연산자](laplace-beltrami-operator.md)로 쓰고, 그 고유진동수로 다양체의 모양을 얼마나 정할 수 있는지가 "북의 모양을 들을 수 있는가" 라는 Kac 의 문제다.

# 연관 문서

## 선수지식

- [Fourier 변환](fourier-transform.md)
- [Laplace 연산자](laplace-operator.md)

## 더 알아보기

- [Klein–Gordon 방정식](klein-gordon-equation.md)
- [Boussinesq 방정식](boussinesq-equation.md)
- [완전 정합층](perfectly-matched-layer.md)
- [인공 압축성 방법](artificial-compressibility-method.md)

#analysis #functional_analysis #differential_geometry
