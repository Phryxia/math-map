# 무작위 Nyström 근사

# 개요

**무작위 Nyström 근사(randomized Nyström approximation)** 는 대칭이고 양의 준정부호인 큰 행렬에 무작위 벡터 몇 개를 곱한 결과만으로, 같은 성질을 지닌 계수가 낮은 근사 행렬을 만드는 방법이다. 표본 백만 개의 커널 행렬은 성분이 $10^{12}$ 개라 저장할 수 없고, 성분을 한 번 계산하는 데도 시간이 든다. 무작위 Nyström 근사는 행렬과의 곱을 한 번만 하고, 그 결과로 원래 행렬보다 작거나 같은 양의 준정부호 근사를 오차 상한과 함께 준다.

# 직관

[무작위 특이값 분해](randomized-svd.md) 문서의 $A=\mathrm{diag}(3,1)$ 과 $\omega=(1,1)$ 을 다시 쓴다. $y=A\omega=(3,1)$ 이고, 무작위 특이값 분해는 $u=y/\Vert y\Vert$ 로 $uu^{\mathsf T}A$ 를 만든다. 이 근사는 대칭이 아니고, 만드는 데 $A$ 와의 곱이 $A\omega$ 와 $u^{\mathsf T}A$ 두 번 든다.

$$
uu^{\mathsf T}A=\frac1{10}\begin{pmatrix}27&3\cr 9&1\end{pmatrix}
$$

$A$ 가 대칭이면 $u^{\mathsf T}A$ 는 $(Au)^{\mathsf T}$ 이므로, 둘째 곱 없이 이미 가진 $y$ 와 $\omega$ 만으로 대칭인 근사를 만들 수 있다. $\omega^{\mathsf T}y=4$ 이므로 다음 근사가 나온다.

$$
\frac{yy^{\mathsf T}}{\omega^{\mathsf T}y}=\frac14\begin{pmatrix}9&3\cr 3&1\end{pmatrix}
$$

이 근사는 대칭이고 고윳값이 $2.5$ 와 $0$ 이라 양의 준정부호다. $A$ 에서 빼면 다음이 남는데, 이것도 고윳값이 $1.5$ 와 $0$ 이라 양의 준정부호다.

$$
A-\frac{yy^{\mathsf T}}{\omega^{\mathsf T}y}=\frac34\begin{pmatrix}1&-1\cr -1&1\end{pmatrix}
$$

근사가 $A$ 보다 작거나 같고, 남은 것의 대각합 $1.5$ 가 계수 $1$ 근사로 낼 수 있는 가장 작은 대각합 $1$ 의 $1.5$ 배다.

# 정의

$A$ 가 $n\times n$ 대칭 양의 준정부호 행렬이고 $\Omega$ 가 $n\times\ell$ 행렬이면, 다음 행렬을 $\Omega$ 에 대한 $A$ 의 **Nyström 근사(Nyström approximation)** 라 한다.

$$
A\langle\Omega\rangle=(A\Omega)(\Omega^{\mathsf T}A\Omega)^{+}(A\Omega)^{\mathsf T}
$$

$M^{+}$ 는 [Moore–Penrose 의사역행렬](moore-penrose-pseudoinverse.md)이다. $\Omega$ 가 [무작위 특이값 분해](randomized-svd.md)의 Gauss 시험 행렬이면 $A\langle\Omega\rangle$ 을 무작위 Nyström 근사라 한다. 직관 절은 $\ell=1$ 이고 $\Omega$ 의 표본으로 $\omega=(1,1)$ 이 나온 경우다.

$\Omega$ 를 단위행렬의 열 $\ell$ 개로 고르면 $A\Omega$ 는 $A$ 의 열 $\ell$ 개이고 $\Omega^{\mathsf T}A\Omega$ 는 그 열과 같은 번호의 행이 만나는 $\ell\times\ell$ 블록이다. 이 꼴을 **열 표본 Nyström 근사(column-sampling Nyström approximation)** 라 한다[^1]. 적분방정식의 [Nyström 법](nystrom-method.md)이 표본점에서 구한 고유함수를 나머지 점으로 늘리는 식과 같아서 이 이름이 붙었다.

$(\Omega^{\mathsf T}A\Omega)^{+}$ 를 그대로 계산하면 반올림 오차가 크다. 작은 이동 $\nu$ 를 더한 행렬의 Cholesky 분해를 거쳐 고유분해 꼴 $U\Lambda U^{\mathsf T}$ 로 계산한다[^3].

```javascript
// A 와의 곱 matmul, Cholesky 분해 chol(위삼각 R, M = R^T R), 얇은 특이값 분해 svd 가 있다고 둔다
function randomizedNystrom(A, ell) {
  const Omega = qr(gaussianMatrix(A.rows, ell)).Q;   // 정규직교 열
  const Y = matmul(A, Omega);                         // A 와의 곱은 이것 한 번
  const nu = 2.2e-16 * Math.sqrt(A.rows) * frobNorm(Y);
  const Ynu = add(Y, scale(nu, Omega));              // (A + nu I) Omega
  const R = chol(matmul(transpose(Omega), Ynu));     // Omega^T (A + nu I) Omega = R^T R
  const B = rightDivide(Ynu, R);                      // B = Ynu R^{-1}
  const { U, S } = svd(B);
  const Lambda = S.map((s) => Math.max(0, s * s - nu));
  return { U, Lambda };                               // A 의 근사 U diag(Lambda) U^T
}
```

$BB^{\mathsf T}=(A+\nu I)\langle\Omega\rangle$ 이고, 마지막 줄에서 이동 $\nu$ 를 고윳값에서 뺀다.

# 성질

## 양의 준정부호성과 순서

$0\preceq A\langle\Omega\rangle\preceq A$ 다. $\preceq$ 는 차가 양의 준정부호라는 뜻이다.

증명의 요지. $A^{1/2}$ 를 $A$ 의 양의 준정부호 제곱근이라 하고 $\Pi$ 를 $A^{1/2}\Omega$ 의 열공간으로 가는 직교사영이라 한다. 다음 식이 정의에서 바로 나온다.

$$
A\langle\Omega\rangle=A^{1/2}\Pi A^{1/2},\qquad A-A\langle\Omega\rangle=A^{1/2}(I-\Pi)A^{1/2}
$$

$\Pi$ 와 $I-\Pi$ 가 둘 다 양의 준정부호이므로 두 행렬도 양의 준정부호다. 직관 절에서 $A^{1/2}\omega=(\sqrt3,1)$ 이고, 이 방향으로의 사영 $\Pi$ 의 양쪽에 $A^{1/2}$ 를 곱하면 직관 절의 근사 $yy^{\mathsf T}/4$ 가 나온다.

## 무작위 특이값 분해와의 관계

위 식에서 근사 오차는 $A^{1/2}$ 에 무작위 치역 찾기를 쓴 오차의 제곱이다.

$$
\Vert A-A\langle\Omega\rangle\Vert=\Vert(I-\Pi)A^{1/2}\Vert^2,\qquad \mathrm{tr}\bigl(A-A\langle\Omega\rangle\bigr)=\Vert(I-\Pi)A^{1/2}\Vert\_F^2
$$

$\Pi$ 는 $A^{1/2}\Omega$ 의 열공간으로 가는 사영이므로, $A^{1/2}$ 에 시험 행렬 $\Omega$ 로 무작위 치역 찾기를 한 결과다. $A^{1/2}$ 는 만들지 않는다. 식이 그 행렬을 쓸 뿐이고 계산에는 $A\Omega$ 만 든다.

## 평균 오차 상한

$\ell=k+p$, $p\ge 2$ 이고 $\lambda_1\ge\lambda_2\ge\cdots$ 가 $A$ 의 고윳값이면 다음이 성립한다[^2].

$$
\mathbb E\thinspace\mathrm{tr}\bigl(A-A\langle\Omega\rangle\bigr)\le\Bigl(1+\frac{k}{p-1}\Bigr)\sum_{j\gt k}\lambda_j
$$

증명의 요지. $A^{1/2}$ 의 특이값은 $\sqrt{\lambda_j}$ 다. 무작위 특이값 분해 문서의 Frobenius 노름 상한은 증명에서 다음 제곱 꼴로 얻어진다[^5].

$$
\mathbb E\Vert(I-\Pi)B\Vert\_F^2\le\Bigl(1+\frac{k}{p-1}\Bigr)\sum_{j\gt k}\sigma_j(B)^2
$$

여기에 $B=A^{1/2}$ 를 넣고 위 대각합 식을 쓴다. 오른쪽의 합은 계수 $k$ 근사로 낼 수 있는 가장 작은 대각합이다.

## 곱의 횟수

무작위 특이값 분해는 대칭 행렬에서도 $Q$ 를 만든 뒤 $Q^{\mathsf T}A$ 를 위해 $A$ 를 한 번 더 읽는다. Nyström 근사는 $A\Omega$ 한 번만 읽으므로, $A$ 의 성분이 차례로 한 번씩만 지나가는 자료 흐름에서도 계산할 수 있다[^3].

# 활용

- [커널 능선 회귀](kernel-ridge-regression.md)와 [커널 PCA](kernel-pca.md)(principal component analysis). 표본 $n$ 개의 커널 행렬 $K$ 를 열 표본 Nyström 근사로 바꾸면 저장이 $O(n\ell)$, 풀이가 $O(n\ell^2)$ 으로 준다[^1].
- [Gauss 과정](gaussian-processes.md)의 공분산 행렬. 사후 분포 계산에 드는 $K+\sigma^2I$ 의 역과 행렬식을 Nyström 근사의 고유분해로 계산한다.
- 전처리. $A+\mu I$ 꼴의 계를 [공액기울기법](conjugate-gradient.md)으로 풀 때, Nyström 근사 $U\Lambda U^{\mathsf T}$ 로 만든 전처리 행렬은 상위 $\ell$ 개 고윳값 방향의 크기를 나누어 조건수를 줄인다[^4].

[^1]: C. K. I. Williams and M. Seeger, "Using the Nyström method to speed up kernel machines", *Advances in Neural Information Processing Systems* 13 (2001), 682–688.
[^2]: A. Gittens and M. W. Mahoney, "Revisiting the Nyström method for improved large-scale machine learning", *Journal of Machine Learning Research* 17 (2016).
[^3]: J. A. Tropp, A. Yurtsever, M. Udell and V. Cevher, "Fixed-rank approximation of a positive-semidefinite matrix from streaming data", *Advances in Neural Information Processing Systems* 30 (2017).
[^4]: Z. Frangella, J. A. Tropp and M. Udell, "Randomized Nyström preconditioning", *SIAM Journal on Matrix Analysis and Applications* 44 (2023).
[^5]: N. Halko, P.-G. Martinsson and J. A. Tropp, "Finding structure with randomness: probabilistic algorithms for constructing approximate matrix decompositions", *SIAM Review* 53 (2011), 217–288, 10 장.

# 연관 문서

## 선수지식

- [무작위 특이값 분해](randomized-svd.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #probability #machine_learning
