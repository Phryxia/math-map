# Krylov–Schur 방법

# 개요

**Krylov–Schur 방법(Krylov–Schur method)** 은 [암묵적 재시작 Arnoldi 방법](implicitly-restarted-arnoldi.md)과 같은 일을, 작은 행렬에 쓰는 [QR 알고리즘](qr-algorithm.md)의 이동 걸음 대신 [Schur 분해](schur-decomposition.md)의 재배열과 자르기로 하는 고윳값 반복이다. 암묵적 재시작에서 수렴한 고유벡터를 따로 떼어 두거나 원하지 않는 방향을 확실히 지우려면, 이동 QR 걸음이 만드는 Hessenberg 꼴을 지키며 섬세한 처리를 해야 한다. Krylov–Schur 방법은 Hessenberg 꼴을 포기하고 Ritz 벡터를 그대로 기저로 남겨서, 남길 것은 남기고 버릴 것은 열을 지우는 것으로 재시작을 끝낸다.

# 직관

암묵적 재시작 Arnoldi 방법의 예 $A=\mathrm{diag}(1,2,3)$, $q_1=(1,1,1)/\sqrt3$ 에서 [Lanczos 반복](lanczos-iteration.md)을 두 걸음 돌리면 Ritz 값 $2.817$, $1.184$ 와 다음 방향 $q_3=(1,-2,1)/\sqrt6$ 이 나온다. 원하는 것은 $2.817$ 이고, 그 Ritz 벡터는 $u=(q_1+q_2)/\sqrt2$ 이고 성분은 $(-0.092,0.408,0.908)$ 이다.

재시작할 때 $u$ 만 남기고 $1.184$ 의 Ritz 벡터는 버린다. $Au-2.817u$ 는 $q_3$ 의 상수배 $0.408\thinspace q_3$ 이므로, $u$ 와 $q_3$ 으로 새 기저를 만들면 $A$ 를 다시 곱하지 않고도 이 관계를 안다. $q_3$ 에 $A$ 를 한 번 곱하면 $q_3^{\mathsf T}Aq_3=2$ 이고, 두 벡터의 공간에서 $A$ 를 나타내는 행렬은 다음 행렬이다.

$$
\begin{pmatrix}2.817&0.408\cr 0.408&2\end{pmatrix}
$$

이 행렬의 큰 고윳값은 $2.986$ 으로, 암묵적 재시작의 다음 주기와 같은 값이다. 왼쪽 위에는 남긴 Ritz 값이, 비대각에는 그 Ritz 쌍의 잔차 $0.408$ 이 그대로 적혀 있다.

# 정의

## Krylov 분해

열이 정규직교인 $V_{k+1}=(V_k,v_{k+1})$, $k\times k$ 행렬 $B_k$, 벡터 $b_{k+1}\in\mathbb R^k$ 가 다음 등식을 만족하면 이것을 **Krylov 분해(Krylov decomposition)** 라 한다[^1].

$$
AV_k=V_kB_k+v_{k+1}b_{k+1}^{\mathsf T}
$$

$B_k$ 가 상 Hessenberg 이고 $b_{k+1}=h_{k+1,k}e_k$ 이면 Arnoldi 분해다. $B_k$ 가 상삼각 행렬(실수 행렬에서는 대각에 $1\times 1$ 과 $2\times 2$ 블록이 놓인 준상삼각 행렬)이면 **Krylov–Schur 분해(Krylov–Schur decomposition)** 라 한다. 직관 절의 재시작 직후는 $V_1=(u)$, $B_1=(2.817)$, $v_2=q_3$, $b_2=(0.408)$ 인 Krylov–Schur 분해다.

## 재시작

길이 $m$ 의 Krylov 분해에서 $B_m=USU^{\mathsf T}$ 를 Schur 분해하고, 원하는 Ritz 값 $k$ 개가 $S$ 의 대각 앞쪽 $k$ 개 위치에 오도록 재배열한다. $V_m\leftarrow V_mU$, $b^{\mathsf T}\leftarrow b^{\mathsf T}U$ 로 바꾼 뒤 처음 $k$ 열과 $S$ 의 왼쪽 위 $k\times k$ 블록만 남긴 것이 재시작이다[^1]. 남은 분해의 $v_{k+1}$ 에서 Arnoldi 반복을 이어 길이 $m$ 으로 늘린다. 이때 $B_m$ 은 다음 꼴의 행렬이다.

$$
B_m=\begin{pmatrix}S_k&\ast\cr b_{k+1}^{\mathsf T}&\ast\end{pmatrix}
$$

왼쪽 위가 상삼각이고, 그 아래 한 행에 $b_{k+1}^{\mathsf T}$ 가 있고, 오른쪽 아래가 Hessenberg 다. 대칭행렬에서는 $S_k$ 가 대각이고 행렬 전체가 대칭이어서, 직관 절처럼 대각과 마지막 행·열에만 성분이 있는 화살 꼴이 생긴다. 이것을 **두꺼운 재시작 Lanczos(thick-restart Lanczos)** 라 한다[^2].

```javascript
function krylovSchurRestart(V, B, b, k) {
  const { U, S } = schurDecomposition(B);       // B = U S U^T
  const order = wantedFirst(diagonal(S));
  const { U: W, S: T } = reorderSchur(U, S, order);
  V = multiply(V, W);
  b = multiply(transpose(W), b);
  return { V: firstColumns(V, k), B: leading(T, k), b: b.slice(0, k) };
}
```

# 성질

## 암묵적 재시작과 비교

같은 분해에서 시작해 원하지 않는 Ritz 값 $p$ 개를 버리면, Krylov–Schur 재시작의 $V_k$ 는 정확한 이동으로 암묵적 재시작을 한 $V_k^+$ 와 같은 공간을 펼친다[^1]. 두 기저 모두 원하는 Ritz 벡터 $k$ 개가 펼치는 공간이기 때문이다. 직관 절의 $2.986$ 이 두 방법에서 같다.

## 잔차와 잠금

$b_{k+1}$ 의 $i$ 번째 성분을 $\beta_i$ 라 하자. $S$ 의 대각성분 $\theta_i$ 에 대응하는 Ritz 벡터가 $V_k$ 의 $i$ 번째 열 $v_i$ 이면 그 잔차의 길이는 $\vert\beta_i\vert$ 다. 대칭행렬에서는 이것이 곧 다음 등식이다.

$$
\Vert Av_i-\theta_iv_i\Vert=\vert\beta_i\vert
$$

$\vert\beta_i\vert$ 가 허용 오차보다 작으면 그 성분을 $0$ 으로 두어 $v_i$ 를 잠그고, 이후 계산에서 그 열을 건드리지 않는다. 원하지 않는 방향은 재배열로 뒤로 보내 자르면 기저에서 사라진다. 암묵적 재시작에서 따로 다루어야 하는 잠금과 제거(purging)가 이 두 동작으로 끝난다.

## 일반 행렬의 재배열

대칭이 아닌 실수 행렬은 복소 켤레 Ritz 값을 $2\times 2$ 블록으로 가진다. 재배열은 이웃한 블록을 직교 변환으로 맞바꾸는 연산을 되풀이하며, 켤레 쌍은 함께 남기거나 함께 버린다.

# 활용

- 희소 고윳값 라이브러리. SLEPc(Scalable Library for Eigenvalue Problem Computations)의 기본 고윳값 풀이가 Krylov–Schur 방법이다[^3].
- 이동-역 변환과 일반화 고윳값 문제. $(A-\sigma B)^{-1}B$ 에 같은 재시작을 쓰면 $\sigma$ 근처의 고윳값 몇 개를 구하고, 재시작에서 $\sigma$ 에 가까운 Ritz 값을 앞에 둔다.
- 특이값 몇 개. $A^{\mathsf T}A$ 나 $A$ 와 $A^{\mathsf T}$ 를 비대각 블록에 둔 대칭행렬에 두꺼운 재시작 Lanczos 를 쓰면 큰 행렬의 가장 큰 [특이값 분해](singular-value-decomposition.md) 성분 몇 개가 나온다.

[^1]: G. W. Stewart, "A Krylov–Schur algorithm for large eigenproblems", *SIAM Journal on Matrix Analysis and Applications* 23 (2001), 601–614.

[^2]: K. Wu and H. Simon, "Thick-restart Lanczos method for large symmetric eigenvalue problems", *SIAM Journal on Matrix Analysis and Applications* 22 (2000), 602–616.

[^3]: V. Hernandez, J. E. Roman, V. Vidal, "SLEPc: A scalable and flexible toolkit for the solution of eigenvalue problems", *ACM Transactions on Mathematical Software* 31 (2005), 351–362.

# 연관 문서

## 선수지식

- [암묵적 재시작 Arnoldi 방법](implicitly-restarted-arnoldi.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #computation
