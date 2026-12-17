# 준최소 잔차법

# 개요

**준최소 잔차법(quasi-minimal residual method, QMR)** 은 대칭이 아닌 행렬의 연립방정식 $Ax=b$ 를 [쌍공액기울기법](biconjugate-gradient.md)과 같은 짧은 점화식으로 풀되, 근사해를 작은 삼중대각 행렬의 최소제곱 문제로 골라 잔차가 튀지 않게 한 반복법이다. 쌍공액기울기법의 잔차는 걸음마다 몇 배로 커졌다 줄기를 되풀이해서, 언제 멈출지 정하기 어렵고 반올림 오차도 커진다. 준최소 잔차법은 같은 기저 위에서 [GMRES](gmres.md)처럼 잔차의 계수 벡터를 최소화해 이 오르내림을 없앤다.

# 직관

다음 $A$ 와 $b$ 로 만든 계 $Ax=b$ 의 해는 $x^\ast=(10,-3,1)$ 이다.

$$
\begin{gathered}
A=\begin{pmatrix}1&3&0\cr 0&1&3\cr 0&0&1\end{pmatrix} \cr
b=(1,0,1)
\end{gathered}
$$

쌍공액기울기법을 그림자 잔차 $\tilde r_0=b$ 로 돌리면 잔차의 길이는 $1.414$, $3.000$, $1.818$, $0$ 이다. 첫 걸음에 $Ab=(1,3,1)$ 이고 $b^{\mathsf T}Ab=2$ 이므로 걸음 길이가 $1$ 이 되어 $x_1=b$, $r_1=b-Ab=(0,-3,0)$ 이다. 근사해가 Petrov–Galerkin 조건 하나로 정해져서, 잔차의 길이를 줄이는지는 따지지 않는다.

첫 걸음의 근사해는 $v_1=b/\sqrt2$ 방향의 $x=yv_1$ 이다. $Av_1=v_1+(3/\sqrt2)v_2$, $v_2=(0,1,0)$ 이므로 잔차는 다음 벡터다.

$$
b-Ayv_1=(\sqrt2-y)v_1-\frac{3}{\sqrt2}y\thinspace v_2
$$

$v_1$ 과 $v_2$ 의 계수 벡터 $(\sqrt2-y,\ -3y/\sqrt2)$ 의 길이를 최소화하면 $y=2\sqrt2/11$ 이고 $x_1=(2/11)(1,0,1)$ 이다. 잔차의 길이는 $1.279$ 로, 쌍공액기울기법의 $3$ 보다 작다.

같은 일을 걸음마다 하면 잔차의 길이는 $1.414$, $1.279$, $1.046$, $0$ 으로 줄고 셋째 걸음에 해가 나온다. 일반적으로 $v_1,v_2,\dots$ 가 서로 직교하지 않으므로 계수 벡터의 길이는 잔차의 길이와 다르다. 그래도 계수 벡터를 최소화하는 일은 작은 행렬 하나로 끝나고 기저를 저장할 필요가 없다.

# 정의

## 비대칭 Lanczos 관계

$v_1=r_0/\beta$, $\beta=\Vert r_0\Vert$ 와 $w_1^{\mathsf T}v_1=1$ 인 $w_1$ 에서 비대칭 [Lanczos 반복](lanczos-iteration.md)을 돌리면, 길이가 $1$ 인 $v_1,\dots,v_{m+1}$ 과 다음 관계가 나온다.

$$
AV_m=V_{m+1}\tilde T_m
$$

$\tilde T_m$ 은 대각에 $\alpha_j$, 바로 아래에 $\delta_j\gt 0$, 바로 위에 $\gamma_j$ 를 둔 $(m+1)\times m$ 삼중대각 행렬이다. 직관 절에서 $\alpha_1=\alpha_2=\alpha_3=1$, $\delta_1=\delta_2=3/\sqrt2$ 이고 $\tilde T_1=(1,\ 3/\sqrt2)^{\mathsf T}$ 다.

## 준최소 잔차법

준최소 잔차법의 $m$ 번째 근사해는 다음 두 식으로 정한다[^1].

$$
\begin{gathered}
x_m=x_0+V_my_m \cr
y_m=\arg\min\Vert\beta e_1-\tilde T_my\Vert
\end{gathered}
$$

최소는 $y\in\mathbb R^m$ 전체에 걸쳐 잡는다. 잔차는 $r_m=V_{m+1}(\beta e_1-\tilde T_my_m)$ 이고, 최소화한 값 $\tau_m=\Vert\beta e_1-\tilde T_my_m\Vert$ 를 **준잔차(quasi-residual)** 의 길이라 한다. 직관 절에서 $\tau_1=\sqrt{198}/11=1.279$ 다.

$\tilde T_m$ 의 QR 분해(QR decomposition, 직교 행렬과 위삼각 행렬의 곱)를 [Givens 회전](givens-rotation.md)으로 걸음마다 하나씩 갱신하면, 위삼각 인수가 대각과 그 위 두 줄에만 성분을 가지므로 $x_m$ 을 방향 세 개의 점화식으로 갱신한다. 아래 코드가 그 절차다.

```javascript
function qmr(matVec, matVecT, b, rTilde, maxIter, tol) {
  const beta = norm(b);
  let v = scale(1 / beta, b), vPrev = zeros(b.length);
  let w = scale(1 / dot(rTilde, v), rTilde), wPrev = zeros(b.length);
  let gammaPrev = 0, deltaPrev = 0;
  let rot1 = { c: 1, s: 0 }, rot2 = { c: 1, s: 0 }; // rotations of steps m-2, m-1
  let d1 = zeros(b.length), d2 = zeros(b.length);   // directions of steps m-2, m-1
  let tau = beta, x = zeros(b.length);
  for (let m = 0; m < maxIter && Math.abs(tau) > tol; m++) {
    const Av = matVec(v), ATw = matVecT(w);
    const alpha = dot(w, Av);
    const vHat = sub(sub(Av, scale(alpha, v)), scale(gammaPrev, vPrev));
    const wHat = sub(sub(ATw, scale(alpha, w)), scale(deltaPrev, wPrev));
    const delta = norm(vHat);
    const vNext = scale(1 / delta, vHat);
    const gamma = dot(wHat, vNext);                  // Lanczos breakdown if 0
    const wNext = scale(1 / gamma, wHat);
    // column m of T~: gammaPrev above the diagonal, alpha on it, delta below
    const r0 = rot1.s * gammaPrev;
    let t = rot1.c * gammaPrev;
    const r1 = rot2.c * t + rot2.s * alpha;
    t = -rot2.s * t + rot2.c * alpha;
    const rho = Math.hypot(t, delta);
    const rot = { c: t / rho, s: delta / rho };
    const d = scale(1 / rho, sub(sub(v, scale(r1, d2)), scale(r0, d1)));
    x = axpy(rot.c * tau, d, x);                     // x + c tau d
    tau = -rot.s * tau;                              // |tau| is the quasi-residual
    [vPrev, v, wPrev, w] = [v, vNext, w, wNext];
    [gammaPrev, deltaPrev] = [gamma, delta];
    [rot1, rot2, d1, d2] = [rot2, rot, d2, d];
  }
  return x;
}
```

# 성질

## 준잔차의 단조성과 잔차 상한

$\tilde T_{m-1}$ 은 $\tilde T_m$ 의 왼쪽 위 블록이므로 $y_{m-1}$ 뒤에 $0$ 을 이어 둔 벡터가 $m$ 번째 최소제곱 문제의 후보이고, $\tau_m\le\tau_{m-1}$ 이다. $V_{m+1}$ 의 열은 길이가 $1$ 이라 $\Vert V_{m+1}\Vert\le\sqrt{m+1}$ 이므로 다음 부등식이 성립한다[^1].

$$
\Vert r_m\Vert\le\sqrt{m+1}\thinspace\tau_m
$$

$V_{m+1}$ 의 열이 정규직교이면 등호가 되어 GMRES 와 같다. GMRES 의 잔차 $r_m^{G}$ 와 비교하면 $\Vert r_m\Vert\le\kappa(V_{m+1})\Vert r_m^{G}\Vert$ 이고, $\kappa$ 는 조건수다[^1].

## 쌍공액기울기법과 맺는 관계

쌍공액기울기법의 잔차는 $v_{m+1}$ 의 상수배이고 그 길이 $\rho_m$ 과 준잔차 $\tau_m$ 사이에 다음 등식이 성립한다[^2].

$$
\frac{1}{\tau_m^2}=\frac{1}{\tau_{m-1}^2}+\frac{1}{\rho_m^2}
$$

그래서 $\tau_m\le\rho_m$ 이고, $\rho_m$ 이 크게 튀는 걸음에서 $\tau_m$ 은 거의 바뀌지 않는다. 직관 절에서 $1/1.279^2=1/1.414^2+1/3^2$, $1/1.046^2=1/1.279^2+1/1.818^2$ 이다. 같은 관계가 GMRES 와 Galerkin 조건의 Arnoldi 방법 사이에도 성립한다.

## 붕괴

$\gamma_j=w_{j+1}^{\mathsf T}v_{j+1}$ 의 분모가 $0$ 이 되는 Lanczos 붕괴는 쌍공액기울기법과 같이 남는다. 쌍공액기울기법의 피벗 붕괴는 $T_m$ 이 특이인 경우인데, $\delta_j\gt 0$ 이라 $\tilde T_m$ 의 열이 일차독립이고 최소제곱 문제가 언제나 풀리므로, 준최소 잔차법에는 피벗 붕괴가 없다. Lanczos 붕괴는 미리보기 Lanczos(look-ahead Lanczos)로 피한다[^3].

## 전치를 쓰지 않는 판본

CGS(conjugate gradient squared)의 기저에 같은 준최소화를 쓰면 $A^{\mathsf T}$ 없이 한 걸음에 $A$ 를 두 번 곱하는 TFQMR(transpose-free QMR)이 된다[^4].

# 활용

- 복소 대칭 계. 전자기파와 음향의 Helmholtz 방정식을 흡수 경계와 함께 이산화하면 $A^{\mathsf T}=A$ 인 복소 행렬이 나온다. $w_1=\bar v_1$ 로 두면 $w_j=\bar v_j$ 가 되어 $A^{\mathsf T}$ 를 곱할 필요가 없고, 한 걸음에 곱 한 번으로 준최소 잔차법을 쓴다[^5].
- 대칭이 아닌 희소 계. 쌍공액기울기법의 잔차가 크게 오르내려 멈춤 판정이 어려운 계에서, 같은 비용으로 준잔차가 단조 감소하는 준최소 잔차법을 쓴다. 준잔차에 $\sqrt{m+1}$ 을 곱한 값으로 실제 잔차를 계산하지 않고 멈출 수 있다.
- 모형 축소와 함께 푸는 계. 비대칭 Lanczos 반복의 $T_m$ 으로 전달함수의 [Padé 근사](pade-approximants.md)를 만들 때, 같은 기저로 주파수 응답의 선형계를 함께 푼다.

[^1]: R. W. Freund and N. M. Nachtigal, "QMR: a quasi-minimal residual method for non-Hermitian linear systems", *Numerische Mathematik* 60 (1991), 315–339.
[^2]: J. Cullum and A. Greenbaum, "Relations between Galerkin and norm-minimizing iterative methods for solving linear systems", *SIAM Journal on Matrix Analysis and Applications* 17 (1996), 223–247.
[^3]: R. W. Freund, M. H. Gutknecht, N. M. Nachtigal, "An implementation of the look-ahead Lanczos algorithm for non-Hermitian matrices", *SIAM Journal on Scientific Computing* 14 (1993), 137–158.
[^4]: R. W. Freund, "A transpose-free quasi-minimal residual algorithm for non-Hermitian linear systems", *SIAM Journal on Scientific Computing* 14 (1993), 470–482.
[^5]: R. W. Freund, "Conjugate gradient-type methods for linear systems with complex symmetric coefficient matrices", *SIAM Journal on Scientific and Statistical Computing* 13 (1992), 425–448.

# 연관 문서

## 선수지식

- [쌍공액기울기법](biconjugate-gradient.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
