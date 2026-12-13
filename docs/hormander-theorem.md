# Hörmander 정리

# 개요

**Hörmander 정리(Hörmander's theorem)** 는 잡음이나 확산이 일부 방향에만 들어가도, 움직임이 그것을 다른 방향으로 옮기면 해가 모든 방향으로 매끄럽게 퍼진다는 정리다. 직선 위의 수레에 무작위로 흔들리는 힘을 주면 속도만 직접 흔들리고 위치는 속도를 적분한 값으로 바뀐다. 위치와 속도의 결합분포가 매끄러운 밀도를 갖는지가 물음이다. Hörmander 정리는 잡음의 방향과 움직임의 방향으로 만든 Lie 괄호가 모든 방향을 채우는지로 이 물음에 답한다.

# 직관

속도 $X$ 는 [Brown 운동](brownian-motion.md) $dX=dB$ 를 따르고 위치 $Y$ 는 $dY=X\thinspace dt$ 를 따르며, 둘 다 $0$ 에서 출발한다. 풀면 다음과 같다.

$$
X_t=B_t,\qquad Y_t=\int_0^tB_s\thinspace ds
$$

둘 다 Brown 운동의 일차식이라 결합 정규분포다. $\mathbb E\lbrack B_sB_r\rbrack=\min(s,r)$ 를 적분하면 분산과 공분산이 나온다.

$$
\begin{aligned}
\mathrm{Cov}(X_t,Y_t)&=\int_0^t\min(t,s)\thinspace ds=\int_0^ts\thinspace ds=\frac{t^2}{2}\cr
\mathrm{Var}(Y_t)&=\int_0^t\int_0^t\min(s,r)\thinspace dr\thinspace ds=\frac{t^3}{3}
\end{aligned}
$$

그래서 공분산 행렬은 다음이다.

$$
\begin{pmatrix}t & t^2/2\cr t^2/2 & t^3/3\end{pmatrix}
$$

행렬식은 $t\cdot t^3/3-(t^2/2)^2=t^4/12$ 로 $0$ 보다 크다. 그래서 $(X_t,Y_t)$ 는 평면 위의 매끄러운 밀도를 갖는다. 잡음은 $x$ 방향에만 들어갔지만 표류 $x\partial_y$ 가 속도를 위치로 옮겼다.

표류가 $dY=dt$ 이면 $Y_t=t$ 로 정해져 밀도가 없다. 두 경우의 차이는 [벡터장](vector-fields.md)의 Lie 괄호로 드러난다. $\lbrack\partial_x,x\partial_y\rbrack=\partial_y$ 이므로 첫 경우에는 $\partial_x$ 와 $\partial_y$ 가 모든 방향을 채우고, $\lbrack\partial_x,\partial_y\rbrack=0$ 인 둘째 경우에는 $\partial_x$ 밖의 방향이 나오지 않는다.

# 정의

## Hörmander 조건

$\mathbb R^n$ 의 열린 집합 위의 매끄러운 벡터장 $X_0,X_1,\dots,X_m$ 이 있다. $X_0,\dots,X_m$ 과 이들의 거듭된 Lie 괄호 $\lbrack X_i,X_j\rbrack$, $\lbrack X_i,\lbrack X_j,X_k\rbrack\rbrack$, ... 가 각 점에서 $\mathbb R^n$ 을 생성하면 **Hörmander 조건(Hörmander's condition)** 을 만족한다고 한다.

$X_1,\dots,X_m$ 과, $X_0$ 을 적어도 한 번 괄호 안에 넣은 거듭된 괄호들만으로 생성하면 **포물형 Hörmander 조건(parabolic Hörmander condition)** 이라 한다. $X_0$ 자체는 생성에 넣지 않는다. 직관 절의 첫 경우는 $X_1=\partial_x$, $X_0=x\partial_y$ 이고 $\lbrack X_1,X_0\rbrack=\partial_y$ 이므로 포물형 조건을 만족한다. 둘째 경우 $X_0=\partial_y$ 는 포물형 조건을 만족하지 않는다.

## 저타원성

[Weyl 보조정리](weyl-lemma.md) 문서대로 미분작용소 $P$ 가 **저타원(hypoelliptic)** 이라는 것은 열린 집합에서 $Pu$ 가 매끄러우면 분포 $u$ 도 매끄러운 것이다.

# 성질

## 정리의 진술

$X_0,\dots,X_m$ 이 Hörmander 조건을 만족하면 다음 작용소는 저타원이다[^1].

$$
L=\sum_{i=1}^mX_i^2+X_0
$$

직관 절의 과정의 생성자는 $(1/2)\partial_x^2+x\partial_y$ 다. $X_1=\partial_x/\sqrt2$, $X_0=x\partial_y$ 로 두면 이 꼴이고, Laplace 작용소처럼 모든 방향의 2계 미분을 갖지 않는데도 저타원이다. Kolmogorov 가 이 작용소의 기본해를 직접 구했고, 기본해는 직관 절의 정규밀도다.

## 확률미분방정식의 밀도

다음 Stratonovich 꼴 [확률미분방정식](stochastic-differential-equations.md)을 본다.

$$
dX=\sum_{i=1}^mV_i(X)\circ dB^i+V_0(X)\thinspace dt
$$

벡터장 $V_0,\dots,V_m$ 이 출발점에서 포물형 Hörmander 조건을 만족하면, $t\gt 0$ 에서 $X_t$ 는 매끄러운 밀도를 갖는다. [Malliavin 미적분](malliavin-calculus.md)으로 $X_t$ 의 Malliavin 공분산 행렬이 가역이고 역행렬이 모든 적률을 가짐을 보여 증명한다[^2]. 직관 절의 공분산 행렬이 이 경우의 Malliavin 공분산 행렬이다.

포물형 조건에서 $X_0$ 을 뺀 것은 둘째 경우 때문이다. $X_0$ 방향으로는 잡음 없이 정해진 대로 움직이므로 그 방향의 퍼짐이 생기지 않는다.

# 활용

- 운동론 방정식. [Langevin 동역학](langevin-dynamics.md)의 과정에 속도를 더해 속도에만 잡음을 넣은 운동론적 Langevin 방정식(kinetic Langevin equation)의 밀도가 매끄럽다는 것을 이 정리로 얻는다. 정상분포로의 수렴을 증명할 때 이 성질을 쓴다.
- 부분 Riemann 기하. 몇 방향으로만 움직일 수 있는 계에서 Lie 괄호가 모든 방향을 채우면 어느 두 점도 허용된 방향의 곡선으로 이어진다. 이것이 [Chow–Rashevskii 정리](chow-rashevskii-theorem.md)이고, 그 계의 열 작용소 $\sum_iX_i^2$ 는 Hörmander 정리로 저타원이다.

[^1]: L. Hörmander, "Hypoelliptic second order differential equations", Acta Mathematica 119 (1967), 147–171.
[^2]: D. Nualart, *The Malliavin Calculus and Related Topics*, 2nd ed., Springer (2006), §2.3.

# 연관 문서

## 선수지식

- [Weyl 보조정리](weyl-lemma.md)
- [Malliavin 미적분](malliavin-calculus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #differential_geometry
