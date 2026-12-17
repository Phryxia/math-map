# 쌍공액기울기법

# 개요

**쌍공액기울기법(biconjugate gradient method, BiCG)** 은 대칭이 아닌 행렬의 연립방정식 $Ax=b$ 를 [공액기울기법](conjugate-gradient.md)처럼 벡터 몇 개만 저장하는 짧은 점화식으로 푸는 반복법이다. 대류가 있는 확산 방정식을 격자에서 이산화하면 계수행렬이 대칭이 아니어서 공액기울기법의 잔차가 줄지 않고, [GMRES](gmres.md)는 걸음마다 저장할 벡터가 하나씩 늘어 수백만 개의 미지수에서 메모리가 모자란다. 쌍공액기울기법은 $A$ 의 전치 $A^{\mathsf T}$ 로 만든 둘째 벡터열을 함께 계산하고, 잔차를 그 둘째 벡터열에 직교하게 맞춰 저장량을 일정하게 둔다.

# 직관

$A$ 와 $b$ 를 다음 두 값으로 두면 해는 $x^\ast=(-1,1)$ 이다.

$$
\begin{gathered}
A=\begin{pmatrix}1&2\cr 0&1\end{pmatrix} \cr
b=(1,1)
\end{gathered}
$$

공액기울기법을 $x_0=0$ 에서 그대로 돌리면 $x_1=(1/2,1/2)$, $x_2=(0,2)$ 이고 잔차의 길이는 $1.41$, $0.71$, $3.16$, $9.85$ 로 커진다. 대칭 행렬에서 두 걸음에 해가 나왔던 것은 $r_2$ 가 두 방향 $p_0$, $p_1$ 에 모두 직교해서 $r_2=0$ 이었기 때문이다. 여기서는 $p_0=(1,1)$, $r_2=(-3,-1)$ 이므로 $p_0^{\mathsf T}r_2=-4$ 다.

$p_0^{\mathsf T}r_2=p_0^{\mathsf T}r_1-\alpha_1p_0^{\mathsf T}Ap_1$ 이고 첫 항은 $0$ 이므로, 직교하려면 $p_0^{\mathsf T}Ap_1=0$ 이어야 한다. 공액기울기법의 $\beta$ 공식은 이 조건을 맞추도록 유도됐지만 유도에서 $A^{\mathsf T}=A$ 를 썼다. 이 예에서는 $p_1=(-1/4,3/4)$, $Ap_1=(5/4,3/4)$ 이고 $p_0^{\mathsf T}Ap_1=2$ 다.

잔차를 $p_0$, $p_1$ 이 아니라 따로 만든 두 벡터 $\tilde p_0$, $\tilde p_1$ 에 직교하게 맞춘다. 조건 $\tilde p_0^{\mathsf T}Ap_1=0$ 은 $(A^{\mathsf T}\tilde p_0)^{\mathsf T}p_1=0$ 과 같으므로, $\tilde p$ 쪽 벡터열을 $A$ 대신 $A^{\mathsf T}$ 로 갱신하면 공액기울기법과 같은 꼴의 점화식이 된다. 두 벡터열이 서로를 상대로 직교성을 지키고, 어느 쪽도 옛 벡터를 저장하지 않는다.

$\tilde r_0=\tilde p_0=b$ 로 두고 계산한다. 첫 걸음은 공액기울기법과 같아 $x_1=(1/2,1/2)$, $r_1=(-1/2,1/2)$ 이다. 둘째 벡터열은 $A^{\mathsf T}\tilde p_0=(1,3)$ 으로 갱신해 $\tilde r_1=(1/2,-1/2)$ 이 된다. 그러면 $\beta_0=\tilde r_1^{\mathsf T}r_1/\tilde r_0^{\mathsf T}r_0=-1/4$ 이고 $p_1=(-3/4,1/4)$, $\tilde p_1=(1/4,-3/4)$ 이다.

$Ap_1=(-1/4,1/4)$ 이므로 $\tilde p_0^{\mathsf T}Ap_1=0$ 이 맞는다. 걸음 길이와 둘째 근사해는 다음 두 값이다.

$$
\begin{gathered}
\alpha_1=\frac{\tilde r_1^{\mathsf T}r_1}{\tilde p_1^{\mathsf T}Ap_1}=\frac{-1/2}{-1/4}=2 \cr
x_2=(1/2,1/2)+2(-3/4,1/4)=(-1,1)
\end{gathered}
$$

두 걸음에 해가 나왔다.

# 정의

## Petrov–Galerkin 조건

$x_0$ 을 초기 추측, $r_0=b-Ax_0$ 이라 하고 $\tilde r_0^{\mathsf T}r_0\ne 0$ 인 벡터 $\tilde r_0$ 을 하나 고른다. $\tilde r_0$ 을 **그림자 잔차(shadow residual)** 라 한다. [Krylov 부분공간 방법](krylov-subspace-methods.md)의 Krylov 부분공간 $\mathcal K_m(A,r_0)$ 과 $\mathcal K_m(A^{\mathsf T},\tilde r_0)$ 에 대해, 다음 두 조건을 만족하는 $x_m$ 을 쌍공액기울기법의 $m$ 번째 근사해라 한다[^1].

$$
\begin{gathered}
x_m\in x_0+\mathcal K_m(A,r_0) \cr
b-Ax_m\perp\mathcal K_m(A^{\mathsf T},\tilde r_0)
\end{gathered}
$$

잔차가 근사해를 찾는 공간과 다른 공간에 직교하는 이 조건을 **Petrov–Galerkin 조건(Petrov–Galerkin condition)** 이라 한다. 직관 절에서 $\mathcal K_1(A^{\mathsf T},b)$ 는 $b=(1,1)$ 이 펼치는 직선이고 $r_1=(-1/2,1/2)$ 은 거기에 직교한다.

## 점화식

$p_0=r_0$, $\tilde p_0=\tilde r_0$ 으로 두고 $k=0,1,2,\dots$ 에서 다음 일곱 식을 차례로 되풀이한다[^2].

$$
\begin{gathered}
\alpha_k=\frac{\tilde r_k^{\mathsf T}r_k}{\tilde p_k^{\mathsf T}Ap_k} \cr
x_{k+1}=x_k+\alpha_kp_k \cr
r_{k+1}=r_k-\alpha_kAp_k \cr
\tilde r_{k+1}=\tilde r_k-\alpha_kA^{\mathsf T}\tilde p_k \cr
\beta_k=\frac{\tilde r_{k+1}^{\mathsf T}r_{k+1}}{\tilde r_k^{\mathsf T}r_k} \cr
p_{k+1}=r_{k+1}+\beta_kp_k \cr
\tilde p_{k+1}=\tilde r_{k+1}+\beta_k\tilde p_k
\end{gathered}
$$

직관 절의 값 $\alpha_0=1/2$, $\beta_0=-1/4$, $\alpha_1=2$ 가 이 식에서 나온다. 한 걸음에 $A$ 를 곱하는 일 한 번, $A^{\mathsf T}$ 를 곱하는 일 한 번이 들고, 저장하는 벡터는 $x,r,\tilde r,p,\tilde p$ 와 두 곱의 결과다.

```javascript
function biCG(matVec, matVecT, b, x, rTilde, tol, maxIter) {
  let r = sub(b, matVec(x));
  let p = r.slice();
  let pTilde = rTilde.slice();
  let rho = dot(rTilde, r);
  for (let k = 0; k < maxIter && norm(r) > tol; k++) {
    const Ap = matVec(p);
    const ATpTilde = matVecT(pTilde);
    const sigma = dot(pTilde, Ap);
    if (rho === 0 || sigma === 0) throw new Error("breakdown");
    const alpha = rho / sigma;
    x = axpy(alpha, p, x);                  // x + alpha p
    r = axpy(-alpha, Ap, r);                // r - alpha Ap
    rTilde = axpy(-alpha, ATpTilde, rTilde); // rTilde - alpha A^T pTilde
    const rhoNew = dot(rTilde, r);
    const beta = rhoNew / rho;
    p = axpy(beta, p, r);                   // r + beta p
    pTilde = axpy(beta, pTilde, rTilde);    // rTilde + beta pTilde
    rho = rhoNew;
  }
  return x;
}
```

# 성질

## 쌍직교성

붕괴가 없으면 $i\ne j$ 에서 다음 두 등식이 성립한다[^2].

$$
\begin{gathered}
\tilde r_i^{\mathsf T}r_j=0 \cr
\tilde p_i^{\mathsf T}Ap_j=0
\end{gathered}
$$

앞의 것을 **쌍직교성(biorthogonality)**, 뒤의 것을 **쌍공액성(biconjugacy)** 이라 한다. 증명은 공액기울기법의 잔차 직교성 증명과 같은 $k$ 에 대한 귀납법이고, 대칭성을 쓰던 곳마다 $\tilde p_i^{\mathsf T}Ap_j=(A^{\mathsf T}\tilde p_i)^{\mathsf T}p_j$ 를 쓴다. 직관 절에서 $\tilde r_0^{\mathsf T}r_1=0$, $\tilde r_1^{\mathsf T}r_0=0$, $\tilde p_0^{\mathsf T}Ap_1=0$ 이다. $r_0,\dots,r_{n-1}$ 이 $0$ 이 아니면 쌍직교성 때문에 일차독립이므로, 붕괴가 없으면 정확한 산술에서 $n$ 걸음 안에 $r_m=0$ 이 된다.

## 잔차 다항식

$\mathcal P_m$ 을 차수 $m$ 이하이고 $\varphi(0)=1$ 인 다항식의 집합이라 하자. 같은 다항식 $\varphi_m\in\mathcal P_m$ 에 대해 $r_m=\varphi_m(A)r_0$, $\tilde r_m=\varphi_m(A^{\mathsf T})\tilde r_0$ 이다. 두 점화식이 같은 $\alpha_k$, $\beta_k$ 를 쓰기 때문이다. GMRES 의 $\varphi_m$ 은 $\Vert\varphi(A)r_0\Vert$ 를 최소화하지만 쌍공액기울기법의 $\varphi_m$ 은 Petrov–Galerkin 조건으로 정해지므로 잔차가 단조 감소하지 않고, 걸음마다 크게 오르내릴 수 있다.

## 비대칭 Lanczos 반복

[Lanczos 반복](lanczos-iteration.md)을 대칭이 아닌 행렬로 넓힌 **비대칭 Lanczos 반복(nonsymmetric Lanczos process)** 은 $\mathcal K_m(A,r_0)$ 의 기저 $V_m$ 과 $\mathcal K_m(A^{\mathsf T},\tilde r_0)$ 의 기저 $W_m$ 을 $W_m^{\mathsf T}V_m=I$ 가 되게 세 항 점화식으로 만들고, $T_m=W_m^{\mathsf T}AV_m$ 은 삼중대각행렬이다. 쌍공액기울기법의 $x_m$ 은 $x_0+V_my_m$ 이고 $y_m$ 은 $T_my=\Vert r_0\Vert e_1$ 의 해다[^2]. 이 삼중대각계를 피벗 없는 LU 분해(lower–upper decomposition)로 걸음마다 갱신한 것이 위의 점화식이다.

## 대칭 행렬에서

$A^{\mathsf T}=A$ 이고 $\tilde r_0=r_0$ 이면 두 벡터열이 일치해 $\tilde r_k=r_k$, $\tilde p_k=p_k$ 이고, 점화식은 공액기울기법과 같다. 같은 결과를 행렬-벡터 곱을 두 배 써서 얻는다.

## 붕괴

$r_k\ne 0$ 인데 $\tilde r_k^{\mathsf T}r_k=0$ 이면 $\beta$ 를 계산할 수 없고, $\tilde p_k^{\mathsf T}Ap_k=0$ 이면 $\alpha$ 를 계산할 수 없다. 앞의 것을 **Lanczos 붕괴(Lanczos breakdown)**, 뒤의 것을 **피벗 붕괴(pivot breakdown)** 라 한다. 다음 계에서 $\tilde r_0=b$ 로 두면 첫 걸음 뒤 $r_1=(-1/2,1/2)$ 인데 $\tilde r_1=b-(1/2)A^{\mathsf T}b=0$ 이 되어 Lanczos 붕괴가 난다.

$$
\begin{gathered}
A=\begin{pmatrix}2&1\cr 0&1\end{pmatrix} \cr
b=(1,1)
\end{gathered}
$$

같은 계에서 $\tilde r_0=(1,0)$ 으로 두면 $\alpha_0=1/3$, $\alpha_1=3/2$ 이고 두 걸음에 해 $(0,1)$ 이 나온다. 붕괴의 근처에서 분모가 $0$ 에 가까우면 반올림 오차가 커지므로, 블록 단계로 건너뛰는 미리보기 Lanczos(look-ahead Lanczos)가 쓰인다[^3].

## 전치를 쓰지 않는 변형

$\tilde r_k$ 는 $\varphi_k$ 의 계수를 정하는 데만 쓰이므로, $\tilde r_k^{\mathsf T}r_k=\tilde r_0^{\mathsf T}\varphi_k(A)^2r_0$ 처럼 $A$ 의 다항식만으로 다시 쓸 수 있다. 이 식을 그대로 써서 잔차를 $\varphi_k(A)^2r_0$ 로 두는 것이 **CGS(conjugate gradient squared)** 이고, 수렴하면 빠르지만 오르내림도 제곱으로 커진다[^4]. [BiCGSTAB](bicgstab.md)(biconjugate gradient stabilized)은 잔차를 다음 꼴로 둔다[^5].

$$
\begin{gathered}
r_k=\psi_k(A)\varphi_k(A)r_0 \cr
\psi_k(z)=(1-\omega_1z)(1-\omega_2z)\cdots(1-\omega_kz)
\end{gathered}
$$

$\omega_k$ 는 그 걸음에서 잔차의 길이를 최소화하는 값이다. 두 방법 모두 한 걸음에 $A$ 를 곱하는 일이 두 번 들고 $A^{\mathsf T}$ 를 쓰지 않는다. $T_m$ 위의 최소제곱으로 잔차의 오르내림을 줄이는 방법은 [준최소 잔차법](quasi-minimal-residual.md)(quasi-minimal residual method, QMR)이다[^6].

# 활용

- 대칭이 아닌 희소 계. 이류-확산 방정식(advection–diffusion equation)을 이산화한 계처럼 미지수가 많아 GMRES 의 기저를 저장할 수 없는 계를 [불완전 LU 분해](incomplete-lu.md)로 [전처리](preconditioning.md)한 BiCGSTAB 로 푼다. 전처리를 하면 두 방법 모두 $M^{-1}A$ 에 대한 점화식이 되고, 쌍공액기울기법은 $M^{-\mathsf T}$ 도 써야 한다.
- 회로와 구조물의 모형 축소. 전달함수 $c^{\mathsf T}(sI-A)^{-1}b$ 를 비대칭 Lanczos 반복의 $T_m$ 으로 바꾸면 $s$ 에 대한 [Padé 근사](pade-approximants.md)가 되어 $2m$ 개의 모멘트가 맞는다[^7]. 쌍공액기울기법과 같은 두 Krylov 부분공간을 쓴다.
- 쌍대 문제를 함께 푸는 계산. $Ax=b$ 와 $A^{\mathsf T}y=c$ 를 함께 풀어야 하는 수반 기반 오차 추정에서, $\tilde r_0=c$ 로 두면 그림자 벡터열이 쌍대 계의 반복이 된다.

[^1]: R. Fletcher, "Conjugate gradient methods for indefinite systems", *Numerical Analysis, Dundee 1975*, Lecture Notes in Mathematics 506, Springer (1976), 73–89.
[^2]: Y. Saad, *Iterative Methods for Sparse Linear Systems*, 2nd ed., SIAM (2003), 7 장.
[^3]: B. N. Parlett, D. R. Taylor, Z. A. Liu, "A look-ahead Lanczos algorithm for unsymmetric matrices", *Mathematics of Computation* 44 (1985), 105–124.
[^4]: P. Sonneveld, "CGS, a fast Lanczos-type solver for nonsymmetric linear systems", *SIAM Journal on Scientific and Statistical Computing* 10 (1989), 36–52.
[^5]: H. A. van der Vorst, "Bi-CGSTAB: A fast and smoothly converging variant of Bi-CG for the solution of nonsymmetric linear systems", *SIAM Journal on Scientific and Statistical Computing* 13 (1992), 631–644.
[^6]: R. W. Freund and N. M. Nachtigal, "QMR: a quasi-minimal residual method for non-Hermitian linear systems", *Numerische Mathematik* 60 (1991), 315–339.
[^7]: P. Feldmann and R. W. Freund, "Efficient linear circuit analysis by Padé approximation via the Lanczos process", *IEEE Transactions on Computer-Aided Design* 14 (1995), 639–649.

# 연관 문서

## 선수지식

- [공액기울기법](conjugate-gradient.md)
- [GMRES](gmres.md)

## 더 알아보기

- [준최소 잔차법](quasi-minimal-residual.md)
- [BiCGSTAB](bicgstab.md)

#linear_algebra #algorithms #computation
