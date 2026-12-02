# 점근 보존 방법

# 개요

**점근 보존 방법(asymptotic-preserving scheme, AP scheme)** 은 작은 매개변수 $\varepsilon$ 이 든 방정식의 수치 방법 가운데, $\varepsilon\to 0$ 에서 극한 방정식의 올바른 수치 방법이 되고 걸음 크기를 $\varepsilon$ 과 상관없이 잡을 수 있는 방법이다. 기체 입자가 아주 자주 부딪히면 입자 분포는 순간마다 평형으로 끌려가고, 전체 밀도는 확산 방정식을 따른다. 충돌 시간 $\varepsilon$ 을 그대로 풀어 쓰는 방법은 걸음 크기를 $\varepsilon$ 보다 작게 잡아야 해서, $\varepsilon$ 이 작으면 계산이 끝나지 않는다.

이 방법은 평형으로 끌어당기는 항을 음함수로 처리해 걸음 크기를 $\varepsilon$ 에서 떼어 내고, $\varepsilon\to 0$ 에서 그 항이 상태를 평형에 고정하게 한다. 그러면 같은 프로그램이 $\varepsilon$ 이 크든 작든 쓸 수 있다.

# 직관

다음 계에서 $y$ 는 시간 $\varepsilon$ 안에 $-x$ 로 끌려간다.

$$
x'=y,\qquad y'=-\frac{y+x}{\varepsilon}
$$

$\varepsilon\to 0$ 이면 $y=-x$ 에 붙고, $x$ 는 극한 방정식 $x'=-x$ 를 따른다. $\varepsilon=0.001$, 걸음 $h=0.1$, 처음 값 $x_0=1$, $y_0=0$ 으로 푼다.

양함수 [Euler 방법](euler-method.md)은 걸음마다 $y$ 에 $1-h/\varepsilon=-99$ 를 곱하는 꼴이라 $y$ 가 $-100$, $9800$, $-969300$ 으로 터진다. 터지지 않으려면 $h\lt 2\varepsilon=0.002$ 여야 한다.

$x$ 는 양함수로, 끌어당기는 항은 걸음 끝 값으로 쓴다.

$$
x\_{n+1}=x_n+hy_n,\qquad y\_{n+1}=y_n-\frac h\varepsilon\bigl(y\_{n+1}+x\_{n+1}\bigr)
$$

$y\_{n+1}$ 에 대한 일차방정식이라 $y\_{n+1}=(y_n-100x\_{n+1})/101$ 이다. 값은 $(x,y)=(1,-0.990)$, $(0.901,-0.902)$, $(0.811,-0.812)$ 로 나온다. 첫 걸음에서 $y$ 가 $-x$ 근처로 옮겨 가고, 그 뒤 $x$ 는 $x'=-x$ 에 양함수 Euler 방법을 쓴 값 $0.9$, $0.81$ 과 $0.001$ 정도만 다르다.

$\varepsilon\to 0$ 이면 둘째 식에서 $y\_{n+1}=-x\_{n+1}$ 이 되고, 첫째 식은 $x\_{n+1}=x_n-hx_n$ 이 된다. 이 식은 극한 방정식 $x'=-x$ 의 양함수 Euler 방법이다.

# 정의

## 특이 섭동 문제와 극한

매개변수 $\varepsilon\gt 0$ 이 든 문제 $F^\varepsilon$ 의 해가 $\varepsilon\to 0$ 에서 극한 문제 $F^0$ 의 해로 수렴한다고 둔다. 직관 절에서 $F^\varepsilon$ 은 $(x,y)$ 의 계이고 $F^0$ 은 $x'=-x$, $y=-x$ 다.

## 점근 보존

걸음 크기 $h$ 의 수치 방법 $P^\varepsilon_h$ 가 다음 두 조건을 만족하면 **점근 보존 방법(asymptotic-preserving scheme)** 이라 한다[^1].

1. $h$ 를 고정하고 $\varepsilon\to 0$ 으로 보내면 $P^\varepsilon_h$ 가 $F^0$ 과 일관된 수치 방법 $P^0_h$ 로 간다.
2. 안정성을 위한 $h$ 의 조건이 $\varepsilon$ 에 의존하지 않는다.

직관 절의 방법에서 $P^0_h$ 는 $x'=-x$ 의 양함수 Euler 방법이고, 안정 조건은 그 방법의 조건 $h\lt 2$ 다. 양함수 Euler 방법은 조건 $h\lt 2\varepsilon$ 이 $\varepsilon$ 에 의존하므로 점근 보존이 아니다.

# 성질

## IMEX Runge–Kutta 방법의 극한

다음 꼴의 계를 둔다. $y$ 방정식의 끌어당기는 항 $g$ 는 $y=\varphi(x)$ 에서만 $0$ 이고, $\partial g/\partial y$ 가 가역이다.

$$
x'=f(x,y),\qquad y'=\frac1\varepsilon g(x,y)
$$

$f$ 는 양함수 표 $(A,b)$ 로, $g/\varepsilon$ 은 음함수 표 $(\tilde A,\tilde b)$ 로 처리하는 [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md)을 쓴다. $\tilde A$ 가 가역이면 $\varepsilon\to 0$ 에서 모든 단의 값이 $Y_i=\varphi(X_i)$ 를 만족하고, $x$ 의 갱신은 극한 방정식 $x'=f(x,\varphi(x))$ 에 양함수 표 $(A,b)$ 를 쓴 것이 된다[^2].

증명의 요지. $y$ 의 단 방정식에 $\varepsilon$ 을 곱하면 다음이 나온다.

$$
\sum\_{j\le i}\tilde a\_{ij}\thinspace g(X_j,Y_j)=\frac\varepsilon h\Bigl(Y_i-y_n\Bigr)
$$

우변은 $\varepsilon\to 0$ 에서 $0$ 으로 가고, $\tilde A$ 가 가역이므로 모든 $j$ 에서 $g(X_j,Y_j)\to 0$, 곧 $Y_j\to\varphi(X_j)$ 다. 이것을 $x$ 의 단 방정식에 넣으면 $X_i=x_n+h\sum\_{j\lt i}a\_{ij}f\bigl(X_j,\varphi(X_j)\bigr)$ 이다.

## 마지막 값과 처음 층

음함수 표의 마지막 행이 $\tilde b$ 와 같으면, 곧 음함수 방법이 강성 정확(stiffly accurate)이면 $y\_{n+1}$ 이 마지막 단의 값이므로 $\varepsilon\to 0$ 에서 $y\_{n+1}=\varphi(x\_{n+1})$ 이다[^2]. 이 조건이 없으면 단은 평형에 있어도 $y\_{n+1}$ 이 평형에서 벗어날 수 있다.

처음 값이 평형에 있지 않으면, $\varepsilon$ 이 작을 때 참해는 시간 $\varepsilon$ 정도의 처음 층(initial layer)에서 평형으로 옮겨 간다. 강성 정확한 방법은 이 층을 풀지 않고 첫 걸음에 평형으로 옮긴다. 직관 절에서 $y_0=0$ 이 첫 걸음 뒤 $-0.990$ 이 된 것이 이 경우다.

# 활용

- 운동 방정식의 확산 극한. 충돌 시간이 작은 Boltzmann 방정식과 BGK(Bhatnagar–Gross–Krook) 모형에서 충돌 항을 음함수로 두어, 같은 방법이 희박 기체와 확산 영역을 함께 푼다[^3].
- 완화 항이 있는 쌍곡형 방정식. 완화 시간 $\varepsilon\to 0$ 에서 보존 법칙으로 가는 계를 [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md)으로 풀어, 극한에서 보존 법칙의 양함수 방법을 얻는다[^2].
- 낮은 Mach 수 유동과 준중성 플라스마. 음파 속도나 플라스마 진동수가 매개변수의 역수로 커지는 항을 음함수로 처리해, 걸음 크기를 유체 속도로만 정한다[^3].

[^1]: S. Jin, "Efficient asymptotic-preserving (AP) schemes for some multiscale kinetic equations", *SIAM Journal on Scientific Computing* 21 (1999), 441–454.
[^2]: L. Pareschi, G. Russo, "Implicit-explicit Runge–Kutta schemes and applications to hyperbolic systems with relaxation", *Journal of Scientific Computing* 25 (2005), 129–155.
[^3]: S. Jin, "Asymptotic preserving (AP) schemes for multiscale kinetic and hyperbolic equations: a review", *Rivista di Matematica della Università di Parma* 3 (2012), 177–216.

# 연관 문서

## 선수지식

- [IMEX Runge–Kutta 방법](imex-runge-kutta-methods.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #computation #algorithms
