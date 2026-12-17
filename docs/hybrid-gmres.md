# 혼합 GMRES 방법

# 개요

**혼합 GMRES 방법(hybrid GMRES method)** 은 [GMRES](gmres.md)를 몇 걸음 돌려 얻은 잔차 다항식을, 내적 없이 같은 계에 되풀이해 곱하는 반복법이다. GMRES 는 걸음마다 지금까지의 기저 벡터 전부와 내적을 계산하고 그 벡터들을 저장한다. 큰 계를 여러 컴퓨터에 나누어 풀면 내적 하나를 모으는 통신이 계산보다 오래 걸리고, 걸음이 늘수록 저장량도 커진다.

이 방법은 짧은 GMRES 한 번으로 이 행렬에서 잔차를 잘 줄이는 다항식을 찾고, 그 뒤로는 그 다항식을 행렬-벡터 곱과 벡터 덧셈만으로 거듭 적용한다.

# 직관

$A=\mathrm{diag}(1,2,3)$, $b=(1,1,1)$, $x_0=0$ 으로 $Ax=b$ 를 푼다. GMRES 를 두 걸음 돌리면 $p(0)=1$ 인 이차식 가운데 $\Vert p(A)b\Vert$ 를 가장 작게 하는 다음 잔차 다항식이 나온다.

$$
p(z)=1-\frac{21}{19}z+\frac5{19}z^2
$$

$A$ 의 고윳값에서 $p(1)=3/19$, $p(2)=-3/19$, $p(3)=1/19$ 이다. 잔차는 $r_2=p(A)b$ 이고 길이가 $1.732$ 에서 $0.229$ 로 준다.

이 다항식을 $r_2$ 에 한 번 더 곱하면 잔차의 각 성분이 다시 $3/19$, $-3/19$, $1/19$ 배가 된다. 그래서 같은 다항식을 거듭 곱하면 잔차의 길이가 $0.229$, $0.0354$, $0.0056$, $0.0009$ 로 매번 $3/19$ 배 안쪽으로 준다. 이 단계에서는 내적을 하나도 계산하지 않는다.

다항식을 곱하는 일은 근으로 한다. $p$ 의 근은 $\rho_1=1.319$, $\rho_2=2.881$ 이고 $p(z)=(1-z/\rho_1)(1-z/\rho_2)$ 이다. 근 하나마다 다음 갱신을 하면 잔차에 $I-A/\rho$ 가 곱해진다.

$$
\begin{gathered}
x\leftarrow x+\frac1\rho r
\cr
r\leftarrow r-\frac1\rho Ar
\end{gathered}
$$

# 정의

## GMRES 잔차 다항식

$x_0$ 에서 시작한 GMRES 의 $k$ 번째 잔차는 $r_k=p_k(A)r_0$ 꼴이다. $p_k$ 는 $p_k(0)=1$ 인 $k$ 차 이하의 다항식 가운데 $\Vert p_k(A)r_0\Vert$ 를 가장 작게 하는 것이고, **GMRES 잔차 다항식(GMRES residual polynomial)** 이라 한다. 그 근은 $A$ 의 [조화 Ritz 값](harmonic-ritz-values.md)이다.

## 혼합 방법

Nachtigal, Reichel, Trefethen 의 혼합 GMRES 방법은 다음 두 단계로 된다[^1].

1. GMRES 를 $k$ 걸음 돌려 $x_k$ 와 $p_k$ 의 근 $\rho_1,\dots,\rho_k$ 를 얻는다.
2. 근을 정해진 순서로 돌며 $x\leftarrow x+r/\rho_i$, $r\leftarrow r-A r/\rho_i$ 를 되풀이한다. $k$ 걸음을 한 주기라 하면, 주기마다 잔차에 $p_k(A)$ 가 곱해진다.

둘째 단계는 [정지 반복법](stationary-iterative-methods.md)의 Richardson 반복(Richardson iteration)에서 걸음 크기를 $1/\rho_i$ 로 차례로 바꾸어 쓴 것이다. 근이 복소수이면 켤레 근의 쌍을 실수 계수 이차식 한 번으로 처리해 실수 산술로 계산한다.

# 성질

## 주기당 감소율

$m$ 주기 뒤의 잔차는 $p_k(A)^mr_k$ 다. $A$ 가 대각화 가능하고 $A=V\Lambda V^{-1}$ 이면 다음 부등식이 성립한다.

$$
\Vert p_k(A)^m\Vert\le\kappa(V)\max_{\lambda}\lvert p_k(\lambda)\rvert^m
$$

최댓값은 $A$ 의 고윳값 위에서 잡는다. 그래서 고윳값에서 $\lvert p_k\rvert\lt 1$ 이면 주기마다 잔차가 일정한 비율로 준다. 직관 절에서는 $A$ 가 대각이라 $\kappa(V)=1$ 이고 비율은 $3/19=0.158$ 이다.

## 둘째 단계의 비용

둘째 단계의 한 걸음은 행렬-벡터 곱 한 번과 벡터 덧셈 두 번이다. 내적이 없으므로 병렬 계산에서 전역 통신이 없고, 저장하는 벡터는 $x$, $r$, $Ar$ 셋뿐이다. GMRES 를 같은 걸음 수만큼 돌리면 걸음마다 내적의 수와 저장하는 벡터의 수가 하나씩 는다.

## 켤레 근의 실수 이차 인수

실수 행렬 $A$ 의 잔차 다항식은 계수가 실수라서 복소 근이 켤레 쌍 $\rho$, $\bar\rho$ 로 나온다. $\rho=\alpha+i\beta$ 이면 두 인수의 곱은 다음 실수 계수 이차식이다.

$$
\Bigl(1-\frac z\rho\Bigr)\Bigl(1-\frac z{\bar\rho}\Bigr)=1-\frac{2\alpha}{\lvert\rho\rvert^2}z+\frac1{\lvert\rho\rvert^2}z^2
$$

두 근을 한 번에 처리하는 다음 갱신은 잔차에 위 이차식에 $A$ 를 넣은 행렬을 곱한다. 행렬-벡터 곱은 $Ar$ 과 $A(Ar)$ 의 두 번이다.

$$
\begin{gathered}
x\leftarrow x+\frac{2\alpha}{\lvert\rho\rvert^2}r-\frac1{\lvert\rho\rvert^2}Ar
\cr
r\leftarrow r-\frac{2\alpha}{\lvert\rho\rvert^2}Ar+\frac1{\lvert\rho\rvert^2}A^2r
\end{gathered}
$$

고윳값이 $1\pm i$ 인 $2\times 2$ 실수 행렬에서는 GMRES 두 걸음의 잔차 다항식이 특성다항식 $z^2-2z+2$ 를 $p(0)=1$ 로 맞춘 $1-z+z^2/2$ 다. $\alpha=1$, $\lvert\rho\rvert^2=2$ 이므로 위 식의 계수 $2\alpha/\lvert\rho\rvert^2=1$ 과 $1/\lvert\rho\rvert^2=1/2$ 가 이 다항식의 계수와 같다.

## 근의 순서

$p_k$ 를 근 하나씩 곱하면 중간 단계의 잔차는 $p_k$ 의 일부 인수만 곱한 것이다. 작은 근부터 차례로 곱하면 큰 고윳값 방향의 성분이 중간에 크게 불어나 반올림 오차가 커진다. [Leja 점](leja-points.md)을 고르는 규칙을 근들에 쓴 Leja 순서는 이미 고른 근들까지의 거리의 곱이 가장 큰 근을 다음 근으로 고르는 순서이고, 중간 단계의 다항식이 고윳값 영역에서 너무 커지지 않게 한다[^2].

## 다항식이 고윳값을 놓치는 경우

$p_k$ 는 $r_0$ 의 성분이 큰 고윳값에서 작아지도록 정해진다. $r_0$ 의 성분이 아주 작은 고윳값에서는 $\lvert p_k\rvert$ 가 $1$ 을 넘을 수 있고, 그 방향의 성분은 주기마다 커진다. 그래서 둘째 단계에서 잔차의 길이를 가끔 계산해, 줄지 않으면 GMRES 단계로 돌아가 다항식을 다시 구한다[^1].

# 활용

- 병렬 계산의 비대칭 계. 내적을 모으는 통신이 병목인 분산 계산에서 GMRES 걸음 수를 줄이고 나머지를 둘째 단계로 채운다.
- [다항식 전처리](polynomial-preconditioning.md). $1-zq(z)=p_k(z)$ 인 다항식 $q$ 로 $q(A)$ 를 전처리 행렬로 두고 바깥 Krylov 방법을 돌린다.
- [비대칭 Chebyshev 반복](nonsymmetric-chebyshev-iteration.md)과 비교. 비대칭 Chebyshev 반복은 고윳값을 덮는 타원을 알아야 걸음 크기가 정해지고, 혼합 방법은 타원 대신 GMRES 가 찾은 다항식을 그대로 쓴다.

[^1]: N. M. Nachtigal, L. Reichel, L. N. Trefethen, "A hybrid GMRES algorithm for nonsymmetric linear systems", *SIAM Journal on Matrix Analysis and Applications* 13 (1992), 796–825.

[^2]: L. Reichel, "The application of Leja points to Richardson iteration and polynomial preconditioning", *Linear Algebra and its Applications* 154–156 (1991), 389–414.

# 연관 문서

## 선수지식

- [GMRES](gmres.md)
- [조화 Ritz 값](harmonic-ritz-values.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
