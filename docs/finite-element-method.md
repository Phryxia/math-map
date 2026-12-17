# 유한요소법

# 개요

**유한요소법(finite element method, FEM)** 은 영역을 작은 조각으로 나누고 조각마다 간단한 다항식으로 미분방정식의 해를 근사하는 방법이다. 모양이 불규칙한 쇠판의 가장자리 온도를 정해 두면 판 안의 온도 분포는 편미분방정식 하나의 해지만, 경계가 복잡해 해를 식으로 적을 수 없다. 판을 작은 삼각형 수천 개로 나누고 삼각형마다 온도를 일차함수로 놓으면 꼭짓점의 온도 수천 개를 미지수로 하는 연립일차방정식이 나온다. 이 연립방정식을 풀어 근사해를 얻고, 근사해가 참값에서 얼마나 떨어지는지도 계산한다.

# 직관

$(0,1)$ 에서 $-u''=f$ 와 $u(0)=u(1)=0$ 을 푼다. 양변에 $v$ 를 곱하고 [부분적분](integration-by-parts.md)하면 모든 $v\in H_0^1(0,1)$ 에서 다음 등식이 성립한다.

$$
\int_0^1 u'v'\thinspace dx=\int_0^1 fv\thinspace dx
$$

이것을 약한 꼴(weak formulation)이라 한다. [Lax–Milgram 정리](lax-milgram.md)에 따라 이 식을 만족하는 $u$ 가 하나 있지만, 정리는 그 값을 주지 않는다. $u$ 를 수로 적으려면 미지수가 필요하고 $H_0^1(0,1)$ 의 함수 하나를 적는 데는 수가 무한히 많이 든다.

미지수를 유한 개로 만들려면 쓸 수 있는 함수를 좁혀야 한다. $0=x_0\lt x_1\lt \dots\lt x_N=1$ 로 구간을 자르고, 자른 조각마다 일차함수이며 전체가 연속이고 양 끝에서 $0$ 인 함수만 쓴다. 그런 함수는 $x_1,\dots,x_{N-1}$ 의 값으로 완전히 정해지므로 미지수가 $N-1$ 개다. $x_i$ 에서 $1$ 이고 다른 자른 점에서 $0$ 인 함수를 $\phi_i$ 라 하면, 쓸 수 있는 함수 $u_h$ 는 모두 $\phi_j$ 들의 일차결합이고 그 계수를 $c_j$ 라 한다.

약한 꼴에 $u_h$ 를 넣고 $v$ 대신 $\phi_i$ 를 차례로 넣으면 다음 식이 나온다.

$$
\sum c_j\int_0^1\phi_j'\phi_i'\thinspace dx=\int_0^1 f\phi_i\thinspace dx
$$

합은 $j=1,\dots,N-1$ 에 걸치고, 미지수 $N-1$ 개에 식 $N-1$ 개다. $\phi_i$ 는 $x_{i-1}$ 과 $x_{i+1}$ 사이에서만 $0$ 이 아니므로 $\phi_i'\phi_j'$ 의 적분은 $\vert i-j\vert\le 1$ 일 때만 남는다. 자른 간격이 모두 $h=1/N$ 이면 $\phi_i'$ 는 $\pm 1/h$ 이고, 적분은 $\int\phi_i'\phi_i'=2/h$ 와 $\int\phi_i'\phi_{i+1}'=-1/h$ 다. 그래서 $i$ 번째 식은 다음 꼴이 된다.

$$
\frac{-c_{i-1}+2c_i-c_{i+1}}{h}=\int_0^1 f\phi_i\thinspace dx
$$

이것은 미지수 $N-1$ 개의 삼중대각 연립방정식이다.

$N=4$, $f=1$ 이면 $h=1/4$ 이고 우변은 모두 $\int_0^1\phi_i\thinspace dx=h=1/4$ 다. 양변에 $h$ 를 곱한 식 $-c_{i-1}+2c_i-c_{i+1}=1/16$ 을 풀면 $(c_1,c_2,c_3)=(3/32,\thinspace 1/8,\thinspace 3/32)$ 이다. 이 값은 참해 $u=x(1-x)/2$ 를 $x=1/4,\thinspace 1/2,\thinspace 3/4$ 에서 계산한 값과 같다.

# 정의

## 삼각분할과 유한요소공간

$\Omega\subset\mathbb R^d$ 를 다면체 영역이라 하자. $\Omega$ 의 **삼각분할(triangulation)** $\mathcal T_h$ 는 닫힌 단체(simplex) $K$ 의 유한 모임으로, 합집합이 $\overline\Omega$ 이고 서로 다른 두 단체의 교집합이 공통인 면이나 공집합이다. 단체들의 지름 가운데 최댓값 $h$ 를 **격자 간격(mesh size)** 이라 한다. 직관 절의 $(0,1)$ 을 네 구간 $\lbrack 0,1/4\rbrack,\dots,\lbrack 3/4,1\rbrack$ 으로 나눈 것은 $d=1$ 의 삼각분할이고 $h=1/4$ 다.

차수 $k$ 의 **유한요소공간(finite element space)** 은 다음 집합이다.

$$
V_h=\lbrace v\in C^0(\overline\Omega):v\vert_K\in P_k(K),\thinspace v\vert_{\partial\Omega}=0\rbrace
$$

조건 $v\vert_K\in P_k(K)$ 는 모든 $K\in\mathcal T_h$ 에 대한 것이고, $P_k(K)$ 는 $K$ 에서 차수 $k$ 이하인 다항식의 공간이다. 직관 절의 삼각분할에서 $k=1$ 인 $V_h$ 는 조각마다 일차이고 연속이며 양 끝에서 $0$ 인 함수의 공간이고, $\phi_1,\phi_2,\phi_3$ 이 기저다.

## 이산 문제와 강성행렬

$B$ 를 $H_0^1(\Omega)$ 위의 쌍선형형식, $f$ 를 유계 선형범함수라 하자. 모든 $v\in V_h$ 에서 다음 등식을 만족하는 $u_h\in V_h$ 를 찾는 문제를 **Galerkin 문제(Galerkin problem)** 라 한다.

$$
B(u_h,v)=f(v)
$$

$V_h$ 의 기저 $\phi_1,\dots,\phi_n$ 을 잡고 $u_h$ 를 $\phi_j$ 들의 일차결합으로 써서 그 계수를 $c_j$ 라 하면, 이 조건은 다음 [행렬](matrices.md) 방정식과 같다.

$$
\begin{gathered}
Sc=F\cr
S_{ij}=B(\phi_j,\phi_i)\cr
F_i=f(\phi_i)
\end{gathered}
$$

$S$ 를 **강성행렬(stiffness matrix)** 이라 한다. 기저로는 자유도(degree of freedom) 하나에서 $1$ 이고 다른 자유도에서 $0$ 인 함수를 쓴다. 직관 절의 예에서 $B(u,v)=\int_0^1u'v'\thinspace dx$ 이고 $S$ 는 대각 $8$, 위아래 대각 $-4$ 인 $3\times 3$ 행렬, $F=(1/4,1/4,1/4)$ 이다.

# 성질

## 유한요소공간의 성질

조각마다 다항식이고 전체가 연속인 함수는 약도함수(weak derivative)가 $L^2(\Omega)$ 에 들어 있으므로 $V_h\subset H_0^1(\Omega)$ 이다. $V_h$ 는 유한차원이고 차원은 자유도의 개수다. 기저 함수 하나의 받침(support)은 그 자유도를 포함하는 요소들의 합집합이다.

## 이산 문제의 가해성

$B$ 가 $H_0^1(\Omega)$ 에서 상수 $\beta$ 로 유계이고 상수 $\alpha$ 로 강제(coercive)이면 부분공간 $V_h$ 에서도 같은 두 상수로 유계이고 강제다. Lax–Milgram 정리를 $V_h$ 에 적용하면 $u_h$ 가 유일하게 존재하고 강성행렬이 가역이다. 격자를 바꿔도 $\alpha,\beta$ 는 그대로이므로 가역성은 $h$ 에 의존하지 않는다.

## Galerkin 직교성

**정리.** $u$ 가 약한 꼴 방정식의 해, $u_h$ 가 Galerkin 문제의 해이면 모든 $v\in V_h$ 에서 $B(u-u_h,v)=0$ 이다.

증명은 $v\in V_h\subset H_0^1(\Omega)$ 이므로 $B(u,v)=f(v)$ 와 $B(u_h,v)=f(v)$ 가 함께 성립한다는 데서 시작한다. 두 식을 빼면 된다. $\square$

$B$ 가 대칭이면 $B$ 가 내적이고 이 식은 오차 $u-u_h$ 가 $V_h$ 에 수직이라는 뜻이다. 곧 $u_h$ 는 그 내적에서 $u$ 의 직교사영이다.

## Céa 보조정리

**정리 (Céa 보조정리, Céa's lemma).** $B$ 가 유계이고 강제이면 다음 부등식이 성립한다[^1].

$$
\Vert u-u_h\Vert\le\frac{\beta}{\alpha}\inf_{v\in V_h}\Vert u-v\Vert
$$

증명은 임의의 $v\in V_h$ 를 잡는 데서 시작한다. $u_h-v\in V_h$ 이므로 Galerkin 직교성이 $B(u-u_h,u_h-v)=0$ 을 주고, 따라서 다음 부등식이 성립한다.

$$
\alpha\Vert u-u_h\Vert^2\le B(u-u_h,u-u_h)=B(u-u_h,u-v)\le\beta\Vert u-u_h\Vert\thinspace\Vert u-v\Vert
$$

양변을 $\Vert u-u_h\Vert$ 로 나눈 뒤 $v$ 에 대한 하한을 취한다. $\square$

이 부등식은 근사 오차를 $V_h$ 안의 함수가 $u$ 에 얼마나 가까이 갈 수 있는지의 문제로 바꾼다. 쌍선형형식은 상수 $\beta/\alpha$ 로만 남는다.

## 수렴률

**정리.** $\mathcal T_h$ 의 요소가 형상 정칙(shape regular)이고 $u\in H^{k+1}(\Omega)\cap H_0^1(\Omega)$ 이면, $h$ 에 의존하지 않는 상수 $C$ 가 있어 다음 부등식이 성립한다[^2].

$$
\Vert u-u_h\Vert_{H^1}\le Ch^k\Vert u\Vert_{H^{k+1}}
$$

증명은 Céa 보조정리의 하한을 $u$ 의 보간함수(interpolant) $I_hu\in V_h$ 로 위에서 잡는 데서 시작한다. 요소 $K$ 의 지름을 $h_K$ 라 하고 요소마다 Taylor 전개의 나머지를 재면 다음 부등식이 나온다.

$$
\Vert u-I_hu\Vert_{H^1(K)}\le C_K h_K^k\Vert u\Vert_{H^{k+1}(K)}
$$

상수 $C_K$ 는 $K$ 를 기준 단체로 보내는 아핀 사상(affine map)의 특잇값비로 통제된다. 형상 정칙 조건은 그 비를 요소마다 일정하게 묶는 가정이다. 요소별 추정을 더해 전체 추정을 얻는다. $\square$

[타원형 정칙성](elliptic-regularity.md)에 따라 $f\in H^{k-1}(\Omega)$ 이고 경계가 매끄러우면 $u\in H^{k+1}(\Omega)$ 다. 그래서 가정 $u\in H^{k+1}(\Omega)$ 를 자료 $f$ 에 대한 조건으로 바꿀 수 있다. 영역에 안쪽으로 들어간 각이 있으면 이 정칙성이 깨지고 수렴률이 $h^k$ 보다 낮아진다.

## L² 노름의 수렴률

**정리.** $B$ 가 대칭이고 $\Omega$ 가 볼록 다각형이거나 경계가 매끄러우면 다음 부등식이 성립한다[^3].

$$
\Vert u-u_h\Vert_{L^2}\le Ch^{k+1}\Vert u\Vert_{H^{k+1}}
$$

$H^1$ 노름의 추정보다 $h$ 의 차수가 하나 높다.

증명은 오차를 $e=u-u_h$ 로 두고 $L^2$ 노름을 다음 상한으로 적는 데서 시작한다.

$$
\Vert e\Vert_{L^2}=\sup_{g\ne 0}\frac{(e,g)}{\Vert g\Vert_{L^2}}
$$

상한은 $L^2(\Omega)$ 의 $0$ 이 아닌 모든 $g$ 에 걸친다. 각 $g$ 에 **쌍대 문제(dual problem)** 를 세운다. 모든 $v\in H_0^1(\Omega)$ 에서 $B(w,v)=(g,v)$ 인 $w\in H_0^1(\Omega)$ 를 잡는 것이고, Lax–Milgram 정리가 그 해를 준다. 가정한 영역에서는 타원형 정칙성이 $w\in H^2(\Omega)$ 와 $\Vert w\Vert_{H^2}\le C\Vert g\Vert_{L^2}$ 를 준다.

$v=e$ 를 넣고 $B$ 의 대칭성을 쓰면 $(e,g)=B(w,e)=B(e,w)$ 다. Galerkin 직교성이 $B(e,v_h)=0$ 을 주므로 $v_h=I_hw$ 를 빼도 값이 같고, 다음 부등식이 나온다.

$$
(e,g)=B(e,w-I_hw)\le\beta\Vert e\Vert_{H^1}\Vert w-I_hw\Vert_{H^1}
$$

보간 추정을 $k=1$ 로 쓰면 $\Vert w-I_hw\Vert_{H^1}\le Ch\Vert w\Vert_{H^2}$ 이고, 쌍대 문제의 정칙성으로 이것이 $Ch\Vert g\Vert_{L^2}$ 이하다. $g$ 에 대한 상한을 취하면 $\Vert e\Vert_{L^2}\le Ch\Vert e\Vert_{H^1}$ 이고, $H^1$ 추정을 넣으면 $h^{k+1}$ 이 나온다. $\square$

이 논법을 **Aubin–Nitsche 논법(Aubin–Nitsche argument)** 이라 한다. 추가로 얻는 한 차수는 쌍대 해의 보간 오차에서 나오므로 $w$ 의 $H^2$ 정칙성이 필요하고, 안쪽으로 들어간 각이 있는 영역에서는 그 정칙성이 깨져 차수가 떨어진다. $B$ 가 대칭이 아니면 쌍대 문제를 수반형식 $B(v,w)$ 로 세우고 같은 계산을 한다.

## 강성행렬의 희소성과 조건수

$S_{ij}\ne 0$ 은 $\phi_i$ 와 $\phi_j$ 의 받침이 겹칠 때만 일어난다. 자유도 하나와 받침이 겹치는 자유도의 개수는 그 자유도를 포함하는 요소의 개수로 묶이고, 형상 정칙 조건에서 이 개수는 $h$ 와 무관하다. 따라서 $S$ 의 행마다 $0$ 이 아닌 성분의 개수가 고정이고 $S$ 는 희소하다.

$B$ 가 대칭이면 $S$ 는 대칭 양의 정부호이고, $d$ 차원 등간격 격자에서 조건수는 $h^{-2}$ 에 비례한다. 미지수 개수가 $h^{-d}$ 에 비례하므로 격자를 가늘게 할수록 직접 분해의 비용과 반복법의 반복 횟수가 함께 커진다.

# 활용

- 일차원 조각일차 요소의 강성행렬은 삼중대각이다. [삼중대각계](tridiagonal-systems.md)를 푸는 Thomas 알고리즘(Thomas algorithm)이 미지수 개수에 비례하는 연산으로 이 계를 푼다.
- [다중격자](multigrid.md)가 쓰는 격자 계층은 삼각분할을 성기게 한 단계들이고, 각 단계에서 푸는 계가 그 격자의 강성행렬이다. 다중격자의 수렴률이 격자 간격과 무관하다는 성질이 위의 조건수 증가를 상쇄한다.
- [영역 분할법](domain-decomposition.md)은 삼각분할을 부분영역으로 나누고 부분영역마다 작은 강성행렬을 푼다.
- [전처리](preconditioning.md)의 불완전 분해와 응집 전처리는 강성행렬의 희소 무늬를 입력으로 받는다.
- 유속을 미지수로 두는 이산화. [혼합 유한요소법](mixed-finite-element-method.md)은 $\sigma=-\nabla u$ 를 독립 미지수로 두어 $u$ 와 같은 차수로 근사한다. 위 삼각분할과 강성행렬을 그대로 쓰지만 공간을 둘 고르므로 가해성이 Lax–Milgram 정리가 아니라 Babuška–Brezzi 조건에서 나온다.
- 이류-확산 방정식(advection–diffusion equation)의 쌍선형형식에서 $\Vert b\Vert_{L^\infty}$ 가 커지면 $\beta/\alpha$ 가 커지고 Céa 보조정리의 상한이 느슨해진다. 이 경우 격자를 가늘게 하기 전에는 수렴률이 보이지 않는다.

[^1]: Susanne C. Brenner, L. Ridgway Scott, *The Mathematical Theory of Finite Element Methods*, 3판, Springer, 2008, 2.8 절.
[^2]: Philippe G. Ciarlet, *The Finite Element Method for Elliptic Problems*, North-Holland, 1978, 3.2 절. 형상 정칙 조건과 아핀 사상의 특잇값비는 같은 책 3.1 절이다.
[^3]: Susanne C. Brenner, L. Ridgway Scott, *The Mathematical Theory of Finite Element Methods*, 3판, Springer, 2008, 5.4 절. Aubin–Nitsche 논법과 쌍대 문제의 정칙성 가정이 그 절의 내용이다.

# 연관 문서

## 선수지식

- [Lax–Milgram 정리](lax-milgram.md)

## 더 알아보기

- [혼합 유한요소법](mixed-finite-element-method.md)
- [후처리 오차 추정자](a-posteriori-error-estimator.md)
- [불연속 Galerkin 방법](discontinuous-galerkin-method.md)

#linear_algebra #analysis #functional_analysis #algorithms
