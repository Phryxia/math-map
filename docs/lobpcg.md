# LOBPCG

# 개요

**LOBPCG(locally optimal block preconditioned conjugate gradient)** 는 대칭행렬의 가장 큰(또는 가장 작은) [고윳값](eigenvalues.md) 몇 개를, 근사 고유벡터와 전처리한 잔차와 바로 앞 걸음의 방향이 펼치는 작은 공간에서 [Rayleigh 몫](rayleigh-quotient.md)을 최적화해 찾는 반복법이다. Rayleigh 몫을 기울기 방향으로만 키우면 [경사하강법](gradient-descent.md)처럼 지그재그로 느리게 다가가고, [Lanczos 반복](lanczos-iteration.md)은 빠르지만 기저 전체의 직교성을 관리해야 하고 [전처리](preconditioning.md)를 바로 넣을 수 없다. LOBPCG 는 [공액기울기법](conjugate-gradient.md)처럼 앞 방향 하나를 더 붙여 Lanczos 와 비슷한 속도를 내면서, 저장하는 벡터는 세 묶음뿐이다.

# 직관

$A=\mathrm{diag}(1,2,\dots,10)$ 의 가장 큰 고윳값 $10$ 을 $x_0=(1,\dots,1)/\sqrt{10}$ 에서 찾는다. Rayleigh 몫 $\rho(x)=x^{\mathsf T}Ax/x^{\mathsf T}x$ 의 기울기는 잔차 $r=Ax-\rho(x)x$ 의 상수배이므로, $x$ 와 $r$ 이 펼치는 평면에서 $\rho$ 를 최대화하는 점으로 옮기는 일을 되풀이한다. 여섯 걸음 동안 $\rho$ 는 $8.372$, $9.230$, $9.563$, $9.739$, $9.838$, $9.898$ 이고 오차가 걸음마다 $0.6$ 배 정도로만 준다.

공액기울기법이 앞 방향을 붙여 지그재그를 없앴던 것처럼, 바로 앞 걸음에서 움직인 방향 $p$ 를 공간에 더해 $x$, $r$, $p$ 가 펼치는 3차원 공간에서 $\rho$ 를 최대화한다. 그러면 $\rho$ 는 $8.372$, $9.328$, $9.717$, $9.890$, $9.964$, $9.991$ 로 가고, 여섯째 걸음의 오차가 $0.102$ 에서 $0.009$ 로 준다.

같은 수의 곱셈을 쓴 Krylov 부분공간에서 Rayleigh 몫의 최댓값은 $8.372$, $9.328$, $9.717$, $9.891$, $9.965$, $9.992$ 다. 차원이 3인 공간만 들고 다니면서 걸음마다 차원이 늘어나는 Krylov 공간과 거의 같은 값을 얻는다.

# 정의

## 단일 벡터 판본

$A$ 는 $n\times n$ 대칭행렬, $T$ 는 대칭 양정부호 전처리 행렬이다. $x_0$ 에서 시작해 $k=0,1,2,\dots$ 에서 다음을 되풀이하는 반복을 LOBPCG 라 한다[^1].

$$
r_k=Ax_k-\rho(x_k)x_k,\qquad x_{k+1}=\mathop{\mathrm{argmax}}\_{x\in\mathrm{span}\lbrace x_k,\thinspace Tr_k,\thinspace p_k\rbrace}\rho(x)
$$

최대점을 다음과 같이 쓴다.

$$
x_{k+1}=\alpha x_k+\beta Tr_k+\gamma p_k
$$

다음 방향은 $p_{k+1}=\beta Tr_k+\gamma p_k$ 이고, $p_0$ 은 없다. 가장 작은 고윳값을 찾을 때는 argmax 를 argmin 으로 바꾼다. 직관 절은 $T=I$ 이고, 첫 걸음의 공간은 $x_0$ 과 $r_0$ 이 펼치는 평면이라 두 방법의 첫 값 $8.372$ 가 같다.

최적화는 세 벡터의 정규직교기저 $S$ 로 $3\times 3$ 행렬 $S^{\mathsf T}AS$ 의 고유값 문제를 푸는 Rayleigh–Ritz 절차(Rayleigh–Ritz procedure)로 한다.

## 블록 판본

고윳값 $s$ 개를 함께 찾을 때는 $n\times s$ 행렬 $X_k$, $R_k=AX_k-X_k\Theta_k$, $P_k$ 를 쓰고, $\lbrack X_k,TR_k,P_k\rbrack$ 의 열이 펼치는 $3s$ 차원 공간에서 Rayleigh–Ritz 절차로 원하는 Ritz 벡터 $s$ 개를 고른다. $\Theta_k$ 는 $X_k$ 의 Ritz 값을 대각에 둔 행렬이다. 일반화 고윳값 문제 $Ax=\lambda Bx$ 는 $\rho(x)=x^{\mathsf T}Ax/x^{\mathsf T}Bx$ 로 바꾸고 직교성을 $B$ 내적으로 맞춘다.

```javascript
function lobpcg(matVec, precond, X, tol, maxIter) {
  let P = null;
  for (let k = 0; k < maxIter; k++) {
    const { theta, R } = residuals(matVec, X);        // R = AX - X Theta
    if (columnNorms(R).every((r) => r < tol)) return { theta, X };
    const W = precond(R);                              // T R
    const S = orthonormalize(P ? [X, W, P] : [X, W]);  // basis of the trial space
    const { Y } = rayleighRitz(matVec, S, X.length);   // wanted s Ritz vectors in S coordinates
    const Xnew = multiply(S, Y);
    P = multiply(dropBlock(S, 0), dropRows(Y, 0));     // part of Xnew outside span X
    X = Xnew;
  }
  return { X };
}
```

# 성질

## Ritz 값의 단조성

$x_k$ 가 다음 걸음의 공간에 들어 있으므로 $\rho(x_{k+1})\ge\rho(x_k)$ 이다. 블록 판본에서도 각 Ritz 값이 단조로 움직이고, Courant–Fischer 최소최대 원리(Courant–Fischer min-max principle)에 따라 $k$ 번째 Ritz 값은 $A$ 의 $k$ 번째 고윳값을 넘지 않는다.

## 전처리 고유 반복과의 비교

$p_k$ 를 빼고 $x_{k+1}=x_k-\tau Tr_k$ 로 두는 반복을 **전처리 역반복(preconditioned inverse iteration, PINVIT)** 이라 하고, $T$ 가 $A^{-1}$ 에 가까울수록 빨리 수렴한다는 상한이 증명되어 있다[^2]. LOBPCG 의 공간은 $x_k$ 와 $Tr_k$ 를 포함하므로 한 걸음에서 PINVIT 의 근사해보다 나쁘지 않고, PINVIT 의 상한이 LOBPCG 의 한 걸음에도 상한이 된다. 앞 방향 $p_k$ 는 직관 절처럼 이 상한보다 빠른 수렴을 준다.

## 공액기울기법과의 관계

공액기울기법은 앞 방향의 계수 $\beta_k$ 를 공식으로 정하지만, LOBPCG 는 세 방향의 계수를 모두 작은 고윳값 문제로 정한다. 그래서 "국소 최적" 이고, Rayleigh 몫처럼 이차함수가 아닌 목적함수에서도 공식 없이 앞 방향을 쓸 수 있다. 정확한 산술에서 $T=I$ 이고 $s=1$ 이면 LOBPCG 의 값은 같은 곱셈 수의 Krylov 부분공간 최댓값에 가깝지만 같지는 않다. 직관 절의 셋째 값은 LOBPCG 가 $9.7169$, Krylov 부분공간이 $9.7174$ 로 넷째 자리에서 갈린다.

## 기저의 조건

수렴이 다가오면 $Tr_k$ 와 $p_k$ 가 작아지고 $x_k$, $Tr_k$, $p_k$ 가 거의 일차종속이 되어, 이 세 벡터를 그대로 기저로 쓰면 Rayleigh–Ritz 절차의 행렬이 나쁜 조건을 갖는다. 걸음마다 세 묶음을 정규직교화하고 작아진 방향을 버리는 판본이 쓰인다[^3].

# 활용

- 전자 구조 계산. 밀도범함수 이론(density functional theory)의 Kohn–Sham 방정식은 가장 작은 고윳값 수백 개를 반복마다 구하고, 운동에너지 연산자의 역을 근사한 전처리로 블록 LOBPCG 를 쓴다.
- 그래프 분할과 스펙트럼 군집. [Laplacian 행렬](graph-laplacian.md)의 가장 작은 고윳값 몇 개의 고유벡터를 [대수적 다중격자](algebraic-multigrid.md) 전처리의 LOBPCG 로 구한다.
- 구조물의 진동 모드. 강성행렬 $K$ 와 질량행렬 $M$ 의 일반화 고윳값 문제 $Kx=\lambda Mx$ 에서 가장 낮은 진동수 몇 개를 $B=M$ 인 블록 판본으로 구한다.

[^1]: A. V. Knyazev, "Toward the optimal preconditioned eigensolver: locally optimal block preconditioned conjugate gradient method", *SIAM Journal on Scientific Computing* 23 (2001), 517–541.
[^2]: A. V. Knyazev and K. Neymeyr, "A geometric theory for preconditioned inverse iteration III: A short and sharp convergence estimate for generalized eigenvalue problems", *Linear Algebra and its Applications* 358 (2003), 95–114.
[^3]: U. Hetmaniuk and R. Lehoucq, "Basis selection in LOBPCG", *Journal of Computational Physics* 218 (2006), 324–332.

# 연관 문서

## 선수지식

- [공액기울기법](conjugate-gradient.md)
- [Rayleigh 몫](rayleigh-quotient.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation #optimization
