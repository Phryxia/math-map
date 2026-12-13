# 후방 확률미분방정식

# 개요

**후방 확률미분방정식(backward stochastic differential equation, BSDE)** 은 시작값 대신 끝값을 주고, 미래를 보지 않는 과정으로 그 끝값에 닿게 하는 [확률미분방정식](stochastic-differential-equations.md)이다. 만기 $T$ 에 [Brown 운동](brownian-motion.md)의 제곱 $W_T^2$ 를 지급하는 계약이 있으면, 지금 시각 $t$ 에서 그 계약의 값과 보유할 양을 $W$ 의 지금까지의 경로만 보고 정해야 한다. 끝에서부터 $dY=0$ 을 거꾸로 풀면 $Y_t=W_T^2$ 이 되어 미래의 값을 쓴다. BSDE 는 값 $Y$ 와 함께 잡음에 곱하는 과정 $Z$ 를 미지수로 두어, $Z\thinspace dW$ 항이 미래에 대한 정보를 흡수하게 한다.

# 직관

끝값 $\xi=W_T^2$ 를 주고 $Y_T=\xi$ 인 적합 과정 $Y$ 를 찾는다. 적합 과정은 시각 $t$ 의 값이 $t$ 까지의 경로만으로 정해지는 과정이다. 시각 $t$ 까지의 정보로 $\xi$ 를 가장 잘 맞히는 값은 [조건부 기댓값](conditional-expectation.md)이다. $W_T=W_t+(W_T-W_t)$ 에서 뒤의 증분이 평균 $0$, 분산 $T-t$ 로 지금까지와 독립이므로, 제곱을 전개하면 교차항의 평균이 $0$ 이다.

$$
\begin{aligned}
Y_t&=\mathbb E\lbrack W_T^2\mid\mathcal F_t\rbrack\cr
&=W_t^2+(T-t)
\end{aligned}
$$

$T=1$ 이면 오늘의 값은 $Y_0=1$ 이다. Itô 공식으로 $d(W_t^2)=2W_t\thinspace dW_t+dt$ 이고 $d(T-t)=-dt$ 이므로 두 $dt$ 가 지워진다.

$$
dY_t=2W_t\thinspace dW_t
$$

$t$ 에서 $T$ 까지 적분하면 $Y_T-Y_t$ 가 확률적분이 되므로 다음과 같다.

$$
Y_t=\xi-\int_t^T 2W_s\thinspace dW_s
$$

$Y_t$ 는 $\xi$ 에서 확률적분 하나를 뺀 것이다. $Z_t=2W_t$ 는 시각 $t$ 에 정해지는 양이고, 이 항이 빠지면 $Y_t=\xi$ 가 되어 미래를 쓴다. 계약의 말로는 $Z_t$ 가 시각 $t$ 에 들고 있어야 할 $W$ 의 양이다.

금리 $r$ 로 할인하면 $Y_t=e^{-r(T-t)}(W_t^2+T-t)$ 다. 할인 인수를 미분하면 $rY_t\thinspace dt$ 가 생기므로 같은 계산이 다음을 준다.

$$
\begin{aligned}
Y_t&=\xi-\int_t^T rY_s\thinspace ds-\int_t^T Z_s\thinspace dW_s\cr
Z_t&=2e^{-r(T-t)}W_t
\end{aligned}
$$

$T=1$, $r=0.05$ 이면 $Y_0=e^{-0.05}\approx 0.951$ 이다.

# 정의

$W$ 를 $d$ 차원 Brown 운동, $(\mathcal F_t)$ 를 $W$ 가 생성하는 여과라 하자. 끝값 $\xi$ 는 $\mathcal F_T$ 가측이고 $\mathbb E\lbrack\vert\xi\vert^2\rbrack\lt\infty$ 다. **생성자(driver)** $f(t,y,z)$ 는 각 $(y,z)$ 에서 적합 과정이고, 상수 $K$ 가 있어 $(y,z)$ 에 대해 다음 Lipschitz 조건을 만족한다.

$$
\vert f(t,y,z)-f(t,y',z')\vert\le K\bigl(\vert y-y'\vert+\vert z-z'\vert\bigr)
$$

또 $\mathbb E\int_0^T\vert f(t,0,0)\vert^2\thinspace dt\lt\infty$ 다. BSDE 의 **해** 는 $0\le t\le T$ 에서 다음을 만족하는 적합 과정의 쌍 $(Y,Z)$ 다.

$$
Y_t=\xi+\int_t^T f(s,Y_s,Z_s)\thinspace ds-\int_t^T Z_s\thinspace dW_s
$$

여기서 $\mathbb E\lbrack\sup_t\vert Y_t\vert^2\rbrack\lt\infty$ 이고 $\mathbb E\int_0^T\vert Z_t\vert^2\thinspace dt\lt\infty$ 다. 직관 절의 할인한 예는 $f(t,y,z)=-ry$, $\xi=W_T^2$ 인 경우다.

# 성질

## 존재와 유일성

정리(Pardoux–Peng)[^1]. 위 조건 아래 BSDE 의 해 $(Y,Z)$ 가 유일하게 존재한다.

증명의 요지. 적합 과정 $(y,z)$ 를 하나 정해 생성자에 넣으면 생성자가 주어진 과정이 되고, 이 경우는 직관 절처럼 조건부 기댓값으로 풀린다. 끝값과 생성자의 적분을 합친 것의 조건부 기댓값 $M_t$ 는 제곱적분 가능한 martingale 이다.

$$
M_t=\mathbb E\Bigl\lbrack\xi+\int_0^Tf(s,y_s,z_s)\thinspace ds\Bigm\vert\mathcal F_t\Bigr\rbrack
$$

[Martingale 표현 정리](martingale-representation-theorem.md)로 $M_t=M_0+\int_0^tZ_s\thinspace dW_s$ 인 $Z$ 가 있다. $Y_t=M_t-\int_0^tf(s,y_s,z_s)\thinspace ds$ 로 두면 $(Y,Z)$ 는 생성자에 $(y,z)$ 를 넣은 BSDE 의 해다.

이렇게 $(y,z)$ 에서 $(Y,Z)$ 로 가는 사상을 만든다. 노름에 무게 $e^{\beta t}$ 를 곱하고 $\beta$ 를 크게 잡으면 이 사상이 축약사상이 되어, 고정점이 원래 BSDE 의 해다.

## 선형 BSDE

$f(t,y,z)=a_ty+b_t\cdot z+c_t$ 이고 $a$, $b$, $c$ 가 유계인 적합 과정이면 해는 다음과 같다.

$$
Y_t=\mathbb E\Bigl\lbrack\Gamma_{t,T}\thinspace\xi+\int_t^T\Gamma_{t,s}\thinspace c_s\thinspace ds\Bigm\vert\mathcal F_t\Bigr\rbrack
$$

$\Gamma_{t,s}$ 는 시각 $t$ 에서 $s$ 까지의 할인 인수이고, 다음 방정식의 해다.

$$
d\Gamma_{t,s}=\Gamma_{t,s}(a_s\thinspace ds+b_s\cdot dW_s),\qquad\Gamma_{t,t}=1
$$

직관 절에서는 $a=-r$, $b=c=0$ 이고 $\Gamma_{t,T}=e^{-r(T-t)}$ 다. $\Gamma$ 는 지수함수 꼴이라 늘 양수다. $b$ 항은 [Girsanov 정리](girsanov.md)의 측도변환으로 없앨 수 있다.

## 비교 정리

정리(Peng). 두 BSDE 에서 $\xi^1\ge\xi^2$ 이고 모든 $(t,y,z)$ 에서 $f^1(t,y,z)\ge f^2(t,y,z)$ 이면 모든 $t$ 에서 $Y_t^1\ge Y_t^2$ 가 거의 확실하게 성립한다[^2]. 끝값과 생성자가 크면 값도 크다.

증명의 요지. 차 $\Delta Y=Y^1-Y^2$ 의 생성자를 두 부분으로 나눈다.

$$
\begin{aligned}
&f^1(Y^1,Z^1)-f^2(Y^2,Z^2)\cr
&=\bigl(f^1(Y^1,Z^1)-f^1(Y^2,Z^2)\bigr)+\bigl(f^1(Y^2,Z^2)-f^2(Y^2,Z^2)\bigr)
\end{aligned}
$$

첫 괄호는 Lipschitz 조건으로 유계인 $a_t$, $b_t$ 에 대해 $a_t\Delta Y_t+b_t\cdot\Delta Z_t$ 꼴로 쓰이고, 둘째 괄호 $c_t$ 는 가정에서 $0$ 이상이다. 그래서 $\Delta Y$ 는 선형 BSDE 를 만족하고, 해의 식에서 $\Gamma\gt 0$, $\Delta\xi\ge 0$, $c\ge 0$ 이므로 $\Delta Y\ge 0$ 이다.

## 비선형 Feynman–Kac 공식

$X$ 가 확률미분방정식 $dX_t=b(X_t)\thinspace dt+\sigma(X_t)\thinspace dW_t$ 의 해이고 $\xi=g(X_T)$, 생성자가 $f(t,X_t,y,z)$ 라 하자. $\mathcal L$ 은 $X$ 의 생성원이다. $u\in C^{1,2}$ 가 다음 반선형 편미분방정식과 $u(T,x)=g(x)$ 를 만족한다고 하자.

$$
\partial_tu+\mathcal Lu+f\bigl(t,x,u,\sigma^{\mathsf T}\nabla u\bigr)=0
$$

그러면 $Y_t=u(t,X_t)$, $Z_t=\sigma^{\mathsf T}\nabla u(t,X_t)$ 가 BSDE 의 해다[^3]. $u(t,X_t)$ 에 Itô 공식을 쓰면 $dt$ 항이 $\partial_tu+\mathcal Lu$ 이고 편미분방정식에 따라 $-f$ 가 된다. $dW$ 항은 $\sigma^{\mathsf T}\nabla u$ 이어서 $Z$ 가 된다. $f=0$ 이면 선형 [Feynman–Kac 공식](feynman-kac.md)이다.

직관 절은 $X=W$, $\mathcal L=\frac12\partial_x^2$, $g(x)=x^2$, $f=-ry$ 인 경우다. $u(t,x)=e^{-r(T-t)}(x^2+T-t)$ 를 넣으면 편미분방정식이 성립하고, $Z=\partial_xu=2e^{-r(T-t)}x$ 가 직관 절의 $Z$ 와 같다.

# 활용

- 옵션 가격. 금리가 일정하면 복제 포트폴리오의 값과 보유량이 선형 BSDE 의 $Y$, $Z$ 이고 [Black–Scholes 방정식](black-scholes-equation.md)이 비선형 Feynman–Kac 공식의 선형 경우다. 빌릴 때와 빌려줄 때 금리가 다르면 생성자가 $(y,z)$ 에 대해 비선형이 되고, 가격은 비선형 BSDE 의 $Y_0$ 이다[^2].
- 위험 측도. 생성자가 $z$ 에만 의존하면 $\xi\mapsto Y_0$ 이 시간에 대해 일관된 비선형 기댓값이 된다. 생성자가 볼록이고 양의 동차이면 $\xi\mapsto Y_0(-\xi)$ 가 [정합 위험 측도](coherent-risk-measures.md)의 조건을 만족한다.
- 확률 최적제어. [Pontryagin 최대 원리](pontryagin-maximum-principle.md)를 확률 시스템으로 옮기면 쌍대 변수가 BSDE 를 만족한다.
- 수치해법. 비선형 Feynman–Kac 공식을 거꾸로 써서, 고차원 반선형 편미분방정식의 해를 BSDE 의 시뮬레이션과 회귀로 근사한다.

[^1]: É. Pardoux, S. Peng, *Adapted solution of a backward stochastic differential equation*, Systems Control Lett. **14** (1990), 55–61.

[^2]: N. El Karoui, S. Peng, M. C. Quenez, *Backward stochastic differential equations in finance*, Math. Finance **7** (1997), 1–71.

[^3]: É. Pardoux, S. Peng, *Backward stochastic differential equations and quasilinear parabolic partial differential equations*, in Stochastic Partial Differential Equations and Their Applications, Lecture Notes in Control and Inform. Sci. **176** (1992), 200–217.

# 연관 문서

## 선수지식

- [Martingale 표현 정리](martingale-representation-theorem.md)
- [확률미분방정식](stochastic-differential-equations.md)

## 더 알아보기

- [반사 후방 확률미분방정식](reflected-bsdes.md)
- [이차 증가 후방 확률미분방정식](quadratic-bsdes.md)

#probability #analysis #optimization
