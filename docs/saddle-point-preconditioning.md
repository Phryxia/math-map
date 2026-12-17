# 안장점 전처리

# 개요

**안장점 전처리(saddle point preconditioning)** 는 제약이 있는 최소화 문제에서 나오는 블록 행렬 계를, 블록마다 따로 크기를 맞추는 행렬로 바꿔 반복법이 몇 걸음 만에 풀게 하는 방법이다. 세 변수의 가중 제곱합 $x_1^2+10x_2^2+100x_3^2$ 을 $x_1+x_2+x_3=1$ 위에서 최소화하면, 해와 제약의 승수를 함께 구하는 $4\times 4$ 계가 나온다. 가중치가 $1$, $10$, $100$ 처럼 크게 다르면 이 계의 [고윳값](eigenvalues.md)이 넓게 퍼져 [MINRES](minres.md)(minimal residual method)의 걸음 수가 늘어난다.

변수 블록은 가중치 행렬로, 승수 블록은 승수만 남긴 작은 계의 행렬로 나누면 고윳값이 가중치와 상관없이 세 값으로 모이고, MINRES 가 세 걸음 안에 끝난다.

# 직관

$A=\mathrm{diag}(1,10,100)$, $B=(1,1,1)$ 로 두고 $x^{\mathsf T}Ax/2$ 를 $Bx=1$ 위에서 최소화한다. [Lagrange 승수법](lagrange-multipliers.md)으로 승수 $y$ 를 들이면 최소점은 다음 연립방정식의 해다. 둘째 줄이 행렬 $K$ 를 정한다.

$$
\begin{gathered}
K\begin{pmatrix}x\cr y\end{pmatrix}=\begin{pmatrix}0\cr 1\end{pmatrix}\cr
K=\begin{pmatrix}A&B^{\mathsf T}\cr B&0\end{pmatrix}
\end{gathered}
$$

$K$ 는 대칭이지만 오른쪽 아래가 $0$ 이라 양의 정부호가 아니다. 고윳값은 $-0.694$, $1.584$, $10.10$, $100.0$ 으로 원점 양쪽에 있고, 절댓값의 비가 $100/0.694\approx 144$ 다. 가중치를 $1$, $10^3$, $10^6$ 으로 바꾸면 고윳값은 $-0.619$, $1.618$, $1000$, $10^6$ 이 되어 비가 $1.6\times 10^6$ 으로 커진다. MINRES 의 수렴률은 이 비가 클수록 나빠진다.

고윳값이 퍼진 원인은 $x$ 쪽 성분의 크기가 $A$ 의 가중치를 따라 $1$ 부터 $100$ 까지 다른 것이다. 그래서 $x$ 쪽은 $A$ 로 나누어 크기를 $1$ 로 맞춘다. $x=-A^{-1}B^{\mathsf T}y$ 를 제약에 넣으면 $y$ 만의 계 $BA^{-1}B^{\mathsf T}y=-1$ 이 남는데, 그 행렬은 $1+0.1+0.01=1.11$ 이므로 $y$ 쪽은 $1.11$ 로 나눈다.

두 블록을 이렇게 나눈 행렬의 고윳값은 $-0.618$, $1$, $1$, $1.618$ 이다. 가중치를 $1$, $10^3$, $10^6$ 으로 바꾸어도 $y$ 쪽을 나누는 수가 $1.001001$ 로 바뀔 뿐 고윳값은 같다. 서로 다른 고윳값이 셋이므로 MINRES 는 세 걸음에 정확한 해에 이른다.

# 정의

## 안장점 계

$A$ 가 $n\times n$ 대칭 양정부호 행렬이고 $B$ 가 계수가 $m$ 인 $m\times n$ 행렬($m\le n$)이면, 다음 계를 **안장점 계(saddle point system)** 라 한다.

$$
\begin{pmatrix}A&B^{\mathsf T}\cr B&0\end{pmatrix}\begin{pmatrix}x\cr y\end{pmatrix}=\begin{pmatrix}f\cr g\end{pmatrix}
$$

해 $(x,y)$ 는 $x^{\mathsf T}Ax/2-f^{\mathsf T}x+y^{\mathsf T}(Bx-g)$ 의 안장점이다. 해가 이 함수의 $x$ 에 대해 최소이고 $y$ 에 대해 최대인 점이라 이런 이름을 얻었다. 직관 절의 계는 $n=3$, $m=1$, $f=0$, $g=1$ 인 안장점 계다.

$S=BA^{-1}B^{\mathsf T}$ 는 $K$ 에서 $A$ 블록을 소거한 [Schur 보수](schur-complement.md)의 부호를 바꾼 것이고, $B$ 의 계수가 $m$ 이므로 양정부호다. 직관 절에서 $S=1.11$ 이다.

## 블록 대각 전처리

다음 행렬을 안장점 계의 **블록 대각 전처리(block diagonal preconditioner)** 라 한다.

$$
P=\begin{pmatrix}A&0\cr 0&S\end{pmatrix}
$$

$P$ 는 대칭 양정부호이므로, MINRES 의 양정부호 [전처리](preconditioning.md)로 쓸 수 있다. 직관 절에서 두 블록을 나눈 것이 $P^{-1}K$ 를 만든 것이고, 그 고윳값이 $-0.618$, $1$, $1$, $1.618$ 이다.

실제 계산에서는 $A^{-1}$ 과 $S^{-1}$ 을 정확히 계산하지 않는다. $A$ 와 $S$ 에 가까우면서 역을 곱하기 쉬운 $\hat A$ 와 $\hat S$ 로 $\hat P=\mathrm{diag}(\hat A,\hat S)$ 를 쓴다.

# 성질

## 세 고윳값 정리

$P^{-1}K$ 는 대각화 가능하고 고윳값은 $1$ 과 $(1\pm\sqrt5)/2$ 셋뿐이다. 고윳값 $1$ 의 중복도는 $n-m$ 이고, 나머지 둘은 각각 $m$ 이다. 이것이 **Murphy–Golub–Wathen 정리(Murphy–Golub–Wathen theorem)** 다[^1].

증명은 $P^{-1}K(x,y)=\lambda(x,y)$ 를 블록별로 푸는 데서 시작한다. 그러면 다음 두 등식이 나온다.

$$
\begin{gathered}
x+A^{-1}B^{\mathsf T}y=\lambda x\cr
S^{-1}Bx=\lambda y
\end{gathered}
$$

$\lambda=1$ 이면 $B^{\mathsf T}y=0$ 이고 $B$ 의 계수가 $m$ 이므로 $y=0$, $Bx=0$ 이다. $B$ 의 영공간이 $n-m$ 차원이므로 고유벡터가 $n-m$ 개다. $\lambda\ne 1$ 이면 $x=A^{-1}B^{\mathsf T}y/(\lambda-1)$ 을 둘째 식에 넣어 $y/(\lambda-1)=\lambda y$, 곧 $\lambda^2-\lambda-1=0$ 을 얻는다. 근마다 $y$ 를 아무 $m$ 차원 벡터로 고를 수 있어 고유벡터가 $m$ 개씩 있고, 모두 합쳐 $n+m$ 개라 대각화 가능하다.

$P^{-1}K$ 의 최소다항식이 $(\lambda-1)(\lambda^2-\lambda-1)$ 로 3 차이므로, Krylov 부분공간이 3 차원에서 멈추고 전처리한 MINRES 는 정확한 산술에서 많아야 세 걸음에 해에 이른다.

## 블록 삼각 전처리

다음 행렬로 전처리하면 고윳값이 더 줄어든다[^1].

$$
P_{\pm}=\begin{pmatrix}A&B^{\mathsf T}\cr 0&\pm S\end{pmatrix}
$$

$P_{+}^{-1}K$ 의 고윳값은 $1$ 과 $-1$ 이고 최소다항식은 $\lambda^2-1$ 이다. $P_{-}^{-1}K$ 의 고윳값은 $1$ 하나이고 최소다항식은 $(\lambda-1)^2$ 이다. 어느 쪽이든 Krylov 방법이 두 걸음에 끝난다. $P_{\pm}$ 는 대칭이 아니므로 MINRES 대신 [GMRES](gmres.md)(generalized minimal residual method)를 쓴다.

$n=m=1$, $A=a$, $B=b$ 에서 $S=b^2/a$ 이고, $P_{-}^{-1}K$ 는 다음 행렬이다.

$$
P_{-}^{-1}K=\begin{pmatrix}2&b/a\cr -a/b&0\end{pmatrix}
$$

대각합이 $2$ 이고 행렬식이 $1$ 이라 고윳값이 $1$ 두 개이고, 단위행렬이 아니므로 최소다항식이 $(\lambda-1)^2$ 이다.

## 제약 전처리

$A$ 대신 다루기 쉬운 대칭 행렬 $G$ 를 넣고 $B$ 는 그대로 둔 다음 행렬을 **제약 전처리(constraint preconditioner)** 라 한다.

$$
P_c=\begin{pmatrix}G&B^{\mathsf T}\cr B&0\end{pmatrix}
$$

$B$ 의 영공간의 기저를 열로 둔 행렬을 $Z$ 라 한다. $Z^{\mathsf T}GZ$ 가 양정부호이면 $P_c^{-1}K$ 는 고윳값 $1$ 을 중복도 $2m$ 으로 갖고, 나머지 $n-m$ 개의 고윳값은 $(Z^{\mathsf T}GZ)^{-1}Z^{\mathsf T}AZ$ 의 고윳값이다[^4]. Krylov 방법은 많아야 $n-m+2$ 걸음에 끝난다.

직관 절의 $A$, $B$ 에 $G=I$ 를 쓰면 $Z$ 의 열을 $(1,-1,0)$, $(1,0,-1)$ 로 잡을 수 있다. 다음 두 행렬에서 $\lambda^2-74\lambda+370=0$ 이 나오고, 나머지 고윳값은 $37\pm\sqrt{999}$, 곧 $5.39$ 와 $68.6$ 이다.

$$
\begin{gathered}
Z^{\mathsf T}GZ=\begin{pmatrix}2&1\cr 1&2\end{pmatrix}\cr
Z^{\mathsf T}AZ=\begin{pmatrix}11&1\cr 1&101\end{pmatrix}
\end{gathered}
$$

$P_c$ 는 양정부호가 아니어서 MINRES 의 전처리로 쓰지 못한다. 대신 $Bx=g$ 를 만족하는 점에서 시작해 $B$ 의 영공간 안에서만 움직이는 사영 공액기울기법(projected conjugate gradient method)에 쓰고, 그 반복의 걸음마다 $P_c$ 의 계를 푼다[^3].

## 근사 전처리의 고윳값 구간

$\hat A$ 와 $\hat S$ 가 상수 $c_1,c_2,d_1,d_2\gt 0$ 에서 다음 부등식을 만족하면, $\hat P^{-1}K$ 의 고윳값은 원점 양쪽의 두 구간에 들어가고 그 끝점은 네 상수만으로 정해진다[^2].

$$
\begin{gathered}
c_1\hat A\preceq A\preceq c_2\hat A\cr
d_1\hat S\preceq S\preceq d_2\hat S
\end{gathered}
$$

$\preceq$ 는 차가 양의 준정부호라는 뜻이다. 격자를 잘게 나누어도 네 상수가 그대로인 $\hat A$, $\hat S$ 를 고르면, MINRES 의 걸음 수가 격자 크기와 무관하게 유지된다.

# 활용

- [Stokes 방정식](stokes-equations.md). [혼합 유한요소법](mixed-finite-element-method.md)으로 이산화하면 $A$ 는 속도의 벡터 Laplace 행렬, $B$ 는 이산 발산이다. $\hat A$ 로 [다중격자](multigrid.md) V 사이클 한 번을, $\hat S$ 로 압력의 질량행렬을 쓴다. 안정한 요소 쌍에서 압력 질량행렬과 $S$ 의 비가 격자 크기와 무관한 상수 사이에 있어서, 걸음 수가 격자에 따라 늘지 않는다[^2].
- [이차 계획법](quadratic-programming.md)의 등식 제약 문제. 직관 절의 예가 이 꼴이고, Karush–Kuhn–Tucker 계가 안장점 계다.
- [내점법](interior-point-method.md). 걸음마다 푸는 Newton 계가 $A$ 블록에 장벽 항이 더해진 안장점 계이고, 장벽 매개변수가 $0$ 으로 가면 $A$ 의 대각 성분이 아주 크게 퍼진다. 직관 절에서 가중치를 $10^6$ 까지 늘린 것과 같은 상황이다.
- 최적 제어와 역문제. 상태, 제어, 승수의 세 블록으로 된 계에 같은 꼴의 블록 대각 전처리를 쓴다[^3].

[^1]: M. F. Murphy, G. H. Golub and A. J. Wathen, "A note on preconditioning for indefinite linear systems", *SIAM Journal on Scientific Computing* 21 (2000), 1969–1972.

[^2]: H. C. Elman, D. J. Silvester and A. J. Wathen, *Finite Elements and Fast Iterative Solvers*, 2nd ed., Oxford University Press, 2014, 4 장.

[^3]: M. Benzi, G. H. Golub and J. Liesen, "Numerical solution of saddle point problems", *Acta Numerica* 14 (2005), 1–137.

[^4]: C. Keller, N. I. M. Gould and A. J. Wathen, "Constraint preconditioning for indefinite linear systems", *SIAM Journal on Matrix Analysis and Applications* 21 (2000), 1300–1317.

# 연관 문서

## 선수지식

- [MINRES](minres.md)
- [Schur 보수](schur-complement.md)
- [전처리](preconditioning.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #optimization #computation
