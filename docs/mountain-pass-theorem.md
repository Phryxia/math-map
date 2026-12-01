# 산길 정리

# 개요

**산길 정리(mountain pass theorem)** 는 두 골짜기를 잇는 길들이 넘는 가장 낮은 고개에서 기울기가 $0$ 이라는 정리다. 높이가 $0$ 인 두 골짜기 바닥 $(-1,0)$ 과 $(1,0)$ 사이에 둑이 있으면, 한쪽 바닥에서 다른 쪽 바닥으로 가는 길은 어디선가 둑을 넘어야 한다. 두 바닥은 최솟점이므로 최솟점을 찾는 방법으로는 둑 위의 점을 찾을 수 없다. 산길 정리는 길마다 가장 높은 점의 높이를 재고 그 가운데 가장 낮은 값을 잡아, 그 높이에 기울기가 $0$ 인 점이 있음을 보인다.

# 직관

두 변수 함수 $f(x,y)=(x^2-1)^2+y^2$ 을 땅의 높이로 본다. $f$ 는 음이 아니고 $f=0$ 인 점은 $(-1,0)$ 과 $(1,0)$ 둘뿐이다. 두 점을 잇는 연속인 길은 어디선가 $x=0$ 인 직선을 지나고, 그 직선 위에서 높이는 $f(0,y)=1+y^2\ge 1$ 이다. 그래서 어느 길을 골라도 길 위의 가장 높은 점은 $1$ 이상이다.

$x$ 축을 따라가는 길은 $x=0$ 에서 가장 높고 그 높이가 $1$ 이다. 따라서 길마다의 최고 높이 가운데 가장 낮은 값은 $1$ 이고, 그 값을 주는 점이 $(0,0)$ 이다. 편미분은 $f_x=4x(x^2-1)$, $f_y=2y$ 이므로 $(0,0)$ 에서 둘 다 $0$ 이다. $x$ 방향으로는 극대이고 $y$ 방향으로는 극소인 안장점(saddle point)이다.

이 계산은 $f$ 를 알고 직선 $x=0$ 을 찾아서 했다. 함수가 무한차원 공간 위에 있고 식으로 풀 수 없을 때도, 길들의 최고 높이 가운데 가장 낮은 값에 기울기가 $0$ 인 점이 있는지를 묻는 것이 산길 정리다.

# 정의

$X$ 는 [Banach 공간](banach-spaces.md)이고 $f:X\to\mathbb R$ 은 연속인 Fréchet 도함수(Fréchet derivative) $f'$ 를 갖는 함수다. $f'(u)=0$ 인 점 $u$ 를 **임계점(critical point)**, 그때의 값 $f(u)$ 를 **임계값(critical value)** 이라 한다. 직관 절의 $(0,0)$ 은 임계점이고 $1$ 은 임계값이다.

$f(u_n)$ 이 유계이고 $\Vert f'(u_n)\Vert\to 0$ 인 열을 Palais–Smale 열(Palais–Smale sequence)이라 한다. 모든 Palais–Smale 열이 수렴하는 부분열을 가지면 $f$ 가 **Palais–Smale 조건(Palais–Smale condition)** 을 만족한다고 한다. 직관 절의 $f$ 에서는 $f(u_n)$ 이 유계이면 $u_n$ 이 유계이므로 [Bolzano–Weierstrass 정리](bolzano-weierstrass.md)로 이 조건이 성립한다.

두 점 $u_0$, $e$ 와 $r\gt 0$ 이 다음을 만족하면 $f$ 가 **산길 기하(mountain pass geometry)** 를 갖는다고 한다.

$$
\Vert e-u_0\Vert\gt r,\qquad \inf_{\Vert u-u_0\Vert=r}f(u)\gt\max\lbrace f(u_0),f(e)\rbrace
$$

직관 절에서는 $u_0=(-1,0)$, $e=(1,0)$, $r=1$ 이다. 반지름 $1$ 인 원 위에서 $f$ 는 양수이고 원은 콤팩트하므로 최솟값이 양수이며, $f(u_0)=f(e)=0$ 이다.

$u_0$ 에서 $e$ 로 가는 길의 모임과 고개의 높이는 다음과 같다.

$$
\begin{aligned}
\Gamma&=\lbrace\gamma\in C(\lbrack 0,1\rbrack,X):\gamma(0)=u_0,\quad\gamma(1)=e\rbrace\cr
c&=\inf_{\gamma\in\Gamma}\thinspace\max_{0\le t\le 1}f(\gamma(t))
\end{aligned}
$$

산길 정리는 다음 진술이다.[^1] $f$ 가 Palais–Smale 조건과 산길 기하를 만족하면 $c$ 는 임계값이다. 곧 $f(u)=c$ 이고 $f'(u)=0$ 인 점 $u$ 가 있다.

모든 길이 반지름 $r$ 인 구면을 지나므로 $c$ 는 구면 위의 하한 이상이고, 그래서 $u$ 는 $u_0$ 과도 $e$ 와도 다르다. 직관 절에서 $c=1$ 이고 $u=(0,0)$ 이다.

# 성질

## 증명의 요지

$\Gamma$ 에 최대 거리 $d(\gamma,\eta)=\max_t\Vert\gamma(t)-\eta(t)\Vert$ 를 주면 완비 거리 공간이다. 함수 $\Phi(\gamma)=\max_tf(\gamma(t))$ 는 연속이고 하한이 $c$ 다.

$\Phi$ 에 [Ekeland 변분 원리](ekeland-variational-principle.md)를 쓰면 $\Phi(\gamma_n)\to c$ 이고, 주변에서 $\Phi$ 가 기울기 $1/n$ 보다 빨리 떨어지지 않는 길 $\gamma_n$ 이 나온다. $\gamma_n$ 위에서 높이가 $c$ 에 가까운 점 가운데 $\Vert f'\Vert$ 가 큰 점만 있었다면, 그 점들을 $-f'$ 방향으로 조금 밀어 $\Phi$ 를 더 빨리 내릴 수 있다. 산길 기하 덕분에 이 밀기는 끝점을 움직이지 않는다. 그래서 $f(u_n)\to c$ 이고 $f'(u_n)\to 0$ 인 점 $u_n\in\gamma_n$ 이 있다.

이 열은 Palais–Smale 열이므로 수렴하는 부분열을 갖는다. 극한 $u$ 에서 $f$ 와 $f'$ 의 연속성으로 $f(u)=c$, $f'(u)=0$ 이다.

## Palais–Smale 조건이 없는 반례

유한차원에서도 Palais–Smale 조건을 빼면 정리가 성립하지 않는다.[^2] 다음 함수를 본다.

$$
f(x,y)=x^2+(1-x)^3y^2
$$

원점 근처에서 $f$ 는 $x^2+y^2$ 에 가까우므로 원점은 엄격한 극소점이고, $f(4,1)=16-27=-11\lt 0$ 이다. 그래서 $u_0=(0,0)$, $e=(4,1)$ 과 작은 $r$ 로 산길 기하가 성립하고 $c\gt 0$ 이다.

편미분 $f_y=2(1-x)^3y$ 가 $0$ 이면 $y=0$ 이거나 $x=1$ 이다. $y=0$ 이면 $f_x=2x$ 이므로 $x=0$ 이고, $x=1$ 이면 $f_x=2-3(1-x)^2y^2=2$ 다. 따라서 임계점은 원점 하나뿐이고 높이 $c$ 의 임계점은 없다. 정리의 결론이 틀리므로 이 $f$ 의 Palais–Smale 열 가운데 수렴하는 부분열이 없는 것이 있다.

## 강압적인 함수

$X=\mathbb R^n$ 이고 $\Vert u\Vert\to\infty$ 일 때 $f(u)\to\infty$ 이면 $f$ 는 Palais–Smale 조건을 만족한다. $f(u_n)$ 이 유계이면 $u_n$ 이 유계이고, 유계인 열은 수렴하는 부분열을 갖는다. 그래서 강압적인 $C^1$ 함수가 두 개의 엄격한 극소점을 가지면 그 둘과 다른 임계점이 하나 더 있다. 직관 절의 $f$ 가 이 경우다.

# 활용

## 반선형 타원 방정식

유계 영역 $\Omega\subset\mathbb R^n$ 위에서 $\Omega$ 의 경계에서 $0$ 인 해를 찾는 방정식 $-\Delta u=\vert u\vert^{p-2}u$ 를 본다. 해는 [Sobolev 공간](sobolev-spaces.md) $H^1_0(\Omega)$ 위의 다음 범함수의 임계점이다.

$$
I(u)=\frac12\int_\Omega\vert\nabla u\vert^2\thinspace dx-\frac1p\int_\Omega\vert u\vert^p\thinspace dx
$$

$n\ge 3$ 에서 $2\lt p\lt 2n/(n-2)$ 이면 Sobolev 부등식(Sobolev inequality)으로 원점이 엄격한 극소점이고, $t\to\infty$ 일 때 $I(tv)\to-\infty$ 이며, Rellich 콤팩트 매장(Rellich compact embedding)으로 Palais–Smale 조건이 성립한다. 산길 정리가 $0$ 이 아닌 해를 준다.[^1] $p=2n/(n-2)$ 이면 매장이 콤팩트가 아니어서 Palais–Smale 조건이 깨진다.

## 다른 쓰임

- [변분법](calculus-of-variations.md). 최소화로 얻는 해는 범함수의 최솟점뿐이다. 산길 정리는 최솟점이 아닌 임계점, 곧 Hamilton 계의 주기 궤도나 두 극소 [측지선](geodesics.md) 사이의 측지선 같은 안장점 해의 존재를 준다.
- [Lusternik–Schnirelmann 범주](lusternik-schnirelmann-category.md). 길의 모임 $\Gamma$ 대신 범주가 $k$ 이상인 집합의 모임 위에서 같은 최소최대를 잡으면 임계값이 여러 개 나오고, 임계점 수의 하한이 된다.

[^1]: A. Ambrosetti, P. H. Rabinowitz, "Dual variational methods in critical point theory and applications", *Journal of Functional Analysis* 14, 1973, pp. 349–381.
[^2]: H. Brezis, L. Nirenberg, "Remarks on finding critical points", *Communications on Pure and Applied Mathematics* 44, 1991, pp. 939–963.

# 연관 문서

## 선수지식

- [Ekeland 변분 원리](ekeland-variational-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis #optimization
