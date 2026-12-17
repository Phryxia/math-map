# BiCGSTAB

# 개요

**BiCGSTAB(biconjugate gradient stabilized method)** 은 대칭이 아닌 행렬의 연립방정식 $Ax=b$ 를 전치 $A^{\mathsf T}$ 없이 짧은 점화식으로 푸는 반복법이다. 유체 계산의 [Newton 법](newton-method.md)처럼 행렬이 "벡터 $v$ 를 넣으면 $Av$ 를 내는 함수" 로만 주어지면, [쌍공액기울기법](biconjugate-gradient.md)이 걸음마다 쓰는 $A^{\mathsf T}$ 의 곱을 계산할 수 없다. BiCGSTAB 은 쌍공액기울기법의 계수를 $A$ 를 곱하는 계산만으로 다시 구하고, 걸음마다 잔차를 한 번 더 줄이는 다항식을 곱한다.

# 직관

$A$ 와 $b$ 를 다음 두 값으로 두면 해는 $x^\ast=(3/8,1/4,1/2)$ 이다.

$$
\begin{gathered}
A=\begin{pmatrix}2&1&0\cr 0&2&1\cr 0&0&2\end{pmatrix} \cr
b=(1,1,1)
\end{gathered}
$$

쌍공액기울기법을 $x_0=0$, 그림자 잔차 $\tilde r_0=b$ 로 돌리면 잔차의 길이는 $1.73$, $0.31$, $0.16$, $0$ 이고 세 걸음에 해가 나온다. 걸음마다 $Ap_k$ 와 $A^{\mathsf T}\tilde p_k$ 를 하나씩 계산한다.

첫 걸음의 걸음 길이는 $\tilde r_0$ 과 내적한 값만으로 정해진다. $p_0=r_0=b$ 이고 $Ap_0=(3,3,2)$ 이므로 $\alpha_0=\tilde r_0^{\mathsf T}r_0/\tilde r_0^{\mathsf T}Ap_0=3/8$ 이다. 그러면 쌍공액기울기법의 첫 잔차는 다음 벡터이고, 길이는 $0.31$ 이다.

$$
s=r_0-\alpha_0Ap_0=(-1/8,-1/8,1/4)
$$

이 $s$ 에 $A$ 를 한 번 더 곱해 $As=(-3/8,0,1/2)$ 를 얻는다. $s-\omega As$ 의 길이를 가장 작게 하는 실수 $\omega$ 는 한 변수 최소제곱의 해 $\omega=(As)^{\mathsf T}s/\Vert As\Vert^2=11/25$ 이다. 새 잔차와 근사해는 다음 두 값이다.

$$
\begin{gathered}
r_1=s-(11/25)As=(1/25,-1/8,3/100) \cr
x_1=\alpha_0p_0+\omega s=(0.32,0.32,0.485)
\end{gathered}
$$

$r_1$ 의 길이는 $0.135$ 로, 쌍공액기울기법의 $0.31$ 보다 작다. 다음 걸음에서도 쌍공액기울기법의 계수를 $\tilde r_0$ 과 $A$ 를 곱한 값만으로 계산할 수 있고(정의 절), 잔차의 길이는 $0.028$, 셋째 걸음에 $0$ 이다. 걸음마다 $A$ 를 곱하는 일이 두 번 들고 $A^{\mathsf T}$ 는 한 번도 쓰지 않았다.

# 정의

## 잔차 다항식의 곱

$\mathcal P_k$ 를 차수 $k$ 이하이고 $\varphi(0)=1$ 인 다항식의 집합이라 하자. 쌍공액기울기법의 잔차는 $\varphi_k\in\mathcal P_k$ 에 대해 $r_k^{\mathrm{BiCG}}=\varphi_k(A)r_0$ 꼴이다. 다음 다항식을 **안정화 다항식(stabilizing polynomial)** 이라 한다.

$$
\psi_k(z)=(1-\omega_1z)(1-\omega_2z)\cdots(1-\omega_kz)
$$

BiCGSTAB 의 $k$ 번째 잔차는 다음 벡터다[^1].

$$
r_k=\psi_k(A)\varphi_k(A)r_0
$$

$\omega_k$ 는 $k$ 번째 걸음에서 잔차의 길이를 최소화하는 값이다. 직관 절에서 $\varphi_1(z)=1-(3/8)z$, $\psi_1(z)=1-(11/25)z$ 다.

## 계수의 계산

$\hat r_0$ 을 $\hat r_0^{\mathsf T}r_0\ne 0$ 인 고정 벡터라 한다. 쌍공액기울기법의 쌍직교성(biorthogonality)에 따라 $\varphi_k(A)r_0$ 은 $j\lt k$ 인 모든 $(A^{\mathsf T})^j\hat r_0$ 에 직교한다. 그러므로 차수 $k$ 인 다항식 $\pi$ 의 최고차 계수를 $\gamma$ 라 하면 다음 등식이 성립한다.

$$
\hat r_0^{\mathsf T}\pi(A)\varphi_k(A)r_0=\gamma\thinspace\hat r_0^{\mathsf T}A^k\varphi_k(A)r_0
$$

$\pi=\varphi_k$ 로 놓은 값이 쌍공액기울기법의 내적 $\tilde r_k^{\mathsf T}r_k^{\mathrm{BiCG}}$ 이고, $\pi=\psi_k$ 로 놓은 값이 BiCGSTAB 이 계산할 수 있는 $\hat\rho_k=\hat r_0^{\mathsf T}r_k$ 다. 두 값의 비는 최고차 계수의 비 $\omega_1\cdots\omega_k/(\alpha_0\cdots\alpha_{k-1})$ 이므로, 쌍공액기울기법의 $\beta_k$ 는 $\hat\rho_{k+1}/\hat\rho_k$ 에 $\alpha_k/\omega_{k+1}$ 를 곱한 값이다.

## 점화식

$\hat p_0=r_0$ 으로 두고 $k=0,1,2,\dots$ 에서 다음 일곱 식을 차례로 되풀이한다[^1].

$$
\begin{gathered}
\alpha_k=\frac{\hat r_0^{\mathsf T}r_k}{\hat r_0^{\mathsf T}A\hat p_k} \cr
s_k=r_k-\alpha_kA\hat p_k \cr
\omega_{k+1}=\frac{(As_k)^{\mathsf T}s_k}{\Vert As_k\Vert^2} \cr
x_{k+1}=x_k+\alpha_k\hat p_k+\omega_{k+1}s_k \cr
r_{k+1}=s_k-\omega_{k+1}As_k \cr
\beta_k=\frac{\hat r_0^{\mathsf T}r_{k+1}}{\hat r_0^{\mathsf T}r_k}\cdot\frac{\alpha_k}{\omega_{k+1}} \cr
\hat p_{k+1}=r_{k+1}+\beta_k(\hat p_k-\omega_{k+1}A\hat p_k)
\end{gathered}
$$

$\hat p_k=\psi_k(A)p_k$ 는 쌍공액기울기법의 방향 $p_k$ 에 안정화 다항식을 곱한 것이다. 직관 절의 값 $\alpha_0=3/8$, $\omega_1=11/25$ 가 이 식에서 나온다.

```javascript
function biCGSTAB(matVec, b, x, rHat, tol, maxIter) {
  let r = sub(b, matVec(x));
  let p = r.slice();
  let rho = dot(rHat, r);
  for (let k = 0; k < maxIter && norm(r) > tol; k++) {
    const v = matVec(p);
    const alpha = rho / dot(rHat, v);
    const s = axpy(-alpha, v, r);            // s - alpha v
    const t = matVec(s);
    const omega = dot(t, s) / dot(t, t);
    if (rho === 0 || omega === 0) throw new Error("breakdown");
    x = axpy(omega, s, axpy(alpha, p, x));   // x + alpha p + omega s
    r = axpy(-omega, t, s);                  // s - omega t
    const rhoNew = dot(rHat, r);
    const beta = (rhoNew / rho) * (alpha / omega);
    p = axpy(beta, axpy(-omega, v, p), r);   // r + beta (p - omega v)
    rho = rhoNew;
  }
  return x;
}
```

한 걸음에 $A$ 를 곱하는 일이 두 번, 내적이 네 번 들고, 저장하는 벡터는 $x$, $r$, $\hat r_0$, $\hat p$, $v$, $s$, $t$ 일곱 개다.

# 성질

## 쌍공액기울기법과 맺는 관계

같은 $\hat r_0=\tilde r_0$ 에서 BiCGSTAB 의 $\alpha_k$ 는 쌍공액기울기법의 $\alpha_k$ 와 같다. 정의 절의 계수 계산으로 $k$ 에 대한 귀납법을 쓰면 증명된다. 쌍공액기울기법이 $m$ 걸음에 $\varphi_m(A)r_0=0$ 에 이르면 $r_m=\psi_m(A)\varphi_m(A)r_0=0$ 이므로, 붕괴가 없으면 정확한 산술에서 BiCGSTAB 도 같은 걸음 수에 해에 이른다. 직관 절에서 두 방법이 모두 셋째 걸음에 끝났다.

## 국소 최소 잔차

$r_{k+1}$ 은 $s_k$ 에서 시작한 [GMRES](gmres.md) 한 걸음이고, 다음 식을 만족한다.

$$
\Vert r_{k+1}\Vert=\min_{\omega\in\mathbb R}\Vert s_k-\omega As_k\Vert\le\Vert s_k\Vert
$$

$\Vert s-\omega As\Vert^2$ 은 $\omega$ 의 이차식이고 꼭짓점이 $\omega=(As)^{\mathsf T}s/\Vert As\Vert^2$ 이다. 최솟값은 $\Vert s\Vert^2-((As)^{\mathsf T}s)^2/\Vert As\Vert^2$ 이다. 전체 잔차 $\Vert r_k\Vert$ 는 단조 감소가 보장되지 않지만, 쌍공액기울기법보다 오르내림이 작다.

## 대칭 부분이 양의 정부호인 행렬

$(As)^{\mathsf T}s=(1/2)s^{\mathsf T}(A+A^{\mathsf T})s$ 이므로 $A+A^{\mathsf T}$ 가 양의 정부호이면 $s\ne 0$ 에서 $\omega\gt 0$ 이고 $\Vert r_{k+1}\Vert\lt\Vert s_k\Vert$ 다. 직관 절의 행렬은 $A+A^{\mathsf T}$ 의 대각이 $4$, 그 옆이 $1$ 이라 양의 정부호다.

## 붕괴와 정체

$\hat r_0^{\mathsf T}r_k=0$ 이면 쌍공액기울기법과 같은 Lanczos 붕괴(Lanczos breakdown)가 난다. 이에 더해 $(As_k)^{\mathsf T}s_k=0$ 이면 $\omega_{k+1}=0$ 이고 $\beta_k$ 의 분모가 $0$ 이 된다. 다음 계에서 $\hat r_0=b$ 로 두면 $s_0=(-1/2,1/2)$, $As_0=(1/2,1/2)$ 이고 $(As_0)^{\mathsf T}s_0=0$ 이다.

$$
\begin{gathered}
A=\begin{pmatrix}1&2\cr 0&1\end{pmatrix} \cr
b=(1,1)
\end{gathered}
$$

쌍공액기울기법은 이 계를 두 걸음에 푼다. 실수 $\omega$ 하나로 줄이는 곱 $1-\omega z$ 는 고윳값이 허수축 가까이 있는 복소수일 때 거의 줄이지 못한다. $z=i$ 에서 $\vert 1-\omega i\vert=\sqrt{1+\omega^2}\ge 1$ 이다. 이때 $\omega$ 가 $0$ 에 가까워지고 잔차가 정체한다. 이 경우를 위해 $\ell$ 걸음마다 차수 $\ell$ 인 최소 잔차 다항식을 곱하는 **BiCGSTAB(ℓ)** 이 있다[^2].

## IDR(s)

**IDR(s)(induced dimension reduction)** 는 잔차를 차원이 줄어드는 부분공간의 열에 차례로 넣는 반복법이고, $s$ 개의 그림자 벡터를 쓴다. $s=1$ 이면 IDR(s) 는 BiCGSTAB 과 같은 잔차를 낸다[^3]. $s$ 를 키우면 걸음당 $A$ 를 곱하는 일은 $s+1$ 번이고, 걸음 수는 GMRES 에 가까워진다.

# 활용

- 전처리한 비대칭 희소 계. 이류-확산 방정식(advection–diffusion equation)을 이산화한 계를 [불완전 LU 분해](incomplete-lu.md) $M$ 으로 [전처리](preconditioning.md)하고 $AM^{-1}y=b$ 에 BiCGSTAB 을 쓴 뒤 $x=M^{-1}y$ 로 되찾는다. 걸음마다 $M^{-1}$ 을 두 번 적용하고 $M^{-\mathsf T}$ 는 쓰지 않는다.
- [행렬 없는 Newton–Krylov 방법](newton-krylov-methods.md)(Jacobian-free Newton–Krylov method). Newton 법의 각 걸음에서 [Jacobi 행렬](jacobian-matrix.md) $J$ 를 곱한 값 $Jv$ 를 차분 $(F(x+\varepsilon v)-F(x))/\varepsilon$ 으로 계산하면 $J^{\mathsf T}$ 를 곱한 값은 얻을 수 없다. 이 선형계를 GMRES 나 BiCGSTAB 으로 푼다.
- 격자 양자 색역학(lattice quantum chromodynamics)의 Wilson–Dirac 작용소 계. 행렬이 비대칭이고 크기가 커서, 저장량이 일정한 BiCGSTAB 이 쓰인다.

[^1]: H. A. van der Vorst, "Bi-CGSTAB: A fast and smoothly converging variant of Bi-CG for the solution of nonsymmetric linear systems", *SIAM Journal on Scientific and Statistical Computing* 13 (1992), 631–644.
[^2]: G. L. G. Sleijpen and D. R. Fokkema, "BiCGstab(ℓ) for linear equations involving unsymmetric matrices with complex spectrum", *Electronic Transactions on Numerical Analysis* 1 (1993), 11–32.
[^3]: P. Sonneveld and M. B. van Gijzen, "IDR(s): A family of simple and fast algorithms for solving large nonsymmetric systems of linear equations", *SIAM Journal on Scientific Computing* 31 (2008), 1035–1062.

# 연관 문서

## 선수지식

- [쌍공액기울기법](biconjugate-gradient.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
