# Newton–Krylov 방법

# 개요

**Newton–Krylov 방법(Newton–Krylov method)** 은 [Newton 법](newton-method.md)의 각 걸음에서 [Jacobi 행렬](jacobian-matrix.md) 계를 [GMRES](gmres.md) 같은 반복법으로 대강 풀어 비선형 연립방정식 $F(x)=0$ 을 푸는 방법이다. 비선형 편미분방정식을 격자에서 이산화하면 미지수가 수백만 개이고, Jacobi 행렬을 만들어 걸음마다 분해할 수 없다. 반복법은 Jacobi 행렬과 벡터의 곱만 쓰므로 그 곱을 $F$ 의 차분으로 계산하고, 선형계를 푸는 정확도를 비선형 잔차에 맞추어 계산량을 줄인다.

# 직관

다음 연립방정식의 해는 $x^\ast=(1,2)$ 다.

$$
F(x,y)=\begin{pmatrix}x^2+y-3\cr x+y^2-5\end{pmatrix}=0
$$

Newton 법은 $x_k$ 에서 Jacobi 행렬 $J_k=F'(x_k)$ 로 $J_ks_k=-F(x_k)$ 를 풀고 $x_{k+1}=x_k+s_k$ 로 간다. $x_0=(1,1)$ 에서 $F(x_0)=(-1,-3)$ 이고 다음과 같다.

$$
J_0=\begin{pmatrix}2&1\cr 1&2\end{pmatrix}
$$

$J_0$ 을 모르고 $F$ 를 계산하는 함수만 있어도 $J_0v$ 는 계산된다. $v=(1,0)$ 이면 $F(x_0+\varepsilon v)-F(x_0)=(2\varepsilon+\varepsilon^2,\varepsilon)$ 이므로, $\varepsilon$ 으로 나눈 $(2+\varepsilon,1)$ 이 $J_0v=(2,1)$ 과 $\varepsilon$ 만큼 다르다. GMRES 는 이 곱만으로 선형계를 푼다.

선형계를 정확히 풀면 $\Vert F(x_k)\Vert$ 는 $3.16$, $2.78$, $0.368$, $5.99\times 10^{-3}$, $2.61\times 10^{-6}$, $5.05\times 10^{-13}$ 이다. 해 근처에서 지수가 걸음마다 두 배가 되는 이차수렴이다.

선형계를 GMRES 한 걸음으로만 풀면 $s_0$ 은 $\Vert J_0s+F(x_0)\Vert$ 를 $s=\alpha(1,3)$ 위에서 최소화한 $\alpha=13/37$ 의 값이다. 이때 선형계의 잔차는 $\Vert F(x_0)\Vert$ 의 $0.29$ 배로 남는다. 걸음마다 이렇게 풀면 $\Vert F(x_k)\Vert$ 는 $3.16$, $1.05$, $0.286$, $0.0693$, $0.0196$, $0.00549$ 이고, 걸음마다 약 $0.28$ 배가 된다.

선형계를 푼 상대 정확도가 비선형 반복의 수렴 비율이 된다. 그러므로 $\Vert F(x_k)\Vert$ 가 줄어드는 만큼 선형계를 더 정확히 풀면 이차수렴이 되살아나고, 해에서 먼 걸음에서는 대강 풀어 계산을 아낀다.

# 정의

## 부정확 Newton 법

$F:\mathbb R^n\to\mathbb R^n$ 이 미분가능하고 $0\le\eta_k\lt 1$ 이라 하자. 다음 부등식을 만족하는 $s_k$ 로 $x_{k+1}=x_k+s_k$ 를 되풀이하는 반복을 **부정확 Newton 법(inexact Newton method)** 이라 하고, $\eta_k$ 를 **강제항(forcing term)** 이라 한다[^1].

$$
\Vert F(x_k)+F'(x_k)s_k\Vert\le\eta_k\Vert F(x_k)\Vert
$$

$\eta_k=0$ 이면 Newton 법이다. 직관 절의 GMRES 한 걸음은 $\eta_0=0.29$ 를 만족하는 $s_0$ 이다.

## Newton–Krylov 방법

부정확 Newton 법에서 $s_k$ 를 [Krylov 부분공간 방법](krylov-subspace-methods.md)으로 $F'(x_k)s=-F(x_k)$ 를 풀어 잔차가 $\eta_k\Vert F(x_k)\Vert$ 이하가 될 때 멈춘 근사해로 정한 것이 Newton–Krylov 방법이다. 선형 반복이 GMRES 이면 Newton–GMRES 라 부른다.

## 차분 곱

Jacobi 행렬과 벡터의 곱을 다음 차분으로 바꾼 Newton–Krylov 방법을 **행렬 없는 Newton–Krylov 방법(Jacobian-free Newton–Krylov method)** 이라 한다[^2].

$$
F'(x)v\approx\frac{F(x+\varepsilon v)-F(x)}{\varepsilon}
$$

```javascript
function jacobianFreeNewtonKrylov(F, x, tol, maxNewton) {
  let fx = F(x);
  for (let k = 0; k < maxNewton && norm(fx) > tol; k++) {
    const eta = forcingTerm(k, norm(fx));       // 0 이상 1 미만
    const jv = (v) => {
      const eps = Math.sqrt(EPS_MACHINE) * (1 + norm(x)) / norm(v);
      return scale(sub(F(axpy(eps, v, x)), fx), 1 / eps);
    };
    // jv 만으로 J s = -F(x) 를 상대 잔차 eta 까지 푼다
    const s = gmres(jv, scale(fx, -1), eta);
    x = add(x, s);
    fx = F(x);
  }
  return x;
}
```

GMRES 의 한 걸음은 $F$ 의 계산 한 번이다.

# 성질

## 국소 수렴

$F$ 가 $x^\ast$ 근처에서 연속미분가능하고 $F(x^\ast)=0$, $F'(x^\ast)$ 가 가역이라 하자. 다음이 성립한다[^1].

- $\eta_k\le\eta_{\max}\lt t\lt 1$ 이면 $x_0$ 이 $x^\ast$ 에 충분히 가까울 때 $x_k\to x^\ast$ 이고, 노름 $\Vert y\Vert_\ast=\Vert F'(x^\ast)y\Vert$ 에서 $\Vert x_{k+1}-x^\ast\Vert_\ast\le t\Vert x_k-x^\ast\Vert_\ast$ 이다.
- $\eta_k\to 0$ 이면 초선형수렴한다.
- $F'$ 이 Lipschitz 연속이고 $\eta_k=O(\Vert F(x_k)\Vert)$ 이면 이차수렴한다.

증명의 요지는 오차 $e_k=x_k-x^\ast$ 와 선형 잔차 $\rho_k=F(x_k)+F'(x_k)s_k$ 로 쓴 다음 식이다.

$$
e_{k+1}=F'(x_k)^{-1}\Bigl(\rho_k-\bigl(F(x_k)-F'(x_k)e_k\bigr)\Bigr)
$$

괄호 안의 둘째 항은 Taylor 전개로 $o(\Vert e_k\Vert)$ 이고, 첫째 항은 $\eta_k\Vert F(x_k)\Vert\approx\eta_k\Vert e_k\Vert_\ast$ 이하다. 직관 절의 GMRES 한 걸음은 $\eta_k$ 가 $0.28$ 근처에 머물러, 비선형 잔차도 걸음마다 약 $0.28$ 배가 되었다.

## 강제항의 선택

$\eta_k$ 를 처음부터 작게 잡으면 해에서 먼 걸음에서 선형계를 필요 이상으로 정확히 푼다. 이를 **과잉 풀이(oversolving)** 라 한다. Eisenstat–Walker 강제항(Eisenstat–Walker forcing term)은 앞 걸음의 감소율로 다음 $\eta_k$ 를 정한다[^3].

$$
\eta_k=\gamma\left(\frac{\Vert F(x_k)\Vert}{\Vert F(x_{k-1})\Vert}\right)^\alpha,\qquad 0\lt\gamma\le 1,\quad 1\lt\alpha\le 2
$$

비선형 잔차가 빠르게 줄면 $\eta_k$ 도 빠르게 작아져 초선형수렴을 얻고, 잔차가 더디게 줄면 선형계를 대강 푼다.

## 차분의 오차

$F$ 가 두 번 미분가능하면 차분 곱의 오차는 $\varepsilon\Vert v\Vert^2$ 에 비례하는 절단 오차와, $F$ 의 계산 오차 $\delta$ 를 $\varepsilon$ 으로 나눈 반올림 오차의 합이다. 둘을 맞추는 $\varepsilon$ 은 $\sqrt\delta$ 의 크기다. 직관 절에서 절단 오차는 $\tfrac12\cdot 2\cdot\varepsilon\Vert v\Vert^2=\varepsilon$ 이다. 차분 곱으로 만든 Krylov 기저는 정확한 $F'(x_k)$ 의 Krylov 기저와 조금 다르지만, 이 차이는 선형 잔차 $\rho_k$ 에 더해진 항으로 위 수렴 정리에 들어간다.

## 전역화와 전처리

$x_0$ 이 해에서 멀면 국소 수렴 정리가 적용되지 않는다. 걸음 $s_k$ 를 줄여 $\Vert F\Vert$ 가 충분히 감소하게 하는 선 탐색(line search)이나 [신뢰영역 방법](trust-region.md)을 함께 쓴다. GMRES 의 걸음 수를 줄이는 [전처리](preconditioning.md) 행렬은 Jacobi 행렬을 만들지 않으므로 따로 정한다. 대개 물리 모형을 단순하게 한 근사 Jacobi 행렬의 [불완전 LU 분해](incomplete-lu.md)나 다중격자를 쓴다[^2].

# 활용

- [강성 방정식](stiff-equations.md)의 음적 시간 적분. 후진 Euler 걸음(backward Euler step)은 $u_n$ 에서 $G(u)=u-u_n-hf(u)=0$ 을 풀어 $u_{n+1}$ 을 얻고, $G'(u)v$ 를 $f$ 의 차분으로 계산해 걸음마다 Newton–Krylov 방법으로 푼다.
- 유체와 플라스마의 정상 상태 계산. 이산화한 [Navier–Stokes 방정식](navier-stokes-equations.md)의 잔차 함수만 있는 코드에 Jacobi 행렬을 손으로 유도하지 않고 Newton 법을 붙인다.
- 비대칭 Jacobi 행렬 계. Jacobi 행렬이 대칭이 아니면 GMRES 대신 [BiCGSTAB](bicgstab.md)을 쓸 수 있고, 차분 곱은 $F'(x)^{\mathsf T}$ 와의 곱을 주지 않으므로 전치가 없는 반복법만 쓴다.

[^1]: R. S. Dembo, S. C. Eisenstat, T. Steihaug, "Inexact Newton methods", *SIAM Journal on Numerical Analysis* 19 (1982), 400–408.
[^2]: D. A. Knoll and D. E. Keyes, "Jacobian-free Newton–Krylov methods: a survey of approaches and applications", *Journal of Computational Physics* 193 (2004), 357–397.
[^3]: S. C. Eisenstat and H. F. Walker, "Choosing the forcing terms in an inexact Newton method", *SIAM Journal on Scientific Computing* 17 (1996), 16–32.

# 연관 문서

## 선수지식

- [Newton 법](newton-method.md)
- [GMRES](gmres.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #linear_algebra #algorithms #analysis
