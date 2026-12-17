# 암묵적 재시작 Arnoldi 방법

# 개요

**암묵적 재시작 Arnoldi 방법(implicitly restarted Arnoldi method)** 은 큰 희소 행렬의 [고윳값](eigenvalues.md) 몇 개를, 저장하는 벡터의 수를 정해 둔 채 [Krylov 부분공간 방법](krylov-subspace-methods.md)의 Arnoldi 반복을 되풀이해 구하는 방법이다. 미지수가 백만 개인 행렬에서 Arnoldi 반복을 수백 걸음 돌리면 길이 백만인 벡터 수백 개를 저장해야 해서 메모리가 모자란다. 이 방법은 일정한 걸음마다 원하지 않는 Ritz 값 쪽의 성분을 지운 벡터로 다시 시작하고, 그 벡터를 이미 저장한 벡터와 작은 행렬의 [QR 알고리즘](qr-algorithm.md) 한 걸음만으로 만든다.

# 직관

[Lanczos 반복](lanczos-iteration.md)의 예 $A=\mathrm{diag}(1,2,3)$, $q_1=(1,1,1)/\sqrt3$ 에서 가장 큰 고윳값을 찾되, 벡터를 두 개까지만 저장한다. 두 걸음 뒤 $q_2=(-1,0,1)/\sqrt2$ 이고 $2\times 2$ 행렬 $T_2$ 의 고윳값은 $2\pm\sqrt{2/3}$, 곧 $2.817$ 과 $1.184$ 다. 원하는 것은 $2.817$ 쪽이다.

$q_1$ 에는 고유벡터 $e_1$, $e_2$, $e_3$ 방향의 성분이 같은 크기로 들어 있다. $\mu=1.184$ 로 두고 $(A-\mu I)q_1$ 을 만들면 고윳값이 $\mu$ 에 가까운 방향의 성분이 작아지고 먼 방향의 성분이 커진다. 정규화하면 다음 벡터가 나오고, 성분이 $e_3$ 쪽으로 몰렸다.

$$
v^+=\frac{(A-\mu I)q_1}{\Vert(A-\mu I)q_1\Vert}=(-0.092,0.408,0.908)
$$

이 벡터를 만드는 데 $A$ 를 다시 곱할 필요가 없다. Lanczos 점화식에서 $Aq_1=2q_1+\beta_1q_2$ 이므로 $(A-\mu I)q_1=(2-\mu)q_1+\beta_1q_2$ 이고, $2-\mu=\beta_1=\sqrt{2/3}$ 이어서 $v^+=(q_1+q_2)/\sqrt2$ 다. 저장한 두 벡터를 더하기만 하면 된다.

$v^+$ 에서 다시 두 걸음을 돌리고 같은 일을 되풀이한다. 주기마다 가장 큰 Ritz 값은 $2.817$, $2.986$, $2.999$, $3.000$ 이고 Ritz 쌍의 잔차는 $0.408$, $0.156$, $0.032$, $0.010$ 으로 준다. 저장하는 벡터는 내내 두 개다.

# 정의

## Arnoldi 분해

$n\times n$ 행렬 $A$ 에 대해 열이 정규직교인 $V_m=(v_1,\dots,v_m)$, $m\times m$ 상 Hessenberg 행렬 $H_m$, $V_m^{\mathsf T}f_m=0$ 인 벡터 $f_m$ 이 다음 등식을 만족하면 이것을 길이 $m$ 의 **Arnoldi 분해(Arnoldi factorization)** 라 한다.

$$
AV_m=V_mH_m+f_me_m^{\mathsf T}
$$

Arnoldi 반복을 $v_1$ 에서 $m$ 걸음 돌리면 이 분해가 나오고 $f_m=h_{m+1,m}v_{m+1}$ 이다. 직관 절에서 $V_2=(q_1,q_2)$, $H_2=T_2$ 이고 $f_2$ 는 길이 $\beta_2=1/\sqrt3$ 인 벡터다. $H_m$ 의 고윳값이 Ritz 값이다.

## 암묵적 재시작

원하는 고윳값의 수를 $k$, $m=k+p$ 라 하자. $p$ 개의 수 $\mu_1,\dots,\mu_p$ 를 **이동(shift)** 으로 골라, $j=1,\dots,p$ 에서 다음 이동 QR 걸음을 차례로 쓴다.

$$
\begin{gathered}
H-\mu_jI=Q_jR_j
\cr
H\leftarrow Q_j^{\mathsf T}HQ_j
\cr
V\leftarrow VQ_j
\end{gathered}
$$

$Q=Q_1\cdots Q_p$ 라 하면 다음 등식이 성립하고, $e_m^{\mathsf T}Q$ 는 처음 $k-1$ 개 성분이 $0$ 이다.

$$
AV_mQ=(V_mQ)(Q^{\mathsf T}H_mQ)+f_me_m^{\mathsf T}Q
$$

그래서 $V_mQ$ 의 처음 $k$ 열을 $V_k^+$, $Q^{\mathsf T}H_mQ$ 의 왼쪽 위 $k\times k$ 블록을 $H_k^+$ 로 두면 다음 길이 $k$ 의 Arnoldi 분해가 남는다.

$$
AV_k^+=V_k^+H_k^++f_k^+e_k^{\mathsf T}
$$

이것을 다시 $m$ 걸음까지 늘리는 한 주기를 **암묵적 재시작(implicit restart)** 이라 한다[^1]. 원하지 않는 Ritz 값 $p$ 개를 이동으로 쓰는 것을 **정확한 이동(exact shift)** 이라 한다.

직관 절은 $k=p=1$ 이고 $\mu=2-\sqrt{2/3}$ 이다. $H_2-\mu I$ 는 모든 성분이 $\sqrt{2/3}$ 이므로 $Q$ 의 첫 열은 $(1,1)/\sqrt2$ 이고, $V_2Q$ 의 첫 열이 $v^+=(q_1+q_2)/\sqrt2$ 다. $Q^{\mathsf T}H_2Q$ 는 대각이 $2\pm\sqrt{2/3}$ 인 대각행렬이라 $H_1^+=(2.817)$ 이다.

다음 코드가 한 주기의 절차다. 주기마다 새로 하는 행렬-벡터 곱은 $p$ 번이다.

```javascript
function implicitlyRestartedArnoldi(matVec, v1, k, p, tol, maxCycles) {
  let { V, H, f } = arnoldi(matVec, v1, k + p);      // AV = VH + f e_m^T
  for (let c = 0; c < maxCycles; c++) {
    const ritz = sortWantedFirst(eigenvalues(H));    // wanted k first
    if (ritzResiduals(H, f, k).every((r) => r < tol)) break;
    let Q = identity(k + p);
    for (const mu of ritz.slice(k)) {                // exact shifts
      const { Q: Qj } = qr(subtract(H, scale(mu, identity(k + p))));
      H = multiply(transpose(Qj), multiply(H, Qj));
      Q = multiply(Q, Qj);
    }
    V = multiply(V, Q);
    f = add(scale(H[k][k - 1], column(V, k)), scale(Q[k + p - 1][k - 1], f));
    ({ V, H, f } = extendArnoldi(matVec, firstColumns(V, k), leading(H, k), f, p));
  }
  return eigenpairs(H, V, k);
}
```

# 성질

## 다항식 거르기

$\psi(z)=(z-\mu_1)\cdots(z-\mu_p)$ 라 하면 재시작한 분해의 첫 벡터는 다음 벡터다[^1].

$$
v_1^+=\frac{\psi(A)v_1}{\Vert\psi(A)v_1\Vert}
$$

그리고 $V_k^+$ 는 $v_1^+$ 에서 Arnoldi 반복을 $k$ 걸음 돌려 얻는 기저와 같다. 증명은 Arnoldi 분해에서 다음 등식을 얻는 데서 시작한다.

$$
(A-\mu_1I)V_m=V_m(H_m-\mu_1I)+f_me_m^{\mathsf T}=V_mQ_1R_1+f_me_m^{\mathsf T}
$$

$m\gt 1$ 이면 첫 열을 비교해 $(A-\mu_1I)v_1$ 이 $V_mQ_1e_1$ 의 상수배임을 안다. 이동마다 이 계산을 되풀이하면 $\psi(A)v_1$ 이 나온다.

$v_1$ 을 고유벡터로 전개하면 고윳값 $\lambda$ 쪽 성분에 $\psi(\lambda)$ 가 곱해진다. $\mu_j$ 가 원하지 않는 고윳값 근처에 있으면 그 성분이 줄고, 주기를 거듭하면 $\psi$ 가 계속 곱해져 원하는 고유벡터들이 펼치는 공간으로 $v_1$ 이 다가간다. 직관 절의 $v^+$ 에서 $e_1$ 성분은 $0.577$ 에서 $0.092$ 로 줄었다.

## 정확한 이동과 Ritz 값

정확한 이동을 쓰면 $H_k^+$ 의 고윳값은 $H_m$ 의 Ritz 값 가운데 원하는 $k$ 개와 같다[^1]. 정확한 이동 $\mu_j$ 마다 $H-\mu_jI$ 가 특이이므로 QR 걸음 뒤 마지막 행이 $\mu_j$ 하나로 갈라지고, 그 행들을 잘라 내면 원하는 Ritz 값만 남는다. 직관 절에서 $H_1^+=(2.817)$ 이고, 다음 주기의 첫 [Rayleigh 몫](rayleigh-quotient.md)이 이 값이다.

## Ritz 쌍의 잔차

$H_my=\theta y$, $\Vert y\Vert=1$ 이면 Ritz 벡터 $x=V_my$ 의 잔차는 다음 두 식으로 주어진다.

$$
\begin{gathered}
Ax-\theta x=f_m(e_m^{\mathsf T}y)
\cr
\Vert Ax-\theta x\Vert=\Vert f_m\Vert\thinspace\vert e_m^{\mathsf T}y\vert
\end{gathered}
$$

$A$ 를 곱하지 않고 작은 행렬의 고유벡터 마지막 성분만으로 수렴을 판정한다. 직관 절의 첫 주기에서 $\Vert f_2\Vert=\beta_2=1/\sqrt3$, $\vert e_2^{\mathsf T}y\vert=1/\sqrt2$ 이므로 $2.817$ 의 잔차는 $1/\sqrt6=0.408$ 이다.

## 잠금과 수축

잔차가 허용 오차보다 작아진 Ritz 쌍은 **잠금(locking)** 해 이후 QR 걸음에서 건드리지 않고, 남은 이동과 직교화는 나머지 열에만 쓴다. 원하지 않는 방향으로 이미 수렴한 Ritz 벡터는 기저에서 지우는데 이것을 **제거(purging)** 라 한다[^2]. [Schur 분해](schur-decomposition.md) 꼴 $AV_m=V_mS_m+f_mb^{\mathsf T}$ 를 써서 재시작을 Ritz 값의 재배열과 자르기로 바꾼 것이 [Krylov–Schur 방법](krylov-schur.md)이고, 정확한 이동의 암묵적 재시작과 같은 부분공간을 준다[^3].

# 활용

- 희소 고윳값 라이브러리. ARPACK(Arnoldi package)은 이 방법을 구현하고, 수치 계산 환경의 희소 행렬 고윳값 함수가 대부분 이것을 부른다[^2]. 대칭 행렬에서는 $H_m$ 이 삼중대각이라 암묵적 재시작 Lanczos 방법이 된다.
- 그래프의 작은 고윳값. [Laplacian 행렬](graph-laplacian.md)의 가장 작은 고윳값 몇 개와 고유벡터를 스펙트럼 군집에 쓴다. 작은 고윳값은 서로 가까이 모여 있어 수렴이 느리므로 $(A-\sigma I)^{-1}$ 에 이 방법을 쓰는 이동-역(shift-invert) 변환과 함께 쓴다.
- 흐름의 선형 안정성. 정상 유동 주위에서 선형화한 [Jacobi 행렬](jacobian-matrix.md)은 대칭이 아니고, 실수부가 가장 큰 고윳값 몇 개가 유동의 안정성을 정한다[^4]. 원하는 Ritz 값을 실수부 순서로 골라 같은 절차를 쓴다.

[^1]: D. C. Sorensen, "Implicit application of polynomial filters in a k-step Arnoldi method", *SIAM Journal on Matrix Analysis and Applications* 13 (1992), 357–385.

[^2]: R. B. Lehoucq, D. C. Sorensen, C. Yang, *ARPACK Users' Guide: Solution of Large-Scale Eigenvalue Problems with Implicitly Restarted Arnoldi Methods*, SIAM (1998).

[^3]: G. W. Stewart, "A Krylov–Schur algorithm for large eigenproblems", *SIAM Journal on Matrix Analysis and Applications* 23 (2001), 601–614.

[^4]: Y. Saad, *Numerical Methods for Large Eigenvalue Problems*, revised ed., SIAM (2011).

# 연관 문서

## 선수지식

- [Lanczos 반복](lanczos-iteration.md)
- [QR 알고리즘](qr-algorithm.md)

## 더 알아보기

- [Krylov–Schur 방법](krylov-schur.md)

#linear_algebra #algorithms #computation
