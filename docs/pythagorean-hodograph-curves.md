# Pythagorean-hodograph 곡선

# 개요

**Pythagorean-hodograph 곡선(Pythagorean-hodograph curve, PH curve)** 은 속력이 다항식인 다항식 곡선이다. 공작기계가 다항식 곡선을 따라 깎을 때는 곡선의 길이와, 곡선에서 공구 반지름만큼 떨어진 평행 곡선이 필요하다. 보통의 다항식 곡선은 속력에 제곱근이 들어 있어서 길이도 평행 곡선도 다항식이나 유리식으로 적히지 않는다.

이 곡선은 도함수의 두 성분과 속력이 [Pythagoras 세 쌍](pythagorean-triples.md)과 같은 꼴 $(u^2-v^2,\ 2uv,\ u^2+v^2)$ 을 이루게 만든다. 그러면 길이는 다항식으로, 평행 곡선은 유리식으로 정확히 적힌다.

# 직관

포물선 $(t,t^2)$ 의 속도는 $(1,2t)$ 이고 속력은 $\sqrt{1+4t^2}$ 이다. $0\le t\le 1$ 에서의 [곡선의 길이](arc-length.md)는 다음과 같다.

$$
\int_0^1\sqrt{1+4t^2}\thinspace dt=\frac{\sqrt5}2+\frac14\sinh^{-1}2\approx 1.4789
$$

제곱근과 로그가 들어 있어서 길이를 매개변수의 다항식으로 적을 수 없다. 곡선에서 거리 $d$ 만큼 떨어진 평행 곡선을 만들려면 단위 법선 $(-2t,1)/\sqrt{1+4t^2}$ 이 필요한데, 이것도 제곱근 때문에 유리식이 아니다.

속도를 $(1-t^2,\ 2t)$ 로 고르면 제곱의 합이 다음과 같다.

$$
(1-t^2)^2+(2t)^2=(1+t^2)^2
$$

속력이 다항식 $1+t^2$ 이다. 이 속도를 적분한 곡선은 $x=t-t^3/3$, $y=t^2$ 이다. $0$ 부터 $t$ 까지의 길이는 $t+t^3/3$ 이고, $t=1$ 까지는 $4/3$ 이다. 단위 법선은 $(-2t,\ 1-t^2)/(1+t^2)$ 이라 평행 곡선 $(x,y)+d\cdot(-2t,1-t^2)/(1+t^2)$ 이 유리식으로 적힌다.

# 정의

평면의 다항식 곡선 $r(t)=(x(t),y(t))$ 의 도함수 $r'(t)$ 를 **호도그래프(hodograph)** 라 한다. 다항식 $\sigma(t)$ 가 있어 다음이 성립하면 $r$ 을 **Pythagorean-hodograph 곡선** 이라 한다[^1].

$$
x'(t)^2+y'(t)^2=\sigma(t)^2
$$

$\sigma$ 가 속력이고, $s(t)=\int_0^t\sigma(\tau)\thinspace d\tau$ 가 호의 길이다. 직관 절의 곡선은 $\sigma=1+t^2$ 인 3차 PH 곡선이고, 포물선은 PH 곡선이 아니다.

# 성질

## 호도그래프의 꼴

다항식 $x'$, $y'$, $\sigma$ 가 $x'^2+y'^2=\sigma^2$ 을 만족하는 것은 다항식 $w$ 와 서로소인 다항식 $u$, $v$ 가 있어 다음과 같은 것과 동치다[^1].

$$
x'=w\thinspace(u^2-v^2),\qquad y'=2w\thinspace uv,\qquad\sigma=w\thinspace(u^2+v^2)
$$

증명의 요지. $(x'+iy')(x'-iy')=\sigma^2$ 이고 복소계수 다항식환은 유일 인수분해 정역이다. 공통 인수 $w$ 를 뺀 $x'+iy'$ 와 $x'-iy'$ 는 서로소이므로 각각 제곱이고, $x'+iy'=w\thinspace(u+iv)^2$ 이 된다. Pythagoras 세 쌍의 매개화를 정수 대신 다항식에서 한 것이다. 직관 절은 $w=1$, $u=1$, $v=t$ 다.

## 차수

$w=1$ 이고 $u$, $v$ 가 $m$ 차이면 호도그래프는 $2m$ 차, 곡선은 $2m+1$ 차다. 그래서 PH 곡선의 차수는 홀수이고, 직선이 아닌 가장 낮은 차수는 $u$, $v$ 가 일차식인 3차다.

## 3차 PH 곡선의 제어 다각형

3차 [Bézier 곡선](bezier-curves.md)의 제어 다각형의 세 변을 $L_1,L_2,L_3$ 이라 하고, 이웃한 변 사이의 회전각을 $\theta_1,\theta_2$ 라 한다. 이 곡선이 PH 곡선인 것은 다음 두 조건이 함께 성립하는 것과 동치다[^1].

$$
\lvert L_2\rvert^2=\lvert L_1\rvert\thinspace\lvert L_3\rvert,\qquad\theta_1=\theta_2
$$

직관 절의 곡선은 제어점이 $(0,0)$, $(1/3,0)$, $(2/3,1/3)$, $(2/3,1)$ 이다. 변의 길이가 $1/3$, $\sqrt2/3$, $2/3$ 이라 $2/9=1/3\cdot 2/3$ 이고, 두 회전각이 모두 $45°$ 다.

## 유리 평행 곡선

PH 곡선의 단위 법선은 $(-y',x')/\sigma$ 이므로, 거리 $d$ 의 평행 곡선 $r+d\thinspace(-y',x')/\sigma$ 은 유리 곡선이다. 곡선의 차수가 $n$ 이면 평행 곡선은 $2n-1$ 차 유리 곡선이다[^2]. 직관 절에서 $n=3$ 이고 평행 곡선의 분모는 $1+t^2$, 분자는 $5$ 차다.

## 공간 PH 곡선

공간 곡선에서 $x'^2+y'^2+z'^2=\sigma^2$ 인 호도그래프는 사원수 다항식 $\mathcal A(t)$ 로 $r'=\mathcal A\thinspace\mathbf i\thinspace\bar{\mathcal A}$ 꼴로 적힌다[^2]. 평면에서 복소수의 제곱이 하던 일을 사원수가 한다.

# 활용

- 수치 제어 가공의 보간기. 공구가 곡선을 따라 일정한 속력으로 움직이도록 매개변수를 정할 때, 길이 $s(t)$ 가 다항식이라 목표 길이 $L$ 에 대한 방정식 $s(t)=L$ 을 [Newton 법](newton-method.md)으로 빠르게 푼다[^2].
- 공구 경로의 평행 곡선. 공구 반지름만큼 떨어진 경로를 근사 없이 유리 곡선으로 표현해 CAD(computer-aided design) 시스템의 [NURBS](nurbs.md)로 그대로 넘긴다.
- 곡선 설계의 [Hermite 보간](hermite-interpolation.md). 두 끝점과 끝점의 도함수를 주고 5차 PH 곡선으로 잇는 문제는 복소수의 이차방정식으로 풀린다[^2].

[^1]: R. T. Farouki, T. Sakkalis, "Pythagorean hodographs", *IBM Journal of Research and Development* 34 (1990), 736–752.
[^2]: R. T. Farouki, *Pythagorean-Hodograph Curves: Algebra and Geometry Inseparable*, Springer (2008).

# 연관 문서

## 선수지식

- [Bézier 곡선](bezier-curves.md)
- [Pythagoras 세 쌍](pythagorean-triples.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #algebra #differential_geometry
