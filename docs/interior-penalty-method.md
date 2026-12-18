# 내부 벌점 방법

# 개요

**내부 벌점 방법(interior penalty method)** 은 칸마다 따로 다항식을 두는 근사해로 $-u''=f$ 같은 타원형 방정식을 풀 때, 칸 경계에서 값이 끊어진 만큼 벌점을 매겨 근사해를 연속에 가깝게 만드는 방법이다. [불연속 Galerkin 방법](discontinuous-galerkin-method.md)은 흐름의 방향으로 경계값을 골랐지만, 열이 퍼지는 문제에는 그런 방향이 없다.

내부 벌점 방법은 경계의 도약을 제곱한 항을 약한 꼴에 더하고, 이 항의 계수가 충분히 크면 해가 하나로 정해진다.

# 직관

[Poisson 방정식](poisson-equation.md) $-u''=f$ 를 $(0,1)$ 에서 $u(0)=u(1)=0$ 으로 푼다. 너비 $h$ 인 칸마다 $u$ 를 상수 $u_j$ 로 놓으면 칸 안에서 $u'=0$ 이라, 미분으로는 칸들 사이의 관계가 하나도 생기지 않는다.

경계 $x_{j+1/2}$ 의 도약 $\lbrack u\rbrack=u_j-u_{j+1}$ 에 대해 $(\sigma/h)\lbrack u\rbrack\lbrack v\rbrack$ 를 모든 경계에서 더한 값을 약한 꼴로 쓴다. 칸 $j$ 에서만 $1$ 인 $v$ 를 넣으면 경계 두 곳의 도약 $\lbrack v\rbrack$ 가 $1$ 과 $-1$ 이라 다음 식이 나온다.

$$
\frac{\sigma}{h}\left(2u_j-u_{j-1}-u_{j+1}\right)=hf_j
$$

$\sigma=1$ 이면 이것은 $-u''$ 를 세 점 차분으로 바꾼 식이다. 칸 안에서 일차식을 쓰면 미분 항이 살아나고, 도약 항은 칸을 잇는 역할을 계속 한다.

# 정의

## 도약과 평균

칸 경계 $x_{j+1/2}$ 에서 왼쪽 값 $v^-$ 와 오른쪽 값 $v^+$ 로 **도약(jump)** $\lbrack v\rbrack=v^--v^+$ 와 **평균(average)** $\lbrace v\rbrace=(v^-+v^+)/2$ 를 정한다. 양 끝 $0$ 과 $1$ 에서는 바깥 값을 $0$ 으로 보아 도약을 정하고, $\lbrace v'\rbrace$ 는 안쪽 값으로 둔다.

직관 절에서 경계 $x_{j+1/2}$ 의 $\lbrack u\rbrack$ 는 $u_j-u_{j+1}$ 이다.

## 대칭 내부 벌점 방법

불연속 다항식 공간 $V_h^k$ 에서 다음 쌍선형 형식을 쓴다.

$$
a_h(u,v)=\sum\int_Ku'v'\thinspace dx-\sum\left(\lbrace u'\rbrace\lbrack v\rbrack+\lbrace v'\rbrace\lbrack u\rbrack\right)+\sum\frac{\sigma}{h}\lbrack u\rbrack\lbrack v\rbrack
$$

첫 합은 모든 칸 $K$ 에 걸치고, 뒤의 두 합은 양 끝을 포함한 모든 칸 경계 $F$ 에 걸친다.

모든 $v\in V_h^k$ 에서 $a_h(u_h,v)=\int fv\thinspace dx$ 인 $u_h\in V_h^k$ 를 구하는 것이 **대칭 내부 벌점 방법(symmetric interior penalty Galerkin method, SIPG)** 이다. $\sigma\gt 0$ 을 **벌점 계수(penalty parameter)** 라 한다. 직관 절은 $k=0$ 이라 앞의 두 합이 $0$ 이다.

가운데 합의 $\lbrace v'\rbrace\lbrack u\rbrack$ 를 $-$ 대신 $+$ 로 둔 것을 **비대칭 내부 벌점 방법(nonsymmetric interior penalty Galerkin method, NIPG)** 이라 한다.

# 성질

## 일관성

$u$ 가 매끄러운 참해이면 모든 $v\in V_h^k$ 에서 $a_h(u,v)=\int fv\thinspace dx$ 다.

칸마다 $-u''v$ 를 부분적분해 더하면, $\int_Ku'v'\thinspace dx$ 를 모든 칸에서 더한 값에서 경계항 $\lbrack u'v\rbrack$ 를 모든 경계에서 더한 값을 뺀 것이 나온다. $u'$ 이 연속이라 $\lbrack u'v\rbrack=\lbrace u'\rbrace\lbrack v\rbrack$ 이고, $\lbrack u\rbrack=0$ 이라 $\lbrace v'\rbrace\lbrack u\rbrack$ 항과 벌점 항이 $0$ 이다.

## 벌점 계수와 강제성

$k=1$ 이고 칸 너비가 모두 $h$ 이면, $\sigma\gt 3$ 일 때 모든 $v\in V_h^1$ 에서 다음 부등식이 성립한다.

$$
a_h(v,v)\ge\frac12\sum\int_Kv'^2\thinspace dx+(\sigma-3)\sum\frac{\lbrack v\rbrack^2}{h}
$$

첫 합은 모든 칸 $K$ 에, 둘째 합은 모든 칸 경계에 걸친다.

칸 $K$ 에서 $v'$ 은 상수 $c_K$ 다. $2\vert\lbrace v'\rbrace\lbrack v\rbrack\vert\le\varepsilon h\lbrace v'\rbrace^2+\lbrack v\rbrack^2/(\varepsilon h)$ 와 $\lbrace v'\rbrace^2\le(c_L^2+c_R^2)/2$ 를 경계마다 쓰면, 한 칸은 많아야 $1.5$ 번 세어진다. 그래서 가운데 합의 크기는 $hc_K^2$ 을 모든 칸에서 더한 값의 $1.5\varepsilon$ 배와, $\lbrack v\rbrack^2/(\varepsilon h)$ 를 모든 경계에서 더한 값의 합 이하다. $\varepsilon=1/3$ 으로 두면 위 식이 나온다.

이 하한에서 $a_h$ 가 도약까지 넣은 노름에 대해 [Lax–Milgram 정리](lax-milgram.md)의 강제(coercive) 조건을 만족하고, 해가 하나로 정해진다. 벌점 계수가 너무 작으면 가운데 합이 첫 합을 이겨 $a_h(v,v)\lt 0$ 인 $v$ 가 생길 수 있다.

## 다차원의 벌점 하한

$d$ 차원에서는 $u'$ 대신 기울기 $\nabla u$ 를, 칸 경계점 대신 칸의 면 $F$ 를 쓴다. 면마다 단위 법선 $n$ 을 정해 $n$ 이 가리키는 쪽 값을 $v^+$ 로 두고 $\partial_nv=\nabla v\cdot n$ 으로 쓴다. 쌍선형 형식의 세 합은 칸 위 적분 $\int_K\nabla u\cdot\nabla v\thinspace dx$, 면 위 적분 $\int_F\lbrace\partial_nu\rbrace\lbrack v\rbrack\thinspace ds$, 벌점 항 $\int_F\eta_F\lbrack u\rbrack\lbrack v\rbrack\thinspace ds$ 로 바뀐다. 1 차원에서는 $\eta_F=\sigma/h$ 다.

칸이 $d$ 차원 단체(simplex) $K$ 이고 $w$ 가 차수 $p$ 이하의 다항식이면, $K$ 의 면 $F$ 에서 다음 **역 trace 부등식(inverse trace inequality)** 이 성립한다[^2].

$$
\int_Fw^2\thinspace ds\le\frac{(p+1)(p+d)}{d}\frac{\vert F\vert}{\vert K\vert}\int_Kw^2\thinspace dx
$$

$\vert F\vert$ 와 $\vert K\vert$ 는 면의 넓이와 칸의 부피다. 1 차원에서 $p=1$ 이면 상수가 $4/h$ 이고, $(0,h)$ 의 $w=1-3x/(2h)$ 에서 $w(0)^2=1$, $\int_0^hw^2\thinspace dx=h/4$ 라 등호가 성립한다.

$\nabla v$ 의 성분은 차수 $k-1$ 이므로 $p=k-1$ 을 넣어 칸 $K$ 와 그 면 $F$ 마다 다음 수를 둔다.

$$
t_{K,F}^2=\frac{k(k+d-1)}{d}\frac{\vert F\vert}{\vert K\vert}
$$

내부 면에서 $\gamma_F=((d+1)/2)\left(t_{K_1,F}^2+t_{K_2,F}^2\right)$, 경계 면에서 $\gamma_F=2(d+1)t_{K,F}^2$ 로 둔다. 모든 면에서 $\eta_F\gt\gamma_F$ 이면 모든 $v\in V_h^k$ 에서 다음 부등식이 성립한다.

$$
a_h(v,v)\ge\frac12\sum\int_K\vert\nabla v\vert^2\thinspace dx+\sum(\eta_F-\gamma_F)\int_F\lbrack v\rbrack^2\thinspace ds
$$

첫 합은 모든 칸 $K$ 에, 둘째 합은 모든 면 $F$ 에 걸친다.

증명은 면 적분에 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)을 쓰는 데서 시작한다. 그다음 $\partial_nv$ 의 면 노름을 역 trace 부등식으로 $t_{K,F}$ 와 칸 노름의 곱으로 누른다. 그 곱마다 칸 쪽 몫이 $\int_K\vert\nabla v\vert^2$ 의 $1/(2(d+1))$ 배가 되도록 [산술-기하 평균 부등식](am-gm-inequality.md)을 쓴다. 단체의 면은 $d+1$ 개이므로 한 칸의 기울기 항은 많아야 절반만 쓰인다.

$d=1$, $k=1$ 이면 $t_{K,F}^2=1/h$ 라 내부 경계에서 $\gamma_F=2/h$, 양 끝에서 $4/h$ 이고, $\sigma\gt 4$ 면 충분하다. 앞 절에서 직접 센 $\sigma\gt 3$ 보다 거친 조건이다. 하한은 차수 $k$ 에 대해 $k^2$ 처럼 자라고, 납작한 칸에서는 $\vert F\vert/\vert K\vert$ 가 커져 함께 자란다. 역 trace 부등식의 상수로 면마다 벌점 계수를 정하는 식은 Shahbazi 가 제시했다[^3].

## 오차의 차수

참해가 매끄럽고 $\sigma$ 가 충분히 크면 대칭 내부 벌점 방법의 오차는 도약까지 넣은 에너지 노름에서 $O(h^k)$, $L^2$ 노름에서 $O(h^{k+1})$ 이다[^1]. 비대칭 방법은 $a_h(v,v)$ 에서 가운데 합이 지워져 모든 $\sigma\gt 0$ 에서 강제이지만, 쌍선형 형식이 대칭이 아니어서 $L^2$ 오차의 차수가 하나 낮아질 수 있다[^1].

# 활용

- 행렬 조립. 칸 사이의 결합이 경계 항에만 있어, 칸마다 차수가 다르거나 칸 경계가 맞지 않는 격자를 [유한요소법](finite-element-method.md)의 조립 절차 그대로 다룬다.
- 확산과 수송이 섞인 문제. 확산 항은 이 방법으로, 수송 항은 불연속 Galerkin 방법의 바람 위쪽 플럭스로 같은 공간 $V_h^k$ 에서 함께 쓴다.
- 대칭 양의 정부호 연립방정식. $\sigma$ 가 충분히 크면 대칭 방법의 강성 행렬이 대칭 양의 정부호라 [켤레기울기법](conjugate-gradient.md)으로 푼다.

[^1]: D. N. Arnold, F. Brezzi, B. Cockburn, L. D. Marini, "Unified analysis of discontinuous Galerkin methods for elliptic problems", *SIAM Journal on Numerical Analysis* 39 (2002), 1749–1779.

[^2]: T. Warburton, J. S. Hesthaven, "On the constants in hp-finite element trace inverse inequalities", *Computer Methods in Applied Mechanics and Engineering* 192 (2003), 2765–2773.

[^3]: K. Shahbazi, "An explicit expression for the penalty parameter of the interior penalty method", *Journal of Computational Physics* 205 (2005), 401–407.

# 연관 문서

## 선수지식

- [불연속 Galerkin 방법](discontinuous-galerkin-method.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #analysis #functional_analysis #algorithms
