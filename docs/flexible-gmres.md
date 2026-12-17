# 유연 GMRES

# 개요

**유연 GMRES(flexible GMRES, FGMRES)** 는 [전처리](preconditioning.md) 행렬이 걸음마다 바뀌어도 잔차의 길이를 최소화하도록 [GMRES](gmres.md)를 고친 반복법이다. 전처리 $M^{-1}v$ 를 정확한 역행렬 대신 다른 반복법 몇 걸음이나 [다중격자](multigrid.md) 한 주기로 근사하면, 그 근사는 넣는 벡터와 걸음마다 달라져 고정된 행렬 $M$ 이 없다. 오른쪽 전처리 GMRES 는 마지막에 $M^{-1}$ 을 한 번 곱해 해를 되찾는데, $M$ 이 바뀌었으면 이 해가 틀린다. 유연 GMRES 는 걸음마다 전처리한 벡터를 저장해 두고 그것들의 일차결합으로 해를 만든다.

# 직관

다음 $A$ 와 $b$ 로 만든 계 $Ax=b$ 의 해는 $x^\ast=(0,1)$ 이다.

$$
\begin{gathered}
A=\begin{pmatrix}2&1\cr 0&1\end{pmatrix} \cr
b=(1,1)
\end{gathered}
$$

첫 걸음의 전처리는 $M_1=\mathrm{diag}(2,1)$, 둘째 걸음은 $M_2=I$ 라 하자. 안쪽 풀이가 걸음마다 다른 근사를 준 경우다. 오른쪽 전처리 GMRES 처럼 $v_1=b/\Vert b\Vert=(1,1)/\sqrt2$ 에서 시작해, 전처리한 벡터 $z_1=M_1^{-1}v_1=(1/2,1)/\sqrt2$ 에 $A$ 를 곱하면 $Az_1=(2,1)/\sqrt2$ 다. $v_1$ 성분 $3/2$ 를 빼면 길이 $1/2$ 인 벡터가 남아 $v_2=(1,-1)/\sqrt2$ 다.

둘째 걸음에서 $z_2=M_2^{-1}v_2=v_2$ 이고 $Az_2=v_2$ 이므로 더 늘어나는 방향이 없다. 두 걸음의 관계는 $Az_1=(3/2)v_1+(1/2)v_2$, $Az_2=v_2$ 이고, $A(y_1z_1+y_2z_2)=b=\sqrt2v_1$ 을 풀면 $y_1=2\sqrt2/3$, $y_2=-\sqrt2/3$ 이다.

오른쪽 전처리 GMRES 는 $x=M^{-1}(y_1v_1+y_2v_2)$ 로 해를 되찾는다. $y_1v_1+y_2v_2=(1/3,1)$ 이고, $M=M_1$ 이면 $x=(1/6,1)$, $M=I$ 이면 $x=(1/3,1)$ 이다. 잔차는 각각 $(-1/3,0)$, $(-2/3,0)$ 으로 둘 다 해가 아니다. 위의 $y$ 는 $z_1$, $z_2$ 에 대해 푼 계수인데, 한 행렬 $M^{-1}$ 은 $v_1$ 을 $z_1$ 로, $v_2$ 를 $z_2$ 로 동시에 보내지 않는다.

저장해 둔 $z_1$, $z_2$ 로 직접 결합하면 다음 해가 나온다.

$$
x=y_1z_1+y_2z_2=\Bigl(\frac13,\frac23\Bigr)+\Bigl(-\frac13,\frac13\Bigr)=(0,1)
$$

두 걸음에 해가 나왔다. 대신 벡터를 $v_j$ 와 $z_j$ 두 벌 저장한다.

# 정의

$x_0$ 을 초기 추측, $r_0=b-Ax_0$, $\beta=\Vert r_0\Vert$, $v_1=r_0/\beta$ 라 하자. $j=1,\dots,m$ 에서 걸음마다 정해지는 전처리 $M_j$ 로 $z_j=M_j^{-1}v_j$ 를 계산하고, $Az_j$ 를 $v_1,\dots,v_j$ 에 직교화해 $h_{ij}$ 와 $v_{j+1}$ 을 얻는다. $Z_m=(z_1,\dots,z_m)$, $V_{m+1}=(v_1,\dots,v_{m+1})$ 은 다음 등식을 만족한다.

$$
AZ_m=V_{m+1}\tilde H_m
$$

여기서 $\tilde H_m$ 은 $(m+1)\times m$ 상 Hessenberg 행렬이다. 유연 GMRES 의 $m$ 번째 근사해는 다음 두 식으로 정한다[^1].

$$
\begin{gathered}
x_m=x_0+Z_my_m \cr
y_m=\arg\min\Vert\beta e_1-\tilde H_my\Vert
\end{gathered}
$$

최소는 $y\in\mathbb R^m$ 전체에 걸쳐 잡는다. 직관 절에서 $\beta=\sqrt2$ 이고 $h_{11}=3/2$, $h_{21}=1/2$, $h_{12}=0$, $h_{22}=1$, $h_{32}=0$ 이다. $\tilde H_2$ 의 위 $2\times 2$ 블록으로 $\beta e_1$ 을 정확히 풀어 $y_2=(2\sqrt2/3,-\sqrt2/3)$ 이 나온다. 아래 코드가 그 절차다.

```javascript
function flexibleGMRES(matVec, precond, b, x0, m) {
  const r0 = sub(b, matVec(x0));
  const beta = norm(r0);
  const V = [scale(1 / beta, r0)];
  const Z = [];
  const H = zeros(m + 1, m);
  for (let j = 0; j < m; j++) {
    Z.push(precond(V[j], j));           // z_j = M_j^{-1} v_j, may change with j
    let w = matVec(Z[j]);
    for (let i = 0; i <= j; i++) {
      H[i][j] = dot(V[i], w);
      w = axpy(-H[i][j], V[i], w);
    }
    H[j + 1][j] = norm(w);
    if (H[j + 1][j] === 0) { m = j + 1; break; }
    V.push(scale(1 / H[j + 1][j], w));
  }
  const y = leastSquares(H, beta, m);   // min |beta e1 - H y| by Givens rotations
  return add(x0, combine(Z, y));        // x0 + Z y
}
```

# 성질

## 잔차의 최소성

$x=x_0+Z_my$ 이면 $b-Ax=V_{m+1}(\beta e_1-\tilde H_my)$ 이고 $V_{m+1}$ 의 열이 정규직교이므로 다음 등식이 성립한다.

$$
\Vert b-Ax_m\Vert=\min_y\Vert b-A(x_0+Z_my)\Vert
$$

최소는 $y\in\mathbb R^m$ 전체에 걸쳐 잡는다. $x_m$ 은 $x_0$ 에 $Z_m$ 의 열공간을 더한 집합 위에서 잔차의 길이가 가장 작은 점이다. 그 집합이 걸음마다 커지므로 $\Vert b-Ax_m\Vert$ 는 단조 감소한다. 다만 $Z_m$ 의 열공간은 일반적으로 어떤 행렬의 Krylov 부분공간도 아니어서, [Krylov 부분공간 방법](krylov-subspace-methods.md)의 다항식 꼴 수렴 상한은 그대로 쓰이지 않는다.

## 고정된 전처리에서

모든 $j$ 에서 $M_j=M$ 이면 $Z_m=M^{-1}V_m$ 이고 $x_0+Z_my=x_0+M^{-1}V_my$ 이므로, 유연 GMRES 는 오른쪽 전처리 GMRES 와 같은 근사해를 준다. 차이는 $Z_m$ 을 저장하는 벡터 $m$ 개뿐이다.

## 붕괴와 정확한 해

$h_{j+1,j}=0$ 이고 $\tilde H_j$ 의 위 $j\times j$ 블록 $H_j$ 가 가역이면 $x_j$ 는 정확한 해다[^1]. GMRES 에서는 $h_{j+1,j}=0$ 이 언제나 정확한 해를 뜻하지만, 유연 GMRES 에서는 $H_j$ 가 특이일 수 있다. 직관 절은 $h_{32}=0$ 이고 $H_2$ 의 행렬식이 $3/2$ 라서 정확한 해가 나왔다.

## 변형

유연 공액기울기법(flexible conjugate gradient)은 대칭 양정부호 계에서 같은 일을 하며, 직교성을 앞의 방향 몇 개에만 맞춰 저장량을 제한한다[^2]. GMRESR(recursive GMRES)는 바깥 반복을 일반화 공액잔차법(generalized conjugate residual method)으로, 안쪽 전처리를 GMRES 로 두는 짝이다[^3].

# 활용

- 안쪽-바깥 반복. 전처리를 다른 Krylov 방법 몇 걸음이나 허용 오차로 멈추는 안쪽 풀이로 둘 때, 안쪽 풀이가 걸음마다 다른 근사를 주므로 바깥 반복을 유연 GMRES 로 둔다.
- 다중격자와 영역 분할 전처리. [다중격자](multigrid.md) 주기의 매끄럽게 하기 걸음 수를 바꾸거나, 영역 분할에서 부분 영역의 계를 반복법으로 근사해 풀면 전처리가 선형 사상이 아니다.
- 혼합 정밀도 계산. [반복 정제](iterative-refinement.md)의 보정 방정식을 낮은 정밀도의 LU 분해(lower–upper decomposition)로 전처리한 GMRES 로 풀 때, 반올림 때문에 전처리가 걸음마다 달라지는 효과를 유연 GMRES 가 흡수한다[^4].

[^1]: Y. Saad, "A flexible inner-outer preconditioned GMRES algorithm", *SIAM Journal on Scientific Computing* 14 (1993), 461–469.
[^2]: Y. Notay, "Flexible conjugate gradients", *SIAM Journal on Scientific Computing* 22 (2000), 1444–1460.
[^3]: H. A. van der Vorst and C. Vuik, "GMRESR: a family of nested GMRES methods", *Numerical Linear Algebra with Applications* 1 (1994), 369–386.
[^4]: M. Arioli and I. S. Duff, "Using FGMRES to obtain backward stability in mixed precision", *Electronic Transactions on Numerical Analysis* 33 (2009), 31–44.

# 연관 문서

## 선수지식

- [GMRES](gmres.md)
- [전처리](preconditioning.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
