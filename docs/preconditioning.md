# 전처리

# 개요

**전처리(preconditioning)** 는 선형계를 해가 같으면서 반복법으로 더 빨리 풀리는 계로 바꾸는 방법이다. 간격 $h=10^{-3}$ 인 정사각 격자에서 [Poisson 방정식](poisson-equation.md)을 이산화한 계를 [공액기울기법](conjugate-gradient.md)으로 풀면, 계수행렬의 조건수(condition number)가 $h^{-2}$ 규모여서 오차를 $10^{-6}$ 으로 줄이는 데 반복이 수천 번 든다. 전처리는 $M^{-1}v$ 를 싸게 계산할 수 있으면서 $M^{-1}A$ 의 고윳값을 $1$ 근처로 모으는 [행렬](matrices.md) $M$ 을 골라, $Ax=b$ 대신 $M^{-1}Ax=M^{-1}b$ 를 푼다.

# 직관

격자 간격이 $h$ 인 정사각 격자에서 Poisson 방정식을 5점 차분(five-point stencil)으로 이산화하면 미지수가 $n = h^{-2}$ 개인 대칭 양정부호 계가 나온다. 공액기울기법의 오차 상한은 조건수 $\kappa$ 로 $((\sqrt\kappa - 1)/(\sqrt\kappa + 1))^m$ 이고, 이 행렬의 조건수는 $h^{-2}$ 규모다. 오차를 $10^{-6}$ 으로 줄이는 데 드는 반복은 $\sqrt\kappa$ 에 비례하므로 $h^{-1}$ 규모, 곧 $h = 10^{-3}$ 에서 수천 번이다. 반복 횟수가 계수행렬의 고윳값 분포에만 달려 있으므로, 해를 바꾸지 않으면서 분포를 바꾸려면 가역행렬 $M$ 을 양변에 곱해 $M^{-1}Ax = M^{-1}b$ 를 푼다.

$M = A$ 로 잡으면 계수행렬이 $I$ 가 되어 한 번에 끝나지만, $M^{-1}v$ 를 구하는 것이 원래 문제다. 그래서 $M$ 은 $A$ 에 가까우면서 $M^{-1}v$ 가 싸야 한다.

대각 원소만 남긴 $M = \mathrm{diag}(A)$ 는 행마다 크기가 크게 다른 행렬의 조건수를 줄인다. 다음 두 행렬에서 첫째인 $A$ 는 고윳값이 약 $100.01$ 과 $0.99$ 여서 조건수가 약 $101$ 이다. $M = \mathrm{diag}(100, 1)$ 이면 둘째인 $M^{-1}A$ 는 고윳값이 $1 \pm 1/10$ 이 되어 조건수가 $11/9$ 로 내려간다.

$$
\begin{gathered}
A = \begin{pmatrix}100&1\cr 1&1\end{pmatrix} \cr
M^{-1}A = \begin{pmatrix}1&1/100\cr 1&1\end{pmatrix}
\end{gathered}
$$

5점 차분 행렬에서는 대각이 전부 $4/h^2$ 로 같아 $M^{-1}A$ 가 $A$ 의 상수배가 되고 조건수가 줄지 않는다. 격자점 사이의 이웃 관계를 담으려면 소거를 해야 하는데, 소거는 $0$ 이던 성분에 값을 채운다. 그래서 채움을 $A$ 에서 $0$ 이 아닌 위치로 제한하고 나머지는 버린다.

남는 $M = LL^{\top}$ 는 $A$ 와 같은 위치에만 $0$ 아닌 성분을 갖고, $M^{-1}v$ 는 삼각계를 두 번 풀어 얻는다. 버린 성분이 작으면 $M$ 이 $A$ 에 가깝고, 격자 문제의 조건수가 $h^{-1}$ 규모까지 내려간다[^1].

# 정의

## 전처리된 계

가역행렬 $M$ 에 대해 다음 세 계를 각각 **왼쪽 전처리(left preconditioning)**, **오른쪽 전처리(right preconditioning)**, **양쪽 전처리(split preconditioning)** 라 한다.

$$
\begin{gathered}
M^{-1}Ax = M^{-1}b \cr
AM^{-1}y = b \cr
L^{-1}AL^{-\top}y = L^{-1}b
\end{gathered}
$$

둘째 계에서는 $x = M^{-1}y$ 로 해를 되찾는다. 셋째 형태는 $M = LL^{\top}$ 로 쪼갤 때 쓴다. $M$ 을 **전처리 행렬(preconditioner)** 이라 한다.

직관 절의 $A$ 와 $M = \mathrm{diag}(100,1)$ 에서 $A$ 와 왼쪽 전처리의 계수행렬은 다음 두 행렬이다.

$$
\begin{gathered}
A = \begin{pmatrix}100&1\cr 1&1\end{pmatrix} \cr
M^{-1}A = \begin{pmatrix}1&1/100\cr 1&1\end{pmatrix}
\end{gathered}
$$

$L = \mathrm{diag}(10, 1)$ 로 쪼개면 양쪽 전처리의 계수행렬은 다음 행렬이다.

$$
L^{-1}AL^{-\top} = \begin{pmatrix}1&1/10\cr 1/10&1\end{pmatrix}
$$

이 행렬의 고윳값은 왼쪽 전처리와 같은 $1 \pm 1/10$ 이다.

## 전처리된 공액기울기법

**전처리된 공액기울기법(preconditioned conjugate gradient method, PCG)** 은 양쪽 전처리한 계에 공액기울기법을 쓰는 것과 같은 반복을, $L^{-1}AL^{-\top}$ 를 만들지 않고 매 반복의 잔차에 $M^{-1}$ 을 한 번 적용해 얻는 방법이다.

```javascript
// solveM(r) 이 M z = r 을 푼다. matvec(v) 가 A 와 벡터의 곱을 준다.
function pcg(matvec, solveM, b, x0, steps) {
  let x = x0
  let r = sub(b, matvec(x))
  let z = solveM(r)
  let p = z
  let rz = dot(r, z)
  for (let k = 0; k < steps; k++) {
    const Ap = matvec(p)
    const alpha = rz / dot(p, Ap)
    x = add(x, scale(p, alpha))
    r = sub(r, scale(Ap, alpha))
    z = solveM(r)
    const rzNext = dot(r, z)
    p = add(z, scale(p, rzNext / rz))       // 방향을 M-내적에서 공액으로 유지한다
    rz = rzNext
  }
  return x
}
```

# 성질

## 대칭의 보존과 반복당 비용

$A$ 가 대칭 양정부호이면 양쪽 전처리의 계수행렬 $L^{-1}AL^{-\top}$ 도 대칭 양정부호다. 그래서 공액기울기법을 그대로 쓸 수 있다. PCG 의 한 반복에 드는 추가 비용은 $M z = r$ 을 한 번 푸는 것뿐이다.

## 스펙트럼 등가

**정리.** $A$ 와 $M$ 이 대칭 양정부호이고 모든 $x \neq 0$ 에서 다음 부등식이 성립한다고 하자.

$$
c_1 \thinspace x^{\top} M x \thinspace\le\thinspace x^{\top} A x \thinspace\le\thinspace c_2 \thinspace x^{\top} M x
$$

그러면 $\kappa(M^{-1}A) \le c_2/c_1$ 이다.

$M^{-1}A$ 는 $M$-내적에서 대칭이므로 고윳값이 [실수](real-numbers.md)이고 [Rayleigh 몫](rayleigh-quotient.md) $x^{\top}Ax / x^{\top}Mx$ 의 범위 안에 있다. 그 범위가 $\lbrack c_1, c_2\rbrack$ 이다. ∎

이 조건을 만족하는 $A$ 와 $M$ 을 **스펙트럼 등가(spectrally equivalent)** 라 한다. 직관 절의 예에서는 $c_1 = 9/10$, $c_2 = 11/10$ 이다.

반복 횟수는 $\sqrt{c_2/c_1}$ 에 비례하므로, 격자 간격에 무관한 $c_1, c_2$ 를 주는 $M$ 을 찾는 것이 전처리 설계의 목표다.

## 고전적 분할

$A = D - E - F$ 를 대각, 아래삼각, 위삼각 부분으로 나눈 분할이라 할 때 $M = D$ 가 Jacobi, $M = D - E$ 가 Gauss–Seidel, $M = (D - \omega E)D^{-1}(D - \omega F)/(2 - \omega)$ 가 SSOR(symmetric successive over-relaxation) 전처리다. 직관 절의 $M = \mathrm{diag}(A)$ 가 Jacobi 전처리다.

같은 $M$ 이 [정지 반복법](stationary-iterative-methods.md) $x_{k+1} = x_k + M^{-1}(b - Ax_k)$ 를 정의한다. 이 반복은 $\rho(I - M^{-1}A) \lt 1$ 일 때 수렴하고, 여기서 $\rho$ 는 스펙트럼 반지름(spectral radius)이다. 전처리로 쓸 때는 수렴이 아니라 $M^{-1}A$ 의 고윳값이 모이는지만 문제가 된다.

## 불완전 분해

$0$ 아닌 성분을 둘 위치의 집합을 정하고 [Gauss 소거](gaussian-elimination.md)를 하되 그 밖에 생기는 값을 버린 것이 [불완전 LU 분해](incomplete-lu.md)(incomplete lower–upper factorization)다. 대칭 양정부호에서 같은 절차를 Cholesky 분해에 적용한 것이 불완전 Cholesky 분해(incomplete Cholesky factorization)이고, 직관 절의 $M = LL^{\top}$ 가 이것이다.

버린 값 때문에 $LU$ 가 $A$ 와 같지 않지만 저장량이 $A$ 와 같은 차수로 고정되고 $M^{-1}v$ 가 삼각계 두 번 풀이로 계산된다. 무늬를 넓히면 $M$ 이 $A$ 에 가까워지는 대신 저장량이 늘어난다.

## 다중격자

[다중격자](multigrid.md)는 격자를 여러 단계로 두고 완화와 성긴 격자 보정을 재귀로 쌓는다. V 사이클(V-cycle) 한 번의 비용이 $O(n)$ 이고 수렴률이 격자 간격과 무관하므로, 사이클 한 번을 $M^{-1}v$ 로 쓰면 스펙트럼 등가 상수가 $h$ 에 의존하지 않는다.

## 영역 분할

[영역 분할법](domain-decomposition.md)은 정의역을 부분영역으로 쪼개고 각 부분에서 계를 따로 푼 결과를 더한다. 겹치는 부분영역에 성긴 공간 항을 하나 더하면 조건수 상한이 부분영역의 개수와 무관해지고, 각 부분 문제의 풀이가 독립이라 병렬 계산에 쓴다.

# 활용

- 편미분방정식을 이산화한 계에서 반복 횟수를 정한다. 확산(diffusion) 항이 지배하는 문제는 다중격자가, 이류(advection) 항이 섞이면 방향을 따르는 불완전 분해가 쓰인다.
- 내부점 방법(interior point method)의 각 단계에서 나오는 Newton 계가 진행에 따라 조건수가 커지므로, 장벽 항의 구조를 반영한 $M$ 을 쓴다. [경사하강법](gradient-descent.md)에서 좌표 변환으로 조건수를 낮추는 것과 같은 조작이다.
- [그래프 Laplacian](graph-laplacian.md) 계를 풀 때 [스펙트럼 희소화](spectral-sparsification.md)로 얻은 간선 수가 적은 [그래프](graphs.md)의 Laplacian 을 $M$ 으로 쓴다. [이차형식](quadratic-forms.md)이 $1 \pm \epsilon$ 배 안에 들어간다는 보장이 그대로 스펙트럼 등가 상수다.
- [고윳값](eigenvalues.md) 계산에서 $\sigma$ 근처의 고윳값을 찾을 때 $(A - \sigma I)^{-1}$ 을 곱하는 대신 그 계를 전처리된 반복법으로 푼다.

[^1]: I. Gustafsson, "A class of first order factorization methods", *BIT Numerical Mathematics* 18 (1978), 142–156. 수정 불완전 Cholesky 분해가 2차원 격자 문제의 조건수를 h⁻² 에서 h⁻¹ 규모로 낮춤을 보인다.

# 연관 문서

## 선수지식

- [Krylov 부분공간 방법](krylov-subspace-methods.md)

## 더 알아보기

### 전처리 행렬의 구성

- [불완전 LU 분해](incomplete-lu.md)
- [다중격자](multigrid.md)
- [다항식 전처리](polynomial-preconditioning.md)
- [안장점 전처리](saddle-point-preconditioning.md)

### 전처리를 쓰는 반복

- [유연 GMRES](flexible-gmres.md)
- [Jacobi–Davidson 방법](jacobi-davidson.md)

#linear_algebra #algorithms #computation
